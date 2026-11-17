// Körlevél-készítő: táblázatból (Excel, Google Táblázatok) személyre szabott szövegek, a böngészőben.
(() => {
  const root = document.querySelector('[data-mmtool]');
  if (!root) return;
  const q = (s) => root.querySelector(s);
  const dataIn = q('[data-mm-data]'), subj = q('[data-mm-subject]'), body = q('[data-mm-body]'), fieldsEl = q('[data-mm-fields]'),
    out = q('[data-mm-out]'), info = q('[data-mm-info]'), note = q('[data-mm-note]');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let lastFocus = body, rows = [], head = [], results = [];

  function splitLine(line, d) {
    if (d === '\t') return line.split('\t');
    const cells = []; let cur = '', inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') { if (inQ && line[i + 1] === '"') { cur += '"'; i++; } else inQ = !inQ; }
      else if (ch === d && !inQ) { cells.push(cur); cur = ''; } else cur += ch;
    }
    cells.push(cur); return cells;
  }
  function parse() {
    const lines = dataIn.value.replace(/\r\n?/g, '\n').split('\n').filter((l) => l.trim());
    if (!lines.length) { head = []; rows = []; return; }
    const first = lines[0], d = first.includes('\t') ? '\t' : (first.split(';').length >= first.split(',').length ? ';' : ',');
    head = splitLine(first, d).map((h, i) => h.trim() || `Oszlop${i + 1}`);
    rows = lines.slice(1).map((l) => { const c = splitLine(l, d); const o = {}; head.forEach((h, i) => { o[h] = (c[i] || '').trim(); }); return o; }).filter((o) => Object.values(o).some(Boolean));
  }
  const emailKey = () => head.find((h) => /e-?mail|email|levélcím/i.test(h));
  const fill = (tpl, row) => tpl.replace(/\{([^{}\n]{1,40})\}/g, (m, k) => { const key = head.find((h) => h.toLowerCase() === k.trim().toLowerCase()); if (!key) return `⟦${k}?⟧`; return row[key] || `⟦${k} üres⟧`; });

  function render() {
    parse();
    fieldsEl.innerHTML = head.length ? head.map((h) => `<button type="button" class="mm-field" data-f="${esc(h)}">{${esc(h)}}</button>`).join('') : '<span class="mm-hint">Az első sor oszlopnevei itt jelennek meg mezőként.</span>';
    if (!rows.length || !body.value.trim()) { out.innerHTML = '<p class="cl-empty">Itt jelennek meg a kész szövegek, soronként egy.</p>'; info.textContent = rows.length ? `${rows.length} címzett` : ''; results = []; return; }
    const ek = emailKey(); let warn = 0;
    results = rows.map((r, i) => { const s = fill(subj.value, r), b = fill(body.value, r); if (/⟦/.test(s + b)) warn++; return { i, s, b, to: ek ? r[ek] : '', label: r[head[0]] || `${i + 1}. sor` }; });
    info.textContent = `${rows.length} címzett${warn ? `, ${warn} szövegben hiányzó adat` : ''}`;
    const mark = (t) => esc(t).replace(/⟦([^⟧]+)⟧/g, '<mark class="mm-miss">$1</mark>');
    out.innerHTML = results.slice(0, 200).map((x) => `<article class="mm-item${/⟦/.test(x.s + x.b) ? ' mm-item--warn' : ''}"><header><b>${x.i + 1}.</b> ${esc(x.label)}${x.to ? ` <span>${esc(x.to)}</span>` : ''}</header>${x.s ? `<p class="mm-subj">${mark(x.s)}</p>` : ''}<div class="mm-body">${mark(x.b)}</div><div class="mm-acts"><button type="button" class="mod" data-copy="${x.i}">Másolás</button>${x.to ? `<a class="mod" href="mailto:${encodeURIComponent(x.to)}?subject=${encodeURIComponent(x.s)}&body=${encodeURIComponent(x.b)}">Megnyitás levélben</a>` : ''}</div></article>`).join('') + (results.length > 200 ? `<p class="mm-hint">Az első 200 szöveget mutatom. Az „Összes másolása” mind a ${results.length} szöveget kimásolja.</p>` : '');
  }
  let t; [dataIn, subj, body].forEach((el) => el.addEventListener('input', () => { clearTimeout(t); t = setTimeout(render, 200); }));
  [subj, body].forEach((el) => el.addEventListener('focus', () => { lastFocus = el; }));
  fieldsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return; const el = lastFocus, ins = `{${b.dataset.f}}`;
    const s = el.selectionStart ?? el.value.length, en = el.selectionEnd ?? s; el.value = el.value.slice(0, s) + ins + el.value.slice(en); el.focus(); el.selectionStart = el.selectionEnd = s + ins.length; render();
  });
  const one = (x) => (x.s ? `Tárgy: ${x.s}\n\n` : '') + x.b;
  out.addEventListener('click', async (e) => { const b = e.target.closest('[data-copy]'); if (!b) return; try { await navigator.clipboard.writeText(one(results[+b.dataset.copy])); b.textContent = 'Kimásolva'; setTimeout(() => { b.textContent = 'Másolás'; }, 1400); } catch { /* a böngésző nem engedte */ } });
  q('[data-mm-all]').addEventListener('click', async () => {
    if (!results.length) { note.textContent = 'Előbb adj meg adatot és szöveget.'; return; }
    const all = results.map((x) => `${x.to ? `Címzett: ${x.to}\n` : ''}${one(x)}`).join('\n\n----------\n\n');
    try { await navigator.clipboard.writeText(all); note.textContent = `Mind a ${results.length} szöveg kimásolva.`; } catch { note.textContent = 'Nem sikerült a másolás.'; }
    if (window.gtag) window.gtag('event', 'mailmerge_copy_all', { rows: results.length });
  });
  q('[data-mm-sample]').addEventListener('click', () => {
    dataIn.value = 'Név\tCég\tE-mail\tIdőpont\nKovács Anna\tNapfény Kft.\tanna@example.com\tkedden 10 órakor\nTóth Gábor\tTóth és Társa\tgabor@example.com\tszerdán 14 órakor\nSzabó Eszter\tZöldkert Bt.\teszter@example.com\tcsütörtökön 9 órakor';
    subj.value = 'Időpont-egyeztetés: {Cég}';
    body.value = 'Kedves {Név}!\n\nKöszönöm az érdeklődést. A bemutatót {Időpont} tudnám tartani a {Cég} csapatának. Ha ez nem alkalmas, írj egy másik időpontot, és igazodom.\n\nÜdvözlettel:\nPéter';
    render();
  });
  q('[data-mm-clear]').addEventListener('click', () => { dataIn.value = ''; subj.value = ''; body.value = ''; note.textContent = ''; render(); });
  render();
})();
