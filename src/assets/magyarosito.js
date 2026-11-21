// Magyarosító: a gépies, fordításízű magyar szöveg jellemző fordulatait keresi meg, a böngészőben.
// Nem AI-detektor: stílusjavaslatokat ad, a szöveg nem megy fel sehova.
(() => {
  const root = document.querySelector('[data-mgtool]');
  if (!root) return;
  const q = (s) => root.querySelector(s);
  const inp = q('[data-mg-in]'), out = q('[data-mg-out]'), list = q('[data-mg-list]'), scoreEl = q('[data-mg-score]'),
    statsEl = q('[data-mg-stats]'), promptEl = q('[data-mg-prompt]'), promptBox = q('[data-mg-promptbox]'), note = q('[data-mg-note]');

  const L = '\\p{L}', B = '(?<![\\p{L}\\p{N}])', E = '(?![\\p{L}\\p{N}])';
  const CATS = { toltelek: 'Üres fordulat', forditas: 'Fordításízű szerkezet', irasjel: 'Írásjel és formátum', mondat: 'Mondatszerkezet' };
  // [azonosító, kategória, minta (szóhatárok nélkül), címke, miért furcsa, javaslat, súly]
  const RULES = [
    ['megjegyezni', 'toltelek', `(?:fontos|érdemes|lényeges)\\s+(?:megjegyezni|kiemelni|hangsúlyozni|megemlíteni|szem előtt tartani)`, 'Fontos megjegyezni, hogy…', 'Üres bevezetés: bejelenti, hogy mondani fog valamit, ahelyett hogy mondaná.', 'Hagyd el, és kezdd rögtön az állítással.', 3],
    ['osszegzes', 'toltelek', `(?:összességében(?: elmondható)?|összefoglalva|mindent egybevetve|összegzésképpen|végső soron)`, 'Összességében elmondható…', 'Iskolás összegző fordulat, rövid szövegnél fölösleges.', 'Ha kell összegzés, mondd ki a lényeget bevezetés nélkül. Rövid szövegnél hagyd el.', 2],
    ['remek-kerdes', 'toltelek', `(?:remek|nagyszerű|kiváló|jó) kérdés`, 'Remek kérdés!', 'A chatbotok udvariassági formulája, szövegben furcsa.', 'Töröld.', 3],
    ['remelem', 'toltelek', `remélem,? (?:ez |ezek )?(?:segít|hasznos)${L}*`, 'Remélem, ez segít', 'Chatbotos zárómondat, egy e-mailben vagy cikkben kilóg.', 'Töröld, vagy írj helyette konkrét következő lépést.', 3],
    ['tovabbi-kerdes', 'toltelek', `ha (?:további|bármilyen|egyéb) kérdés${L}* (?:van|lenne|merül|merülne)${L}*`, 'Ha további kérdésed van…', 'Sablonos zárás, a gépi válaszok végéről ismerős.', 'Töröld, vagy adj meg konkrét elérhetőséget.', 2],
    ['merulj-el', 'toltelek', `(?:merülj(?:ünk|enek)?|merüljön) el|belemerül${L}*`, 'Merüljünk el…', 'Az angol „dive into” tükörfordítása.', 'Nézzük meg, vegyük sorra, vagy kezdd rögtön a témával.', 3],
    ['kulcsfontossagu', 'toltelek', `kulcsfontosságú${L}*|kulcsszerep${L}*`, 'kulcsfontosságú, kulcsszerep', 'Túlhasznált erősítő, a gépi szövegekben szinte minden kulcsfontosságú.', 'fontos, döntő, elengedhetetlen, vagy hagyd el.', 1.5],
    ['szerepet-jatszik', 'forditas', `szerepet játsz${L}*`, 'szerepet játszik', 'Az angol „plays a role” tükörfordítása.', 'szerepe van benne, hat rá, múlik rajta.', 2],
    ['rohano-vilag', 'toltelek', `a mai (?:rohanó|gyorsan változó|digitális|modern) (?:világ|kor)${L}*|a digitális korban`, 'a mai rohanó világban', 'Elcsépelt nyitány, semmit nem tesz hozzá.', 'Töröld, és kezdd a konkrét témával.', 3],
    ['zokkenomentes', 'forditas', `zökkenőmentes${L}*`, 'zökkenőmentes', 'A „seamless” tükörfordítása, magyarul ritkán természetes.', 'gond nélkül, simán, egyszerűen.', 2],
    ['holisztikus', 'toltelek', `holisztikus${L}*`, 'holisztikus', 'Divatszó, ritkán mond konkrétumot.', 'átfogó, teljes, vagy írd le, mit értesz rajta.', 2],
    ['robusztus', 'forditas', `robusztus${L}*`, 'robusztus', 'A „robust” tükörfordítása.', 'megbízható, strapabíró, stabil.', 1.5],
    ['kovetkezo-szint', 'forditas', `a következő szintre`, 'a következő szintre emel', 'A „take it to the next level” tükörfordítása.', 'jobbá tesz, fejleszt, előrelép.', 3],
    ['jatekvalto', 'forditas', `játékváltó${L}*|game ?changer${L}*`, 'játékváltó', 'A „game changer” szó szerinti fordítása.', 'fordulópont, mindent megváltoztat.', 3],
    ['legyen-szo', 'forditas', `legyen (?:szó|az)(?: akár)?`, 'Legyen szó akár…, akár…', 'A „whether it’s… or…” tükörfordítása, a gépi szövegek kedvence.', 'Sorold fel egyszerűen: „marketingben és ügyfélszolgálatban is”.', 2],
    ['ebben-a-cikkben', 'toltelek', `ebben a (?:cikkben|bejegyzésben|posztban|útmutatóban|írásban) (?:megvizsgáljuk|bemutatjuk|áttekintjük|körbejárjuk|megnézzük|felfedezzük)`, 'Ebben a cikkben megvizsgáljuk…', 'Tartalomjegyzék mondatban: ígéret a tartalom helyett.', 'Kezdd rögtön az első hasznos információval.', 2],
    ['kez-a-kezben', 'toltelek', `kéz a kézben jár${L}*`, 'kéz a kézben jár', 'Elcsépelt kép.', 'összefügg, együtt jár.', 1.5],
    ['nem-titok', 'toltelek', `nem titok,? hogy`, 'Nem titok, hogy…', 'Sablonos felvezetés.', 'Hagyd el, és mondd ki az állítást.', 2],
    ['utazas', 'toltelek', `izgalmas utazás${L}*|egy utazás kezdete`, 'izgalmas utazás', 'A „journey” metafora tükörfordítása.', 'folyamat, út, vagy írd le konkrétan.', 2],
    ['ne-feledd', 'toltelek', `ne feled(?:d|jük|je|jétek)`, 'Ne feledd…', 'Kioktató, sablonos felszólítás.', 'Írd le egyszerűen a teendőt.', 1.5],
    ['egyedulallo', 'toltelek', `egyedülálló (?:lehetőség|élmény|megoldás)${L}*`, 'egyedülálló lehetőség', 'Reklámszöveg-ízű túlzás.', 'Írd le, mitől különleges.', 1.5],
    ['kaput-nyit', 'forditas', `(?:új )?(?:kapukat|kaput|lehetőségeket) nyit${L}*`, 'új kapukat nyit', 'Az „opens new doors” tükörfordítása.', 'lehetővé tesz, új esélyt ad, vagy írd le, mit.', 2],
    ['szabadjara', 'forditas', `szabadjára enged${L}*|fedezd fel|tapasztald meg`, 'engedd szabadjára, fedezd fel', 'Az angol reklámnyelv („unleash”, „discover”) tükörfordítása.', 'Írd le egyszerűen, mit kap az olvasó.', 2],
    ['nem-csak-hanem', 'mondat', `nem (?:csak|csupán|pusztán)(?:(?![.!?\\n]).){1,90}?hanem`, 'nem csupán…, hanem…', 'Önmagában helyes, de a gépi szövegekben bekezdésenként előjön.', 'Írd két egyszerű állításként, vagy „és … is” szerkezettel.', 1],
    ['altal', 'forditas', `által`, '… által', 'Szenvedő szerkezet angol mintára, nehézkes.', '„a csapat által készített” helyett „a csapat készítette”.', 1],
    ['kerul-asra', 'forditas', `ker(?:ül|ült|ülnek|ültek|ülhet|ülne|ülnének)\\s+${L}+(?:ásra|ésre)`, 'kerül megrendezésre', 'Hivatalos, terpeszkedő szerkezet.', '„kerül megrendezésre” helyett „megrendezik”.', 2],
    ['kerul-sor', 'forditas', `(?:kerül|került|kerülne) sor${L}*|sor (?:kerül|került)`, 'sor kerül rá', 'Hivatalos, körülményes szerkezet.', '„sor kerül a bevezetésre” helyett „bevezetik”.', 1.5],
    ['rendelkezik', 'forditas', `${L}+(?:val|vel)\\s+rendelkez${L}*`, '…-val rendelkezik', 'A „has / possesses” merev fordítása.', '„nagy tapasztalattal rendelkezik” helyett „nagy a tapasztalata”.', 1.5],
    ['annak-erdekeben', 'forditas', `annak érdekében,? hogy`, 'annak érdekében, hogy', 'Hivatalos töltelék.', 'hogy, azért, hogy.', 1.5],
    ['abban-az-esetben', 'forditas', `abban az esetben,? ha`, 'abban az esetben, ha', 'Három szó egy helyett.', 'ha', 1.5],
    ['tekintettel', 'forditas', `tekintettel arra,? hogy|arra való tekintettel`, 'tekintettel arra, hogy', 'Hivatali fordulat.', 'mivel, mert.', 1.5],
    ['lehetove-teszi', 'forditas', `lehetővé te(?:szi|szik|tte|tték|sz|szünk|heti)${L}*`, 'lehetővé teszi, hogy…', 'Az „enables / allows you to” tükörfordítása.', '„lehetővé teszi, hogy elmentsd” helyett „elmentheted”.', 1.5],
    ['segit-abban', 'forditas', `segít(?:enek|het|hetnek)?\\s+abban,? hogy`, 'segít abban, hogy…', 'A „helps you to” tükörfordítása.', '„segít abban, hogy gyorsabban dolgozz” helyett „gyorsabban dolgozhatsz vele”.', 1],
    ['torteno', 'forditas', `${L}+ történő`, '… történő', 'Terpeszkedő melléknévi szerkezet.', '„online történő vásárlás” helyett „online vásárlás”.', 1],
    ['ezaltal', 'mondat', `ezáltal|ily módon|ennek eredményeképpen|ennek eredményeként`, 'ezáltal, ily módon', 'Gépies kötőszó, ritkán kell.', 'Kösd egyszerűen: „így”, „ezért”, vagy kezdj új mondatot.', 1],
    ['mondatkezdo', 'mondat', `(?<=(?:^|[.!?]\\s+))(?:Emellett|Továbbá|Ezenkívül|Ezen felül|Mi több|Ráadásul|Ugyanakkor)`, 'Továbbá, Emellett a mondat elején', 'Sorozatban használt töltelék kötőszavak, felsorolásízűvé teszik a szöveget.', 'Hagyd el, a mondatok sorrendje magától is összeköti őket.', 1],
    ['folyamatosan', 'toltelek', `folyamatosan (?:fejlődő|változó|bővülő|növekvő)`, 'folyamatosan fejlődő', 'Semmitmondó jelző.', 'Hagyd el, vagy írd le, mi változik.', 1.5],
    ['vonatkozasaban', 'forditas', `vonatkozásában|tekintetében`, 'vonatkozásában, tekintetében', 'Hivatali stílus.', 'esetében, -nál/-nél, vagy fogalmazd át.', 1],
    ['alapveto', 'toltelek', `alapvető fontosságú`, 'alapvető fontosságú', 'Felfújt jelző.', 'fontos, vagy hagyd el.', 1.5],
    ['egyik-leg', 'forditas', `az egyik leg${L}+`, 'az egyik leg…', 'A „one of the most” mintája, a gépi szövegekben gyakori.', 'Ha lehet, állítsd egyenesen, vagy hozz konkrét példát.', 0.7],
    ['szamos', 'toltelek', `számos`, 'számos', 'Önmagában jó szó, de a gépi szövegekben túl sűrű.', 'sok, több, vagy egy pontos szám.', 0.5],
    ['gondolatjel', 'irasjel', `—`, 'Angol gondolatjel (—)', 'A hosszú, szóköz nélküli vonás az angol írás jele, és a gépi szövegek egyik legárulkodóbb nyoma.', 'Magyarul nagykötőjel szóközzel ( – ), de legtöbbször jobb a vessző vagy a pont.', 2],
    ['idezojel', 'irasjel', `[“"]`, 'Angol idézőjel', 'Magyarul alul nyit, felül zár: „így”.', 'Cseréld magyar idézőjelre („…”).', 1],
    ['markdown', 'irasjel', `\\*\\*|^#{1,6}[ \\t]`, 'Formázójel maradt (**, ##)', 'A chatből kimásolt jelölés.', 'Az AI-szöveg tisztító egy kattintással eltünteti.', 2],
    ['ezres', 'irasjel', `\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?`, 'Angol számformátum (12,500.50)', 'Magyarul az ezreseket szóköz választja el, a tizedesjel vessző.', '12 500,50', 1.5],
    ['datum', 'irasjel', `(?:január|február|március|április|május|június|július|augusztus|szeptember|október|november|december) \\d{1,2},? \\d{4}|\\d{1,2}\\/\\d{1,2}\\/\\d{4}`, 'Angol dátumsorrend', 'Magyarul év, hónap, nap a sorrend.', '2026. november 17.', 2],
  ];
  const compiled = RULES.map(([id, cat, src, label, why, tip, w]) => ({ id, cat, label, why, tip, w, re: new RegExp(`${B}(?:${src})${E}`, 'gimu') }));

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const words = (t) => (t.match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu) || []);

  function analyse(text) {
    const hits = [];
    for (const r of compiled) { r.re.lastIndex = 0; let m; while ((m = r.re.exec(text))) { if (!m[0]) { r.re.lastIndex++; continue; } hits.push({ s: m.index, e: m.index + m[0].length, r, t: m[0] }); } }
    // mondatok: hosszú mondat és ismétlődő mondatkezdés
    const sentences = []; const sre = /[^.!?\n]+[.!?]*/g; let sm;
    while ((sm = sre.exec(text))) { const raw = sm[0]; const lead = raw.length - raw.trimStart().length; const w = words(raw); if (w.length) sentences.push({ s: sm.index + lead, e: sm.index + raw.trimEnd().length, w }); }
    const longRule = { id: 'hosszu', cat: 'mondat', label: 'Túl hosszú mondat (30+ szó)', why: 'A hosszú, sok tagmondatos mondat nehezen követhető, és fordításízű.', tip: 'Bontsd két-három rövidebb mondatra.', w: 1 };
    sentences.forEach((x) => { if (x.w.length > 30) hits.push({ s: x.s, e: x.e, r: longRule, t: x.w.slice(0, 6).join(' ') + '…', soft: true }); });
    // címsor nagybetűvel (angol Title Case)
    const tcRule = { id: 'title-case', cat: 'irasjel', label: 'Angolos nagybetűs cím', why: 'Az angol címekben minden fontos szó nagybetűs, a magyarban csak az első.', tip: '„Hogyan Írj Jó Promptot” helyett „Hogyan írj jó promptot”.', w: 1.5 };
    let off = 0;
    text.split('\n').forEach((line) => { const w = words(line); const long = w.filter((x) => x.length > 3), plain = long.filter((x) => /^\p{Lu}\p{Ll}+$/u.test(x)); if (w.length >= 3 && w.length <= 12 && plain.length >= 3 && long.every((x) => /^\p{Lu}/u.test(x)) && !/[.!?:]$/.test(line.trim())) hits.push({ s: off, e: off + line.length, r: tcRule, t: line.trim() }); off += line.length + 1; });
    // átfedések: a korábban kezdődő, hosszabb találat marad; a hosszú mondat csak alá húzás, nem ütközik
    const marks = hits.filter((h) => !h.soft).sort((a, b) => a.s - b.s || b.e - a.e);
    const kept = []; let end = -1; marks.forEach((h) => { if (h.s >= end) { kept.push(h); end = h.e; } });
    const w = words(text), wc = w.length;
    const global = [];
    const egy = w.filter((x) => x.toLowerCase() === 'egy').length;
    if (wc >= 60 && egy / wc > 0.035) global.push({ r: { id: 'egy', cat: 'forditas', label: 'Sok „egy” névelő', why: `A szövegben ${egy} „egy” szerepel (${(egy / wc * 100).toFixed(1)} szavanként százból). Ez az angol „a / an” tükörfordításának jele, a magyar sokszor elhagyja.`, tip: '„Ez egy remek eszköz” helyett „Remek eszköz”.', w: 2 }, n: 1 });
    const starts = {}; sentences.forEach((x) => { const k = x.w[0].toLowerCase(); starts[k] = (starts[k] || 0) + 1; });
    const rep = Object.entries(starts).filter(([k, n]) => n >= 3 && sentences.length >= 5 && k.length > 1);
    if (rep.length) global.push({ r: { id: 'kezdes', cat: 'mondat', label: 'Ismétlődő mondatkezdés', why: `Több mondat kezdődik ugyanígy: ${rep.map(([k, n]) => `„${k}” (${n}×)`).join(', ')}.`, tip: 'Változtass a sorrenden, vagy vond össze a mondatokat.', w: 1 }, n: 1 });
    const excl = (text.match(/!/g) || []).length;
    if (excl > 3) global.push({ r: { id: 'felkialtas', cat: 'irasjel', label: 'Sok felkiáltójel', why: `${excl} felkiáltójel van a szövegben. Erőltetett lelkesedésnek hat.`, tip: 'Hagyj meg legfeljebb egyet.', w: 1 }, n: excl - 3 });
    // pontszám: súlyozott találat 100 szóra vetítve
    const weight = kept.reduce((a, h) => a + h.r.w, 0) + hits.filter((h) => h.soft).reduce((a, h) => a + h.r.w, 0) + global.reduce((a, g) => a + g.r.w * Math.min(g.n, 3), 0);
    const density = wc ? weight / wc * 100 : 0;
    const score = wc ? Math.max(0, Math.min(100, Math.round(100 - 13 * Math.sqrt(density)))) : null;
    return { kept, soft: hits.filter((h) => h.soft), global, wc, sentences, score };
  }

  function render(text, res) {
    // kiemelés: a hosszú mondatok aláhúzást, a fordulatok jelölést kapnak
    const pts = new Set([0, text.length]); res.kept.forEach((h) => { pts.add(h.s); pts.add(h.e); }); res.soft.forEach((h) => { pts.add(h.s); pts.add(h.e); });
    const cuts = [...pts].sort((a, b) => a - b); let html = '';
    for (let i = 0; i < cuts.length - 1; i++) {
      const a = cuts[i], b = cuts[i + 1], seg = esc(text.slice(a, b));
      const hit = res.kept.find((h) => h.s <= a && h.e >= b), long = res.soft.find((h) => h.s <= a && h.e >= b);
      let s = seg;
      if (hit) s = `<mark class="mg-hit mg-${hit.r.cat}" data-r="${hit.r.id}" title="${esc(hit.r.label + ': ' + hit.r.tip)}">${s}</mark>`;
      if (long) s = `<span class="mg-long" title="Túl hosszú mondat">${s}</span>`;
      html += s;
    }
    out.innerHTML = html || '<p class="cl-empty">Itt jelennek meg a kiemelések.</p>';
  }

  function group(res) {
    const g = new Map();
    [...res.kept, ...res.soft].forEach((h) => { const k = h.r.id; if (!g.has(k)) g.set(k, { r: h.r, n: 0, ex: [] }); const x = g.get(k); x.n++; const t = h.t.trim(); if (x.ex.length < 3 && !x.ex.includes(t)) x.ex.push(t); });
    res.global.forEach((x) => g.set(x.r.id, { r: x.r, n: x.n, ex: [] }));
    return [...g.values()].sort((a, b) => b.r.w * b.n - a.r.w * a.n);
  }

  function verdict(sc) {
    if (sc >= 85) return ['Természetes', 'jo'];
    if (sc >= 55) return ['Kis simítás kell', 'kozep'];
    if (sc >= 35) return ['Érezhetően gépies', 'gyenge'];
    return ['Erősen fordításízű', 'rossz'];
  }

  // biztonságos, automatikus javítások: csak ott, ahol a csere nem változtat a jelentésen
  const MONTHS = 'január|február|március|április|május|június|július|augusztus|szeptember|október|november|december';
  const FIXES = [
    ['bevezető', /(?:fontos|érdemes|lényeges)\s+(?:megjegyezni|kiemelni|hangsúlyozni|megemlíteni|szem előtt tartani),?\s+hogy\s+/giu, ''],
    ['összegzés', /(?:összességében elmondható|összefoglalva elmondható|mindent egybevetve elmondható),?\s+hogy\s+/giu, ''],
    ['nyitány', /(?<=^|[.!?]\s+)a mai (?:rohanó|gyorsan változó|digitális) világban,?\s+/gimu, ''],
    ['udvariassági formula', /(?<=^|[.!?]\s+|\n)(?:ez (?:egy )?)?(?:remek|nagyszerű|kiváló) kérdés[!.]\s*/gimu, ''],
    ['chatbotos zárás', /(?<=^|[.!?]\s+|\n)remélem,? (?:ez |ezek )?(?:segít|hasznos)[^.!?\n]*[.!?]\s*/gimu, ''],
    ['chatbotos zárás', /(?<=^|[.!?]\s+|\n)ha (?:további|bármilyen|egyéb) kérdés[^.!?\n]*[.!?]\s*/gimu, ''],
    ['abban az esetben, ha', /abban az esetben,?\s+ha/giu, 'ha'],
    ['annak érdekében, hogy', /annak érdekében,?\s+hogy/giu, 'hogy'],
    ['tekintettel arra, hogy', /tekintettel arra,?\s+hogy/giu, 'mivel'],
    ['gondolatjel', /\s*—\s*/gu, ' – '],
    ['idézőjel', /[“"]([^“”"\n]{1,300})[”"]/gu, '„$1”'],
    ['formázójel', /\*\*([^*\n]+)\*\*/gu, '$1'],
    ['formázójel', /^#{1,6}[ \t]+/gmu, ''],
    ['dátum', new RegExp(`(${MONTHS}) (\\d{1,2}),? (\\d{4})`, 'giu'), (m, mo, d, y, off, str) => `${y}. ${mo.toLowerCase()} ${d}` + (str[off + m.length] === '.' ? '' : '.')],
    ['számformátum', /(?<![\d.,])(\d{1,3}(?:,\d{3})+)(?:\.(\d+))?(?![\d,])/gu, (m, a, b) => a.replace(/,/g, '\u00a0') + (b ? ',' + b : '')],
  ];
  function autoFix(text) {
    let t = text, n = 0; const kinds = {};
    FIXES.forEach(([k, re, rep]) => { t = t.replace(re, (...a) => { n++; kinds[k] = (kinds[k] || 0) + 1; return typeof rep === 'function' ? rep(...a) : a[0].replace(new RegExp(re.source, re.flags.replace('g', '')), rep); }); });
    // mondat eleji nagybetű a törlések után
    t = t.replace(/(^|(?<!\d)[.!?]\s+|\n)(\p{Ll})/gu, (m, a, c) => a + c.toUpperCase()).replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    return { t, n, kinds };
  }

  let lastFixed = '';
  function run() {
    const text = inp.value.replace(/\r\n?/g, '\n');
    if (!text.trim()) { out.innerHTML = '<p class="cl-empty">Itt jelennek meg a kiemelések.</p>'; list.innerHTML = ''; scoreEl.hidden = true; statsEl.textContent = ''; promptBox.hidden = true; return; }
    const res = analyse(text); render(text, res); const groups = group(res);
    const avg = res.sentences.length ? Math.round(res.wc / res.sentences.length) : 0;
    statsEl.textContent = `${res.wc} szó, ${res.sentences.length} mondat, átlag ${avg} szó/mondat`;
    if (res.wc < 25) { scoreEl.hidden = true; } else {
      const [v, cls] = verdict(res.score); scoreEl.hidden = false; scoreEl.className = `mg-score mg-score--${cls}`;
      scoreEl.innerHTML = `<b>${res.score}</b><span><strong>${v}</strong><em>természetességi mutató (100 a legjobb)</em></span>`;
    }
    list.innerHTML = groups.length ? groups.map((x) => `<li class="mg-item mg-${x.r.cat}" data-r="${x.r.id}"><div class="mg-item-h"><span class="mg-cat">${CATS[x.r.cat]}</span><strong>${esc(x.r.label)}</strong><span class="mg-n">${x.n}×</span></div><p>${esc(x.r.why)}</p><p class="mg-tip"><b>Javaslat:</b> ${esc(x.r.tip)}</p>${x.ex.length ? `<p class="mg-ex">${x.ex.map((e) => `<span>${esc(e.slice(0, 80))}</span>`).join('')}</p>` : ''}</li>`).join('')
      : '<li class="mg-item mg-ok"><strong>Nem találtam jellemző gépies fordulatot.</strong><p>Ettől a szöveg még lehet hosszú vagy unalmas: olvasd fel hangosan, ott hallod meg a döccenőket.</p></li>';
    const fx = autoFix(text); lastFixed = fx.t; promptEl.textContent = fx.t; promptBox.hidden = false;
    const left = groups.filter((x) => !['megjegyezni', 'osszegzes', 'rohano-vilag', 'remek-kerdes', 'remelem', 'tovabbi-kerdes', 'abban-az-esetben', 'annak-erdekeben', 'tekintettel', 'gondolatjel', 'idezojel', 'markdown', 'datum', 'ezres'].includes(x.r.id)).length;
    q('[data-mg-fixinfo]').textContent = fx.n ? `${fx.n} javítás automatikusan: ${Object.entries(fx.kinds).map(([k, v]) => `${k} (${v})`).join(', ')}.${left ? ` A többi ${left} jelölt típust érdemes kézzel átnézni.` : ''}` : 'Ebben a szövegben nem volt automatikusan javítható hiba.' + (left ? ` A jelölt helyeket érdemes kézzel átnézni.` : '');
  }

  let t; inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 250); });
  q('[data-mg-sample]').addEventListener('click', () => { inp.value = q('[data-mg-sample-text]').content.textContent.trim(); run(); inp.focus(); });
  q('[data-mg-clear]').addEventListener('click', () => { inp.value = ''; run(); inp.focus(); });
  q('[data-mg-copy]').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastFixed); note.textContent = 'A javított szöveg kimásolva.'; }
    catch { note.textContent = 'Nem sikerült a másolás. Jelöld ki a szöveget, és másold kézzel.'; }
    if (window.gtag) window.gtag('event', 'magyarosito_copy');
  });
  // kattintás egy kiemelésre: a hozzá tartozó magyarázat felvillan
  out.addEventListener('click', (e) => { const m = e.target.closest('mark[data-r]'); if (!m) return; const li = list.querySelector(`[data-r="${m.dataset.r}"]`); if (li) { li.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); li.classList.remove('is-flash'); void li.offsetWidth; li.classList.add('is-flash'); } });
  list.addEventListener('click', (e) => { const li = e.target.closest('.mg-item[data-r]'); if (!li) return; const on = !li.classList.contains('is-on'); list.querySelectorAll('.is-on').forEach((x) => x.classList.remove('is-on')); out.querySelectorAll('.is-on').forEach((x) => x.classList.remove('is-on')); if (on) { li.classList.add('is-on'); out.querySelectorAll(`mark[data-r="${li.dataset.r}"]`).forEach((x) => x.classList.add('is-on')); const f = out.querySelector(`mark[data-r="${li.dataset.r}"]`); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } });
  if (inp.value.trim()) run();
})();
