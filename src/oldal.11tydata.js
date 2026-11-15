export default { eleventyComputed: {
  title: (d) => d.pg && `${d.pg.seo_title || d.pg.title}`,
  ogTitle: (d) => d.pg && d.pg.title,
  description: (d) => d.pg && d.pg.description,
} };
