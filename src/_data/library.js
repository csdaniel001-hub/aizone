import fs from 'node:fs';
import path from 'node:path';
import guidePaths from './guidePaths.js';
// One data file for everything that cross-references: categories, tools, prompts, workflows, pages, ads.
import { loadDir, loadFile, byOrder, md, placeholders, LEVELS } from '../../lib/content.js';

const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export default function () {
  const categories = loadDir('categories').sort(byOrder);
  const tools = loadDir('tools').sort(byOrder);
  const catBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
  const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));

  const prompts = loadDir('prompts')
    .map((p) => {
      if (!catBySlug[p.category]) throw new Error(`Prompt "${p.slug}": ismeretlen téma "${p.category}"`);
      if (!LEVELS[p.level]) throw new Error(`Prompt "${p.slug}": ismeretlen szint "${p.level}"`);
      const example = Object.fromEntries((p.example_input || []).map((e) => [e.field, e.value]));
      return {
        ...p,
        url: `/promptok/${p.slug}/`,
        cat: catBySlug[p.category],
        levelName: LEVELS[p.level],
        toolList: (p.tools || []).map((t) => toolBySlug[t]).filter(Boolean),
        fields: placeholders(p.prompt),
        example,
        // The sample answer is often shortened. If the prompt asks for numbered points and the sample skips some
        // of them (or says so itself), the page says that the sample is an excerpt.
        // The sample works from material that is not shown here (the user's mailbox, an attached file, pasted code),
        // so the details in it are invented stand-ins. The page says so under the sample.
        exampleStandIn: !!p.example_output && (p.slug.startsWith('copilot-') || (p.example_input || []).some((e) => /^\(|csatolva\)|lásd a (csatolt|beillesztett)/.test(String(e.value)))),
        // Fields the visitor really has to fill in; the rest are shown as optional and may stay empty.
        // Set core_fields in the prompt file to choose them by hand. Otherwise: the first field, any field that
        // stands alone on its own line (pasted material), and fields whose name says they carry the material.
        core: (() => {
          const all = placeholders(p.prompt).map((f) => (typeof f === 'string' ? f : f.name || f.key || f.field));
          if (Array.isArray(p.core_fields) && p.core_fields.length) return p.core_fields.filter((f) => all.includes(f));
          if (all.length <= 3 || p.category === 'kepgeneralas') return all; // an image prompt needs every descriptor
          const alone = new Set([...String(p.prompt).matchAll(/^\s*\[([^\[\]\n]+)\]\s*$/gm)].map((m) => m[1]));
          const MATERIAL = /^(KÓD|LEVELEZÉS|LEVÉL|JEGYZET\S*|SZÖVEG\S*|ESSZÉ|VÉLEMÉNYEK|VÁLASZOK|KULCSSZAVAK|FELADAT|KÉRDÉS\S*|ANYAG|TÉNYEK|EREDMÉNYEK|HIBA|KÉPLET|AJÁNLATOK|DALSZÖVEG|ÁLLÍTÁSOK|TALÁLATOK|OLDALADATOK|TÁBLÁK|TÉTEL|ÜZENET|KÍVÁNSÁG\S*|MI ZAVAR|ELAKADÁS|PANASZ|TEENDŐK|TÖRTÉNETEK|EMLÉKEK|ESEMÉNYEK|HELYZET|KÉRÉS|ÖTLET\S*|CÉL|ÜGYFÉL ÜZENETE|ÉRTÉKELÉS SZÖVEGE|A KIFOGÁS SZÓ SZERINT|KIFOGÁSOK|DIÁK|ADATOK|CRM ADATOK)$/;
          const picked = all.filter((f, i) => i === 0 || alone.has(f) || MATERIAL.test(f)).slice(0, 3);
          if (picked.length < 2) picked.push(all[1]);
          return all.filter((f) => picked.includes(f));
        })(),
        examplePartial: (() => {

          const out = p.example_output || ''; if (!out) return false;
          if (/\(részlet\)/i.test(out)) return true;
          const asked = new Set([...String(p.prompt).matchAll(/^\s*(\d{1,2})\.\s/gm)].map((m) => +m[1]));
          const shown = new Set([...out.matchAll(/^\s*(?:\*\*|#+\s*)?(\d{1,2})\./gm)].map((m) => +m[1]).filter((n) => asked.has(n)));
          return asked.size >= 3 && shown.size >= 2 && shown.size < asked.size;
        })(),
        // English labels and example values for the fields, shown when the prompt is switched to English.
        exampleEn: Object.fromEntries((p.fields_en || []).map((e) => [e.field, e.value])),
        labelsEn: Object.fromEntries((p.fields_en || []).map((e) => [e.field, e.label])),
        updated: p.updated || p.published,
      };
    })
    // newest first: by date, then by the exact time of adding where it is known, then by title
    .sort((a, b) => String(b.published).localeCompare(String(a.published)) || String(b.published_at || '').localeCompare(String(a.published_at || '')) || a.title.localeCompare(b.title, 'hu'));

  // Related prompts: same topic first, then shared tags.
  for (const p of prompts) {
    p.related = prompts
      .filter((o) => o !== p)
      .map((o) => ({ o, score: (o.category === p.category ? 2 : 0) + (o.tags || []).filter((t) => (p.tags || []).includes(t)).length }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((x) => x.o);
  }

  const HUES = [['#FF3D71', '#FF8A4C'], ['#7C5CFF', '#C06BFF'], ['#21C8A6', '#3A8DFF'], ['#3A8DFF', '#7C5CFF'], ['#FFB02E', '#FF6B4A'], ['#19B5FE', '#21C8A6'], ['#C06BFF', '#FF5FA2'], ['#FF6B4A', '#C2185B'], ['#F5B700', '#FF5E7E'], ['#2DD4BF', '#84CC16'], ['#60A5FA', '#F472B6']];
  categories.forEach((c, i) => { c.hues = HUES[i % HUES.length]; });
  // optional 3D glass icon: src/assets/topics/<slug>-3d.webp (+ -3d-s.webp small); used on the home topic cards when present
  categories.forEach((c) => { if (fs.existsSync(path.join(process.cwd(), 'src/assets/topics', `${c.slug}-3d.webp`))) { c.art = `/assets/topics/${c.slug}-3d.webp`; c.artSmall = `/assets/topics/${c.slug}-3d-s.webp`; } });
  for (const c of categories) {
    c.url = `/temak/${c.slug}/`;
    c.prompts = prompts.filter((p) => p.category === c.slug);
    c.introHtml = md.render(c.intro || '');
  }
  for (const t of tools) {
    t.url = `/eszkozok/${t.slug}/`;
    t.prompts = prompts.filter((p) => (p.tools || []).includes(t.slug));
    t.introHtml = md.render(t.intro || '');
    // tips written for exactly this tool, each with the prompt it belongs to: this is what makes a tool page its own
    t.tips = prompts.flatMap((p) => (p.tool_tips || []).filter((x) => String(x.tool).split(',').map((n) => n.trim()).includes(t.name)).map((x) => ({ tip: x.tip, prompt: p })));
    t.tipPrompts = new Set(t.tips.map((x) => x.prompt.slug));
  }

  const promptBySlug = Object.fromEntries(prompts.map((p) => [p.slug, p]));
  const workflows = loadDir('workflows').sort(byOrder).map((w) => ({ ...w, url: `/munkafolyamatok/${w.slug}/`, relatedPrompts: (w.related || []).map((x) => promptBySlug[x]).filter(Boolean) }));
  workflows.forEach((w, i) => { w.more = [1, 2, 3].map((k) => workflows[(i + k) % workflows.length]); });
  // Pages may use {{operator_name}}-style tokens; values come from content/settings.yml. Empty ones show as KITÖLTENDŐ.
  const settings = loadFile('settings.yml');
  // {{token?}} marks an optional detail: if it is empty, the whole line is left out (e.g. no company number for a private individual).
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Lines with an empty optional token are dropped before rendering; values go in after rendering,
  // so Markdown never turns part of a value (e.g. "gmail.com" in an obfuscated address) into a link.
  const dropEmpty = (s) => String(s || '').split('\n').filter((line) => ![...line.matchAll(/\{\{\s*(\w+)\?\s*\}\}/g)].some((m) => !settings[m[1]])).join('\n');
  const mark = (s) => s.replace(/\{\{\s*(\w+)\??\s*\}\}/g, (_, k) => `\u0001${k}\u0001`);
  // az e-mail-cím kattintható legyen
  const fillHtml = (h) => h.replace(/\u0001(\w+)\u0001/g, (_, k) => (!settings[k] ? 'KITÖLTENDŐ' : /email$/.test(k) && /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(settings[k]) ? `<a href="mailto:${esc(settings[k])}">${esc(settings[k])}</a>` : esc(settings[k])));
  // Headings on text pages get an id (e.g. #szerzoi-jog) so other pages can link to a section.
  const headingIds = (h) => h.replace(/<h2>([^<]+)<\/h2>/g, (_, t) => `<h2 id="${fold(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}">${t}</h2>`);
  const renderPage = (body) => headingIds(fillHtml(md.render(mark(dropEmpty(body)))));
  // A page that still has an unfilled token is held back from real builds, so nothing half-finished goes live.
  const pages = loadDir('pages').sort(byOrder)
    .map((p) => ({ ...p, url: `/${p.slug}/`, html: renderPage(p.body || '') }))
    .filter((p) => !p.html.includes('KITÖLTENDŐ') || process.env.SHOW_DRAFTS === '1');
  const ads = loadDir('ads').filter((a) => a.active === true);
  // AI model news: newest first.
  const bySlug = Object.fromEntries(prompts.map((p) => [p.slug, p]));
  const vslug = (v) => fold(String(v || '')).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const updates = loadDir('updates')
    .map((u) => ({ ...u, url: `/ai-ujdonsagok/${u.slug}/`, html: md.render(u.body || ''), ...(() => { const h = md.render(u.body || ''); const m = h.match(/^\s*<p>[\s\S]*?<\/p>\n?/); return m ? { leadHtml: m[0], restHtml: h.slice(m[0].length) } : { leadHtml: '', restHtml: h }; })(), toolObj: toolBySlug[u.tool] || null, vendorSlug: vslug(u.vendor), relatedPrompts: (u.related || []).map((s) => bySlug[s]).filter(Boolean) }))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.published_at || '').localeCompare(String(a.published_at || '')) || a.title.localeCompare(b.title, 'hu'));
  for (const t of tools) t.news = updates.filter((u) => u.tool === t.slug).slice(0, 3);
  // Per-developer news pages (only where there are at least two entries, so no thin pages).
  const vendorInfo = loadFile('update-vendors.yml').vendors || [];
  const updateVendors = vendorInfo
    .map((v) => ({ ...v, url: `/ai-ujdonsagok/${v.slug}/`, introHtml: md.render(v.intro || ''), items: updates.filter((u) => u.vendorSlug === v.slug) }))
    .filter((v) => v.items.length >= 2);
  const vendorUrl = Object.fromEntries(updateVendors.map((v) => [v.slug, v]));
  for (const u of updates) {
    u.vendorPage = vendorUrl[u.vendorSlug] || null;
    const same = updates.filter((x) => x !== u && x.vendorSlug === u.vendorSlug);
    const rest = updates.filter((x) => x !== u && x.vendorSlug !== u.vendorSlug);
    u.more = [...same, ...rest].slice(0, 3);
  }

  // Long guides (toc: true) get anchored h2 headings and a table of contents.
  const anchor = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // Kép mérete a fájl fejlécéből (WebP, PNG, JPEG), hogy a sablon helyes width/height-ot és álló/fekvő elrendezést kapjon.
  const imgDims = (src) => {
    try {
      const b = fs.readFileSync(path.join('src', src.split('?')[0]));
      if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
        const c = b.toString('ascii', 12, 16);
        if (c === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
        if (c === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
        if (c === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
      }
      if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
      if (b[0] === 0xff && b[1] === 0xd8) {
        for (let i = 2; i < b.length - 9;) {
          if (b[i] !== 0xff) { i++; continue; }
          const m = b[i + 1], len = b.readUInt16BE(i + 2);
          if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
          i += 2 + len;
        }
      }
    } catch (e) { /* hiányzó fájl: méret nélkül */ }
    return null;
  };
  const wh = (d) => (d ? ` width="${d[0]}" height="${d[1]}"` : '');
  const guideHtml = (g) => {
    let html = md.render(g.body || '');
    // {album} és {elotte-utana} bekezdések: az utánuk álló képekből képsor, illetve húzható összehasonlító lesz.
    html = html.replace(/<p>\{(album|elotte-utana)\}\s*([\s\S]*?)<\/p>/g, (m, kind, inner) => {
      const imgs = [...inner.matchAll(/<img src="([^"]+)" alt="([^"]*)"(?: title="([^"]*)")?>/g)].map((x) => ({ src: x[1], alt: x[2], cap: x[3] || '' }));
      if (kind === 'elotte-utana' && imgs.length === 2) {
        const [a, b] = imgs;
        const d = imgDims(b.src) || [640, 960];
        return `<figure class="g-cmp${d[0] >= d[1] ? ' g-cmp--wide' : ''}" style="--p:50%"><div class="g-cmp-in"><img src="${b.src}" alt="${b.alt}"${wh(d)} loading="lazy"><img class="g-cmp-top" src="${a.src}" alt="${a.alt}"${wh(d)} loading="lazy"><span class="g-cmp-l">${a.cap}</span><span class="g-cmp-r">${b.cap}</span><i class="g-cmp-bar" aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="Előtte és utána összehasonlítása" data-cmp></div><figcaption>Húzd a csúszkát jobbra-balra.</figcaption></figure>`;
      }
      return `<div class="g-album">${imgs.map((i) => `<figure><img src="${i.src}" alt="${i.alt}"${wh(imgDims(i.src))} loading="lazy">${i.cap ? `<figcaption>${i.cap}</figcaption>` : ''}</figure>`).join('')}</div>`;
    });
    // Önálló kép (egyedül áll a bekezdésben): figure lesz, a markdown-cím (title) képaláírás.
    html = html.replace(/<p><img src="([^"]+)" alt="([^"]*)"(?: title="([^"]*)")?><\/p>/g, (m, src, alt, cap) => {
      const d = imgDims(src);
      return `<figure class="g-img${d && d[1] > d[0] ? ' g-img--tall' : ''}"><img src="${src}" alt="${alt}"${wh(d)} loading="lazy">${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
    });
    // Kódblokkok: a ```prompt blokk a promptoldal lapjához hasonló dobozt kap, a többi kód feliratos dobozt; mindkettő másolható.
    let blk = 0;
    html = html.replace(/<pre><code(?: class="language-([\w-]+)")?>([\s\S]*?)<\/code><\/pre>/g, (m, lang, code) => {
      const id = `${g.slug}-blokk-${++blk}`, isPrompt = lang === 'prompt';
      return `<div class="g-code${isPrompt ? ' g-code--prompt' : ''}"><div class="g-code-head"><span>[ ${isPrompt ? 'Prompt' : 'Kód'} ]</span><button type="button" class="g-code-copy" data-copy-from="${id}" data-copy-msg="${isPrompt ? 'Prompt másolva' : 'Kód másolva'}">Másolás</button></div><pre id="${id}"><code>${code}</code></pre></div>`;
    });
    // A „Mire figyelj?” rész kiemelt dobozt kap.
    html = html.replace(/<h2>Mire figyelj\?<\/h2>\s*(<ul>[\s\S]*?<\/ul>)/, '<section class="g-note"><h2>Mire figyelj?</h2>$1</section>');
    if (!g.toc) return { html, toc: [] };
    const toc = [];
    html = html.replace(/<h2>(.*?)<\/h2>/g, (m, inner) => { const id = anchor(inner); toc.push({ id, text: inner.replace(/<[^>]+>/g, '') }); return `<h2 id="${id}">${inner}</h2>`; });
    return { html, toc };
  };
  // Evergreen guides: newest first; "related" lists prompt slugs shown under the article.
  const guides = loadDir('guides')
    .map((g) => ({ ...g, url: `/utmutatok/${g.slug}/`, ...guideHtml(g), relatedPrompts: (g.related || []).map((s) => bySlug[s]).filter(Boolean) }))
    // azonos napon a később írt (nagyobb order) áll elöl
    .sort((x, y) => String(y.date).localeCompare(String(x.date)) || (y.order || 0) - (x.order || 0));

  // Reading paths: every guide belongs to exactly one area (src/_data/guidePaths.js); the build fails otherwise.
  const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
  const seen = {};
  const guideAreas = guidePaths.map((a) => {
    for (const s of [...a.guides, ...(a.also || [])]) if (!guideBySlug[s]) throw new Error(`guidePaths: ismeretlen útmutató: ${s} (${a.slug})`);
    for (const s of a.guides) { if (seen[s]) throw new Error(`guidePaths: ${s} két területen is elsődleges`); seen[s] = a.slug; }
    const url = a.page ? `/utmutatok/${a.slug}/` : `/utmutatok/#${a.slug}`;
    return { ...a, url, introHtml: md.render(a.intro || ''), items: a.guides.map((s) => guideBySlug[s]), alsoItems: (a.also || []).map((s) => guideBySlug[s]) };
  });
  const orphans = guides.filter((g) => !seen[g.slug]).map((g) => g.slug);
  if (orphans.length) throw new Error(`guidePaths: egyik területbe sincs besorolva: ${orphans.join(', ')}`);
  for (const a of guideAreas) {
    a.items.forEach((g, i) => {
      g.area = a; g.pos = i + 1; g.total = a.items.length;
      g.next = a.items[i + 1] || null;
      // the rest of the same path (not the next one), then cross-listed guides, at most three
      const others = [...a.items.slice(i + 2), ...a.items.slice(0, i)];
      const cross = guideAreas.filter((b) => b !== a && b.also && b.also.includes(g.slug)).flatMap((b) => b.items);
      g.relatedGuides = [...others, ...a.alsoItems, ...cross].filter((x) => x !== g && x !== g.next).filter((x, j, arr) => arr.indexOf(x) === j).slice(0, 3);
    });
  }
  // after the last step of a path, point to the first guide of the next area
  guideAreas.forEach((a, i) => { const last = a.items[a.items.length - 1]; if (!last.next) last.nextArea = guideAreas[(i + 1) % guideAreas.length]; });

  // Collections: hand-picked prompts for one audience (teachers, shop owners...). Unknown slugs are skipped.
  const collections = loadDir('collections').sort(byOrder)
    .map((c) => ({ ...c, url: `/gyujtemenyek/${c.slug}/`, introHtml: md.render(c.intro || ''), outroHtml: md.render(c.outro || ''), items: (c.prompts || []).map((s) => bySlug[s]).filter(Boolean) }))
    .filter((c) => c.items.length);
  // Glossary: one page of short definitions.
  // Each term may have its own longer page: content/fogalmak/<id>.md (frontmatter: seo_title, summary).
  const termDocs = Object.fromEntries(loadDir('fogalmak').map((d) => [d.slug, d]));
  const glossary = (loadFile('glossary.yml').terms || []).map((g) => {
    const d = termDocs[g.id];
    return { ...g, html: md.render(g.def || ''), page: d ? { ...d, html: md.render(d.body || ''), url: `/ai-szotar/${g.id}/` } : null };
  }).sort((x, y) => x.term.localeCompare(y.term, 'hu'));

  for (const p of prompts) p.guides = guides.filter((g) => (g.related || []).includes(p.slug));

  return {
    categories: categories.filter((c) => c.prompts.length),
    tools: tools.filter((t) => t.prompts.length),
    prompts,
    workflows,
    pages,
    guideStart: guides.reduce((a, g) => ((g.order || 99) < (a.order || 99) ? g : a), guides[0]),
    ads,
    updates,
    updateVendors,
    guides,
    guideAreas,
    guideAreaPages: guideAreas.filter((a) => a.page),
    collections,
    // every sample image of every prompt, newest prompt first, for the gallery page
    gallery: (() => {
      const fromPrompts = prompts.flatMap((p) => (p.images || []).map((im) => ({ ...im, prompt: p })));
      // anime pieces (they have a group) live only in the Geekzone gallery
      const free = ((loadFile('gallery.yml') || {}).items || []).filter((im) => !im.group).map((im) => ({ ...im, prompt: null }));
      // free pieces are spread among the prompt samples, one after every third picture
      const all = []; let f = 0;
      fromPrompts.forEach((g, i) => { all.push(g); if (i % 3 === 2 && f < free.length) all.push(free[f++]); });
      return all.concat(free.slice(f));
    })(),
    galleryGroups: (loadFile('gallery.yml') || {}).groups || [],
    // ready-to-paste Suno prompts (content/suno.yml): a style description for the Style box, no lyrics
    sunoReady: (loadFile('suno.yml') || {}).items || [],
    sunoGroups: (loadFile('suno.yml') || {}).groups || [],
    // the anime gallery in mixed order: one picture from each theme in turn, so the first rows show the whole range
    animeGallery: (() => {
      const g = loadFile('gallery.yml') || {}, by = (g.groups || []).map((gr) => (g.items || []).filter((it) => it.gen && it.group === gr.id)), out = [];
      for (let i = 0; by.some((l) => i < l.length); i++) by.forEach((l) => { if (i < l.length) out.push(l[i]); });
      return out;
    })(),
    glossary,
    glossaryPages: glossary.filter((g) => g.page),
    // Small lookup used by the "saved prompts" list in the right rail.
    promptIndex: prompts.map((p) => ({ s: p.slug, t: p.title, u: p.url, c: p.cat.title, x: fold(`${p.title} ${p.cat.title} ${(p.tags || []).join(' ')}`) })),
  };
}
