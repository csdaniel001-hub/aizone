// Excel függvények magyarul: kereső és képletfordító. Minden a böngészőben fut.
(() => {
  const root = document.querySelector('[data-xf]');
  if (!root) return;
  const q = (s) => root.querySelector(s), qa = (s) => [...root.querySelectorAll(s)];
  let data = [];
  try { data = JSON.parse(q('[data-xf-map]').textContent); } catch (e) { data = []; }
  const en2hu = new Map(), hu2en = new Map();
  data.forEach((f) => { en2hu.set(f.en.toUpperCase(), f.hu); hu2en.set(f.hu.toUpperCase(), f.en); });

  // --- Képletfordító ---
  const inp = q('[data-xf-in]'), out = q('[data-xf-out]'), note = q('[data-xf-note]');
  let dir = 'en';
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const nameRe = /[A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű_][A-Za-z0-9ÁÉÍÓÖŐÚÜŰáéíóöőúüű_.]*/y;

  function translate(src) {
    const map = dir === 'en' ? en2hu : hu2en;
    const fromSep = dir === 'en' ? ',' : ';', toSep = dir === 'en' ? ';' : ',';
    const bools = dir === 'en' ? { TRUE: 'IGAZ', FALSE: 'HAMIS' } : { IGAZ: 'TRUE', HAMIS: 'FALSE' };
    let html = '', text = '', unknown = 0, i = 0;
    const push = (t, cls) => { text += t; html += cls ? `<mark class="${cls}">${esc(t)}</mark>` : esc(t); };
    while (i < src.length) {
      const c = src[i];
      if (c === '"' || c === "'") { // idézőjeles szöveg vagy lapnév: változatlan
        let j = i + 1;
        while (j < src.length) { if (src[j] === c) { if (src[j + 1] === c) { j += 2; continue; } break; } j++; }
        push(src.slice(i, j + 1)); i = j + 1; continue;
      }
      if (c === fromSep) { push(toSep); i++; continue; }
      // tizedesjel számjegyek között
      if ((c === '.' || c === ',') && /\d/.test(src[i - 1] || '') && /\d/.test(src[i + 1] || '')) {
        const fromDec = dir === 'en' ? '.' : ',';
        if (c === fromDec) { push(dir === 'en' ? ',' : '.'); i++; continue; }
      }
      nameRe.lastIndex = i;
      const m = nameRe.exec(src);
      if (m && m.index === i) {
        const w = m[0], up = w.toUpperCase(), next = src[i + w.length];
        const prev = src[i - 1] || '';
        if (next === '(' && !/[A-Za-z0-9!]/.test(prev)) {
          if (map.has(up)) push(map.get(up), 'xf-ok');
          else { push(w, 'xf-unk'); unknown++; }
        } else if (bools[up] && next !== '!' && !/[A-Za-z0-9]/.test(prev)) {
          push(bools[up], 'xf-ok');
        } else push(w);
        i += w.length; continue;
      }
      push(c); i++;
    }
    return { html, text, unknown };
  }
  let last = '';
  function run() {
    const v = inp.value;
    if (!v.trim()) { out.innerHTML = ''; note.textContent = ''; last = ''; return; }
    const r = translate(v);
    out.innerHTML = r.html; last = r.text;
    note.textContent = r.unknown ? `${r.unknown} ismeretlen függvénynév, kiemeltük: ezeket nézd át kézzel.` : '';
  }
  function setDir(d) {
    dir = d;
    qa('[data-xf-dir]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.xfDir === d)));
    q('[data-xf-inlabel]').textContent = d === 'en' ? 'Angol képlet' : 'Magyar képlet';
    q('[data-xf-outlabel]').textContent = d === 'en' ? 'Magyar képlet' : 'Angol képlet';
    inp.placeholder = d === 'en' ? '=IFERROR(VLOOKUP(A2,Prices!A:C,3,FALSE),"no price")' : '=HAHIBA(FKERES(A2;Árlista!A:C;3;HAMIS);"nincs ár")';
    run();
  }
  qa('[data-xf-dir]').forEach((b) => b.addEventListener('click', () => { if (last) inp.value = last; setDir(b.dataset.xfDir); }));
  inp.addEventListener('input', run);
  q('[data-xf-sample]').addEventListener('click', () => {
    inp.value = dir === 'en' ? '=IFERROR(VLOOKUP(A2,Prices!A:C,3,FALSE),"no price")' : '=SZUMHATÖBB(C2:C500;B2:B500;"Kiss Anna";A2:A500;">="&DÁTUM(2026;3;1))';
    run(); inp.focus();
  });
  q('[data-xf-copy]').addEventListener('click', async () => {
    if (!last) return;
    try { await navigator.clipboard.writeText(last); note.textContent = 'Kimásolva.'; }
    catch (e) { note.textContent = 'A másolás nem sikerült, jelöld ki kézzel.'; }
  });

  // --- Függvénykereső ---
  const rows = qa('[data-xf-row]'), count = q('[data-xf-count]'), empty = q('[data-xf-empty]'), qi = q('[data-xf-q]');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const hay = rows.map((r) => norm(r.textContent));
  let cat = 'pop';
  function filter() {
    const t = norm(qi.value.trim());
    let n = 0;
    rows.forEach((r, k) => {
      const okCat = t ? true : (cat === 'pop' ? r.dataset.pop === '1' : (!cat || r.dataset.cat === cat));
      const ok = okCat && (!t || hay[k].includes(t));
      r.hidden = !ok; if (ok) n++;
    });
    count.textContent = t ? `${n} találat` : `${n} függvény`;
    empty.hidden = n > 0;
  }
  qa('[data-xf-cat]').forEach((b) => b.addEventListener('click', () => {
    cat = b.dataset.xfCat;
    qa('[data-xf-cat]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    filter();
  }));
  qi.addEventListener('input', filter);
  filter();
})();
