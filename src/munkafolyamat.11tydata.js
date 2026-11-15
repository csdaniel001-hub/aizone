export default { eleventyComputed: {
  title: (d) => d.w && `${d.w.title}: AI munkafolyamat`,
  ogTitle: (d) => d.w && d.w.title,
  description: (d) => d.w && `${d.w.summary} ${d.w.steps.length} egymásra épülő prompt, lépésenként másolható.`,
} };
