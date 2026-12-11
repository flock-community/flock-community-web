// Crawls https://www.flock.community and mirrors every page + asset into ./scraped
// Usage: node scripts/scrape.mjs [outDir]
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const ORIGIN = 'https://www.flock.community';
const OUT = process.argv[2] || 'scraped';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

const pages = new Map(); // path -> status
const assets = new Map(); // url -> local path
const queue = [];

const decode = (s) => s.replace(/&amp;/g, '&');

function normPage(href, base) {
  try {
    const u = new URL(decode(href), base);
    if (!['www.flock.community', 'flock.community'].includes(u.hostname)) return null;
    if (/\.(png|jpe?g|svg|gif|webp|pdf|mp4|css|js|ico|xml)$/i.test(u.pathname)) return null;
    let p = u.pathname.replace(/\/+$/, '') || '/';
    // keep Webflow CMS pagination (e.g. ?8d5d7c79_page=2)
    const pg = [...u.searchParams].find(([k]) => /_page$/.test(k));
    if (pg) p += `?${pg[0]}=${pg[1]}`;
    return p;
  } catch { return null; }
}

function assetLocalPath(u) {
  const url = new URL(u);
  let p = decodeURIComponent(url.pathname);
  if (p.endsWith('/')) p += 'index';
  // keep query for fonts.googleapis css etc.
  if (url.search && /googleapis/.test(url.hostname)) p += '_' + Buffer.from(url.search).toString('base64url') + '.css';
  return join('assets', url.hostname, p);
}

async function get(url, attempt = 0) {
  try {
    const res = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'follow' });
    return res;
  } catch (e) {
    if (attempt < 3) { await new Promise(r => setTimeout(r, 1000 * (attempt + 1))); return get(url, attempt + 1); }
    throw e;
  }
}

async function save(rel, data) {
  const f = join(OUT, rel);
  await mkdir(dirname(f), { recursive: true });
  await writeFile(f, data);
}

const ASSET_HOSTS = /^(cdn\.prod\.website-files\.com|uploads-ssl\.webflow\.com|d3e54v103j8qbb\.cloudfront\.net|ajax\.googleapis\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|assets-global\.website-files\.com|assets\.website-files\.com)$/;

function collectAssetUrls(text, base) {
  const out = new Set();
  const add = (raw) => {
    if (!raw || raw.startsWith('data:')) return;
    try {
      const u = new URL(decode(raw.trim()), base);
      if (ASSET_HOSTS.test(u.hostname)) out.add(u.href);
    } catch {}
  };
  for (const m of text.matchAll(/(?:src|href|data-src|poster|content)=["']([^"']+)["']/g)) add(m[1]);
  for (const m of text.matchAll(/srcset=["']([^"']+)["']/g)) m[1].split(',').forEach(s => add(s.trim().split(/\s+/)[0]));
  for (const m of text.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) add(m[1]);
  // WebFont.load families -> google fonts css
  for (const m of text.matchAll(/families:\s*\[([^\]]+)\]/g)) {
    const fams = [...m[1].matchAll(/"([^"]+)"/g)].map(x => x[1]);
    if (fams.length) out.add('https://fonts.googleapis.com/css?family=' + fams.map(encodeURIComponent).join('|').replace(/%20/g, '+'));
  }
  return out;
}

async function fetchAsset(u) {
  if (assets.has(u)) return;
  const local = assetLocalPath(u);
  assets.set(u, local);
  const res = await get(u);
  if (!res.ok) { console.warn('asset', res.status, u); return; }
  const buf = Buffer.from(await res.arrayBuffer());
  await save(local, buf);
  const ct = res.headers.get('content-type') || '';
  if (ct.includes('css')) {
    const nested = collectAssetUrls(buf.toString('utf8'), u);
    for (const n of nested) await fetchAsset(n);
  }
}

async function crawlPage(p) {
  const url = ORIGIN + p;
  const res = await get(url);
  pages.set(p, res.status);
  if (!res.ok) { console.warn('page', res.status, url); return; }
  const html = await res.text();
  const file = p === '/' ? 'index' : p.replace(/\?(\w+)_page=(\d+)/, '__page-$2');
  await save(join('pages', file + '.html'), html);
  for (const m of html.matchAll(/href=["']([^"'#]+)/g)) {
    const np = normPage(m[1], url);
    if (np && !pages.has(np) && !queue.includes(np)) queue.push(np);
  }
  for (const a of collectAssetUrls(html, url)) await fetchAsset(a);
  console.log('page', res.status, p);
}

const sitemap = await (await get(ORIGIN + '/sitemap.xml')).text();
await save('sitemap.xml', sitemap);
await save('robots.txt', await (await get(ORIGIN + '/robots.txt')).text());
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = normPage(m[1], ORIGIN);
  if (p && !queue.includes(p)) queue.push(p);
}
// common Webflow 404 page
queue.push('/404');

while (queue.length) {
  const p = queue.shift();
  if (pages.has(p)) continue;
  await crawlPage(p);
}

await save('manifest.json', JSON.stringify({
  origin: ORIGIN,
  scrapedAt: new Date().toISOString(),
  pages: Object.fromEntries([...pages].sort()),
  assets: Object.fromEntries([...assets].sort()),
}, null, 2));
console.log(`done: ${pages.size} pages, ${assets.size} assets`);
