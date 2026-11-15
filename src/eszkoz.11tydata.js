export default { eleventyComputed: {
  title: (d) => d.t && `${d.t.seo_title || d.t.name + ' promptok magyarul'}`,
  ogTitle: (d) => d.t && (d.t.seo_title || d.t.name),
  description: (d) => d.t && d.t.description,
} };
