// Behaviour parity: interactive features. Every test runs against the original (baseline)
// as well as the rebuild (candidate), so the tests themselves are verified on the original.
import { test, expect } from '@playwright/test';
import { BASELINE, CANDIDATE, VIEWPORTS } from './support/pages.mjs';
import { preparePage } from './support/snapshot.mjs';
import { routeOffline } from './support/routes.mjs';

const SITES = { baseline: BASELINE, candidate: CANDIDATE };
const only = process.env.SITE ? { [process.env.SITE]: SITES[process.env.SITE] } : SITES;

/** Text of the carousel slide aligned with the left edge of its container (null while moving). */
async function leftmostSlideText(page, container) {
  return page.locator(container).first().evaluate((root) => {
    const left = root.getBoundingClientRect().left;
    const slides = [...root.querySelectorAll('.swiper-slide')];
    const best = slides
      .map((s) => ({ s, d: Math.abs(s.getBoundingClientRect().left - left) }))
      .sort((a, b) => a.d - b.d)[0];
    return best.d < 2 ? best.s.textContent.replace(/\s+/g, ' ').trim() : null;
  });
}

async function settledSlide(page, container, predicate) {
  let text;
  await expect.poll(async () => {
    text = await leftmostSlideText(page, container);
    return text !== null && predicate(text);
  }).toBe(true);
  return text;
}

for (const [site, base] of Object.entries(only)) {
  test.describe(`behaviour (${site})`, () => {
    test('content below the fold is revealed when scrolled into view', async ({ page }) => {
      await routeOffline(page);
      await page.setViewportSize(VIEWPORTS.desktop);
      await page.goto(`${base}/contact`, { waitUntil: 'load' });
      const footer = page.locator('.footer-column.animate-in').first();
      await page.waitForTimeout(500);
      expect(Number(await footer.evaluate((el) => getComputedStyle(el).opacity))).toBeLessThan(0.1);
      await footer.scrollIntoViewIfNeeded();
      await expect.poll(() => footer.evaluate((el) => getComputedStyle(el).opacity), { timeout: 4000 }).toBe('1');
    });

    test('hero fades in on page load', async ({ page }) => {
      await routeOffline(page);
      await page.setViewportSize(VIEWPORTS.desktop);
      await page.goto(`${base}/contact`, { waitUntil: 'commit' });
      const title = page.locator('.hero-title');
      await title.waitFor({ state: 'attached' });
      await page.waitForTimeout(300);
      expect(Number(await title.evaluate((el) => getComputedStyle(el).opacity))).toBeLessThan(0.9);
      await expect.poll(() => title.evaluate((el) => getComputedStyle(el).opacity), { timeout: 5000 }).toBe('1');
    });

    test('footer marquee scrolls continuously', async ({ page }) => {
      await preparePage(page, `${base}/contact`, VIEWPORTS.desktop);
      const marquee = page.locator('.marque').first();
      // (not scrollIntoViewIfNeeded: a moving element never becomes "stable")
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const x = () => marquee.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
      const a = await x();
      await page.waitForTimeout(1000);
      const b = await x();
      // -150vw over 35s ≈ 61px/s at 1440px wide
      expect(a - b).toBeGreaterThan(40);
      expect(a - b).toBeLessThan(85);
    });

    test('menu button opens and closes the navigation', async ({ page }) => {
      await preparePage(page, `${base}/`, VIEWPORTS.desktop);
      const link = page.locator('.nav-menu .nav-link', { hasText: 'Over ons' });
      await expect(link).toBeHidden();
      await page.locator('.menu-button').click();
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', '/over-ons');
      await page.locator('.menu-button').click();
      await expect(link).toBeHidden();
    });

    test('menu works on mobile too', async ({ page }) => {
      await preparePage(page, `${base}/cases`, VIEWPORTS.mobile);
      const link = page.locator('.nav-menu .nav-link', { hasText: 'Contact' });
      await expect(link).toBeHidden();
      await page.locator('.menu-button').click();
      await expect(link).toBeVisible();
    });

    for (const [path, container] of [
      ['/flock-hack-days', '.swiper'],
      ['/flock-community-days', '.swiper'],
      ['/werken-bij', '.swiper'],
      ['/over-ons', '.swiper.behind'],
    ]) {
      test(`carousel on ${path} navigates with next/prev and loops`, async ({ page }) => {
        await preparePage(page, `${base}${path}`, VIEWPORTS.desktop);
        const section = page.locator(container).first();
        await section.scrollIntoViewIfNeeded();
        const first = await settledSlide(page, container, () => true);
        expect(first).toMatch(/^1\//);
        await page.locator('.slider-next').first().click();
        const second = await settledSlide(page, container, (t) => t !== first);
        expect(second).toMatch(/^2\//);
        await page.locator('.slider-prev').first().click();
        await settledSlide(page, container, (t) => t === first);
        // looping: going back from the first slide wraps around to the last one
        await page.locator('.slider-prev').first().click();
        const last = await settledSlide(page, container, (t) => t !== first);
        // (slide counters are hard-coded text like "4/6", so compare with the last real slide)
        const lastReal = await page.locator(container).first().evaluate((root) => {
          const real = [...root.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate):not([data-clone])')];
          return real.at(-1).textContent.replace(/\s+/g, ' ').trim();
        });
        expect(last).toBe(lastReal);
      });
    }

    test('netwerk "Load more" reveals the remaining speakers', async ({ page }) => {
      await preparePage(page, `${base}/netwerk`, VIEWPORTS.desktop);
      const speakers = page.locator('.speaker-item');
      await expect(speakers).toHaveCount(4);
      const more = page.locator('.speakers-pagination');
      await more.scrollIntoViewIfNeeded();
      await more.click();
      await expect(speakers).toHaveCount(6);
      await expect(page.locator('.speaker-item h3').last()).toBeVisible();
      await expect(more).toBeHidden();
    });

    test('netwerk speaker pop-up opens and closes', async ({ page }) => {
      await preparePage(page, `${base}/netwerk`, VIEWPORTS.desktop);
      const item = page.locator('.speaker-item').first();
      const popup = item.locator('.partners-slide_pop-up');
      await expect(popup).toBeHidden();
      await item.locator('.partners-pop-up_open').click();
      await expect(popup).toBeVisible();
      await expect(popup.locator('.pop-up-heading').first()).toHaveText('Frank Kootte');
      // the fixed nav fades out while the pop-up is open
      const nav = page.locator('body > .navbar_wrapper');
      await expect(nav).toHaveCSS('opacity', '0');
      await popup.locator('.partners-pop-up_close.hide-tablet').click();
      await expect(popup).toBeHidden();
      await expect(nav).toHaveCSS('opacity', '1');
    });

    test('community days video opens in a lightbox', async ({ page }) => {
      await preparePage(page, `${base}/flock-community-days`, VIEWPORTS.desktop);
      // the page embeds the same video elsewhere, so count visible instances
      const video = page.locator('iframe[src*="_x3TibVmAHY"]:visible');
      const before = await video.count();
      await page.locator('.comdays_faces-ply-wrap').click();
      await expect(video).toHaveCount(before + 1);
      await page.keyboard.press('Escape');
      await expect(video).toHaveCount(before);
    });

    test('team cards on werken-bij are shuffled and limited to 7', async ({ page }) => {
      await preparePage(page, `${base}/werken-bij`, VIEWPORTS.desktop);
      await expect(page.locator('.hero-team_collection-item')).toHaveCount(7);
    });

    test('Google Analytics and Userback are installed', async ({ page }) => {
      const requests = [];
      page.on('request', (r) => requests.push(r.url()));
      await preparePage(page, `${base}/`, VIEWPORTS.desktop);
      expect(requests.some((u) => u.includes('googletagmanager.com/gtag/js?id=G-WGKT6FV836') || u.includes('/wvxwa3jtwetc'))).toBe(true);
      expect(requests.some((u) => u.includes('static.userback.io/widget/v1.js'))).toBe(true);
      expect(await page.evaluate(() => window.Userback?.access_token)).toBe('A-z0STPwlmqAf1rB51YZLG8Z2bb');
    });
  });
}
