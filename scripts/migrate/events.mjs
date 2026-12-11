// One-off migration: /events CMS list -> src/_collections/events/*.md
import { rmSync } from 'node:fs';
import { load, imagePath, text, writeMarkdown } from './lib.mjs';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const shown = (el) => el && !/w-condition-invisible|w-dyn-bind-empty/.test(el.getAttribute('class'));
const isoDate = (dmy) => { const [d, m, y] = dmy.split('/'); return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`; };

const DIR = 'src/_collections/events';
rmSync(DIR, { recursive: true, force: true });
load('events').querySelectorAll('.event-item').forEach((item, i) => {
  const [label, date] = item.querySelectorAll('.boxtag-long');
  const title = text(item.querySelector('h3'));
  const image = item.querySelector('.case-image_home');
  const logo = item.querySelector('.event-logo');
  const button = item.querySelector('a.button');
  const icons = button.querySelectorAll('img.m-small').filter(shown).map((img) => imagePath(img.getAttribute('src')).split('_').pop().replace(/\.\w+$/, '').replace(/ logo$/, ''));
  writeMarkdown(`${DIR}/${String(i + 1).padStart(2, '0')}-${slugify(title)}.md`, {
    title,
    order: i + 1,
    date: isoDate(text(date)),
    label: shown(label) ? text(label) : undefined,
    image: shown(image) ? imagePath(image.getAttribute('src')) : undefined,
    host: shown(logo) && logo.getAttribute('src') ? imagePath(logo.getAttribute('src')) : undefined,
    summary: text(item.querySelector('p.margin-bottom_m')) || undefined,
    link: shown(button) ? button.getAttribute('href') : undefined,
    platforms: icons.length ? icons : undefined,
  });
  console.log('event', i + 1, title);
});
