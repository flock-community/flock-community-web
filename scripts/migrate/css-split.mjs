// One-off migration: split the site part of the Webflow stylesheet into component files.
// Drops unused rules (see scripts/css-audit.mjs) and Webflow framework (w-*) rules, renames
// Webflow state classes, and groups each component's responsive rules with its base rules.
// Usage: node scripts/migrate/css-split.mjs <outDir>
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import postcss from 'postcss';

const out = process.argv[2] || 'src/assets/css';
const CSS = 'scraped/assets/cdn.prod.website-files.com/60e1f1787616f6139570f60c/css/flockcommunity.webflow.shared.b28903674.css';
const unused = new Set(JSON.parse(readFileSync('.cache/css-audit.json', 'utf8')).unusedSelectors);

// first matching prefix (of the selector's first class / element) wins
const FILES = [
  ['tokens', [':root']],
  ['base', ['body', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'a:hover', 'ul', 'li', 'blockquote', 'span', 'img', 'heading', 'paragraph', 'link', 'bold', 'text-span']],
  ['layout', ['container', 'section', 'flexbox', 'flex', 'columns', 'column', 'grid', 'wrapper', 'div-block', '_100-width', 'full', 'page-wrapper', 'utility', 'footerflex', 'space', 'line', 'pattern', 'left', 'right']],
  ['nav', ['navbar', 'nav', 'menu', 'logo']],
  ['footer', ['footer', 'marque', 'social', 'join', 'contact']],
  ['buttons', ['button', 'text-button', 'arrow', 'm-small', 'icon']],
  ['tags', ['page-tag', 'tag', 'boxtag', 'box_tag', 'box-tag']],
  ['hero', ['header', 'hero', 'team', 'head', 'name', 'mouse', 'intro', 'titles', 'title', 'sub', 'groepsfoto']],
  ['cards', ['content', 'box', 'case', 'casepage', 'thumbnail', 'technologie', 'technologien', 'techno', 'image', 'small', 'counter', 'dark', 'empty', 'clients']],
  ['carousel', ['swiper', 'slider', 'slide', 'prev', 'next', 'fs', 'collection', 'gallery', 'desktop', 'smallerscreens', 'larger']],
  ['events', ['event', 'hosted', 'filter', 'tabs', 'checkbox', 'checkmark']],
  ['network', ['partners', 'speaker', 'speakers', 'pop', 'close']],
  ['video', ['video', 'play', 'youtube', 'w-embed-youtubevideo']],
  ['community-days', ['comdays', 'com', 'edition', 'hackdays', 'plateau', 'kernwaarde', 'kernwaarden', 'quote', 'faq', 'vacatures', 'werken', 'cap']],
  ['utilities', ['text', 'margin', 'no', 'hide', 'justify', 'animate', 'rotated', 'dont', 'y', 'h1', 'h2', 'h3', 'p', 'w-pagination']],
];

const STATE_RENAMES = [
  [/\.w--current/g, '[aria-current="page"]'],
  [/\.w--open/g, '.is-open'],
];

const fileFor = (selector) => {
  const first = (selector.match(/^\s*[.]?([A-Za-z0-9_:-]+)/) || [])[1] || selector;
  for (const [file, prefixes] of FILES) {
    if (prefixes.some((p) => first === p || first.startsWith(p + '-') || first.startsWith(p + '_') || (p.length > 2 && first.startsWith(p)))) return file;
  }
  return 'misc';
};

const MEDIA_ORDER = ['', 'screen and (max-width: 991px)', 'screen and (max-width: 767px)', 'screen and (max-width: 479px)'];
const buckets = {}; // file -> media -> [css]
const add = (file, media, css) => {
  ((buckets[file] ??= {})[media] ??= []).push(css);
};

const root = postcss.parse(readFileSync(CSS, 'utf8').split('\n').slice(2093).join('\n'));
const fontFaces = [];
root.each((node) => {
  if (node.type === 'atrule' && node.name === 'font-face') { fontFaces.push(node.toString()); return; }
  const media = node.type === 'atrule' && node.name === 'media' ? node.params : '';
  const rules = media ? node.nodes : [node];
  for (const rule of rules) {
    if (rule.type !== 'rule' || unused.has(rule.selector)) continue;
    let selector = rule.selector;
    // drop framework-only selectors from selector lists
    const parts = rule.selectors.filter((s) => !/^\.w-(?!embed-youtubevideo|pagination)/.test(s));
    if (!parts.length) continue;
    selector = parts.join(',\n');
    for (const [re, to] of STATE_RENAMES) selector = selector.replace(re, to);
    const clone = rule.clone({ selector });
    clone.raws.before = '\n';
    add(fileFor(parts[0]), media, clone.toString().replace(/^\n/, '').replace(/^ {2}/gm, (m) => m));
  }
});

mkdirSync(out, { recursive: true });
const indent = (s) => s.split('\n').map((l) => (l ? '  ' + l : l)).join('\n');
for (const [file, medias] of Object.entries(buckets)) {
  let css = `/* ${file} */\n`;
  if (file === 'tokens') css += '\n' + fontFaces.join('\n\n') + '\n';
  const keys = Object.keys(medias).sort((a, b) => MEDIA_ORDER.indexOf(a) - MEDIA_ORDER.indexOf(b));
  for (const media of keys) {
    const body = medias[media].map((r) => r.replace(/^\s+/gm, (m) => m).trim()).join('\n\n');
    css += media ? `\n@media ${media} {\n${indent(body)}\n}\n` : `\n${body}\n`;
  }
  writeFileSync(join(out, `${file}.css`), css);
  console.log(file.padEnd(16), Object.values(medias).flat().length, 'rules');
}
