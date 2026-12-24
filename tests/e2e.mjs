// Drives the built site in Chromium. Needs `astro preview` running; B overrides the address.
import { chromium } from 'playwright';
const B = process.env.B ?? 'http://localhost:4331/sutnar/';
const paths = ['', 'principles/', 'patterns/', 'now/', 'agents/'];
const browser = await chromium.launch();
let bad = 0;
const ok = (name, pass, got = '') => { if (!pass) bad++; console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}${pass ? '' : ` (got ${JSON.stringify(got)})`}`); };
const open = async (path, width = 1280, opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, ...opts });
  const page = await ctx.newPage(); page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && page.errors.push(m.text()));
  page.on('response', (r) => r.status() >= 400 && page.errors.push(`${r.status()} ${r.url()}`));
  await page.goto(B + path, { waitUntil: 'networkidle' });
  return page;
};
const links = new Set();

const pages = ['', 'ja/'].flatMap((l) => paths.flatMap((p) => [1280, 390, 320].map(async (w) => {
  const page = await open(l + p, w);
  const r = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, lang: document.documentElement.lang, h1: document.querySelectorAll('h1').length, hrefs: [...document.querySelectorAll('a[href]')].map((a) => a.href) }));
  r.hrefs.filter((h) => h.startsWith(new URL(B).origin)).forEach((h) => links.add(h));
  ok(`/${l + p} at ${w}`, r.over <= 0 && r.lang === (l ? 'ja' : 'en') && r.h1 === 1 && !page.errors.length, { ...r, hrefs: undefined, errors: page.errors });
  await page.context().close();
})));

const eras = async () => {
  const page = await open('#1996');
  const state = () => page.evaluate(() => { const v = (s) => [...document.querySelectorAll(s)].filter((e) => !e.hidden); return { hash: location.hash, era: document.querySelector('.screen .app').dataset.era, yr: v('.cap').map((e) => e.querySelector('.yr').textContent).join(), notes: v('.note').length, on: document.querySelector('.ruler [aria-pressed=true]').dataset.year }; });
  let s = await state(); ok('a year in the address opens that year', s.era === 'personal' && s.yr === '1996' && s.notes === 1, s);
  const n = await page.locator('.ruler button').count(), looks = new Set();
  const html = () => page.locator('.screen .app').innerHTML(); const before = await html();
  for (let i = 0; i < n; i++) { await page.locator('.ruler button').nth(i).click(); s = await state(); if (s.yr !== s.on || s.hash !== '#' + s.on) ok('era ' + i, false, s); looks.add((await page.locator('.screen').screenshot()).toString('base64')); }
  ok(`${n} eras, each looks different`, n === 22 && looks.size === n, looks.size);
  ok('the inbox HTML never changes', before === await html());
  await page.keyboard.press('Home'); s = await state(); ok('Home key goes to the first year', s.on === '1993', s);
  await page.keyboard.press('ArrowRight'); s = await state(); ok('arrow key moves one year', s.on === '1996', s);
  await page.locator('.lang').click(); await page.waitForURL(/\/ja\//); s = await state(); ok('changing language keeps the year', s.on === '1996' && s.hash === '#1996', s);
  const co = await open('');
  const boxes = new Set(), wrong = [], m = await co.locator('.co-row button').count();
  for (let i = 0; i < m; i++) { await co.locator('.co-row button').nth(i).click(); boxes.add((await co.locator('.co-stage').screenshot()).toString('base64')); const v = await co.evaluate(() => ['.who', '.dg', '.co-notes > div'].map((q) => [...document.querySelectorAll(q)].filter((e) => !e.hidden).map((e) => e.dataset.i).join())); if (v.some((x) => x !== String(i))) wrong.push(v); }
  ok(`${m} rulebooks, each dialog looks different`, m === 10 && boxes.size === m && !wrong.length, { size: boxes.size, wrong });
  const phone = await open('', 390);
  ok('the chosen year is in view on a phone', await phone.evaluate(() => { const r = document.querySelector('.ruler [aria-pressed=true]').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }));
};
const demos = ['principles/', 'patterns/', 'now/'].map(async (p) => {
  const page = await open(p, 1280, { reducedMotion: 'reduce' });
  const r = await page.evaluate(() => { let n = 0, wrong = []; for (const d of document.querySelectorAll('.demo')) for (const b of d.querySelectorAll('[data-set]')) { b.click(); n++; if (d.dataset.state !== b.dataset.set || d.querySelectorAll('[data-set][aria-pressed=true]').length !== 1) wrong.push(d.dataset.demo + ':' + b.dataset.set); } return { n, wrong }; });
  ok(`${p} ${r.n} demo buttons switch their demo`, r.n > 30 && !r.wrong.length, r);
  ok(`${p} no errors after the clicks`, !page.errors.length, page.errors);
});
const thinking = async () => {
  const p = await open('principles/'), seen = new Set(); const n = await p.locator('#thinking .co-row button').count();
  for (let i = 0; i < n; i++) { await p.locator('#thinking .co-row button').nth(i).click(); seen.add((await p.locator('#thinking .co-stage').screenshot()).toString('base64')); }
  ok(`${n} ways of thinking, each screen looks different`, n === 21 && seen.size === n, seen.size);
  await p.locator('#thinking .co-row button').nth(3).click(); const shown = () => p.evaluate(() => ['.th', '.who'].map((q) => [...document.querySelectorAll('#thinking ' + q)].filter((e) => !e.hidden).map((e) => e.dataset.i).join()).join('|'));
  await p.click('.co-cmp'); const on = await shown(); await p.click('.co-cmp'); const off = await shown();
  ok('the original can be put next to the idea and taken away', on === '0|3' && off === '3|3', { on, off });
  const small = await open('ja/principles/', 390);
  ok('the screen starts at its left edge on a phone', await small.evaluate(() => { const s = document.querySelector('#thinking .co-stage'), t = s.querySelector('.th:not([hidden])'); return Math.abs(t.getBoundingClientRect().left - s.getBoundingClientRect().left) < 1; }));
};
const make = async () => {
  const p = await open('now/'), view = p.locator('.mk-view');
  for (const kind of ['look', 'layout', 'feature']) {
    const v = await p.evaluate((k) => [...document.querySelectorAll(`.mk-pick [name=${k}]`)].map((i) => i.value), kind), seen = new Set();
    for (const id of v) { await p.locator(`.mk-pick [value="${id}"]`).check(); seen.add((await view.screenshot()).toString('base64')); }
    ok(`${v.length} ${kind}s, each changes the preview`, v.length > 10 && seen.size === v.length, seen.size);
  }
  const q = await open('ja/now/#make=look-terminal-mono,layout-board,feature-undo');
  const r = await q.evaluate(() => ({ on: [...document.querySelectorAll('.mk-pick :checked')].map((i) => i.value).join(), brief: document.querySelector('.mk-brief pre').textContent, note: [...document.querySelectorAll('[data-note]')].filter((e) => !e.hidden).map((e) => e.dataset.note).join() }));
  ok('a shared link restores the choice and writes the brief', r.on === 'look-terminal-mono,layout-board,feature-undo' && r.note === 'feature-undo' && r.brief.includes('feature-undo') && r.brief.length > 400, r);
  await q.fill('#mk-what', '読書記録アプリ'); ok('what you type is in the brief', (await q.locator('.mk-brief pre').innerText()).includes('読書記録アプリ'));
};
const oss = async () => {
  const p = await open(''), r = await p.evaluate(async () => { const wrong = []; let n = 0; for (const d of document.querySelectorAll('.shots')) for (const b of d.querySelectorAll('[data-set]')) { b.click(); n++; const v = [...d.querySelectorAll('figure')].filter((f) => getComputedStyle(f).display !== 'none'); const img = v[0]?.querySelector('img'); if (img) { img.loading = 'eager'; await img.decode().catch(() => {}); } if (v.length !== 1 || v[0].dataset.year !== b.dataset.set || !img.naturalWidth) wrong.push(d.dataset.demo + b.dataset.set); } return { n, wrong }; });
  ok(`${r.n} open source screenshots, one shown at a time`, r.n >= 75 && !r.wrong.length, r);
};
const fallback = async () => {
  const wide = [];
  await Promise.all(['', 'ja/', 'now/', 'ja/now/', 'principles/', 'patterns/', 'agents/'].map(async (u) => { const p = await browser.newPage({ viewport: { width: 320, height: 800 } }); await p.route(/\.woff2?/, (r) => r.abort()); await p.goto(B + u, { waitUntil: 'load' }); const w = await p.evaluate(() => document.documentElement.scrollWidth); if (w > 320) wide.push(u + w); await p.close(); }));
  ok('nothing sticks out at 320 before the fonts arrive', !wide.length, wide);
};
const audit = async () => {
  const page = await open('agents/'); await page.click('#run');
  const t = await page.locator('#out').innerText(); ok('the audit button reports counts', /^fail 0, warn \d+, look \d+/.test(t), t.slice(0, 120));
};
const results = await Promise.allSettled([...pages, eras(), ...demos, thinking(), make(), oss(), fallback(), audit()]);
results.filter((r) => r.status === 'rejected').forEach((r) => ok('run', false, r.reason.message));
const ids = {}; 
const dead = (await Promise.all([...new Set([...links].map((l) => l.split('#')[0]))].map(async (u) => { const r = await fetch(u); ids[u] = await r.text(); return r.ok ? null : u; }))).filter(Boolean);
const lost = [...links].filter((l) => { const [u, h] = l.split('#'); return h && !/^\d{4}$/.test(h) && !ids[u].includes(`id="${decodeURIComponent(h)}"`); });
ok(`${links.size} internal links and anchors resolve`, !dead.length && !lost.length, { dead, lost });
await browser.close();
console.log(bad ? `${bad} failed` : 'all passed');
process.exit(bad ? 1 : 0);
