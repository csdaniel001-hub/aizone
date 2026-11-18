// Szakdolgozat-segítő: témaszűkítő, ütemterv, terjedelem, hivatkozás-generátor, formai ellenőrző.
// Szabályalapú, AI nélkül, minden a böngészőben fut. Csak az ütemterv, a terjedelem-haladás és az irodalomjegyzék kerül a localStorage-ba.
(() => {
  const root = document.querySelector('[data-sd]');
  if (!root) return;
  const q = (s, el = root) => el.querySelector(s);
  const qa = (s, el = root) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* privát mód */ } };
  const drop = (k) => { try { localStorage.removeItem(k); } catch { /* */ } };
  const nf = (n) => Math.round(n).toLocaleString('hu-HU');
  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const low = (s) => (s && !/^[A-ZÁÉÍÓÖŐÚÜŰ]{2}/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
  const flash = (el, txt) => { el.textContent = txt; clearTimeout(el._t); el._t = setTimeout(() => { el.textContent = ''; }, 4000); };
  async function copyRich(html, text, note) {
    try {
      if (window.ClipboardItem && html) await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([text], { type: 'text/plain' }) })]);
      else await navigator.clipboard.writeText(text);
      flash(note, 'Kimásolva.');
    } catch { flash(note, 'Nem sikerült a másolás.'); }
  }
  function confirmBtn(b, fn) {
    if (!b.dataset.sure) { b.dataset.orig = b.textContent; b.dataset.sure = '1'; b.textContent = 'Biztos? Kattints újra'; setTimeout(() => { if (b.dataset.sure) { delete b.dataset.sure; b.textContent = b.dataset.orig; } }, 3000); return; }
    delete b.dataset.sure; b.textContent = b.dataset.orig; fn();
  }

  /* ---------- Fülek ---------- */
  const HASH = { tema: 'tema', terv: 'utemterv', terj: 'terjedelem', hiv: 'hivatkozas', form: 'formai' };
  const tabs = qa('[data-sd-tab]');
  function show(name, focus) {
    tabs.forEach((t) => {
      const on = t.dataset.sdTab === name; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      if (on) { if (focus) t.focus(); const bar = t.parentElement; bar.scrollLeft = Math.max(0, t.offsetLeft - bar.offsetLeft - 24); }
    });
    qa('[data-sd-panel]').forEach((p) => { p.hidden = p.dataset.sdPanel !== name; });
    if (history.replaceState) history.replaceState(null, '', '#' + HASH[name]);
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.dataset.sdTab));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length].dataset.sdTab, true);
    });
  });
  const fromHash = Object.keys(HASH).find((k) => '#' + HASH[k] === location.hash);
  if (fromHash) show(fromHash);

  /* ---------- 1. Témaszűkítő ---------- */
  {
    const p = q('[data-sd-panel="tema"]');
    const f = { topic: q('[data-st-topic]', p), where: q('[data-st-where]', p), who: q('[data-st-who]', p), when: q('[data-st-when]', p), method: q('[data-st-method]', p) };
    const out = q('[data-st-out]', p), note = q('[data-st-note]', p);
    const NOUN = { kerdoiv: 'kérdőíves vizsgálat', interju: 'interjús vizsgálat', eset: 'esettanulmány', dok: 'tartalomelemzés', osszehas: 'összehasonlító elemzés', fejl: 'fejlesztés és tesztelés', irod: 'szakirodalmi áttekintés' };
    const TIPS = {
      kerdoiv: ['Statisztikai elemzéshez általában legalább 100 értékelhető kitöltő kell. Hogy nálad mennyi elég, azt a konzulensed mondja meg.', 'Előbb 5–10 emberrel próbáld ki a kérdőívet, mert a félreérthető kérdések csak így derülnek ki.', 'Minden kérdésnél tudd, melyik kutatási kérdésre felel. Ami egyikre sem, azt hagyd ki.'],
      interju: ['6–12 jól kiválasztott interjú általában többet ér, mint sok felszínes beszélgetés.', 'Írj interjúvázlatot, és kérj írásos beleegyezést a hangfelvételhez.', 'Az átírás sok idő: egy egyórás interjú leírása több óra is lehet, ezt tervezd be.'],
      eset: ['Előre kérj engedélyt a szervezettől, és tisztázd, mit hozhatsz nyilvánosságra.', 'Több forrásból dolgozz: belső dokumentumok, interjúk, számadatok.', 'Ha bizalmas adatok kellenek, kérdezd meg a tanszéken, titkosítható-e a dolgozat.'],
      dok: ['Rögzítsd pontosan, mit elemzel: melyik forrásokat, milyen időszakból, mennyit.', 'Előre írd le a kategóriákat, amelyek szerint kódolsz.', 'A kijelölt mintát elemezd végig, ne válogass belőle utólag.'],
      osszehas: ['Előre rögzítsd a szempontokat, amelyek szerint összehasonlítasz.', 'Csak összevethető adatokat tegyél egymás mellé: ugyanaz az év, a mértékegység és a fogalom jelentése.', 'Két-három eset alaposan többet ér, mint tíz felszínesen.'],
      fejl: ['Írd le a követelményeket, mielőtt nekiállsz a fejlesztésnek.', 'Tervezz be tesztelést valódi felhasználókkal, és mérd, mi működik.', 'A dolgozatban a döntéseid indoklása legalább annyit számít, mint maga az elkészült megoldás.'],
      irod: ['Ez a műfaj jóval több és jobb forrást kíván, mint egy saját kutatásra épülő dolgozat.', 'Ne szerzőnként haladj, hanem kérdésenként: ki mit állít ugyanarról.', 'A dolgozat értékét a saját összevetésed adja, nem a források összefoglalása.'],
    };
    const CHECK = ['Találsz hozzá elég komoly forrást: szakkönyvet, folyóiratcikket, hivatalos adatot. A tanszék konkrét számot is előírhat.', 'Hozzáférsz az adatokhoz vagy az alanyokhoz, és időben megkapod őket.', 'Egy mondatban el tudod mondani, mire keresed a választ.', 'Belefér az előírt terjedelembe, és elkészülhet a határidőig.', 'Fél év múlva is érdekelni fog.', 'Van a tanszéken konzulens, aki ezzel a területtel foglalkozik.'];
    let lastText = '';

    function build() {
      const t = f.topic.value.trim().replace(/[.!?]+$/, ''), w = f.where.value.trim(), who = f.who.value.trim(), m = f.when.value.trim(), meth = f.method.value;
      if (!t) { flash(note, 'Írd be a témát, ami érdekel.'); f.topic.focus(); return; }
      const T = cap(t), lt = low(t), noun = NOUN[meth];
      const titles = [];
      const add = (s) => { s = s.replace(/\s+/g, ' ').replace(/\s+([,:])/g, '$1').trim(); if (!titles.includes(s)) titles.push(s); };
      add([T, w, m].filter(Boolean).join(' '));
      if (who) add(`${T} ${who} körében${w ? ', ' + w : ''}`);
      add(`${[T, w].filter(Boolean).join(' ')}: ${noun}${who && meth !== 'irod' ? ` ${who} körében` : ''}`);
      if (m) add(`${[T, w].filter(Boolean).join(' ')} ${m}: mi változott?`);
      if (meth !== 'irod') add(`${[T, w].filter(Boolean).join(' ')}: helyzetkép és javaslatok`);
      else add(`${T}: a szakirodalom álláspontjai és nyitott kérdései`);

      const ctx = [w, who ? who + ' körében' : '', m].filter(Boolean).join(', ');
      const rq = [`Mi jellemzi a jelenlegi helyzetet${ctx ? ` (${ctx})` : ''}: milyen gyakori, kiket érint leginkább, milyen formái vannak?`];
      if (['kerdoiv', 'interju', 'eset'].includes(meth)) rq.push('Milyen tényezők függenek össze vele (például életkor, végzettség, beosztás, szervezet mérete), és melyik számít a legtöbbet?');
      if (m) rq.push(`Hogyan változott a helyzet ${m}, és mi okozta a változást?`);
      if (meth === 'osszehas' || w) rq.push(`Miben tér el a gyakorlat${w ? ' ' + w : ''} attól, amit a nemzetközi szakirodalom leír?`);
      if (meth === 'irod') rq.push('Miben értenek egyet és miben vitatkoznak a témával foglalkozó szerzők, és mi maradt még nyitott?');
      if (meth === 'fejl') rq.push('Milyen követelményeknek kell megfelelnie a megoldásnak, és miből látszik majd, hogy működik?');
      rq.push('Milyen gyakorlati javaslat következik az eredményekből, és kinek szól?');

      const warn = [];
      const words = t.split(/\s+/).filter((x) => x.replace(/[^\p{L}\p{N}]/gu, '').length >= 3);
      const narrow = [w, who, m].filter(Boolean).length;
      if (words.length < 3) warn.push('A téma még nagyon tág. Mondd meg, minek a hatását vagy melyik oldalát vizsgálnád: például „a közösségi média” helyett „az Instagram-hirdetések hatása a vásárlási döntésre”.');
      if (narrow < 2) warn.push('Adj meg legalább két szűkítést (hol, kik körében, mikor). Minél konkrétabb, annál könnyebb lesz forrást és adatot találni hozzá.');
      if (/\b(és|valamint|illetve)\b/.test(t) && words.length > 6) warn.push('A témában két dolog is szerepel. Gondold át, nem két külön dolgozat-e: egy jó kutatási kérdés egy dologra keres választ.');

      const hyp = ['kerdoiv', 'fejl'].includes(meth) ? `<h3>Hipotézis-minta</h3><p class="sd-small">Töltsd ki a szögletes zárójeles részeket a saját témáddal:</p><ul class="sd-list"><li>H1: A [vizsgált csoport egyik része] körében gyakoribb vagy erősebb [a jelenség], mint [a másik részén].</li><li>H2: Minél [több vagy nagyobb a tényező], annál [erősebb vagy gyengébb az eredmény].</li></ul>` : '';
      out.innerHTML = `${warn.length ? `<div class="sd-warn">${warn.map((x) => `<p>${esc(x)}</p>`).join('')}</div>` : ''}
        <h3>Címjavaslatok</h3><ol class="sd-list sd-titles">${titles.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
        <h3>Kutatási kérdések</h3><ul class="sd-list">${rq.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${hyp}
        <h3>Tippek a módszerhez: ${esc(noun)}</h3><ul class="sd-list">${TIPS[meth].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <h3>Megírható a téma?</h3><ul class="sd-checks">${CHECK.map((x) => `<li><label><input type="checkbox"> <span>${esc(x)}</span></label></li>`).join('')}</ul>
        <p class="sd-small" data-st-score>Pipáld ki, ami igaz. Ha kettőnél több marad üresen, érdemes még szűkíteni vagy témát váltani.</p>
        <div class="ch-actions"><button type="button" class="mod" data-st-copy>Másolás szövegként</button><span class="cl-note" data-st-cnote></span></div>`;
      lastText = `${T}\n\nCímjavaslatok:\n${titles.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\nKutatási kérdések:\n${rq.map((x) => `- ${x}`).join('\n')}`;
      if (window.matchMedia('(max-width: 900px)').matches) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    out.addEventListener('change', () => {
      const boxes = qa('.sd-checks input', out), n = boxes.filter((b) => !b.checked).length, s = q('[data-st-score]', out);
      if (!s) return;
      s.textContent = n === 0 ? 'Minden pont rendben: ez a téma megírhatónak tűnik. Vidd el a konzulensedhez.' : n <= 2 ? `${n} pont még kérdéses. Ezeket tisztázd, mielőtt belevágsz.` : `${n} pont még kérdéses. Érdemes tovább szűkíteni, vagy olyan témát keresni, amihez könnyebben hozzáférsz.`;
    });
    out.addEventListener('click', (e) => { if (e.target.closest('[data-st-copy]')) copyRich('', lastText, q('[data-st-cnote]', out)); });
    q('[data-st-build]', p).addEventListener('click', build);
    f.topic.addEventListener('keydown', (e) => { if (e.key === 'Enter') build(); });
    q('[data-st-sample]', p).addEventListener('click', () => {
      f.topic.value = 'A távmunka hatása a munkahelyi elégedettségre'; f.where.value = 'hazai kkv-knál'; f.who.value = 'a 25–35 éves irodai dolgozók'; f.when.value = 'a pandémia után'; f.method.value = 'kerdoiv'; build();
    });
  }

  /* ---------- 2. Ütemterv ---------- */
  {
    const p = q('[data-sd-panel="terv"]'), KEY = 'aiz-szakdolgozat-terv';
    const startIn = q('[data-pl-start]', p), endIn = q('[data-pl-end]', p), consIn = q('[data-pl-cons]', p), typeIn = q('[data-pl-type]', p), printIn = q('[data-pl-print]', p), topicIn = q('[data-pl-topic]', p);
    const out = q('[data-pl-out]', p), info = q('[data-pl-info]', p), note = q('[data-pl-note]', p);
    const PH = {
      emp: [['Téma véglegesítése, vázlat a konzulenssel', 8], ['Szakirodalom gyűjtése és olvasása', 20], ['Módszertan: kérdőív vagy interjúvázlat, próbakitöltés', 10], ['Adatgyűjtés', 15], ['Az adatok elemzése', 12], ['A fő fejezetek megírása', 20], ['Bevezetés, összegzés, absztrakt', 5], ['Formázás, hivatkozások, irodalomjegyzék', 5], ['Teljes átolvasás, javítás a konzulens megjegyzései alapján', 5]],
      irod: [['Téma véglegesítése, vázlat a konzulenssel', 8], ['Szakirodalom gyűjtése', 15], ['Olvasás és jegyzetelés', 22], ['A szerkezet és az érvelés felépítése', 8], ['A fő fejezetek megírása', 30], ['Bevezetés, összegzés, absztrakt', 6], ['Formázás, hivatkozások, irodalomjegyzék', 5], ['Teljes átolvasás, javítás', 6]],
      fejl: [['Téma, követelmények, vázlat a konzulenssel', 8], ['Elméleti háttér és szakirodalom', 17], ['Helyzetelemzés', 10], ['A megoldás megtervezése', 10], ['Fejlesztés vagy megvalósítás', 20], ['Tesztelés, értékelés', 10], ['A fejezetek megírása', 13], ['Bevezetés, összegzés, formázás', 6], ['Teljes átolvasás, javítás', 6]],
    };
    const MONTHS = ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'];
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const D = (s) => new Date(s + 'T12:00:00');
    const add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
    const hu = (s) => { const d = D(s); return `${MONTHS[d.getMonth()]} ${d.getDate()}.`; };
    let plan = load(KEY);
    const today = new Date(); today.setHours(12, 0, 0, 0);
    startIn.value = iso(today); endIn.value = iso(add(today, 120));

    function build() {
      const s = D(startIn.value), e = D(endIn.value);
      if (isNaN(s) || isNaN(e)) { flash(note, 'Add meg a kezdés és a leadás napját.'); return; }
      const total = Math.round((e - s) / 864e5), tail = printIn.checked ? 5 : 2, work = total - tail;
      const phases = PH[typeIn.value].map((x) => [...x]);
      if (topicIn.checked) { phases[0][0] = 'Vázlat egyeztetése a konzulenssel'; phases[0][1] = 3; }
      if (work < phases.length) { flash(note, `Ehhez legalább ${phases.length + tail + 1} nap kell a kezdés és a leadás között.`); return; }
      const sum = phases.reduce((a, x) => a + x[1], 0);
      const items = []; let acc = 0, prev = 0;
      phases.forEach((ph, i) => {
        acc += ph[1]; let end = i === phases.length - 1 ? work : Math.round(work * acc / sum);
        end = Math.max(end, prev + 1); end = Math.min(end, work - (phases.length - 1 - i));
        items.push({ s: iso(add(s, prev)), e: iso(add(s, end - 1)), t: ph[0], k: 'ph', done: false }); prev = end;
      });
      const n = +consIn.value;
      for (let i = 1; i <= n; i++) items.push({ s: iso(add(s, Math.round(work * i / (n + 1)))), t: `${i}. konzultáció: vidd el, ami addig elkészült`, k: 'cons', done: false });
      items.push(printIn.checked
        ? { s: iso(add(s, work)), e: iso(add(e, -1)), t: 'Nyomtatás és kötés. Foglalj időpontot a kötészetben előre, leadás előtt sokan vannak.', k: 'tail', done: false }
        : { s: iso(add(s, work)), e: iso(add(e, -1)), t: 'Tartalék: végső ellenőrzés, PDF készítése, feltöltés előkészítése', k: 'tail', done: false });
      items.push({ s: iso(e), t: 'Leadás', k: 'end', done: false });
      items.sort((a, b) => a.s.localeCompare(b.s) || (a.k === 'cons') - (b.k === 'cons'));
      plan = { start: startIn.value, end: endIn.value, total, items, short: total < 42 };
      save(KEY, plan); render();
      if (window.matchMedia('(max-width: 900px)').matches) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function render() {
      if (!plan) { out.innerHTML = '<p class="cl-empty">Itt jelenik meg a mérföldkövekre bontott terv.</p>'; info.textContent = ''; return; }
      const t = iso(new Date()), all = plan.items.filter((x) => x.k !== 'end'), done = all.filter((x) => x.done).length;
      const left = Math.max(0, Math.round((D(plan.end) - D(t)) / 864e5));
      info.innerHTML = `<b>${left} nap</b> van a leadásig, ${done} / ${all.length} lépés kész.${plan.short ? ' <span class="sd-hot">Szűkös az idő: tarts heti ritmust, és a szakirodalmat már az első héten kezdd el.</span>' : ''}`;
      out.innerHTML = plan.items.map((x, i) => {
        const now = x.e ? x.s <= t && t <= x.e : x.s === t, past = (x.e || x.s) < t;
        const cls = ['vp-day', x.k === 'cons' ? 'vp-day--review' : '', x.k === 'end' ? 'vp-day--exam' : '', now ? 'vp-day--today' : '', past && !now ? 'vp-day--past' : ''].filter(Boolean).join(' ');
        const when = x.e && x.e !== x.s ? `${hu(x.s)} – ${hu(x.e)}` : hu(x.s);
        const body = x.k === 'end' ? `<strong>${esc(x.t)}. Sok sikert!</strong>` : `<label><input type="checkbox" data-i="${i}"${x.done ? ' checked' : ''}> <span>${esc(x.t)}</span></label>`;
        return `<li class="${cls}"><div class="vp-date">${now ? '<span class="k-tag k-tag--hot">Most</span>' : ''}${x.k === 'cons' ? '<span class="k-tag">Konzultáció</span>' : ''}${when}</div><ul><li>${body}</li></ul></li>`;
      }).join('');
    }
    out.addEventListener('change', (e) => { const c = e.target.closest('input[data-i]'); if (!c) return; plan.items[+c.dataset.i].done = c.checked; save(KEY, plan); render(); });
    q('[data-pl-build]', p).addEventListener('click', build);
    q('[data-pl-reset]', p).addEventListener('click', (e) => confirmBtn(e.currentTarget, () => { plan = null; drop(KEY); render(); }));
    q('[data-pl-copy]', p).addEventListener('click', () => {
      if (!plan) return flash(note, 'Előbb készíts ütemtervet.');
      copyRich('', `Szakdolgozat ütemterv (leadás: ${plan.end})\n\n` + plan.items.map((x) => `${x.k === 'end' ? '' : x.done ? '[x] ' : '[ ] '}${x.e && x.e !== x.s ? `${hu(x.s)} – ${hu(x.e)}` : hu(x.s)}: ${x.t}`).join('\n'), note);
    });
    q('[data-pl-ics]', p).addEventListener('click', () => {
      if (!plan) return flash(note, 'Előbb készíts ütemtervet.');
      const ymd = (s) => s.replace(/-/g, ''), icsEsc = (s) => s.replace(/[\\;,]/g, (c) => '\\' + c), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
      const ev = plan.items.map((x, i) => ['BEGIN:VEVENT', `UID:szd-${ymd(plan.start)}-${i}@aizone.hu`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${ymd(x.s)}`, `DTEND;VALUE=DATE:${ymd(iso(add(D(x.e || x.s), 1)))}`, `SUMMARY:${icsEsc((x.k === 'cons' ? '' : 'Szakdolgozat: ') + x.t)}`, 'END:VEVENT'].join('\r\n'));
      const blob = new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AIZone.hu//Szakdolgozat-segito//HU', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n'], { type: 'text/calendar' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'szakdolgozat-utemterv.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      flash(note, 'A fájlt nyisd meg, és a naptárad felveszi az eseményeket.');
    });
    if (plan) { startIn.value = plan.start; endIn.value = plan.end; }
    render();
  }

  /* ---------- 3. Terjedelem ---------- */
  {
    const p = q('[data-sd-panel="terj"]'), KEY = 'aiz-szakdolgozat-terjedelem';
    const valIn = q('[data-tj-val]', p), unitIn = q('[data-tj-unit]', p), typeIn = q('[data-tj-type]', p), out = q('[data-tj-out]', p), info = q('[data-tj-info]', p);
    const CPP = 1800, CPW = 7, MUL = { char: 1, word: CPW, page: CPP };
    const CH = {
      emp: [['Bevezetés', 7], ['Szakirodalmi áttekintés', 30], ['Módszertan', 12], ['Eredmények', 28], ['Megvitatás, következtetések', 15], ['Összegzés', 8]],
      irod: [['Bevezetés', 8], ['1. fő témakör', 25], ['2. fő témakör', 22], ['3. fő témakör', 18], ['Elemzés, szintézis', 17], ['Összegzés', 10]],
      fejl: [['Bevezetés', 7], ['Elméleti háttér', 25], ['Helyzetelemzés', 18], ['A megoldás, fejlesztés', 30], ['Értékelés, tesztelés', 12], ['Összegzés', 8]],
    };
    const st = load(KEY) || {};
    if (st.val) valIn.value = st.val; if (st.unit) unitIn.value = st.unit; if (st.type) typeIn.value = st.type;
    const doneMap = st.done || {};
    function render() {
      const total = Math.max(0, +valIn.value || 0) * MUL[unitIn.value], type = typeIn.value, done = doneMap[type] || [];
      save(KEY, { val: valIn.value, unit: unitIn.value, type, done: doneMap });
      if (!total) { out.innerHTML = '<p class="cl-empty">Add meg az előírt terjedelmet.</p>'; info.textContent = ''; return; }
      const rows = CH[type].map(([name, pct], i) => { const c = total * pct / 100, d = +done[i] || 0; return { name, pct, c, d }; });
      const written = rows.reduce((a, r) => a + r.d, 0);
      info.innerHTML = `Összesen <b>${nf(total)} karakter</b>, nagyjából ${nf(total / CPP)} oldal vagy ${nf(total / CPW)} szó. Megírva: <b>${nf(written)}</b> karakter (${Math.min(100, Math.round(written / total * 100))}%).`;
      out.innerHTML = `<table><thead><tr><th>Fejezet</th><th>Keret</th><th>≈ oldal</th><th>Megírt karakter</th></tr></thead><tbody>${rows.map((r, i) => {
        const pc = Math.min(100, Math.round(r.d / r.c * 100)), over = r.d > r.c * 1.15;
        return `<tr><td><b>${esc(r.name)}</b><span class="sd-dim">${r.pct}%</span></td><td>${nf(r.c)}</td><td>${(r.c / CPP).toLocaleString('hu-HU', { maximumFractionDigits: 1 })}</td><td><input type="number" min="0" class="fc-input sd-num" data-tj-done="${i}" value="${r.d || ''}" placeholder="0" aria-label="${esc(r.name)}: megírt karakter"><span class="sd-bar${over ? ' sd-bar--over' : ''}"><i style="width:${pc}%"></i></span></td></tr>`;
      }).join('')}</tbody></table><p class="sd-small">A tartalomjegyzék, az irodalomjegyzék és a mellékletek a legtöbb helyen nem számítanak bele. A megírt karakterszámot a Formai ellenőrző fülön vagy a Word statisztikájában látod. Piros a csík, ha egy fejezet jóval túlnő a keretén.</p>`;
    }
    out.addEventListener('input', (e) => {
      const c = e.target.closest('[data-tj-done]'); if (!c) return; const type = typeIn.value;
      (doneMap[type] = doneMap[type] || [])[+c.dataset.tjDone] = +c.value || 0;
      save(KEY, { val: valIn.value, unit: unitIn.value, type, done: doneMap });
      // csak a számokat és a csíkokat frissítjük, a mezőt nem rajzoljuk újra (különben elugrana a kurzor)
      const total = Math.max(0, +valIn.value || 0) * MUL[unitIn.value], done = doneMap[type];
      const written = CH[type].reduce((a, _, i) => a + (+done[i] || 0), 0);
      info.innerHTML = `Összesen <b>${nf(total)} karakter</b>, nagyjából ${nf(total / CPP)} oldal vagy ${nf(total / CPW)} szó. Megírva: <b>${nf(written)}</b> karakter (${Math.min(100, Math.round(written / total * 100))}%).`;
      const cap = total * CH[type][+c.dataset.tjDone][1] / 100, d = +c.value || 0, bar = c.nextElementSibling;
      bar.classList.toggle('sd-bar--over', d > cap * 1.15); bar.firstElementChild.style.width = Math.min(100, Math.round(d / cap * 100)) + '%';
    });
    [valIn, unitIn, typeIn].forEach((x) => x.addEventListener('input', render));
    unitIn.addEventListener('change', () => { const v = { char: 90000, word: 13000, page: 50 }[unitIn.value]; valIn.value = v; render(); });
    render();
  }

  /* ---------- 4. Hivatkozás-generátor ---------- */
  {
    const p = q('[data-sd-panel="hiv"]'), KEY = 'aiz-szakdolgozat-irodalom';
    const typeIn = q('[data-cz-type]', p), styleIn = q('[data-cz-style]', p), langIn = q('[data-cz-lang]', p);
    const out = q('[data-cz-out]', p), inOut = q('[data-cz-in]', p), note = q('[data-cz-note]', p), bibEl = q('[data-cz-bib]', p), countEl = q('[data-cz-count]', p);
    const F = (k) => (q(`[data-cz-f="${k}"]`, p).value || '').trim();
    const HU_M = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
    const EN_M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    let bib = load(KEY) || [], cur = null;

    const people = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
      const i = l.indexOf(',');
      return i < 0 ? { org: true, last: l, first: '' } : { org: false, last: l.slice(0, i).trim(), first: l.slice(i + 1).trim() };
    });
    const ini = (first) => first.split(/\s+/).filter(Boolean).map((w) => w.split('-').map((x) => x.charAt(0).toUpperCase() + '.').join('-')).join(' ');
    const apaName = (a) => (a.org ? a.last : `${a.last}, ${ini(a.first)}`);
    const edName = (a) => (a.org ? a.last : `${ini(a.first)} ${a.last}`);
    const end = (s) => (/[.?!]$/.test(s) ? s : s + '.');
    const fixRange = (s) => s.replace(/\s*[-–]\s*/g, '–');
    const link = (s) => (s ? (/^10\.\d/.test(s) ? 'https://doi.org/' + s : s) : '');
    function listJoin(arr, and, oxford) { if (arr.length <= 1) return arr.join(''); if (arr.length === 2) return `${arr[0]}${oxford ? ',' : ''} ${and} ${arr[1]}`; return `${arr.slice(0, -1).join(', ')}, ${and} ${arr[arr.length - 1]}`; }
    function webDate(y, md, lang) {
      const m = /^(\d{1,2})\D+(\d{1,2})$/.exec(md || ''); if (!m) return y;
      const mi = +m[1] - 1; if (mi < 0 || mi > 11) return y;
      return lang === 'en' ? `${y}, ${EN_M[mi]} ${+m[2]}` : `${y}, ${HU_M[mi]} ${+m[2]}.`;
    }
    const seenHu = (s) => { if (!s) return ''; const [y, m, d] = s.split('-'); return `${y}. ${HU_M[+m - 1]} ${+d}.`; };
    const seenEn = (s) => { if (!s) return ''; const [y, m, d] = s.split('-'); return `${+d} ${EN_M[+m - 1]} ${y}`; };

    function generate() {
      const type = typeIn.value, style = styleIn.value, lang = langIn.value, en = lang === 'en';
      const A = people(F('authors')), E = people(F('editors'));
      const y = F('year'), t = F('title'), ed = F('edition'), pub = F('publisher'), place = F('place'), bt = F('booktitle'), j = F('journal'), vol = F('vol'), iss = F('issue'), pg = fixRange(F('pages')), cpg = fixRange(F('cpages')), site = F('site'), url = link(F('link')), seen = F('seen'), md = F('md');
      if (!t) return null;
      const Y = y || (style === 'iso' ? '[é. n.]' : en ? 'n.d.' : 'é. n.');
      let html = '', cite = '';
      const first = A[0] ? A[0].last : (t.split(/\s+/).slice(0, 3).join(' ') + '…');
      if (style === 'apa') {
        let names = A.map(apaName);
        if (names.length > 20) names = [...names.slice(0, 19), '…', names[names.length - 1]];
        const au = names.length > 20 ? names.join(', ') : names.length === 2 ? `${names[0]}, & ${names[1]}` : listJoin(names, '&', false);
        const yr = type === 'web' ? webDate(Y, md, lang) : Y;
        const ord = (n) => ([11, 12, 13].includes(n % 100) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th');
        const edn = ed ? (en ? ` (${ed}${/^\d+$/.test(ed) ? ord(+ed) : ''} ed.)` : ` (${ed}. kiad.)`) : '';
        const head = au ? `${esc(au)} (${esc(yr)}). ` : '';
        const tailYr = au ? '' : ` (${esc(yr)}).`;
        if (type === 'book') html = au ? `${head}<i>${esc(t)}</i>${esc(edn)}. ${pub ? esc(end(pub)) : ''}` : `<i>${esc(t)}</i>${esc(edn)}${tailYr} ${pub ? esc(end(pub)) : ''}`;
        if (type === 'chapter') {
          const eds = listJoin(E.map(edName), '&', false), lab = en ? (E.length > 1 ? 'Eds.' : 'Ed.') : 'Szerk.';
          const pp = cpg ? (en ? ` (pp. ${cpg})` : ` (${cpg}. o.)`) : '';
          html = `${au ? head : ''}${esc(end(t))}${au ? '' : tailYr} In ${eds ? `${esc(eds)} (${lab}), ` : ''}<i>${esc(bt)}</i>${esc(pp)}. ${pub ? esc(end(pub)) : ''}`;
        }
        if (type === 'article') html = `${au ? head : ''}${esc(end(t))}${au ? '' : tailYr} <i>${esc(j)}${vol ? ', ' + esc(vol) : ''}</i>${iss ? `(${esc(iss)})` : ''}${pg ? ', ' + esc(pg) : ''}.`;
        if (type === 'web') html = `${au ? head : ''}<i>${esc(t)}</i>${au ? '.' : tailYr}${site && site !== (A[0] && A[0].last) ? ' ' + esc(end(site)) : ''}`;
        if (url) html += ` ${esc(url)}`;
        const ci = A.length === 0 ? `„${first}”` : A.length === 1 ? A[0].last : A.length === 2 ? `${A[0].last} ${en ? '&' : 'és'} ${A[1].last}` : `${A[0].last} ${en ? 'et al.' : 'és mtsai'}`;
        cite = `(${ci}, ${yr.split(',')[0]})`;
      } else if (style === 'harvard') {
        const and = en ? 'and' : 'és', names = A.map(apaName);
        const au = names.length > 3 ? `${names[0]} ${en ? 'et al.' : 'és mtsai'}` : listJoin(names, and, false).replace(/, (and|és) /, ` $1 `);
        const head = au ? `${esc(au)} (${esc(Y)}) ` : '';
        const qt = (s) => (en ? `‘${s}’` : `„${s}”`);
        const pp = (s) => (en ? `pp. ${s}` : `${s}. o.`);
        const ord = (n) => ([11, 12, 13].includes(n % 100) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th');
        const edn = ed ? (en ? `${ed}${/^\d+$/.test(ed) ? ord(+ed) : ''} edn. ` : `${ed}. kiad. `) : '';
        const pl = [place, pub].filter(Boolean).join(': ');
        if (type === 'book') html = `${head}<i>${esc(t)}</i>. ${esc(edn)}${pl ? esc(end(pl)) : ''}`;
        if (type === 'chapter') { const eds = listJoin(E.map(apaName), and, false); html = `${head}${esc(qt(t))}, in ${eds ? `${esc(eds)} (${en ? (E.length > 1 ? 'eds.' : 'ed.') : 'szerk.'}) ` : ''}<i>${esc(bt)}</i>. ${esc(pl)}${cpg ? ', ' + esc(pp(cpg)) : ''}.`; }
        if (type === 'article') html = `${head}${esc(qt(t))}, <i>${esc(j)}</i>${vol ? ', ' + esc(vol) : ''}${iss ? `(${esc(iss)})` : ''}${pg ? ', ' + esc(pp(pg)) : ''}.`;
        if (type === 'web') html = `${head}<i>${esc(t)}</i>.`;
        if (url) html += en ? ` Available at: ${esc(url)}${seen ? ` (Accessed: ${esc(seenEn(seen))})` : ''}.` : ` Elérhető: ${esc(url)}${seen ? ` (Letöltés: ${esc(seenHu(seen))})` : ''}`;
        const ci = A.length === 0 ? `„${first}”` : A.length === 1 ? A[0].last : A.length <= 3 ? listJoin(A.map((a) => a.last), and, false).replace(/, (and|és) /, ` $1 `) : `${A[0].last} ${en ? 'et al.' : 'és mtsai'}`;
        cite = `(${ci}, ${Y})`;
      } else {
        const up = (a) => (a.org ? a.last : `${a.last.toLocaleUpperCase('hu-HU')}, ${a.first}`);
        const names = A.map(up), au = names.length > 3 ? `${names[0]} et al.` : listJoin(names, 'és', false).replace(/, és /, ' és ');
        const head = au ? `${esc(end(au))} ` : '';
        const edn = ed ? `${ed}. kiad. ` : '';
        const pl = [place, pub].filter(Boolean).join(': ');
        if (type === 'book') html = `${head}<i>${esc(t)}</i>. ${esc(edn)}${esc([pl, Y].filter(Boolean).join(', '))}.`;
        if (type === 'chapter') { const eds = listJoin(E.map(up), 'és', false).replace(/, és /, ' és '); html = `${head}${esc(end(t))} In: ${eds ? `${esc(eds)} (szerk.): ` : ''}<i>${esc(bt)}</i>. ${esc([pl, Y].filter(Boolean).join(', '))}${cpg ? ', ' + esc(cpg) + '. o' : ''}.`; }
        if (type === 'article') html = `${head}${esc(end(t))} <i>${esc(j)}</i>, ${esc(Y)}${vol ? `, ${esc(vol)}. évf.` : ''}${iss ? `, ${esc(iss)}. sz.` : ''}${pg ? `, ${esc(pg)}. o` : ''}.`;
        if (type === 'web') html = `${head}<i>${esc(t)}</i> [online]. ${esc([site, Y].filter(Boolean).join(', '))}${seen ? ` [hivatkozás dátuma: ${esc(seen)}]` : ''}.`;
        if (url) html += ` ${/doi\.org/.test(url) ? 'DOI: ' : 'Elérhető: '}${esc(url)}`;
        cite = `(${A.length === 0 ? `„${first}”` : A.length > 3 ? A[0].last + ' et al.' : listJoin(A.map((a) => a.last), 'és', false).replace(/, és /, ' és ')} ${Y})`;
      }
      html = html.replace(/\s{2,}/g, ' ').replace(/\s+\./g, '.').replace(/\.\./g, '.').trim();
      return { html, text: strip(html), cite };
    }
    function update() {
      const type = typeIn.value;
      qa('[data-cz-show]', p).forEach((el) => { el.hidden = !el.dataset.czShow.split(' ').includes(type); });
      q('[data-cz-langwrap]', p).hidden = styleIn.value === 'iso';
      q('[data-cz-titlelabel]', p).textContent = { book: 'A könyv címe', chapter: 'A fejezet címe', article: 'A cikk címe', web: 'Az oldal vagy cikk címe' }[type];
      cur = generate();
      out.innerHTML = cur ? `<p>${cur.html}</p>` : '<p class="cl-empty">Töltsd ki legalább a címet, és itt rögtön megjelenik a formázott hivatkozás.</p>';
      inOut.innerHTML = cur ? `<p>${esc(cur.cite)} <span class="sd-dim">Idézetnél tedd mögé az oldalszámot is.</span></p>` : '';
    }
    function renderBib() {
      bib.sort((a, b) => a.text.localeCompare(b.text, 'hu'));
      countEl.textContent = bib.length ? `(${bib.length})` : '';
      bibEl.innerHTML = bib.length ? bib.map((b, i) => `<li><span>${b.html}</span><button type="button" class="sd-x" data-del="${i}" aria-label="Törlés">×</button></li>`).join('') : '<li class="cl-empty">Még üres. Az „Irodalomjegyzékbe” gombbal teheted ide a forrásokat, ábécérendben jelennek meg.</li>';
    }
    p.addEventListener('input', (e) => { if (e.target.closest('[data-cz-f], [data-cz-type], [data-cz-style], [data-cz-lang]')) update(); });
    p.addEventListener('change', (e) => { if (e.target.closest('select, input[type=date]')) update(); });
    q('[data-cz-add]', p).addEventListener('click', () => {
      if (!cur) return flash(note, 'Előbb töltsd ki a forrás adatait.');
      if (bib.some((b) => b.text === cur.text)) return flash(note, 'Ez már szerepel a listában.');
      bib.push({ html: cur.html, text: cur.text }); save(KEY, bib); renderBib(); flash(note, 'Hozzáadva.');
    });
    q('[data-cz-copy]', p).addEventListener('click', () => { if (cur) copyRich(`<p>${cur.html}</p>`, cur.text, note); else flash(note, 'Előbb töltsd ki a forrás adatait.'); });
    q('[data-cz-clear]', p).addEventListener('click', () => { qa('[data-cz-f]', p).forEach((x) => { x.value = ''; }); update(); });
    bibEl.addEventListener('click', (e) => { const b = e.target.closest('[data-del]'); if (!b) return; bib.splice(+b.dataset.del, 1); save(KEY, bib); renderBib(); });
    q('[data-cz-bibcopy]', p).addEventListener('click', () => {
      if (!bib.length) return flash(note, 'Az irodalomjegyzék még üres.');
      copyRich(bib.map((b) => `<p style="margin:0 0 6pt 0;padding-left:1.27cm;text-indent:-1.27cm">${b.html}</p>`).join(''), bib.map((b) => b.text).join('\n'), note);
    });
    q('[data-cz-bibreset]', p).addEventListener('click', (e) => confirmBtn(e.currentTarget, () => { bib = []; drop(KEY); renderBib(); }));
    update(); renderBib();
  }

  /* ---------- 5. Formai ellenőrző ---------- */
  {
    const p = q('[data-sd-panel="form"]');
    const ta = q('[data-fx-text]', p), out = q('[data-fx-out]', p), note = q('[data-fx-note]', p);
    const L = '\\p{L}';
    const re = (s, fl = 'giu') => new RegExp(s, fl);
    const ABBR = /(?:^|\s)(pl|stb|ill|ún|kb|dr|vö|uo|ld|lásd|i\.m|kft|zrt|bt|nyrt|sz|o|évf|szerk|kiad|kb|ti|tkp|vagyis)\.$/i;
    const INFORMAL = ['nagyon', 'teljesen', 'abszolút', 'rengeteg', 'szuper', 'brutális', 'persze', 'ugye', 'hát', 'simán', 'tök', 'totál', 'iszonyú', 'borzasztóan', 'durván', 'kb.', 'meg minden', 'satöbbi'];
    const FIRST = ['szerintem', 'úgy gondolom', 'úgy érzem', 'véleményem szerint', 'biztos vagyok benne', 'meggyőződésem'];
    const CLAIM = re(`(\\d+(?:[,.]\\d+)?\\s?%|százalék|kutatások szerint|vizsgálatok szerint|felmérések szerint|tanulmányok szerint|statisztikák szerint|a szakirodalom szerint|szakértők szerint|bebizonyosodott|bizonyított(?:an)?|egyes szerzők|számos kutatás)`, 'iu');
    const CITED = /\([^)]*\d{4}[a-z]?[^)]*\)|\[\d+(?:\s*[-–,]\s*\d+)*\]|[¹²³⁴⁵⁶⁷⁸⁹⁰]|\d{4}[a-z]?\)/u;
    const STOP = new Set('amely amelyek amelyet amikor ahogy ahol akkor annak ennek ezért azonban hogy mert vagy illetve valamint továbbá között szerint alapján során után előtt mellett nélkül miatt számára tehát pedig viszont nemcsak hanem különösen egyaránt egyrészt másrészt melyek melyet olyan ilyen minden mindig nagyon vagyis például'.split(' '));
    const short = (s, n = 14) => { const w = s.trim().split(/\s+/); return esc(w.slice(0, n).join(' ') + (w.length > n ? ' …' : '')); };

    function sentences(text) {
      const parts = text.replace(/\s+/g, ' ').split(/(?<=[.!?…])\s+(?=[„"(\p{Lu}\d])/u), outS = [];
      parts.forEach((s) => { if (outS.length && ABBR.test(outS[outS.length - 1])) outS[outS.length - 1] += ' ' + s; else outS.push(s); });
      return outS.filter((s) => s.trim());
    }
    function run() {
      const text = ta.value.replace(/\r\n?/g, '\n');
      if (!text.trim()) { flash(note, 'Másolj be szöveget az ellenőrzéshez.'); return; }
      const words = text.match(re(`[${L}\\p{N}]+(?:[-'’][${L}\\p{N}]+)*`)) || [];
      const sents = sentences(text), paras = text.split(/\n\s*\n|\n/).filter((x) => x.trim());
      const chars = text.length, noSp = text.replace(/\s/g, '').length, avg = sents.length ? words.length / sents.length : 0;
      const F = [];
      const push = (sev, title, hint, items, fix) => { if (items.length) F.push({ sev, title, hint, items, fix }); };
      const sw = (s) => (s.match(re(`[${L}\\p{N}]+`)) || []).length;

      push('warn', 'Túl hosszú mondatok', '35 szónál hosszabb mondat. Bontsd ketté, így könnyebb követni.', sents.filter((s) => sw(s) > 35).map((s) => `${short(s)} <span class="sd-dim">(${sw(s)} szó)</span>`));
      push('warn', 'Állítás hivatkozás nélkül?', 'Számadat vagy „kutatások szerint” típusú állítás, de nincs mellette hivatkozás. Ha a mondatban mégis van, hagyd figyelmen kívül.', sents.filter((s) => CLAIM.test(s) && !CITED.test(s)).map((s) => short(s, 18)));
      const findList = (list) => list.map((w) => { const m = text.match(re(`(?<![${L}])${w.replace(/[.]/g, '\\.')}(?![${L}])`)); return m ? `<b>${esc(w)}</b> ${m.length}×` : ''; }).filter(Boolean);
      push('info', 'Személyes vélemény', 'Az elemző részekben a „szerintem” helyett írd le, mire alapozod. A saját állásponthoz a tanszéki útmutató szerint fogalmazz.', findList(FIRST));
      push('info', 'Köznyelvi szavak', 'Tudományos szövegben ezek pontatlanok vagy lazák. Helyettük adj konkrét mértéket vagy pontosabb szót.', findList(INFORMAL));

      const toks = (text.toLowerCase().match(re(`[${L}]+`)) || []), seen = new Map(), reps = [];
      toks.forEach((w, i) => {
        if (w.length < 5 || STOP.has(w)) return; const k = w.length >= 7 ? w.slice(0, 6) : w;
        const last = seen.get(k); if (last !== undefined && i - last <= 12 && reps.length < 40) reps.push(`…${esc(toks.slice(Math.max(0, last - 1), i + 2).join(' '))}…`);
        seen.set(k, i);
      });
      push('info', 'Közeli szóismétlés', 'Ugyanaz a szó vagy szótő néhány szón belül kétszer. Nem mindig hiba, de érdemes megnézni.', [...new Set(reps)]);
      push('info', 'Hosszú bekezdések', '250 szónál hosszabb bekezdés. Egy bekezdés egy gondolat.', paras.filter((x) => sw(x) > 250).map((x) => `${short(x, 10)} <span class="sd-dim">(${sw(x)} szó)</span>`));

      const cnt = (r) => (text.match(r) || []).length;
      const fx = [];
      const a = cnt(/ - /g); if (a) fx.push(`<b>${a}×</b> kötőjel gondolatjel helyett („ - ” helyett „ – ”)`);
      const b = cnt(/\d\s?-\s?\d/g); if (b) fx.push(`<b>${b}×</b> kötőjel számtartományban („12-15” helyett „12–15”)`);
      const c = cnt(/—/g); if (c) fx.push(`<b>${c}×</b> angol hosszú gondolatjel („—” helyett „–”)`);
      const d = cnt(/"[^"\n]*"|“[^”\n]*”/g); if (d) fx.push(`<b>${d}×</b> angol idézőjel (magyarul „így”)`);
      const e = cnt(/[^\S\n]{2,}/g); if (e) fx.push(`<b>${e}×</b> dupla szóköz`);
      const g = cnt(/[^\S\n]+[,.;:!?](?!\d)/g); if (g) fx.push(`<b>${g}×</b> szóköz írásjel előtt`);
      const h = cnt(/\.\.\./g); if (h) fx.push(`<b>${h}×</b> három pont („...” helyett „…”)`);
      const k = cnt(re(`[,;](?=[${L}])`, 'gu')); if (k) fx.push(`<b>${k}×</b> hiányzó szóköz vessző vagy pontosvessző után`);
      push('warn', 'Írásjelek', 'Ezeket az „Írásjelek javítása” gomb egy kattintással rendbe teszi.', fx, true);

      const tiles = [['Karakter szóközökkel', nf(chars)], ['Szóközök nélkül', nf(noSp)], ['Szó', nf(words.length)], ['Mondat', nf(sents.length)], ['Becsült oldal', (chars / 1800).toLocaleString('hu-HU', { maximumFractionDigits: 1 })], ['Átlagos mondathossz', `${avg.toLocaleString('hu-HU', { maximumFractionDigits: 1 })} szó`]];
      out.innerHTML = `<div class="sd-tiles">${tiles.map(([l, v]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>
        ${avg > 25 ? '<p class="sd-warn"><span>Az átlagos mondathossz 25 szó fölött van. Ez nehezen olvasható, érdemes rövidebb mondatokkal dolgozni.</span></p>' : ''}
        ${F.length ? F.map((f) => `<div class="sd-find sd-find--${f.sev}"><h3><span class="k-tag${f.sev === 'warn' ? ' k-tag--hot' : ''}">${f.sev === 'warn' ? 'Javítsd' : 'Nézd meg'}</span>${esc(f.title)} <span class="sd-dim">${f.items.length}</span></h3><p class="sd-small">${esc(f.hint)}</p><ul>${f.items.slice(0, 8).map((x) => `<li>${x}</li>`).join('')}${f.items.length > 8 ? `<li class="sd-dim">és még ${f.items.length - 8}</li>` : ''}</ul></div>`).join('') : '<p class="sd-ok">Nem találtam formai hibát. A tartalmat és a hivatkozásokat ettől még nézd át.</p>'}`;
    }
    function fix() {
      let t = ta.value, n = 0;
      const r = (a, b) => { t = t.replace(a, (...m) => { n++; return typeof b === 'function' ? b(...m) : b.replace(/\$(\d)/g, (_, i) => m[+i]); }); };
      r(/\s*—\s*/g, ' – ');
      r(/ - /g, ' – ');
      r(/(\d)\s?-\s?(\d)/g, '$1–$2');
      r(/"([^"\n]*)"/g, '„$1”');
      r(/“([^”\n]*)”/g, '„$1”');
      r(/\.\.\./g, '…');
      r(/[^\S\n]+([,.;:!?])(?!\d)/g, '$1');
      r(re(`([,;])(?=[${L}])`, 'gu'), '$1 ');
      r(/[^\S\n]{2,}/g, ' ');
      ta.value = t; flash(note, n ? `${n} javítás kész. Másold vissza a szöveget a dokumentumodba.` : 'Nem volt javítandó írásjel.'); run();
    }
    q('[data-fx-run]', p).addEventListener('click', run);
    q('[data-fx-fix]', p).addEventListener('click', () => { if (ta.value.trim()) fix(); else flash(note, 'Másolj be szöveget.'); });
    q('[data-fx-sample]', p).addEventListener('click', () => {
      ta.value = 'A távmunka az elmúlt években nagyon gyorsan terjedt el a hazai kis- és középvállalkozásoknál. Kutatások szerint a dolgozók 62%-a elégedettebb, ha hetente legalább két napot otthonról dolgozhat. A jelenség hátterében több tényező áll (Kovács, 2021).\n\nSzerintem a távmunka a jövőben is meghatározó marad - de nem mindenkinek előnyös. A "hibrid" modell, amely az irodai és az otthoni munkavégzést ötvözi, a 2020-2023 közötti időszakban vált általánossá , és a szakirodalom szerint a vezetők szerepe is jelentősen átalakult, hiszen a csapatokat távolról kell irányítaniuk, a teljesítményt új módszerekkel kell mérniük, a munkatársak motivációját pedig olyan eszközökkel kell fenntartaniuk, amelyek a személyes jelenlét nélkül is működnek.';
      run();
    });
  }
})();
