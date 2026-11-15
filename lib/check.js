// Post-build check: every internal link resolves, every page has the basic SEO tags, example inputs match placeholders.
import fs from 'node:fs';
import path from 'node:path';
import { loadDir, placeholders } from './content.js';

const OUT = path.resolve('_site');
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); f.isDirectory() ? walk(p) : files.push(p); } })(OUT);
const html = files.filter((f) => f.endsWith('.html') && !f.includes(`${path.sep}admin${path.sep}`));
const exists = (url) => { const clean = url.split('#')[0].split('?')[0]; const p = path.join(OUT, clean); return fs.existsSync(clean.endsWith('/') ? path.join(p, 'index.html') : p); };

let errors = 0; const fail = (m) => { errors++; console.error('  x ' + m); };
const titles = new Map(), descs = new Map();
for (const f of html) {
  const rel = '/' + path.relative(OUT, f).replace(/\\/g, '/');
  const t = fs.readFileSync(f, 'utf8');
  for (const m of t.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!exists(m[1])) fail(`${rel}: broken link ${m[1]}`);
  if (t.includes('KITÖLTENDŐ') && process.env.SHOW_DRAFTS !== '1') fail(`${rel}: unfilled placeholder (KITÖLTENDŐ)`);
  const title = (t.match(/<title>([^<]*)<\/title>/) || [])[1], desc = (t.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!title) fail(`${rel}: missing title`);
  if (!desc) fail(`${rel}: missing description`);
  if ((t.match(/<h1[\s>]/g) || []).length !== 1) fail(`${rel}: needs exactly one h1`);
  if (!/rel="canonical"/.test(t)) fail(`${rel}: missing canonical`);
  for (const m of t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch (e) { fail(`${rel}: invalid JSON-LD`); } }
  if (title && rel !== '/404.html') { if (titles.has(title)) fail(`${rel}: duplicate title with ${titles.get(title)}`); titles.set(title, rel); if (title.length > 65) console.warn(`  ! ${rel}: long title (${title.length})`); }
  if (desc && rel !== '/404.html') { if (descs.has(desc)) fail(`${rel}: duplicate description with ${descs.get(desc)}`); descs.set(desc, rel); if (desc.length > 165 || desc.length < 70) console.warn(`  ! ${rel}: description length ${desc.length}`); }
}
for (const p of loadDir('prompts')) {
  const keys = placeholders(p.prompt);
  if (p.category === 'kepgeneralas' && !/^\d+:\d+$/.test(String(p.ratio || ''))) fail(`prompt ${p.slug}: image prompts need a default ratio, e.g. ratio: "16:9"`);
  if (p.prompt_en) { const fe = (p.fields_en || []).map((e) => e.field); if (fe.length !== keys.length || fe.some((k) => !keys.includes(k))) fail(`prompt ${p.slug}: fields_en must list every placeholder with an English label and example`); }
  if (p.prompt_en) { const en = placeholders(p.prompt_en); if (en.length !== keys.length || en.some((k) => !keys.includes(k))) fail(`prompt ${p.slug}: prompt_en uses different placeholders`); }
  for (const e of p.example_input || []) if (!keys.includes(e.field)) fail(`prompt ${p.slug}: example field "${e.field}" is not a placeholder`);
  for (const k of keys) if (p.example_input && !p.example_input.some((e) => e.field === k)) fail(`prompt ${p.slug}: no example for [${k}]`);
}
console.log(`${html.length} pages checked, ${errors} error(s).`);
process.exit(errors ? 1 : 0);
