// Report which Webflow CSS rules are used by the scraped pages.
// Usage: node scripts/css-audit.mjs  -> prints summary; writes .cache/css-audit.json
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import postcss from 'postcss';
import selectorParser from 'postcss-selector-parser';

const CSS = 'scraped/assets/cdn.prod.website-files.com/60e1f1787616f6139570f60c/css/flockcommunity.webflow.shared.b28903674.css';
const pagesDir = 'scraped/pages';
const files = [...readdirSync(pagesDir).filter(f => f.endsWith('.html')).map(f => join(pagesDir, f)), ...readdirSync(join(pagesDir, 'cases')).map(f => join(pagesDir, 'cases', f))];
const used = new Set();
for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/class="([^"]*)"/g)) m[1].split(/\s+/).filter(Boolean).forEach(c => used.add(c));
// classes added at runtime by Webflow / Swiper
['w--open', 'w--current', 'w--nav-menu-open', 'w--nav-dropdown-open', 'w-mod-js', 'w-mod-touch', 'w-mod-ix'].forEach(c => used.add(c));

const root = postcss.parse(readFileSync(CSS, 'utf8'));
const report = { used: 0, unused: 0, unusedSelectors: [] };
root.walkRules(rule => {
  if (rule.parent.type === 'atrule' && /keyframes/.test(rule.parent.name)) return;
  const keep = rule.selectors.filter(sel => {
    let ok = true;
    selectorParser(s => s.walkClasses(c => { if (!used.has(c.value)) ok = false; })).processSync(sel);
    return ok;
  });
  if (keep.length) report.used++; else { report.unused++; report.unusedSelectors.push(rule.selector); }
});
mkdirSync('.cache', { recursive: true });
writeFileSync('.cache/css-audit.json', JSON.stringify(report, null, 2));
console.log(`rules used: ${report.used}, unused: ${report.unused}`);
