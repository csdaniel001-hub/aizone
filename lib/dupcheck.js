// Hasonlóságvizsgálat: két prompt vagy két hír nem lehet egymás közeli másolata.
// Futtatás: node lib/dupcheck.js   (hiba esetén 1-es kilépési kód)
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const LIMIT = { prompts: 0.45, updates: 0.35, guides: 0.35 };
const words = (t) => (t.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
const shingles = (t, n = 5) => {
  const w = words(t), s = new Set();
  for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' '));
  return s;
};
const read = (dir) => fs.readdirSync(dir).filter((f) => /\.(yml|md)$/.test(f)).map((f) => {
  const raw = fs.readFileSync(path.join(dir, f), 'utf8');
  let text, title;
  if (f.endsWith('.yml')) {
    const d = yaml.load(raw); title = d.title;
    text = [d.prompt, d.example_output].filter(Boolean).join('\n');
  } else {
    const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    const d = m ? yaml.load(m[1]) : {}; title = d.title;
    text = [d.summary, ...(d.features || []).map((x) => x.text), m ? m[2] : raw].filter(Boolean).join('\n');
  }
  return { slug: f.replace(/\.(yml|md)$/, ''), title: String(title || ''), sh: shingles(text) };
});

let errors = 0;
for (const [kind, limit] of Object.entries(LIMIT)) {
  const dir = path.join('content', kind);
  if (!fs.existsSync(dir)) continue;
  const items = read(dir);
  // a sok fájlban ismétlődő szabványmondatok (pl. záró figyelmeztetések) nem számítanak
  const df = new Map();
  for (const it of items) for (const s of it.sh) df.set(s, (df.get(s) || 0) + 1);
  const common = Math.max(4, items.length * 0.03);
  for (const it of items) for (const s of [...it.sh]) if (df.get(s) > common) it.sh.delete(s);
  const titles = new Map();
  for (const it of items) {
    const k = words(it.title).join(' ');
    if (titles.has(k)) { console.log(`  x ${kind}: azonos cím: ${it.slug} és ${titles.get(k)}`); errors++; }
    titles.set(k, it.slug);
  }
  let worst = 0;
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    const a = items[i].sh, b = items[j].sh;
    if (!a.size || !b.size) continue;
    let c = 0; for (const s of a) if (b.has(s)) c++;
    const o = c / Math.min(a.size, b.size);
    if (o > worst) worst = o;
    if (o > limit) { console.log(`  x ${kind}: ${Math.round(o * 100)}% átfedés: ${items[i].slug} és ${items[j].slug}`); errors++; }
  }
  console.log(`${kind}: ${items.length} elem, legnagyobb átfedés ${Math.round(worst * 100)}% (határ ${Math.round(limit * 100)}%)`);
}
console.log(`${errors} hasonlósági hiba.`);
process.exit(errors ? 1 : 0);
