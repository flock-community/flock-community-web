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

  return {
    dir: { input: 'src', output: '_site', includes: '_includes', layouts: '_includes/layouts', data: '_data' },
    templateFormats: ['njk', 'md', '11ty.js'],
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
  };
}
