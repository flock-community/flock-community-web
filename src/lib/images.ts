// Responsive images: Webflow generated resized variants named "<name>-p-<width>.<ext>".
// `srcset()` lists the variants present in public/assets/images plus the original
// (its intrinsic width is recorded in src/data/imageWidths.json).
import { readdirSync } from 'node:fs';
import widths from '../data/imageWidths.json';

const IMAGES_DIR = 'public/assets/images';
const intrinsic: Record<string, number> = widths;

/** Encode a site path for use in src/srcset (spaces, commas, ...). */
export const encodePath = (path = '') => encodeURI(path).replace(/,/g, '%2C');

const variants = new Map<string, { file: string; width: number }[]>();
for (const file of readdirSync(IMAGES_DIR)) {
  const m = file.match(/^(.*)-p-(\d+)\.\w+$/);
  if (!m) continue;
  if (!variants.has(m[1])) variants.set(m[1], []);
  variants.get(m[1])!.push({ file, width: Number(m[2]) });
}
for (const list of variants.values()) list.sort((a, b) => a.width - b.width);

export function srcset(src: string): string {
  const file = src.split('/').pop()!;
  const stem = file.replace(/\.\w+$/, '');
  const dir = src.slice(0, src.length - file.length);
  const list = variants.get(stem);
  const width = intrinsic[file];
  if (!list || !width) return '';
  return [
    ...list.filter((v) => v.width < width).map((v) => `${encodePath(dir + v.file)} ${v.width}w`),
    `${encodePath(src)} ${width}w`,
  ].join(', ');
}
