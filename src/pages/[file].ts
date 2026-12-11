// Files only the production build has: the sitemap and GitHub Pages' CNAME (custom domain).
import type { APIRoute, GetStaticPaths } from 'astro';
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import site from '../data/site.json';
import { getCases } from '../lib/content';
import { production } from '../lib/env';

export const getStaticPaths: GetStaticPaths = () =>
  production ? [{ params: { file: 'sitemap.xml' } }, { params: { file: 'CNAME' } }] : [];

/** Last commit date of a source file (build time for uncommitted files) */
function lastModified(file: string): string {
  const out = execFileSync('git', ['log', '-1', '--format=%ct', '--', file], { encoding: 'utf8' }).trim();
  return (out ? new Date(Number(out) * 1000) : new Date()).toISOString();
}

async function sitemap(): Promise<string> {
  const pages = readdirSync('src/pages')
    .filter((f) => f.endsWith('.astro') && f !== '404.astro')
    .map((f) => ({ path: f === 'index.astro' ? '' : `/${f.replace(/\.astro$/, '')}`, file: `src/pages/${f}` }));
  const cases = (await getCases()).map((c) => ({ path: `/cases/${c.id}`, file: c.filePath! }));
  const urls = [...pages, ...cases].sort((a, b) => (a.path || '/').localeCompare(b.path || '/'));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${site.url}${u.path}</loc>\n    <lastmod>${lastModified(u.file)}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;
}

export const GET: APIRoute = async ({ params }) =>
  params.file === 'CNAME'
    ? new Response('www.flock.community\n')
    : new Response(await sitemap(), { headers: { 'Content-Type': 'application/xml' } });
