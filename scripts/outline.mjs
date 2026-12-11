// Print an indented outline of an HTML file (tag.classes [attrs] "text").
// Usage: node scripts/outline.mjs <file> [cssSelector] [maxDepth]
import { readFileSync } from 'node:fs';
import { parse } from 'node-html-parser';

const [file, selector = 'body', maxDepth = '99'] = process.argv.slice(2);
const root = parse(readFileSync(file, 'utf8'), { comment: false, blockTextElements: { script: true, style: true } });
const KEEP_ATTRS = ['href', 'src', 'data-w-id', 'id', 'style', 'role', 'alt', 'target', 'fs-cmsload-element', 'fs-cmsload-mode', 'data-collapse', 'data-animation', 'data-delay', 'data-autoplay', 'data-infinite', 'data-nav-spacing', 'data-duration', 'data-easing', 'data-hide-arrows', 'data-disable-swipe', 'data-autoplay-limit', 'data-iteration', 'data-current', 'data-default', 'data-wf-page', 'aria-label', 'loading', 'sizes', 'width', 'height', 'allow', 'title', 'data-w-tab', 'data-src', 'data-poster-url', 'data-video-urls', 'data-autoplay', 'data-loop', 'data-wf-ignore', 'action', 'method', 'name', 'type', 'placeholder', 'value', 'for'];

function short(v, n = 90) { v = v.replace(/\s+/g, ' ').trim(); return v.length > n ? v.slice(0, n) + '…' : v; }

function walk(node, depth) {
  if (depth > Number(maxDepth)) return;
  for (const child of node.childNodes) {
    const pad = '  '.repeat(depth);
    if (child.nodeType === 3) {
      const t = short(child.rawText.replace(/&nbsp;/g, ' '));
      if (t) console.log(`${pad}"${t}"`);
      continue;
    }
    if (child.nodeType !== 1) continue;
    const tag = child.rawTagName?.toLowerCase();
    if (tag === 'script' || tag === 'style') { console.log(`${pad}<${tag}> ${short(child.innerHTML, 60)}`); continue; }
    const cls = child.getAttribute('class');
    const attrs = KEEP_ATTRS.filter((a) => child.hasAttribute(a)).map((a) => `${a}=${short(child.getAttribute(a), a === 'style' ? 200 : 70)}`);
    console.log(`${pad}${tag}${cls ? '.' + cls.trim().split(/\s+/).join('.') : ''}${attrs.length ? ' [' + attrs.join(' ') + ']' : ''}`);
    walk(child, depth + 1);
  }
}

for (const el of root.querySelectorAll(selector)) { console.log(`=== ${selector}`); walk(el, 0); }
