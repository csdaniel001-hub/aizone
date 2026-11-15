export default { eleventyComputed: {
  title: (d) => d.p && `${d.p.seo_title || d.p.title + (d.p.title.length > 30 ? ': AI prompt' : ': AI prompt magyarul')}`,
  ogTitle: (d) => d.p && d.p.title,
  description: (d) => d.p && d.p.summary,
  adCategory: (d) => d.p && d.p.category,
} };
