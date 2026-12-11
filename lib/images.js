// Responsive images: Webflow generated resized variants named "<name>-p-<width>.<ext>".
// The `image` shortcode builds srcset from the variants present in src/assets/images
// plus the original (its intrinsic width is recorded in src/_data/imageWidths.json).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const IMAGES_DIR = 'src/assets/images';
const widths = JSON.parse(readFileSync('src/_data/imageWidths.json', 'utf8'));

/** Encode a site path for use in src/srcset (spaces, commas, ...). */
export const encodePath = (path = '') => encodeURI(path).replace(/,/g, '%2C');

const variants = new Map(); // "<stem>" -> [{ file, width }]
for (const file of readdirSync(IMAGES_DIR)) {
  const m = file.match(/^(.*)-p-(\d+)\.\w+$/);
  if (!m) continue;
  if (!variants.has(m[1])) variants.set(m[1], []);
  variants.get(m[1]).push({ file, width: Number(m[2]) });
}
for (const list of variants.values()) list.sort((a, b) => a.width - b.width);

export function srcset(src) {
  const file = src.split('/').pop();
  const stem = file.replace(/\.\w+$/, '');
  const dir = src.slice(0, src.length - file.length);
  const list = variants.get(stem);
  if (!list || !widths[file]) return '';
  return [...list.filter((v) => v.width < widths[file]).map((v) => `${encodePath(dir + v.file)} ${v.width}w`), `${encodePath(src)} ${widths[file]}w`].join(', ');
}

const escapeAttr = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** {% image src, alt, class, sizes, loading %} */
export function imageShortcode(src, alt = '', cls = '', sizes = '', loading = 'lazy') {
  if (!src) return '';
  const set = sizes ? srcset(src) : '';
  return `<img src="${encodePath(src)}" loading="${loading}" alt="${escapeAttr(alt)}"${set ? ` sizes="${sizes}" srcset="${set}"` : ''}${cls ? ` class="${cls}"` : ''}>`;
}
