// Dev helper: compare bounding boxes of elements between the original and the rebuild.
// Usage: node scripts/boxes.mjs <path> "<selector>[,<selector>...]" [width] [--styles=prop1,prop2]
// Requires both servers (npm run serve:baseline / serve:build) or the Playwright webServers.
import { chromium } from '@playwright/test';
import { preparePage } from '../tests/support/snapshot.mjs';

const [path, selectors, width = '1440', ...rest] = process.argv.slice(2);
const styles = (rest.find((a) => a.startsWith('--styles=')) || '').replace('--styles=', '').split(',').filter(Boolean);
const browser = await chromium.launch();

async function measure(base) {
  const page = await browser.newPage();
  await preparePage(page, base + path, { width: Number(width), height: 900 });
  const out = await page.evaluate(({ selectors, styles }) => selectors.split(',').flatMap((sel) =>
    [...document.querySelectorAll(sel.trim())].slice(0, 6).map((el, i) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return `${sel.trim()}[${i}] x=${Math.round(r.x)} y=${Math.round(r.y + scrollY)} w=${Math.round(r.width)} h=${Math.round(r.height)}` +
        (styles.length ? ' ' + styles.map((s) => `${s}=${cs.getPropertyValue(s)}`).join(' ') : '');
    })), { selectors, styles });
  await page.close();
  return out;
}

const [a, b] = await Promise.all([measure('http://localhost:8081'), measure('http://localhost:8080')]);
for (let i = 0; i < Math.max(a.length, b.length); i++) {
  const same = a[i] === b[i];
  console.log(`${same ? '  ' : '≠ '}orig: ${a[i] ?? '-'}\n${same ? '  ' : '≠ '}new:  ${b[i] ?? '-'}`);
}
await browser.close();
