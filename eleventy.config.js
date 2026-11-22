import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { md, PLACEHOLDER } from './lib/content.js';

const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export default function (config) {
  config.addPassthroughCopy({ 'src/assets': 'assets' });
  config.addPassthroughCopy({ 'src/admin': 'admin' });
  config.addPassthroughCopy({ 'node_modules/qrcode-generator/dist/qrcode.js': 'assets/qrcode.js' });
  config.addPassthroughCopy({ 'src/apple-touch-icon.png': 'apple-touch-icon.png', 'src/favicon.ico': 'favicon.ico' });
  // the version tag only changes when style.css or app.js changes, so an unrelated edit does not re-upload every page
  config.addGlobalData('buildId', createHash('sha1').update(readFileSync('src/assets/style.css')).update(readFileSync('src/assets/app.js')).digest('hex').slice(0, 8));
  config.addPassthroughCopy({ 'src/htaccess.txt': '.htaccess' });
  config.addPassthroughCopy({ 'src/53c37978aa233605188d17ec176c0842.txt': '53c37978aa233605188d17ec176c0842.txt' }); // IndexNow-kulcs, lásd lib/indexnow.js
  for (const f of ['inter-latin-wght-normal.woff2', 'inter-latin-ext-wght-normal.woff2']) {
    config.addPassthroughCopy({ [`node_modules/@fontsource-variable/inter/files/${f}`]: `assets/fonts/${f}` });
  }
  config.addWatchTarget('./content/');

  config.addFilter('md', (s) => md.render(String(s || '')));
  // Megosztási kép útvonala: minden oldalnak saját kártya (lib/og.js készíti a build után), a főoldal a közös képet kapja.
  config.addFilter('ogImage', (url) => (!url || url === '/' ? '/og/home.png' : '/og' + String(url).replace(/\/$/, '') + '.png') + '?v=6');
  config.addFilter('fold', fold);
  // 2026-11-12 -> 2026. november 12.
  const MONTHS = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
  // keep hyphenated words (e-mail, AI-jal) on one line in big headings, so "E-" never ends a line
  config.addFilter('nobreak', (s) => esc(s).replace(/[^\s]*\S-\S[^\s]*/g, (w) => `<span class="nw">${w}</span>`));
  config.addFilter('huDate', (s) => { const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[1]}. ${MONTHS[+m[2] - 1]} ${+m[3]}.` : s; });
  // Meta descriptions: cut at a sentence or word boundary so search results never truncate mid-word.
  config.addFilter('metaDesc', (s) => { s = String(s || '').replace(/\s+/g, ' ').trim(); if (s.length <= 155) return s; const cut = s.slice(0, 155); const dot = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf(': ')); return dot > 90 ? cut.slice(0, dot + 1).replace(/:$/, '.') : cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…'; });
  config.addFilter('rssDate', (d) => new Date(String(d) + 'T08:00:00Z').toUTCString());
  config.addFilter('clip', (s, n) => { s = String(s || '').replace(/\s*\n\s*/g, ' '); return s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + ' …' : s; });
  config.addFilter('limit', (arr, n) => (arr || []).slice(0, n));
  config.addFilter('hunum', (n) => String(n).replace('.', ','));
  config.addFilter('luminance', (hex) => { const c = [0, 2, 4].map((i) => { const v = parseInt(String(hex).slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; });
  // Safe JSON for <script type="application/json"> and JSON-LD blocks.
  config.addFilter('jsonScript', (v) => JSON.stringify(v).replace(/</g, '\\u003c'));
  // Prompt text with the [PLACEHOLDERS] marked up (also works without JavaScript).
  config.addFilter('markPrompt', (s) => esc(s).replace(PLACEHOLDER, (m) => `<mark>${m}</mark>`));
  config.addFilter('isExternal', (url, siteUrl) => /^https?:\/\//.test(url || '') && !String(url).startsWith(siteUrl));
  // Which ads belong in a slot on this page.
  config.addFilter('adsFor', (ads, slot, pageType, category) =>
    (ads || []).filter((a) => {
      if (a.slot !== slot) return false;
      const pages = a.pages && a.pages.length ? a.pages : ['all'];
      if (!pages.includes('all') && !pages.includes(pageType)) return false;
      if (a.categories && a.categories.length && !(category && a.categories.includes(category))) return false;
      return true;
    }));

  return {
    dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' },
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  };
}
