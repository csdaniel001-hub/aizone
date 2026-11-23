export default { eleventyComputed: {
  title: (d) => d.g && `${d.g.page.seo_title || (d.g.term + ': mit jelent?')}`,
  ogTitle: (d) => d.g && `${d.g.term}: mit jelent?`,
  description: (d) => d.g && d.g.page.summary,
} };
