// Fókuszidőzítő: Pomodoro-módszer, napi statisztikával. Minden a böngészőben marad.
(() => {
  const root = document.querySelector('[data-fotool]');
  if (!root) return;
  const q = (s) => root.querySelector(s), qa = (s) => [...root.querySelectorAll(s)];
  const KEY = 'aiz-fokusz';
  let st; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { st = {}; }
  st.days = st.days || {}; st.preset = st.preset || '25';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* privát mód */ } };
  const PRESETS = { 25: [25, 5, 15], 50: [50, 10, 20], 15: [15, 3, 10] };
  const clock = q('[data-fo-clock]'), phaseEl = q('[data-fo-phase]'), startBtn = q('[data-fo-start]'), ring = q('[data-fo-ring]'), dots = q('[data-fo-dots]'), task = q('[data-fo-task]');
  const iso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  let phase = 'focus', count = 0, endAt = 0, left = 0, timer = 0, total = 0;
  const NAMES = { focus: 'Fókusz', short: 'Rövid szünet', long: 'Hosszú szünet' };
  const len = (p) => { const [f, s, l] = PRESETS[st.preset] || PRESETS[25]; return (p === 'focus' ? f : p === 'short' ? s : l) * 60; };
  const fmt = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  function paint() {
    clock.textContent = fmt(left); phaseEl.textContent = NAMES[phase]; root.dataset.phase = phase;
    ring.style.setProperty('--p', total ? (1 - left / total) : 0);
    dots.innerHTML = [0, 1, 2, 3].map((i) => `<i class="${i < count % 4 ? 'on' : ''}"></i>`).join('');
    startBtn.textContent = timer ? 'Szünet' : (left < total ? 'Folytatás' : 'Indítás');
    document.title = timer ? `${fmt(left)} · ${NAMES[phase]}` : baseTitle;
  }
  const baseTitle = document.title;
  function set(p) { phase = p; total = len(p); left = total; stop(); paint(); }
  function stop() { clearInterval(timer); timer = 0; }
  function tick() {
    left = Math.max(0, Math.round((endAt - Date.now()) / 1000)); paint();
    if (left <= 0) { stop(); done(); }
  }
  function start() { endAt = Date.now() + left * 1000; timer = setInterval(tick, 500); tick(); }
  function beep() {
    try { const ctx = new (window.AudioContext || window.webkitAudioContext)(); [0, 0.35, 0.7].forEach((t) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(0.0001, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.25); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3); }); } catch { /* nincs hang */ }
  }
  function done() {
    beep();
    if (phase === 'focus') {
      count++; const d = iso(); st.days[d] = st.days[d] || { min: 0, n: 0, tasks: [] }; st.days[d].min += Math.round(len('focus') / 60); st.days[d].n++;
      const tl = task.value.trim(); if (tl) st.days[d].tasks.push(tl);
      save(); stats(); set(count % 4 === 0 ? 'long' : 'short');
      q('[data-fo-msg]').textContent = count % 4 === 0 ? 'Négy kör megvan, jár egy hosszabb szünet.' : 'Kész egy kör. Állj fel, igyál egy pohár vizet.';
    } else { set('focus'); q('[data-fo-msg]').textContent = 'Vége a szünetnek, jöhet a következő kör.'; }
    if (q('[data-fo-auto]').checked) start(); paint();
  }
  function stats() {
    const today = st.days[iso()] || { min: 0, n: 0, tasks: [] };
    let streak = 0; const d = new Date(); if (!st.days[iso(d)]) d.setDate(d.getDate() - 1);
    while (st.days[iso(d)] && st.days[iso(d)].n) { streak++; d.setDate(d.getDate() - 1); }
    const week = []; for (let i = 6; i >= 0; i--) { const x = new Date(); x.setDate(x.getDate() - i); week.push([x, (st.days[iso(x)] || {}).min || 0]); }
    const max = Math.max(60, ...week.map((w) => w[1])), DN = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];
    q('[data-fo-stats]').innerHTML = `<div class="wd-stats fo-stats"><div><b>${today.min}</b><span>perc ma</span></div><div><b>${today.n}</b><span>kör ma</span></div><div><b>${streak}</b><span>nap egymás után</span></div></div>`
      + `<div class="fo-week" aria-label="Az elmúlt hét nap fókuszpercei">${week.map(([x, m]) => `<div><span style="height:${Math.round(m / max * 100)}%" title="${m} perc"></span><em>${DN[x.getDay()]}</em></div>`).join('')}</div>`
      + (today.tasks.length ? `<p class="mm-hint">Ma ezeken dolgoztál: ${today.tasks.map((t) => t.replace(/[<>&]/g, '')).slice(-6).join(', ')}</p>` : '');
  }
  startBtn.addEventListener('click', () => { if (timer) { stop(); paint(); } else start(); });
  q('[data-fo-reset]').addEventListener('click', () => set(phase));
  q('[data-fo-skip]').addEventListener('click', () => { stop(); if (phase === 'focus') set('short'); else set('focus'); });
  qa('[data-fo-preset] button').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.v === st.preset ? 'true' : 'false'); b.addEventListener('click', () => { st.preset = b.dataset.v; save(); qa('[data-fo-preset] button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); set('focus'); }); });
  document.addEventListener('keydown', (e) => { if (e.key === ' ' && !/input|textarea|select|button/i.test(e.target.tagName) && root.offsetParent) { e.preventDefault(); startBtn.click(); } });
  set('focus'); stats();
})();
