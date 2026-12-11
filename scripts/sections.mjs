// Print the top-level body sections of each page (tag.class) with a hash, to spot shared partials.
// Usage: node scripts/sections.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
const dir = 'scraped/pages';
const files = [...readdirSync(dir).filter(f => f.endsWith('.html')), ...readdirSync(join(dir, 'cases')).map(f => 'cases/' + f)];
const counts = new Map();
const rows = [];
for (const f of files) {
  const body = parse(readFileSync(join(dir, f), 'utf8')).querySelector('body');
  const secs = body.childNodes.filter(n => n.nodeType === 1 && n.rawTagName !== 'script').map(n => {
    const norm = n.outerHTML.replace(/ aria-current="page"| w--current/g, '').replace(/\s+/g, ' ');
    const h = createHash('md5').update(norm).digest('hex').slice(0, 6);
    const key = `${n.rawTagName}.${(n.getAttribute('class') || '').split(' ')[0]}#${h}`;
    counts.set(key, (counts.get(key) || 0) + 1);
    return key;
  });
  rows.push([f, secs]);
}
for (const [f, secs] of rows) console.log(f.padEnd(70), secs.map(k => counts.get(k) > 1 ? `${k}(x${counts.get(k)})` : k).join('  '));
