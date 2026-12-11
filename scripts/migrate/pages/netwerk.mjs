// One-off: generate src/netwerk.njk from the cleaned original markup.
import { writeFileSync } from 'node:fs';
import { cleaned, setContent, replaceWith, youtubeToMacro, heroVideoToPartial, controlsToPartial, finish } from './lib.mjs';
import { pageFrontMatter } from './front-matter.mjs';

const PER_PAGE = 4;
const root = cleaned('netwerk', 'body > header, body > section');

const speakers = root.querySelector('.speakers-wrap');
speakers.setAttribute('id', 'speakers');
setContent(speakers, `
        {%- for speaker in speakerList | head(${PER_PAGE}) %}
        {{ speakerCard(speaker) }}
        {%- endfor %}
      `);
replaceWith(root.querySelector('[role=navigation]'), `{%- if speakerList.length > ${PER_PAGE} %}
      <template data-load-more-items="speakers">
        {%- for speaker in speakerList | from(${PER_PAGE}) %}
        {{ speakerCard(speaker) }}
        {%- endfor %}
      </template>
      <div role="navigation" aria-label="List" class="pagination">
        <a href="?8d5d7c79_page=2" aria-label="Next Page" class="button speakers-pagination" data-load-more="speakers">
          <div class="text-button">Load more</div>
        </a>
      </div>
      {%- endif %}`);

setContent(root.querySelector('.grid-4'), `
        {%- for client in collections["client-cases"] | sort(false, false, "data.order") %}
        {{ clientCase(client) }}
        {%- endfor %}
      `);
root.querySelectorAll('.partners-logos-cont').forEach((list, k) => setContent(list, `
          {%- for org in collections.organisations | where("kind", "${k === 0 ? 'client' : 'partner'}") | sort(false, false, "data.order") %}
          {{ logoItem(org) }}
          {%- endfor %}
        `));
youtubeToMacro(root);
heroVideoToPartial(root);
controlsToPartial(root);
writeFileSync('src/netwerk.njk', `${pageFrontMatter('netwerk', { pageTag: '{ label: Flock. netwerk, class: green page, wrapperClass: partners }' })}
{%- from "components/youtube.njk" import youtube -%}
{%- from "components/speaker.njk" import speakerCard -%}
{%- from "components/network.njk" import clientCase, logoItem with context -%}
{%- set speakerList = collections.speakers | sort(false, false, "data.order") -%}
${finish(root.innerHTML)}
`);
