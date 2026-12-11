// Network routing for tests: everything is served offline and deterministically.
//  - baseline: Webflow CDN / Google Fonts / jsdelivr / slick are served from scraped/assets
//  - both: analytics, feedback widgets, video embeds etc. are blocked
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const ASSETS = join(import.meta.dirname, '..', '..', 'scraped', 'assets');

const MIRRORED_HOSTS = new Set([
  'cdn.prod.website-files.com', 'd3e54v103j8qbb.cloudfront.net', 'ajax.googleapis.com',
  'fonts.gstatic.com', 'cdn.jsdelivr.net', 'kenwheeler.github.io',
]);

const TYPES = {
  '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.woff2': 'font/woff2', '.otf': 'font/otf',
};

async function fulfillFile(route, file) {
  try {
    const body = await readFile(file);
    await route.fulfill({ status: 200, body, contentType: TYPES[extname(file).toLowerCase()] || 'application/octet-stream' });
  } catch {
    await route.fulfill({ status: 404, body: '' });
  }
}

/** @param {import('@playwright/test').Page} page */
export async function routeOffline(page) {
  // The original shuffles team cards with Math.random. A constant makes both the original
  // and the rebuild produce the same order (as long as they use the same algorithm).
  await page.addInitScript(() => { Math.random = () => 0.5; });
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
      // Webflow/Cloudflare first-party analytics beacons on the baseline
      if (/^\/[A-Za-z0-9]{30,}\//.test(url.pathname)) return route.abort();
      return route.continue();
    }
    if (url.protocol === 'data:') return route.continue();
    if (url.hostname === 'fonts.googleapis.com') {
      const dir = join(ASSETS, 'fonts.googleapis.com');
      const { readdir } = await import('node:fs/promises');
      const [css] = await readdir(dir);
      return fulfillFile(route, join(dir, css));
    }
    if (MIRRORED_HOSTS.has(url.hostname)) {
      return fulfillFile(route, join(ASSETS, url.hostname, decodeURIComponent(url.pathname)));
    }
    // GA, Userback, YouTube, embedly, Dropbox video, ... -> blocked
    return route.abort();
  });
}
