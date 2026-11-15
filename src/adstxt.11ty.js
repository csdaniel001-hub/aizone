// ads.txt is only generated when the setting has content.
export default class {
  data() {
    return {
      eleventyExcludeFromCollections: true,
      eleventyComputed: { permalink: (d) => (String(d.site.ads_txt || '').trim() ? '/ads.txt' : false) },
    };
  }
  render(d) {
    return String(d.site.ads_txt || '').trim() + '\n';
  }
}
