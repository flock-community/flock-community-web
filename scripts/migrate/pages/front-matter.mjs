import { execFileSync } from 'node:child_process';

/** Front matter block: layout + title/description/og from the original + extra raw YAML lines. */
export function pageFrontMatter(page, extra = {}) {
  const meta = execFileSync('node', ['scripts/migrate/page-meta.mjs', page], { encoding: 'utf8' })
    .replace(/\nog:\n  image: "[^"]*"\n?/, '\n') // the site-wide default og:image
    .trim();
  return ['---', 'layout: page.njk', meta, ...Object.entries(extra).map(([k, v]) => `${k}: ${v}`), '---'].join('\n');
}
