// One-off: generate src/flock-hack-days.njk from the cleaned original markup.
import { writeFileSync } from 'node:fs';
import { cleaned, setContent, youtubeToMacro, heroVideoToPartial, controlsToPartial, finish } from './lib.mjs';
import { pageFrontMatter } from './front-matter.mjs';

const root = cleaned('flock-hack-days', 'body > header, body > section, body > div.desktop-gallery-section');
setContent(root.querySelector('.swiper-wrapper'), `
        {%- for slide in collections.daySlides | where("series", "hack-days") | sort(false, false, "data.order") %}
        {{ daySlide(slide, loop.index) }}
        {%- endfor %}
      `);
root.querySelector('.swiper').setAttribute('data-carousel', '');
setContent(root.querySelector('.is-past-events'), `
          {%- for edition in collections.editions | where("series", "hack-days") | sort(false, false, "data.order") %}
          {{ editionCard(edition) }}
          {%- endfor %}
        `);
youtubeToMacro(root);
heroVideoToPartial(root);
controlsToPartial(root);
writeFileSync('src/flock-hack-days.njk', `${pageFrontMatter('flock-hack-days', { pageTag: '{ label: Flock. days, class: green page }' })}
{%- from "components/youtube.njk" import youtube -%}
{%- from "components/days.njk" import daySlide, editionCard with context -%}
${finish(root.innerHTML)}
`);
