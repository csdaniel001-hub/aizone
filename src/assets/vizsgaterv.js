// Vizsgaterv: a vizsga dátumából és a témakörökből napi tanulási terv, kipipálható napokkal. Minden a böngészőben marad.
(() => {
  const root = document.querySelector('[data-vptool]');
  if (!root) return;
  const q = (s) => root.querySelector(s);
  const KEY = 'aiz-vizsgaterv';
  const dateIn = q('[data-vp-date]'), topicsIn = q('[data-vp-topics]'), nameIn = q('[data-vp-name]'), minIn = q('[data-vp-min]'), restIn = q('[data-vp-rest]'),
    out = q('[data-vp-out]'), info = q('[data-vp-info]'), note = q('[data-vp-note]');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DAYS = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'];
  const MONTHS = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const hu = (d) => `${MONTHS[d.getMonth()]} ${d.getDate()}., ${DAYS[d.getDay()]}`;
  let plan = null;
  try { plan = JSON.parse(localStorage.getItem(KEY)); } catch { plan = null; }
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(plan)); } catch { /* privát mód */ } };

  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 14); dateIn.min = iso(new Date()); if (!dateIn.value) dateIn.value = iso(tomorrow);

  function build() {
    const topics = topicsIn.value.split('\n').map((t) => t.replace(/^[-*•\d.)\s]+/, '').trim()).filter(Boolean);
    const exam = new Date(dateIn.value + 'T12:00:00'), today = new Date(); today.setHours(12, 0, 0, 0);
    if (!topics.length) { note.textContent = 'Írj be legalább egy témakört, soronként egyet.'; return; }
    if (!(exam > today)) { note.textContent = 'A vizsga napja legyen a mai nap utáni dátum.'; return; }
    const days = []; const restDay = restIn.value === '' ? -1 : +restIn.value;
    for (let d = new Date(today); d < exam; d.setDate(d.getDate() + 1)) if (d.getDay() !== restDay) days.push(new Date(d));
    if (!days.length) { note.textContent = 'Nincs tanulónap a vizsgáig. Válassz későbbi dátumot, vagy kapcsold ki a pihenőnapot.'; return; }
    // az utolsó napok ismétlésre mennek: 5 napnál rövidebb tervben 1 nap, egyébként a napok ötöde (legfeljebb 3)
    const reviewN = days.length < 3 ? 0 : days.length < 6 ? 1 : Math.min(3, Math.round(days.length / 5));
    const learnDays = days.slice(0, days.length - reviewN), reviewDays = days.slice(days.length - reviewN);
    const items = learnDays.map((d) => ({ date: iso(d), label: hu(d), tasks: [] }));
    if (topics.length >= items.length) topics.forEach((t, i) => items[Math.floor(i * items.length / topics.length)].tasks.push({ t: `Új anyag: ${t}`, done: false }));
    else items.forEach((it, i) => { const t = topics[Math.floor(i * topics.length / items.length)]; const first = !items.slice(0, i).some((x) => x.tasks.some((k) => k.t.endsWith(t) && k.t.startsWith('Új'))); it.tasks.push({ t: `${first ? 'Új anyag' : 'Gyakorlás'}: ${t}`, done: false }); });
    // rövid ismétlés a korábbi anyagból minden második naptól
    const topicOf = (x) => (x && x.tasks[0] ? x.tasks[0].t.replace(/^(Új anyag|Gyakorlás): /, '') : '');
    let lastRev = '';
    items.forEach((it, i) => {
      if (i < 2) return; const own = topicOf(it);
      for (let k = i - 2; k >= 0; k--) { const t = topicOf(items[k]); if (t && t !== own && t !== lastRev) { it.tasks.push({ t: `Ismétlés (10 perc): ${t}`, done: false }); lastRev = t; break; } }
    });
    reviewDays.forEach((d, i) => items.push({ date: iso(d), label: hu(d), review: true, tasks: [{ t: i === reviewDays.length - 1 ? 'Végső átnézés: a legnehezebb részek, nyugodt tempóban' : 'Teljes ismétlés: próbavizsga vagy tanulókártyák az egész anyagból', done: false }] }));
    plan = { name: nameIn.value.trim() || 'Vizsga', exam: dateIn.value, min: +minIn.value || 60, items };
    store(); note.textContent = ''; render(); out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function render() {
    if (!plan) { out.innerHTML = '<p class="cl-empty">Itt jelenik meg a napokra bontott terv.</p>'; info.textContent = ''; return; }
    const all = plan.items.flatMap((x) => x.tasks), done = all.filter((t) => t.done).length, todayIso = iso(new Date());
    const exam = new Date(plan.exam + 'T12:00:00'), left = Math.max(0, Math.ceil((exam - new Date()) / 864e5));
    info.innerHTML = `<b>${esc(plan.name)}</b>: ${left} nap van hátra, ${done} / ${all.length} feladat kész, naponta kb. ${plan.min} perc`;
    out.innerHTML = plan.items.map((d, di) => `<li class="vp-day${d.review ? ' vp-day--review' : ''}${d.date === todayIso ? ' vp-day--today' : ''}${d.date < todayIso ? ' vp-day--past' : ''}"><div class="vp-date">${d.date === todayIso ? '<span class="k-tag k-tag--hot">Ma</span>' : ''}${esc(d.label)}</div><ul>${d.tasks.map((t, ti) => `<li><label><input type="checkbox" data-d="${di}" data-t="${ti}"${t.done ? ' checked' : ''}> <span>${esc(t.t)}</span></label></li>`).join('')}</ul></li>`).join('')
      + `<li class="vp-day vp-day--exam"><div class="vp-date">${esc(hu(exam))}</div><ul><li><strong>Vizsga. Sok sikert!</strong></li></ul></li>`;
  }
  out.addEventListener('change', (e) => { const c = e.target.closest('input[data-d]'); if (!c) return; plan.items[+c.dataset.d].tasks[+c.dataset.t].done = c.checked; store(); render(); });
  q('[data-vp-build]').addEventListener('click', build);
  q('[data-vp-sample]').addEventListener('click', () => { nameIn.value = 'Történelem érettségi'; topicsIn.value = 'Az Árpád-kor\nA reformkor\nAz 1848–49-es forradalom és szabadságharc\nA kiegyezés és a dualizmus\nAz első világháború\nA két világháború közötti Magyarország\nA második világháború'; build(); });
  q('[data-vp-reset]').addEventListener('click', (e) => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Biztos? Kattints újra'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Terv törlése'; }, 3000); return; } plan = null; try { localStorage.removeItem(KEY); } catch { /* */ } delete b.dataset.sure; b.textContent = 'Terv törlése'; render(); });
  q('[data-vp-copy]').addEventListener('click', async () => {
    if (!plan) return; const txt = `${plan.name} (vizsga: ${plan.exam})\n\n` + plan.items.map((d) => `${d.label}\n${d.tasks.map((t) => `${t.done ? '[x]' : '[ ]'} ${t.t}`).join('\n')}`).join('\n\n');
    try { await navigator.clipboard.writeText(txt); note.textContent = 'Kimásolva. Beillesztheted a jegyzeteid közé vagy egy naptárba.'; } catch { note.textContent = 'Nem sikerült a másolás.'; }
  });
  if (plan) { nameIn.value = plan.name; dateIn.value = plan.exam; minIn.value = plan.min; }
  render();
})();
