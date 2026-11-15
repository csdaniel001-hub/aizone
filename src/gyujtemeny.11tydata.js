export default { eleventyComputed: {
  title: (d) => d.c && `${d.c.seo_title || d.c.title}`,
  ogTitle: (d) => d.c && d.c.title,
  description: (d) => d.c && d.c.description,
} };
