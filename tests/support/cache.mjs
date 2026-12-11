import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

// Baseline renders never change (the scrape is frozen), so cache them between runs.
// Delete .cache/ (or set NO_BASELINE_CACHE=1) after re-scraping.
const CACHE = join(import.meta.dirname, '..', '..', '.cache', 'baseline');

export const slug = (p) => (p === '/' ? 'index' : p.replace(/^\//, '').replace(/[/?=]/g, '_'));

export async function cached(key, produce) {
  const file = join(CACHE, key);
  if (!process.env.NO_BASELINE_CACHE) {
    try { return await readFile(file); } catch {}
  }
  const value = await produce();
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, value);
  return value;
}
