// Migration helper: print cleaned, indented HTML for a selector in a scraped page,
// as a starting point for templates.
//   - CDN asset URLs -> /assets/images/<file>, absolute site links -> relative
//   - Webflow framework classes / attributes / IX2 initial inline styles removed
// Usage: node scripts/migrate/extract.mjs <file> <selector> [--all]
import { readFileSync } from 'node:fs';
import { parse } from 'node-html-parser';

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const INLINE = new Set(['a', 'span', 'em', 'strong', 'b', 'i', 'br', 'sup', 'sub', 'code', 'img', 'svg', 'input', 'label', 'button', 'select', 'textarea', 'iframe']);
const DROP_ATTRS = new Set(['data-w-id', 'data-wf-page', 'data-wf-site', 'data-wf-domain', 'data-wf-ignore', 'data-ix', 'fs-cmsload-element', 'fs-cmsload-mode', 'fs-cmsload-resetix']);
const KEEP_W = new Set([]);

export function cleanUrl(u) {
  return u
    .replace(/https:\/\/cdn\.prod\.website-files\.com\/[0-9a-f]{24}\/(?:css\/|js\/)?([^"\s,]+)/g, '/assets/images/$1')
    .replace(/https:\/\/(?:www\.)?flock\.community(\/[^"\s]*)?/g, (_, p) => p || '/');
}

function cleanClass(c) {
  return c.split(/\s+/).filter((x) => x && (!x.startsWith('w-') || KEEP_W.has(x)) && x !== 'w--current').join(' ');
}

function cleanStyle(s) {
  // drop IX2 initial states (opacity / transforms / display set by interactions)
  if (/transform:translate3d|opacity:0|^display:none$/.test(s.replace(/\s/g, ''))) {
    const rest = s.split(';').map((d) => d.trim()).filter((d) => d && !/^(-webkit-|-moz-|-ms-)?transform|^opacity|^display|^transform-style|^width:\s*0|^height:\s*0/.test(d));
    return rest.join(';');
  }
  return s;
}

function attrs(el) {
  const out = [];
  for (const [k, v] of Object.entries(el.attributes)) {
    if (DROP_ATTRS.has(k)) continue;
    let val = v;
    if (k === 'class') { val = cleanClass(v); if (!val) continue; }
    if (k === 'style') { val = cleanStyle(v); if (!val) continue; }
    if (['src', 'href', 'srcset', 'content', 'data-src'].includes(k)) val = cleanUrl(v);
    if (k === 'aria-current') continue;
    out.push(val === '' && !['alt', 'value'].includes(k) ? k : `${k}="${val.replace(/"/g, '&quot;')}"`);
  }
  if (el.classList?.contains('w--current')) out.push('aria-current="page"');
  return out.length ? ' ' + out.join(' ') : '';
}

/** Serialize children exactly (original whitespace, collapsed), with cleaned attributes. */
export function serialize(node) {
  let out = '';
  for (const child of node.childNodes) {
    if (child.nodeType === 3) { out += child.rawText.replace(/\s+/g, ' '); continue; }
    if (child.nodeType !== 1) continue;
    const tag = child.rawTagName.toLowerCase();
    const open = `<${tag}${attrs(child)}>`;
    if (VOID.has(tag)) out += open;
    else if (tag === 'svg') out += child.outerHTML.replace(/\s+/g, ' ').replace(/^<[^>]+>/, open);
    else out += `${open}${serialize(child)}</${tag}>`;
  }
  return out;
}

export function render(node, depth = 0) {
  const pad = '  '.repeat(depth);
  let html = '';
  for (const child of node.childNodes) {
    if (child.nodeType === 3) {
      const t = child.rawText.replace(/\s+/g, ' ');
      if (t.trim()) html += `${pad}${t.trim()}\n`;
      continue;
    }
    if (child.nodeType !== 1) continue;
    const tag = child.rawTagName.toLowerCase();
    const open = `<${tag}${attrs(child)}>`;
    if (VOID.has(tag)) { html += `${pad}${open}\n`; continue; }
    if (tag === 'svg' || tag === 'script' || tag === 'style' || tag === 'video') { html += `${pad}${child.outerHTML.replace(/\s+/g, ' ').replace(/^<[^>]+>/, open)}\n`; continue; }
    const kids = child.childNodes.filter((n) => n.nodeType === 1 || n.rawText.trim());
    const allInline = kids.every((n) => n.nodeType === 3 || INLINE.has(n.rawTagName?.toLowerCase()));
    if (allInline) {
      html += `${pad}${open}${serialize(child)}</${tag}>\n`;
    } else {
      html += `${pad}${open}\n${render(child, depth + 1)}${pad}</${tag}>\n`;
    }
  }
  return html;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [file, selector, all] = process.argv.slice(2);
  const root = parse(readFileSync(file, 'utf8'), { comment: false, blockTextElements: { script: true, style: true } });
  const els = all ? root.querySelectorAll(selector) : [root.querySelector(selector)];
  for (const el of els) process.stdout.write(render({ childNodes: [el] }));
}
