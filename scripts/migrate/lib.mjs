// Shared helpers for the one-off content migration scripts.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';
import { parse } from 'node-html-parser';
import TurndownService from 'turndown';
import { cleanUrl } from './extract.mjs';

export const PAGES = 'scraped/pages';

export function load(path) {
  return parse(readFileSync(`${PAGES}/${path}.html`, 'utf8'), { comment: false, blockTextElements: { script: true, style: true } });
}

/** "/assets/images/<file>" from any Webflow CDN URL (decoded file name). */
export function imagePath(url) {
  if (!url) return '';
  return decodeURIComponent(cleanUrl(url));
}

/** Records intrinsic widths of originals from Webflow srcset strings (e.g. "foo.jpg 3000w"). */
export const imageWidths = existsSync('src/_data/imageWidths.json') ? JSON.parse(readFileSync('src/_data/imageWidths.json', 'utf8')) : {};
export function recordSrcset(img) {
  const src = img?.getAttribute('src');
  const srcset = img?.getAttribute('srcset');
  if (!src || !srcset) return;
  const file = imagePath(src).split('/').pop();
  for (const part of srcset.split(',')) {
    const [url, w] = part.trim().split(/\s+/);
    if (imagePath(url).split('/').pop() === file) imageWidths[file] = parseInt(w, 10);
  }
}
export function saveImageWidths() {
  const sorted = Object.fromEntries(Object.entries(imageWidths).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync('src/_data/imageWidths.json', JSON.stringify(sorted, null, 2) + '\n');
}

/** Decode HTML entities in text content. */
export function text(el) {
  return (el?.text ?? '').replace(/\s+/g, ' ').trim();
}

/** Minimal YAML serializer for front matter (strings are always quoted). */
export function yaml(value, indent = '') {
  if (Array.isArray(value)) {
    if (!value.length) return ' []';
    return value.map((v) => (typeof v === 'object' && v !== null
      ? `\n${indent}- ${yaml(v, indent + '  ').trimStart()}`
      : `\n${indent}- ${scalar(v)}`)).join('');
  }
  if (typeof value === 'object' && value !== null) {
    return Object.entries(value).filter(([, v]) => v !== undefined).map(([k, v]) =>
      (typeof v === 'object' && v !== null ? `\n${indent}${k}:${yaml(v, indent + '  ')}` : `\n${indent}${k}: ${scalar(v)}`)).join('');
  }
  return ' ' + scalar(value);
}
function scalar(v) {
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  return JSON.stringify(String(v));
}

export function writeMarkdown(file, frontMatter, body = '') {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `---${yaml(frontMatter)}\n---\n${body ? '\n' + body.trim() + '\n' : ''}`);
}

/** Webflow rich text HTML -> markdown (raw HTML kept for figures). */
export function richTextToMarkdown(el) {
  const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*', br: '\\' });
  td.keep(['figure']);
  // a paragraph holding only <br> is a visible blank line: keep it as HTML
  td.addRule('brParagraph', {
    filter: (n) => n.nodeName === 'P' && !n.textContent.trim() && n.querySelector('br'),
    replacement: (_, node) => `\n\n<p>${'<br>'.repeat(node.querySelectorAll('br').length)}</p>\n\n`,
  });
  // a trailing <br> at the end of a block has no visual effect
  td.addRule('br', {
    filter: 'br',
    replacement: (_, node) => {
      let next = node.nextSibling;
      while (next && next.nodeType === 3 && !next.textContent.trim()) next = next.nextSibling;
      return next ? '\\\n' : '';
    },
  });
  // emphasis that markdown can't express (punctuation only) stays HTML
  td.addRule('punctuationEm', {
    filter: (n) => ['EM', 'I'].includes(n.nodeName) && /^[\s\p{P}]+$/u.test(n.textContent),
    replacement: (content) => `<em>${content}</em>`,
  });
  // blockquotes hold bare text in the original (markdown would wrap it in a styled <p>)
  td.addRule('blockquote', {
    filter: 'blockquote',
    replacement: (_, node) => `\n\n<blockquote>${node.innerHTML.trim()}</blockquote>\n\n`,
  });
  // zero-width-joiner spacer paragraphs are visible spacing: keep them as &zwj;
  td.addRule('zwj', { filter: (n) => n.nodeName === 'P' && n.textContent === '‍', replacement: () => '\n\n&zwj;\n\n' });
  td.addRule('figure', {
    filter: 'figure',
    replacement: (_, node) => {
      const img = node.querySelector('img');
      const style = node.getAttribute('style');
      const align = (node.getAttribute('class') || '').match(/w-richtext-align-(\w+)/)?.[1];
      return `\n\n<figure class="align-${align}"${style ? ` style="${style}"` : ''}><div><img src="${imagePath(img.getAttribute('src'))}" loading="lazy" alt="${img.getAttribute('alt') || ''}"></div></figure>\n\n`;
    },
  });
  const md = td.turndown(el.innerHTML.replace(/<p><\/p>/g, ''));
  return md.replace(/\n{3,}/g, '\n\n');
}

/** Remove generated markdown from a collection folder (keeps *.11tydata.js). */
export function clearMarkdown(dir) {
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir)) if (f.endsWith('.md')) rmSync(`${dir}/${f}`);
}
