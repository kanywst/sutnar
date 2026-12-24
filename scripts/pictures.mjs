// node scripts/pictures.mjs   rewrites public/og.png, docs/screenshot.png and docs/picker.png from the running preview
import { chromium } from 'playwright';
const B = process.env.B ?? 'http://localhost:4331/sutnar/';
const b = await chromium.launch();
const shoot = async (w, h, path, hash = '') => {
  const page = await b.newPage({ viewport: { width: w, height: h }, colorScheme: 'light' });
  await page.goto(B + hash, { waitUntil: 'networkidle' });
  await page.screenshot({ path });
};
await Promise.all([shoot(1200, 630, 'public/og.png'), shoot(1280, 800, 'docs/screenshot.png'), shoot(1280, 800, 'docs/picker.png', 'now/#make=look-neobrutalist,layout-board,feature-bulk-actions')]);
await b.close();
