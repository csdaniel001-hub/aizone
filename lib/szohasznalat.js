// Szóhasználati ellenőrzés: tiltott szavak és ismert gépies fordulatok a tartalomban.
// A „...” idézőjelek közötti szöveg kimarad (ott szándékos példa lehet). Hiba esetén 1-es kóddal lép ki.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const RULES = [
  [/ügynök(?!ség)/i, 'agent / AI agent (nem „ügynök”)'],
  [/csevegőrobot/i, 'chatbot'],
  [/AI-val\b/, 'AI-jal (az oldalon egységesen így)'],
  [/cseveg(?!őrobot)/i, 'chat / chatbot (nem „csevegő”, „csevegés”)'],
  [/tudásbeli határidő/i, 'knowledge cutoff'],
  [/keresés alapú válaszadás/i, 'RAG'],
  [/promptolás példákkal/i, 'few-shot prompting'],
  [/elérhetővé vált/i, 'átfogalmazni (pl. „már használható”)'],
  [/ez azt jelenti, hogy/i, 'átfogalmazni'],
  [/bekerült a/i, 'átfogalmazni'],
  [/Magyarul, ingyen, regisztráció nélkül/i, 'tiltott szöveg'],
  [/—/, 'gondolatjel helyett vessző vagy pont'],
];
// A szótár zárójeles magyarázataiban a régi magyar alak szándékosan szerepel.
const ALLOW = { 'content/glossary.yml': [/csevegőrobot/i] };

const files = [];
const walk = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); statSync(p).isDirectory() ? walk(p) : /\.(md|yml)$/.test(n) && files.push(p); } };
walk('content');

let errors = 0;
for (const f of files) {
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    const text = line.replace(/„[^”]*”/g, '');
    for (const [re, fix] of RULES) {
      if ((ALLOW[f] || []).some((a) => a.source === re.source)) continue;
      const m = text.match(re);
      if (m) { errors++; console.log(`  ✗ ${f}:${i + 1}: „${m[0]}” → ${fix}`); }
    }
  });
}
// Hosszak: summary 110-160 karakter, seo_title legfeljebb 55 (hírek, útmutatók, promptok).
const field = (src, key) => { const m = src.match(new RegExp('^' + key + ':[ \\t]*(.*)$', 'm')); if (!m) return null; let v = m[1].trim(); if (/^["']/.test(v)) v = v.slice(1, -1).replace(/\\"/g, '"'); return v; };
for (const f of files.filter((x) => /content\/(updates|guides|prompts)\//.test(x))) {
  const src = readFileSync(f, 'utf8');
  const s = field(src, 'summary');
  if (s !== null && (s.length < 110 || s.length > 160)) { errors++; console.log(`  ✗ ${f}: summary ${s.length} karakter (110-160 kell)`); }
  const st = field(src, 'seo_title');
  if (st && st.length > 55) { errors++; console.log(`  ✗ ${f}: seo_title ${st.length} karakter (legfeljebb 55)`); }
}

console.log(`${files.length} tartalomfájl, ${errors} szóhasználati hiba.`);
process.exit(errors ? 1 : 0);
