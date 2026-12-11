// Helpers for generating page templates from the cleaned original markup
// (output of scripts/migrate/extract.mjs). One-off migration tooling.
import { execFileSync } from 'node:child_process';
import { parse } from 'node-html-parser';

/** Cleaned markup of `selector` (all matches) on a scraped page, as a parsed fragment. */
export function cleaned(page, selector) {
  const html = execFileSync('node', ['scripts/migrate/extract.mjs', `scraped/pages/${page}.html`, selector, '--all'], { encoding: 'utf8' });
  return parse(`<root>${html}</root>`).querySelector('root');
}

/** Replace a node with raw template text. */
export function replaceWith(node, template) {
  node.replaceWith(parse(template));
}

/** Replace a node's children with raw template text. */
export function setContent(node, template) {
  node.set_content(template);
}

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

/** <img … srcset …> -> {% image %} shortcode (srcset is rebuilt from the image variants). */
export function imagesToShortcodes(html) {
  return html.replace(/<img [^>]*srcset="[^"]*"[^>]*>/g, (tag) => {
    const args = [decodeURI(attr(tag, 'src')), attr(tag, 'alt') ?? '', attr(tag, 'class') ?? '', attr(tag, 'sizes')];
    if (attr(tag, 'loading') === 'eager') args.push('eager');
    return `{% image ${args.map((a) => JSON.stringify(a)).join(', ')} %}`;
  });
}

/** Embedly / YouTube iframe wrappers -> youtube macro call. */
export function youtubeToMacro(root) {
  root.querySelectorAll('iframe').forEach((iframe) => {
    const src = decodeURIComponent(iframe.getAttribute('src') || '');
    const id = src.match(/youtube\.com\/embed\/([\w-]+)/)?.[1];
    if (!id) return;
    const wrapper = iframe.parentNode;
    const ratio = Number(wrapper.getAttribute('style')?.match(/padding-top:([\d.]+)%/)?.[1] ?? 56.20608899297424) / 100;
    const title = iframe.getAttribute('title') && iframe.getAttribute('title') !== 'YouTube embed' ? iframe.getAttribute('title') : '';
    replaceWith(wrapper, `{{ youtube(${JSON.stringify(id)}, ${JSON.stringify(title)}, ${ratio}, ${JSON.stringify(wrapper.getAttribute('class') || '')}) }}`);
  });
}

/** Inline SVG icons that exist as includes. */
export function iconsToIncludes(html) {
  return html.replace(/<div class="arrow-small"><svg[\s\S]*?<\/svg><\/div>/g, '<div class="arrow-small">{% include "icons/arrow-small.svg" %}</div>');
}

/** Carousel prev/next controls -> partial. */
export function controlsToPartial(root) {
  root.querySelectorAll('.prev_next').forEach((el) => {
    const cls = el.getAttribute('class').replace('prev_next', '').trim();
    replaceWith(el, `{%- set controlsClass = ${JSON.stringify(cls)} %}{% include "partials/carousel-controls.njk" %}`);
  });
}

/** Hero background video -> partial. */
export function heroVideoToPartial(root) {
  root.querySelectorAll('.header-hero-bg-video').forEach((v) => {
    const src = v.querySelector('source').getAttribute('src');
    const extra = v.getAttribute('class').replace('header-hero-bg-video', '').trim();
    replaceWith(v, `{%- set videoSrc = ${JSON.stringify(src)} %}{%- set videoClass = ${JSON.stringify(extra)} %}{% include "partials/hero-video.njk" %}`);
  });
}

export function finish(html) {
  return iconsToIncludes(imagesToShortcodes(html)).replace(/\n\s*\n/g, '\n').trim();
}
