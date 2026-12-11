// Record the intrinsic width of every original image that has a Webflow srcset, on all pages.
import { readdirSync } from 'node:fs';
import { load, recordSrcset, saveImageWidths } from './lib.mjs';

const pages = readdirSync('scraped/pages', { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => f.replace(/\.html$/, ''));
for (const p of pages) load(p).querySelectorAll('img[srcset]').forEach(recordSrcset);
saveImageWidths();
