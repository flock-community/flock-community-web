import { readFileSync, writeFileSync } from 'node:fs';
// One-off: generate src/over-ons.njk from the cleaned original markup (node scripts/migrate/extract.mjs scraped/pages/over-ons.html "body > section" --all > /tmp/oo.html)
import { parse } from 'node-html-parser';
const html = readFileSync('/tmp/oo.html', 'utf8');
const root = parse(`<root>${html}</root>`);
root.querySelectorAll('.flexbox-content_parent.hide, .video-cta.hide').forEach((e) => e.remove());
// youtube embed -> macro
const yt = root.querySelector('.youtube');
yt.replaceWith(parse(`{{ youtube("_I1hOz7sFmw", "HOE FLOCK IS ONTSTAAN - DE KEY ACHTER EEN GEZOND BEDRIJF", 0.5617021276595745, "youtube") }}`));
// kernwaarden -> front matter loop
const list = root.querySelector('.faq-container [role=list]');
const values = list.querySelectorAll('.kernwaarde').map((k) => ({ title: k.querySelector('h3').text.trim(), text: k.querySelector('.faq-body p').innerHTML }));
list.set_content(`
        {%- for value in coreValues %}
        <div role="listitem" class="kernwaarde animate-in">
          <div class="close-trigger">
            <div class="faq-icon-2">-</div>
          </div>
          <div class="kernwaarden_title-box">
            <h3 class="faq-heading">{{ value.title }}</h3>
          </div>
          <div class="faq-body">
            <div class="faq-body-cont">
              <p class="text-centered larger">{{ value.text | safe }}</p>
            </div>
          </div>
        </div>
        {%- endfor %}
      `);
// image srcsets -> image shortcode
let out = root.innerHTML.replace(/\n\s*\n/g, '\n');
out = out.replace(/<img src="([^"]+)" loading="lazy" sizes="([^"]+)" srcset="[^"]*" alt="([^"]*)" class="([^"]+)">/g, (m, src, sizes, alt, cls) => `{% image "${decodeURI(src)}", "${alt}", "${cls}", "${sizes}" %}`);
out = out.replace(/<img src="([^"]+)" loading="lazy" alt="([^"]*)" sizes="([^"]+)" srcset="[^"]*" class="([^"]+)">/g, (m, src, alt, sizes, cls) => `{% image "${decodeURI(src)}", "${alt}", "${cls}", "${sizes}" %}`);
const yaml = values.map((v) => `  - title: ${v.title}\n    text: "${v.text.replace(/&#x27;/g, "'").replace(/"/g, '\\"')}"`).join('\n');
writeFileSync('src/over-ons.njk', `---
pageLoad: hero
layout: page.njk
title: Over Ons - FLOCK. Community Software Engineering
description: "Flock.: a community of software engineering consultants helping clients with strategy, architecture, and execution. We listen, advise and implement. Our community offers jobs, events, workshops, and networking opportunities to help you grow your skills and build valuable connections. Join now and Fly High With The FLOCK."
pageTag: { label: Over ons, class: green page }
coreValues:
${yaml}
---
{%- from "components/youtube.njk" import youtube -%}
{%- from "components/gallery.njk" import galleryCountSlide -%}
<header class="header over-ons">
  <div class="container flex-centered">
    <div class="intro-wrapper animate-in">
      <h1 class="hero-title">Flock of birds</h1>
      <p class="hero-paragraph">We zijn Flock. – een community van software engineering consultants met kennis, passie en visie. Wij bouwen niet alleen: we begrijpen, adviseren en ontwerpen. Onze ambitie? Echte vooruitgang in de IT-markt, door techniek te koppelen aan inzicht en strategie. </p>
    </div>
  </div>
</header>
<div>
  {%- set videoSrc = "https://www.dropbox.com/s/z3nhmwiawd05pth/flock-video-slomo-reverse-compressed.mp4?raw=1&autoplay=1" %}{% include "partials/hero-video.njk" %}
  {% image "/assets/images/69144289953bc11464884567_flock-samengestelde_groepsfoto-laag_1 (1).jpg", "Flock teamfoto", "groepsfoto", "(max-width: 1600px) 100vw, 1600px" %}
  {% image "/assets/images/69144299fdaaadc70aa8755e_flock-samengestelde_groepsfoto-laag_2 (1).jpg", "Flock teamfoto", "groepsfoto", "(max-width: 1600px) 100vw, 1600px" %}
  <div class="mouse-left"></div>
  <div class="mouse-right"></div>
</div>
${out.trim()}
<div class="desktop-gallery-section comdays-page">
  <h2 class="text-centered animate-in">Achter de schermen</h2>
  <div class="gallery-wrapper">
    <div class="swiper behind" data-carousel>
      <div role="list" class="swiper-wrapper behind">
        {%- set slides = collections.gallery | sort(false, false, "data.order") %}
        {%- for slide in slides %}
        {{ galleryCountSlide(slide, loop.index, slides.length) }}
        {%- endfor %}
      </div>
    </div>
    {%- set controlsClass = "com-days" %}{% include "partials/carousel-controls.njk" %}
  </div>
</div>
`);
