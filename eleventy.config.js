import { readFileSync } from 'node:fs';
import { HtmlBasePlugin } from '@11ty/eleventy';
import { imageShortcode, encodePath } from './lib/images.js';

const tech = JSON.parse(readFileSync('src/_data/tech.json', 'utf8'));

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ 'src/assets/images': 'assets/images' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/fonts': 'assets/fonts' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/js': 'assets/js' });
  eleventyConfig.addPassthroughCopy({ 'src/static': '/' });
  eleventyConfig.addWatchTarget('src/_includes/css/');

  // Root-relative URLs in the HTML ("/contact", "/assets/…") get the path prefix, so the site
  // also works from a sub folder (branch previews: PATH_PREFIX=/repo/preview/branch/).
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // GitHub Pages serves /foo from foo.html, so write pages as foo.html (not foo/index.html)
  eleventyConfig.addGlobalData('permalink', () => (data) => `${data.page.filePathStem}.html`);

  // "/contact.html" -> "/contact", "/index.html" -> "/"
  eleventyConfig.addFilter('cleanUrl', (url = '') => url.replace(/(index)?\.html$/, '').replace(/(.)\/$/, '$1') || '/');
  eleventyConfig.addFilter('url_encode_path', encodePath);
  eleventyConfig.addFilter('from', (list = [], n) => list.slice(n));
  eleventyConfig.addFilter('head', (list = [], n) => list.slice(0, n));
  eleventyConfig.addFilter('having', (list = [], key) => list.filter((item) => item.data[key] != null && item.data[key] !== false));
  eleventyConfig.addFilter('where', (list = [], key, value) => list.filter((item) => item.data[key] === value));
  eleventyConfig.addFilter('exceptUrl', (list = [], url) => list.filter((item) => item.url !== url));
  eleventyConfig.addFilter('bySlugs', (list = [], slugs = []) => slugs.map((s) => list.find((item) => item.page.fileSlug === s)).filter(Boolean));

  // technology lookup usable inside macros: {{ (id | tech).icon }}
  eleventyConfig.addFilter('tech', (id) => tech[id] ?? { name: id, icon: '' });

  // "2027-01-31" -> "31/1/2027" (Webflow's d/m/yyyy)
  eleventyConfig.addFilter('dmy', (value) => {
    const d = new Date(value);
    return `${d.getUTCDate()}/${d.getUTCMonth() + 1}/${d.getUTCFullYear()}`;
  });

  // "2024-06-06" -> "June 6, 2024" (Webflow's long date format)
  eleventyConfig.addFilter('longDate', (value) => new Date(value).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }));

  eleventyConfig.addShortcode('image', imageShortcode);

  const byOrder = (a, b) => a.data.order - b.data.order;
  eleventyConfig.addCollection('postsByDate', (api) => api.getFilteredByTag('posts').sort((a, b) => b.date - a.date));
  eleventyConfig.addCollection('videosByDate', (api) => api.getFilteredByTag('videos').sort((a, b) => b.date - a.date));
  eleventyConfig.addCollection('eventsOrdered', (api) => api.getFilteredByTag('events').sort(byOrder));
  eleventyConfig.addCollection('casesOrdered', (api) => api.getFilteredByTag('cases').sort((a, b) => a.data.order - b.data.order));

  return {
    dir: { input: 'src', output: '_site', includes: '_includes', layouts: '_includes/layouts', data: '_data' },
    templateFormats: ['njk', 'md', '11ty.js'],
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
    pathPrefix: process.env.PATH_PREFIX || '/',
  };
}
