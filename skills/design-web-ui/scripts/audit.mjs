#!/usr/bin/env node
// node audit.mjs <url> [width ...]     default widths: 1280 390 320. Needs playwright in the project you run it from.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const [url, ...w] = process.argv.slice(2);
if (!url) { console.error('usage: node audit.mjs <url> [width ...]'); process.exit(2); }
let chromium;
try { ({ chromium } = createRequire(pathToFileURL(process.cwd() + '/'))('playwright')); }
catch { console.error('playwright is not installed here. Run audit.js through your own browser tool instead.'); process.exit(2); }
const code = readFileSync(new URL('audit.js', import.meta.url), 'utf8');
const browser = await chromium.launch();
const runs = await Promise.all((w.length ? w.map(Number) : [1280, 390, 320]).map(async (width) => {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return page.evaluate(code);
}));
await browser.close();
console.log(JSON.stringify(runs, null, 1));
process.exitCode = runs.some((r) => r.summary.fail) ? 1 : 0;
