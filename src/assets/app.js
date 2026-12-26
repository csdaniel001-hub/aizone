document.documentElement.setAttribute('data-theme', 'light');
/* AIZone front end. No dependencies. Egyetlen hálózati kérés: a saját promptlista (/assets/prompt-index.json), amit a böngésző gyorsítótáraz. */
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
  // A promptlista külön fájlban van, hogy ne kelljen minden oldalba beágyazni (kisebb oldalak, és egy új prompt nem változtat meg minden oldalt).
  // Ha egy oldalon mégis van beágyazott lista (például az offline előnézetben), azt használja.
  let INDEX = [];
  const INDEX_READY = (() => {
    const el = $('#prompt-index');
    if (el) { try { INDEX = JSON.parse(el.textContent); } catch (e) { /* hibás beágyazott lista */ } return Promise.resolve(INDEX); }
    return fetch('/assets/prompt-index.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : []))
      .then((a) => { INDEX = Array.isArray(a) ? a : []; return INDEX; })
      .catch(() => INDEX);
  })();
  window.aizIndex = INDEX_READY;
  // A promptok száma és a friss hírek is külön, kis fájlból jönnek, így egy új hír vagy prompt nem változtat meg minden oldalt.
  const FRESH_READY = fetch('/assets/friss.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  FRESH_READY.then((d) => {
    if (!d) return;
    $$('[data-prompt-count]').forEach((b) => { b.textContent = d.count; b.hidden = false; });
    const t = $('[data-news-ticks]'), r = $('[data-news-rail]');
    if (t && !t.children.length) t.innerHTML = d.ticks;
    if (r && !$('time', r)) r.innerHTML = d.rail;
  });
  const openIn = (a, getText) => a.addEventListener('click', () => {
    const pattern = a.dataset.open, text = getText();
    if (pattern.includes('{q}') && encodeURIComponent(text).length < 6000) { a.href = pattern.replace('{q}', encodeURIComponent(text)); return; }
    a.href = pattern.replace('?q={q}', ''); copy(text, 'Prompt másolva, illeszd be az új lapon');
  });

  /* ---------- hero: several featured prompts take turns; the blanks of the visible one fill themselves in ---------- */
  // „Most felkapott” slider: automatikus lapozás 7 mp-enként, egér fölötte vagy fókusz esetén megáll, csökkentett mozgásnál nem indul.
  $$('[data-hot]').forEach((box) => {
    const slides = $$('[data-hot-slide]', box), gos = $$('[data-hot-go]', box), MS = 7000;
    if (slides.length < 2) return;
    let cur = 0, timer = null, paused = false;
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.style.setProperty('--hot-ms', MS + 'ms');
    const show = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => { const on = k === cur; s.classList.toggle('is-on', on); s.inert = !on; if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true'); });
      const n = $('[data-hot-n]', box); if (n) n.textContent = String(cur + 1).padStart(2, '0');
      gos.forEach((b) => { const on = +b.dataset.hotGo === cur; b.classList.toggle('is-on', on); if (b.getAttribute('role') === 'tab') b.setAttribute('aria-selected', on ? 'true' : 'false'); });
      const th = $('.hot-thumbs .is-on', box); if (th && th.parentElement.scrollWidth > th.parentElement.clientWidth) th.parentElement.scrollTo({ left: th.offsetLeft - 8, behavior: reduce ? 'auto' : 'smooth' });
      restart();
    };
    const restart = () => {
      clearTimeout(timer); box.removeAttribute('data-playing');
      if (reduce || paused) return;
      void box.offsetWidth; box.setAttribute('data-playing', '');
      timer = setTimeout(() => show(cur + 1), MS);
    };
    gos.forEach((b) => b.addEventListener('click', () => show(+b.dataset.hotGo)));
    $('[data-hot-prev]', box).addEventListener('click', () => show(cur - 1));
    $('[data-hot-next]', box).addEventListener('click', () => show(cur + 1));
    const pause = (v) => { paused = v; restart(); };
    box.addEventListener('mouseenter', () => pause(true)); box.addEventListener('mouseleave', () => pause(false));
    box.addEventListener('focusin', () => pause(true)); box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) pause(false); });
    document.addEventListener('visibilitychange', () => pause(document.hidden));
    let x0 = null;
    box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    restart();
  });

  $$('[data-feature]').forEach((featureBox) => {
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
  });

  /* ---------- news ticker under the top bar ---------- */
  FRESH_READY.then(() => {
    const ticks = $$('[data-tick]');
    if (ticks.length < 2 || calm) return;
    let cur = 0;
    setInterval(() => { ticks[cur].hidden = true; cur = (cur + 1) % ticks.length; ticks[cur].hidden = false; }, 5200);
  });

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
  INDEX_READY.then(paintRecent);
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
  // "Azonnali másolás": a prompt usable without filling anything in. Text prompts get a short preface asking the
  // model to collect the bracketed details in the chat; image prompts (a generator cannot ask) are filled with the
  // example values. Fields the visitor did fill are kept.
  const ASK = 'Mielőtt nekilátsz: az alábbi kérésben a szögletes zárójeles, NAGYBETŰS részek hiányzó adatok. Kérdezd meg tőlem őket röviden, egyszerre legfeljebb hármat. Ha valamire azt felelem, hogy „nem tudom” vagy „mindegy”, dolgozz észszerű feltevéssel, és jelezd, mit feltételeztél. Csak a válaszaim után készítsd el, amit kérek.\n\n---\n\n';
  const instantText = (d, vals) => {
    const v = vals || {}, ex = d.example || {}, img = !!d.imgRef;
    let left = 0;
    const body = d.text.replace(/\s+$/, '').replace(PH, (m, k) => { if (v[k] && v[k].trim()) return v[k].trim(); if (img && ex[k]) return ex[k]; left++; return m; });
    return (left && !img ? ASK : '') + body;
  };
  const track = (method) => { try { if (window.gtag) window.gtag('event', 'copy_prompt', { method }); } catch (e) { /* no analytics */ } };
  // Copy straight from a prompt card: the prompt's data is read from its own page.
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-instant]'); if (!b) return;
    const load = fetch(b.dataset.instant).then((r) => r.text()).then((html) => { const doc = new DOMParser().parseFromString(html, 'text/html'); return instantText(JSON.parse(doc.querySelector('[data-prompt-tool] script[type="application/json"]').textContent)); });
    const done = () => { toast('Prompt másolva, illeszd be az AI-ba'); track('card'); }, fail = () => toast('Nem sikerült másolni, nyisd meg a promptot');
    // Safari only allows a clipboard write that starts inside the click, so the text is handed over as a promise.
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      navigator.clipboard.write([new ClipboardItem({ 'text/plain': load.then((t) => new Blob([t], { type: 'text/plain' })) })]).then(done, () => load.then((t) => copy(t, 'Prompt másolva, illeszd be az AI-ba')).then(() => track('card'), fail));
    } else load.then((t) => copy(t, 'Prompt másolva, illeszd be az AI-ba')).then(() => track('card'), fail);
  });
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
    // Only the core fields are asked up front; the rest sit in a closed "optional" block and may stay empty.
    const core = new Set(Array.isArray(data.core) && data.core.length ? data.core.filter((k) => keys.includes(k)) : keys);
    if (!core.size) keys.forEach((k) => core.add(k));
    const optKeys = keys.filter((k) => !core.has(k));
    const fieldHtml = (k) => `<label class="field"><span>${esc(labelFor(k))}</span><textarea rows="1" data-key="${keys.indexOf(k)}" placeholder="${esc(hintFor(k))}"></textarea></label>`;
    fieldsEl.innerHTML = keys.filter((k) => core.has(k)).map(fieldHtml).join('')
      + (optKeys.length ? `<details class="more-fields" data-more><summary>Pontosítanád? <b>${optKeys.length} további mező</b> <em>nem kötelező</em></summary><p class="more-help">Ha üresen hagyod őket, az AI általánosabban fogalmaz, és jelzi, mit kell még pótolnod.</p>${optKeys.map(fieldHtml).join('')}</details>` : '');
    const moreBox = $('[data-more]', fieldsEl);
    const inputs = $$('textarea', fieldsEl);
    const has = (k) => !!(values[k] && values[k].trim());
    // Builds the prompt text. An optional field left empty: its "Label: [FIELD]" line is dropped; inside a sentence
    // the token becomes "(nincs megadva)". If anything was left open, one closing line asks the model to state its assumptions.
    const shape = (fill, mark) => {
      let open = false;
      const lines = data.text.replace(/\s+$/, '').split('\n').map((line) => {
        const toks = [...line.matchAll(PH)].map((m) => m[1]);
        const emptyOpt = toks.filter((k) => !core.has(k) && !has(k));
        if (!emptyOpt.length) return line.replace(PH, (m, k) => (has(k) ? fill(k) : mark(k, m)));
        open = true;
        const rest = line.replace(PH, '').trim();
        if (toks.length === emptyOpt.length && /:$/.test(rest) && !/[.!?]\s/.test(rest)) return null;
        return line.replace(PH, (m, k) => (has(k) ? fill(k) : (core.has(k) ? mark(k, m) : (lang === 'en' ? '(not specified)' : '(nincs megadva)'))));
      }).filter((l) => l !== null);
      const note = open ? '\n\n' + (lang === 'en' ? 'Do not invent what I left out: keep it general, mark in square brackets what I need to fill in, and list your assumptions in one line at the start of your answer.' : 'Amit nem adtam meg, azt ne találd ki: fogalmazz általánosan, szögletes zárójellel jelöld, amit nekem kell pótolnom, és a válasz elején egy sorban írd le, mit feltételeztél.') : '';
      return lines.join('\n').replace(/\n{3,}/g, '\n\n') + note;
    };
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
      // the English version is for Midjourney, which reads parameters only at the very end and ignores prose settings
      if (en) return r ? '\n--ar ' + r[0] : '';
      return '\n\n' + 'TECHNIKAI BEÁLLÍTÁSOK' + '\n' + rows.join('\n');
    };
    // Midjourney: one line, the --no list and --ar kept together at the end
    const mjLine = (t) => {
      const params = [], body = [];
      t.split('\n').forEach((l) => { const x = l.trim().replace(/^- /, ''); if (!x) return; (/^--(no|ar) /.test(x) ? params : body).push(x); });
      return body.map((x) => (/[.!?:;,]$/.test(x) ? x : x + '.')).join(' ') + (params.length ? ' ' + params.join(' ') : '');
    };
    let imgRef = -1;
    const refText = () => (imgRef < 0 ? '' : IMGREF[imgRef][lang === 'en' ? 2 : 1] + '\n\n');
    const modsText = () => (mods.size ? '\n\nTovábbi kérések:\n' + [...mods].sort().map((i) => '- ' + MODS[i][1]).join('\n') : '');
    // an image generator cannot ask back, so an image prompt's empty fields are completed from the example, in the chosen language
    const gap = (k, m) => (data.imgRef && exFor()[k] ? exFor()[k] : token(k, m));
    const filled = () => { const t = (refText() + shape((k) => values[k].trim(), (k, m) => gap(k, m))).replace(/\s+$/, '') + modsText() + techText(); return data.imgRef && lang === 'en' ? mjLine(t) : t; };
    const remember = () => { if (data.id) store.set('aik_in_' + data.id, values); };
    const render = () => {
      preview.innerHTML = (imgRef < 0 ? '' : `<span class="filled filled--ref">${esc(refText().trim())}</span>\n`) + shape((k) => '\u0001' + k + '\u0002', (k, m) => '\u0003' + k + '\u0004').split(/(\u0001[^\u0002]*\u0002|\u0003[^\u0004]*\u0004)/).map((part) => part.charCodeAt(0) === 1 ? `<span class="filled">${esc(values[part.slice(1, -1)].trim())}</span>` : part.charCodeAt(0) === 3 ? (data.imgRef && exFor()[part.slice(1, -1)] ? `<span class="filled filled--sample">${esc(exFor()[part.slice(1, -1)])}</span>` : `<mark>${esc(token(part.slice(1, -1), '[' + part.slice(1, -1) + ']'))}</mark>`) : esc(part)).join('') + esc(modsText()) + (techText() ? `\n\n<span class="filled filled--ref">${esc(techText().trim())}</span>` : '');
      const left = keys.filter((k) => core.has(k) && !has(k)).length; const anyFilled = keys.some(has);
      if (moreBox && optKeys.some(has)) moreBox.open = true;
      if (hint) hint.textContent = keys.length ? (left ? `${left} mező még üres. Így is másolhatod, és a chatben pótolhatod.` : (optKeys.length && !optKeys.every(has) ? 'Kész, másolhatod. A további mezők nem kötelezők.' : 'Minden mező kitöltve.')) + (lang === 'en' ? ' Az angol változathoz a mezőket is angolul töltsd ki.' + (data.imgRef ? ' Másoláskor egy sorba fűzzük, a --no és --ar kapcsolókkal a végén, ahogy a Midjourney kéri.' : '') : '') + (imgRef < 0 ? '' : ' Ne felejtsd el csatolni a képet a chatben, mielőtt elküldöd.') : (imgRef < 0 ? '' : 'Ne felejtsd el csatolni a képet a chatben, mielőtt elküldöd.');
      const clear = $('[data-clear]', root); if (clear) clear.hidden = !anyFilled;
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
      box.innerHTML = '<summary class="ref-title">Saját képet is feltöltesz az AI-nak? <em>nem kötelező</em></summary><p class="ref-help">Csak akkor kell, ha a prompt mellé egy saját fotót vagy képet is csatolsz a chatben. Válaszd ki, mit vegyen át belőle az AI. Ha nincs képed, hagyd ki.</p><div class="ref-opts"></div>';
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
    // One copy button for both cases: with a core field still empty, a text prompt goes out with a preface asking
    // the model to collect what is missing; an image prompt (a generator cannot ask) is completed from the example.
    const sample = !!data.imgRef && data.example && Object.keys(data.example).length;
    const smartCopy = () => {
      const open = [...core].some((k) => !has(k));
      if (!open || lang === 'en') { copy(filled(), 'Prompt másolva'); track('filled'); return; }
      if (sample) copy(instantText(data, values) + techText(), 'Prompt másolva a mintaadatokkal'); else copy(ASK + filled(), 'Prompt másolva, az AI kérdezni fog');
      track('instant');
    };
    if (copyBtn) copyBtn.addEventListener('click', smartCopy);
    const copy2 = $('[data-copy-filled]', root); if (copy2) { copy2.addEventListener('click', smartCopy); if (!keys.length) copy2.hidden = true; }
    const note = $('[data-copy-note]', root); if (note && keys.length) { note.hidden = false; note.textContent = sample ? 'Kész prompt: a szaggatottan aláhúzott részek mintaadatok, így azonnal generálható. Ha mást szeretnél, írd át őket.' : 'Kitöltés nélkül is másolhatod: az AI megkérdezi tőled, ami hiányzik.'; }
    // The fill-in panel (with the modifiers and share options) opens on request, or by itself when values are present.
    const tog = $('[data-toggle-fields]', root), panel = $('.ptool-fields', root);
    if (tog && panel && keys.length) {
      tog.hidden = false;
      const setOpen = (on, jump) => { root.classList.toggle('is-custom', on); tog.setAttribute('aria-expanded', on); if (on && jump) { panel.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); const f = $('textarea', fieldsEl); if (f) f.focus({ preventScroll: true }); } };
      tog.addEventListener('click', () => setOpen(!root.classList.contains('is-custom'), true));
      const auto = () => { if (keys.some(has)) setOpen(true, false); };
      setTimeout(auto, 250); document.addEventListener('aik:fill', () => setTimeout(auto, 50));
    } else root.classList.add('is-custom');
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
    else { const el = document.getElementById(b.dataset.copyFrom); if (el) copy(el.textContent.trim(), b.dataset.copyMsg || 'Lépés másolva'); }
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
  paintFavs(); INDEX_READY.then(paintFavs);

  /* ---------- before/after comparison slider in guides ---------- */
  document.addEventListener('input', (e) => { if (e.target.matches('[data-cmp]')) e.target.closest('.g-cmp').style.setProperty('--p', e.target.value + '%'); });

  /* ---------- library filters, topic strip, sorting, "load more" ---------- */
  const form = $('[data-filters]');
  if (form) {
    const grid = $('[data-cards]'), cards = $$('[data-cards] [data-card]'), count = $('[data-count]'), empty = $('[data-empty]');
    const page = +(grid.dataset.page || 0), moreWrap = $('[data-more-wrap]'), moreBtn = $('[data-more]'), moreTxt = $('[data-more-txt]'), moreFill = $('[data-more-fill]');
    const chips = $$('[data-pk-cat]');
    const original = cards.slice();
    let limit = page || Infinity;
    const params = new URLSearchParams(location.search);
    if (params.get('q')) form.q.value = params.get('q');
    if (params.get('tema')) form.cat.value = params.get('tema');
    if (params.get('mentett')) form.fav.checked = true;
    const sortCards = () => {
      if (!form.sort) return;
      const list = form.sort.value === 'abc'
        ? original.slice().sort((a, b) => a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent, 'hu'))
        : original;
      list.forEach((c) => grid.appendChild(c));
    };
    const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const enter = (list) => { if (!motion) return; list.forEach((c, i) => { c.classList.remove('pk-in'); c.style.setProperty('--d', Math.min(i, 11) * 45 + 'ms'); void c.offsetWidth; c.classList.add('pk-in'); }); };
    grid.addEventListener('animationend', (e) => { if (e.target.matches('[data-card]')) e.target.classList.remove('pk-in'); });
    const apply = (anim) => {
      const before = anim === 'new' ? new Set(grid.querySelectorAll('[data-card]:not([hidden])')) : null;
      const q = qWords(form.q.value), f = favs();
      let n = 0, shown = 0;
      grid.querySelectorAll('[data-card]').forEach((c) => {
        const ok = (!form.cat.value || c.dataset.cat === form.cat.value)
          && (!form.level.value || c.dataset.level === form.level.value)
          && (!form.tool.value || c.dataset.tools.split(' ').includes(form.tool.value))
          && (!form.fav.checked || f.includes(c.dataset.id))
          && q.every((w) => c.dataset.text.includes(w));
        if (ok) n++;
        const vis = ok && n <= limit; c.hidden = !vis; if (vis) shown++;
      });
      count.textContent = n + ' prompt'; empty.hidden = n > 0;
      chips.forEach((ch) => { const on = ch.dataset.pkCat === form.cat.value; ch.classList.toggle('is-on', on); ch.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      if (moreWrap) {
        moreWrap.hidden = shown >= n;
        if (moreTxt) moreTxt.textContent = shown + ' / ' + n + ' prompt látszik';
        if (moreFill) moreFill.style.width = (n ? Math.round(shown / n * 100) : 100) + '%';
        if (moreBtn) moreBtn.textContent = 'Továbbiak betöltése (még ' + Math.min(page, n - shown) + ')';
      }
      if (anim) { const vis = [...grid.querySelectorAll('[data-card]:not([hidden])')]; enter(before ? vis.filter((c) => !before.has(c)) : vis.slice(0, 12)); }
    };
    const reset = () => { limit = page || Infinity; apply('all'); };
    form.addEventListener('input', (e) => { if (e.target.name === 'sort') sortCards(); reset(); });
    chips.forEach((ch) => ch.addEventListener('click', () => { form.cat.value = ch.dataset.pkCat; reset(); if (motion) { ch.classList.remove('pk-pop'); void ch.offsetWidth; ch.classList.add('pk-pop'); } }));
    const pkWrap = $('[data-pk-wrap]'), pkRow = pkWrap && $('.pk-topics', pkWrap);
    if (pkRow) {
      const edges = () => { const max = pkRow.scrollWidth - pkRow.clientWidth - 2; pkWrap.classList.toggle('can-l', pkRow.scrollLeft > 2); pkWrap.classList.toggle('can-r', pkRow.scrollLeft < max); };
      pkRow.addEventListener('scroll', edges, { passive: true }); window.addEventListener('resize', edges); edges();
      $$('[data-pk-arrow]', pkWrap).forEach((b) => b.addEventListener('click', () => pkRow.scrollBy({ left: +b.dataset.pkArrow * pkRow.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })));
    }
    if (moreBtn) moreBtn.addEventListener('click', () => {
      const first = grid.querySelectorAll('[data-card]:not([hidden])').length;
      limit += page; apply('new');
      const next = grid.querySelectorAll('[data-card]:not([hidden])')[first];
      if (next) { const a = next.querySelector('h3 a'); if (a) a.focus({ preventScroll: true }); }
    });
    document.addEventListener('aik:favs', apply);
    // A search query or an active filter shows every match at once; paging is for browsing.
    if (form.q.value || form.cat.value || form.fav.checked) apply(); else apply();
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
      if (window.gtag) window.gtag('consent', 'update', { analytics_storage: v });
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
  (window.aizIndex || Promise.resolve([])).then((idx) => {
    if (!idx.length) return;
    const d = new Date(), day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    const p = idx[(day * 37) % idx.length]; if (!p) return;
    card.setAttribute('href', p.u);
    card.querySelector('[data-today-title]').textContent = p.t;
    card.querySelector('[data-today-cat]').textContent = p.c;
  });
})();

// Home hero field: live search over the prompt index, with example tasks typed into the placeholder.
(() => {
  const form = document.querySelector('[data-ask]'); if (!form) return;
  const input = form.q, drop = form.querySelector('[data-ask-drop]');
  let idx = []; (window.aizIndex || Promise.resolve([])).then((a) => { idx = a; if (document.activeElement === input && input.value) show(); });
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
    const cp = box.querySelector('[data-lb-copy]'), gp = box.querySelector('[data-lb-gen]'), gen = a.dataset.gen || '';
    if (cp) { cp.hidden = !gen; cp.dataset.copyGen = gen; cp.textContent = 'Prompt másolása'; link.hidden = !!gen; }
    if (gp) { gp.hidden = !gen; gp.textContent = gen; }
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


// Background generator: geometric backgrounds drawn in the browser (no AI, nothing is uploaded).
(() => {
  const root = document.querySelector('[data-bgtool]'); if (!root) return;
  const q = (s) => root.querySelector(s);
  const cv = q('[data-bg-canvas]'), ctx = cv.getContext('2d');
  const TYPES = [['lowpoly', 'Low poly'], ['waves', 'Hullámok'], ['aurora', 'Színfelhő'], ['mesh', 'Hálózat'], ['contour', 'Szintvonalak'], ['lines', 'Vonalhullám'], ['hex', 'Hatszögek'], ['cubes', 'Kockák'], ['mosaic', 'Mozaik'], ['dots', 'Raszter'], ['bokeh', 'Bokeh'], ['rays', 'Sugarak'], ['zigzag', 'Cikcakk'], ['shapes', 'Formák'], ['stripes', 'Sávok']];
  const PALS = [['#121214', '#3A1C0A', '#EC5800', '#FFB27A'], ['#0B132B', '#1C2541', '#3A86FF', '#9BD1FF'], ['#0F2A1D', '#1F5F3F', '#52B788', '#D8F3DC'], ['#2D1B4E', '#B5179E', '#F72585', '#FFBE0B'],
    ['#F2F5F9', '#C9D6E8', '#8FA8C9', '#4F6D94'], ['#0E0E11', '#2A2B31', '#6B6E78', '#D9DADF'], ['#073B3A', '#0B6E4F', '#21D19F', '#E8FFF7'], ['#FFF4E0', '#F2CC8F', '#E07A5F', '#3D405B']];
  const DIMS = [['1920x1080', 'Full HD, fekvő (1920 × 1080)'], ['2560x1440', '2K monitor (2560 × 1440)'], ['3840x2160', '4K (3840 × 2160)'], ['1080x1920', 'Telefon, álló (1080 × 1920)'], ['1080x1080', 'Négyzet, poszt (1080 × 1080)'],
    ['1080x1350', 'Instagram, álló (1080 × 1350)'], ['1280x720', 'YouTube indexkép (1280 × 720)'], ['1584x396', 'LinkedIn borító (1584 × 396)'], ['2480x3508', 'A4 nyomtatás, 300 DPI (2480 × 3508)'], ['custom', 'Egyéni méret']];
  const st = { type: 'lowpoly', pal: PALS[0], seed: (Math.random() * 1e9) | 0 };
  const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const css = (c, a) => (a == null ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  // colour at position t (0..1) along the palette, with an optional lightness shift
  const ramp = (cols, t, shift) => { t = Math.max(0, Math.min(0.9999, t)) * (cols.length - 1); const i = Math.floor(t); let c = mix(cols[i], cols[i + 1], t - i); if (shift) c = shift > 0 ? mix(c, [255, 255, 255], shift) : mix(c, [0, 0, 0], -shift); return c; };

  const draw = () => {
    const W = cv.width, H = cv.height, r = rng(st.seed), cols = st.pal.map(rgb);
    const size = +q('[data-bg-size]').value / 100, vary = +q('[data-bg-var]').value / 100, m = Math.min(W, H);
    if (seamOn()) { drawSeam(W, H, r, cols, size, vary); grain(W, H, true); q('[data-bg-info]').textContent = W + ' × ' + H + ' képpontos csempe'; showPrev(); return; }
    const ang = r() * Math.PI * 2, dx = Math.cos(ang), dy = Math.sin(ang);
    const along = (x, y) => ((x / W - 0.5) * dx + (y / H - 0.5) * dy) / (Math.abs(dx) + Math.abs(dy)) + 0.5; // 0..1 across the image in a random direction
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = css(cols[0]); ctx.fillRect(0, 0, W, H);

    if (st.type === 'lowpoly') {
      const cell = m * (0.05 + size * 0.2), nx = Math.ceil(W / cell) + 2, ny = Math.ceil(H / cell) + 2, pts = [];
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) pts.push([(i - 1) * cell + (r() - 0.5) * cell * (0.25 + vary * 0.7), (j - 1) * cell + (r() - 0.5) * cell * (0.25 + vary * 0.7)]);
      const tri = (a, b, c) => { const cx = (a[0] + b[0] + c[0]) / 3, cy = (a[1] + b[1] + c[1]) / 3; const col = css(ramp(cols, along(cx, cy) + (r() - 0.5) * 0.12, (r() - 0.5) * (0.08 + vary * 0.22))); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.closePath(); ctx.fill(); ctx.stroke(); };
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const p = pts[j * (nx + 1) + i], p2 = pts[j * (nx + 1) + i + 1], p3 = pts[(j + 1) * (nx + 1) + i], p4 = pts[(j + 1) * (nx + 1) + i + 1]; if (r() < 0.5) { tri(p, p2, p3); tri(p2, p4, p3); } else { tri(p, p2, p4); tri(p, p4, p3); } }
    } else if (st.type === 'waves') {
      const layers = Math.round(4 + (1 - size) * 9);
      for (let l = 0; l < layers; l++) {
        const t = l / (layers - 1), base = H * (0.12 + t * 0.9), amp = H * (0.03 + vary * 0.09) * (0.6 + r()), f1 = (1 + r() * 2) * Math.PI * 2 / W, f2 = (2 + r() * 4) * Math.PI * 2 / W, o1 = r() * 9, o2 = r() * 9;
        ctx.fillStyle = css(ramp(cols, t * 0.999 + 0.0005)); ctx.beginPath(); ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += Math.max(2, W / 400)) ctx.lineTo(x, base + Math.sin(x * f1 + o1) * amp + Math.sin(x * f2 + o2) * amp * 0.35);
        ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      }
    } else if (st.type === 'aurora') {
      const g0 = ctx.createLinearGradient(W / 2 - dx * W / 2, H / 2 - dy * H / 2, W / 2 + dx * W / 2, H / 2 + dy * H / 2); cols.forEach((c, i) => g0.addColorStop(i / (cols.length - 1), css(c))); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
      const n = Math.round(6 + vary * 12);
      for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, rad = Math.max(W, H) * (0.25 + size * 0.55) * (0.6 + r() * 0.7), c = cols[Math.floor(r() * cols.length)], g = ctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, css(c, 0.75)); g.addColorStop(0.5, css(c, 0.3)); g.addColorStop(1, css(c, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    } else if (st.type === 'hex') {
      const R = m * (0.025 + size * 0.11), hw = Math.sqrt(3) * R, vh = 1.5 * R;
      for (let j = -1; j * vh < H + R; j++) for (let i = -1; i * hw < W + hw; i++) {
        const cx = i * hw + (j & 1 ? hw / 2 : 0), cy = j * vh; ctx.fillStyle = css(ramp(cols, along(cx, cy) + (r() - 0.5) * 0.1, (r() - 0.5) * (0.06 + vary * 0.3))); ctx.beginPath();
        for (let k = 0; k < 6; k++) { const a = Math.PI / 180 * (60 * k - 30); ctx.lineTo(cx + (R + 0.6) * Math.cos(a), cy + (R + 0.6) * Math.sin(a)); } ctx.closePath(); ctx.fill();
      }
    } else if (st.type === 'cubes') {
      const R = m * (0.03 + size * 0.11), hw = Math.sqrt(3) * R, vh = 1.5 * R;
      const face = (pts, c) => { ctx.fillStyle = css(c); ctx.strokeStyle = css(c); ctx.lineWidth = 1; ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); ctx.stroke(); };
      for (let j = -1; j * vh < H + 2 * R; j++) for (let i = -1; i * hw < W + hw; i++) {
        const cx = i * hw + (j & 1 ? hw / 2 : 0), cy = j * vh, c = ramp(cols, along(cx, cy) + (r() - 0.5) * (0.05 + vary * 0.3)), P = (k) => { const a = Math.PI / 180 * (60 * k - 30); return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; }, O = [cx, cy];
        face([P(4), P(5), O, P(3)], mix(c, [255, 255, 255], 0.16)); face([P(5), P(0), P(1), O], mix(c, [0, 0, 0], 0.12)); face([O, P(1), P(2), P(3)], mix(c, [0, 0, 0], 0.3));
      }
    } else if (st.type === 'dots') {
      // halftone: staggered dots that grow along one direction, in a single accent colour
      const gap = m * (0.012 + size * 0.05), row = gap * 0.866, acc = cols[cols.length - 2] || cols[1], fx = (0.6 + r() * 1.2) * Math.PI * 2 / W, o1 = r() * 9;
      ctx.fillStyle = css(acc);
      for (let j = 0, y = 0; y < H + gap; j++, y = j * row) for (let x = (j & 1 ? gap / 2 : 0); x < W + gap; x += gap) {
        const t = Math.max(0, Math.min(1, along(x, y) + Math.sin(x * fx + y * fx * 0.6 + o1) * 0.18 * vary)), rad = gap * 0.56 * t * t;
        if (rad > 0.4) { ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill(); }
      }
    } else if (st.type === 'stripes') {
      const diag = Math.hypot(W, H); ctx.translate(W / 2, H / 2); ctx.rotate(ang); let x = -diag / 2, k = 0;
      while (x < diag / 2) { const w = m * (0.012 + size * 0.09) * (1 - vary * 0.75 + r() * vary * 1.5); ctx.fillStyle = css(ramp(cols, (x + diag / 2) / diag + (r() - 0.5) * vary * 0.25, k % 2 ? 0.05 : -0.05)); ctx.fillRect(x, -diag / 2, w + 1, diag); x += w; k++; }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    } else if (st.type === 'mesh') {
      // network: scattered points, joined when they are close
      const g0 = ctx.createLinearGradient(0, 0, W * Math.abs(dx), H * Math.abs(dy) + 1); g0.addColorStop(0, css(cols[0])); g0.addColorStop(1, css(mix(cols[0], cols[1], 0.8))); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
      const reach = m * (0.08 + size * 0.2), n = Math.min(1100, Math.round((W * H) / (reach * reach) * (2.2 + vary * 3))), P = [];
      for (let i = 0; i < n; i++) P.push([r() * W, r() * H, 0.5 + r()]);
      const line = cols[cols.length - 1], dot = cols[cols.length - 2] || line; ctx.lineWidth = Math.max(1.2, m / 480);
      for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) { const d = Math.hypot(P[i][0] - P[k][0], P[i][1] - P[k][1]); if (d < reach) { ctx.strokeStyle = css(line, 0.8 * (1 - d / reach)); ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[k][0], P[k][1]); ctx.stroke(); } }
      P.forEach((p) => { ctx.fillStyle = css(dot, 0.9); ctx.beginPath(); ctx.arc(p[0], p[1], m / 230 * p[2] + 1.5, 0, Math.PI * 2); ctx.fill(); });
    } else if (st.type === 'contour' || st.type === 'lines') {
      // smooth random field shared by the two line patterns
      const gs = 4, G = []; for (let i = 0; i < (gs + 2) * (gs + 2); i++) G.push(r());
      const sm = (t) => t * t * (3 - 2 * t), field = (x, y) => { const fx = x / W * gs, fy = y / H * gs, i = Math.floor(fx), j = Math.floor(fy), u = sm(fx - i), v = sm(fy - j), at = (a, b) => G[(b % (gs + 2)) * (gs + 2) + (a % (gs + 2))]; return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v; };
      ctx.lineWidth = Math.max(1.5, m / 330); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      if (st.type === 'contour') {
        const step = Math.max(6, m / 110), nx = Math.ceil(W / step), ny = Math.ceil(H / step), V = [], levels = Math.round(8 + (1 - size) * 26);
        for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) V.push(field(Math.min(W, i * step), Math.min(H, j * step)));
        for (let l = 1; l < levels; l++) {
          const lv = l / levels; ctx.strokeStyle = css(ramp(cols.slice(1), lv), 0.9); ctx.beginPath();
          for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
            const a = V[j * (nx + 1) + i], b = V[j * (nx + 1) + i + 1], c = V[(j + 1) * (nx + 1) + i + 1], d = V[(j + 1) * (nx + 1) + i], x = i * step, y = j * step, pt = [];
            if ((a < lv) !== (b < lv)) pt.push([x + step * (lv - a) / (b - a), y]);
            if ((b < lv) !== (c < lv)) pt.push([x + step, y + step * (lv - b) / (c - b)]);
            if ((d < lv) !== (c < lv)) pt.push([x + step * (lv - d) / (c - d), y + step]);
            if ((a < lv) !== (d < lv)) pt.push([x, y + step * (lv - a) / (d - a)]);
            for (let k = 0; k + 1 < pt.length; k += 2) { ctx.moveTo(pt[k][0], pt[k][1]); ctx.lineTo(pt[k + 1][0], pt[k + 1][1]); }
          }
          ctx.stroke();
        }
      } else {
        const rows = Math.round(14 + (1 - size) * 60), amp = H / rows * (1 + vary * 7);
        for (let k = 0; k <= rows + 6; k++) { const y0 = (k - 3) / rows * H; ctx.strokeStyle = css(ramp(cols.slice(1), k / (rows + 6)), 0.95); ctx.beginPath(); for (let x = 0; x <= W; x += Math.max(3, W / 300)) { const y = y0 + (field(x, y0 < 0 ? 0 : y0 > H ? H : y0) - 0.5) * amp * 2; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
      }
    } else if (st.type === 'mosaic') {
      const c = m * (0.02 + size * 0.1);
      for (let y = 0; y < H; y += c) for (let x = 0; x < W; x += c) { ctx.fillStyle = css(ramp(cols, along(x + c / 2, y + c / 2) + (r() - 0.5) * (0.06 + vary * 0.35), (r() - 0.5) * (0.04 + vary * 0.2))); ctx.fillRect(x, y, c + 0.6, c + 0.6); }
    } else if (st.type === 'bokeh') {
      const g0 = ctx.createLinearGradient(0, 0, W, H); g0.addColorStop(0, css(cols[0])); g0.addColorStop(1, css(cols[1])); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
      const n = Math.round(25 + vary * 110);
      for (let i = 0; i < n; i++) { const rad = m * (0.015 + size * 0.11) * (0.35 + r()), x = r() * W, y = r() * H, c = cols[1 + Math.floor(r() * (cols.length - 1))], a = 0.08 + r() * 0.3; ctx.fillStyle = css(c, a); ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = css(c, a + 0.2); ctx.lineWidth = Math.max(1, rad * 0.06); ctx.stroke(); }
    } else if (st.type === 'rays') {
      const cx = W * (0.15 + r() * 0.7), cy = H * (r() < 0.5 ? -0.1 + r() * 0.3 : 0.8 + r() * 0.3), n = Math.round(10 + (1 - size) * 60), far = Math.hypot(W, H) * 1.6; let a = r() * 6.28;
      for (let i = 0; i < n; i++) { const w = (Math.PI * 2 / n) * (1 - vary * 0.6 + r() * vary * 1.2); ctx.fillStyle = css(ramp(cols, (i % 2 ? 0.25 : 0.75) + (r() - 0.5) * (0.15 + vary * 0.5))); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * far, cy + Math.sin(a) * far); ctx.lineTo(cx + Math.cos(a + w) * far, cy + Math.sin(a + w) * far); ctx.closePath(); ctx.fill(); a += w; }
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, m * 0.9); g.addColorStop(0, css(cols[cols.length - 1], 0.55)); g.addColorStop(1, css(cols[cols.length - 1], 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    } else if (st.type === 'zigzag') {
      const hgt = m * (0.03 + size * 0.11), wid = hgt * (1.1 + vary * 1.4), rows = Math.ceil(H / hgt) + 3;
      for (let j = -1; j <= rows; j++) { const y = j * hgt; ctx.fillStyle = css(ramp(cols, (j + 1) / (rows + 1), j % 2 ? 0.05 : -0.05)); ctx.beginPath(); ctx.moveTo(0, H + hgt); ctx.lineTo(0, y); for (let x = 0, k = 0; x <= W + wid; x += wid / 2, k++) ctx.lineTo(x, y + (k % 2 ? -hgt * 0.5 : 0)); ctx.lineTo(W + wid, H + hgt); ctx.closePath(); ctx.fill(); }
    } else if (st.type === 'shapes') {
      // scattered flat shapes on a calm ground
      ctx.fillStyle = css(mix(cols[0], cols[1], 0.25)); ctx.fillRect(0, 0, W, H);
      const u = m * (0.03 + size * 0.1), n = Math.round((W * H) / (u * u) * (0.12 + vary * 0.3));
      for (let i = 0; i < n; i++) {
        const x = r() * W, y = r() * H, s2 = u * (0.4 + r() * 0.9), c = cols[1 + Math.floor(r() * (cols.length - 1))], kind = Math.floor(r() * 5);
        ctx.save(); ctx.translate(x, y); ctx.rotate(r() * 6.28); ctx.fillStyle = css(c); ctx.strokeStyle = css(c); ctx.lineWidth = Math.max(2, s2 * 0.16); ctx.lineCap = 'round'; ctx.beginPath();
        if (kind === 0) { ctx.arc(0, 0, s2 * 0.5, 0, 6.29); ctx.fill(); }
        else if (kind === 1) { ctx.arc(0, 0, s2 * 0.45, 0, 6.29); ctx.stroke(); }
        else if (kind === 2) { ctx.moveTo(0, -s2 * 0.55); ctx.lineTo(s2 * 0.5, s2 * 0.4); ctx.lineTo(-s2 * 0.5, s2 * 0.4); ctx.closePath(); ctx.fill(); }
        else if (kind === 3) { ctx.rect(-s2 * 0.4, -s2 * 0.4, s2 * 0.8, s2 * 0.8); ctx.stroke(); }
        else { for (let k = 0; k <= 4; k++) ctx.lineTo(-s2 * 0.7 + k * s2 * 0.35, k % 2 ? -s2 * 0.2 : s2 * 0.2); ctx.stroke(); }
        ctx.restore();
      }
    }
    grain(W, H, false);
    q('[data-bg-info]').textContent = W + ' × ' + H + ' képpont';
    showPrev();
  };

  // Fine grain. On a tile the noise covers the whole canvas, so it repeats with the tile without a seam.
  function grain(W, H, whole) {
    if (!q('[data-bg-grain]').checked) return;
    const n = whole ? W : 160, t = document.createElement('canvas'); t.width = whole ? W : n; t.height = whole ? H : n;
    const tc = t.getContext('2d'), d = tc.createImageData(t.width, t.height), g = rng(st.seed + 7);
    for (let i = 0; i < d.data.length; i += 4) { const v = g() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 22; }
    tc.putImageData(d, 0, 0); ctx.fillStyle = ctx.createPattern(t, 'repeat'); ctx.fillRect(0, 0, W, H);
  }

  // ---- seamless (tileable) textures: everything wraps around the edges of a square canvas ----
  const SEAM = ['hex', 'cubes', 'mosaic', 'dots', 'zigzag', 'stripes', 'shapes', 'bokeh', 'mesh'];
  const seamBox = q('[data-bg-seam]');
  const seamOn = () => seamBox.checked && SEAM.includes(st.type);
  function drawSeam(W, H, r, cols, size, vary) {
    const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7 + (st.seed % 1000) * 0.731) * 43758.5453; return x - Math.floor(x); };
    const mod = (a, n) => ((a % n) + n) % n;
    const cc = (i, j) => ramp(cols, hsh(i, j), (hsh(j + 7, i + 3) - 0.5) * (0.06 + vary * 0.3));
    const at = (x, y, fn) => { for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) fn(x + ox, y + oy); };
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = css(cols[0]); ctx.fillRect(0, 0, W, H);
    const t = st.type;
    if (t === 'hex' || t === 'cubes') {
      const nI = Math.max(2, Math.round(1 / (0.04 + size * 0.16))), hw = W / nI, R = hw / Math.sqrt(3), nJ = Math.max(1, Math.round(H / (3 * R))), vh = H / (2 * nJ), sy = vh / (1.5 * R);
      const P = (cx, cy, k, rr) => { const a = Math.PI / 180 * (60 * k - 30); return [cx + rr * Math.cos(a), cy + rr * sy * Math.sin(a)]; };
      const face = (pts, c) => { ctx.fillStyle = css(c); ctx.strokeStyle = css(c); ctx.lineWidth = 1; ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); ctx.stroke(); };
      for (let j = -1; j <= 2 * nJ + 1; j++) for (let i = -1; i <= nI + 1; i++) {
        const cx = i * hw + (mod(j, 2) ? hw / 2 : 0), cy = j * vh, c = cc(mod(i, nI), mod(j, 2 * nJ));
        if (t === 'hex') face([0, 1, 2, 3, 4, 5].map((k) => P(cx, cy, k, R + 0.6)), c);
        else { const O = [cx, cy]; face([P(cx, cy, 4, R), P(cx, cy, 5, R), O, P(cx, cy, 3, R)], mix(c, [255, 255, 255], 0.16)); face([P(cx, cy, 5, R), P(cx, cy, 0, R), P(cx, cy, 1, R), O], mix(c, [0, 0, 0], 0.12)); face([O, P(cx, cy, 1, R), P(cx, cy, 2, R), P(cx, cy, 3, R)], mix(c, [0, 0, 0], 0.3)); }
      }
    } else if (t === 'mosaic') {
      const n = Math.max(2, Math.round(1 / (0.02 + size * 0.1))), c = W / n, ch = H / n;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { ctx.fillStyle = css(cc(i, j)); ctx.fillRect(i * c, j * ch, c + 0.6, ch + 0.6); }
    } else if (t === 'dots') {
      const n = Math.max(4, Math.round(1 / (0.012 + size * 0.05))), gap = W / n, nJ = Math.max(2, Math.round(H / (gap * 0.866) / 2) * 2), row = H / nJ, acc = cols[cols.length - 2] || cols[1];
      const k1 = 1 + Math.floor(r() * 2), k2 = 1 + Math.floor(r() * 2), o1 = r() * 6.28, o2 = r() * 6.28; ctx.fillStyle = css(acc);
      for (let j = 0; j < nJ; j++) for (let i = 0; i < n; i++) {
        const x = i * gap + (j % 2 ? gap / 2 : 0), y = j * row, f = (Math.sin(x / W * 6.2832 * k1 + o1) + Math.sin(y / H * 6.2832 * k2 + o2) + 2) / 4, rad = gap * 0.5 * (0.18 + 0.82 * Math.pow(f, 0.6 + vary * 1.6));
        at(x, y, (px, py) => { ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill(); });
      }
    } else if (t === 'zigzag') {
      const nR = Math.max(2, Math.round(1 / (0.03 + size * 0.11))), hgt = H / nR, nZ = Math.max(2, Math.round(W / (hgt * (1.1 + vary * 1.4)))), wid = W / nZ;
      for (let j = -1; j <= nR + 1; j++) { const y = j * hgt; ctx.fillStyle = css(ramp(cols, mod(j, nR) / nR, mod(j, 2) ? 0.05 : -0.05)); ctx.beginPath(); ctx.moveTo(0, H + hgt); ctx.lineTo(0, y); for (let k = 0; k <= nZ * 2; k++) ctx.lineTo(k * wid / 2, y + (k % 2 ? -hgt * 0.5 : 0)); ctx.lineTo(W, H + hgt); ctx.closePath(); ctx.fill(); }
    } else if (t === 'stripes') {
      const n = Math.max(3, Math.round(1 / (0.012 + size * 0.09))), w = []; let sum = 0;
      for (let i = 0; i < n; i++) { const v = 1 - vary * 0.75 + r() * vary * 1.5; w.push(v); sum += v; }
      let x = 0; w.forEach((v, i) => { const ww = v / sum * W; ctx.fillStyle = css(ramp(cols, hsh(i, 3) * 0.9 + 0.05, i % 2 ? 0.05 : -0.05)); ctx.fillRect(x, 0, ww + 0.6, H); x += ww; });
    } else if (t === 'shapes') {
      ctx.fillStyle = css(mix(cols[0], cols[1], 0.25)); ctx.fillRect(0, 0, W, H);
      const u = W * (0.03 + size * 0.1), n = Math.round((W * H) / (u * u) * (0.12 + vary * 0.3));
      for (let i = 0; i < n; i++) {
        const x = r() * W, y = r() * H, s2 = u * (0.4 + r() * 0.9), c = cols[1 + Math.floor(r() * (cols.length - 1))], kind = Math.floor(r() * 5), rot = r() * 6.28;
        at(x, y, (px, py) => { ctx.save(); ctx.translate(px, py); ctx.rotate(rot); ctx.fillStyle = css(c); ctx.strokeStyle = css(c); ctx.lineWidth = Math.max(2, s2 * 0.16); ctx.lineCap = 'round'; ctx.beginPath();
          if (kind === 0) { ctx.arc(0, 0, s2 * 0.5, 0, 6.29); ctx.fill(); } else if (kind === 1) { ctx.arc(0, 0, s2 * 0.45, 0, 6.29); ctx.stroke(); } else if (kind === 2) { ctx.moveTo(0, -s2 * 0.55); ctx.lineTo(s2 * 0.5, s2 * 0.4); ctx.lineTo(-s2 * 0.5, s2 * 0.4); ctx.closePath(); ctx.fill(); } else if (kind === 3) { ctx.rect(-s2 * 0.4, -s2 * 0.4, s2 * 0.8, s2 * 0.8); ctx.stroke(); } else { for (let k = 0; k <= 4; k++) ctx.lineTo(-s2 * 0.7 + k * s2 * 0.35, k % 2 ? -s2 * 0.2 : s2 * 0.2); ctx.stroke(); }
          ctx.restore(); });
      }
    } else if (t === 'bokeh') {
      ctx.fillStyle = css(mix(cols[0], cols[1], 0.45)); ctx.fillRect(0, 0, W, H);
      const n = Math.round(25 + vary * 110);
      for (let i = 0; i < n; i++) { const rad = W * (0.015 + size * 0.11) * (0.35 + r()), x = r() * W, y = r() * H, c = cols[1 + Math.floor(r() * (cols.length - 1))], a = 0.08 + r() * 0.3; at(x, y, (px, py) => { ctx.fillStyle = css(c, a); ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = css(c, a + 0.2); ctx.lineWidth = Math.max(1, rad * 0.06); ctx.stroke(); }); }
    } else if (t === 'mesh') {
      const reach = W * (0.08 + size * 0.2), n = Math.min(700, Math.round((W * H) / (reach * reach) * (2.2 + vary * 3))), P = [];
      for (let i = 0; i < n; i++) P.push([r() * W, r() * H, 0.5 + r()]);
      const line = cols[cols.length - 1], dot = cols[cols.length - 2] || line; ctx.lineWidth = Math.max(1.2, W / 480);
      for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) {
        let ddx = P[k][0] - P[i][0], ddy = P[k][1] - P[i][1]; if (ddx > W / 2) ddx -= W; else if (ddx < -W / 2) ddx += W; if (ddy > H / 2) ddy -= H; else if (ddy < -H / 2) ddy += H;
        const d = Math.hypot(ddx, ddy); if (d < reach) { ctx.strokeStyle = css(line, 0.8 * (1 - d / reach)); at(P[i][0], P[i][1], (px, py) => { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + ddx, py + ddy); ctx.stroke(); }); }
      }
      P.forEach((p) => at(p[0], p[1], (px, py) => { ctx.fillStyle = css(dot, 0.9); ctx.beginPath(); ctx.arc(px, py, W / 230 * p[2] + 1.5, 0, Math.PI * 2); ctx.fill(); }));
    }
  }
  // the tile repeated next to itself, so the visitor sees there is no seam
  function showPrev() {
    const box = q('[data-bg-tileprev]'), on = seamOn(); box.hidden = !on; if (!on) return;
    const pc = q('[data-bg-prev]'), pctx = pc.getContext('2d'), sc = 180 / cv.width;
    pctx.setTransform(1, 0, 0, 1, 0, 0); pctx.clearRect(0, 0, pc.width, pc.height);
    for (let y = 0; y < pc.height; y += 180) for (let x = 0; x < pc.width; x += 180) pctx.drawImage(cv, x, y, 180, 180);
  }

  const press = (box, el) => [...box.children].forEach((b) => b.setAttribute('aria-pressed', b === el));
  const tb = q('[data-bg-types]'); TYPES.forEach(([id, name]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.setAttribute('aria-pressed', id === st.type); b.addEventListener('click', () => { st.type = id; press(tb, b); draw(); }); tb.append(b); });
  const pb = q('[data-bg-pals]'); PALS.forEach((p, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', (i + 1) + '. színösszeállítás'); b.setAttribute('aria-pressed', i === 0); b.innerHTML = p.map((c) => `<i style="background:${c}"></i>`).join(''); b.addEventListener('click', () => { st.pal = p; press(pb, b); draw(); }); pb.append(b); });
  const custom = () => { st.pal = [q('[data-bg-c2]').value, q('[data-bg-c1]').value, q('[data-bg-c3]').value]; press(pb, null); draw(); };
  q('[data-bg-usecustom]').addEventListener('click', custom);
  ['[data-bg-c1]', '[data-bg-c2]', '[data-bg-c3]'].forEach((s) => q(s).addEventListener('input', custom));
  const dim = q('[data-bg-dim]'), wi = q('[data-bg-w]'), hi = q('[data-bg-h]');
  dim.innerHTML = DIMS.map(([v, n]) => `<option value="${v}">${n}</option>`).join('');
  const resize = () => { cv.width = Math.max(200, Math.min(8000, +wi.value || 1920)); cv.height = Math.max(200, Math.min(8000, +hi.value || 1080)); draw(); };
  dim.addEventListener('change', () => { if (dim.value !== 'custom') { const [w, h] = dim.value.split('x'); wi.value = w; hi.value = h; } resize(); });
  [wi, hi].forEach((el) => el.addEventListener('change', () => { dim.value = 'custom'; resize(); }));
  ['[data-bg-size]', '[data-bg-var]', '[data-bg-grain]'].forEach((s) => q(s).addEventListener('input', draw));
  const seamSync = () => {
    const ok = SEAM.includes(st.type), on = seamBox.checked && ok;
    seamBox.disabled = !ok; q('[data-bg-seamnote]').textContent = ok ? '' : '(ennél a mintánál nem érhető el)';
    q('[data-bg-tilebox]').hidden = !on; q('[data-bg-dimbox]').hidden = on;
    if (on) { const t = +q('[data-bg-tile]').value; cv.width = t; cv.height = t; } else { cv.width = Math.max(200, Math.min(8000, +wi.value || 1920)); cv.height = Math.max(200, Math.min(8000, +hi.value || 1080)); }
    draw();
  };
  seamBox.addEventListener('change', seamSync); q('[data-bg-tile]').addEventListener('change', seamSync);
  tb.addEventListener('click', () => setTimeout(seamSync, 0));
  q('[data-bg-new]').addEventListener('click', () => { st.seed = (Math.random() * 1e9) | 0; draw(); });
  try { const c = new URLSearchParams(location.search).get('c'); if (c) { const list = c.split(',').filter((x) => /^[0-9a-fA-F]{6}$/.test(x)).map((x) => '#' + x); if (list.length >= 2) { st.pal = list; press(pb, null); ['[data-bg-c2]', '[data-bg-c1]', '[data-bg-c3]'].forEach((sel, i) => { if (list[i]) q(sel).value = list[i]; }); } } } catch (e) { /* no palette in the link */ }
  q('[data-bg-dl]').addEventListener('click', () => cv.toBlob((blob) => { if (!blob) return; const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `aizone-${seamOn() ? 'textura' : 'hatter'}-${st.type}-${cv.width}x${cv.height}.png`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png'));
  draw();
})();

// Character builder: pick traits by clicking, get an image prompt (HU and EN), a character sheet and a backstory prompt.
(() => {
  const root = document.querySelector('[data-chtool]'); if (!root) return;
  const q = (s) => root.querySelector(s);
  // every option: [Hungarian label, English phrase used in the prompt, Hungarian phrase used in the prompt]
  const G = [
    ['world', 'Világ', [['Fantasy', 'high fantasy', 'fantasy világ'], ['Sötét fantasy', 'dark fantasy', 'sötét fantasy világ'], ['Sci-fi', 'science fiction', 'sci-fi világ'], ['Cyberpunk', 'cyberpunk', 'cyberpunk nagyváros'], ['Steampunk', 'steampunk', 'steampunk világ'], ['Posztapokaliptikus', 'post-apocalyptic', 'posztapokaliptikus világ'], ['Történelmi', 'historical', 'történelmi korszak'], ['Mai, modern', 'modern day', 'mai, modern világ']]],
    ['race', 'Faj', [['Ember', 'human', 'ember'], ['Elf', 'elf', 'elf'], ['Törpe', 'dwarf', 'törpe'], ['Félszerzet', 'halfling', 'félszerzet'], ['Ork', 'orc', 'ork'], ['Démonvérű', 'tiefling-like horned humanoid', 'szarvas, démonvérű'], ['Sárkányvérű', 'dragonborn-like scaled humanoid', 'pikkelyes, sárkányvérű'], ['Android', 'android', 'android'], ['Macskaszerű', 'feline humanoid', 'macskaszerű']]],
    ['gender', 'Megjelenés', [['Nő', 'female', 'nő'], ['Férfi', 'male', 'férfi'], ['Semleges', 'androgynous', 'androgün megjelenésű']]],
    ['age', 'Életkor', [['Fiatal felnőtt', 'young adult', 'fiatal felnőtt'], ['Felnőtt', 'adult', 'felnőtt'], ['Középkorú', 'middle-aged', 'középkorú'], ['Idős', 'elderly', 'idős']]],
    ['role', 'Szerep', [['Harcos', 'warrior', 'harcos'], ['Varázsló', 'mage', 'varázsló'], ['Tolvaj', 'rogue', 'tolvaj'], ['Íjász', 'ranger with a bow', 'íjász'], ['Pap, gyógyító', 'healer cleric', 'gyógyító pap'], ['Lovag', 'knight', 'lovag'], ['Feltaláló', 'inventor engineer', 'feltaláló'], ['Nyomozó', 'detective', 'nyomozó'], ['Pilóta', 'pilot', 'pilóta'], ['Zsoldos', 'mercenary', 'zsoldos'], ['Kereskedő', 'travelling merchant', 'vándorkereskedő'], ['Bárd', 'bard with an instrument', 'bárd']]],
    ['build', 'Testalkat', [['Vékony', 'slim', 'vékony'], ['Átlagos', 'average', 'átlagos'], ['Izmos', 'muscular', 'izmos'], ['Zömök', 'stocky', 'zömök'], ['Magas, nyúlánk', 'tall and lanky', 'magas, nyúlánk']]],
    ['hair', 'Haj', [['Rövid fekete', 'short black', 'rövid fekete'], ['Hosszú fekete', 'long black', 'hosszú fekete'], ['Barna, kócos', 'messy brown', 'kócos barna'], ['Szőke, fonott', 'braided blonde', 'fonott szőke'], ['Vörös, hullámos', 'wavy red', 'hullámos vörös'], ['Ősz', 'grey', 'ősz'], ['Fehér, hosszú', 'long white', 'hosszú fehér'], ['Kopasz', 'bald, no', 'kopasz, nincs'], ['Színes, festett', 'dyed neon-coloured', 'élénk színűre festett']]],
    ['mark', 'Ismertetőjegy', [['Sebhely az arcon', 'a scar across the face', 'sebhely az arcán'], ['Tetoválások', 'visible tattoos', 'látható tetoválások'], ['Szemüveg', 'round glasses', 'kerek szemüveg'], ['Szemkötő', 'an eyepatch', 'szemkötő'], ['Művégtag', 'a mechanical prosthetic arm', 'gépi műkar'], ['Világító szem', 'faintly glowing eyes', 'halványan világító szemek'], ['Szeplők', 'freckles', 'szeplők'], ['Nincs', '', '']]],
    ['outfit', 'Öltözet', [['Bőrpáncél', 'worn leather armour', 'kopott bőrpáncél'], ['Lemezpáncél', 'plate armour', 'lemezpáncél'], ['Csuklyás köpeny', 'a hooded cloak', 'csuklyás köpeny'], ['Díszes talár', 'ornate robes', 'díszes talár'], ['Hosszú kabát', 'a long coat', 'hosszú kabát'], ['Egyenruha', 'a uniform', 'egyenruha'], ['Utcai ruha', 'casual streetwear', 'hétköznapi utcai ruha'], ['Munkásruha, szerszámöv', 'work clothes with a tool belt', 'munkásruha szerszámövvel']]],
    ['mood', 'Jellem', [['Bátor', 'brave', 'bátor'], ['Cinikus', 'cynical', 'cinikus'], ['Kíváncsi', 'curious', 'kíváncsi'], ['Higgadt', 'calm', 'higgadt'], ['Vidám', 'cheerful', 'vidám'], ['Mogorva', 'gruff', 'mogorva'], ['Ravasz', 'cunning', 'ravasz'], ['Szelíd', 'gentle', 'szelíd'], ['Büszke', 'proud', 'büszke'], ['Fáradt', 'weary', 'fáradt']], 2],
    ['style', 'Képstílus', [['Digitális festmény', 'detailed digital painting', 'részletes digitális festmény'], ['Realisztikus', 'photorealistic character portrait', 'fotórealisztikus karakterkép'], ['Anime', 'anime style illustration', 'anime stílusú illusztráció'], ['Képregény', 'comic book illustration with bold ink lines', 'képregényes rajz erős kontúrokkal'], ['Akvarell', 'watercolour illustration', 'akvarell illusztráció'], ['3D render', 'stylised 3D render', 'stilizált 3D render'], ['Pixel art', 'pixel art sprite', 'pixel art figura'], ['Tusrajz', 'black and white ink drawing', 'fekete-fehér tusrajz']]],
    ['shot', 'Képkivágás', [['Portré', 'head and shoulders portrait', 'portré, fej és váll'], ['Félalakos', 'waist-up shot', 'félalakos kép'], ['Egész alakos', 'full body shot, standing pose', 'egész alakos, álló póz'], ['Akció közben', 'dynamic action pose, full body', 'egész alakos, mozgás közben'], ['Karakterlap több nézetből', 'character turnaround sheet with front, side and back views, neutral pose', 'karakterlap elölről, oldalról és hátulról, semleges pózban']]],
    ['light', 'Fény', [['Lágy, természetes', 'soft natural light', 'lágy, természetes fény'], ['Drámai oldalfény', 'dramatic side lighting', 'drámai oldalfény'], ['Tábortűz fénye', 'warm firelight', 'meleg tábortűzfény'], ['Neonfények', 'neon rim lighting', 'neon ellenfény'], ['Ködös, borús', 'overcast, misty atmosphere', 'ködös, borús hangulat'], ['Aranyóra', 'golden hour light', 'aranyórás fény']]],
  ];
  const NAMES = { fantasy: ['Mirell Hollókő', 'Dorgan Vaskéz', 'Ysolde Szürkevíz', 'Tavik Rőtág', 'Brenna Ködjáró', 'Orlin Háromtoll', 'Sziléna Parázs', 'Kaddo Mélygyökér'], tech: ['Vex Arden', 'Nomi Kessler', 'Rho Tanaka-Bell', 'Juno Varga', 'Ilya Stroud', 'Kai Dorne', 'Mara Quill', 'Zed Okoro'], real: ['Kerekes Ilka', 'Bátor Vince', 'Sólyom Ágota', 'Révész Áron', 'Füzes Liza', 'Hadnagy Bálint', 'Tarján Emese', 'Csorba Dénes'] };
  const R = {
    goal: ['visszaszerezni valamit, amit elvettek tőle', 'megtalálni a testvérét, aki évek óta eltűnt', 'törleszteni egy tartozást, mielőtt lejár', 'bebizonyítani, hogy nem ő volt a hibás', 'eljutni egy helyre, amely egyetlen térképen sincs rajta', 'megvédeni valakit, aki erről nem tud', 'megtudni, ki áll a megbízója mögött', 'végre letelepedni valahol'],
    strong: ['hidegvérű marad, amikor mások pánikolnak', 'bárkivel szóba elegyedik, és megjegyzi, amit hall', 'fejből ismeri a környék minden ösvényét', 'bármit megjavít, ami a keze ügyébe kerül', 'pontosan tudja, mikor kell hallgatni', 'gyorsabban tanul, mint ahogy beismeri'],
    weak: ['nem tud nemet mondani egy jó fogadásra', 'senkiben sem bízik igazán', 'fél a mély víztől', 'túl büszke ahhoz, hogy segítséget kérjen', 'a haragja gyorsabb, mint az esze', 'gyűjt valamit, amit nem kellene'],
    secret: ['egyszer cserben hagyott valakit, és ezt senki nem tudja', 'a neve nem az igazi neve', 'valakinek jelentést ír mindenről, amit lát', 'pontosan tudja, hol van az, amit mindenki keres', 'a hírneve egy félreértésen alapul', 'titokban hazaküldi a keresete felét'],
    quirk: ['csomót köt egy zsinórra, ha ideges', 'mindenkinek becenevet ad', 'evés előtt mindig megszagolja az ételt', 'dúdol, amikor koncentrál', 'lépésben méri a távolságot', 'soha nem ül háttal az ajtónak'],
  };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const st = {}, sheet = {}; let tab = 'en';
  const opt = (id) => { const g = G.find((x) => x[0] === id), v = st[id]; return Array.isArray(v) ? v.map((i) => g[2][i]) : g[2][v]; };
  const rollSheet = () => { const w = st.world, pool = (w <= 1 || w === 4) ? NAMES.fantasy : (w === 2 || w === 3 || w === 5) ? NAMES.tech : NAMES.real; sheet.name = pick(pool); ['goal', 'strong', 'weak', 'secret', 'quirk'].forEach((k) => { sheet[k] = pick(R[k]); }); };
  const texts = () => {
    const o = (id) => opt(id), moods = o('mood'), mark = o('mark');
    const en = `${o('style')[1]} of an original character: a ${o('age')[1]} ${o('gender')[1]} ${o('race')[1]} ${o('role')[1]} in a ${o('world')[1]} setting. ${o('build')[1]} build, ${o('hair')[1]} hair${mark[1] ? ', ' + mark[1] : ''}. Wearing ${o('outfit')[1]}. Personality shown in pose and expression: ${moods.map((m) => m[1]).join(' and ')}. ${o('shot')[1]}, ${o('light')[1]}, plain uncluttered background. Consistent, coherent design, correct anatomy and hands. Original design only: not based on any existing character, franchise or real person. No text, no watermark.`;
    const hu = `Készíts ${o('style')[2]} formájában egy eredeti karaktert: ${o('age')[2]}, ${o('gender')[2]} ${o('race')[2]} ${o('role')[2]}, a helyszín ${o('world')[2]}. Testalkata ${o('build')[2]}, haja ${o('hair')[2]}${mark[2] ? ', ismertetőjegye: ' + mark[2] : ''}. Öltözete: ${o('outfit')[2]}. A tartása és az arckifejezése ezt a jellemet mutassa: ${moods.map((m) => m[2]).join(' és ')}. Képkivágás: ${o('shot')[2]}. Fény: ${o('light')[2]}. A háttér legyen egyszerű, nyugodt. A figura legyen következetes, helyes anatómiával és kezekkel. Csak eredeti terv készüljön: ne hasonlítson létező karakterre, játék- vagy filmszereplőre, sem valós személyre. Ne legyen a képen szöveg vagy vízjel.`;
    const story = `Írj háttértörténetet ennek a szerepjátékos karakternek, legfeljebb 200 szóban, magyarul.\n\nNév: ${sheet.name}\nVilág: ${o('world')[0]}\nFaj és szerep: ${o('race')[0].toLowerCase()} ${o('role')[0].toLowerCase()}, ${o('age')[0].toLowerCase()}\nJellem: ${moods.map((m) => m[0].toLowerCase()).join(', ')}\nCélja: ${sheet.goal}\nErőssége: ${sheet.strong}\nGyengesége: ${sheet.weak}\nTitka: ${sheet.secret}\nSzokása: ${sheet.quirk}\n\nA történet magyarázza meg, honnan ered a célja és a gyengesége, és adjon a mesélőnek két nyitva hagyott szálat. Ne legyen árva, és ne legyen tragikus múltja, hacsak külön nem kérem. Csak a megadott adatokra építs; amit hozzáteszel, azt a végén sorold fel.`;
    const cap = (t) => t.replace(/(^|[.:] )([a-záéíóöőúüű])/g, (m, a2, b) => a2 + b.toUpperCase());
    return { en: cap(en), hu: cap(hu), story };
  };
  const render = () => {
    const o = (id) => opt(id), moods = o('mood');
    const rows = [['Név', sheet.name, 'ch-name'], ['Ki ő?', `${o('age')[0]} ${o('race')[0].toLowerCase()} ${o('role')[0].toLowerCase()}, ${o('world')[0].toLowerCase()} világ`], ['Külső', `${o('build')[0]} testalkat, ${o('hair')[0].toLowerCase()} haj${o('mark')[1] ? ', ' + o('mark')[0].toLowerCase() : ''}; ${o('outfit')[0].toLowerCase()}`], ['Jellem', moods.map((m) => m[0]).join(', ')], ['Célja', sheet.goal], ['Erőssége', sheet.strong], ['Gyengesége', sheet.weak], ['Titka', sheet.secret], ['Szokása', sheet.quirk]];
    q('[data-ch-sheet]').innerHTML = rows.map((r) => `<dt>${r[0]}</dt><dd${r[2] ? ` class="${r[2]}"` : ''}>${String(r[1]).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</dd>`).join('');
    q('[data-ch-out]').textContent = texts()[tab];
    root.querySelectorAll('[data-ch-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.chTab === tab));
    G.forEach(([id]) => root.querySelectorAll(`[data-ch-g="${id}"] button`).forEach((b, i) => b.setAttribute('aria-pressed', Array.isArray(st[id]) ? st[id].includes(i) : st[id] === i)));
  };
  const box = q('[data-ch-groups]');
  G.forEach(([id, title, opts, multi]) => {
    st[id] = multi ? [0, 2] : 0;
    const wrap = document.createElement('div'); wrap.className = 'ch-group'; wrap.innerHTML = `<h3>${title}${multi ? ' (legfeljebb ' + multi + ')' : ''}</h3><div class="ch-chips" data-ch-g="${id}"></div>`;
    const chips = wrap.lastChild;
    opts.forEach((o, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = o[0]; b.addEventListener('click', () => {
      if (multi) { const a = st[id]; if (a.includes(i)) { if (a.length > 1) a.splice(a.indexOf(i), 1); } else { a.push(i); if (a.length > multi) a.shift(); } }
      else { st[id] = i; if (id === 'world') sheet.name = pick((i <= 1 || i === 4) ? NAMES.fantasy : (i === 2 || i === 3 || i === 5) ? NAMES.tech : NAMES.real); }
      render(); }); chips.append(b); });
    box.append(wrap);
  });
  const randomAll = () => { G.forEach(([id, , opts, multi]) => { if (multi) { const a = Math.floor(Math.random() * opts.length); let b = Math.floor(Math.random() * opts.length); if (b === a) b = (a + 1) % opts.length; st[id] = [a, b]; } else st[id] = Math.floor(Math.random() * opts.length); }); rollSheet(); render(); };
  q('[data-ch-random]').addEventListener('click', randomAll);
  q('[data-ch-reroll]').addEventListener('click', () => { rollSheet(); render(); });
  root.querySelectorAll('[data-ch-tab]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.chTab; render(); }));
  q('[data-ch-copy]').addEventListener('click', async () => { const t = q('[data-ch-out]').textContent; try { await navigator.clipboard.writeText(t); } catch (e) { const ta = document.createElement('textarea'); ta.value = t; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); } const n = q('[data-ch-note]'); n.textContent = 'Kimásolva. Illeszd be a képgenerátorba.'; setTimeout(() => { n.textContent = ''; }, 3500); });
  randomAll();
})();

// Shared helpers for the click-to-build tools (Suno style, logo prompt).
const AIK = window.AIK || (window.AIK = {});
AIK.chips = (box, groups, st, onChange) => {
  groups.forEach(([id, title, opts, multi, min]) => {
    if (st[id] === undefined) st[id] = multi ? [] : 0;
    const wrap = document.createElement('div'); wrap.className = 'ch-group';
    wrap.innerHTML = `<h3>${title}${multi ? ' <em>(legfeljebb ' + multi + ')</em>' : ''}</h3><div class="ch-chips" data-g="${id}"></div>`;
    const chips = wrap.lastChild;
    opts.forEach((o, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = o[0];
      b.addEventListener('click', () => {
        if (multi) { const a = st[id], at = a.indexOf(i); if (at > -1) { if (a.length > (min ?? 1)) a.splice(at, 1); } else { a.push(i); if (a.length > multi) a.shift(); } }
        else st[id] = i;
        AIK.paint(box, groups, st); onChange();
      });
      chips.append(b);
    });
    box.append(wrap);
  });
  AIK.paint(box, groups, st);
};
AIK.paint = (box, groups, st) => groups.forEach(([id]) => box.querySelectorAll(`[data-g="${id}"] button`).forEach((b, i) => b.setAttribute('aria-pressed', Array.isArray(st[id]) ? st[id].includes(i) : st[id] === i)));
AIK.random = (groups, st) => groups.forEach(([id, , opts, multi, min]) => {
  if (!multi) { st[id] = Math.floor(Math.random() * opts.length); return; }
  const n = Math.max(min ?? 1, Math.min(multi, 1 + Math.floor(Math.random() * multi))), pool = opts.map((_, i) => i).sort(() => Math.random() - 0.5);
  st[id] = pool.slice(0, n);
});
AIK.copy = async (text, html) => {
  try {
    if (html && window.ClipboardItem) { await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([text], { type: 'text/plain' }) })]); return true; }
    await navigator.clipboard.writeText(text); return true;
  } catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
  }
};
AIK.flash = (el, msg) => { if (!el) return; el.textContent = msg; clearTimeout(el._t); el._t = setTimeout(() => { el.textContent = ''; }, 3500); };

// AI text cleaner: markdown and AI artefacts out, Hungarian punctuation in. Runs locally on paste.
(() => {
  const root = document.querySelector('[data-cltool]'); if (!root) return;
  const q = (s) => root.querySelector(s), inp = q('[data-cl-in]'), out = q('[data-cl-out]'), note = q('[data-cl-note]');
  const opt = { mode: 'rich', dash: 'hu' };
  let last = { text: '', html: '' };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const count = (s, re) => (s.match(re) || []).length;
  const inline = (s, rich) => {
    // links, bold, italic, inline code
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, t, u) => (rich ? `<a href="${u}">${t}</a>` : `${t} (${u})`));
    s = s.replace(/`([^`]+)`/g, '$1');
    s = s.replace(/(\*\*|__)(?=\S)(.+?)(?<=\S)\1/g, (m, d, t) => (rich ? `<b>${t}</b>` : t));
    s = s.replace(/(^|[^*\w])\*(?=\S)([^*\n]+?)(?<=\S)\*(?!\*)/g, (m, a, t) => a + (rich ? `<i>${t}</i>` : t));
    s = s.replace(/(^|[^_\w])_(?=\S)([^_\n]+?)(?<=\S)_(?![_\w])/g, (m, a, t) => a + (rich ? `<i>${t}</i>` : t));
    return s;
  };
  const clean = (src) => {
    const stats = {};
    const fix = (key, re, rep) => { const n = count(t, re); if (n) { stats[key] = (stats[key] || 0) + n; t = t.replace(re, rep); } };
    let t = src.replace(/\r\n?/g, '\n');
    fix('láthatatlan karakter', /[​-‍⁠﻿]/g, '');
    t = t.replace(/[  ]/g, ' ');
    if (q('[data-cl-refs]').checked) {
      fix('hivatkozásjel', /:?contentReference\[[^\]]*\](\{[^}]*\})?/g, '');
      fix('hivatkozásjel', /【[^】]*】/g, '');
      fix('hivatkozásjel', /\s?\[\d+(?:[,–-]\s*\d+)*\](?!\()/g, '');
    }
    if (q('[data-cl-emoji]').checked) fix('emoji', /[\p{Extended_Pictographic}]️?\s?/gu, '');
    if (opt.dash === 'hu') fix('gondolatjel', /\s*—\s*/g, ' – ');
    else if (opt.dash === 'comma') fix('gondolatjel', /\s*—\s*/g, ', ');
    if (q('[data-cl-quotes]').checked) fix('idézőjel', /["“”„]([^"“”„\n]{1,300}?)["“”]/g, '„$1”');
    stats['jelölés'] = count(t, /\*\*|__|^#{1,6}\s|^\s*[-*+•]\s|^\s*\|.*\|\s*$/gm);
    const rich = opt.mode === 'rich', lines = t.split('\n'), html = [], plain = [];
    let list = null, table = null;
    const closeList = () => { if (list) { html.push(`<${list.tag}>${list.items.map((x) => `<li>${x}</li>`).join('')}</${list.tag}>`); list = null; } };
    const closeTable = () => { if (table) { html.push('<table>' + table.map((r, i) => '<tr>' + r.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('') + '</tr>').join('') + '</table>'); table = null; } };
    for (const raw of lines) {
      const line = raw.replace(/\s+$/, '');
      let m;
      if (/^\s*\|.*\|\s*$/.test(line)) {
        closeList();
        if (/^\s*\|[\s:|-]+\|\s*$/.test(line)) continue; // separator row
        const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        (table || (table = [])).push(cells.map((c) => inline(esc(c), true)));
        plain.push(cells.map((c) => inline(c, false)).join('\t'));
        continue;
      }
      closeTable();
      if (/^\s*([-*_])\s*\1\s*\1[\s\1]*$/.test(line)) { closeList(); continue; } // horizontal rule
      if ((m = line.match(/^(#{1,6})\s+(.*?)\s*#*$/))) { closeList(); const lv = Math.min(4, m[1].length + 1); html.push(`<h${lv}>${inline(esc(m[2]), true)}</h${lv}>`); plain.push(inline(m[2], false).replace(/<\/?[bi]>/g, '')); continue; }
      if ((m = line.match(/^(\s*)([-*+•]|\d{1,3}[.)])\s+(.*)$/))) {
        const ord = /\d/.test(m[2]), tag = ord ? 'ol' : 'ul';
        if (!list || list.tag !== tag) { closeList(); list = { tag, items: [] }; }
        list.items.push(inline(esc(m[3]), true));
        plain.push((m[1].length >= 2 ? '   ' : '') + (ord ? m[2].replace(')', '.') + ' ' : '– ') + inline(m[3], false));
        continue;
      }
      if ((m = line.match(/^\s*>\s?(.*)$/))) { closeList(); html.push(`<p>${inline(esc(m[1]), true)}</p>`); plain.push(inline(m[1], false)); continue; }
      if (!line.trim()) { closeList(); if (plain.length && plain[plain.length - 1] !== '') plain.push(''); continue; }
      closeList(); html.push(`<p>${inline(esc(line), true)}</p>`); plain.push(inline(line, false));
    }
    closeList(); closeTable();
    if (!stats['jelölés']) delete stats['jelölés'];
    const text = plain.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    return { text, html: html.join('\n'), stats, rich };
  };
  const run = () => {
    const src = inp.value;
    if (!src.trim()) { out.innerHTML = '<p class="cl-empty">Itt jelenik meg a rendbe tett szöveg.</p>'; q('[data-cl-stats]').textContent = ''; last = { text: '', html: '' }; return; }
    const r = clean(src); last = r;
    if (r.rich) out.innerHTML = `<div class="cl-rich">${r.html}</div>`; else { out.innerHTML = ''; const pre = document.createElement('pre'); pre.className = 'cl-plain'; pre.textContent = r.text; out.append(pre); }
    const parts = Object.entries(r.stats).map(([k, n]) => `${n} ${k}`);
    q('[data-cl-stats]').textContent = parts.length ? 'Javítva: ' + parts.join(', ') : 'Nem volt mit javítani';
  };
  const radio = (sel, key) => root.querySelectorAll(sel + ' button').forEach((b) => b.addEventListener('click', () => { opt[key] = b.dataset.v; root.querySelectorAll(sel + ' button').forEach((x) => x.setAttribute('aria-pressed', x === b)); run(); }));
  radio('[data-cl-mode]', 'mode'); radio('[data-cl-dash]', 'dash');
  inp.addEventListener('input', run);
  ['[data-cl-quotes]', '[data-cl-refs]', '[data-cl-emoji]'].forEach((s) => q(s).addEventListener('change', run));
  q('[data-cl-copy]').addEventListener('click', async () => {
    if (!last.text) { AIK.flash(note, 'Előbb illessz be szöveget.'); return; }
    const html = last.rich ? `<div style="font-family:Calibri,Arial,sans-serif">${last.html}</div>` : null;
    const ok = await AIK.copy(last.text, html);
    AIK.flash(note, ok ? (last.rich ? 'Kimásolva formázva. Illeszd be Wordbe vagy e-mailbe.' : 'Kimásolva.') : 'Nem sikerült másolni; jelöld ki és másold kézzel.');
  });
  q('[data-cl-clear]').addEventListener('click', () => { inp.value = ''; run(); inp.focus(); });
})();

// Suno style builder: pick genre, era, mood, tempo, instruments and voice; get an English style line.
(() => {
  const root = document.querySelector('[data-sutool]'); if (!root) return;
  const q = (s) => root.querySelector(s);
  const G = [
    ['genre', 'Műfaj', [['Pop', 'pop'], ['Rock', 'rock'], ['Indie', 'indie'], ['Elektronikus', 'electronic'], ['Hip-hop', 'hip-hop'], ['R&B', 'r&b'], ['Jazz', 'jazz'], ['Folk', 'folk'], ['Country', 'country'], ['Metal', 'metal'], ['Lo-fi', 'lo-fi'], ['Szintipop', 'synth-pop'], ['Disco, funk', 'disco funk'], ['Reggae', 'reggae'], ['Filmzene', 'cinematic score'], ['Klasszikus', 'classical'], ['Magyar népzenei elemek', 'hungarian folk influences']], 2],
    ['era', 'Korszak', [['Mai', 'modern'], ['2010-es évek', '2010s'], ['2000-es évek', '2000s'], ['90-es évek', '90s'], ['80-as évek', '80s'], ['70-es évek', '70s'], ['60-as évek', '60s']]],
    ['mood', 'Hangulat', [['Vidám', 'uplifting'], ['Melankolikus', 'melancholic'], ['Energikus', 'energetic'], ['Nyugodt', 'calm'], ['Romantikus', 'romantic'], ['Sötét', 'dark'], ['Reményteli', 'hopeful'], ['Nosztalgikus', 'nostalgic'], ['Epikus', 'epic'], ['Játékos', 'playful'], ['Álmodozó', 'dreamy']], 2],
    ['tempo', 'Tempó', [['Lassú', 'slow tempo, 70 BPM'], ['Közepes', 'mid-tempo, 95 BPM'], ['Pörgős', 'upbeat, 118 BPM'], ['Gyors', 'fast, 140 BPM'], ['Nagyon gyors', 'very fast, 170 BPM']]],
    ['inst', 'Hangszerek', [['Akusztikus gitár', 'acoustic guitar'], ['Elektromos gitár', 'clean electric guitar'], ['Torzított gitár', 'distorted electric guitar'], ['Zongora', 'piano'], ['Szintetizátor', 'analog synths'], ['Vonósok', 'strings'], ['Rézfúvósok', 'brass section'], ['Basszusgitár', 'bass guitar'], ['Élő dob', 'live drums'], ['Elektronikus dob', 'electronic drums'], ['808 basszus', '808 bass'], ['Hegedű', 'violin'], ['Harmonika', 'accordion'], ['Cimbalom', 'cimbalom'], ['Szaxofon', 'saxophone']], 4],
    ['voice', 'Ének', [['Női ének', 'female vocals'], ['Férfi ének', 'male vocals'], ['Duett', 'male and female duet'], ['Kórus', 'choir vocals'], ['Nincs ének', 'instrumental, no vocals']]],
    ['vstyle', 'Énekstílus', [['Lágy', 'soft'], ['Erőteljes', 'powerful'], ['Rekedtes', 'raspy'], ['Suttogós', 'breathy'], ['Falzett', 'falsetto'], ['Rap', 'rap']]],
    ['prod', 'Hangzás', [['Letisztult stúdió', 'polished studio production'], ['Lo-fi, meleg', 'warm lo-fi texture'], ['Élő, zenekari', 'live band feel'], ['Analóg szalag', 'vintage analog tape sound'], ['Nagy, filmes', 'big cinematic mix'], ['Minimalista', 'minimal arrangement']]],
    ['avoid', 'Kerülendő', [['Torzított gitár', 'distorted guitar'], ['Autotune', 'autotune'], ['Elektronikus dob', 'electronic drums'], ['Hosszú intro', 'long intro'], ['Kiabálós ének', 'screaming vocals'], ['EDM drop', 'edm drop']], 3, 0],
  ];
  const DEF = { genre: [0], era: 0, mood: [0], tempo: 2, inst: [0, 7], voice: 0, vstyle: 0, prod: 0, avoid: [] };
  const st = JSON.parse(JSON.stringify(DEF));
  const pick = (id) => { const g = G.find((x) => x[0] === id), v = st[id]; return Array.isArray(v) ? v.map((i) => g[2][i]) : [g[2][v]]; };
  const render = () => {
    const genre = pick('genre'), mood = pick('mood'), inst = pick('inst'), voice = pick('voice')[0], instr = /instrumental/.test(voice[1]);
    const parts = [
      [pick('era')[0][1] === 'modern' ? '' : pick('era')[0][1], genre.map((x) => x[1]).join(' ')].filter(Boolean).join(' '),
      mood.map((x) => x[1]).join(' and '),
      pick('tempo')[0][1],
      inst.map((x) => x[1]).join(', '),
      instr ? voice[1] : `${pick('vstyle')[0][1]} ${voice[1]}`,
      pick('prod')[0][1],
    ].filter(Boolean);
    const avoid = pick('avoid').filter((a) => !inst.some((i) => i[1].includes(a[1].split(' ')[0]) && a[1] !== 'long intro'));
    let style = parts.join(', ');
    if (avoid.length) style += ', no ' + avoid.map((a) => a[1]).join(', no ');
    q('[data-su-out]').textContent = style;
    const sum = `${genre.map((x) => x[0]).join(' és ')}, ${pick('era')[0][0].toLowerCase()} hangzással; ${mood.map((x) => x[0].toLowerCase()).join(', ')}, ${pick('tempo')[0][0].toLowerCase()} tempó. Hangszerek: ${inst.map((x) => x[0].toLowerCase()).join(', ')}. ${instr ? 'Ének nélkül.' : voice[0] + ', ' + pick('vstyle')[0][0].toLowerCase() + ' előadásban.'} Hangzás: ${pick('prod')[0][0].toLowerCase()}.${avoid.length ? ' Kerülendő: ' + avoid.map((a) => a[0].toLowerCase()).join(', ') + '.' : ''}`;
    q('[data-su-sum]').textContent = sum;
    q('[data-su-struct]').textContent = instr ? '[Intro]\n[Theme]\n[Build]\n[Main Theme]\n[Bridge]\n[Main Theme]\n[Outro]' : '[Intro]\n[Verse 1]\n(első versszak ide)\n[Pre-Chorus]\n[Chorus]\n(refrén ide)\n[Verse 2]\n[Chorus]\n[Bridge]\n[Chorus]\n[Outro]';
  };
  AIK.chips(q('[data-su-groups]'), G, st, render);
  q('[data-su-random]').addEventListener('click', () => { AIK.random(G, st); st.avoid = []; AIK.paint(root, G, st); render(); });
  q('[data-su-reset]').addEventListener('click', () => { Object.assign(st, JSON.parse(JSON.stringify(DEF))); AIK.paint(root, G, st); render(); });
  q('[data-su-copy]').addEventListener('click', async () => AIK.flash(q('[data-su-note]'), (await AIK.copy(q('[data-su-out]').textContent)) ? 'Kimásolva. Illeszd be a Suno Style mezőjébe.' : 'Nem sikerült másolni.'));
  q('[data-su-copy2]').addEventListener('click', async () => AIK.flash(q('[data-su-note]'), (await AIK.copy(q('[data-su-struct]').textContent)) ? 'Szerkezet kimásolva.' : 'Nem sikerült másolni.'));
  render();
})();

// Logo prompt builder: click the brief together, get an image prompt for a simple, original logo.
(() => {
  const root = document.querySelector('[data-lgtool]'); if (!root) return;
  const q = (s) => root.querySelector(s);
  const G = [
    ['ind', 'Iparág', [['Kávézó, étterem', 'café and restaurant', 'kávézó, étterem'], ['Szépség, kozmetika', 'beauty salon', 'szépségszalon'], ['Egészség', 'health clinic', 'egészségügyi szolgáltatás'], ['Építőipar, szerelő', 'construction and repair services', 'építőipari és szerelő szolgáltatás'], ['IT, szoftver', 'software company', 'szoftvercég'], ['Pénzügy, könyvelés', 'accounting firm', 'könyvelőiroda'], ['Oktatás', 'education and tutoring', 'oktatás'], ['Divat', 'fashion brand', 'divatmárka'], ['Sport, fitnesz', 'fitness studio', 'fitneszstúdió'], ['Autó', 'car service', 'autós szolgáltatás'], ['Kisállat', 'pet care', 'kisállatos szolgáltatás'], ['Kézműves, webshop', 'handmade goods shop', 'kézműves webshop'], ['Ingatlan', 'real estate agency', 'ingatlaniroda'], ['Utazás', 'travel agency', 'utazási iroda']]],
    ['type', 'Logó típusa', [['Betűlogó (csak a név)', 'wordmark logo made only of the brand name in distinctive lettering', 'betűlogó, csak a név, jellegzetes betűkkel', true], ['Monogram', 'monogram logo built from the initials', 'monogram a kezdőbetűkből', true], ['Ikon és név', 'combination mark: a simple symbol with the brand name next to it', 'kombinált logó: egyszerű jel, mellette a név', true], ['Csak ikon', 'standalone symbol without any text', 'önálló jel, szöveg nélkül', false], ['Embléma, jelvény', 'emblem badge logo with the name inside the shape', 'embléma, a név a formán belül', true], ['Kabalafigura', 'friendly mascot logo character, simple', 'egyszerű, barátságos kabalafigura', false]]],
    ['style', 'Stílus', [['Minimalista', 'minimalist', 'minimalista'], ['Geometrikus', 'geometric', 'geometrikus'], ['Kézzel rajzolt', 'hand-drawn', 'kézzel rajzolt hatású'], ['Retró', 'retro vintage', 'retró'], ['Elegáns, luxus', 'elegant luxury', 'elegáns, prémium'], ['Játékos', 'playful', 'játékos'], ['Modern technológiai', 'modern tech', 'modern, technológiai'], ['Organikus', 'organic natural', 'organikus, természetes']]],
    ['shape', 'Forma', [['Szabad forma', 'free-form', 'szabad forma'], ['Kör', 'circular', 'kör alakú'], ['Négyzet', 'square', 'négyzetes'], ['Pajzs', 'shield-shaped', 'pajzs alakú'], ['Vízszintes elrendezés', 'horizontal layout', 'vízszintes elrendezésű']]],
    ['col', 'Színek', [['Fekete-fehér', 'black and white only', 'csak fekete és fehér'], ['Narancs és fekete', 'orange and near-black', 'narancs és majdnem fekete'], ['Mélykék', 'deep blue and white', 'mélykék és fehér'], ['Zöld', 'forest green and cream', 'erdőzöld és krémszín'], ['Bordó és arany', 'burgundy and muted gold', 'bordó és tompa arany'], ['Pasztell', 'soft pastel tones', 'lágy pasztell'], ['Élénk', 'bold vibrant colours', 'élénk, merész színek'], ['Szürke árnyalatok', 'shades of grey', 'szürke árnyalatok']]],
    ['mood', 'Hangulat', [['Megbízható', 'trustworthy', 'megbízható'], ['Barátságos', 'friendly', 'barátságos'], ['Prémium', 'premium', 'prémium'], ['Merész', 'bold', 'merész'], ['Nyugodt', 'calm', 'nyugodt'], ['Vidám', 'cheerful', 'vidám'], ['Hagyományos', 'traditional', 'hagyományos'], ['Innovatív', 'innovative', 'innovatív']], 2],
    ['out', 'Mit kérsz?', [['Egy logót', 'a single logo', 'egyetlen logó'], ['Négy változatot', 'four different logo concepts on one sheet, numbered 1 to 4', 'négy különböző logóötlet egy lapon, 1-től 4-ig számozva']]],
  ];
  const st = { ind: 0, type: 2, style: 0, shape: 0, col: 1, mood: [0, 1], out: 1 }; let tab = 'en';
  const o = (id) => { const g = G.find((x) => x[0] === id), v = st[id]; return Array.isArray(v) ? v.map((i) => g[2][i]) : g[2][v]; };
  const render = () => {
    const name = q('[data-lg-name]').value.trim().replace(/["“”„]/g, ''), type = o('type'), withText = type[3] && name, mood = o('mood');
    const en = `Design ${o('out')[1]} for a ${o('ind')[1]}${name ? ` called "${name}"` : ''}. Logo type: ${type[1]}${withText ? `, the text reads exactly "${name}" in clean, correctly spelled lettering` : ''}. Style: ${o('style')[1]}, ${o('shape')[1]}. Colours: ${o('col')[1]}. The logo should feel ${mood.map((m) => m[1]).join(' and ')}. Flat vector style, simple bold shapes, strong silhouette, generous spacing; it must stay recognisable at small sizes and in a single colour. Plain white background, centred, no mockup, no 3D, no photorealism, no extra text or taglines. Original design only: it must not resemble any existing brand, logo or trademark.`;
    const hu = `Tervezz ${o('out')[2]} egy ${o('ind')[2]} számára${name ? `, a neve „${name}”` : ''}. Logó típusa: ${type[2]}${withText ? `; a szöveg pontosan így szerepeljen, helyesen írva: „${name}”` : ''}. Stílus: ${o('style')[2]}, ${o('shape')[2]}. Színek: ${o('col')[2]}. A logó hasson ${mood.map((m) => m[2]).join(' és ')} benyomást keltőnek. Lapos, vektoros stílus, egyszerű, erős formák, jól felismerhető sziluett, levegős elrendezés; kicsiben és egyszínűen is felismerhető maradjon. Sima fehér háttér, középre igazítva, látványterv (mockup), 3D és fotórealisztikus hatás nélkül, további szöveg vagy szlogen nélkül. Csak eredeti terv készüljön, ne hasonlítson létező márkára, logóra vagy védjegyre.`;
    q('[data-lg-out]').textContent = tab === 'en' ? en : hu;
    root.querySelectorAll('[data-lg-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.lgTab === tab));
    const tips = [];
    if (type[3] && !name) tips.push('Ehhez a logótípushoz név is kell: írd be fent, vagy válassz „Csak ikon” típust.');
    if (withText) tips.push('A képgenerátorok gyakran elírják a feliratot. Ha hibás, kérd ugyanezt szöveg nélkül, és a nevet utólag írd mellé egy szerkesztőben.');
    tips.push('A legjobb ötletet töltsd vissza a képgenerátorba, és kérj belőle fekete-fehér és nagyon kicsi változatot: így látod, kibírja-e a használatot.');
    tips.push('Az angol prompt a legtöbb képgenerátorban pontosabb eredményt ad.');
    q('[data-lg-tips]').innerHTML = tips.map((t) => `<li>${t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</li>`).join('');
  };
  AIK.chips(q('[data-lg-groups]'), G, st, render);
  q('[data-lg-name]').addEventListener('input', render);
  root.querySelectorAll('[data-lg-tab]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.lgTab; render(); }));
  q('[data-lg-random]').addEventListener('click', () => { AIK.random(G, st); AIK.paint(root, G, st); render(); });
  q('[data-lg-copy]').addEventListener('click', async () => AIK.flash(q('[data-lg-note]'), (await AIK.copy(q('[data-lg-out]').textContent)) ? 'Kimásolva. Illeszd be a képgenerátorba.' : 'Nem sikerült másolni.'));
  render();
})();

// Colour palette generator: five harmonious colours, lockable, with contrast hints and exports.
(() => {
  const root = document.querySelector('[data-pltool]'); if (!root) return;
  const q = (s) => root.querySelector(s), note = q('[data-pl-note]');
  const HARM = [['analog', 'Analóg'], ['comp', 'Komplementer'], ['triad', 'Triád'], ['split', 'Osztott komplementer'], ['mono', 'Monokróm'], ['rand', 'Véletlen']];
  let harm = 'analog';
  const cols = Array.from({ length: 5 }, () => ({ h: 0, s: 0, l: 0, lock: false }));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a), wrap = (h) => ((h % 360) + 360) % 360;
  const hsl2hex = (h, s, l) => { s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return '#' + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase(); };
  const hex2hsl = (hex) => { let [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return { h, s: s * 100, l: l * 100 }; };
  const lum = (hex) => { const c = [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  let base = hex2hsl(q('[data-pl-base]').value);
  const gen = (fresh) => {
    if (fresh) base = { h: rnd(0, 360), s: rnd(45, 85), l: rnd(42, 60) };
    const b = base, S = clamp(b.s, 25, 95);
    const plan = {
      analog: [[-40, -12, -22], [-20, -4, -8], [0, 0, 0], [20, -6, 12], [40, -14, 26]],
      comp: [[0, 0, -26], [0, 0, 0], [0, -30, 34], [180, -6, 0], [180, -10, -22]],
      triad: [[0, 0, 0], [120, -8, 4], [240, -8, -4], [0, -40, 36], [0, -10, -30]],
      split: [[0, 0, 0], [150, -6, 2], [210, -6, -2], [0, -35, 34], [0, -5, -28]],
      mono: [[0, 0, -34], [0, 0, -16], [0, 0, 0], [0, -10, 18], [0, -25, 34]],
    }[harm];
    cols.forEach((c, i) => {
      if (c.lock) return;
      if (harm === 'rand') { c.h = rnd(0, 360); c.s = rnd(35, 85); c.l = rnd(20, 85); return; }
      const [dh, ds, dl] = plan[i]; c.h = wrap(b.h + dh + rnd(-4, 4)); c.s = clamp(S + ds + rnd(-5, 5), 8, 96); c.l = clamp(b.l + dl + rnd(-3, 3), 8, 94);
    });
    paint();
  };
  const hexes = () => cols.map((c) => hsl2hex(c.h, c.s, c.l));
  const paint = () => {
    const box = q('[data-pl-sw]'); box.innerHTML = '';
    hexes().forEach((hex, i) => {
      const wr = ratio(hex, '#FFFFFF'), br = ratio(hex, '#000000'), ink = wr >= br ? '#FFFFFF' : '#000000', best = Math.max(wr, br);
      const el = document.createElement('div'); el.className = 'pl-sw'; el.style.background = hex; el.style.color = ink;
      el.innerHTML = `<button type="button" class="pl-lock" aria-pressed="${cols[i].lock}" aria-label="${cols[i].lock ? 'Feloldás' : 'Rögzítés'}" title="${cols[i].lock ? 'Rögzítve' : 'Rögzítés'}">${cols[i].lock ? '🔒' : '🔓'}</button><button type="button" class="pl-hex" title="Másolás">${hex}</button><span class="pl-rgb">${['R', 'G', 'B'].map((k, j) => k + ' ' + parseInt(hex.slice(1 + j * 2, 3 + j * 2), 16)).join(' · ')}</span><span class="pl-ct">${ink === '#FFFFFF' ? 'Fehér' : 'Fekete'} szöveg ${best.toFixed(1).replace('.', ',')}:1${best >= 4.5 ? ' ✓' : ''}</span>`;
      el.querySelector('.pl-lock').addEventListener('click', () => { cols[i].lock = !cols[i].lock; paint(); });
      el.querySelector('.pl-hex').addEventListener('click', async () => AIK.flash(note, (await AIK.copy(hex)) ? hex + ' kimásolva.' : 'Nem sikerült másolni.'));
      box.append(el);
    });
    const sorted = [...hexes()].sort((a, b) => lum(a) - lum(b));
    q('[data-pl-bg]').href = '/hatter-generator/?c=' + [sorted[0], sorted[2], sorted[3], sorted[4]].map((h) => h.slice(1)).join(',');
  };
  const hb = q('[data-pl-harm]');
  HARM.forEach(([id, name]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.setAttribute('aria-pressed', id === harm); b.addEventListener('click', () => { harm = id; hb.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); gen(false); }); hb.append(b); });
  q('[data-pl-base]').addEventListener('input', (e) => { base = hex2hsl(e.target.value); gen(false); });
  q('[data-pl-new]').addEventListener('click', () => gen(true));
  document.addEventListener('keydown', (e) => { if (e.code === 'Space' && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName)) { e.preventDefault(); gen(true); } });
  q('[data-pl-css]').addEventListener('click', async () => AIK.flash(note, (await AIK.copy(':root {\n' + hexes().map((h, i) => `  --szin-${i + 1}: ${h};`).join('\n') + '\n}')) ? 'CSS-változók kimásolva.' : 'Nem sikerült másolni.'));
  q('[data-pl-list]').addEventListener('click', async () => AIK.flash(note, (await AIK.copy(hexes().join(', '))) ? 'Színkódok kimásolva.' : 'Nem sikerült másolni.'));
  q('[data-pl-prompt]').addEventListener('click', async () => AIK.flash(note, (await AIK.copy('Use only this colour palette: ' + hexes().join(', ') + '.')) ? 'Promptsor kimásolva, tedd a képprompt végére.' : 'Nem sikerült másolni.'));
  // A színpaletta-ötletek oldaláról érkező paletta (?c=hex,hex): az első öt szín rögzítve indul.
  let fromLink = null;
  try { const c = new URLSearchParams(location.search).get('c'); if (c) { const list = c.split(',').filter((x) => /^[0-9a-fA-F]{6}$/.test(x)).slice(0, 5); if (list.length >= 2) fromLink = list; } } catch (e) { /* nincs paletta a linkben */ }
  if (fromLink) { fromLink.forEach((h, i) => { Object.assign(cols[i], hex2hsl('#' + h), { lock: true }); }); gen(false); AIK.flash(note, 'A paletta színei rögzítve. Oldd fel, amelyiket cserélnéd.'); } else gen(false);
})();

// Színpaletta-ötletek: szűrés felhasználás és keresés szerint, sötét/világos előnézet, másolás.
(() => {
  const root = document.querySelector('[data-pp]'); if (!root) return;
  const note = root.querySelector('[data-pp-note]'), count = root.querySelector('[data-pp-count]'), empty = root.querySelector('[data-pp-empty]');
  const cards = [...root.querySelectorAll('[data-pp-card]')], groups = [...root.querySelectorAll('[data-pp-group]')];
  const st = { cat: '', mode: 'dark', q: '' };
  const press = (sel, val, key) => root.querySelectorAll(sel).forEach((b) => b.setAttribute('aria-pressed', b.dataset[key] === val ? 'true' : 'false'));
  const apply = () => {
    root.classList.toggle('is-light', st.mode === 'light');
    const q = st.q.toLowerCase().replace(/#/g, '').trim();
    let n = 0;
    groups.forEach((g) => {
      let m = 0;
      g.querySelectorAll('[data-pp-card]').forEach((c) => {
        const ok = (!st.cat || g.dataset.ppGroup === st.cat) && (st.mode === 'dark' || c.dataset.light === '1') && (!q || c.dataset.name.includes(q) || c.dataset.hex.includes(q));
        c.hidden = !ok; if (ok) m++;
      });
      g.hidden = !m; n += m;
    });
    empty.hidden = n > 0;
    count.textContent = n + ' paletta' + (st.mode === 'light' ? ', csak a világos alapra is jók' : '');
  };
  root.querySelectorAll('[data-pp-cat]').forEach((b) => b.addEventListener('click', () => { st.cat = b.dataset.ppCat; press('[data-pp-cat]', st.cat, 'ppCat'); apply(); }));
  root.querySelectorAll('[data-pp-mode]').forEach((b) => b.addEventListener('click', () => { st.mode = b.dataset.ppMode; press('[data-pp-mode]', st.mode, 'ppMode'); apply(); }));
  root.querySelector('[data-pp-q]').addEventListener('input', (e) => { st.q = e.target.value; apply(); });
  const say = async (text, ok) => AIK.flash(note, (await AIK.copy(text)) ? ok : 'Nem sikerült másolni.');
  root.addEventListener('click', (e) => {
    const h = e.target.closest('[data-pp-hex]'); if (h) return say(h.dataset.ppHex, h.dataset.ppHex + ' kimásolva.');
    const c = e.target.closest('[data-pp-css]'); if (c) return say(':root {\n' + c.dataset.ppCss.split(',').map((x, i) => `  --szin-${i + 1}: #${x};`).join('\n') + '\n}', 'CSS-változók kimásolva.');
    const p = e.target.closest('[data-pp-prompt]');
    if (p) { const list = p.dataset.ppPrompt.split(',').map((x) => '#' + x).join(', '); return say(`Use only this colour palette: ${list}. Background #${p.dataset.bg}${p.dataset.acc ? `, accent #${p.dataset.acc}` : ''}.`, 'Promptsor kimásolva, tedd a képprompt végére.'); }
  });
  apply();
})();

// QR code generator: static codes (the payload itself, no redirect). One SVG builder is the single source of the
// picture; the preview canvas and the PNG download are that SVG drawn onto a canvas, so the outputs cannot differ.
// The encoder (qrcode-generator, MIT) is loaded only on this page. Centre icons: Feather (MIT).
(() => {
  const root = document.querySelector('[data-qrtool]'); if (!root) return;
  const q = (s) => root.querySelector(s), cv = q('[data-qr-canvas]'), warn = q('[data-qr-warn]'), info = q('[data-qr-info]'), box = q('[data-qr-fields]');
  const TYPES = [
    ['Link', [['url', 'Webcím', 'url', 'https://aizone.hu/']]],
    ['Szöveg', [['text', 'Szöveg', 'area', '']]],
    ['Wi-Fi', [['ssid', 'Hálózat neve', 'text', ''], ['pass', 'Jelszó', 'text', ''], ['enc', 'Titkosítás', 'select', 'WPA', [['WPA', 'WPA/WPA2/WPA3'], ['WEP', 'WEP'], ['nopass', 'Nincs jelszó']]]]],
    ['Névjegy', [['vn', 'Név', 'text', ''], ['vt', 'Telefonszám', 'tel', ''], ['ve', 'E-mail-cím', 'email', ''], ['vo', 'Cég (nem kötelező)', 'text', ''], ['vu', 'Weboldal (nem kötelező)', 'url', '']]],
    ['E-mail', [['to', 'E-mail-cím', 'email', ''], ['subject', 'Tárgy (nem kötelező)', 'text', '']]],
    ['Telefon', [['tel', 'Telefonszám', 'tel', '+36']]],
    ['SMS', [['sn', 'Telefonszám', 'tel', '+36'], ['sm', 'Üzenet (nem kötelező)', 'text', '']]],
    ['WhatsApp', [['wn', 'Telefonszám országkóddal', 'tel', '+36'], ['wm', 'Előre megírt üzenet (nem kötelező)', 'text', '']]],
    ['Helyszín', [['loc', 'Cím vagy hely neve', 'text', '']]],
  ];
  const SHAPES = ['Négyzetes', 'Lekerekített', 'Pöttyös', 'Összefolyó', 'Csíkos'], EYES = ['Szögletes', 'Lekerekített', 'Kör', 'Levél'];
  const GRADS = ['Egyszínű', 'Átlós átmenet', 'Körkörös átmenet'], FRAMES = ['Nincs', 'Felirat', 'Szalag alul', 'Szalag felül', 'Keret'], CENTERS = ['Üres', 'Ikon', 'Szöveg'];
  const C = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const ICONS = [
    ['Wi-Fi', 'M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0' + C(12, 20, 0.6)],
    ['Link', 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'],
    ['Földgömb', C(12, 12, 10) + 'M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'],
    ['Levél', 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6'],
    ['Telefon', 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'],
    ['Személy', 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' + C(12, 7, 4)],
    ['Hely', 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' + C(12, 10, 3)],
    ['Étlap', 'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7'],
    ['Kosár', 'M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6' + C(9, 21, 1) + C(20, 21, 1)],
    ['Kamera', 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z' + C(12, 13, 4)],
    ['Szív', 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'],
    ['Csillag', 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'],
  ];
  const BASE = { fg: '#121214', fg2: '#EC5800', grad: 0, bg: '#FFFFFF', transparent: false, eyeOwn: false, eyeColor: '#EC5800', shape: 0, eye: 0, center: 0, icon: 0, ctext: '', frame: 0, caption: '' };
  const STYLES = [
    ['Klasszikus', {}],
    ['AIZone', { shape: 1, eye: 1, eyeOwn: true, eyeColor: '#EC5800' }],
    ['Narancs', { shape: 2, eye: 2, grad: 1, fg: '#D94E00', fg2: '#8F1D00', bg: '#FFF8F2' }],
    ['Óceán', { shape: 3, eye: 1, grad: 1, fg: '#0B4F8A', fg2: '#0A7F86', bg: '#F3F8FC' }],
    ['Erdő', { shape: 4, eye: 3, fg: '#14532D', bg: '#F2F8F3', eyeOwn: true, eyeColor: '#3F7D20' }],
    ['Naplemente', { shape: 2, eye: 2, grad: 2, fg: '#C0266B', fg2: '#5B21B6', bg: '#FFFFFF' }],
    ['Kávézó', { shape: 3, eye: 3, fg: '#4A2C17', bg: '#FBF5EC', frame: 2, caption: 'Wi-Fi', center: 1, icon: 0 }],
    ['Bordó', { shape: 0, eye: 3, fg: '#6B1028', bg: '#FBF3F5', frame: 4, caption: 'Olvasd be!' }],
    ['Éjkék', { shape: 1, eye: 2, fg: '#172554', bg: '#EEF2FF', eyeOwn: true, eyeColor: '#1D4ED8', frame: 3, caption: 'Olvasd be!' }],
    ['Menta', { shape: 2, eye: 1, grad: 1, fg: '#0F766E', fg2: '#155E75', bg: '#F0FDFA', center: 1, icon: 10 }],
  ];
  const st = { type: 0, vals: {}, ...BASE };
  const esc = (s) => String(s).replace(/([\;,:"])/g, '\\$1'), digits = (s) => String(s || '').replace(/[^\d+]/g, '');
  const payload = () => {
    const v = st.vals, t = TYPES[st.type][0];
    if (t === 'Link') { const u = (v.url || '').trim(); return u && !/^[a-z][a-z0-9+.-]*:/i.test(u) ? 'https://' + u : u; }
    if (t === 'Szöveg') return v.text || '';
    if (t === 'Wi-Fi') return v.ssid ? `WIFI:T:${v.enc || 'WPA'};S:${esc(v.ssid)};${(v.enc || 'WPA') === 'nopass' ? '' : 'P:' + esc(v.pass || '') + ';'};` : '';
    if (t === 'Névjegy') { if (!(v.vn || '').trim()) return ''; const n = v.vn.trim(), l = ['BEGIN:VCARD', 'VERSION:3.0', 'N:' + esc(n) + ';;;;', 'FN:' + esc(n)]; if (v.vo) l.push('ORG:' + esc(v.vo)); if (digits(v.vt).length > 3) l.push('TEL;TYPE=CELL:' + digits(v.vt)); if (v.ve) l.push('EMAIL:' + v.ve.trim()); if (v.vu) l.push('URL:' + v.vu.trim()); l.push('END:VCARD'); return l.join('\n'); }
    if (t === 'E-mail') return v.to ? 'mailto:' + v.to.trim() + (v.subject ? '?subject=' + encodeURIComponent(v.subject) : '') : '';
    if (t === 'Telefon') return digits(v.tel).length > 3 ? 'tel:' + digits(v.tel) : '';
    if (t === 'SMS') return digits(v.sn).length > 3 ? 'SMSTO:' + digits(v.sn) + ':' + (v.sm || '') : '';
    if (t === 'WhatsApp') { const d = digits(v.wn).replace(/\+/g, ''); return d.length > 5 ? 'https://wa.me/' + d + (v.wm ? '?text=' + encodeURIComponent(v.wm) : '') : ''; }
    return (v.loc || '').trim() ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v.loc.trim()) : '';
  };
  const f = (x) => +x.toFixed(2), xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  // Rounded rectangle with a radius per corner (tl, tr, br, bl).
  const rect4 = (x, y, w, h, r) => { const [a, b, c, d] = r; return `M${f(x + a)} ${f(y)}H${f(x + w - b)}${b ? `A${b} ${b} 0 0 1 ${f(x + w)} ${f(y + b)}` : ''}V${f(y + h - c)}${c ? `A${c} ${c} 0 0 1 ${f(x + w - c)} ${f(y + h)}` : ''}H${f(x + d)}${d ? `A${d} ${d} 0 0 1 ${f(x)} ${f(y + h - d)}` : ''}V${f(y + a)}${a ? `A${a} ${a} 0 0 1 ${f(x + a)} ${f(y)}` : ''}Z`; };
  const rr = (x, y, w, h, r) => rect4(x, y, w, h, [r, r, r, r]);
  const render = (g, o) => {
    const n = g.getModuleCount(), U = 10, M = 4, Q = (n + M * 2) * U, cap = (o.caption || '').trim() || 'Olvasd be!';
    const bandH = o.frame === 2 || o.frame === 3 ? Q * 0.17 : 0, capH = o.frame === 1 || o.frame === 4 ? Q * 0.13 : 0, bd = o.frame === 4 ? Q * 0.035 : 0;
    const W = Q + bd * 2, H = Q + bd * 2 + bandH + capH, ox = bd + M * U, oy = bd + (o.frame === 3 ? bandH : 0) + M * U, qx = bd, qy = oy - M * U;
    let k = 0, c0 = 0; if (o.center) { k = Math.max(5, Math.round(n * 0.26)); if (k % 2 === 0) k++; c0 = (n - k) / 2; }
    const eyeAt = (x, y) => x < 7 && y < 7 || x >= n - 7 && y < 7 || x < 7 && y >= n - 7;
    const dark = (x, y) => x >= 0 && y >= 0 && x < n && y < n && g.isDark(y, x) && !eyeAt(x, y) && !(k && x >= c0 && x < c0 + k && y >= c0 && y < c0 + k);
    let d = '';
    if (o.shape === 4) { for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (dark(x, y)) { let e = y; while (dark(x, e + 1)) e++; d += rr(ox + x * U + 1, oy + y * U + 0.4, 8, (e - y + 1) * U - 0.8, 4); y = e; } }
    else for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (!dark(x, y)) continue; const X = ox + x * U, Y = oy + y * U;
      if (o.shape === 0) d += `M${X} ${Y}h${U}v${U}h-${U}z`;
      else if (o.shape === 1) d += rr(X + 0.4, Y + 0.4, 9.2, 9.2, 3);
      else if (o.shape === 2) d += C(X + 5, Y + 5, 4.6);
      else { const u = dark(x, y - 1), dn = dark(x, y + 1), l = dark(x - 1, y), r = dark(x + 1, y); d += rect4(X - 0.05, Y - 0.05, U + 0.1, U + 0.1, [!u && !l ? 5 : 0, !u && !r ? 5 : 0, !dn && !r ? 5 : 0, !dn && !l ? 5 : 0]); }
    }
    let eyes = '';
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(([ex, ey]) => {
      const X = ox + ex * U, Y = oy + ey * U;
      if (o.eye === 0) eyes += rr(X, Y, 70, 70, 0) + rr(X + 10, Y + 10, 50, 50, 0) + rr(X + 20, Y + 20, 30, 30, 0);
      else if (o.eye === 1) eyes += rr(X, Y, 70, 70, 20) + rr(X + 10, Y + 10, 50, 50, 11) + rr(X + 20, Y + 20, 30, 30, 9);
      else if (o.eye === 2) eyes += C(X + 35, Y + 35, 35) + C(X + 35, Y + 35, 25) + C(X + 35, Y + 35, 15);
      else eyes += rect4(X, Y, 70, 70, [26, 3, 26, 3]) + rect4(X + 10, Y + 10, 50, 50, [17, 2, 17, 2]) + rect4(X + 20, Y + 20, 30, 30, [11, 2, 11, 2]);
    });
    const paint = o.grad ? 'url(#qg)' : o.fg, eyePaint = o.eyeOwn ? o.eyeColor : paint, bg = o.transparent ? null : o.bg, rad = o.frame >= 2 ? Q * 0.05 : 0;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(W)} ${f(H)}" width="${f(W)}" height="${f(H)}">`;
    s += '<defs>' + (o.grad === 1 ? `<linearGradient id="qg" gradientUnits="userSpaceOnUse" x1="${f(qx)}" y1="${f(qy)}" x2="${f(qx + Q)}" y2="${f(qy + Q)}"><stop offset="0" stop-color="${o.fg}"/><stop offset="1" stop-color="${o.fg2}"/></linearGradient>` : o.grad === 2 ? `<radialGradient id="qg" gradientUnits="userSpaceOnUse" cx="${f(qx + Q / 2)}" cy="${f(qy + Q / 2)}" r="${f(Q * 0.62)}"><stop offset="0" stop-color="${o.fg}"/><stop offset="1" stop-color="${o.fg2}"/></radialGradient>` : '') + (rad ? `<clipPath id="qc"><rect width="${f(W)}" height="${f(H)}" rx="${f(rad)}"/></clipPath>` : '') + '</defs>';
    s += rad ? '<g clip-path="url(#qc)">' : '<g>';
    if (bg) s += `<rect width="${f(W)}" height="${f(H)}" fill="${bg}"${o.frame === 4 ? ` rx="${f(Q * 0.06)}"` : ''}/>`;
    if (o.frame === 4) s += `<rect x="${f(bd * 0.45)}" y="${f(bd * 0.45)}" width="${f(W - bd * 0.9)}" height="${f(H - bd * 0.9)}" rx="${f(Q * 0.05)}" fill="none" stroke="${o.fg}" stroke-width="${f(bd * 0.6)}"/>`;
    s += `<path d="${d}" fill="${paint}"${o.shape === 0 ? ' shape-rendering="crispEdges"' : ''}/><path d="${eyes}" fill="${eyePaint}" fill-rule="evenodd"/>`;
    if (k) {
      const bx = ox + c0 * U, by = oy + c0 * U, bw = k * U, ic = bw * 0.6;
      if (bg) s += `<rect x="${f(bx + 3)}" y="${f(by + 3)}" width="${f(bw - 6)}" height="${f(bw - 6)}" rx="${f(bw * 0.2)}" fill="${bg}"/>`;
      if (o.center === 1) s += `<g transform="translate(${f(bx + (bw - ic) / 2)} ${f(by + (bw - ic) / 2)}) scale(${f(ic / 24)})" fill="none" stroke="${o.fg}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[o.icon][1]}"/></g>`;
      else { const t = (o.ctext || '').trim().slice(0, 4) || 'AI'; s += `<text x="${f(bx + bw / 2)}" y="${f(by + bw / 2)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${f(Math.min(bw * 0.52, bw * 0.86 / (t.length * 0.62)))}" fill="${o.fg}">${xml(t)}</text>`; }
    }
    const fit = (h, w) => f(Math.min(h * 0.5, w * 0.9 / (cap.length * 0.56)));
    if (bandH) { const y = o.frame === 3 ? 0 : H - bandH; s += `<rect x="0" y="${f(y)}" width="${f(W)}" height="${f(bandH)}" fill="${o.fg}"/><text x="${f(W / 2)}" y="${f(y + bandH / 2)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${fit(bandH, W)}" fill="${o.bg}">${xml(cap)}</text>`; }
    if (capH) s += `<text x="${f(W / 2)}" y="${f(qy + Q + capH * 0.36)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${fit(capH, W)}" fill="${o.fg}">${xml(cap)}</text>`;
    return { svg: s + '</g></svg>', W, H, n };
  };
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const toCanvas = (canvas, pic, S) => new Promise((ok) => { const im = new Image(); im.onload = () => { canvas.width = S; canvas.height = Math.round(S * pic.H / pic.W); const c = canvas.getContext('2d'); c.clearRect(0, 0, canvas.width, canvas.height); c.drawImage(im, 0, 0, canvas.width, canvas.height); ok(canvas); }; im.onerror = () => ok(canvas); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(pic.svg); });
  let qr = null, pic = null, eccUsed = 'M';
  const build = () => {
    const data = payload(); qr = null;
    if (!data) return 'Írd be, mit tartalmazzon a kód.';
    eccUsed = st.center ? 'H' : q('[data-qr-ecc]').value;
    try { const g = window.qrcode(0, eccUsed); g.addData(data, 'Byte'); g.make(); qr = g; } catch (e) { return 'Ez túl hosszú egy QR-kódhoz. Rövidítsd a szöveget' + (st.center ? ', vagy vedd ki a középső ikont.' : ', vagy válassz alacsonyabb hibatűrést.'); }
    return '';
  };
  const draw = () => {
    const err = build(), msgs = [];
    root.classList.toggle('is-empty', !qr);
    if (!qr) { pic = null; const c = cv.getContext('2d'); cv.width = 840; cv.height = 840; c.clearRect(0, 0, 840, 840); info.textContent = ''; warn.hidden = false; warn.textContent = err; return; }
    pic = render(qr, st); toCanvas(cv, pic, 840);
    const bgL = lum(st.transparent ? '#FFFFFF' : st.bg), cols = [st.fg].concat(st.grad ? [st.fg2] : [], st.eyeOwn ? [st.eyeColor] : []);
    const worst = Math.min(...cols.map((h) => { const a = lum(h); return a > bgL ? 0 : (bgL + 0.05) / (a + 0.05); }));
    if (worst === 0) msgs.push('Valamelyik kódszín világosabb a háttérnél: a fordított színű kódot sok telefon nem olvassa be.');
    else if (worst < 4) msgs.push('Kevés a kontraszt a kód és a háttér között. Válassz sötétebb kódszínt vagy világosabb hátteret.');
    if (st.transparent) msgs.push('Átlátszó háttérnél a kód csak világos felületen olvasható.');
    if (pic.n > 57) msgs.push('Sűrű a minta, mert hosszú a tartalom. Kis méretben nehezen olvasható, rövidítsd, ha tudod.');
    warn.hidden = !msgs.length; warn.textContent = msgs.join(' ');
    info.textContent = `${pic.n} × ${pic.n} modul` + (st.center ? ', legmagasabb hibatűrés a középső elem miatt' : '');
  };
  const fields = () => {
    box.innerHTML = '<legend>' + TYPES[st.type][0] + '</legend>';
    TYPES[st.type][1].forEach(([id, label, kind, def, opts]) => {
      if (st.vals[id] === undefined) st.vals[id] = def;
      const l = document.createElement('label'); l.className = 'qr-field'; l.innerHTML = `<span>${label}</span>`;
      let el;
      if (kind === 'area') { el = document.createElement('textarea'); el.rows = 4; el.maxLength = 900; }
      else if (kind === 'select') { el = document.createElement('select'); opts.forEach(([v, t]) => { const o = document.createElement('option'); o.value = v; o.textContent = t; el.append(o); }); }
      else { el = document.createElement('input'); el.type = kind; el.maxLength = 600; el.autocomplete = 'off'; el.spellcheck = false; }
      el.className = 'qr-input'; el.value = st.vals[id];
      el.addEventListener('input', () => { st.vals[id] = el.value; draw(); });
      l.append(el); box.append(l);
    });
  };
  const syncs = [];
  const chips = (sel, labels, key, after) => { const el = q(sel); labels.forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.addEventListener('click', () => { st[key] = i; if (after) after(); sync(); draw(); }); el.append(b); }); syncs.push(() => el.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', st[key] === i))); };
  const bind = (sel, key, kind) => { const el = q(sel); el.addEventListener('input', () => { st[key] = kind === 'check' ? el.checked : el.value; sync(); draw(); }); syncs.push(() => { if (kind === 'check') el.checked = st[key]; else if (el.value !== st[key]) el.value = st[key]; }); };
  const sync = () => {
    syncs.forEach((fn) => fn());
    q('[data-qr-fg2-wrap]').hidden = !st.grad; q('[data-qr-eyecolor-wrap]').hidden = !st.eyeOwn;
    q('[data-qr-icons]').hidden = st.center !== 1; q('[data-qr-ctext-wrap]').hidden = st.center !== 2; q('[data-qr-caption-wrap]').hidden = !st.frame;
    q('[data-qr-ecc]').disabled = !!st.center;
  };
  const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  const png = (S) => toCanvas(document.createElement('canvas'), pic, S).then((c) => new Promise((ok) => c.toBlob(ok, 'image/png')));
  const start = () => {
    window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8'];
    chips('[data-qr-types]', TYPES.map((t) => t[0]), 'type', fields);
    chips('[data-qr-grads]', GRADS, 'grad'); chips('[data-qr-shapes]', SHAPES, 'shape'); chips('[data-qr-eyes]', EYES, 'eye'); chips('[data-qr-centers]', CENTERS, 'center'); chips('[data-qr-frames]', FRAMES, 'frame');
    bind('[data-qr-fg]', 'fg'); bind('[data-qr-fg2]', 'fg2'); bind('[data-qr-bg]', 'bg'); bind('[data-qr-eyecolor]', 'eyeColor'); bind('[data-qr-transparent]', 'transparent', 'check'); bind('[data-qr-eyeown]', 'eyeOwn', 'check'); bind('[data-qr-caption]', 'caption'); bind('[data-qr-ctext]', 'ctext');
    q('[data-qr-ecc]').addEventListener('input', draw);
    const icons = q('[data-qr-icons]');
    ICONS.forEach(([name, path], i) => { const b = document.createElement('button'); b.type = 'button'; b.title = name; b.setAttribute('aria-label', name); b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`; b.addEventListener('click', () => { st.icon = i; sync(); draw(); }); icons.append(b); });
    syncs.push(() => icons.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', st.icon === i)));
    // Ready-made styles: each thumbnail is the same renderer on a fixed sample code.
    const sample = window.qrcode(0, 'H'); sample.addData('https://aizone.hu/', 'Byte'); sample.make();
    const strip = q('[data-qr-styles]');
    STYLES.forEach(([name, o]) => { const b = document.createElement('button'); b.type = 'button'; const p = render(sample, { ...BASE, ...o }); b.innerHTML = `<img alt="" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(p.svg)}"><span>${name}</span>`; b.addEventListener('click', () => { Object.assign(st, BASE, o); sync(); draw(); }); strip.append(b); });
    q('[data-qr-png]').addEventListener('click', () => { if (pic) png(+q('[data-qr-size]').value).then((b) => save(b, 'aizone-qr-kod.png')); });
    q('[data-qr-svg]').addEventListener('click', () => { if (pic) save(new Blob([pic.svg], { type: 'image/svg+xml' }), 'aizone-qr-kod.svg'); });
    q('[data-qr-copy]').addEventListener('click', () => { if (!pic) return; png(1024).then(async (b) => { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]); AIK.flash(info, 'Kép kimásolva.'); } catch (e) { AIK.flash(info, 'A böngésző nem engedi a másolást, töltsd le PNG-ben.'); } setTimeout(draw, 3600); }); });
    fields(); sync(); draw();
  };
  if (window.qrcode) start();
  else { const s = document.createElement('script'); s.src = '/assets/qrcode.js'; s.onload = start; s.onerror = () => { warn.hidden = false; warn.textContent = 'A QR-kód készítő nem töltődött be. Frissítsd az oldalt.'; }; document.head.append(s); }
})();

/* Geekzone: húszoldalú kocka a nyitópanelen, kockadobó, névgenerátor, küldetésötlet. Minden a böngészőben fut. */
(function () {
  const rnd = (n) => { const a = new Uint32Array(1); (window.crypto || window.msCrypto).getRandomValues(a); return a[0] % n; };
  const pick = (arr) => arr[rnd(arr.length)];
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const put = async (text) => { try { await navigator.clipboard.writeText(text); return true; } catch (e) { const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { ok = false; } ta.remove(); return ok; } };
  const chips = (box, items, onPick) => {
    items.forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = it.label; b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', () => { box.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); onPick(it); }); box.append(b); });
  };

  const hero = document.querySelector('[data-gz-d20]');
  if (hero) {
    const btn = hero.querySelector('[data-gz-d20-btn]'), num = hero.querySelector('[data-gz-d20-n]'), say = hero.querySelector('[data-gz-d20-say]');
    const line = (n) => n === 20 ? 'Kritikus találat. Ma minden prompt sikerül.' : n === 1 ? 'Kritikus hiba. Dobj újra, senki nem látta.' : n >= 15 ? 'Szép dobás.' : n >= 8 ? 'Átlagos dobás, megteszi.' : 'Gyenge dobás. A kocka ma nem a barátod.';
    btn.addEventListener('click', () => {
      const n = rnd(20) + 1; btn.classList.remove('is-roll'); void btn.offsetWidth; btn.classList.add('is-roll');
      if (still) { num.textContent = n; say.textContent = n + ': ' + line(n); return; }
      let t = 0; const iv = setInterval(() => { num.textContent = rnd(20) + 1; if (++t > 7) { clearInterval(iv); num.textContent = n; say.textContent = n + ': ' + line(n); } }, 55);
    });
  }

  const root = document.querySelector('[data-gz]');
  if (!root) return;

  // kockadobó
  const dice = root.querySelector('[data-gz-dice]');
  let sides = 20; const hist = [];
  chips(dice.querySelector('[data-gz-sides]'), [20, 12, 10, 8, 6, 4, 100].map((s) => ({ label: 'd' + s, s })), (it) => { sides = it.s; });
  const clamp = (el, lo, hi, def) => { let v = parseInt(el.value, 10); if (isNaN(v)) v = def; v = Math.max(lo, Math.min(hi, v)); el.value = v; return v; };
  dice.querySelector('[data-gz-roll]').addEventListener('click', () => {
    const count = clamp(dice.querySelector('[data-gz-count]'), 1, 12, 1), mod = clamp(dice.querySelector('[data-gz-mod]'), -20, 20, 0);
    const rolls = Array.from({ length: count }, () => rnd(sides) + 1), sum = rolls.reduce((a, b) => a + b, 0) + mod;
    const total = dice.querySelector('[data-gz-total]'), name = count + 'd' + sides + (mod ? (mod > 0 ? '+' + mod : String(mod)) : '');
    total.textContent = sum; total.classList.toggle('is-crit', count === 1 && sides === 20 && (rolls[0] === 20 || rolls[0] === 1));
    const parts = rolls.join(' + ') + (mod ? (mod > 0 ? ' + ' + mod : ' - ' + Math.abs(mod)) : '');
    dice.querySelector('[data-gz-detail]').textContent = name + ': ' + parts + (count === 1 && sides === 20 && rolls[0] === 20 ? ' (kritikus találat)' : count === 1 && sides === 20 && rolls[0] === 1 ? ' (kritikus hiba)' : '');
    hist.unshift(name + ' = ' + sum); hist.length = Math.min(hist.length, 5);
    const ol = dice.querySelector('[data-gz-hist]'); ol.textContent = ''; hist.slice(1).forEach((h) => { const li = document.createElement('li'); li.textContent = h; ol.append(li); });
  });

  // névgenerátor: szótagokból rak össze neveket, kész névlista nincs benne
  const NAMES = {
    fantasy: { a: ['Ael', 'Bran', 'Cal', 'Dor', 'El', 'Fen', 'Gal', 'Hal', 'Ith', 'Lor', 'Mer', 'Nym', 'Or', 'Ser', 'Thal', 'Vael'], b: ['a', 'e', 'i', 'o', 'ia', 'ae', 'y'], c: ['dor', 'wen', 'ric', 'las', 'mir', 'neth', 'ron', 'thas', 'vyn', 'riel', 'gorn', 'lis'] },
    torp: { a: ['Bal', 'Bor', 'Dur', 'Gim', 'Gor', 'Kaz', 'Mor', 'Nor', 'Thor', 'Thra', 'Ul', 'Var'], b: ['a', 'i', 'o', 'u'], c: ['din', 'grim', 'rak', 'nar', 'gar', 'bek', 'dur', 'li', 'mund', 'rik'] },
    scifi: { a: ['Ax', 'Cy', 'Dex', 'Jax', 'Kai', 'Lyr', 'Nex', 'Ori', 'Quin', 'Rho', 'Syl', 'Tav', 'Vex', 'Zen'], b: ['a', 'o', 'i', 'e', ''], c: ['ra', 'ron', 'tis', 'vek', 'nix', 'dan', 'lux', 'ris', 'kor', 'mar'], num: true },
    japan: { a: ['Aka', 'Haru', 'Hika', 'Kazu', 'Mido', 'Nao', 'Rei', 'Sora', 'Taka', 'Yuki', 'Ao', 'Ken', 'Mina', 'Shin'], b: [''], c: ['ri', 'to', 'ko', 'mi', 'na', 'ya', 'shi', 'ki', 'ru', 'ma', 'ne', 'ho'] },
  };
  const namesBox = root.querySelector('[data-gz-names]'), list = namesBox.querySelector('[data-gz-namelist]'), nnote = namesBox.querySelector('[data-gz-namenote]');
  let kind = 'fantasy';
  const makeName = () => { const s = NAMES[kind]; let n = pick(s.a) + pick(s.b) + pick(s.c); if (s.num && rnd(3) === 0) n += '-' + (rnd(89) + 10); return n; };
  const fillNames = () => {
    const seen = new Set(); list.textContent = '';
    while (seen.size < 6) seen.add(makeName());
    seen.forEach((n) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = n;
      b.addEventListener('click', async () => { const ok = await put(n); nnote.textContent = ok ? n + ' kimásolva.' : 'A másolás nem sikerült, jelöld ki kézzel.'; }); li.append(b); list.append(li); });
  };
  chips(namesBox.querySelector('[data-gz-kind]'), [{ label: 'Fantasy', k: 'fantasy' }, { label: 'Törp', k: 'torp' }, { label: 'Sci-fi', k: 'scifi' }, { label: 'Japános hangzású', k: 'japan' }], (it) => { kind = it.k; fillNames(); });
  namesBox.querySelector('[data-gz-newnames]').addEventListener('click', fillNames); fillNames();

  // küldetésötlet
  const QUEST = {
    fantasy: { who: ['Egy özvegy molnárné', 'A város kapzsi elöljárója', 'Egy sebesült futár', 'Egy vándor énekmondó', 'A helyi céh mestere', 'Egy riadt novícius'], what: ['visszaszerezni egy ellopott ereklyét', 'átkísérni valakit a hágón', 'kideríteni, miért apadt el a kút', 'megtalálni egy eltűnt gyereket', 'elvinni egy lepecsételt levelet', 'elűzni valamit, ami éjjelente a falakat kaparja'], where: ['egy elhagyott kolostorban', 'a mocsár szélén álló faluban', 'a vásár forgatagában', 'egy beomlott bányában', 'a határ menti őrtoronynál', 'egy befagyott tó szigetén'], twist: ['a megbízó nem mond igazat arról, kié a zsákmány', 'valaki más is ugyanezt keresi, és előnyben van', 'a „szörny" csak védi a sajátját', 'a jutalom el van átkozva', 'a csapat egyik ismerőse is érintett', 'az idő sürget: holnap hajnalig van idő'] },
    scifi: { who: ['Egy állomás karbantartója', 'Egy csődbe ment hajóskapitány', 'A kolónia orvosa', 'Egy névtelen megbízó titkosított csatornán', 'Egy szökött kutató', 'A dokk szakszervezeti vezetője'], what: ['kihozni egy adathordozót', 'megjavítani a jeladót, mielőtt elnémul', 'megtalálni egy eltűnt mentőkabint', 'átcsempészni egy utast az ellenőrzésen', 'kideríteni, ki állítja le éjjel a szűrőket', 'visszaszerezni egy elkötött teherhajót'], where: ['egy sodródó roncson', 'a bányakolónia alsó szintjein', 'egy karanténba zárt dokkban', 'egy jégholdon', 'a peremvidéki piacállomáson', 'egy lekapcsolt kutatóbázison'], twist: ['a rakomány él', 'a megbízó a másik oldalnak is dolgozik', 'a rendszer szerint a csapat már járt itt', 'az oxigén hat órára elég', 'a „baleset" szándékos volt', 'a keresett személy nem akar hazamenni'] },
    varos: { who: ['Egy éjszakás portás', 'Egy nyugdíjas nyomozó', 'A sarki antikvárius', 'Egy rémült egyetemista', 'Egy helyi lap újságírója', 'A bérház közös képviselője'], what: ['kideríteni, ki jár a lezárt padlásra', 'megtalálni egy eltűnt naplót', 'megfigyelni egy lakást három éjszakán át', 'visszavinni egy csomagot a feladónak', 'megtudni, miért áll meg minden óra éjfélkor', 'megkeresni valakit, aki nem akarja, hogy megtalálják'], where: ['egy bezárt moziban', 'a villamos-végállomásnál', 'egy bérház pincéjében', 'a régi fürdő épületében', 'egy éjjel-nappali mosodában', 'a rakpart alatti raktárakban'], twist: ['a megbízó maga a keresett személy', 'a szomszédok mind ugyanazt a történetet mondják, szóról szóra', 'valaki követi a csapatot', 'a nyom egy húsz éve lezárt ügyhöz vezet', 'a tárgy visszatér, bárhol hagyják', 'a megoldás ártana egy ártatlannak'] },
  };
  const qBox = root.querySelector('[data-gz-quest]'), qOut = qBox.querySelector('[data-gz-questout]'), qNote = qBox.querySelector('[data-gz-questnote]');
  let world = 'fantasy', quest = '';
  const worldName = { fantasy: 'fantasy', scifi: 'sci-fi', varos: 'mai, városi, rejtélyes' };
  const newQuest = () => { const q = QUEST[world]; quest = pick(q.who) + ' arra kéri a csapatot, hogy segítsen ' + pick(q.what) + ' ' + pick(q.where) + '. A csavar: ' + pick(q.twist) + '.'; qOut.textContent = quest; };
  chips(qBox.querySelector('[data-gz-world]'), [{ label: 'Fantasy', k: 'fantasy' }, { label: 'Sci-fi', k: 'scifi' }, { label: 'Városi rejtély', k: 'varos' }], (it) => { world = it.k; newQuest(); });
  qBox.querySelector('[data-gz-newquest]').addEventListener('click', newQuest);
  qBox.querySelector('[data-gz-copyquest]').addEventListener('click', async () => {
    const prompt = 'Mesélő vagyok, és egyestés kalandot szeretnék asztali szerepjátékhoz, ' + worldName[world] + ' világban.\n\nAz alapötlet:\n"""\n' + quest + '\n"""\n\nDolgozd ki 3 órás játékra:\n1. Nyitójelenet, amely azonnal bevonja a csapatot.\n2. Három helyszín vagy jelenet, mindegyikben egy döntéssel.\n3. Három mellékszereplő névvel, céllal és egy jellegzetes beszédmóddal.\n4. Hogyan derül ki a csavar, és mi történik, ha a csapat korán rájön.\n5. Két lehetséges befejezés.\n\nElőtte kérdezd meg, hány játékos lesz, milyen rendszerrel játszunk, és mennyire legyen sötét a hangulat.';
    const ok = await put(prompt); qNote.textContent = ok ? 'Prompt kimásolva, illeszd be az AI-ba.' : 'A másolás nem sikerült.';
  });
  newQuest();
})();

/* Galériakép saját promptjának másolása (kártyán és a nagyított nézetben is). */
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy-gen]'); if (!b || !b.dataset.copyGen) return;
  const text = b.dataset.copyGen, old = b.dataset.label || b.textContent; b.dataset.label = old;
  let ok = true;
  try { await navigator.clipboard.writeText(text); } catch (x) { const ta = document.createElement('textarea'); ta.value = text; (b.closest('dialog') || document.body).append(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (y) { ok = false; } ta.remove(); }
  b.textContent = ok ? 'Másolva' : 'Nem sikerült'; clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = old; }, 1800);
  if (ok && window.gtag) window.gtag('event', 'copy_prompt', { method: 'gallery' });
});

/* Galéria „több kép" gombbal: elsőre két sor látszik, a gomb újabb adagot tölt be. A szűrő váltása visszaáll az első adagra. */
(() => {
  const gal = document.querySelector('[data-gal-more]'); if (!gal) return;
  const row = document.querySelector('[data-gal-more-row]'), btn = row && row.querySelector('[data-gal-more-btn]'), bar = document.querySelector('[data-gal-filter]');
  if (!row || !btn) return;
  // két teljes sor: az oszlopok számát a rácsból olvassuk ki, egyoszlopos nézetben három kép látszik
  const first = () => { const cols = getComputedStyle(gal).gridTemplateColumns.split(' ').filter(Boolean).length || 1; return cols === 1 ? 3 : cols * 2; };
  let limit = first(), base = limit;
  const apply = () => {
    const pressed = bar && bar.querySelector('[aria-pressed="true"]'), f = pressed ? pressed.dataset.galTool : '';
    const match = [...gal.querySelectorAll('.gal-item')].filter((it) => !f || it.dataset.tool === f);
    gal.querySelectorAll('.gal-item').forEach((it) => { it.hidden = true; });
    match.slice(0, limit).forEach((it) => { it.hidden = false; });
    const left = match.length - Math.min(limit, match.length);
    row.hidden = left <= 0; btn.textContent = 'Még ' + left + ' kép betöltése';
  };
  btn.addEventListener('click', () => { limit += first() * 2; apply(); });
  if (bar) bar.addEventListener('click', (e) => { if (e.target.closest('[data-gal-tool]')) { limit = base = first(); apply(); } });
  // ha az ablak mérete változik, és még az első adag látszik, az igazodik az új oszlopszámhoz
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (limit === base) { limit = base = first(); apply(); } }, 150); });
  apply();
})();

/* Lista „több" gombbal: a data-more-list értéke az elsőre látható elemek száma. */
document.querySelectorAll('[data-more-list]').forEach((list) => {
  const row = list.parentElement.querySelector('[data-more-row]'), btn = row && row.querySelector('[data-more-btn]'); if (!row || !btn) return;
  const n = parseInt(list.dataset.moreList, 10) || 6, items = [...list.children];
  if (items.length <= n) return;
  items.slice(n).forEach((it) => { it.hidden = true; });
  row.hidden = false; btn.textContent = 'Még ' + (items.length - n) + ' prompt betöltése';
  btn.addEventListener('click', () => { items.forEach((it) => { it.hidden = false; }); row.hidden = true; });
});

/* Kész Suno-promptok szűrése műfaj szerint. */
(() => {
  const bar = document.querySelector('[data-sn-filter]'), list = document.querySelector('[data-sn-list]'); if (!bar || !list) return;
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sn-group]'); if (!b) return;
    bar.querySelectorAll('[data-sn-group]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    list.querySelectorAll('.sn-card').forEach((c) => { c.hidden = !!b.dataset.snGroup && c.dataset.group !== b.dataset.snGroup; });
  });
})();
