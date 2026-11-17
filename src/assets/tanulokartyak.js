// Tanulókártyák: a beillesztett jegyzetből AI nélkül, szabályokkal készít kártyákat (fogalom és meghatározás, kitöltős mondat),
// majd Leitner-dobozos gyakorlást ad. Minden a böngészőben marad.
(() => {
  const root = document.querySelector('[data-fctool]');
  if (!root) return;
  const q = (s) => root.querySelector(s), qa = (s) => [...root.querySelectorAll(s)];
  const KEY = 'aiz-decks';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch { return false; } };
  let decks = load();

  qa('.ch-chips button').forEach((b) => b.addEventListener('click', () => { b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); generate(); }));
  const mode = () => (q('[data-fc-mode] [aria-pressed="true"]') || {}).dataset?.v || 'mind';

  // --- kártyakészítés szabályokkal ---
  const W = '[\\p{L}\\p{N}]';
  const MONTHS = 'január|február|március|április|május|június|július|augusztus|szeptember|október|november|december';
  const STOP = new Set(['A', 'Az', 'Egy', 'Ez', 'Ezt', 'Ezek', 'Ennek', 'Itt', 'Ott', 'De', 'És', 'Ha', 'Mert', 'Majd', 'Végül', 'Később', 'Ekkor', 'Akkor', 'Így', 'Tehát', 'Ezért', 'Mivel', 'Bár', 'Amikor', 'Miután', 'Közben']);
  function defCard(line) {
    // „fogalom: meghatározás”, „fogalom – meghatározás”, „fogalom = meghatározás”, tabulátor, vagy K: … | V: …
    let m = line.match(/^K\s*:\s*(.+?)\s*\|\s*V\s*:\s*(.+)$/i) || line.match(/^(.+?)\t(.+)$/) || line.match(/^(.+?)\s+\|\s+(.+)$/);
    if (!m) m = line.match(/^([^:.!?]{2,70}?)\s*(?::|\s[–=-]\s)\s*(.{3,})$/);
    if (!m) return null;
    const f = m[1].replace(/^[-*•\d.)\s]+/, '').replace(/\*\*/g, '').trim(), b = m[2].replace(/\*\*/g, '').trim();
    if (!f || !b || f.split(/\s+/).length > 9 || b.split(/\s+/).length < 1) return null;
    return { f, b, box: 1 };
  }
  function clozeCard(sentence) {
    const s = sentence.replace(/\s+/g, ' ').trim(), words = s.split(' ').length;
    if (words < 6 || words > 45) return null;
    const cands = [];
    const add = (re, score) => { let m; re.lastIndex = 0; while ((m = re.exec(s))) { const t = m[1] || m[0]; if (t.trim()) cands.push({ t: t.trim(), i: m.index + (m[0].indexOf(t)), score }); } };
    add(/\*\*([^*]{2,60})\*\*/g, 5);
    add(/„([^”]{2,60})”/g, 4);
    add(new RegExp(`(?<!${W})((?:1[0-9]{3}|20[0-9]{2})(?:\\.\\s(?:${MONTHS})\\s\\d{1,2}\\.?)?)(?!${W}|\\d)`, 'giu'), 3);
    add(new RegExp(`(?<!${W})((?:${MONTHS})\\s\\d{1,2})(?!\\d)`, 'giu'), 3);
    add(new RegExp(`(?<=\\s)(\\p{Lu}${W}+(?:\\s(?:\\p{Lu}${W}+|von|de|van|der)){0,3})`, 'gu'), 2);
    add(new RegExp(`(?<!${W})(\\d+(?:[,.]\\d+)?\\s?(?:%|százalék|millió|milliárd|ezer|km|m|kg|fok|°C|év|évvel|nap|óra))(?!${W})`, 'giu'), 1);
    add(/(?<![\p{L}])(\p{L}{3,}(?:nak|nek))\s+(?:nevez|hív)/gu, 4);
    add(/^(?:A|Az)\s+((?:\p{Ll}+i\s)?\p{Ll}[\p{L}-]{3,})/gu, 0.8);
    const good = cands.filter((c) => !STOP.has(c.t) && c.t.length >= 2 && c.t.split(' ').length <= 5);
    if (!good.length) return null;
    good.sort((a, b) => b.score - a.score || b.t.length - a.t.length);
    const c = good[0];
    const shown = s.replace(/\*\*/g, '');
    const idx = shown.indexOf(c.t); if (idx < 0) return null;
    return { f: shown.slice(0, idx) + '______' + shown.slice(idx + c.t.length), b: c.t, box: 1, cloze: true };
  }
  function build(text) {
    const want = mode(), cards = [], seen = new Set();
    const push = (c) => { if (!c) return; const k = (c.f + '|' + c.b).toLowerCase(); if (!seen.has(k)) { seen.add(k); cards.push(c); } };
    const rest = [];
    text.replace(/\r\n?/g, '\n').split('\n').forEach((raw) => {
      const line = raw.trim(); if (!line) return;
      if (/^#{1,6}\s|^\d+\.\s*fejezet/i.test(line)) return;
      const d = want !== 'kitolto' ? defCard(line) : null;
      if (d) push(d); else rest.push(line);
    });
    if (want !== 'fogalom') rest.join(' ').split(/(?<=[.!?])\s+(?=[\p{Lu}„"(])/u).forEach((s) => push(clozeCard(s)));
    return cards.slice(0, 80);
  }

  // --- 1. lépés: jegyzet → kártyák előnézete ---
  const src = q('[data-fc-src]'), nameIn = q('[data-fc-name]'), prev = q('[data-fc-preview]'), note = q('[data-fc-parsenote]');
  let draft = [];
  function generate() {
    draft = src.value.trim() ? build(src.value) : [];
    note.textContent = src.value.trim() ? (draft.length ? `${draft.length} kártya készült. Nézd át, és töröld, ami nem kell.` : 'Nem találtam belőle kártyát. Írj „fogalom: meghatározás” sorokat, vagy egész mondatokat évszámokkal, nevekkel.') : '';
    prev.innerHTML = draft.map((c, i) => `<li class="fc-pv${c.cloze ? ' fc-pv--cloze' : ''}"><span class="fc-pv-f">${esc(c.f).replace('______', '<mark>______</mark>')}</span><span class="fc-pv-b">${esc(c.b)}</span><button type="button" class="fc-pv-x" data-i="${i}" aria-label="Kártya törlése">×</button></li>`).join('');
    q('[data-fc-savedeck]').disabled = !draft.length;
  }
  let t; src.addEventListener('input', () => { clearTimeout(t); t = setTimeout(generate, 300); });
  prev.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; draft.splice(+b.dataset.i, 1); const keep = draft.slice(); prev.innerHTML = ''; draft = keep; prev.innerHTML = draft.map((c, i) => `<li class="fc-pv${c.cloze ? ' fc-pv--cloze' : ''}"><span class="fc-pv-f">${esc(c.f).replace('______', '<mark>______</mark>')}</span><span class="fc-pv-b">${esc(c.b)}</span><button type="button" class="fc-pv-x" data-i="${i}" aria-label="Kártya törlése">×</button></li>`).join(''); note.textContent = `${draft.length} kártya.`; q('[data-fc-savedeck]').disabled = !draft.length; });
  q('[data-fc-savedeck]').addEventListener('click', () => {
    if (!draft.length) return;
    const deck = { id: Date.now().toString(36), name: nameIn.value.trim() || `Pakli ${decks.length + 1}`, cards: draft.map((c) => ({ f: c.f, b: c.b, box: 1 })), created: new Date().toISOString().slice(0, 10) };
    decks.unshift(deck); const ok = save(decks); src.value = ''; nameIn.value = ''; draft = []; prev.innerHTML = '';
    note.textContent = ok ? '' : 'A böngésző nem engedi a mentést, ezért a pakli csak most, ezen a lapon használható.';
    renderDecks(); start(deck.id);
  });
  q('[data-fc-sample]').addEventListener('click', () => { src.value = q('[data-fc-sample-text]').content.textContent.trim(); nameIn.value = 'Minta: az 1848-as forradalom'; generate(); });
  q('[data-fc-savedeck]').disabled = true;

  // paklik listája
  const deckList = q('[data-fc-decks]');
  // haladás: a kártyák átlagos dobozszintje (1 = új, 5 = biztosan tudott)
  const mastery = (d) => Math.round(d.cards.reduce((a, c) => a + (c.box - 1), 0) / (d.cards.length * 4) * 100);
  function renderDecks() {
    if (!decks.length) { deckList.innerHTML = '<p class="fc-empty">Még nincs mentett paklid. Az 1. és a 2. lépéssel készíthetsz egyet, vagy próbáld ki a mintapaklit.</p>'; return; }
    deckList.innerHTML = decks.map((d) => `<article class="fc-deck" data-id="${d.id}"><div><h3>${esc(d.name)}</h3><p>${d.cards.length} kártya, haladás: ${mastery(d)}%</p><span class="fc-bar"><i style="width:${mastery(d)}%"></i></span></div><div class="fc-deck-acts"><button type="button" class="btn btn--primary" data-act="study">Gyakorlás</button>${d.cards.length >= 4 ? '<button type="button" class="mod" data-act="quiz">Kvíz</button>' : ''}<button type="button" class="mod" data-act="export">Szövegként</button><button type="button" class="mod" data-act="del">Törlés</button></div></article>`).join('');
  }
  deckList.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]'); if (!b) return; const id = b.closest('.fc-deck').dataset.id, d = decks.find((x) => x.id === id);
    if (b.dataset.act === 'study') start(id);
    if (b.dataset.act === 'quiz') startQuiz(id);
    if (b.dataset.act === 'export') copy(d.cards.map((c) => `K: ${c.f} | V: ${c.b}`).join('\n'), b, 'Kimásolva');
    if (b.dataset.act === 'del') { if (b.dataset.sure) { decks = decks.filter((x) => x.id !== id); save(decks); renderDecks(); } else { b.dataset.sure = '1'; b.textContent = 'Biztos? Kattints újra'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Törlés'; } }, 3000); } }
  });

  // gyakorlás
  const study = q('[data-fc-study]'), card = q('[data-fc-card]'), front = q('[data-fc-front]'), back = q('[data-fc-back]'), prog = q('[data-fc-prog]'), title = q('[data-fc-title]'), rev = q('[data-fc-rev]'), endEl = q('[data-fc-end]');
  let cur = null, queue = [], idx = 0, stats = { ok: 0, mid: 0, bad: 0 };
  function start(id) {
    cur = decks.find((x) => x.id === id); if (!cur) return;
    // a gyengébb dobozban lévő kártyák jönnek előbb, dobozon belül véletlen sorrendben; egy kör legfeljebb 20 kártya
    queue = cur.cards.map((c, i) => ({ i, r: c.box + Math.random() })).sort((a, b) => a.r - b.r).slice(0, 20).map((x) => x.i);
    idx = 0; stats = { ok: 0, mid: 0, bad: 0 }; title.textContent = cur.name; study.hidden = false; endEl.hidden = true; card.hidden = false; q('[data-fc-grade]').hidden = false; quizEl.hidden = true; rev.parentElement.hidden = false;
    show(); study.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function show() {
    const c = cur.cards[queue[idx]], r = rev.checked;
    front.textContent = r ? c.b : c.f; back.textContent = r ? c.f : c.b; card.classList.remove('is-flipped'); card.setAttribute('aria-label', 'Kártya, kattints a megfordításhoz');
    prog.innerHTML = `<span>${idx + 1} / ${queue.length}</span><span class="fc-bar"><i style="width:${(idx) / queue.length * 100}%"></i></span><span>doboz: ${c.box} / 5</span>`;
  }
  const flip = () => card.classList.toggle('is-flipped');
  card.addEventListener('click', flip);
  card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  function grade(g) {
    const c = cur.cards[queue[idx]];
    if (g === 'ok') { c.box = Math.min(5, c.box + 1); stats.ok++; } else if (g === 'bad') { c.box = 1; stats.bad++; queue.push(queue[idx]); } else { stats.mid++; }
    save(decks); idx++;
    if (idx >= queue.length || idx >= 40) return end();
    show();
  }
  qa('[data-fc-g]').forEach((b) => b.addEventListener('click', () => grade(b.dataset.fcG)));
  document.addEventListener('keydown', (e) => {
    if (study.hidden || card.hidden || !quizEl.hidden || /input|textarea/i.test(e.target.tagName)) return;
    if (e.key === ' ') { e.preventDefault(); flip(); } else if (e.key === '1') grade('bad'); else if (e.key === '2') grade('mid'); else if (e.key === '3') grade('ok');
  });
  rev.addEventListener('change', () => { if (cur && !card.hidden) show(); });
  function end() {
    card.hidden = true; q('[data-fc-grade]').hidden = true; endEl.hidden = false;
    endEl.innerHTML = `<h3>Kész a kör!</h3><p>Tudtad: <b>${stats.ok}</b>, majdnem: <b>${stats.mid}</b>, újra kell: <b>${stats.bad}</b>. A pakli haladása: ${mastery(cur)}%.</p><p class="fc-tip">Tipp: holnap gyakorolj újra. A „Nem tudtam” kártyák ilyenkor előre kerülnek, a jól tudottak hátrébb.</p><div class="ch-actions"><button type="button" class="btn btn--primary" data-fc-again>Még egy kör</button><button type="button" class="mod" data-fc-close>Bezárás</button></div>`;
    endEl.querySelector('[data-fc-again]').addEventListener('click', () => start(cur.id));
    endEl.querySelector('[data-fc-close]').addEventListener('click', () => { study.hidden = true; });
    renderDecks(); if (window.gtag) window.gtag('event', 'flashcards_round', { cards: queue.length });
  }

  // kvíz: feleletválasztós kérdések a pakli saját válaszaiból
  const quizEl = q('[data-fc-quiz]'), qText = q('[data-fc-qtext]'), qOpts = q('[data-fc-opts]');
  let qq = [], qi = 0, qok = 0, qlock = false;
  const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  function startQuiz(id) {
    cur = decks.find((x) => x.id === id); if (!cur || cur.cards.length < 4) return;
    qq = shuffle(cur.cards.map((_, i) => i)).slice(0, 10); qi = 0; qok = 0;
    title.textContent = `${cur.name}: kvíz`; study.hidden = false; endEl.hidden = true; card.hidden = true; q('[data-fc-grade]').hidden = true; quizEl.hidden = false; rev.parentElement.hidden = true;
    showQ(); study.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function showQ() {
    const c = cur.cards[qq[qi]]; qlock = false;
    const others = shuffle([...new Set(cur.cards.map((x) => x.b).filter((b) => b !== c.b))]).slice(0, 3);
    const opts = shuffle([c.b, ...others]);
    qText.textContent = c.f;
    qOpts.innerHTML = opts.map((o) => `<button type="button" class="fc-opt" data-ok="${o === c.b ? 1 : 0}">${esc(o)}</button>`).join('');
    prog.innerHTML = `<span>${qi + 1} / ${qq.length}</span><span class="fc-bar"><i style="width:${qi / qq.length * 100}%"></i></span><span>jó: ${qok}</span>`;
  }
  qOpts.addEventListener('click', (e) => {
    const b = e.target.closest('.fc-opt'); if (!b || qlock) return; qlock = true;
    const ok = b.dataset.ok === '1', c = cur.cards[qq[qi]];
    b.classList.add(ok ? 'is-ok' : 'is-bad'); if (!ok) qOpts.querySelector('[data-ok="1"]').classList.add('is-ok');
    if (ok) { qok++; c.box = Math.min(5, c.box + 1); } else c.box = 1;
    save(decks);
    setTimeout(() => { qi++; if (qi >= qq.length) quizEnd(); else showQ(); }, ok ? 700 : 1500);
  });
  function quizEnd() {
    quizEl.hidden = true; endEl.hidden = false;
    endEl.innerHTML = `<h3>${qok} / ${qq.length} jó válasz</h3><p>${qok === qq.length ? 'Hibátlan! Ez a pakli már jól megy.' : qok >= qq.length * 0.7 ? 'Szép eredmény. A rosszul megválaszolt kártyák a gyakorlásnál előre kerülnek.' : 'Ezt még érdemes gyakorolni: a rosszul megválaszolt kártyák a gyakorlásnál előre kerülnek.'}</p><div class="ch-actions"><button type="button" class="btn btn--primary" data-fc-qagain>Új kvíz</button><button type="button" class="mod" data-fc-qstudy>Gyakorlás</button><button type="button" class="mod" data-fc-close>Bezárás</button></div>`;
    endEl.querySelector('[data-fc-qagain]').addEventListener('click', () => startQuiz(cur.id));
    endEl.querySelector('[data-fc-qstudy]').addEventListener('click', () => start(cur.id));
    endEl.querySelector('[data-fc-close]').addEventListener('click', () => { study.hidden = true; });
    renderDecks(); if (window.gtag) window.gtag('event', 'flashcards_quiz', { score: qok });
  }
  q('[data-fc-quit]').addEventListener('click', () => { study.hidden = true; renderDecks(); });

  async function copy(text, el, msg) {
    try { await navigator.clipboard.writeText(text); } catch { return; }
    const old = el.textContent; el.textContent = msg; if (el.tagName === 'BUTTON') setTimeout(() => { el.textContent = old; }, 1600);
  }
  renderDecks();
})();
