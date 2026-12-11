// Dev helper: detect cascade regressions in the hand-organized CSS.
// Renders the *original* HTML (JS disabled) twice: with the original Webflow stylesheet and
// with [Webflow framework part + our bundle]. Any computed-style difference on an element is
// caused by our CSS (cascade order, dropped/edited rules), independent of template changes.
// Usage: node scripts/cascade-check.mjs [pageFilter] [--widths=1440,991,767,479]
// Needs: baseline server on :8081 and a fresh build in _site.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES } from '../tests/support/pages.mjs';
import { routeOffline } from '../tests/support/routes.mjs';

const filter = process.argv.slice(2).find((a) => !a.startsWith('--'));
const widths = (process.argv.find((a) => a.startsWith('--widths=')) || '--widths=1440,991,767,479').split('=')[1].split(',').map(Number);
const ORIGINAL_CSS = readFileSync('scraped/assets/cdn.prod.website-files.com/60e1f1787616f6139570f60c/css/flockcommunity.webflow.shared.b28903674.css', 'utf8');
const FRAMEWORK = ORIGINAL_CSS.split('\n').slice(0, 2093).join('\n');
const OURS = readFileSync('_site/assets/css/site.css', 'utf8');
// With JS disabled the original's WebFont loader doesn't run: give both variants our fonts.
const FONTS = readFileSync('src/_includes/css/fonts.css', 'utf8');
// Intentional differences (state handled by our JS instead of Webflow's inline styles, etc.)
const IGNORE = [
  /^div\.navbar \| display: block → flow-root/,
  /^div\.nav-transparant \| opacity/,
  /^img\.menu_kruis \| (opacity|transform)/,
  /^div\.nav-menu \| (display|float|position)/,
  // w-inline-block's max-width now applies to all a.button (no visual effect)
  /^a\.button[.a-z-]* \| max-width: none → 100%/,
  // Webflow pagination classes are replaced by .pagination markup in netwerk.njk
  /^a\.button\.speakers-pagination \|/, /^div\. \| (display|justify-content): (flex|center)/,
  // .hide has no effect on .column-3 in the original; the template omits it
  /^div\.column-3\.hide \|/,
];
const PROPS = ['display', 'position', 'float', 'top', 'left', 'right', 'bottom', 'width', 'height', 'min-height', 'max-width',
  'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'text-transform', 'text-align', 'color',
  'background-color', 'background-image', 'border-top-width', 'border-top-color', 'opacity', 'transform', 'z-index',
  'flex-direction', 'justify-content', 'align-items', 'grid-template-columns', 'overflow-x', 'overflow-y', 'object-fit', 'clear'];

const browser = await chromium.launch();
const context = await browser.newContext({ javaScriptEnabled: false });

async function computed(path, width, css) {
  const page = await context.newPage();
  await routeOffline(page);
  await page.route('**/flockcommunity.webflow.shared.*.css', (r) => r.fulfill({ contentType: 'text/css', body: css }));
  await page.route('http://localhost:8081/assets/**', (r) => {
    const file = join('_site', decodeURIComponent(new URL(r.request().url()).pathname));
    try { r.fulfill({ body: readFileSync(file) }); } catch { r.fulfill({ status: 404 }); }
  });
  // the original <link> carries an SRI hash, which would block a substituted stylesheet
  await page.route(`http://localhost:8081${path}`, async (r) => {
    const res = await r.fetch();
    r.fulfill({ response: res, body: (await res.text()).replace(/ integrity="[^"]*"/g, '') });
  });
  await page.setViewportSize({ width, height: 900 });
  await page.goto(`http://localhost:8081${path}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const result = await page.evaluate((PROPS) => {
    const norm = (v) => v.replace(/url\("?[^")]*\/([^/")]+)"?\)/g, 'url($1)');
    return [...document.body.querySelectorAll('*')].map((el) => {
      const cs = getComputedStyle(el);
      const desc = `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).filter((c) => !c.startsWith('w-')).join('.') : ''}`;
      return [desc, Object.fromEntries(PROPS.map((p) => [p, norm(cs.getPropertyValue(p))]))];
    });
  }, PROPS);
  await page.close();
  return result;
}

const issues = new Map();
for (const path of PAGES.filter((p) => !filter || p.includes(filter))) {
  for (const width of widths) {
    const [a, b] = await Promise.all([computed(path, width, FONTS + '\n' + ORIGINAL_CSS), computed(path, width, FRAMEWORK + '\n' + OURS)]);
    a.forEach(([desc, styles], i) => {
      for (const p of PROPS) {
        if (styles[p] !== b[i][1][p]) {
          const key = `${desc} | ${p}: ${styles[p]} → ${b[i][1][p]}`;
          if (IGNORE.some((re) => re.test(key))) continue;
          const entry = issues.get(key) || { count: 0, where: new Set() };
          entry.count++; entry.where.add(`${path}@${width}`);
          issues.set(key, entry);
        }
      }
    });
  }
}
for (const [key, { count, where }] of [...issues].sort()) console.log(`${String(count).padStart(4)}× ${key}   [${[...where].slice(0, 3).join(' ')}${where.size > 3 ? ' …' : ''}]`);
console.log(`\n${issues.size} distinct differences`);
await browser.close();
