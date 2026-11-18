// IndexNow: a push után jelzi a Bingnek (és a többi IndexNow-keresőnek), mely oldalak változtak.
// Csak a tartalomfájlokból számolt, ténylegesen változott URL-eket küldi, nem az egész oldaltérképet.
// Használat: node lib/indexnow.js <előző commit> <új commit> [--dry]
// Kézi beküldés: INDEXNOW_URLS="/ /geekzone/" node lib/indexnow.js (a GitHub Actions kézi indításánál az urls mező).
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const KEY = '53c37978aa233605188d17ec176c0842';
const HOST = 'aizone.hu';
const SITE = 'https://' + HOST;
const [before, after] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const dry = process.argv.includes('--dry');

const manual = (process.env.INDEXNOW_URLS || '').split(/\s+/).filter((u) => /^\/[^\s]*$/.test(u));
if (!manual.length && (!before || !after || /^0+$/.test(before))) { console.log('IndexNow: nincs előző commit, kihagyva.'); process.exit(0); }

let diff = '';
if (!manual.length)
{ try { diff = execSync(`git diff --name-status --no-renames ${before} ${after}`, { encoding: 'utf8' }); }
catch { console.log('IndexNow: a git diff nem futott le, kihagyva.'); process.exit(0); } }

const DIRS = { prompts: 'promptok', updates: 'ai-ujdonsagok', guides: 'utmutatok', collections: 'gyujtemenyek', workflows: 'munkafolyamatok', categories: 'temak' };
const LISTS = { prompts: ['/promptok/', '/'], updates: ['/ai-ujdonsagok/', '/'], guides: ['/utmutatok/'], collections: ['/gyujtemenyek/'], workflows: ['/munkafolyamatok/'] };
const FILES = { 'content/gallery.yml': ['/geekzone/', '/kepgaleria/', '/'], 'content/suno.yml': ['/suno-promptok/', '/geekzone/'], 'content/glossary.yml': ['/ai-szotar/'] };

const urls = new Map(); // url -> törölt-e
const add = (u, gone = false) => { if (!urls.has(u)) urls.set(u, gone); };
manual.forEach((u) => add(u));
const exists = (u) => fs.existsSync(path.join('_site', u, 'index.html'));

for (const line of diff.trim().split('\n').filter(Boolean)) {
  const [status, file] = line.split('\t');
  const gone = status === 'D';
  const m = file.match(/^content\/([a-z-]+)\/([^/]+)\.(ya?ml|md)$/);
  if (m && DIRS[m[1]]) {
    add(`/${DIRS[m[1]]}/${m[2]}/`, gone);
    if (status !== 'M') (LISTS[m[1]] || []).forEach((u) => add(u));
  } else if (m && m[1] === 'pages') {
    add(`/${m[2]}/`, gone);
  } else if (FILES[file]) {
    FILES[file].forEach((u) => add(u));
  } else if (file === 'src/_data/hubs.js' || file === 'src/hub.njk') {
    ['/munka/', '/tanulas/', '/weblap-epites/', '/ugynoksegeknek/', '/utmutatok/kepgeneralas/', '/utmutatok/promptiras-alapok/'].forEach((u) => add(u));
  } else if (file === 'src/index.njk') {
    add('/');
  } else if (/^src\/[^/]+\.njk$/.test(file) && !gone) {
    const pm = fs.readFileSync(file, 'utf8').match(/^permalink:\s*["']?(\/[^"'\s]*\/)["']?\s*$/m);
    if (pm) add(pm[1]);
  }
}

const list = [...urls].filter(([u, gone]) => gone ? !exists(u) : exists(u)).map(([u]) => SITE + u).slice(0, 10000);
if (!list.length) { console.log('IndexNow: nincs változott oldal.'); process.exit(0); }
console.log(`IndexNow: ${list.length} URL`); list.forEach((u) => console.log('  ' + u));
if (dry) process.exit(0);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: list }),
});
console.log('IndexNow válasz:', res.status, res.statusText);
if (res.status >= 400) process.exitCode = 1;
