// Minimal static server that mimics GitHub Pages URL resolution:
//   /foo -> foo.html, /foo/ -> foo/index.html, unknown -> 404.html (status 404)
// Extra (baseline only): /path?xxx_page=N -> path__page-N.html (Webflow CMS pagination)
// Usage: node tests/support/static-server.mjs <rootDir> <port>
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve(process.argv[2]);
const port = Number(process.argv[3]);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.otf': 'font/otf', '.ttf': 'font/ttf', '.xml': 'application/xml', '.txt': 'text/plain',
  '.mp4': 'video/mp4',
};

async function isFile(p) {
  try { return (await stat(p)).isFile(); } catch { return false; }
}

async function resolvePath(urlPath, search) {
  const p = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  const base = join(root, p);
  if (!base.startsWith(root)) return null;
  const pg = search && new URLSearchParams(search);
  const pageParam = pg && [...pg].find(([k]) => /_page$/.test(k));
  const candidates = [];
  if (pageParam) candidates.push(`${base.replace(/\/$/, '')}__page-${pageParam[1]}.html`);
  candidates.push(base, `${base}.html`, join(base, 'index.html'));
  for (const c of candidates) if (await isFile(c)) return c;
  return null;
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let file = await resolvePath(url.pathname, url.search);
  let status = 200;
  if (!file) { status = 404; file = join(root, '404.html'); }
  try {
    const body = await readFile(file);
    res.writeHead(status, { 'content-type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('not found');
  }
}).listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
