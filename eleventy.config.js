import { readFileSync } from 'node:fs';
import { imageShortcode, encodePath } from './lib/images.js';

const tech = JSON.parse(readFileSync('src/_data/tech.json', 'utf8'));

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ 'src/assets/images': 'assets/images' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/fonts': 'assets/fonts' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/js': 'assets/js' });
  eleventyConfig.addPassthroughCopy({ 'src/static': '/' });
  eleventyConfig.addWatchTarget('src/_includes/css/');

  // GitHub Pages serves /foo from foo.html, so write pages as foo.html (not foo/index.html)
  eleventyConfig.addGlobalData('permalink', () => (data) => `${data.page.filePathStem}.html`);

  // "/contact.html" -> "/contact", "/index.html" -> "/"
  eleventyConfig.addFilter('cleanUrl', (url = '') => url.replace(/(index)?\.html$/, '').replace(/(.)\/$/, '$1') || '/');
  eleventyConfig.addFilter('url_encode_path', encodePath);
  eleventyConfig.addFilter('head', (list = [], n) => list.slice(0, n));
  eleventyConfig.addFilter('exceptUrl', (list = [], url) => list.filter((item) => item.url !== url));
  eleventyConfig.addFilter('bySlugs', (list = [], slugs = []) => slugs.map((s) => list.find((item) => item.page.fileSlug === s)).filter(Boolean));

  // technology lookup usable inside macros: {{ (id | tech).icon }}
  eleventyConfig.addFilter('tech', (id) => tech[id] ?? { name: id, icon: '' });

  eleventyConfig.addShortcode('image', imageShortcode);

  eleventyConfig.addCollection('casesOrdered', (api) => api.getFilteredByTag('cases').sort((a, b) => a.data.order - b.data.order));

  return {
    dir: { input: 'src', output: '_site', includes: '_includes', layouts: '_includes/layouts', data: '_data' },
    templateFormats: ['njk', 'md', '11ty.js'],
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
  };
}
