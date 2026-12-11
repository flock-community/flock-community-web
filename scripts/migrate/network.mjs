// One-off migration for /netwerk:
//   speakers (both cmsload pages) -> src/_collections/speakers/*.md
//   client cards                  -> src/_collections/client-cases/*.md
//   logo walls                    -> src/_collections/organisations/*.md (kind: client | partner)
import { clearMarkdown, load, imagePath, text, writeMarkdown, recordSrcset, saveImageWidths } from './lib.mjs';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const shown = (el) => el && !/w-condition-invisible|w-dyn-bind-empty/.test(el.getAttribute('class'));
const img = (el) => { if (!el) return undefined; recordSrcset(el); return imagePath(el.getAttribute('src')); };

const SPEAKERS = 'src/_collections/speakers';
clearMarkdown(SPEAKERS);
let order = 0;
for (const page of ['netwerk', 'netwerk__page-2']) {
  load(page).querySelectorAll('.speaker-item').forEach((item) => {
    const left = item.querySelector('.partners-slide_pop-up-left-txt');
    const [role, ...bio] = left.querySelectorAll('p').map((p) => p.innerHTML.trim());
    const right = item.querySelector('.partners-slide_pop-up-right');
    const talkImg = right.querySelector('.partners-slide_pop-up-right-img');
    const name = text(left.querySelector('h3'));
    writeMarkdown(`${SPEAKERS}/${String(++order).padStart(2, '0')}-${slugify(name)}.md`, {
      name,
      order,
      company: text(item.querySelector('.boxtag-long')),
      role: text(item.querySelector('.partners-box > div:last-child p')),
      photo: img(item.querySelector('.speaker-pic img')),
      popupPhoto: img(item.querySelector('.partners-slide_pop-up-left-img')),
      talk: text(right.querySelector('h3')),
      talkImage: shown(talkImg) ? img(talkImg) : undefined,
      talkUrl: right.querySelector('a.button').getAttribute('href'),
    }, bio.map((p) => p.replace(/<br>/g, '<br>')).join('\n\n'));
    if (role !== text(item.querySelector('.partners-box > div:last-child p'))) console.warn('role differs', name, role);
  });
}

const CLIENTS = 'src/_collections/client-cases';
clearMarkdown(CLIENTS);
load('netwerk').querySelectorAll('.partners-case-item').forEach((item, i) => {
  const name = text(item.querySelector('h3'));
  writeMarkdown(`${CLIENTS}/${i + 1}-${slugify(name)}.md`, {
    name,
    order: i + 1,
    logo: img(item.querySelector('.partners-case-item-logo')),
    caseImage: img(item.querySelector('.partners-case-item_image img')),
    case: item.querySelector('.partners-case-item_intro a').getAttribute('href').split('/').pop(),
  }, item.querySelector('.partners-case-item_top p').innerHTML.trim());
});

const ORGS = 'src/_collections/organisations';
clearMarkdown(ORGS);
load('netwerk').querySelectorAll('.partners-logos-cont').forEach((list, k) => {
  const kind = k === 0 ? 'client' : 'partner';
  list.querySelectorAll('[role=listitem]').forEach((item, i) => {
    const logo = item.querySelector('img');
    const file = imagePath(logo.getAttribute('src'));
    const name = file.split('_').slice(1).join('_').replace(/\.\w+$/, '').replace(/[-_]/g, ' ');
    writeMarkdown(`${ORGS}/${kind}-${String(i + 1).padStart(2, '0')}-${slugify(name)}.md`, {
      name, kind, order: i + 1,
      logo: img(logo),
      url: item.querySelector('a').getAttribute('href'),
    });
  });
});
saveImageWidths();
