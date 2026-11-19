/* Zoni, a promptkereső segéd. Mesterséges intelligencia és szerver nélkül: a böngészőben keres a promptok és útmutatók között. */
(function () {
  if (window.__zoni) return; window.__zoni = 1;
  var ASSET = '/assets/zoni/';
  var IMG = function (n) { return (window.ZONI_IMG && window.ZONI_IMG[n]) || ASSET + n; };
  var VER = ((document.currentScript && document.currentScript.src) || '').split('v=')[1] || '1';
  var data = null, loading = null;

  function loadData() {
    if (data) return Promise.resolve(data);
    if (window.ZONI_ADAT) { data = window.ZONI_ADAT; return Promise.resolve(data); }
    if (loading) return loading;
    loading = new Promise(function (ok, fail) {
      var s = document.createElement('script');
      s.src = '/assets/zoni-adat.js?v=' + VER;
      s.onload = function () { data = window.ZONI_ADAT; ok(data); };
      s.onerror = fail; document.head.appendChild(s);
    });
    return loading;
  }

  var norm = function (s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' '); };
  var STOP = ' hogy egy az a es meg kell kellene akarok szeretnek szeretnem valami valamit amit ami nekem neki tudsz tudnal segits segiteni hogyan mit irj irni keszits keszitsd csinalj csinalni legyen lenne kerlek pls van nincs vagy de is mar most ehhez ahhoz hoz rol ban ben nak nek val vel prompt promptot irnek irok kernek csinalnek keresek kezelese kezeles javitasa javitas keszitese keszites tervezese tervezes irasa iras segitseg ';
  // összetett szavak szétszedése a gyakori utótagnál: "marketingterv" -> marketing + terv
  var HEADS = ['bejegyzes', 'strategia', 'koszonto', 'hirdetes', 'ajanlat', 'kampany', 'leiras', 'naptar', 'szoveg', 'beszed', 'otlet', 'level', 'poszt', 'lista', 'cikk', 'terv'];
  var PARTS = {};
  var split = function (w) {
    for (var i = 0; i < HEADS.length; i++) { var h = HEADS[i], j = w.indexOf(h); if (j >= 4 && w.length - j - h.length <= 3) { PARTS[stem(w)] = [stem(w.slice(0, j)), stem(w.slice(j))]; return [w, w.slice(0, j), w.slice(j)]; } }
    return [w];
  };
  var tokens = function (q) { var out = []; norm(q).split(' ').forEach(function (w) { if (w.length > 2 && STOP.indexOf(' ' + w + ' ') < 0) out = out.concat(split(w)); }); return out; };
  // magyar ragok miatt szótő helyett szóeleji egyezés: "matricat" -> "matri"
  // magyar toldalékok levágása (ékezet nélkül), hogy "logot", "meset", "kutyamrol" is találjon
  var SUF = ['jaimat','aimat','eimet','ainak','einek','okat','eket','akat','unkat','unknak','nak','nek','bol','rol','tol','hoz','hez','ert','val','vel','ban','ben','nal','nel','ig','ba','be','ra','re','on','en','ot','at','et','ok','ek','ak','om','am','em','unk','ink','ja','je','os','as','es','t','m'];
  var SYN = { kutya: 'kisallat', kutyam: 'kisallat', kutyus: 'kisallat', kutyusom: 'kisallat', macskam: 'kisallat', cicam: 'kisallat', macska: 'kisallat', cica: 'kisallat', haziallat: 'kisallat', allat: 'kisallat', dal: 'dal', zene: 'dal', song: 'dal', logo: 'logo', cv: 'oneletrajz', resume: 'oneletrajz', fb: 'facebook', insta: 'instagram', ig: 'instagram', email: 'level', mail: 'level', recept: 'recept', mese: 'mese', esti: 'mese', kep: 'kepgeneral', kepe: 'kepgeneral', kepet: 'kepgeneral', kepek: 'kepgeneral', foto: 'foto', ppt: 'prezentaci', powerpoint: 'prezentaci', diasor: 'prezentaci', slide: 'prezentaci', nevnap: 'koszonto', szulinap: 'koszonto', reklam: 'hirdetes', ajanlolevel: 'ajanlas', ajanlolevelet: 'ajanlas', jegyzokonyv: 'jegyzet', jegyzokonyvet: 'jegyzet' };
  var SYNV = {}; Object.keys(SYN).forEach(function (k) { SYNV[SYN[k]] = 1; });
  // egyetlen toldalékot vágunk le: a többszöri vágás túl rövid tőhöz vezetett ("köszöntőt" -> "kosz")
  var stem = function (w) {
    if (SYN[w]) return SYN[w];
    for (var i = 0; i < SUF.length; i++) { var x = SUF[i]; if (w.length - x.length >= 4 && w.slice(-x.length) === x) { w = w.slice(0, -x.length); break; } }
    return SYN[w] || w;
  };
  // szóeleji egyezés, vagy hosszú közös eleje (összetett szavak: "felmondolevel" ~ "felmondas")
  var match = function (word, t) {
    if (word.indexOf(t) === 0) return (t.length > 4 || SYNV[t] || word.length <= t.length + 3) ? 1 : 0;
    // a szó csak az összetett kérdés eleje ("lakas" ~ "lakasfelujitas"): gyenge egyezés
    if (word.length >= 5 && word.length < t.length && t.indexOf(word) === 0) return 0.5;
    if (t.length >= 5 && word.length >= 5) { var k = 0; while (k < t.length && k < word.length && t[k] === word[k]) k++; if (k >= 7 || (k >= 5 && k >= 0.75 * Math.min(t.length, word.length))) return 0.8; }
    return 0;
  };

  var sw = function (txt) { var a = norm(txt).split(' ').filter(Boolean); return a.concat(a.map(stem)); };
  function search(q) {
    var ts = tokens(q).map(stem).filter(function (t, i, a) { return a.indexOf(t) === i; }); if (!ts.length) return [];
    data.p.forEach(function (p) { if (!p._w) p._w = [[sw(p.t), 4], [sw(p.k), 3], [sw(p.c), 2], [sw(p.s), 1]]; });
    data.g.forEach(function (g) { if (!g._w) g._w = [[sw(g.t), 3], [sw(g.s), 1]]; });
    var all = data.p.concat(data.g), N = all.length;
    // ritkasági súly: ami kevés promptban fordul elő, az jellemzőbb
    var idf = {};
    ts.forEach(function (t) {
      var df = 0;
      all.forEach(function (o) { if (o._w.some(function (f) { return f[0].some(function (w) { return match(w, t); }); })) df++; });
      idf[t] = df ? Math.log(1 + N / df) : 0;
    });
    // ha az összetett szó egészében is előfordul valahol, a darabjai csak zajt adnának
    Object.keys(PARTS).forEach(function (w) { if (idf[w]) ts = ts.filter(function (t) { return PARTS[w].indexOf(t) < 0 || t === w; }); });
    var top = ts.reduce(function (a, t) { return idf[t] > (idf[a] || 0) ? t : a; }, ts[0]);
    var score = function (o) {
      var sc = 0, hit = 0, tot = 0;
      ts.forEach(function (t) {
        var got = 0; tot += idf[t];
        o._w.forEach(function (f) { var words = f[0]; for (var i = 0; i < words.length; i++) { var m = match(words[i], t); if (m) { got = Math.max(got, f[1] * m); if (m === 1) break; } } });
        if (got) { sc += got * idf[t]; hit += idf[t]; }
      });
      var best = top && o._w[0][0].some ? o._w[0][0].some(function (w) { return match(w, top); }) : false;
      return tot ? sc * (hit / tot) * (best ? 1.25 : 1) : 0;
    };
    var out = [];
    data.p.forEach(function (p) { var s = score(p); if (s > 3) out.push({ o: p, s: s, g: 0 }); });
    data.g.forEach(function (g) { var s = score(g) * 0.8; if (s > 4) out.push({ o: g, s: s, g: 1 }); });
    out.sort(function (a, b) { return b.s - a.s; });
    // csak az élmezőny: ami a legjobbnak a felét sem éri el, az zaj
    return out.filter(function (r) { return r.s >= out[0].s * 0.5; }).slice(0, 4);
  }

  // gyakori kérdések: előre megírt rövid válasz és egy hasznos link
  var FAQ = null;
  var faqs = function () { if (!FAQ) FAQ = (data.f || []).map(function (x) { return { k: new RegExp(x.k), a: x.a, l: x.l }; }); return FAQ; };

  var CHIPS = [
    { t: 'Képet szeretnék', a: 'Képgeneráláshoz itt vannak a kipróbált promptjaink, mindegyik mellett mintakép. Írd be, mit szeretnél (például matrica, falikép, logó), és megkeresem.', q: 'kep', link: ['/temak/kepgeneralas/', 'Összes képes prompt'] },
    { t: 'Szöveget írnék', a: 'E-mail, köszöntő, poszt, hirdetés vagy hivatalos levél? Írd be röviden, mit és kinek írnál.', link: ['/temak/mindennapok/', 'Hétköznapi szövegek'] },
    { t: 'Munkához kell', a: 'Irodai munka, vezetés, értékesítés, marketing: mondd meg, milyen feladatod van, és mutatok hozzá promptot.', link: ['/gyujtemenyek/', 'Kinek mi való?'] },
    { t: 'Tanuláshoz kell', a: 'Diákoknak és tanároknak is van bőven: jegyzet, felkészülés, óravázlat, dolgozat. Mit tanulnál vagy tanítanál?', link: ['/temak/tanulas/', 'Tanulás témakör'] },
    { t: 'Nem tudom, hol kezdjem', a: 'Semmi gond! A gyorstalpaló tíz perc alatt megmutatja az alapokat, utána pedig bármelyik promptot kipróbálhatod.', link: ['/utmutatok/ai-gyorstalpalo-kezdoknek/', 'AI-gyorstalpaló kezdőknek'] }
  ];

  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var btn = el('button', 'zoni-btn');
  btn.type = 'button'; btn.setAttribute('aria-label', 'Zoni, a promptkereső segéd megnyitása'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<img src="' + IMG('zoni-fej.webp') + '" alt="" width="58" height="53"><span class="zoni-btn-tip">Segíthetek?</span>';

  var panel = el('section', 'zoni-panel');
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Zoni, a promptkereső segéd'); panel.hidden = true;
  panel.innerHTML =
    '<div class="zoni-avatar" aria-hidden="true"></div><header class="zoni-head"><span class="zoni-mini zoni-mini--head" aria-hidden="true" style="background-image:url(&quot;' + IMG('zoni-fej.webp') + '&quot;)"></span><div><strong>Zoni</strong><span>Promptkereső segéd</span></div><button type="button" class="zoni-x" aria-label="Bezárás"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></header>' +
    '<div class="zoni-log" aria-live="polite"></div>' +
    '<form class="zoni-form"><label class="sr-only" for="zoni-q">Miben segíthetek?</label><input id="zoni-q" type="text" autocomplete="off" maxlength="120" placeholder="Például: születésnapi köszöntő anyának"><button type="submit" aria-label="Küldés"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6l.1 6.5L15 12l-11.5 1.9z" fill="currentColor"/></svg></button></form>' +
    '<a class="zoni-big" href="/kerdezd-zonit/">Nagyobb ablakban</a><p class="zoni-note">Zoni nem mesterséges intelligencia: az oldal promptjai és útmutatói között keres, és amit beírsz, az nem megy el sehova.</p>';


  // képkocka-szalagok: n kocka, ms hossz, loop, és mozgáscsökkentésnél a megmutatott álló kocka
  var ANIM = { rest: [1, 0, 0, 0], idle: [24, 3840, 1, 0], wave: [20, 1200, 0, 4], think: [14, 840, 1, 0], happy: [14, 840, 0, 4], shrug: [12, 720, 0, 6] }, animTimer = null, cur = '', idleOk = {};
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(n) {
    var av = document.querySelector('.zoni-oldal .zoni-avatar') || panel.querySelector('.zoni-avatar'); if (!av) return;
    clearTimeout(animTimer); cur = n;
    var hd = av.classList.contains('zoni-avatar--big') ? '-hd' : '';
    // nyugalmi helyzetben lassú „lélegző” hurok; amíg a szalag nem töltődött be, az álló kocka látszik
    if (n === 'rest' && !reduce) {
      var u = IMG('zoni-idle' + hd + '.webp');
      if (idleOk[u] === 1) n = 'idle';
      else if (!idleOk[u]) { idleOk[u] = 2; var im = new Image(); im.onload = function () { idleOk[u] = 1; if (cur === 'rest') play('rest'); }; im.src = u; }
    }
    var a = ANIM[n];
    av.style.backgroundImage = 'url("' + IMG('zoni-' + n + hd + '.webp') + '")';
    av.style.backgroundSize = (a[0] * 100) + '% 100%';
    av.style.animation = 'none'; void av.offsetWidth;
    if (a[0] > 1 && !reduce) {
      av.style.backgroundPosition = '';
      av.style.animation = 'zoni-sprite ' + a[1] + 'ms steps(' + a[0] + ', jump-none) ' + (a[2] ? 'infinite' : '1') + ' both';
    } else av.style.backgroundPosition = (a[0] > 1 ? (a[3] / (a[0] - 1)) * 100 : 0) + '% 0';
    if (!a[2] && a[1]) animTimer = setTimeout(function () { play('rest'); }, reduce ? 1600 : a[1] + 150);
  }
  var log = panel.querySelector('.zoni-log');
  var say = function (html, who) {
    var b = el('div', 'zoni-msg zoni-msg--' + (who || 'bot'), html), row = b;
    if (!who) { row = el('div', 'zoni-row'); var m = el('span', 'zoni-mini'); m.setAttribute('aria-hidden', 'true'); m.style.backgroundImage = 'url("' + IMG('zoni-fej.webp') + '")'; row.appendChild(m); row.appendChild(b); }
    log.appendChild(row); log.scrollTop = log.scrollHeight; return row;
  };
  var linkHtml = function (l) { return '<a class="zoni-link" href="' + l[0] + '">' + esc(l[1]) + '</a>'; };
  var resultsHtml = function (rs) {
    return '<ul class="zoni-res">' + rs.map(function (r) {
      return '<li><a href="' + r.o.u + '"><span class="zoni-res-t"><span class="zoni-kind">' + (r.g ? 'Útmutató' : esc(r.o.c) + (r.o.i ? ' · mintaképpel' : '')) + '</span><b>' + esc(r.o.t) + '</b></span><span class="zoni-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a></li>';
    }).join('') + '</ul>';
  };
  function chips() {
    var w = el('div', 'zoni-chips');
    CHIPS.forEach(function (c) { var b = el('button', 'zoni-chip', esc(c.t)); b.type = 'button'; b.onclick = function () { ask(c.t, c); }; w.appendChild(b); });
    log.appendChild(w);
  }

  function ask(q, chip) {
    say(esc(q), 'user');
    var typing = say('<span class="zoni-dots"><i></i><i></i><i></i></span>'); play('think');
    loadData().then(function () {
      setTimeout(function () {
        typing.remove();
        if (chip) { say(esc(chip.a) + '<br>' + linkHtml(chip.link)); play('happy'); return; }
        var n = norm(q), f = faqs().find(function (x) { return x.k.test(n); });
        var rs = search(q);
        if (f) { say(esc(f.a) + '<br>' + linkHtml(f.l)); play('happy'); return; }
        if (rs.length) { say('Ezeket találtam neked:' + resultsHtml(rs)); play('happy'); }
        else { play('shrug'); say('Erre most nem találtam promptot. Írd le másképp, egy-két kulcsszóval (például „hirdetés”, „matrica”, „óravázlat”).<p class="zoni-sub">Általános kérdésekre (tények, számolás, tanács) nem tudok válaszolni, mert nem vagyok AI: csak az oldal promptjai és útmutatói között keresek. Ilyet kérdezz közvetlenül a ChatGPT-től vagy a Geminitől.</p>' + linkHtml(['/promptok/', 'Promptkönyvtár'])); }
      }, 900);
    }).catch(function () { typing.remove(); say('Most nem sikerült betölteni a keresőt. Próbáld újra egy kicsit később.'); });
  }

  var opened = false, pageMode = false;
  function open(o) {
    panel.hidden = !o; btn.setAttribute('aria-expanded', String(o)); btn.classList.toggle('is-open', o);
    if (o) play('wave');
    if (o && !opened) { opened = true; say('Szia! Zoni vagyok. Mondd el, mire használnád az AI-t, és megkeresem hozzá a legjobb promptot.'); chips(); loadData(); }
    if (o && !pageMode) setTimeout(function () { panel.querySelector('input').focus(); }, 50);
  }
  btn.onclick = function () { open(panel.hidden); };
  panel.querySelector('.zoni-x').onclick = function () { open(false); btn.focus(); };
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { open(false); btn.focus(); } });
  panel.querySelector('form').onsubmit = function (e) { e.preventDefault(); var i = panel.querySelector('input'); var q = i.value.trim(); if (q) { i.value = ''; ask(q); } };

  // Kérdezd Zonit oldal: ott a beszélgetés az oldalba ágyazva jelenik meg, sarokgomb nélkül.
  // Az előnézeti csomagban minden oldal egy dokumentumban van, ezért útvonalváltáskor is igazodik.
  function sync() {
    var host = document.getElementById('zoni-oldal-chat');
    var onPage = !!(host && host.offsetParent !== null);
    if (onPage && !pageMode) {
      pageMode = true; panel.classList.add('zoni-panel--page'); panel.removeAttribute('role'); host.appendChild(panel); btn.hidden = true; open(true);
      // a főoldali Zoni-sávból érkező kérdést rögtön feltesszük
      var pq = (location.search.match(/[?&]q=([^&]*)/) || [])[1];
      if (pq) { try { pq = decodeURIComponent(pq.replace(/\+/g, ' ')).slice(0, 120); } catch (e) { pq = ''; } if (history.replaceState) history.replaceState(null, '', location.pathname + location.hash); if (pq.trim()) setTimeout(function () { ask(pq); }, 400); }
    } else if (!onPage && pageMode) {
      pageMode = false; panel.classList.remove('zoni-panel--page'); panel.setAttribute('role', 'dialog'); document.body.appendChild(panel); btn.hidden = false; open(false);
    }
  }
  window.zoniAsk = function (q) { if (!pageMode) open(true); ask(q); };
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-zoni-q]'); if (b) { e.preventDefault(); window.zoniAsk(b.getAttribute('data-zoni-q')); } });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-zoni-focus]'); if (b) { e.preventDefault(); var i = panel.querySelector('input'); i.focus(); panel.scrollIntoView({ behavior: 'smooth', block: 'center' }); play('wave'); } });
  // „Mutasd, mit tud”: egy véletlen példakérdést tesz fel, ami látható választ ad
  var lastDemo = -1;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-zoni-demo]'); if (!b) return;
    e.preventDefault();
    var qs = [].slice.call(document.querySelectorAll('.zoni-asks [data-zoni-q]')).map(function (x) { return x.getAttribute('data-zoni-q'); });
    if (!qs.length) return;
    var i; do { i = Math.floor(Math.random() * qs.length); } while (qs.length > 1 && i === lastDemo); lastDemo = i;
    panel.scrollIntoView({ behavior: 'smooth', block: 'center' }); window.zoniAsk(qs[i]);
  });
  var mount = function () {
    document.body.appendChild(panel); document.body.appendChild(btn);
    sync(); window.addEventListener('hashchange', function () { setTimeout(sync, 30); });
    setTimeout(function () { if (!opened && !pageMode) { btn.classList.add('zoni-hello'); setTimeout(function () { btn.classList.remove('zoni-hello'); }, 1200); } }, 20000);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
