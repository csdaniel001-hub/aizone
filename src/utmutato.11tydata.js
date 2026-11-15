export default { eleventyComputed: {
  title: (d) => d.g && `${d.g.seo_title || d.g.title}`,
  ogTitle: (d) => d.g && d.g.title,
  description: (d) => d.g && d.g.summary,
} };
