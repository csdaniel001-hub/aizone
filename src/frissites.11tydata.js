export default { eleventyComputed: {
  title: (d) => d.u && `${d.u.seo_title || d.u.title}`,
  ogTitle: (d) => d.u && d.u.title,
  description: (d) => d.u && d.u.summary,
} };
