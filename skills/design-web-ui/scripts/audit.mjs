#!/usr/bin/env node
// node audit.mjs <url> [url ...] [width ...]     default widths: 1280 390 320. Needs playwright in the project you run it from.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const args = process.argv.slice(2), w = args.filter((a) => /^\d+$/.test(a)).map(Number), urls = args.filter((a) => !/^\d+$/.test(a));
if (!urls.length) { console.error('usage: node audit.mjs <url> [url ...] [width ...]'); process.exit(2); }
let chromium;
try { ({ chromium } = createRequire(pathToFileURL(process.cwd() + '/'))('playwright')); }
catch { console.error('playwright is not installed here. Run audit.js through your own browser tool instead.'); process.exit(2); }
const code = readFileSync(new URL('audit.js', import.meta.url), 'utf8');
const browser = await chromium.launch();
const runs = await Promise.all(urls.flatMap((url) => (w.length ? w : [1280, 390, 320]).map(async (width) => {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {}); // pages that poll never go idle
  // then wait until the DOM has been still for half a second, 10 seconds at most
  await page.evaluate(() => new Promise((done) => { let t; const o = new MutationObserver(() => { clearTimeout(t); t = setTimeout(end, 500); }), end = () => { o.disconnect(); done(); }; o.observe(document, { subtree: true, childList: true, characterData: true }); t = setTimeout(end, 500); setTimeout(end, 10000); }));
  await page.evaluate(() => document.fonts.ready.then(() => {}));
  return page.evaluate(code);
})));
await browser.close();
console.log(JSON.stringify(runs, null, 1));
process.exitCode = runs.some((r) => r.summary.fail) ? 1 : 0;
