document.documentElement.setAttribute('data-theme', 'light');
/* AIZone front end. No dependencies, no network requests. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  // search words: punctuation is dropped, so 'excel képlet?' finds the same as 'excel képlet'
  const qWords = (s) => fold(String(s || '')).replace(/[^\p{L}\p{N}\s]+/gu, ' ').split(/\s+/).filter(Boolean);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };

  function toast(msg) {
    const t = $('[data-toast]'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove('on'), 2200);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    toast(msg || 'Vágólapra másolva');
  }

  /* ---------- small helpers shared by the features below ---------- */
  const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let INDEX = []; try { INDEX = JSON.parse($('#prompt-index').textContent); } catch (e) { /* no index on this page */ }
  const openIn = (a, getText) => a.addEventListener('click', () => {
    const pattern = a.dataset.open, text = getText();
    if (pattern.includes('{q}') && encodeURIComponent(text).length < 6000) { a.href = pattern.replace('{q}', encodeURIComponent(text)); return; }
    a.href = pattern.replace('?q={q}', ''); copy(text, 'Prompt másolva, illeszd be az új lapon');
  });

  /* ---------- hero: several featured prompts take turns; the blanks of the visible one fill themselves in ---------- */
  const featureBox = $('[data-feature]');
  if (featureBox) {
    const slides = $$('[data-slide]', featureBox), nav = $('[data-feature-nav]', featureBox), dots = $$('[data-feature-dot]', featureBox);
    let cur = 0, timers = [], auto = null, hold = false;
    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
    const stopTyper = () => { timers.forEach(clearTimeout); timers = []; };
    // Types the example values into the yellow blanks, then asks for the next slide.
    const startTyper = (slide, done) => {
      const typer = $('[data-typer]', slide); if (!typer) return;
      let ex = {}; try { ex = JSON.parse($('[data-typer-data]', slide).textContent); } catch (e) { /* no example */ }
      const marks = $$('mark', typer);
      marks.forEach((m) => { if (!m.dataset.k) m.dataset.k = m.textContent.slice(1, -1); m.textContent = '[' + m.dataset.k + ']'; m.classList.remove('typed', 'typing'); });
      if (calm) return;
      let i = 0;
      const step = () => {
        if (i >= marks.length) { later(done, 3800); return; }
        const m = marks[i]; let val = ex[m.dataset.k] || '';
        if (!val) { i++; step(); return; }
        if (val.length > 58) val = val.slice(0, 56).trim() + '…';
        let n = 0; m.textContent = ''; m.classList.add('typed', 'typing');
        const tick = () => { m.textContent = val.slice(0, ++n); if (n >= val.length) { m.classList.remove('typing'); i++; later(step, 450); } else later(tick, 26); };
        tick();
      };
      later(step, 1100);
    };
    const show = (n) => {
      stopTyper();
      cur = (n + slides.length) % slides.length;
      slides.forEach((sl, k) => { sl.hidden = k !== cur; });
      dots.forEach((d, k) => { if (k === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      startTyper(slides[cur], () => { if (slides.length > 1 && !hold) show(cur + 1); else startTyper(slides[cur], () => show(cur + (hold ? 0 : 1))); });
    };
    if (nav && slides.length > 1) {
      nav.hidden = false;
      $('[data-feature-prev]', nav).addEventListener('click', () => show(cur - 1));
      $('[data-feature-next]', nav).addEventListener('click', () => show(cur + 1));
      dots.forEach((d) => d.addEventListener('click', () => show(+d.dataset.featureDot)));
      featureBox.addEventListener('mouseenter', () => { hold = true; });
      featureBox.addEventListener('mouseleave', () => { hold = false; });
      featureBox.addEventListener('focusin', () => { hold = true; });
      featureBox.addEventListener('focusout', () => { hold = false; });
    }
    show(0);
  }

  /* ---------- news ticker under the top bar ---------- */
  const ticks = $$('[data-tick]');
  if (ticks.length > 1 && !calm) {
    let cur = 0;
    setInterval(() => { ticks[cur].hidden = true; cur = (cur + 1) % ticks.length; ticks[cur].hidden = false; }, 5200);
  }

  /* ---------- instant search in the top bar ("/" focuses it) ---------- */
  const sForm = $('[data-side-search]'), drop = $('[data-search-drop]');
  if (sForm && drop) {
    const input = sForm.q;
    const show = () => {
      const words = qWords(input.value);
      if (!words.length) { drop.hidden = true; return; }
      const hits = INDEX.filter((p) => words.every((w) => p.x.includes(w))).slice(0, 6);
      drop.innerHTML = hits.length
        ? hits.map((p) => `<a href="${esc(p.u)}"><strong>${esc(p.t)}</strong><em>${esc(p.c)}</em></a>`).join('') + '<button type="submit">Összes találat a könyvtárban</button>'
        : '<p>Erre nincs találat. Próbálj rövidebb keresőszót.</p>';
      drop.hidden = false;
    };
    input.addEventListener('input', show); input.addEventListener('focus', show);
    input.addEventListener('blur', () => setTimeout(() => { drop.hidden = true; }, 180));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { drop.hidden = true; input.blur(); }
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { const b = $$('[data-copy-prompt]').find((x) => x.offsetParent); if (b) b.click(); }
    });
  }

  /* ---------- random prompt ---------- */
  // Share the current page: the system share sheet on phones, otherwise copy the link.
  $$('[data-share-page]').forEach((b) => b.addEventListener('click', async () => {
    const url = location.href, title = document.title;
    if (navigator.share) { try { await navigator.share({ title, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    copy(url, 'Az oldal linkje a vágólapra került');
  }));
  $$('[data-random]').forEach((a) => a.addEventListener('click', () => { const p = INDEX[Math.floor(Math.random() * INDEX.length)]; if (p) a.setAttribute('href', p.u); }));

  /* ---------- recently viewed prompts (this browser only) ---------- */
  const paintRecent = () => {
    const box = $('[data-recent]'), list = $('[data-recent-list]'); if (!box || !list) return;
    const items = store.get('aik_recent', []).map((id) => INDEX.find((p) => p.s === id)).filter(Boolean).slice(0, 5);
    box.hidden = !items.length;
    list.innerHTML = items.map((p) => `<li><a href="${esc(p.u)}"><span class="rail-thumb">[ ]</span><span><strong>${esc(p.t)}</strong><em>${esc(p.c)}</em></span></a></li>`).join('');
  };
  const seen = (id) => { const r = store.get('aik_recent', []).filter((x) => x !== id); r.unshift(id); store.set('aik_recent', r.slice(0, 8)); paintRecent(); };
  paintRecent();
  window.aikSeen = seen;

  /* ---------- prompt builder ---------- */
  const builder = $('[data-builder]');
  if (builder) {
    const out = $('[data-builder-out]');
    const build = () => {
      const v = (n) => (builder[n] && builder[n].value || '').trim();
      const parts = [v('goal') || '[Írd le, mit szeretnél elérni]'];
      const ctx = []; if (v('context')) ctx.push('Háttér: ' + v('context')); if (v('audience')) ctx.push('Kinek szól az eredmény: ' + v('audience'));
      if (ctx.length) parts.push(ctx.join('\n'));
      const form = []; if (v('format')) form.push('A válasz formája: ' + v('format') + (v('length') ? ', ' + v('length') : '') + '.'); else if (v('length')) form.push('Terjedelem: ' + v('length') + '.');
      if (v('tone')) form.push('Hangnem: ' + v('tone') + '.');
      if (form.length) parts.push(form.join('\n'));
      const rules = ['Csak a megadott információkból dolgozz; amit nem tudsz, azt ne találd ki.'];
      if (v('avoid')) rules.push('Kerüld el: ' + v('avoid') + '.');
      if (builder.ask.checked) rules.push('Ha valami nem egyértelmű, előbb kérdezz, és várd meg a válaszomat.');
      if (builder.flag.checked) rules.push('Jelöld meg, amiben bizonytalan vagy.');
      parts.push('Szabályok:\n' + rules.map((r) => '- ' + r).join('\n'));
      out.textContent = parts.join('\n\n');
    };
    builder.addEventListener('input', build); build();
    $$('[data-builder-open]').forEach((a) => openIn(a, () => out.textContent));
  }

  /* ---------- fill-in prompt tool ---------- */
  const PH = /\[([A-ZÁÉÍÓÖŐÚÜŰ0-9][^\[\]\n]{1,60})\]/g;
  $$('[data-prompt-tool]').forEach((root) => {
    let data; try { data = JSON.parse($('script[type="application/json"]', root).textContent); } catch (e) { return; }
    const keys = []; for (const m of data.text.matchAll(PH)) if (!keys.includes(m[1])) keys.push(m[1]);
    const values = {};
    const fieldsEl = $('[data-fields]', root), preview = $('[data-preview]', root), hint = $('[data-hint]', root);
    const label = (k) => k.charAt(0) + k.slice(1).toLowerCase();

    let lang = 'hu';
    const exFor = () => (lang === 'en' && data.exampleEn && Object.keys(data.exampleEn).length ? data.exampleEn : (data.example || {}));
    const labelFor = (k) => (lang === 'en' && data.labelsEn && data.labelsEn[k]) || label(k);
    const hintFor = (k) => { const v = exFor()[k]; return v ? (lang === 'en' ? 'e.g. ' : 'pl. ') + (v.length > 34 ? v.slice(0, 32).trim() + '…' : v) : ''; };
    fieldsEl.innerHTML = keys.map((k, i) => `<label class="field"><span>${esc(labelFor(k))}</span><textarea rows="1" data-key="${i}" placeholder="${esc(hintFor(k))}"></textarea></label>`).join('');
    const inputs = $$('textarea', fieldsEl);
    // In English mode an empty field shows its English name in the prompt, e.g. [STYLE] instead of [STÍLUS].
    const token = (k, m) => (lang === 'en' && data.labelsEn && data.labelsEn[k] ? '[' + data.labelsEn[k].toUpperCase() + ']' : m);
    const grow = (ta) => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 2, 260) + 'px'; };
    const MODS = [['Rövidebben', 'A válasz legyen a lehető legrövidebb.'], ['Tegeződve', 'Tegező hangnemben válaszolj.', 'tone'], ['Magázódva', 'Magázó hangnemben válaszolj.', 'tone'], ['Táblázatban', 'Ahol lehet, táblázatban add meg az eredményt.'], ['Kérdezz előbb', 'Mielőtt válaszolsz, tedd fel a tisztázó kérdéseidet, és várd meg a válaszomat.'], ['Angol válasz', 'A választ angolul add meg.']];
    const mods = new Set(), modBtns = [];
    // Image prompts: optionally start from an attached picture (keep the subject, the style or the composition).
    const IMGREF = [
      ['A szereplő maradjon', 'KIINDULÓ KÉP: a csatolt képet használd referenciaként. A rajta látható személy vagy tárgy maradjon pontosan ugyanaz (arcvonások, arányok, színek, részletek); csak a környezetet, a fényt és a stílust változtasd az alábbi leírás szerint.', 'REFERENCE IMAGE: use the attached image as the reference. Keep the person or object in it exactly the same (facial features, proportions, colors, details); change only the setting, lighting and style as described below.'],
      ['Csak a stílusát vedd át', 'KIINDULÓ KÉP: a csatolt kép stílusát vedd át (színvilág, vonalvezetés, anyaghatás, hangulat). A kép tartalmát ne másold; azt az alábbi leírás szerint készítsd el.', 'REFERENCE IMAGE: take the style of the attached image (palette, line work, texture, mood). Do not copy its content; create the content as described below.'],
      ['Csak a kompozícióját kövesd', 'KIINDULÓ KÉP: a csatolt kép kompozícióját, nézőpontját és az elemek elrendezését kövesd. Az elemeket magukat az alábbi leírás szerint cseréld le.', 'REFERENCE IMAGE: follow the composition, viewpoint and arrangement of elements in the attached image. Replace the elements themselves as described below.'],
    ];
    // Image settings: aspect ratio (with a sensible default per prompt), resolution and file format.
    const RATIOS = [['1:1', 'négyzet', 'square'], ['4:5', 'álló', 'portrait'], ['3:4', 'álló', 'portrait'], ['2:3', 'álló', 'portrait'], ['9:16', 'álló, telefonra', 'portrait, for phones'], ['3:2', 'fekvő', 'landscape'], ['4:3', 'fekvő', 'landscape'], ['16:9', 'fekvő', 'landscape'], ['21:9', 'szélesvásznú', 'widescreen']];
    const RES = [['', 'alapértelmezett', '', ''], ['hi', 'nagy felbontás', 'nagy felbontás, legalább 2048 képpont a hosszabb oldalon', 'high resolution, at least 2048 pixels on the longer side'], ['max', 'nyomtatáshoz', 'a lehető legnagyobb elérhető felbontás, nyomtatásra alkalmas részletességgel', 'the highest resolution available, detailed enough for print']];
    const FMT = [['', 'mindegy', '', ''], ['png', 'PNG', 'PNG', 'PNG'], ['jpg', 'JPG', 'JPG', 'JPG'], ['pngt', 'PNG, átlátszó háttér', 'PNG, átlátszó háttérrel', 'PNG with a transparent background']];
    const img = { ratio: data.ratio || '', res: '', fmt: '' };
    const techText = () => {
      if (!data.imgRef) return '';
      const en = lang === 'en', rows = [];
      const r = RATIOS.find((x) => x[0] === img.ratio);
      if (r) rows.push((en ? '- Aspect ratio: ' : '- Képarány: ') + r[0] + ', ' + (en ? r[2] : r[1]) + '.');
      const s = RES.find((x) => x[0] === img.res); if (s && s[0]) rows.push((en ? '- Resolution: ' : '- Felbontás: ') + (en ? s[3] : s[2]) + '.');
      const f = FMT.find((x) => x[0] === img.fmt); if (f && f[0]) rows.push((en ? '- File format: ' : '- Fájlformátum: ') + (en ? f[3] : f[2]) + '.');
      if (!rows.length) return '';
      return '\n\n' + (en ? 'TECHNICAL SETTINGS' : 'TECHNIKAI BEÁLLÍTÁSOK') + '\n' + rows.join('\n') + (en && r ? '\n\n--ar ' + r[0] : '');
    };
    let imgRef = -1;
    const refText = () => (imgRef < 0 ? '' : IMGREF[imgRef][lang === 'en' ? 2 : 1] + '\n\n');
    const modsText = () => (mods.size ? '\n\nTovábbi kérések:\n' + [...mods].sort().map((i) => '- ' + MODS[i][1]).join('\n') : '');
    const filled = () => (refText() + data.text.replace(PH, (m, k) => (values[k] && values[k].trim()) || token(k, m))).replace(/\s+$/, '') + modsText() + techText();
    const remember = () => { if (data.id) store.set('aik_in_' + data.id, values); };
    const render = () => {
      preview.innerHTML = (imgRef < 0 ? '' : `<span class="filled filled--ref">${esc(refText().trim())}</span>\n`) + esc(data.text.replace(/\s+$/, '')).replace(PH, (m, k) => (values[k] && values[k].trim()) ? `<span class="filled">${esc(values[k].trim())}</span>` : `<mark>${esc(token(k, m))}</mark>`) + esc(modsText()) + (techText() ? `\n\n<span class="filled filled--ref">${esc(techText().trim())}</span>` : '');
      const left = keys.filter((k) => !(values[k] && values[k].trim())).length;
      if (hint) hint.textContent = keys.length ? (left ? `${left} mező még üres. Így is másolhatod, és a csevegőben pótolhatod.` : 'Minden mező kitöltve.') + (lang === 'en' ? ' Az angol változathoz a mezőket is angolul töltsd ki.' : '') + (imgRef < 0 ? '' : ' Ne felejtsd el csatolni a képet a csevegőben, mielőtt elküldöd.') : (imgRef < 0 ? '' : 'Ne felejtsd el csatolni a képet a csevegőben, mielőtt elküldöd.');
      const clear = $('[data-clear]', root); if (clear) clear.hidden = left === keys.length;
    };
    inputs.forEach((ta) => ta.addEventListener('input', () => { values[keys[+ta.dataset.key]] = ta.value; grow(ta); render(); remember(); }));
    // Restore what was typed last time, or the values carried by a shared link.
    let start = data.id ? store.get('aik_in_' + data.id, {}) : {};
    // A shared link carries its state after the # sign, which the browser never sends to the server.
    let shared = null;
    try { if (data.id && location.hash.indexOf('#k=') === 0) { shared = JSON.parse(decodeURIComponent(location.hash.slice(3))); if (shared && shared.v && typeof shared.v === 'object') start = shared.v; } } catch (e) { shared = null; /* ignore a broken link */ }
    // Tidy the address bar so the shared text does not linger there or get bookmarked; old ?k= links are dropped too.
    try { if (location.hash.indexOf('#k=') === 0 || /[?&]k=/.test(location.search)) history.replaceState(null, '', location.pathname); } catch (e) { /* ignore */ }
    inputs.forEach((ta) => { const k = keys[+ta.dataset.key]; if (start && typeof start[k] === 'string' && start[k]) { ta.value = start[k]; values[k] = start[k]; } });
    setTimeout(() => inputs.forEach(grow), 0);
    if (data.id && root.offsetParent !== null) seen(data.id);
    const modBox = $('[data-mods]', root);
    if (modBox && data.mods) {
      modBox.hidden = false;
      // Options in the same group (tegező / magázó) exclude each other: picking one releases the other.
      MODS.forEach((m, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'mod'; b.textContent = m[0]; b.setAttribute('aria-pressed', 'false'); modBtns[i] = b; b.addEventListener('click', () => {
        if (mods.has(i)) mods.delete(i); else { if (m[2]) MODS.forEach((o, k) => { if (k !== i && o[2] === m[2]) mods.delete(k); }); mods.add(i); }
        modBtns.forEach((x, k) => x && x.setAttribute('aria-pressed', mods.has(k))); render(); }); modBox.append(b); });
    }
    if (data.imgRef) {
      // Sits at the top of the fields panel so it is seen before filling in.
      const box = document.createElement('details'); box.className = 'ref-box';
      box.innerHTML = '<summary class="ref-title">Saját képet is feltöltesz az AI-nak? <em>nem kötelező</em></summary><p class="ref-help">Csak akkor kell, ha a prompt mellé egy saját fotót vagy képet is csatolsz a csevegőben. Válaszd ki, mit vegyen át belőle az AI. Ha nincs képed, hagyd ki.</p><div class="ref-opts"></div>';
      const opts = $('.ref-opts', box);
      const btns = IMGREF.map((m, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'mod'; b.textContent = m[0]; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => { imgRef = imgRef === i ? -1 : i; btns.forEach((x, k) => x.setAttribute('aria-pressed', k === imgRef)); box.classList.toggle('is-on', imgRef >= 0); render(); }); opts.append(b); return b; });
      fieldsEl.after(box);
    }
    if (data.imgRef) {
      const sel = (key, label, list) => `<label class="img-opt"><span>${label}</span><select data-img="${key}">${list.map((o) => `<option value="${o[0]}"${o[0] === img[key] ? ' selected' : ''}>${esc(key === 'ratio' ? o[0] + ' (' + o[1] + ')' : o[1])}</option>`).join('')}</select></label>`;
      const box = document.createElement('div'); box.className = 'img-box';
      box.innerHTML = '<span class="ref-title">Képbeállítások</span><div class="img-opts">' + sel('ratio', 'Tájolás és képarány', RATIOS) + sel('res', 'Felbontás', RES) + sel('fmt', 'Fájlformátum', FMT) + '</div><p class="ref-help">A képarányt minden eszköz követi. A felbontás és a fájlformátum kérés: nem mindegyik eszköz tudja teljesíteni.</p>';
      $$('select', box).forEach((s) => s.addEventListener('change', () => { img[s.dataset.img] = s.value; render(); }));
      fieldsEl.after(box);
    }
    // Sharing: the default link carries the settings only; the typed text travels only on explicit request.
    const shareLink = (withText) => {
      const st = {};
      if (lang === 'en') st.l = 'en';
      if (data.imgRef) { if (img.ratio !== (data.ratio || '')) st.r = img.ratio; if (img.res) st.s = img.res; if (img.fmt) st.f = img.fmt; if (imgRef >= 0) st.i = imgRef; }
      if (mods.size) st.m = [...mods].sort();
      if (withText) { const v = {}; keys.forEach((k) => { if (values[k] && values[k].trim()) v[k] = values[k]; }); if (Object.keys(v).length) st.v = v; }
      return location.origin + location.pathname + (Object.keys(st).length ? '#k=' + encodeURIComponent(JSON.stringify(st)) : '');
    };
    const shareBtn = $('[data-share]', root);
    if (shareBtn) shareBtn.addEventListener('click', () => copy(shareLink(false), 'Link másolva: a prompt üres mezőkkel nyílik meg'));
    const shareFilled = $('[data-share-filled]', root);
    if (shareFilled) shareFilled.addEventListener('click', () => { copy(shareLink(true), 'Link másolva: a beírt szöveged is benne van'); const d = shareFilled.closest('details'); if (d) d.open = false; });

    // Hungarian / English version of the same prompt (image prompts).
    if (data.en) {
      const hu = data.text;
      const title = $('[data-fields-title]', root), titleHu = title ? title.textContent : '';
      $$('[data-lang]', root).forEach((b) => b.addEventListener('click', () => {
        const before = exFor();
        lang = b.dataset.lang === 'en' ? 'en' : 'hu';
        data.text = lang === 'en' ? data.en : hu;
        $$('[data-lang]', root).forEach((x) => x.setAttribute('aria-pressed', x === b));
        const after = exFor();
        // The fields follow the language: labels, hints, and an untouched example value is swapped for its translation.
        inputs.forEach((ta) => {
          const k = keys[+ta.dataset.key];
          ta.previousElementSibling.textContent = labelFor(k);
          ta.placeholder = hintFor(k);
          ta.lang = lang;
          if (ta.value && before[k] && ta.value === before[k] && after[k]) { ta.value = after[k]; values[k] = after[k]; grow(ta); }
        });
        if (title) title.textContent = lang === 'en' ? 'Töltsd ki angolul (Fill in the fields)' : titleHu;
        render(); remember();
      }));
    }

    const exBtn = $('[data-example]', root);
    if (exBtn && data.example && Object.keys(data.example).length) {
      exBtn.hidden = false;
      exBtn.addEventListener('click', () => { const ex = exFor(); inputs.forEach((ta) => { const k = keys[+ta.dataset.key]; ta.value = ex[k] || ''; values[k] = ta.value; grow(ta); }); render(); remember(); });
      // Arriving from the gallery: the fields come pre-filled with the example, with a short note on top.
      const fromGallery = (note) => {
        exBtn.click();
        let n = $('.from-gal', root); if (!n) { n = document.createElement('p'); n.className = 'from-gal'; fieldsEl.before(n); }
        const exact = note && note.indexOf('a prompt példakitöltésével') === 0, similar = note && note.indexOf('hasonló stílusú') === 0;
        n.textContent = (exact ? 'Betöltöttük azt a kitöltést, amellyel a kép készült. ' : similar ? 'A galéria képe nem ezzel a prompttal készült, csak hasonló stílusú. Mintának betöltöttük a prompt példáját. ' : 'A galéria képe más kitöltéssel készült. Mintának betöltöttük a prompt példáját. ') + 'Írd át a mezőket a saját ötletedre.';
        setTimeout(() => inputs.forEach(grow), 120);
      };
      document.addEventListener('aik:fill', (e) => { if (e.detail && e.detail.id === data.id) fromGallery(e.detail.note); });
      try { const w = JSON.parse(sessionStorage.getItem('aik_fill') || 'null'); if (w && w.id === data.id) { sessionStorage.removeItem('aik_fill'); fromGallery(w.note); } } catch (e) { /* no session storage */ }
    }
    const clearBtn = $('[data-clear]', root);
    if (clearBtn) clearBtn.addEventListener('click', () => { inputs.forEach((ta) => { ta.value = ''; values[keys[+ta.dataset.key]] = ''; grow(ta); }); render(); remember(); });

    // Hand the assembled prompt to the checker page (kept in this tab only).
    const checkLink = $('[data-check-prompt]', root);
    if (checkLink) checkLink.addEventListener('click', () => { try { sessionStorage.setItem('aik_check', filled()); } catch (e) { /* ignore */ } });
    const copyBtn = $('[data-copy-prompt]', root);
    if (copyBtn) copyBtn.addEventListener('click', () => copy(filled(), 'Prompt másolva'));
    $$('[data-open]', root).forEach((a) => openIn(a, filled));
    // Settings carried by a shared link: language, image settings, reference mode and quick modifiers.
    if (shared) {
      try {
        if (shared.l === 'en') { const b = $('[data-lang="en"]', root); if (b) b.click(); }
        [['r', 'ratio'], ['s', 'res'], ['f', 'fmt']].forEach(([k, name]) => { const sel = $('select[data-img="' + name + '"]', root); if (sel && typeof shared[k] === 'string' && [...sel.options].some((o) => o.value === shared[k])) { sel.value = shared[k]; sel.dispatchEvent(new Event('change')); } });
        if (Number.isInteger(shared.i)) { const b = $$('.ref-opts .mod', root)[shared.i]; if (b) b.click(); }
        if (Array.isArray(shared.m)) shared.m.forEach((i) => { if (modBtns[i] && !mods.has(i)) modBtns[i].click(); });
      } catch (e) { /* ignore a broken link */ }
    }
    render();
  });

  /* ---------- mobile menu ---------- */
  const menuBtn = $('[data-menu-toggle]'), scrim = $('[data-menu-close]');
  // Until the visitor has opened the menu once, the button draws attention to itself.
  try { if (menuBtn && !localStorage.getItem('aik_menu_seen')) menuBtn.classList.add('is-new'); } catch (e) { /* ignore */ }
  const setMenu = (open) => { if (open && menuBtn) { menuBtn.classList.remove('is-new'); try { localStorage.setItem('aik_menu_seen', '1'); } catch (e) { /* ignore */ } } document.body.classList.toggle('menu-open', open); if (menuBtn) menuBtn.setAttribute('aria-expanded', open); if (scrim) scrim.hidden = !open; };
  if (menuBtn) menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  if (scrim) scrim.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  $$('#menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- copy buttons ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy],[data-copy-from]'); if (!b) return;
    if (b.dataset.copy) copy(b.dataset.copy);
    else { const el = document.getElementById(b.dataset.copyFrom); if (el) copy(el.textContent.trim(), 'Lépés másolva'); }
  });

  /* ---------- favourites ---------- */
  const favs = () => store.get('aik_favs', []);
  const paintFavs = () => {
    const f = favs();
    $$('[data-fav]').forEach((b) => { const on = f.includes(b.dataset.fav); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Mentve' : 'Mentés'; });
    const badge = $('[data-fav-count]'); if (badge) { badge.textContent = f.length; badge.hidden = !f.length; }
    const list = $('[data-saved-list]');
    if (list) {
      const items = f.map((id) => INDEX.find((p) => p.s === id)).filter(Boolean).reverse().slice(0, 6);
      list.innerHTML = items.length
        ? items.map((p) => `<li><a href="${esc(p.u)}"><span class="rail-thumb">[ ]</span><span><strong>${esc(p.t)}</strong><em>${esc(p.c)}</em></span></a></li>`).join('')
        : '<li class="muted">Még nincs mentett promptod. A Mentés gombbal ide kerülnek.</li>';
    }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fav]'); if (!b) return;
    let f = favs(); f = f.includes(b.dataset.fav) ? f.filter((x) => x !== b.dataset.fav) : f.concat(b.dataset.fav);
    store.set('aik_favs', f); paintFavs(); document.dispatchEvent(new Event('aik:favs'));
  });
  paintFavs();

  /* ---------- library filters ---------- */
  const form = $('[data-filters]');
  if (form) {
    const cards = $$('[data-cards] [data-card]'), count = $('[data-count]'), empty = $('[data-empty]');
    const params = new URLSearchParams(location.search);
    if (params.get('q')) form.q.value = params.get('q');
    if (params.get('tema')) form.cat.value = params.get('tema');
    if (params.get('mentett')) form.fav.checked = true;
    const apply = () => {
      const q = qWords(form.q.value), f = favs();
      let n = 0;
      cards.forEach((c) => {
        const ok = (!form.cat.value || c.dataset.cat === form.cat.value)
          && (!form.level.value || c.dataset.level === form.level.value)
          && (!form.tool.value || c.dataset.tools.split(' ').includes(form.tool.value))
          && (!form.fav.checked || f.includes(c.dataset.id))
          && q.every((w) => c.dataset.text.includes(w));
        c.hidden = !ok; if (ok) n++;
      });
      count.textContent = n + ' prompt'; empty.hidden = n > 0;
    };
    form.addEventListener('input', apply); document.addEventListener('aik:favs', apply); apply();
  }

  /* ---------- workflow notes (this browser only) ---------- */
  const wf = $('[data-workflow]');
  if (wf) {
    const key = 'aik_wf_' + wf.dataset.workflow, notes = store.get(key, {});
    $$('[data-note]', wf).forEach((ta) => { ta.value = notes[ta.dataset.note] || ''; ta.addEventListener('input', () => { notes[ta.dataset.note] = ta.value; store.set(key, notes); }); });
    const dkey = key + '_done', done = store.get(dkey, {}), boxes = $$('[data-wf-done]', wf), prog = $('[data-wf-progress]', wf);
    const paint = () => {
      boxes.forEach((b) => { const on = !!done[b.dataset.wfDone]; b.checked = on; const li = b.closest('[data-wf-step]'); if (li) li.classList.toggle('is-done', on); const r = $('[data-wf-rail="' + b.dataset.wfDone + '"]', wf); if (r) r.classList.toggle('is-done', on); });
      const n = boxes.filter((b) => b.checked).length;
      if (prog) { prog.hidden = !n; prog.textContent = n + ' / ' + boxes.length + ' lépés kész'; }
    };
    boxes.forEach((b) => b.addEventListener('change', () => { done[b.dataset.wfDone] = b.checked; store.set(dkey, done); paint(); }));
    paint();
  }

  /* ---------- consent ---------- */
  const consentBox = $('[data-consent-box]');
  const consent = () => { try { return localStorage.getItem('aik_consent'); } catch (e) { return null; } };
  if (consentBox) {
    if (!consent()) consentBox.hidden = false;
    $$('[data-consent-set]').forEach((b) => b.addEventListener('click', () => {
      const before = consent();
      const v = b.dataset.consentSet; try { localStorage.setItem('aik_consent', v); } catch (e) { /* ignore */ }
      if (window.gtag) window.gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
      consentBox.hidden = true;
      // Withdrawal: scripts that already ran cannot be unloaded, so the page starts again without them.
      if (before === 'granted' && v !== 'granted') { location.reload(); return; }
      loadGated(); fillAds();
    }));
    $$('[data-consent-open]').forEach((b) => b.addEventListener('click', () => { consentBox.hidden = false; }));
  }

  // Third-party code that needs consent waits in a <template> in the head and is added only once consent is given.
  function loadGated() {
    const t = document.getElementById('consent-head');
    if (!t || t.dataset.loaded || (consentBox && consent() !== 'granted')) return;
    t.dataset.loaded = '1';
    const node = t.content.cloneNode(true);
    $$('script', node).forEach((old) => { const s = document.createElement('script'); for (const a of old.attributes) s.setAttribute(a.name, a.value); s.textContent = old.textContent; old.replaceWith(s); });
    document.head.append(node);
  }
  loadGated();

  /* ---------- ads: pick one eligible ad per slot (dates, consent, weighted rotation) ---------- */
  function fillAds() {
    const today = new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD in local time
    const granted = !consentBox || consent() === 'granted';
    $$('[data-ad-slot]').forEach((slot) => {
      if (slot.dataset.filled) return;
      const waiting = [];
      const pool = $$('template[data-ad]', slot).filter((t) => {
        if (t.dataset.start && today < t.dataset.start) return false;
        if (t.dataset.end && today > t.dataset.end) return false;
        if (t.dataset.consent === 'yes' && !granted) { waiting.push(t); return false; }
        // A house ad never points at the page the visitor is already on.
        const link = t.content.querySelector('a.ad-banner'); if (link && link.getAttribute('href') === location.pathname) return false;
        return true;
      });
      if (!pool.length) { slot.classList.toggle('is-empty', !waiting.length || consent() === 'denied'); return; }
      let r = Math.random() * pool.reduce((s, t) => s + (+t.dataset.weight || 1), 0), pick = pool[0];
      for (const t of pool) { r -= (+t.dataset.weight || 1); if (r <= 0) { pick = t; break; } }
      const node = pick.content.cloneNode(true);
      // Scripts inside a cloned template do not run; re-create them so ad code executes.
      $$('script', node).forEach((old) => { const s = document.createElement('script'); for (const a of old.attributes) s.setAttribute(a.name, a.value); s.textContent = old.textContent; old.replaceWith(s); });
      slot.append(node); slot.dataset.filled = '1'; slot.classList.remove('is-empty');
    });
  }
  fillAds();
})();

// Home page: a looping three-step demo (choose, fill in, copy). Static when reduced motion is requested.
(() => {
  const box = document.querySelector('[data-how]');
  const dataEl = document.querySelector('[data-how-data]');
  if (!box || !dataEl) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let items; try { items = JSON.parse(dataEl.textContent); } catch (e) { return; }
  const line = box.querySelector('[data-how-line]');
  const topic = box.querySelector('[data-how-topic]');
  const copied = box.querySelector('[data-how-copied]');
  const steps = [...document.querySelectorAll('[data-how-step]')];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const step = (i, ms) => steps.forEach((el, k) => { el.style.setProperty('--how-ms', ms + 'ms'); el.classList.toggle('is-on', k === i); });
  let visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(box);
  const idle = async () => { while (!visible || document.hidden) await wait(400); };
  (async () => {
    let n = 0;
    for (;;) {
      await idle();
      const it = items[n % items.length]; n++;
      // 1. choose: show the prompt with empty yellow placeholders
      box.classList.add('is-out'); await wait(300);
      topic.textContent = it.t; line.textContent = ''; copied.classList.remove('is-on');
      const marks = [];
      it.s.forEach((part) => {
        if (typeof part === 'string') line.append(part);
        else { const m = document.createElement('mark'); m.textContent = '[' + part[0] + ']'; m.dataset.v = part[1]; line.append(m); marks.push(m); }
      });
      box.classList.remove('is-out'); step(0, 1500); await wait(1500);
      // 2. fill in: type the values one after another
      const chars = marks.reduce((a, m) => a + m.dataset.v.length, 0);
      step(1, chars * 45 + marks.length * 350);
      for (const m of marks) {
        m.textContent = ''; m.classList.add('is-typed', 'is-typing');
        for (const ch of m.dataset.v) { m.textContent += ch; await wait(45); }
        m.classList.remove('is-typing'); await wait(350);
      }
      // 3. copy
      step(2, 1800); await wait(250); copied.classList.add('is-on'); await wait(1900);
    }
  })();
})();

// Home page pitch: the highlighted phrase is retyped with different tasks, and the figures count up once.
(() => {
  const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.querySelector('[data-rotate]');
  if (el && !calm) {
    let list = []; try { list = JSON.parse(el.dataset.rotate); } catch (e) { /* keep the static text */ }
    if (list.length > 1) {
      let i = 0;
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (async () => {
        await wait(2200);
        for (;;) {
          el.classList.add('is-typing');
          for (let t = el.textContent; t.length; t = t.slice(0, -1)) { el.textContent = t.slice(0, -1) || '​'; await wait(22); }
          i = (i + 1) % list.length;
          for (let n = 1; n <= list[i].length; n++) { el.textContent = list[i].slice(0, n); await wait(48); }
          el.classList.remove('is-typing');
          await wait(2400);
          while (document.hidden) await wait(600);
        }
      })();
    }
  }
  if (!calm) document.querySelectorAll('[data-count]').forEach((n) => {
    const to = +n.dataset.count; if (!to) return;
    const t0 = performance.now(), dur = 900;
    const step = (now) => { const k = Math.min(1, (now - t0) / dur); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    n.textContent = '0'; requestAnimationFrame(step);
  });
})();

// Prompt checker: rule-based review of a pasted prompt. Runs locally; nothing is sent anywhere.
(() => {
  const root = document.querySelector('[data-checker]'); if (!root) return;
  const $ = (s) => root.querySelector(s);
  const input = $('[data-check-input]'), list = $('[data-check-list]'), sum = $('[data-check-sum]'), marked = $('[data-check-marked]'), clearBtn = $('[data-check-clear]');
  const esc = (s) => String(s).replace(/[&<>"']/gu, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SAMPLE = 'Írj valami jó e-mailt [ÜGYFÉL NEVE] részére a késésről. Legyen rövid, de fejtsd ki részletesen az okokat. Tegeződve írj, a megszólítás viszont legyen magázó. Legfeljebb 80 szó legyen, maximum 200 szóban. Ha kérdése van, a kovacs.anna@pelda.hu címen vagy a +36 30 123 4567 számon ér el.';
  // Every rule returns findings: { lvl: 'err' | 'warn' | 'tip' | 'ok', title, text, hits: [[start, end, kind]] }
  const all = (re, t) => [...t.matchAll(re)].map((m) => [m.index, m.index + m[0].length, m[0]]);
  const has = (re, t) => re.test(t);
  function check(t) {
    const out = [], low = t.toLowerCase();
    const words = (t.match(/[\p{L}\p{N}]+/gu) || []).length;
    // 1. unfilled fields
    const empty = [...all(/\[[A-ZÁÉÍÓÖŐÚÜŰ0-9][^\[\]\n]{1,60}\]/gu, t), ...all(/\{\{?[^{}\n]{1,40}\}?\}/gu, t), ...all(/<[a-záéíóöőúüű_ ]{2,30}>/giu, t), ...all(/(?<![\p{L}\p{N}])X{3,}(?![\p{L}\p{N}])/gu, t), ...all(/_{3,}/gu, t), ...all(/\.{4,}|…{2,}/gu, t)];
    if (empty.length) out.push({ lvl: 'err', title: `${empty.length} kitöltetlen rész maradt a promptban`, text: 'A modell szó szerint megkapja a helyőrzőt, és vagy kitalál helyette valamit, vagy visszakérdez. Töltsd ki, vagy töröld a sort.', hits: empty.map((h) => [h[0], h[1], 'err']) });
    else out.push({ lvl: 'ok', title: 'Nincs bent felejtett helyőrző' });
    // 2. length
    if (words < 12) out.push({ lvl: 'err', title: `Nagyon rövid (${words} szó)`, text: 'Ennyiből a modell csak általános választ tud adni. Írd le a helyzetet úgy, ahogy egy új kollégának elmondanád: kinek, miért, milyen előzménnyel.' });
    else if (words < 30) out.push({ lvl: 'warn', title: `Kevés a háttér (${words} szó)`, text: 'Működhet, de egy-két mondat a helyzetről és a célról látványosan javít a válaszon.' });
    // 3. task
    const task = /(írj|írd|készíts|készítsd|foglald|elemezd|elemezz|magyarázd|fordítsd|fordíts|javítsd|javíts|adj|sorold|sorolj|tervezz|tervezd|hasonlítsd|ellenőrizd|segíts|nézd át|állíts|fogalmazd|fogalmazz|válaszolj|keress|számold|alakítsd|rendezd|mutasd|ajánlj|generálj|rajzolj|write|create|explain|summari[sz]e|translate|list|draft|review|generate|analy[sz]e)/i;
    if (has(task, t) || t.includes('?')) out.push({ lvl: 'ok', title: 'Kiderül, mit kérsz' });
    else out.push({ lvl: 'err', title: 'Nem látszik, mi a feladat', text: 'Nincs benne felszólítás vagy kérdés. Kezdd egy igével: írj, foglald össze, hasonlítsd össze, ellenőrizd.' });
    // 4. audience / context
    if (has(/(nak szól|nek szól|kinek|célközönség|olvasó|ügyfél|vevő|kolléga|főnök|vezető|tanár|diák|gyerek|kezdő|laikus|szakember|számára|részére|közönség|címzett)/iu, t)) out.push({ lvl: 'ok', title: 'Megnevezed, kinek szól' });
    else out.push({ lvl: 'warn', title: 'Nem derül ki, kinek szól az eredmény', text: 'Más szöveg kell egy ügyfélnek, egy kollégának és egy tízévesnek. Egy fél mondat elég: „kezdőknek”, „az ügyfél pénzügyi vezetőjének”.' });
    // 5. format
    if (has(/(táblázat|felsorolás|lista|pontokba|pontban|bekezdés|vázlat|json|csv|markdown|e-mail|levél|poszt|címsor|tárgysor|formátum|szerkezet|lépésenként|sorszámozva|kód)/iu, t)) out.push({ lvl: 'ok', title: 'Megadod a formát' });
    else out.push({ lvl: 'tip', title: 'Nincs megadva, milyen formában kéred', text: 'Táblázat, felsorolás, folyó szöveg, e-mail? Ha nem mondod meg, a modell választ helyetted.' });
    // 6. length limit
    const limits = all(/(?:legfeljebb|maximum|max\.?|legalább|minimum|kb\.?|körülbelül)?\s*\d+(?:[-–]\d+)?\s*(?:szó(?:ban|ból|nyi)?|szavas|mondat(?:ban)?|karakter(?:ben)?|bekezdés(?:ben)?|oldal(?:ban|as)?|sor(?:ban)?|pont(?:ban)?)(?![\p{L}\p{N}])/giu, t);
    if (limits.length || has(/(röviden|tömören|egy mondatban|részletesen|hosszan|kimerítően)/iu, t)) out.push({ lvl: 'ok', title: 'Van terjedelmi kérés' });
    else out.push({ lvl: 'tip', title: 'Nincs terjedelmi kérés', text: 'Írd meg, mennyit kérsz: „legfeljebb 120 szó”, „öt pontban”. Ettől lesz a válasz akkora, amekkorát használni tudsz.' });
    // 7. contradictions
    const inside = (h, list) => list.some((o) => o[0] <= h[0] && h[1] <= o[1] && (o[1] - o[0]) > (h[1] - h[0]));
    const pair = (a, b, title, text) => { const ra = all(a, t), rb = all(b, t), ha = ra.filter((h) => !inside(h, rb)), hb = rb.filter((h) => !inside(h, ra)); if (ha.length && hb.length) out.push({ lvl: 'err', title, text, hits: [...ha, ...hb].map((h) => [h[0], h[1], 'clash']) }); return ha.length && hb.length; };
    let clash = 0;
    clash += pair(/tege[zs][őöo]\w*|tegezz\w*|tegezve/giu, /magáz\w*|önöz\w*/giu, 'Tegező és magázó forma egyszerre', 'Válassz egyet. Ha a szöveg egy részében idézel, tedd idézőjelbe, és írd mellé, hogy az csak példa.') ? 1 : 0;
    clash += pair(/(?<![\p{L}\p{N}])(röviden|tömören|rövid(?:en| legyen)?|lényegre törő\w*|egy mondatban)(?![\p{L}\p{N}])/giu, /(?<![\p{L}\p{N}])(részletesen|hosszan|kimerítően|alaposan fejtsd ki|fejtsd ki részletesen|minden részletre)(?![\p{L}\p{N}])/giu, 'Rövid és részletes választ kérsz egyszerre', 'A modell valamelyiket feláldozza. Döntsd el, melyik fontosabb, vagy bontsd szét: „röviden az összefoglalót, alatta részletesen az okokat”.') ? 1 : 0;
    clash += pair(/(válaszolj|írj|a válasz legyen|kimenet)[^.\n]{0,25}magyarul/giu, /(válaszolj|írj|a válasz legyen|kimenet)[^.\n]{0,25}angolul|answer in english|respond in english/giu, 'Magyar és angol kimenetet is kérsz', 'Ha tényleg mindkettő kell, írd meg, melyik rész milyen nyelvű legyen.') ? 1 : 0;
    clash += pair(/(?<![\p{L}\p{N}])(hivatalos|formális|szakmai hangnem\w*)(?![\p{L}\p{N}])/giu, /(?<![\p{L}\p{N}])(laza|lazán|vicces|humoros|szlenges|haveri)(?![\p{L}\p{N}])/giu, 'Hivatalos és laza hangnem egyszerre', 'A kettő együtt ritkán sül el jól. Nevezd meg az egyiket, és adj rá egy példamondatot.') ? 1 : 0;
    clash += pair(/ne kérdezz(?: vissza)?|kérdés nélkül/giu, /kérdezz vissza|tedd fel a (?:tisztázó )?kérdés\w*|kérdezz rá/giu, 'Visszakérdezést kérsz és tiltasz is', 'Döntsd el: kérdezzen előbb, vagy dolgozzon abból, ami van.') ? 1 : 0;
    clash += pair(/táblázat(?:ban|os|ot)?(?![\p{L}\p{N}])(?![^.\n]{0,12}nélkül)/giu, /ne (?:használj|legyen|készíts)[^.\n]{0,15}táblázat\w*|táblázat\w* nélkül/giu, 'Táblázatot kérsz és tiltasz is', 'A két mondat üti egymást; az egyiket töröld.') ? 1 : 0;
    const nums = limits.filter((h) => /szó|szav/i.test(h[2])).map((h) => [h, (h[2].match(/\d+/gu) || []).map(Number).pop()]);
    if (new Set(nums.map((n) => n[1])).size > 1) { clash++; out.push({ lvl: 'err', title: 'Két különböző terjedelmi korlát szerepel', text: 'Több szószám van megadva: ' + [...new Set(nums.map((n) => n[1]))].join(' és ') + '. Ha külön részekre vonatkoznak, írd mellé, melyik mire.', hits: nums.map((n) => [n[0][0], n[0][1], 'clash']) }); }
    if (!clash) out.push({ lvl: 'ok', title: 'Nem találtunk ellentmondó kérést' });
    // 8. sensitive data
    const sens = [...all(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/gu, t), ...all(/(?:\+36|(?<![\p{L}\p{N}])06)[\s\-\/]?\(?\d{1,2}\)?[\s\-\/]?\d{3}[\s\-]?\d{3,4}(?![\p{L}\p{N}])/gu, t), ...all(/(?<![\p{L}\p{N}])\d{8}[- ]\d{8}(?:[- ]\d{8})?(?![\p{L}\p{N}])/gu, t), ...all(/(?<![\p{L}\p{N}])HU\d{2}(?:\s?\d{4}){6}(?![\p{L}\p{N}])/giu, t), ...all(/(?<![\p{L}\p{N}])(?:\d{4}[ -]?){3}\d{4}(?![\p{L}\p{N}])/gu, t), ...all(/(?<![\p{L}\p{N}])\d{3}[ -]\d{3}[ -]\d{3}(?![\p{L}\p{N}])/gu, t), ...all(/(?:jelszó|jelszav\w*|password|pin-?kód)\s*[:=]\s*\S+/giu, t)];
    if (sens.length) out.push({ lvl: 'warn', title: `${sens.length} személyes vagy érzékeny adatnak látszó rész`, text: 'E-mail-cím, telefonszám, számlaszám vagy jelszó lehet a szövegben. Mielőtt AI-ba illeszted, cseréld szerepre vagy kitalált adatra, ha a feladathoz nem kell a valódi.', hits: sens.map((h) => [h[0], h[1], 'sens']) });
    else out.push({ lvl: 'ok', title: 'Nem látszik benne személyes adat' });
    // 9. vague words
    const vague = all(/(?<![\p{L}\p{N}])(valami(?:lyen)?|valahogy|stb\.?|satöbbi|jó|szép|érdekes|ütős|profi|normális|megfelelő|pár|néhány dolog)(?![\p{L}\p{N}])/giu, t);
    if (vague.length >= 2) out.push({ lvl: 'tip', title: 'Homályos szavak', text: 'A „jó”, „érdekes”, „valami”, „stb.” szavakon a modell bármit érthet. Írd le, mitől lenne jó: kinek, mire, milyen hangon.', hits: vague.map((h) => [h[0], h[1], 'vague']) });
    // 10. uncertainty handling (only worth mentioning for longer prompts)
    if (words >= 40 && !has(/(kérdezz|ha nem tudod|ha bizonytalan|ne találj ki|jelöld|jelezd|forrás)/iu, t)) out.push({ lvl: 'tip', title: 'Nem mondod meg, mit tegyen, ha bizonytalan', text: 'Egy mondat sokat ér: „Ha valamit nem tudsz, ne találd ki, hanem jelezd.” vagy „Kérdezz vissza, ha valami nem világos.”' });
    return out;
  }
  const NAMES = { err: 'Javítandó', warn: 'Nézd meg', tip: 'Tipp', ok: 'Rendben' };
  function run() {
    const t = input.value;
    clearBtn.hidden = !t;
    if (!t.trim()) { list.innerHTML = ''; marked.hidden = true; sum.textContent = 'Illessz be egy promptot, és itt jelenik meg az eredmény.'; sum.className = 'check-sum'; return; }
    const res = check(t), n = (l) => res.filter((r) => r.lvl === l).length;
    const parts = []; if (n('err')) parts.push(n('err') + ' javítandó'); if (n('warn')) parts.push(n('warn') + ' átnézendő'); if (n('tip')) parts.push(n('tip') + ' tipp');
    sum.textContent = parts.length ? parts.join(', ') + '. ' + n('ok') + ' szempont rendben.' : 'Minden vizsgált szempont rendben. Mehet az AI-nak.';
    sum.className = 'check-sum check-sum--' + (n('err') ? 'err' : n('warn') ? 'warn' : 'ok');
    const order = { err: 0, warn: 1, tip: 2, ok: 3 };
    list.innerHTML = res.slice().sort((a, b) => order[a.lvl] - order[b.lvl]).map((r) => `<li class="check check--${r.lvl}"><span class="check-tag">${NAMES[r.lvl]}</span><strong>${esc(r.title)}</strong>${r.text ? `<p>${esc(r.text)}</p>` : ''}</li>`).join('');
    // the prompt again, with every finding marked in place
    const hits = res.flatMap((r) => r.hits || []).sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    let html = '', pos = 0;
    for (const [s, e, kind] of hits) { if (s < pos) continue; html += esc(t.slice(pos, s)) + `<mark class="hit hit--${kind}">${esc(t.slice(s, e))}</mark>`; pos = e; }
    marked.innerHTML = html + esc(t.slice(pos)); marked.hidden = !hits.length;
  }
  let timer; input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 180); });
  $('[data-check-sample]').addEventListener('click', () => { input.value = SAMPLE; run(); });
  clearBtn.addEventListener('click', () => { input.value = ''; run(); input.focus(); });
  // A prompt handed over from a prompt page or the builder (same tab only).
  const take = () => { try { const v = sessionStorage.getItem('aik_check'); if (v) { sessionStorage.removeItem('aik_check'); input.value = v; run(); } } catch (e) { /* ignore */ } };
  take(); window.addEventListener('hashchange', take); window.addEventListener('pageshow', take);
})();
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-check-from]'); if (!a) return;
  const el = document.getElementById(a.dataset.checkFrom); if (el) { try { sessionStorage.setItem('aik_check', el.textContent.trim()); } catch (err) { /* ignore */ } }
});

// Home: the "prompt of the day" changes every day, the same for every visitor on a given date.
(() => {
  const card = document.querySelector('[data-today]'); if (!card) return;
  let idx = []; try { idx = JSON.parse(document.getElementById('prompt-index').textContent); } catch (e) { return; }
  if (!idx.length) return;
  const d = new Date(), day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const p = idx[(day * 37) % idx.length]; if (!p) return;
  card.setAttribute('href', p.u);
  card.querySelector('[data-today-title]').textContent = p.t;
  card.querySelector('[data-today-cat]').textContent = p.c;
})();

// Home hero field: live search over the prompt index, with example tasks typed into the placeholder.
(() => {
  const form = document.querySelector('[data-ask]'); if (!form) return;
  const input = form.q, drop = form.querySelector('[data-ask-drop]');
  let idx = []; try { idx = JSON.parse(document.getElementById('prompt-index').textContent); } catch (e) { /* no index */ }
  const fold = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const qWords = (t) => fold(String(t || '')).replace(/[^\p{L}\p{N}\s]+/gu, ' ').split(/\s+/).filter(Boolean);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const show = () => {
    const words = qWords(input.value);
    if (!words.length) { drop.hidden = true; return; }
    const hits = idx.filter((p) => words.every((w) => p.x.includes(w))).slice(0, 6);
    drop.innerHTML = hits.length
      ? hits.map((p) => `<a href="${esc(p.u)}"><strong>${esc(p.t)}</strong><em>${esc(p.c)}</em></a>`).join('') + '<button type="submit">Összes találat a könyvtárban</button>'
      : '<p>Erre nincs kész prompt. Próbálj rövidebb szót, vagy rakd össze a <a href="/prompt-epito/">prompt építővel</a>.</p>';
    drop.hidden = false;
  };
  input.addEventListener('input', show); input.addEventListener('focus', show);
  input.addEventListener('blur', () => setTimeout(() => { drop.hidden = true; }, 200));
  // Submitting goes through the top bar search, so both the live site and the preview handle it the same way.
  form.addEventListener('submit', (e) => {
    const top = document.querySelector('[data-side-search]');
    if (!top || top === form) return;
    e.preventDefault(); top.q.value = input.value;
    if (top.requestSubmit) top.requestSubmit(); else top.submit();
  });
  // Example tasks type themselves into the empty field until the visitor starts using it.
  let hints = []; try { hints = JSON.parse(input.dataset.askHints || '[]'); } catch (e) { /* keep the static placeholder */ }
  if (hints.length < 2 || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const idle = () => !input.value && document.activeElement !== input && !document.hidden;
  (async () => {
    let i = 0; await wait(1800);
    for (;;) {
      if (!idle()) { await wait(700); continue; }
      const text = hints[i % hints.length]; i++;
      for (let n = 1; n <= text.length; n++) { input.placeholder = 'pl. ' + text.slice(0, n); await wait(55); }
      await wait(1700);
      for (let n = text.length; n >= 0; n--) { input.placeholder = 'pl. ' + text.slice(0, n); await wait(22); }
      await wait(250);
    }
  })();
})();

// Home hero: the highlighted task sets take turns. All sets share one grid cell, so the box keeps the height
// of the tallest set and the swap is a plain cross-fade: nothing reflows.
(() => {
  const box = document.querySelector('[data-ask-sets]'); if (!box) return;
  const sets = [...box.querySelectorAll('.pitch-asks')], dots = [...document.querySelectorAll('[data-ask-dots] i')];
  if (sets.length < 2) return;
  // phones: no swapping; all sets are shown as rows that drift sideways (styled in CSS).
  // The mode follows the window width, so resizing never leaves several sets stacked on each other.
  const narrow = window.matchMedia ? window.matchMedia('(max-width: 700px)') : { matches: false };
  const calmAsk = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = 0, paused = false;
  const paint = () => {
    const rows = narrow.matches;
    box.classList.toggle('is-rows', rows);
    sets.forEach((u, i) => {
      const on = rows || i === cur;
      u.classList.toggle('is-off', !on);
      if (on) u.removeAttribute('aria-hidden'); else u.setAttribute('aria-hidden', 'true');
      u.querySelectorAll('a').forEach((a) => { if (on) a.removeAttribute('tabindex'); else a.setAttribute('tabindex', '-1'); });
    });
    dots.forEach((d, i) => d.classList.toggle('is-on', i === cur));
  };
  paint();
  if (narrow.addEventListener) narrow.addEventListener('change', paint);
  if (calmAsk) return;
  const area = box.parentElement;
  area.addEventListener('mouseenter', () => { paused = true; }); area.addEventListener('mouseleave', () => { paused = false; });
  area.addEventListener('focusin', () => { paused = true; }); area.addEventListener('focusout', () => { paused = false; });
  setInterval(() => {
    if (paused || document.hidden || narrow.matches) return;
    cur = (cur + 1) % sets.length;
    paint();
  }, 5200);
})();

// Image gallery: filter by the tool that made the picture.
(() => {
  const bar = document.querySelector('[data-gal-filter]'), gal = document.querySelector('[data-gal]'); if (!bar || !gal) return;
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-gal-tool]'); if (!b) return;
    bar.querySelectorAll('[data-gal-tool]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    gal.querySelectorAll('.gal-item').forEach((f) => { f.hidden = !!b.dataset.galTool && f.dataset.tool !== b.dataset.galTool; });
  });
})();

// Image gallery: enlarged view with previous/next, and a button that leads to the prompt behind the picture.
(() => {
  const box = document.querySelector('[data-lightbox]'), gal = document.querySelector('[data-gal]');
  if (!box || !gal || typeof box.showModal !== 'function') return; // without <dialog> the links simply open the image
  const img = box.querySelector('[data-lb-img]'), title = box.querySelector('[data-lb-title]'), meta = box.querySelector('[data-lb-meta]'), link = box.querySelector('[data-lb-link]');
  let cur = 0;
  const items = () => [...gal.querySelectorAll('.gal-item:not([hidden]) [data-gal-open]')];
  const show = (i) => {
    const list = items(); if (!list.length) return;
    cur = (i + list.length) % list.length; const a = list[cur];
    img.src = a.getAttribute('href'); img.alt = a.querySelector('img').alt;
    title.textContent = a.dataset.title; meta.textContent = a.dataset.cat + ', ' + a.dataset.tool;
    link.setAttribute('href', a.dataset.prompt);
    link.dataset.fill = a.dataset.fill || ''; link.dataset.fillNote = a.dataset.fillNote || '';
    const cta = box.querySelector('[data-lb-cta]'); if (cta) cta.textContent = a.dataset.cta || 'Kérem ezt a promptot';
  };
  gal.addEventListener('click', (e) => {
    let a = e.target.closest('[data-gal-open]');
    const proxy = e.target.closest('[data-gal-open-proxy]');
    if (proxy) a = proxy.closest('.gal-item').querySelector('[data-gal-open]');
    if (!a) return;
    e.preventDefault(); show(items().indexOf(a)); if (!box.open) box.showModal();
  });
  box.querySelector('[data-lb-close]').addEventListener('click', () => box.close());
  box.querySelector('[data-lb-prev]').addEventListener('click', () => show(cur - 1));
  box.querySelector('[data-lb-next]').addEventListener('click', () => show(cur + 1));
  link.addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  box.addEventListener('close', () => { img.removeAttribute('src'); });
})();

// Seasonal touch: a small Christmas tree with twinkling lights beside the "Ünnepek" menu item, from mid-November to Epiphany.
(() => {
  const a = document.querySelector('[data-nav="unnepek"]'); if (!a) return;
  const d = new Date(), m = d.getMonth() + 1, day = d.getDate();
  if (!((m === 11 && day >= 15) || m === 12 || (m === 1 && day <= 6))) return;
  a.classList.add('is-xmas');
  a.insertAdjacentHTML('beforeend', '<svg class="xmas-tree" viewBox="0 0 24 28" width="20" height="23" aria-hidden="true"><path d="M12 5 6.500 12h3L5 18h3.500L4 24h16l-4.500-6H19l-4.500-6h3z" fill="#2FA86A"/><rect x="10.500" y="24" width="3" height="3" fill="#8A5A3B"/><path class="xmas-star" d="M12 0l1.200 2.600 2.800.300-2.100 1.900.600 2.800L12 6.200 9.500 7.600l.600-2.800L8 2.900l2.800-.300z" fill="#81C6FD"/><circle class="xmas-light" cx="10" cy="11" r="1.200" fill="#FF6B6B"/><circle class="xmas-light" cx="14" cy="15.500" r="1.200" fill="#81C6FD"/><circle class="xmas-light" cx="9" cy="20.500" r="1.200" fill="#7FD4FF"/><circle class="xmas-light" cx="15" cy="21.500" r="1.200" fill="#FF6B6B"/></svg>');
})();

// Phones: logo left, menu button right, search on its own row under the bar. The search form is moved out of the
// sticky bar into the row below it, so only the first row stays on screen while scrolling.
(() => {
  const bar = document.querySelector('.topbar'), row = document.querySelector('[data-search-row]'); if (!bar || !row) return;
  const form = bar.querySelector('.top-search'), input = form && form.querySelector('input'), actions = bar.querySelector('.top-actions');
  if (!input) return;
  const phone = window.matchMedia ? window.matchMedia('(max-width: 640px)') : { matches: false };
  const longHint = input.placeholder;
  const place = () => {
    if (phone.matches) { row.append(form); input.placeholder = 'Keresés: e-mail, képlet, vizsga…'; }
    else { bar.insertBefore(form, actions); input.placeholder = longHint; }
  };
  place(); if (phone.addEventListener) phone.addEventListener('change', place);
})();

// Gallery -> prompt page: remember which prompt was asked for, so its fields arrive filled in.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-fill]'); if (!a || !a.dataset.fill) return;
  const w = { id: a.dataset.fill, note: a.dataset.fillNote || '' };
  try { sessionStorage.setItem('aik_fill', JSON.stringify(w)); } catch (err) { /* private mode */ }
  document.dispatchEvent(new CustomEvent('aik:fill', { detail: w }));
});

// Search field: the placeholder types out example searches, one after another, until the visitor starts typing.
(() => {
  const input = document.querySelector('.top-search input'); if (!input) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const WORDS = ['e-mail a főnöknek', 'karácsonyi menü', 'Excel-képlet', 'önéletrajz', 'születésnapi köszöntő', 'heti étrend', 'logó ötlet', 'vizsgafelkészülés', 'panaszlevél', 'profilkép'];
  const PRE = 'Keresés: ';
  let w = 0, n = 0, dir = 1, timer;
  const busy = () => document.activeElement === input || input.value !== '' || document.hidden;
  const tick = () => {
    let wait = 70;
    if (!busy()) {
      const word = WORDS[w];
      n += dir;
      input.placeholder = PRE + word.slice(0, n) + (dir > 0 && n < word.length ? '▏' : '');
      if (dir > 0 && n >= word.length) { dir = -1; wait = 1700; }
      else if (dir < 0 && n <= 0) { dir = 1; w = (w + 1) % WORDS.length; wait = 350; }
      else if (dir < 0) wait = 28;
    } else wait = 400;
    timer = setTimeout(tick, wait);
  };
  input.addEventListener('focus', () => { input.placeholder = PRE + 'írd be, mire kell prompt'; });
  timer = setTimeout(tick, 1200);
})();

