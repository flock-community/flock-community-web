// One-off migration: "about" gallery carousel (/werken-bij, /over-ons) -> src/_collections/gallery/*.md
import { clearMarkdown, load, imagePath, text, writeMarkdown, recordSrcset, saveImageWidths } from './lib.mjs';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'slide';
const DIR = 'src/_collections/gallery';
clearMarkdown(DIR);
load('werken-bij').querySelectorAll('.swiper-slide').forEach((slide, i) => {
  const img = slide.querySelector('.gallery-pic img');
  recordSrcset(img);
  const title = text(slide.querySelector('h3'));
  writeMarkdown(`${DIR}/${i + 1}-${slugify(title)}.md`, {
    title,
    order: i + 1,
    image: imagePath(img.getAttribute('src')),
    imageAlt: img.getAttribute('alt') !== title ? img.getAttribute('alt') : undefined,
    text: slide.querySelector('p').text.replace(/\s+/g, ' ').trim(),
  });
  console.log('slide', i + 1, title);
});
saveImageWidths();
