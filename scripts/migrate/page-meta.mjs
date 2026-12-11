// Print front matter (title/description/og) for a scraped page, as stored by base.njk.
// Usage: node scripts/migrate/page-meta.mjs <page>
import { load, imagePath, yaml } from './lib.mjs';
const page = load(process.argv[2]);
const m = (sel) => page.querySelector(sel)?.getAttribute('content');
const title = page.querySelector('title').text;
const description = m('meta[name="description"]');
const og = {};
if (m('meta[property="og:title"]') !== title) og.title = m('meta[property="og:title"]');
const ogDesc = m('meta[property="og:description"]');
if (ogDesc !== description) og.description = ogDesc ?? false;
const ogImage = m('meta[property="og:image"]');
if (ogImage !== undefined) og.image = imagePath(ogImage);
process.stdout.write(yaml({ title, description, og: Object.keys(og).length ? og : undefined }).trimStart() + '\n');
