// Loads everything under /content. The admin panel edits those files; the build reads them here.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import MarkdownIt from 'markdown-it';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'content');
export const md = new MarkdownIt({ html: false, linkify: true, typographer: false });

// JSON_SCHEMA keeps dates as plain "YYYY-MM-DD" strings.
const parse = (text) => yaml.load(text, { schema: yaml.JSON_SCHEMA }) || {};

export function loadFile(name) {
  return parse(fs.readFileSync(path.join(ROOT, name), 'utf8'));
}

export function loadDir(dir) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full)
    .filter((f) => /\.(ya?ml|md)$/.test(f))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), 'utf8');
      const slug = f.replace(/\.(ya?ml|md)$/, '');
      if (f.endsWith('.md')) {
        const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
        const data = m ? parse(m[1]) : {};
        return { ...data, slug, body: m ? m[2] : raw };
      }
      return { ...parse(raw), slug };
    })
    // Drafts stay out of real builds; SHOW_DRAFTS=1 lets you preview them locally.
    .filter((x) => x.draft !== true || process.env.SHOW_DRAFTS === '1');
}

export const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99) || String(a.title || a.name).localeCompare(String(b.title || b.name), 'hu');

export const LEVELS = { kezdo: 'Kezdő', halado: 'Haladó', profi: 'Profi' };

// Ad slots: where an ad can appear and how much height is reserved for it.
export const AD_SLOTS = {
  header_below: 'Fejléc alatt (minden oldal)',
  home_mid: 'Főoldal, a témák után',
  list_top: 'Listaoldalak teteje',
  list_inline: 'Listaoldalak, a 6. kártya után',
  prompt_after: 'Promptoldal, a prompt alatt',
  content_bottom: 'Tartalom alja',
  footer_above: 'Lábléc fölött (minden oldal)',
  sidebar_bottom: 'Bal menü alja (kiemelt kártya)',
  rail: 'Jobb oldali sáv',
};

export const PLACEHOLDER = /\[([A-ZÁÉÍÓÖŐÚÜŰ0-9][^\[\]\n]{1,60})\]/g;
export function placeholders(text) {
  const seen = new Set();
  for (const m of String(text || '').matchAll(PLACEHOLDER)) seen.add(m[1]);
  return [...seen];
}
