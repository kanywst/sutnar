// node scripts/shot.mjs <outdir> <path> [...paths]   full-page screenshots of the preview server at 1280 and 390
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const [out, ...paths] = process.argv.slice(2);
const B = process.env.B ?? 'http://localhost:4331/sutnar/';
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
await Promise.all(paths.flatMap((p) => [1280, 390].map(async (w) => {
  const page = await b.newPage({ viewport: { width: w, height: 800 }, colorScheme: process.env.DARK ? 'dark' : 'light' });
  await page.goto(B + p, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${out}/${p.replace(/\W+/g, '-') || 'home-'}${w}${process.env.DARK ? '-dark' : ''}.png`, fullPage: !process.env.FOLD });
})));
await b.close();
