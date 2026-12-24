// Opens every cited page and looks for the quoted words on it.
//   node scripts/verify-quotes.mjs [topic ...]     results go to research/.cache/quotes.json
// Wayback Machine pages are skipped unless cached: it refuses bursts, so --archive fetches them slowly (about 10 minutes).
// Pages are cached, so a second run only fetches what is new. --fresh ignores the cache.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = new URL('../research/', import.meta.url);
const cache = new URL('.cache/', root);
mkdirSync(cache, { recursive: true });
const args = process.argv.slice(2);
const fresh = args.includes('--fresh');
const topics = args.filter((a) => !a.startsWith('--'));
const files = readdirSync(root).filter((f) => f.endsWith('.json') && (!topics.length || topics.includes(f.slice(0, -5))));
const claims = files.flatMap((f) =>
  JSON.parse(readFileSync(new URL(f, root), 'utf8')).items.flatMap((i) => i.claims.map((c, n) => ({ topic: f.slice(0, -5), id: i.id, n, url: c.url, quote: c.quote }))),
);

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '-', ndash: '-', rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', hellip: '...' };
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z])(acute|grave|circ|uml|tilde|cedil|ring);/gi, (_, c, k) => (c + { acute: '\u0301', grave: '\u0300', circ: '\u0302', uml: '\u0308', tilde: '\u0303', cedil: '\u0327', ring: '\u030a' }[k.toLowerCase()]).normalize('NFC'))
  .replace(/&(\w+);/g, (m, n) => entities[n] ?? m);
const strip = (h) => decode(decode(h.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, '')));
// letters and digits only, so markup, curly quotes and line breaks do not matter
const norm = (s) => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

// the Wayback Machine refuses bursts, so its pages go one at a time, 15 seconds apart
// after this mark in a cached page comes its HTML, for the few quotes that are markup
const SOURCE = '\n===== page source =====\n';
let last = Promise.resolve();
const turn = () => (last = last.then(() => new Promise((r) => setTimeout(r, 15000))));
// it answers curl (HTTP/2) and turns Node's fetch away. After one 429, leave it alone for the rest of the run.
let refused = false;
function archived(url) {
  if (refused) throw new Error('HTTP 429, stopped asking');
  const out = execFileSync('curl', ['-sL', '-m', '60', '-A', 'quote-check (https://github.com/kanywst/sutnar)', '-w', '\n%{http_code} %{content_type}', url], { maxBuffer: 1 << 28 });
  const cut = out.lastIndexOf('\n'), [, code, type] = out.subarray(cut + 1).toString().match(/^(\d+) ?(.*)$/);
  if (code === '429') refused = true;
  return new Response(+code === 200 ? out.subarray(0, cut) : null, { status: +code || 599, headers: { 'content-type': type || 'text/html' } });
}
async function page(url) {
  const key = new URL(createHash('sha1').update(url).digest('hex') + '.txt', cache);
  if (!fresh && existsSync(key)) return readFileSync(key, 'utf8');
  if (url.startsWith(ARCHIVE)) { if (!args.includes('--archive')) throw new Error('archive'); await turn(); }
  // Apple's docs are drawn by script; the text is in a JSON file next to them
  const real = url.replace(/^https:\/\/developer\.apple\.com\/(documentation|design)\/([^#?]+?)\/?$/, 'https://developer.apple.com/tutorials/data/$1/$2.json');
  const r = url.startsWith(ARCHIVE) ? archived(url) : await fetch(real, { signal: AbortSignal.timeout(60000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; quote-check)', 'accept-language': 'en,ja;q=0.8', accept: 'text/html,application/pdf,*/*' } });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  if (+r.headers.get('content-length') > 1e8) { await r.body?.cancel(); throw new Error('over 100 MB, check by hand'); }
  const buf = Buffer.from(await r.arrayBuffer());
  let text;
  if (buf.subarray(0, 4).toString() === '%PDF') {
    // page order, content order and laid out as printed: a quote from a column survives in at least one of them
    text = [[], ['-raw'], ['-layout']].map((o) => execFileSync('pdftotext', ['-q', ...o, '-', '-'], { input: buf, maxBuffer: 1 << 28 }).toString()).join('\n');
  } else {
    const head = buf.subarray(0, 4000).toString('latin1');
    const cs = (r.headers.get('content-type')?.match(/charset=([\w-]+)/i) ?? head.match(/charset=["']?([\w-]+)/i))?.[1];
    let raw;
    // no declared charset: UTF-8 if it is valid UTF-8, otherwise Shift_JIS (old Japanese government text files)
    if (cs) try { raw = new TextDecoder(cs).decode(buf); } catch { /* unknown label */ }
    if (raw === undefined) try { raw = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch { raw = new TextDecoder('shift_jis').decode(buf); }
    // some sites answer 200 with a "prove you are human" page, more so to cloud machines; that says nothing about the quote
    if (/recaptcha\/challengepage|\/cdn-cgi\/challenge-platform\/h\/|_cf_chl_opt|<title>(Just a moment|Checking your browser|Attention Required)/i.test(raw.slice(0, 20000))) throw new Error('bot check');
    // the raw source is kept too: some sites ship the article as JSON inside a script tag
    text = strip(raw) + '\n' + decode(raw.replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\n/g, ' ').replace(/<[^>]+>/g, '')) + SOURCE + raw;
  }
  writeFileSync(key, text);
  return text;
}

// API answers that change by the hour (star counts): a mismatch means time passed, not a wrong quote
const LIVE = /^https:\/\/api\.github\.com\/repos\/[^/]+\/[^/]+$/;
// pages whose text only exists after their script runs: check these in a browser
const SCRIPTED = /^https:\/\/m3\.material\.io\//;
const byUrl = Map.groupBy(claims, (c) => c.url);
const ARCHIVE = 'https://web.archive.org/';
const queue = [...byUrl];
const out = [];
await Promise.all(Array.from({ length: 16 }, async () => {
  for (let e; (e = queue.shift()); ) {
    const [url, cs] = e;
    let text = null, err = null;
    try { const [t, src = ''] = (await page(url)).split(SOURCE); text = norm(t); if (cs.some((c) => c.quote.startsWith('<'))) text += norm(src); } catch (x) { err = x.message; }
    if (text !== null && SCRIPTED.test(url) && !cs.every((c) => text.includes(norm(c.quote)))) { text = null; err = 'drawn by script, check by hand'; }
    for (const c of cs) out.push({ ...c, status: text === null ? (err === 'archive' ? 'skipped' : 'unreachable') : text.includes(norm(c.quote)) ? 'found' : LIVE.test(url) ? 'live' : 'missing', err });
  }
}));
out.sort((a, b) => (a.topic + a.id + a.n).localeCompare(b.topic + b.id + b.n));
writeFileSync(new URL('quotes.json', cache), JSON.stringify(out, null, 1));
const n = (s) => out.filter((o) => o.status === s).length;
for (const o of out) if (!['found', 'live', 'skipped'].includes(o.status)) console.log(`${o.status}  ${o.topic}/${o.id}#${o.n}  ${o.url}  ${o.err ?? JSON.stringify(o.quote)}`);
console.log(`${out.length} claims, ${byUrl.size} pages: ${n('found')} found, ${n('live')} changed since, ${n('missing')} missing, ${n('unreachable')} unreachable, ${n('skipped')} on the Wayback Machine not checked (--archive)`);
process.exitCode = n('missing') ? 1 : 0;
