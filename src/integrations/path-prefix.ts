// Branch previews are served from a sub folder (PATH_PREFIX=/repo/preview/branch/).
// After the build, root-relative URLs in the HTML ("/contact", "/assets/…", "/_astro/…")
// get the prefix — the same thing Eleventy's HtmlBasePlugin did. Pages and components
// can keep writing plain root-relative URLs.
import type { AstroIntegration } from 'astro';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ATTRS = ['href', 'src', 'poster', 'action'];

// attribute names are matched case-insensitively: React writes `srcSet`
export function prefixHtml(html: string, prefix: string): string {
  const add = (url: string) => (url.startsWith('/') && !url.startsWith('//') ? prefix + url.slice(1) : url);
  return html
    .replace(new RegExp(`(\\s(?:${ATTRS.join('|')})=")([^"]*)"`, 'gi'), (_, attr, url) => `${attr}${add(url)}"`)
    .replace(/(\ssrcset=")([^"]*)"/gi, (_, attr, set: string) =>
      `${attr}${set.split(',').map((c) => c.replace(/^(\s*)(\S+)/, (_m, ws, url) => ws + add(url))).join(',')}"`);
}

async function* htmlFiles(dir: string): AsyncGenerator<string> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

export default function pathPrefix(prefix = '/'): AstroIntegration {
  return {
    name: 'path-prefix',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (prefix === '/') return;
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          await writeFile(file, prefixHtml(await readFile(file, 'utf8'), prefix));
        }
      },
    },
  };
}
