// One-off migration: /flock-hack-days and /flock-community-days CMS lists
//   past editions  -> src/_collections/editions/*.md  (series: hack-days | community-days)
//   carousel slides -> src/_collections/day-slides/*.md (series: …)
import { clearMarkdown, load, imagePath, text, writeMarkdown, recordSrcset, saveImageWidths } from './lib.mjs';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const shown = (el) => el && !/w-condition-invisible|w-dyn-bind-empty/.test(el.getAttribute('class'));
const PLATFORM = { '613235e03bfb63e46ec2e04d': 'linkedin', '613235ec69b7211a09a8f525': 'meetup', '61274cce45fc8217d489bea3': 'medium' };
const youtubeId = (iframe) => decodeURIComponent(iframe.getAttribute('src')).match(/youtube\.com\/embed\/([\w-]+)/)[1];

const EDITIONS = 'src/_collections/editions';
const SLIDES = 'src/_collections/day-slides';
clearMarkdown(EDITIONS);
clearMarkdown(SLIDES);

for (const series of ['hack-days', 'community-days']) {
  const page = load(`flock-${series}`);
  page.querySelectorAll('.is-past-events > [role=listitem]').forEach((item, i) => {
    const title = text(item.querySelector('h3'));
    const date = new Date(`${text(item.querySelector('.tag'))} UTC`).toISOString().slice(0, 10);
    const hosts = item.querySelectorAll('.hosted-by_img').filter(shown).map((img) => { recordSrcset(img); return imagePath(img.getAttribute('src')); });
    const button = item.querySelector('a.button');
    const platforms = button.querySelectorAll('img.m-small').filter(shown).map((img) => PLATFORM[img.getAttribute('src').split('/').pop().split('_')[0]]);
    writeMarkdown(`${EDITIONS}/${series}-${String(i + 1).padStart(2, '0')}-${slugify(title)}.md`, {
      title, series, order: i + 1, date,
      hosts,
      link: shown(button) ? button.getAttribute('href') : undefined,
      platforms: shown(button) && platforms.length ? platforms : undefined,
    });
  });
  page.querySelectorAll('.swiper-slide').forEach((slide, i) => {
    const title = text(slide.querySelector('h3'));
    const video = slide.querySelector('.video-com-days');
    const img = slide.querySelector('.gallery-pic img');
    if (shown(img)) recordSrcset(img);
    writeMarkdown(`${SLIDES}/${series}-${i + 1}-${slugify(title)}.md`, {
      title: slide.querySelector('h3').text, // CMS value verbatim (some have trailing spaces)
      series, order: i + 1,
      youtube: shown(video) ? youtubeId(video.querySelector('iframe')) : undefined,
      image: shown(img) ? imagePath(img.getAttribute('src')) : undefined,
      imageAlt: shown(img) && img.getAttribute('alt') !== title ? img.getAttribute('alt') : undefined,
      text: slide.querySelector('p').text.replace(/\s+/g, ' ').trim(),
    });
  });
}
saveImageWidths();
