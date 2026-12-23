// node scripts/pictures.mjs   rewrites public/og.png and docs/screenshot.png from the running preview
import { chromium } from 'playwright';
const B = process.env.B ?? 'http://localhost:4331/sutnar/';
const b = await chromium.launch();
const shoot = async (w, h, path) => {
  const page = await b.newPage({ viewport: { width: w, height: h }, colorScheme: 'light' });
  await page.goto(B, { waitUntil: 'networkidle' });
  await page.screenshot({ path });
};
await Promise.all([shoot(1200, 630, 'public/og.png'), shoot(1280, 800, 'docs/screenshot.png')]);
await b.close();
