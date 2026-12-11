// One-off: generate src/index.njk from the cleaned original markup.
import { writeFileSync } from 'node:fs';
import { cleaned, setContent, replaceWith, youtubeToMacro, heroVideoToPartial, finish } from './lib.mjs';
import { pageFrontMatter } from './front-matter.mjs';

const root = cleaned('index', 'body > header, body > section, body > div.clients-section');
replaceWith(root.querySelector('header .team'), '{% include "partials/team.njk" %}');
root.querySelectorAll('.clients-section .collection-list').forEach((list) => setContent(list, `
        {%- for org in collections.organisations | where("kind", "client") | sort(false, false, "data.order") %}
        <div role="listitem" class="collection-item">{% image org.data.logo, "", "image", "100vw" %}</div>
        {%- endfor %}
      `));
// featured video
replaceWith(root.querySelector('article.content').closest('[role=listitem]'), `{%- set video = (collections.videos | bySlugs([featuredVideo]))[0] %}
          <div role="listitem" class="_100-width">
            <article class="content animate-in">
              <div class="box_tag-top">
                <div class="tag">{{ video.date | dmy }}</div>
                {%- if video.data.duration %}
                <div class="tag yellow length">{{ video.data.duration }}</div>
                {%- endif %}
              </div>
              <div class="box">
                <div class="video-item-title">
                  <h3 class="text-centered">{{ video.data.title }}</h3>
                </div>
                <div class="_100-width">
                  {{ youtube(video.data.youtube, video.data.title) }}
                </div>
                <div class="video-item-p">
                  <p class="text-center text-centered">{{ video.data.description }}</p>
                </div>
              </div>
            </article>
          </div>`);
// quote
replaceWith(root.querySelector('.quote-wrapper'), `{%- set author = (collections.people | bySlugs([quote.author]))[0] %}
        <div role="listitem" class="quote-wrapper animate-in">
          <div class="head-wrapper_onpage animate-in">{% image author.data.photo, "", "head-img", "100vw" %}</div>
          <div class="quote-div animate-in">
            <div class="quote-max-width">
              <p class="quote">{{ quote.text }}</p>
            </div>
            <p class="cap-head">{{ quote.source }}</p>
            <div class="flex-wrapper">
              <img src="/assets/images/60e2a82e7616f6b5b273b9f9_small-line.svg" loading="lazy" alt="" class="small-line">
              <p>{{ author.data.name }} - {{ quote.role }}</p>
            </div>
          </div>
        </div>`);
// three columns: featured event, featured case, latest blog post
const cols = root.querySelectorAll('.columns-3 > div');
cols.forEach((c) => c.setAttribute('class', 'col'));
replaceWith(cols[0].querySelector('[role=listitem]'), '{{ featuredEventCard(featuredEvent) }}');
replaceWith(cols[1].querySelector('[role=listitem]'), '{{ featuredCaseCard((collections.cases | bySlugs([featuredCase]))[0]) }}');
replaceWith(cols[2].querySelector('[role=listitem]'), '{{ latestPostCard(collections.postsByDate[0]) }}');
youtubeToMacro(root);
heroVideoToPartial(root);
writeFileSync('src/index.njk', `${pageFrontMatter('index', {
  pageTag: `
  beforeNav: true
  links:
    - { label: Community Days, url: /flock-community-days, color: "#0ae6ab" }
    - { label: Over ons, url: /over-ons, color: "#f0e043" }
    - { label: Flock. Days, url: /flock-hack-days, color: "#23e5db" }`,
  mobileTeam: '[vincent-de-bruijn, angelo-groot, kasper-peulen, tom-westerhuis, goffert-van-gool, florian-putker, julius-van-dis, sjors-engels]',
  featuredVideo: 'how-why-we-started-a-new-company',
  quote: `
  text: "“Pleasure in the job puts perfection in the work.” "
  source: Aristotle, father of Western philosophy
  author: vincent-de-bruijn
  role: Software engineer bij Flock.`,
  featuredEvent: `
  title: Hackweek Edition 10 YEARS
  image: /assets/images/6aaa4d19b68e3f232997e825_david-tip-KeTZcPnlIjE-unsplash.jpg
  host: /assets/images/6718a387c8f2be256c125a55_FLOCK_Bird_icon_10x10cm.png
  text: "Van 21 t/m 26 september trekken alle Flock.ers een week lang samen op om te hacken op een (nog) geheime locatie. Extra bijzonder: dit jaar is het een jubileumeditie, want we doen het voor de 10e keer! Photo credits: David Tip on Unsplash"
  link: "https://www.linkedin.com/posts/flockcommunity_flock-bestaat-dit-jaar-10-jaar-daarom-hielden-activity-7513538919259488256-BWec?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAAojLQB6JrqSFwc6kCMduK1ku0AMoCIFrc"
  platforms: [linkedin]`,
  featuredCase: 'server-components-integration-at-bol',
  pageLoad: 'home',
})}
{%- from "components/youtube.njk" import youtube -%}
{%- from "components/home.njk" import featuredEventCard, featuredCaseCard, latestPostCard with context -%}
${finish(root.innerHTML)}
`);
