import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const manifest = JSON.parse(readFileSync(join(import.meta.dirname, '..', '..', 'scraped', 'manifest.json'), 'utf8'));

/** All page paths of the original site (CMS pagination variants excluded). */
export const PAGES = Object.keys(manifest.pages).filter((p) => !p.includes('?')).sort();

/** Optional filter for the TDD loop: PAGES_FILTER=cases npx playwright test */
export const SELECTED_PAGES = process.env.PAGES_FILTER
  ? PAGES.filter((p) => p.includes(process.env.PAGES_FILTER))
  : PAGES;

export const BASELINE = 'http://localhost:8081';
export const CANDIDATE = process.env.CANDIDATE_URL || 'http://localhost:8080';

/** Webflow breakpoints */
export const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 991, height: 1000 },
  landscape: { width: 767, height: 900 },
  mobile: { width: 479, height: 850 },
};
