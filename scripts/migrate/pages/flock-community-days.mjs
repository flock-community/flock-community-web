// One-off: generate src/flock-community-days.njk from the cleaned original markup.
import { writeFileSync } from 'node:fs';
import { cleaned, setContent, youtubeToMacro, heroVideoToPartial, controlsToPartial, finish } from './lib.mjs';
import { pageFrontMatter } from './front-matter.mjs';

const root = cleaned('flock-community-days', '.page-wrapper > header, .page-wrapper > section, .page-wrapper > div.desktop-gallery-section');
setContent(root.querySelector('.swiper-wrapper'), `
        {%- for slide in collections.daySlides | where("series", "community-days") | sort(false, false, "data.order") %}
        {{ daySlide(slide, loop.index) }}
        {%- endfor %}
      `);
root.querySelector('.swiper').setAttribute('data-carousel', '');
setContent(root.querySelector('.is-past-events'), `
          {%- for edition in collections.editions | where("series", "community-days") | sort(false, false, "data.order") %}
          {{ editionCard(edition) }}
          {%- endfor %}
        `);
// Webflow lightbox -> data-lightbox-youtube
root.querySelectorAll('.comdays_faces-ply-wrap').forEach((a) => {
  const json = JSON.parse(a.querySelector('script').text);
  a.querySelector('script').remove();
  a.setAttribute('data-lightbox-youtube', json.items[0].url.match(/v=([\w-]+)/)[1]);
  a.setAttribute('aria-label', 'Bekijk de video');
});
youtubeToMacro(root);
heroVideoToPartial(root);
controlsToPartial(root);
writeFileSync('src/flock-community-days.njk', `${pageFrontMatter('flock-community-days', { pageTag: '{ label: Flock. Community DAYS, class: green page }', pageWrapper: 'true' })}
{%- from "components/youtube.njk" import youtube -%}
{%- from "components/days.njk" import daySlide, editionCard with context -%}
${finish(root.innerHTML)}
`);
