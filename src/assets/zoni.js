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
  var STOP = ' hogy egy az a es meg kell kellene akarok szeretnek szeretnem valami valamit amit ami nekem neki tudsz tudnal segits segiteni hogyan mit irj irni keszits keszitsd csinalj csinalni legyen lenne kerlek pls van nincs vagy de is mar most ehhez ahhoz hoz rol ban ben nak nek val vel prompt promptot ';
  var tokens = function (q) { return norm(q).split(' ').filter(function (w) { return w.length > 2 && STOP.indexOf(' ' + w + ' ') < 0; }); };
  // magyar ragok miatt szótő helyett szóeleji egyezés: "matricat" -> "matri"
  var stem = function (w) { return w.length > 6 ? w.slice(0, w.length - 2) : w.length > 4 ? w.slice(0, 5) : w; };

  function search(q) {
    var ts = tokens(q).map(stem); if (!ts.length) return [];
    var score = function (o, fields) {
      var sc = 0, hit = 0;
      ts.forEach(function (t) {
        var got = 0;
        fields.forEach(function (f) { var words = f[0]; for (var i = 0; i < words.length; i++) if (words[i].indexOf(t) === 0) { got = Math.max(got, f[1]); break; } });
        if (got) { sc += got; hit++; }
      });
      return hit ? sc * hit / ts.length : 0;
    };
    var out = [];
    data.p.forEach(function (p) {
      if (!p._w) p._w = [[norm(p.t).split(' '), 4], [norm(p.k).split(' '), 3], [norm(p.c).split(' '), 2], [norm(p.s).split(' '), 1]];
      var s = score(p, p._w); if (s > 1) out.push({ o: p, s: s, g: 0 });
    });
    data.g.forEach(function (g) {
      if (!g._w) g._w = [[norm(g.t).split(' '), 3], [norm(g.s).split(' '), 1]];
      var s = score(g, g._w) * 0.8; if (s > 1.5) out.push({ o: g, s: s, g: 1 });
    });
    return out.sort(function (a, b) { return b.s - a.s; }).slice(0, 4);
  }

  // gyakori kérdések: előre megírt rövid válasz és egy hasznos link
  var FAQ = [
    { k: /(melyik|legjobb|valasszak|valasszam).*(ai|chatgpt|gemini|claude|copilot)|(chatgpt|gemini|claude).*(vagy|vs|jobb)/, a: 'Hétköznapi feladatokra bármelyik jó, ami kéznél van: ChatGPT, Gemini, Claude vagy Copilot. Hosszabb szövegnél és elemzésnél érdemes kettőt is kipróbálni ugyanazzal a prompttal. Az útmutatónk segít dönteni.', l: ['/utmutatok/melyik-ai-t-valasszam/', 'Melyik AI-t válasszam?'] },
    { k: /(ingyen|fizet|penz|ara |arak|kerul|elofizet)/, a: 'Az AIZone promptjai ingyenesek, regisztrálni sem kell. Másold ki, töltsd ki, és illeszd be abba az AI-ba, amit használsz. A legtöbb AI-eszköznek van ingyenes változata, a promptjaink azzal is működnek.', l: ['/promptok/', 'Böngészd a promptokat'] },
    { k: /(kitolt|mezo|szogletes|zarojel|hogyan hasznal|hogy mukodik|mit csinaljak)/, a: 'A promptban a szögletes zárójeles részeket, például [TÉMA], cseréld ki a saját adataidra. A prompt oldalán ezt mezőkben is megteheted, a „Másolás” gomb már a kitöltött szöveget adja. Utána illeszd be a kedvenc AI-odba.', l: ['/utmutatok/jo-prompt-irasa/', 'Hogyan írj jó promptot?'] },
    { k: /(midjourney|angol)/, a: 'A képes promptoknál a prompt fölötti kapcsolóval angolra válthatsz. A Midjourney-hez ez kell: az angol változat egy sorba fűzi a szöveget, és a végére teszi a --no és --ar paramétereket.', l: ['/utmutatok/magyarul-vagy-angolul/', 'Magyarul vagy angolul?'] },
    { k: /(nem jo|rossz valasz|hulyeseg|teved|hibas)/, a: 'Ez gyakori. Kérj javítást konkrétan (mi rossz, mi legyen helyette), vagy kezdj új beszélgetést pontosabb adatokkal. A tényeket mindig ellenőrizd.', l: ['/utmutatok/ha-az-elso-valasz-nem-jo/', 'Ha az első válasz nem jó'] },
    { k: /(adat|jelszo|szemelyes|biztonsag|titok)/, a: 'Jelszót, bankkártyaszámot, személyi számot és más érzékeny adatot ne írj be egyik AI-ba sem. A promptjaink úgy készültek, hogy név helyett monogram vagy leírás is elég legyen.', l: ['/utmutatok/mit-ne-irj-be-az-ai-ba/', 'Mit ne írj be az AI-ba?'] }
  ];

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
    '<div class="zoni-avatar" aria-hidden="true"></div><header class="zoni-head"><div><strong>Zoni</strong><span>Promptkereső segéd</span></div><button type="button" class="zoni-x" aria-label="Bezárás">×</button></header>' +
    '<div class="zoni-log" aria-live="polite"></div>' +
    '<form class="zoni-form"><label class="sr-only" for="zoni-q">Miben segíthetek?</label><input id="zoni-q" type="text" autocomplete="off" maxlength="120" placeholder="Például: születésnapi köszöntő anyának"><button type="submit" aria-label="Küldés">➤</button></form>' +
    '<p class="zoni-note">Zoni nem mesterséges intelligencia: az oldal promptjai és útmutatói között keres, és amit beírsz, az nem megy el sehova.</p>';


  // képkocka-szalagok: n kocka, ms hossz, loop, és mozgáscsökkentésnél a megmutatott álló kocka
  var ANIM = { rest: [1, 0, 0, 0], wave: [20, 1200, 0, 4], think: [14, 840, 1, 0], happy: [14, 840, 0, 4], shrug: [12, 720, 0, 6] }, animTimer = null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(n) {
    var av = panel.querySelector('.zoni-avatar'), a = ANIM[n]; if (!av) return;
    clearTimeout(animTimer);
    av.style.backgroundImage = 'url("' + IMG('zoni-' + n + '.webp') + '")';
    av.style.backgroundSize = (a[0] * 100) + '% 100%';
    av.style.animation = 'none'; void av.offsetWidth;
    if (a[0] > 1 && !reduce) {
      av.style.backgroundPosition = '';
      av.style.animation = 'zoni-sprite ' + a[1] + 'ms steps(' + a[0] + ', jump-none) ' + (a[2] ? 'infinite' : '1') + ' both';
    } else av.style.backgroundPosition = (a[0] > 1 ? (a[3] / (a[0] - 1)) * 100 : 0) + '% 0';
    if (!a[2] && a[1]) animTimer = setTimeout(function () { play('rest'); }, reduce ? 1600 : a[1] + 150);
  }
  var log = panel.querySelector('.zoni-log');
  var say = function (html, who) { var b = el('div', 'zoni-msg zoni-msg--' + (who || 'bot'), html); log.appendChild(b); log.scrollTop = log.scrollHeight; return b; };
  var linkHtml = function (l) { return '<a class="zoni-link" href="' + l[0] + '">' + esc(l[1]) + '</a>'; };
  var resultsHtml = function (rs) {
    return '<ul class="zoni-res">' + rs.map(function (r) {
      return '<li><a href="' + r.o.u + '"><span class="zoni-kind">' + (r.g ? 'Útmutató' : esc(r.o.c) + (r.o.i ? ' · mintaképpel' : '')) + '</span><b>' + esc(r.o.t) + '</b></a></li>';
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
        var n = norm(q), f = FAQ.find(function (x) { return x.k.test(n); });
        var rs = search(q);
        if (f) { say(esc(f.a) + '<br>' + linkHtml(f.l)); play('happy'); return; }
        if (rs.length) { say('Ezeket találtam neked:' + resultsHtml(rs)); play('happy'); }
        else { play('shrug'); say('Erre most nem találtam pontos promptot. Írd le másképp, egy-két kulcsszóval (például „hirdetés”, „matrica”, „óravázlat”), vagy nézz körül itt:<br>' + linkHtml(['/promptok/', 'Promptkönyvtár'])); }
      }, 900);
    }).catch(function () { typing.remove(); say('Most nem sikerült betölteni a keresőt. Próbáld újra egy kicsit később.'); });
  }

  var opened = false;
  function open(o) {
    panel.hidden = !o; btn.setAttribute('aria-expanded', String(o)); btn.classList.toggle('is-open', o);
    if (o) play('wave');
    if (o && !opened) { opened = true; say('Szia! Zoni vagyok. Mondd el, mire használnád az AI-t, és megkeresem hozzá a legjobb promptot.'); chips(); loadData(); }
    if (o) setTimeout(function () { panel.querySelector('input').focus(); }, 50);
  }
  btn.onclick = function () { open(panel.hidden); };
  panel.querySelector('.zoni-x').onclick = function () { open(false); btn.focus(); };
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { open(false); btn.focus(); } });
  panel.querySelector('form').onsubmit = function (e) { e.preventDefault(); var i = panel.querySelector('input'); var q = i.value.trim(); if (q) { i.value = ''; ask(q); } };

  var mount = function () {
    document.body.appendChild(panel); document.body.appendChild(btn);
    setTimeout(function () { if (!opened) { btn.classList.add('zoni-hello'); setTimeout(function () { btn.classList.remove('zoni-hello'); }, 1200); } }, 20000);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
