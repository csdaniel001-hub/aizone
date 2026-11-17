// Munkanap-kalkulátor: magyar munkaszüneti napokkal és áthelyezett munkanapokkal számol, a böngészőben.
(() => {
  const root = document.querySelector('[data-wdtool]');
  if (!root) return;
  const q = (s) => root.querySelector(s);
  // Áthelyezések: 10/2025. (IV. 30.) NGM rendelet; a december 12-i munkanapot a 4/2026. SZCSM rendelet törölte.
  const SWAP = { 2026: { work: ['2026-01-10', '2026-08-08'], rest: ['2026-01-02', '2026-08-21'] } };
  const KNOWN = [2026]; // ezekre az évekre ismerjük az áthelyezéseket
  const MONTHS = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
  const DAYS = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'];
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const hu = (d) => `${d.getFullYear()}. ${MONTHS[d.getMonth()]} ${d.getDate()}., ${DAYS[d.getDay()]}`;
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  function easter(y) { // Gauss-algoritmus (Meeus/Jones/Butcher)
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mo - 1, da, 12);
  }
  const cache = {};
  function holidays(y) {
    if (cache[y]) return cache[y];
    const e = easter(y), add = (n) => { const d = new Date(e); d.setDate(d.getDate() + n); return d; };
    const list = [[new Date(y, 0, 1, 12), 'újév'], [new Date(y, 2, 15, 12), 'nemzeti ünnep'], [add(-2), 'nagypéntek'], [e, 'húsvétvasárnap'], [add(1), 'húsvéthétfő'], [new Date(y, 4, 1, 12), 'a munka ünnepe'], [add(49), 'pünkösdvasárnap'], [add(50), 'pünkösdhétfő'], [new Date(y, 7, 20, 12), 'államalapítás ünnepe'], [new Date(y, 9, 23, 12), 'nemzeti ünnep'], [new Date(y, 10, 1, 12), 'mindenszentek'], [new Date(y, 11, 25, 12), 'karácsony'], [new Date(y, 11, 26, 12), 'karácsony']];
    if (y >= 2026) list.push([new Date(y, 11, 24, 12), 'szenteste']);
    const map = {}; list.forEach(([d, n]) => { map[iso(d)] = n; });
    (SWAP[y]?.rest || []).forEach((s) => { map[s] = map[s] || 'áthelyezett pihenőnap'; });
    return (cache[y] = map);
  }
  const isWork = (d) => { const s = iso(d), y = d.getFullYear(); if ((SWAP[y]?.work || []).includes(s)) return true; if (holidays(y)[s]) return false; return d.getDay() !== 0 && d.getDay() !== 6; };
  const why = (d) => { const s = iso(d), y = d.getFullYear(); if ((SWAP[y]?.work || []).includes(s)) return 'áthelyezett munkanap (szombat)'; return holidays(y)[s] || (d.getDay() === 0 || d.getDay() === 6 ? 'hétvége' : ''); };
  const warnYears = (a, b) => { const ys = []; for (let y = a.getFullYear(); y <= b.getFullYear(); y++) if (!KNOWN.includes(y)) ys.push(y); return ys.length ? `<p class="wd-warn">A(z) ${ys.join(', ')}. évre az áthelyezett munkanapokat még nem ismerjük, ezért ott csak a munkaszüneti napokkal és a hétvégékkel számolunk.</p>` : ''; };

  const today = new Date(); today.setHours(12, 0, 0, 0);
  ['[data-wd-start]', '[data-wd-from]'].forEach((s) => { q(s).value = iso(today); });
  const t2 = new Date(today); t2.setDate(t2.getDate() + 30); q('[data-wd-to]').value = iso(t2);

  function deadline() {
    const out = q('[data-wd-out1]'), s = q('[data-wd-start]').value, n = parseInt(q('[data-wd-n]').value, 10), unit = q('[data-wd-unit]').value, dir = q('[data-wd-dir]').value === 'back' ? -1 : 1;
    if (!s || !(n >= 0) || n > 3650) { out.innerHTML = '<p class="cl-empty">Add meg a kezdőnapot és a napok számát.</p>'; return; }
    const d = parse(s); let left = n; const skipped = [];
    if (unit === 'cal') { d.setDate(d.getDate() + dir * n); while (!isWork(d)) { skipped.push(`${hu(d)} (${why(d)})`); d.setDate(d.getDate() + dir); } }
    else { while (left > 0) { d.setDate(d.getDate() + dir); if (isWork(d)) left--; else if (why(d) !== 'hétvége') skipped.push(`${hu(d)} (${why(d)})`); } }
    out.innerHTML = `<p class="wd-big">${hu(d)}</p><p>${n} ${unit === 'cal' ? 'naptári nap' : 'munkanap'} ${dir < 0 ? 'visszafelé' : ''} a kezdőnaptól számítva${unit === 'cal' ? ', ha az utolsó nap munkaszüneti nap vagy hétvége, a következő munkanapra tolva' : ', a kezdőnapot nem számolva'}.</p>`
      + (skipped.length ? `<details class="wd-det"><summary>Közben ${skipped.length} munkaszüneti vagy áthelyezett pihenőnapot hagytunk ki</summary><ul>${skipped.map((x) => `<li>${x}</li>`).join('')}</ul></details>` : '')
      + warnYears(parse(s) < d ? parse(s) : d, parse(s) < d ? d : parse(s));
  }
  function between() {
    const out = q('[data-wd-out2]'), a = q('[data-wd-from]').value, b = q('[data-wd-to]').value;
    if (!a || !b) { out.innerHTML = ''; return; }
    let x = parse(a), y = parse(b); if (y < x) [x, y] = [y, x];
    let work = 0, cal = 0, wkend = 0; const hol = [], extra = [];
    for (const d = new Date(x); d <= y; d.setDate(d.getDate() + 1)) {
      cal++; const w = isWork(d), r = why(d);
      if (w) { work++; if (r) extra.push(`${hu(d)} (${r})`); } else if (r === 'hétvége') wkend++; else hol.push(`${hu(d)} (${r})`);
    }
    out.innerHTML = `<div class="wd-stats"><div><b>${work}</b><span>munkanap</span></div><div><b>${cal}</b><span>naptári nap</span></div><div><b>${wkend}</b><span>hétvégi nap</span></div><div><b>${hol.length}</b><span>ünnep, pihenőnap</span></div></div>`
      + `<p class="mm-hint">Mindkét végpontot beleszámolva: ${hu(x)} és ${hu(y)} között.</p>`
      + (hol.length ? `<details class="wd-det" open><summary>Munkaszüneti és áthelyezett pihenőnapok</summary><ul>${hol.map((h) => `<li>${h}</li>`).join('')}</ul></details>` : '')
      + (extra.length ? `<details class="wd-det" open><summary>Szombati munkanapok</summary><ul>${extra.map((h) => `<li>${h}</li>`).join('')}</ul></details>` : '')
      + warnYears(x, y);
  }
  function yearList() {
    const y = +q('[data-wd-year]').value, h = holidays(y);
    q('[data-wd-list]').innerHTML = `<ul class="wd-year">${Object.keys(h).concat(SWAP[y]?.work || []).sort().map((s) => (SWAP[y]?.work || []).includes(s) ? `<li class="wd-work"><span>${hu(parse(s))}</span><b>szombati munkanap</b></li>` : `<li><span>${hu(parse(s))}</span><b>${h[s]}</b></li>`).join('')}</ul>${KNOWN.includes(y) ? '' : '<p class="wd-warn">Erre az évre az áthelyezett munkanapokat még nem ismerjük, csak a munkaszüneti napokat mutatjuk.</p>'}`;
  }
  ['[data-wd-start]', '[data-wd-n]', '[data-wd-unit]', '[data-wd-dir]'].forEach((s) => q(s).addEventListener('input', deadline));
  ['[data-wd-from]', '[data-wd-to]'].forEach((s) => q(s).addEventListener('input', between));
  q('[data-wd-year]').addEventListener('change', yearList);
  deadline(); between(); yearList();
})();
