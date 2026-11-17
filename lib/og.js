// Megosztási képek (Open Graph): minden indexelt oldalhoz egy 1200×630-as PNG-kártya a címével.
// A build után fut: végigmegy a _site HTML-fájljain, a <h1>-ből veszi a címet, az útvonalból a rovatot,
// és a /og/<útvonal>.png fájlba írja a képet (ugyanaz az útvonal, amit az ogImage szűrő ad).
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const SITE = '_site';
const font = (w, sub) => fs.readFileSync(`node_modules/@fontsource/inter/files/inter-${sub}-${w}-normal.woff`);
const fonts = [];
for (const w of [500, 700, 900]) for (const sub of ['latin', 'latin-ext']) fonts.push({ name: sub === 'latin' ? 'Inter' : 'InterExt', data: font(w, sub), weight: w, style: 'normal' });
const logo = 'data:image/svg+xml;base64,' + fs.readFileSync('lib/og-logo.svg').toString('base64');

const KITS = ['/hatter-generator/', '/karakter-epito/', '/szoveg-tisztito/', '/magyarosito/', '/tanulokartyak/', '/vizsgaterv/', '/korlevel/', '/tablazat-tisztito/', '/munkanap-kalkulator/', '/szoveg-osszehasonlito/', '/fokusz-idozito/', '/suno-stilus/', '/suno-promptok/', '/logo-prompt/', '/szinpaletta/', '/qr-kod-generator/', '/prompt-epito/', '/prompt-ellenorzo/'];
function kicker(url) {
  if (KITS.includes(url)) return 'Ingyenes eszköz';
  const rules = [['/utmutatok/', 'Útmutató'], ['/ai-ujdonsagok/', 'AI hír'], ['/promptok/', 'AI prompt'], ['/gyujtemenyek/', 'Válogatás'], ['/temak/', 'Promptok témánként'], ['/munkafolyamatok/', 'Munkafolyamat'], ['/eszkozok/', 'AI eszköz'], ['/kepgaleria/', 'Képgaléria'], ['/szotar/', 'AI-szótár'], ['/eszkoztar/', 'Ingyenes eszközök']];
  for (const [p, k] of rules) if (url.startsWith(p)) return k;
  return 'AIZone';
}
const decode = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const size = (t) => (t.length <= 34 ? 84 : t.length <= 60 ? 68 : t.length <= 90 ? 56 : t.length <= 120 ? 48 : 42);

function card(title, kick) {
  const h = (type, style, children) => ({ type, props: { style: { display: 'flex', ...style }, children } });
  return h('div', { width: 1200, height: 630, background: '#ECECEE', flexDirection: 'column', fontFamily: 'Inter, InterExt', position: 'relative' }, [
    h('div', { position: 'absolute', left: 0, top: 0, width: 16, height: 630, background: '#EC5800' }),
    h('div', { flexDirection: 'column', padding: '64px 80px 56px 96px', height: '100%', justifyContent: 'space-between' }, [
      { type: 'img', props: { src: logo, width: 404, height: 64 } },
      h('div', { flexDirection: 'column' }, [
        h('div', { color: '#EC5800', fontSize: 28, fontWeight: 700, letterSpacing: 2, marginBottom: 18 }, kick.toLocaleUpperCase('hu')),
        h('div', { color: '#121214', fontSize: size(title), fontWeight: 900, lineHeight: 1.04, letterSpacing: -1, maxWidth: 1010 }, title.toLocaleUpperCase('hu')),
      ]),
      h('div', { justifyContent: 'flex-end', alignItems: 'center', color: '#121214', fontSize: 26, fontWeight: 700 }, 'aizone.hu'),
    ]),
  ]);
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'og' && e.name !== 'assets') walk(p, out); } else if (e.name === 'index.html') out.push(p);
  }
  return out;
}

const t0 = Date.now(); let n = 0;
// A főoldal (és a noindex oldalak) közös kártyája.
{
  const svg = await satori(card('AI promptok, útmutatók és eszközök magyarul', 'ChatGPT, Claude, Gemini'), { width: 1200, height: 630, fonts });
  fs.mkdirSync(path.join(SITE, 'og'), { recursive: true });
  fs.writeFileSync(path.join(SITE, 'og', 'home.png'), new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng()); n++;
}
for (const file of walk(SITE)) {
  const url = '/' + path.relative(SITE, path.dirname(file)).split(path.sep).join('/') + '/';
  if (url === '//' || url === '/') continue;
  const html = fs.readFileSync(file, 'utf8');
  if (/<meta name="robots" content="noindex/.test(html)) continue;
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (!m) continue;
  const svg = await satori(card(decode(m[1]), kicker(url)), { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  const out = path.join(SITE, 'og', url.replace(/^\/|\/$/g, '') + '.png');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, png); n++;
}
console.log(`OG: ${n} kártya, ${((Date.now() - t0) / 1000).toFixed(1)} mp`);
