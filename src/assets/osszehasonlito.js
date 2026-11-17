// Szöveg-összehasonlító: két változat különbségei szavanként kiemelve, a böngészőben (Myers-algoritmus).
(() => {
  const root = document.querySelector('[data-dftool]');
  if (!root) return;
  const q = (s) => root.querySelector(s);
  const a = q('[data-df-a]'), b = q('[data-df-b]'), out = q('[data-df-out]'), sum = q('[data-df-sum]');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Myers-féle legrövidebb szerkesztési út; ops: [típus, elem] ahol a típus '=', '-' vagy '+'
  function myers(A, B, eq) {
    const N = A.length, M = B.length, MAX = N + M, off = MAX + 1, V = new Int32Array(2 * MAX + 3), trace = [];
    for (let D = 0; D <= MAX; D++) {
      trace.push(V.slice());
      for (let k = -D; k <= D; k += 2) {
        let x = (k === -D || (k !== D && V[off + k - 1] < V[off + k + 1])) ? V[off + k + 1] : V[off + k - 1] + 1, y = x - k;
        while (x < N && y < M && eq(A[x], B[y])) { x++; y++; }
        V[off + k] = x;
        if (x >= N && y >= M) {
          const ops = []; let cx = N, cy = M;
          for (let d = D; d > 0; d--) {
            const v = trace[d], kk = cx - cy, prevK = (kk === -d || (kk !== d && v[off + kk - 1] < v[off + kk + 1])) ? kk + 1 : kk - 1, px = v[off + prevK], py = px - prevK;
            while (cx > px && cy > py) { ops.push(['=', A[cx - 1]]); cx--; cy--; }
            if (cx === px) { ops.push(['+', B[cy - 1]]); cy--; } else { ops.push(['-', A[cx - 1]]); cx--; }
          }
          while (cx > 0 && cy > 0) { ops.push(['=', A[cx - 1]]); cx--; cy--; }
          return ops.reverse();
        }
      }
      if (D > 4000) return null; // túl sok eltérés
    }
    return null;
  }
  const tok = (s) => s.match(/\s+|[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*|[^\s\p{L}\p{N}]/gu) || [];

  function run() {
    const ta = a.value.replace(/\r\n?/g, '\n'), tb = b.value.replace(/\r\n?/g, '\n');
    if (!ta.trim() && !tb.trim()) { out.innerHTML = '<p class="cl-empty">Illeszd be a két változatot, és itt látod a különbségeket.</p>'; sum.textContent = ''; return; }
    const ignoreCase = q('[data-df-case]').checked, ignoreSpace = q('[data-df-space]').checked;
    const norm = (x) => { let s = x; if (ignoreSpace) s = s.replace(/\s+/g, ' ').trim(); if (ignoreCase) s = s.toLowerCase(); return s; };
    // először soronként, aztán a módosult sorokon belül szavanként
    const LA = ta.split('\n'), LB = tb.split('\n');
    if (LA.length + LB.length > 8000) { out.innerHTML = '<p class="cl-empty">Ez túl hosszú szöveg a böngészős összehasonlításhoz. Próbáld fejezetenként.</p>'; sum.textContent = ''; return; }
    const lines = myers(LA, LB, (x, y) => norm(x) === norm(y));
    if (!lines) { out.innerHTML = '<p class="cl-empty">A két szöveg túlságosan eltér az összehasonlításhoz.</p>'; return; }
    let html = '', ins = 0, del = 0, chgLines = 0, i = 0;
    const words = (A, B) => {
      const TA = tok(A), TB = tok(B);
      if (TA.length + TB.length > 6000) return `<del>${esc(A)}</del><ins>${esc(B)}</ins>`;
      const ops = myers(TA, TB, (x, y) => (ignoreSpace && /^\s+$/.test(x) && /^\s+$/.test(y)) || (ignoreCase ? x.toLowerCase() === y.toLowerCase() : x === y));
      if (!ops) return `<del>${esc(A)}</del><ins>${esc(B)}</ins>`;
      let h = '', mode = '', buf = '';
      const flush = () => { if (!buf) return; h += mode === '=' ? esc(buf) : mode === '-' ? `<del>${esc(buf)}</del>` : `<ins>${esc(buf)}</ins>`; buf = ''; };
      ops.forEach(([t, v]) => { if (t !== '=' && !/^\s+$/.test(v)) { if (t === '+') ins++; else del++; } if (t !== mode) { flush(); mode = t; } buf += v; });
      flush(); return h;
    };
    while (i < lines.length) {
      if (lines[i][0] === '=') { html += `<div class="df-l">${esc(lines[i][1]) || '&nbsp;'}</div>`; i++; continue; }
      const rem = [], add = [];
      while (i < lines.length && lines[i][0] !== '=') { (lines[i][0] === '-' ? rem : add).push(lines[i][1]); i++; }
      chgLines += Math.max(rem.length, add.length);
      if (rem.length && add.length) html += `<div class="df-l df-chg">${words(rem.join('\n'), add.join('\n')).replace(/\n/g, '<br>')}</div>`;
      else if (rem.length) { del += tok(rem.join('\n')).filter((x) => !/^\s+$/.test(x)).length; html += `<div class="df-l df-del"><del>${esc(rem.join('\n')).replace(/\n/g, '<br>')}</del></div>`; }
      else { ins += tok(add.join('\n')).filter((x) => !/^\s+$/.test(x)).length; html += `<div class="df-l df-add"><ins>${esc(add.join('\n')).replace(/\n/g, '<br>')}</ins></div>`; }
    }
    out.innerHTML = html;
    sum.innerHTML = chgLines ? `<b>${chgLines}</b> sor változott: <span class="df-k-ins">${ins} új szó</span>, <span class="df-k-del">${del} törölt szó</span>` : '<b>A két szöveg azonos.</b>';
    if (q('[data-df-only]').checked) out.classList.add('df-only'); else out.classList.remove('df-only');
  }
  let t; [a, b].forEach((el) => el.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 300); }));
  ['[data-df-case]', '[data-df-space]', '[data-df-only]'].forEach((s) => q(s).addEventListener('change', run));
  q('[data-df-swap]').addEventListener('click', () => { [a.value, b.value] = [b.value, a.value]; run(); });
  q('[data-df-sample]').addEventListener('click', () => {
    a.value = 'Szolgáltatási szerződés\n\n1. A Megbízott vállalja, hogy a weboldalt 2026. december 15-ig elkészíti.\n2. A megbízási díj bruttó 450 000 Ft, amelyet a Megbízó két részletben fizet meg.\n3. A Megbízó a hibákat az átadástól számított 8 napon belül jelezheti.\n4. A szerződés módosítása csak írásban érvényes.';
    b.value = 'Szolgáltatási szerződés\n\n1. A Megbízott vállalja, hogy a weboldalt 2027. január 15-ig elkészíti.\n2. A megbízási díj bruttó 520 000 Ft, amelyet a Megbízó három részletben fizet meg.\n3. A Megbízó a hibákat az átadástól számított 15 munkanapon belül jelezheti.\n4. A szerződés módosítása csak írásban érvényes.\n5. A felek vitás kérdéseiket elsősorban tárgyalással rendezik.';
    run();
  });
  q('[data-df-clear]').addEventListener('click', () => { a.value = ''; b.value = ''; run(); });
  run();
})();
