// What has changed in the world since the notes were checked? Prints Markdown for the weekly issue.
//   node scripts/drift.mjs [--today=YYYY-MM-DD]     needs research/.cache/quotes.json, written by verify-quotes.mjs
// Prints nothing when there is nothing to do. It never edits a note: a person or an agent reads the source first.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const root = new URL('../', import.meta.url), read = (p) => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
const watch = read('scripts/watch.json');
const today = process.argv.find((a) => a.startsWith('--today='))?.slice(8) ?? new Date().toISOString().slice(0, 10);
const topics = Object.fromEntries(readdirSync(new URL('research/', root)).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), read('research/' + f).asOf]));
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const safe = (s) => s.replace(/[\r\n]+/g, ' ').replace(/[[\]<>`@#|*_\\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140);
const get = async (u) => { const r = await fetch(u, { signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; feed-check)' } }); if (!r.ok) throw new Error('HTTP ' + r.status); return r; };
const out = [], notes = [];
const section = (h, lines) => { if (lines.length) out.push(`## ${h}`, '', ...lines, ''); };

const late = Object.entries(topics).filter(([t, d]) => days(d, today) > (watch.maxAgeDays[t] ?? 180));
section('Due for a review', late.map(([t, d]) => `- [ ] \`research/${t}.json\`: last checked ${d}, limit ${watch.maxAgeDays[t] ?? 180} days`));
section('Dates that have come', watch.dates.filter((d) => d.on <= today).map((d) => `- [ ] ${d.on} (\`${d.topic}\`): ${d.what}`));

if (existsSync(new URL('research/.cache/quotes.json', root))) {
  const q = read('research/.cache/quotes.json').filter((c) => c.status === 'missing'), api = (c) => c.url.startsWith('https://api.webstatus.dev/');
  section('Browser support changed', q.filter(api).map((c) => `- [ ] \`${c.id}\`: ${c.url.split('/').pop()} no longer reads \`${c.quote}\` (<${c.url}>)`));
  section('Quotes no longer on the page', q.filter((c) => !api(c)).map((c) => `- [ ] \`${c.topic}/${c.id}\` claim ${c.n + 1}: <${c.url}>`));
  const gone = read('research/.cache/quotes.json').filter((c) => c.status === 'unreachable');
  if (gone.length) notes.push(`${gone.length} claims could not be opened from this machine (blocked, rate limited or down). Dead ones: ${[...new Set(gone.filter((c) => /HTTP (404|410)/.test(c.err)).map((c) => `<${c.url}>`))].join(', ') || 'none'}.`);
} else notes.push('Quotes were not checked: run `npm run quotes` first.');

try {
  const from = topics.now, r = await (await get(`https://api.webstatus.dev/v1/features?page_size=100&q=${encodeURIComponent(`baseline_date:${from}..${today} AND (group:css OR group:html)`)}`)).json();
  section('Newly in every browser', (r.data ?? []).filter((f) => f.baseline?.low_date > from).map((f) => `- [ ] ${safe(f.name)} (${f.baseline.low_date}): <https://webstatus.dev/features/${encodeURIComponent(f.feature_id)}>`));
} catch (e) { notes.push(`webstatus.dev did not answer (${e.message}).`); }

const tag = (x, n) => x.match(new RegExp(`<${n}\\b[^>]*>([\\s\\S]*?)</${n}>`, 'i'))?.[1].replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&amp;/g, '&').replace(/&#x?[0-9a-f]+;|&\w+;/gi, ' ').trim();
const news = await Promise.all(watch.feeds.map(async (f) => {
  const since = topics[f.topic]; if (!since) return [];
  try {
    const xml = await (await get(f.url)).text(), items = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) ?? [];
    if (!items.length) notes.push(`${f.name}: the feed has no entries, check its address.`);
    const fresh = items.map((x) => ({ title: tag(x, 'title') ?? '', url: tag(x, 'link') || x.match(/<link\b[^>]*href="([^"]+)"/i)?.[1] || '', date: new Date(tag(x, 'pubDate') ?? tag(x, 'published') ?? tag(x, 'updated') ?? tag(x, 'dc:date') ?? NaN) })).filter((e) => !isNaN(e.date) && e.date.toISOString().slice(0, 10) > since && /^https:\/\/[^\s<>]+$/.test(e.url));
    return fresh.length ? [`### ${f.name} (\`${f.topic}\`)`, '', ...fresh.slice(0, 10).map((e) => `- [ ] ${e.date.toISOString().slice(0, 10)} [${safe(e.title)}](${e.url})`), ...(fresh.length > 10 ? [`- ${fresh.length - 10} older ones not listed`] : []), ''] : [];
  } catch (e) { notes.push(`${f.name}: ${e.message}`); return []; }
}));
section('New since the last check', news.flat());
if (out.length) console.log([`Checked on ${today}. How to work through this: [docs/updating.md](https://github.com/kanywst/sutnar/blob/main/docs/updating.md).`, '', ...out, ...(notes.length ? ['## Could not check', '', ...notes.map((n) => `- ${n}`)] : [])].join('\n').trimEnd());
else for (const n of notes) console.error(n);
