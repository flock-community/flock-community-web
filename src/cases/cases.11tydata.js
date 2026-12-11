// Defaults for every case page (src/cases/*.md)
export default {
  layout: 'case.njk',
  templateEngineOverride: 'md', // case bodies are plain markdown
  tags: ['cases'],
  pageTag: { label: 'Case', class: 'page' },
  eleventyComputed: {
    // front matter: title, intro and optional metaTitle / metaDescription / ogImage overrides
    heading: (data) => data.title,
    description: (data) => data.metaDescription || data.intro,
    og: (data) => ({ title: data.title.trim(), description: data.metaDescription || data.intro, image: data.ogImage || '' }),
  },
};
