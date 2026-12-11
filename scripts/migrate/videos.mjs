// One-off migration: /flock-tv CMS list -> src/_collections/videos/*.md
import { clearMarkdown, load, text, writeMarkdown } from './lib.mjs';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const shown = (el) => el && !/w-condition-invisible|w-dyn-bind-empty/.test(el.getAttribute('class'));
const isoDate = (dmy) => { const [d, m, y] = dmy.split('/'); return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`; };

const DIR = 'src/_collections/videos';
clearMarkdown(DIR);
load('flock-tv').querySelectorAll('.video-item').forEach((item) => {
  const [date, length] = item.querySelectorAll('.box_tag-top .tag');
  const title = text(item.querySelector('h3'));
  const src = decodeURIComponent(item.querySelector('iframe').getAttribute('src'));
  const p = item.querySelector('.video-item-p p');
  const iso = isoDate(text(date));
  writeMarkdown(`${DIR}/${iso}-${slugify(title)}.md`, {
    title,
    date: iso,
    duration: shown(length) ? text(length) : undefined,
    youtube: src.match(/youtube\.com\/embed\/([\w-]+)/)[1],
    description: shown(p) ? text(p) : undefined,
  });
});
