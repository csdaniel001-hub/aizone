// Táblázattisztító: Excelből bemásolt lista rendbetétele a böngészőben (szóközök, üres és ismétlődő sorok, nevek, e-mail, telefon, dátum).
(() => {
  const root = document.querySelector('[data-tbtool]');
  if (!root) return;
  const q = (s) => root.querySelector(s), qa = (s) => [...root.querySelectorAll(s)];
  const inp = q('[data-tb-in]'), out = q('[data-tb-out]'), sum = q('[data-tb-sum]'), note = q('[data-tb-note]'), splitSel = q('[data-tb-split]'), dupSel = q('[data-tb-dupkey]');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let result = null;

  function splitLine(line, d) {
    if (d === '\t') return line.split('\t');
    const cells = []; let cur = '', inQ = false;
    for (let i = 0; i < line.length; i++) { const ch = line[i]; if (ch === '"') { if (inQ && line[i + 1] === '"') { cur += '"'; i++; } else inQ = !inQ; } else if (ch === d && !inQ) { cells.push(cur); cur = ''; } else cur += ch; }
    cells.push(cur); return cells;
  }
  function parse(text) {
    const lines = text.replace(/\r\n?/g, '\n').split('\n'); while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    if (!lines.length) return null;
    const f = lines.find((l) => l.trim()) || '', d = f.includes('\t') ? '\t' : (f.split(';').length >= f.split(',').length ? ';' : ',');
    const rows = lines.map((l) => splitLine(l, d)); const w = Math.max(...rows.map((r) => r.length));
    return rows.map((r) => { while (r.length < w) r.push(''); return r; });
  }
  const opt = (k) => q(`[data-tb-opt="${k}"]`).checked;
  const isMail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const digits = (v) => v.replace(/\D/g, '');
  function phone(v) {
    if (!v.trim()) return v; let d = digits(v);
    if (d.startsWith('0036')) d = d.slice(4); else if (d.startsWith('36')) d = d.slice(2); else if (d.startsWith('06')) d = d.slice(2); else if (v.trim().startsWith('+')) return v.trim();
    if (/^(20|30|31|50|70)\d{7}$/.test(d)) return `+36 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`;
    if (/^1\d{7}$/.test(d)) return `+36 1 ${d.slice(1, 4)} ${d.slice(4)}`;
    if (/^[2-9]\d{7}$/.test(d)) return `+36 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`;
    return null; // nem felismerhető
  }
  function date(v) {
    const s = v.trim(); let m;
    const fmt = (y, mo, d) => (+mo >= 1 && +mo <= 12 && +d >= 1 && +d <= 31) ? `${y}.${String(mo).padStart(2, '0')}.${String(d).padStart(2, '0')}.` : null;
    if ((m = s.match(/^(\d{4})[-./\s]+(\d{1,2})[-./\s]+(\d{1,2})\.?$/))) return fmt(m[1], m[2], m[3]);
    if ((m = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})\.?$/))) return fmt(m[3], m[2], m[1]);
    if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) return fmt(m[3], m[1], m[2]);
    return null;
  }
  const nameCase = (v) => v.toLocaleLowerCase('hu').replace(/(^|[\s-])(\p{L})/gu, (a, b, c) => b + c.toLocaleUpperCase('hu')).replace(/\b(Dr|Ifj|Id)\b\.?/g, (x) => x);

  function detect(rows, hasHead) {
    const head = hasHead ? rows[0] : rows[0].map((_, i) => `${i + 1}. oszlop`), body = hasHead ? rows.slice(1) : rows;
    return head.map((h, i) => {
      const vals = body.map((r) => (r[i] || '').trim()).filter(Boolean), share = (fn) => vals.length ? vals.filter(fn).length / vals.length : 0, hl = h.toLowerCase();
      if (/mail/.test(hl) || share(isMail) > 0.6) return 'mail';
      if (/telefon|tel\.|^tel$|mobil|phone/.test(hl) || (share((v) => /^[+\d][\d\s()/-]{7,}$/.test(v) && digits(v).length >= 8 && digits(v).length <= 13) > 0.6 && !/irsz|irányító|azonosító|adószám|kód|id/.test(hl))) return 'phone';
      if (/dátum|date|született|születési|határidő|nap$/.test(hl) || share((v) => !!date(v)) > 0.6) return 'date';
      if (/(^|\s)név|name|vezetéknév|keresztnév/.test(hl)) return 'name';
      return 'text';
    });
  }

  function run() {
    const rows = parse(inp.value);
    if (!rows) { out.innerHTML = '<p class="cl-empty">Itt jelenik meg a rendbe tett táblázat.</p>'; sum.innerHTML = ''; result = null; splitSel.innerHTML = '<option value="">nem kell</option>'; return; }
    const hasHead = opt('head'), types = detect(rows, hasHead);
    const head = hasHead ? rows[0].map((h) => h.trim()) : rows[0].map((_, i) => `${i + 1}. oszlop`);
    // választólisták frissítése
    const keepSplit = splitSel.value, keepDup = dupSel.value;
    splitSel.innerHTML = '<option value="">nem kell</option>' + head.map((h, i) => `<option value="${i}"${types[i] === 'name' ? ' data-name' : ''}>${esc(h)}</option>`).join(''); splitSel.value = keepSplit;
    dupSel.innerHTML = '<option value="">a teljes sor egyezik</option>' + head.map((h, i) => `<option value="${i}">ugyanaz a(z) ${esc(h)}</option>`).join(''); dupSel.value = keepDup;
    const stat = { space: 0, empty: 0, dup: 0, name: 0, mail: 0, badMail: 0, phone: 0, badPhone: 0, date: 0, split: 0 };
    let body = (hasHead ? rows.slice(1) : rows).map((r) => r.map((v) => ({ v, o: v, flag: '' })));
    if (opt('space')) body.forEach((r) => r.forEach((c) => { const n = c.v.replace(/[ \s]+/g, ' ').trim(); if (n !== c.v) { c.v = n; stat.space++; } }));
    if (opt('empty')) { const b = body.length; body = body.filter((r) => r.some((c) => c.v.trim())); stat.empty = b - body.length; }
    body.forEach((r) => r.forEach((c, i) => {
      if (!c.v) return;
      if (types[i] === 'name' && opt('name')) { const n = nameCase(c.v); if (n !== c.v) { c.v = n; stat.name++; } }
      if (types[i] === 'mail' && opt('mail')) { const n = c.v.toLowerCase().replace(/^mailto:/, ''); if (n !== c.v) { c.v = n; stat.mail++; } if (!isMail(c.v)) { c.flag = 'Hibás e-mail-cím'; stat.badMail++; } }
      if (types[i] === 'phone' && opt('phone')) { const n = phone(c.v); if (n === null) { c.flag = 'Nem felismerhető telefonszám'; stat.badPhone++; } else if (n !== c.v) { c.v = n; stat.phone++; } }
      if (types[i] === 'date' && opt('date')) { const n = date(c.v); if (n && n !== c.v) { c.v = n; stat.date++; } }
    }));
    if (opt('dup')) {
      const seen = new Set(), k = dupSel.value, b = body.length;
      body = body.filter((r) => { const key = (k === '' ? r.map((c) => c.v) : [r[+k].v]).join('\u0001').toLowerCase(); if (!key.replace(/\u0001/g, '')) return true; if (seen.has(key)) return false; seen.add(key); return true; });
      stat.dup = b - body.length;
    }
    let outHead = head.slice();
    if (splitSel.value !== '') {
      const i = +splitSel.value; outHead.splice(i, 1, 'Vezetéknév', 'Keresztnév');
      body = body.map((r) => { const parts = r[i].v.split(' '); const pre = /^(dr\.?|ifj\.?|id\.?|özv\.?)$/i.test(parts[0]) ? parts.shift() + ' ' : ''; const last = pre + (parts.shift() || ''), first = parts.join(' '); stat.split++; const nr = r.slice(); nr.splice(i, 1, { v: last, o: r[i].o, flag: '' }, { v: first, o: '', flag: '' }); return nr; });
    }
    result = { head: outHead, body, hasHead };
    const items = [
      [stat.space, 'cellából töröltem a felesleges szóközt'], [stat.empty, 'üres sort töröltem'], [stat.dup, 'ismétlődő sort töröltem'], [stat.name, 'nevet írtam át nagy kezdőbetűre'],
      [stat.mail, 'e-mail-címet javítottam'], [stat.phone, 'telefonszámot egységesítettem'], [stat.date, 'dátumot egységesítettem'], [stat.split, 'nevet bontottam vezeték- és keresztnévre'],
    ].filter((x) => x[0]);
    const warns = [[stat.badMail, 'hibásnak tűnő e-mail-cím'], [stat.badPhone, 'nem felismerhető telefonszám']].filter((x) => x[0]);
    const typeNames = { mail: 'e-mail', phone: 'telefon', date: 'dátum', name: 'név' };
    const found = head.map((h, i) => types[i] !== 'text' ? `${esc(h)}: ${typeNames[types[i]]}` : '').filter(Boolean);
    sum.innerHTML = `<p><b>${body.length} sor, ${outHead.length} oszlop.</b> ${found.length ? `Felismert oszlopok: ${found.join(', ')}.` : 'Nem ismertem fel név-, e-mail-, telefon- vagy dátumoszlopot.'}</p>`
      + (items.length ? `<ul>${items.map((x) => `<li><b>${x[0]}</b> ${x[1]}</li>`).join('')}</ul>` : '<p>Nem kellett semmit javítani.</p>')
      + (warns.length ? `<p class="tb-warn">Nézd át kézzel: ${warns.map((x) => `${x[0]} ${x[1]}`).join(', ')} (pirossal jelölve).</p>` : '');
    out.innerHTML = `<table class="tb-table"><thead><tr>${outHead.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${body.slice(0, 150).map((r) => `<tr>${r.map((c) => `<td class="${c.flag ? 'tb-bad' : c.v !== c.o ? 'tb-chg' : ''}"${c.flag ? ` title="${esc(c.flag)}"` : c.v !== c.o && c.o ? ` title="Eredeti: ${esc(c.o)}"` : ''}>${esc(c.v)}</td>`).join('')}</tr>`).join('')}</tbody></table>${body.length > 150 ? `<p class="mm-hint">Az első 150 sort mutatom, a másolás és a letöltés mind a ${body.length} sort tartalmazza.</p>` : ''}`;
  }
  const tsv = () => [result.head, ...result.body.map((r) => r.map((c) => c.v))].map((r) => r.map((v) => String(v).replace(/[\t\n]/g, ' ')).join('\t')).join('\n');
  const csv = () => '﻿' + [result.head, ...result.body.map((r) => r.map((c) => c.v))].map((r) => r.map((v) => /[;"\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : v).join(';')).join('\r\n');
  let t; inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 250); });
  qa('[data-tb-opt]').forEach((c) => c.addEventListener('change', run)); splitSel.addEventListener('change', run); dupSel.addEventListener('change', run);
  q('[data-tb-copy]').addEventListener('click', async () => { if (!result) return; try { await navigator.clipboard.writeText(tsv()); note.textContent = 'Kimásolva. Az Excelben kattints az A1 cellára, és illeszd be.'; } catch { note.textContent = 'Nem sikerült a másolás.'; } if (window.gtag) window.gtag('event', 'table_clean_copy', { rows: result.body.length }); });
  q('[data-tb-dl]').addEventListener('click', () => { if (!result) return; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv()], { type: 'text/csv;charset=utf-8' })); a.download = 'tisztitott-tablazat.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); });
  q('[data-tb-sample]').addEventListener('click', () => {
    inp.value = ['Név\tE-mail\tTelefon\tSzületési dátum\tVáros', 'kovács anna\tAnna.Kovacs@Example.com \t06 30 123 4567\t1990-04-12\tBudapest', 'TÓTH  GÁBOR\tgabor.toth@example\t+36-20-765-4321\t12/03/1985\t Szeged', '\t\t\t\t', 'Szabó Eszter\teszter@example.com\t0612345678\t1992.07.01\tDebrecen', 'kovács anna\tanna.kovacs@example.com\t36301234567\t1990-04-12\tBudapest', 'dr. nagy péter\tpeter.nagy@example.com\t70/111-2233\t3.5.1978\tPécs'].join('\n');
    run();
  });
  q('[data-tb-clear]').addEventListener('click', () => { inp.value = ''; note.textContent = ''; run(); });
  run();
})();
