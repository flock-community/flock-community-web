// One-off migration: cases (CMS collection) -> src/cases/*.md + src/_data/tech.json
import { readdirSync, writeFileSync } from 'node:fs';
import { load, imagePath, text, writeMarkdown, richTextToMarkdown, recordSrcset, saveImageWidths } from './lib.mjs';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const technologies = {};
const techRef = (img) => {
  const name = img.getAttribute('alt');
  const icon = imagePath(img.getAttribute('src'));
  const id = slugify(name || icon.split('_').pop().replace(/\.\w+$/, ''));
  technologies[id] ??= { name, icon };
  return id;
};

// order, accent color and thumbnail come from the /cases overview
const overview = load('cases');
const listed = overview.querySelectorAll('.case-item').map((item, order) => {
  const href = item.querySelector('a.case_image').getAttribute('href');
  const thumb = item.querySelector('a.case_image img');
  recordSrcset(thumb);
  return {
    slug: href.split('/').pop(),
    order: order + 1,
    color: item.querySelector('.boxtag-long').getAttribute('style')?.match(/color:\s*([^;]+)/)?.[1],
    summary: text(item.querySelector('p.larger')),
    thumbnail: imagePath(thumb.getAttribute('src')),
  };
});

for (const file of readdirSync('scraped/pages/cases')) {
  const slug = file.replace(/\.html$/, '');
  const page = load(`cases/${slug}`);
  const meta = (sel) => page.querySelector(sel)?.getAttribute('content');
  const info = listed.find((c) => c.slug === slug);
  const title = page.querySelector('h1').text.replace(/\s+/g, ' '); // CMS value, trailing spaces included
  const intro = text(page.querySelector('.hero-paragraph'));
  const bg = page.querySelector('.casepage_image-background');
  recordSrcset(bg);
  const fm = {
    title,
    order: info.order,
    intro,
    color: info.color,
    thumbnail: info.thumbnail,
    background: imagePath(bg?.getAttribute('src')),
    technologies: page.querySelectorAll('.container.cases-page .techno-case-top-icons img').map(techRef),
    video: page.querySelector('.header-hero-bg-video source')?.getAttribute('src'),
  };
  // only store meta when it differs from what the layout derives from title/intro
  if (page.querySelector('title').text !== title) fm.metaTitle = page.querySelector('title').text;
  if (meta('meta[name="description"]') !== intro) fm.metaDescription = meta('meta[name="description"]');
  if (info.summary !== intro) fm.summary = info.summary;
  for (const [k, v] of [['og:title', title.trim()], ['og:description', fm.metaDescription ?? intro]]) {
    if (meta(`meta[property="${k}"]`) !== v) console.warn(`${slug}: ${k} differs:`, meta(`meta[property="${k}"]`));
  }
  if (meta('meta[property="og:image"]')) fm.ogImage = imagePath(meta('meta[property="og:image"]'));
  writeMarkdown(`src/cases/${slug}.md`, fm, richTextToMarkdown(page.querySelector('.case-box .w-richtext')));
  console.log('case', info.order, slug);
}

// technologies used elsewhere (case cards) are recorded on the pages that use them
writeFileSync('src/_data/tech.json', JSON.stringify(technologies, null, 2) + '\n');
saveImageWidths();
