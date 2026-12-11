// Content parity: every page of the rebuilt site must expose the same title, meta tags,
// headings, visible text, links, images and embeds as the original Webflow site.
import { test, expect } from '@playwright/test';
import { BASELINE, CANDIDATE, SELECTED_PAGES, VIEWPORTS } from './support/pages.mjs';
import { contentSnapshot, preparePage } from './support/snapshot.mjs';
import { cached, slug } from './support/cache.mjs';
import { DEAD_CONTENT } from './support/dead-content.mjs';

for (const path of SELECTED_PAGES) {
  test.describe(`content ${path}`, () => {
    let expected;
    let actual;

    test.beforeAll(async ({ browser }) => {
      expected = JSON.parse(await cached(`content/${slug(path)}.json`, async () => {
        const page = await browser.newPage();
        await preparePage(page, BASELINE + path, VIEWPORTS.desktop);
        await page.evaluate((sels) => sels.forEach((s) => document.querySelectorAll(s).forEach((el) => el.remove())), DEAD_CONTENT[path] ?? []);
        const snap = await contentSnapshot(page);
        await page.close();
        return JSON.stringify(snap, null, 2);
      }));
      const page = await browser.newPage();
      const res = await preparePage(page, CANDIDATE + path, VIEWPORTS.desktop);
      actual = { status: res.status(), ...(await contentSnapshot(page)) };
      await page.close();
    });

    test('responds with 200', () => {
      expect(actual.status).toBe(200);
    });
    for (const field of ['title', 'meta', 'icons', 'headings', 'text', 'links', 'images', 'embeds']) {
      test(field, () => {
        expect(actual[field]).toEqual(expected[field]);
      });
    }
  });
}

test('unknown URLs get the 404 page with a 404 status', async ({ browser }) => {
  const original = await browser.newPage();
  await preparePage(original, `${BASELINE}/404`, VIEWPORTS.desktop);
  const page = await browser.newPage();
  const res = await preparePage(page, `${CANDIDATE}/does-not-exist`, VIEWPORTS.desktop);
  expect(res.status()).toBe(404);
  expect((await contentSnapshot(page)).text).toEqual((await contentSnapshot(original)).text);
});
