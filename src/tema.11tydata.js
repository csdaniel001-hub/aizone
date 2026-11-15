export default { eleventyComputed: {
  title: (d) => d.c && `${d.c.seo_title || d.c.title + ' AI promptok'}`,
  ogTitle: (d) => d.c && (d.c.seo_title || d.c.title),
  description: (d) => d.c && d.c.description,
  adCategory: (d) => d.c && d.c.slug,
} };
