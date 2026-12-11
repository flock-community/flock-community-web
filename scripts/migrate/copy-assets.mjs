// One-off migration: copy images and fonts from the scrape into src/assets and
// generate a self-hosted fonts stylesheet from the Google Fonts CSS.
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SCRAPED = 'scraped/assets';
const CDN = join(SCRAPED, 'cdn.prod.website-files.com');
const IMAGES = 'src/assets/images';
const FONTS = 'src/assets/fonts';
mkdirSync(IMAGES, { recursive: true });
mkdirSync(FONTS, { recursive: true });

let images = 0;
for (const dir of ['60e1f1787616f6139570f60c', '60e2a988e3e965532c2765b0']) {
  for (const f of readdirSync(join(CDN, dir), { withFileTypes: true })) {
    if (!f.isFile() || /\.(otf|woff2?)$/i.test(f.name)) continue;
    cpSync(join(CDN, dir, f.name), join(IMAGES, f.name));
    images++;
  }
}

cpSync(join(CDN, '60e1f1787616f6139570f60c', '60e1f2d70bb6ada96d92c706_TechnaSans-Regular.otf'), join(FONTS, 'TechnaSans-Regular.otf'));

const gdir = join(SCRAPED, 'fonts.googleapis.com');
let css = readFileSync(join(gdir, readdirSync(gdir)[0]), 'utf8');
css = css.replace(/url\(https:\/\/fonts\.gstatic\.com\/s\/([a-z]+)\/v\d+\/([^)]+)\)/g, (_, family, file) => {
  mkdirSync(join(FONTS, family), { recursive: true });
  cpSync(join(SCRAPED, 'fonts.gstatic.com', 's', family, readdirSync(join(SCRAPED, 'fonts.gstatic.com', 's', family))[0], file), join(FONTS, family, file));
  return `url(/assets/fonts/${family}/${file})`;
});
css = css.replace(/font-display: swap;/g, '');
writeFileSync('src/_includes/css/fonts.css', `/* fonts: self-hosted Roboto + Roboto Condensed (from Google Fonts) and TechnaSans */

@font-face {
  font-family: Technasans;
  src: url(/assets/fonts/TechnaSans-Regular.otf) format("opentype");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

${css.trim()}
`);
console.log(`copied ${images} images`);
