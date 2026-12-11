// One-off migration: team members (/werken-bij) -> src/_collections/people/*.md
//                    blog posts (/blog, /blog-persoonlijk, /blog-technisch) -> src/_collections/posts/*.md
import { clearMarkdown, load, imagePath, text, writeMarkdown, recordSrcset, saveImageWidths } from './lib.mjs';

const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const shown = (el) => el && !/w-condition-invisible|w-dyn-bind-empty/.test(el.getAttribute('class'));
const isoDate = (dmy) => { const [d, m, y] = dmy.split('/'); return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`; };
const file = (src) => imagePath(src);

// --- people
const PEOPLE = 'src/_collections/people';
clearMarkdown(PEOPLE);
const people = new Map(); // image path -> slug
load('werken-bij').querySelectorAll('.hero-team_collection-item').forEach((item, i) => {
  const img = item.querySelector('img');
  recordSrcset(img);
  const name = text(item.querySelector('.name'));
  const slug = slugify(name);
  people.set(file(img.getAttribute('src')), slug);
  writeMarkdown(`${PEOPLE}/${slug}.md`, { name, order: i + 1, photo: file(img.getAttribute('src')), team: true });
});

// --- posts
const POSTS = 'src/_collections/posts';
clearMarkdown(POSTS);
const category = {};
const summary = {};
for (const [page, cat] of [['blog-persoonlijk', 'persoonlijk'], ['blog-technisch', 'technisch']]) {
  load(page).querySelectorAll('.flexbox-child').forEach((card) => {
    const title = text(card.querySelector('h3'));
    category[title] = cat;
    const p = card.querySelector('.box > p');
    if (p) summary[title] = p.text.replace(/\s+/g, ' ');
    recordSrcset(card.querySelector('.image_cover'));
  });
}
// the homepage shows the latest post with an excerpt
const excerpt = {};
{
  const latest = load('index').querySelectorAll('.columns-3 > div')[2];
  excerpt[text(latest.querySelector('h3'))] = latest.querySelector('p').text.replace(/\s+/g, ' ').trim();
}
const PLATFORM = { '613235e03bfb63e46ec2e04d': 'linkedin', '613235ec69b7211a09a8f525': 'meetup', '61274cce45fc8217d489bea3': 'medium' };
let unknown = 0;
load('blog').querySelectorAll('.flexbox-child').forEach((card) => {
  const title = text(card.querySelector('h3'));
  const thumb = card.querySelector('.image_cover');
  recordSrcset(thumb);
  const authors = card.querySelectorAll('.head-img').map((img) => {
    recordSrcset(img);
    const photo = file(img.getAttribute('src'));
    if (!people.has(photo)) {
      // former team member: only known by photo
      const slug = `former-${++unknown}`;
      people.set(photo, slug);
      writeMarkdown(`${PEOPLE}/${slug}.md`, { name: '', photo, team: false });
    }
    return people.get(photo);
  });
  const link = card.querySelector('a.button');
  const platforms = link.querySelectorAll('img.m-small').filter(shown).map((img) => PLATFORM[img.getAttribute('src').split('/').pop().split('_')[0]]);
  const date = isoDate(text(card.querySelector('.box_tag-top .tag')));
  writeMarkdown(`${POSTS}/${date}-${slugify(title)}.md`, {
    title,
    date,
    category: category[title],
    image: file(thumb.getAttribute('src')),
    imageAlt: thumb.getAttribute('alt') !== title ? thumb.getAttribute('alt') : undefined,
    summary: summary[title],
    excerpt: excerpt[title],
    url: link.getAttribute('href'),
    platforms: platforms.length ? platforms : undefined,
    authors: authors.length ? authors : undefined,
  });
  console.log('post', date, category[title], title);
});
saveImageWidths();
