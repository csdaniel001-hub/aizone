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
const HUBS = ['/munka/', '/tanulas/', '/weblap-epites/', '/ugynoksegeknek/'];
function kicker(url) {
  if (KITS.includes(url)) return 'Ingyenes eszköz';
  if (HUBS.includes(url)) return 'Témaközpont';
  const rules = [['/utmutatok/', 'Útmutató'], ['/ai-ujdonsagok/', 'AI hír'], ['/promptok/', 'AI prompt'], ['/gyujtemenyek/', 'Válogatás'], ['/temak/', 'Promptok témánként'], ['/munkafolyamatok/', 'Munkafolyamat'], ['/eszkozok/', 'AI eszköz'], ['/kepgaleria/', 'Képgaléria'], ['/szotar/', 'AI-szótár'], ['/ai-szotar/', 'AI-szótár'], ['/eszkoztar/', 'Ingyenes eszközök'], ['/kerdezd-zonit/', 'Promptkereső'], ['/geekzone/', 'Geekzone']];
  for (const [p, k] of rules) if (url.startsWith(p)) return k;
  return '';
}
const decode = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const size = (t) => (t.length <= 22 ? 76 : t.length <= 40 ? 62 : t.length <= 64 ? 52 : t.length <= 90 ? 44 : 38);
// A jobb oldali sötét panel: egy kitöltés alatt álló prompt elvont képe (szürke sorok, narancs kitöltött mezők).
const LINES = [[78, 0], [52, 0], [0, 0], [34, 58], [64, 0], [22, 70], [46, 0], [0, 0], [58, 0], [30, 44]];
function card(title, dim, kick) {
  const h = (type, style, children) => ({ type, props: { style: { display: 'flex', ...style }, children } });
  const len = title.length + (dim ? dim.length : 0);
  const longest = Math.max(...(title + ' ' + (dim || '')).split(' ').map((w) => w.length));
  const fs = Math.min(size(title + ' ' + (dim || '')), Math.floor(590 / (longest * 0.74)));
  let seed = [...(title + dim)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) % 1000) / 1000;
  const rows = LINES.map(([g0, o0]) => [g0 ? Math.round(g0 * (0.7 + rnd() * 0.5)) : 0, o0 ? Math.round(o0 * (0.6 + rnd() * 0.6)) : 0]).map(([g, o]) => h('div', { height: 30, marginBottom: 14, alignItems: 'center' }, [
    g ? h('div', { width: g * 3.1, height: 12, background: '#20485E' }) : h('div', { width: 1, height: 12 }),
    o ? h('div', { width: o * 3.1, height: 26, background: '#F94224', marginLeft: 12 }) : h('div', { width: 1, height: 1 }),
  ]));
  return h('div', { width: 1200, height: 630, background: '#ECECEE', fontFamily: 'Inter, InterExt', position: 'relative' }, [
    h('div', { flexDirection: 'column', width: 760, height: 630, padding: '62px 56px 58px 72px', justifyContent: 'space-between' }, [
      { type: 'img', props: { src: logo, width: 316, height: 50 } },
      h('div', { flexDirection: 'column' }, [
        kick ? h('div', { alignItems: 'center', marginBottom: 22 }, [
          h('div', { width: 10, height: 10, background: '#F94224', marginRight: 14 }),
          h('div', { color: '#0C2432', fontSize: 24, fontWeight: 700, letterSpacing: 3 }, kick.toLocaleUpperCase('hu')),
          h('div', { flexGrow: 1, height: 2, background: '#0C2432', marginLeft: 18 }),
        ]) : h('div', { height: 1 }),
        h('div', { flexDirection: 'column', fontSize: fs, fontWeight: 900, lineHeight: 1.04, letterSpacing: -1.5, width: 600 }, [
          h('div', { color: '#0C2432' }, title.toLocaleUpperCase('hu')),
          dim ? h('div', { color: '#8B8D97' }, dim.toLocaleUpperCase('hu')) : h('div', { height: 1 }),
        ]),
      ]),
      h('div', { height: 1 }),
    ]),
    h('div', { position: 'absolute', right: 0, top: 0, width: 440, height: 630, background: '#0C2432', flexDirection: 'column', padding: '120px 0 0 48px', overflow: 'hidden' }, [
      h('div', { color: '#8B8D97', fontSize: 20, fontWeight: 700, letterSpacing: 3, marginBottom: 34 }, 'PROMPT / 001'),
      ...rows,
    ]),
    h('div', { position: 'absolute', right: 440, top: 0, width: 0, height: 0, borderTop: '64px solid #0C2432', borderLeft: '64px solid transparent' }),
  ]);
}

// Kiemelt képes oldal kártyája: fent a kép teljes szélességben (1200×452), bal felül a logó, alul sötét sáv a címmel.
function photoCard(title, dim, kick, photo) {
  const h = (type, style, children) => ({ type, props: { style: { display: 'flex', ...style }, children } });
  if (!dim && title.includes(':')) { const i = title.indexOf(':') + 1; dim = title.slice(i).trim(); title = title.slice(0, i); }
  const longest = Math.max(title.length, (dim || '').length);
  const fs = Math.min(46, Math.floor(1080 / (longest * 0.66)));
  return h('div', { width: 1200, height: 630, flexDirection: 'column', fontFamily: 'Inter, InterExt', background: '#0C2432' }, [
    h('div', { width: 1200, height: 452, position: 'relative' }, [
      { type: 'img', props: { src: photo, width: 1200, height: 452 } },
      h('div', { position: 'absolute', left: 0, top: 40, background: '#ECECEE', padding: '18px 30px 18px 40px' }, [{ type: 'img', props: { src: logo, width: 265, height: 42 } }]),
    ]),
    h('div', { width: 1200, height: 178, borderLeft: '12px solid #F94224', flexDirection: 'column', justifyContent: 'center', padding: '0 0 0 40px' }, [
      kick ? h('div', { alignItems: 'center', marginBottom: 12 }, [
        h('div', { width: 10, height: 10, background: '#F94224', marginRight: 14 }),
        h('div', { color: '#ECECEE', fontSize: 20, fontWeight: 700, letterSpacing: 3 }, kick.toLocaleUpperCase('hu')),
        h('div', { flexGrow: 1, height: 2, background: '#20485E', marginLeft: 18, marginRight: 48 }),
      ]) : h('div', { height: 1 }),
      h('div', { color: '#fff', fontSize: fs, fontWeight: 900, letterSpacing: -1, lineHeight: 1.08 }, title.toLocaleUpperCase('hu')),
      dim ? h('div', { color: '#8B8D97', fontSize: fs, fontWeight: 900, letterSpacing: -1, lineHeight: 1.08 }, dim.toLocaleUpperCase('hu')) : h('div', { height: 1 }),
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
  const svg = await satori(card('AI promptok, útmutatók', 'és eszközök magyarul', 'ChatGPT, Claude, Gemini'), { width: 1200, height: 630, fonts });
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
  const dm = m[1].match(/<span class="h-dim">([\s\S]*?)<\/span>/);
  const main = decode(dm ? m[1].replace(dm[0], '') : m[1]);
  // Ha az oldalnak van kiemelt képe, és mellette ott az 1200×452-es <név>-og.jpg, képes kártya készül.
  const hm = html.match(/<figure class="art-hero"><img src="([^"]+)\.\w+"/);
  const pf = hm ? path.join(SITE, hm[1] + '-og.jpg') : '';
  const photo = pf && fs.existsSync(pf) ? 'data:image/jpeg;base64,' + fs.readFileSync(pf).toString('base64') : '';
  const svg = await satori(photo ? photoCard(main, dm ? decode(dm[1]) : '', kicker(url), photo) : card(main, dm ? decode(dm[1]) : '', kicker(url)), { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  const out = path.join(SITE, 'og', url.replace(/^\/|\/$/g, '') + '.png');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, png); n++;
}
console.log(`OG: ${n} kártya, ${((Date.now() - t0) / 1000).toFixed(1)} mp`);
