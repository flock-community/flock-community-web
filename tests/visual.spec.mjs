// Visual parity: full-page screenshots of the rebuilt site must match the original
// at every Webflow breakpoint within MAX_DIFF_RATIO of differing pixels.
import { test, expect } from '@playwright/test';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { BASELINE, CANDIDATE, SELECTED_PAGES, VIEWPORTS } from './support/pages.mjs';
import { MASK_SELECTORS, preparePage } from './support/snapshot.mjs';
import { cached, slug } from './support/cache.mjs';

const MAX_DIFF_RATIO = Number(process.env.MAX_DIFF_RATIO ?? 0.005);

async function screenshot(browser, url, viewport) {
  const page = await browser.newPage();
  await preparePage(page, url, viewport);
  const png = await page.screenshot({
    fullPage: true,
    animations: 'disabled',
    caret: 'hide',
    mask: MASK_SELECTORS.map((s) => page.locator(s)),
    maskColor: '#ff00ff',
  });
  await page.close();
  return png;
}

/** Copy img onto a canvas of size w×h, padding with opaque magenta (counts as diff). */
function pad(img, w, h) {
  if (img.width === w && img.height === h) return img;
  const out = new PNG({ width: w, height: h });
  for (let i = 0; i < out.data.length; i += 4) out.data.set([255, 0, 255, 255], i);
  PNG.bitblt(img, out, 0, 0, Math.min(img.width, w), Math.min(img.height, h), 0, 0);
  return out;
}

for (const path of SELECTED_PAGES) {
  for (const [name, viewport] of Object.entries(VIEWPORTS)) {
    test(`visual ${path} @ ${name}`, async ({ browser }, testInfo) => {
      const expectedPng = await cached(`visual/${slug(path)}-${name}.png`, () => screenshot(browser, BASELINE + path, viewport));
      const actualPng = await screenshot(browser, CANDIDATE + path, viewport);

      const a = PNG.sync.read(expectedPng);
      const b = PNG.sync.read(actualPng);
      const w = Math.max(a.width, b.width);
      const h = Math.max(a.height, b.height);
      const diff = new PNG({ width: w, height: h });
      const changed = pixelmatch(pad(a, w, h).data, pad(b, w, h).data, diff.data, w, h, { threshold: 0.1 });
      const ratio = changed / (w * h);

      if (ratio > MAX_DIFF_RATIO) {
        await testInfo.attach('expected', { body: expectedPng, contentType: 'image/png' });
        await testInfo.attach('actual', { body: actualPng, contentType: 'image/png' });
        await testInfo.attach('diff', { body: PNG.sync.write(diff), contentType: 'image/png' });
      }
      expect.soft(b.height, 'page height').toBe(a.height);
      expect(ratio, `${(ratio * 100).toFixed(2)}% pixels differ`).toBeLessThanOrEqual(MAX_DIFF_RATIO);
    });
  }
}
