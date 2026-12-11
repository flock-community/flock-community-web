// Visual parity: full-page screenshots of the rebuilt site must match the original
// at every Webflow breakpoint within MAX_DIFF_RATIO of differing pixels.
import { test, expect } from '@playwright/test';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { writeFile } from 'node:fs/promises';
import { BASELINE, CANDIDATE, SELECTED_PAGES, VIEWPORTS } from './support/pages.mjs';
import { MASK_SELECTORS, preparePage } from './support/snapshot.mjs';
import { cached, slug } from './support/cache.mjs';

const MAX_DIFF_RATIO = Number(process.env.MAX_DIFF_RATIO ?? 0.005);

async function screenshot(browser, url, viewport) {
  const page = await browser.newPage();
  await preparePage(page, url, viewport);
  // freeze continuously moving elements at their start position (both sites), then mask them
  await page.addStyleTag({ content: `${MASK_SELECTORS.join(', ')} { transform: none !important; animation: none !important; }` });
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
        // side by side: expected | actual | diff  (also written to test-results/<test>/compare.png)
        const compare = new PNG({ width: w * 3, height: h });
        PNG.bitblt(pad(a, w, h), compare, 0, 0, w, h, 0, 0);
        PNG.bitblt(pad(b, w, h), compare, 0, 0, w, h, w, 0);
        PNG.bitblt(diff, compare, 0, 0, w, h, w * 2, 0);
        const comparePng = PNG.sync.write(compare);
        await writeFile(testInfo.outputPath('compare.png'), comparePng);
        await writeFile(testInfo.outputPath('expected.png'), expectedPng);
        await writeFile(testInfo.outputPath('actual.png'), actualPng);
        await testInfo.attach('compare (expected | actual | diff)', { body: comparePng, contentType: 'image/png' });
      }
      expect.soft(b.height, 'page height').toBe(a.height);
      expect(ratio, `${(ratio * 100).toFixed(2)}% pixels differ`).toBeLessThanOrEqual(MAX_DIFF_RATIO);
    });
  }
}
