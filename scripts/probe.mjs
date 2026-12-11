// Dev helper: open a page offline (as tests do), report errors, save a screenshot.
// Usage: node scripts/probe.mjs <url> [width] [out.png]
import { chromium } from '@playwright/test';
import { preparePage } from '../tests/support/snapshot.mjs';

const [url, width = '1440', out = '/tmp/probe.png'] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
page.on('console', (m) => m.type() === 'error' && console.log('console:', m.text()));
page.on('pageerror', (e) => console.log('pageerror:', e.message));
page.on('requestfailed', (r) => console.log('failed:', r.url().slice(0, 120), r.failure()?.errorText));
const res = await preparePage(page, url, { width: Number(width), height: 900 });
console.log('status', res.status(), 'height', await page.evaluate(() => document.documentElement.scrollHeight));
await page.screenshot({ path: out, fullPage: true, animations: 'disabled' });
await browser.close();
