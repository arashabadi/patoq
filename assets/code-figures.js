// Code that runs one line at a time. The reader presses a line or “Next”, the marked line moves, and the boxes show what the computer knows at that moment.
// To add one: TRACES['name'] = { name: [English, Persian], code: ['line', …], steps: [[line number, { variable: value }, 'what it printed'], …] }
// A value is a number, a text, a list, a table { head: […], rows: [[…], …] }, or an object for a dictionary. A variable stays until a later step changes it.
// `says` has one sentence of Mirza for each step, [English, Persian], and `tip` one question about the whole.
// Use at most 8 lines of 44 signs. Every step must be what the real code does: the code of the section shows it.
(() => {
  'use strict';
  if (!window.DRAW) return;
  const { W, M, T, G, O, P, clamp, f, r, x, op } = window.DRAW, F = window.FIGURES, TRACES = window.TRACES = {}, mono = 'style="font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr;white-space:pre"', esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const S = 21, H = 29, CH = 12.7, show = (v) => typeof v === 'string' ? v : v === true ? 'True' : v === false ? 'False' : v === null ? 'None' : String(v);
  const wide = (t, z = 18) => t.length * z * .605 + 18;
  // One value, drawn at a, b. Gives back its picture and how wide it is
  function value(v, a, b, fresh) {
    const col = fresh ? G : P, ink = fresh ? 'var(--on-gold)' : W, chip = (t, px, py, w, c = col, i = ink) => r(px, py, w - 3, 31, c, 6) + x(px + (w - 3) / 2, py + 22, esc(t), 18, i, 'middle', mono);
    if (Array.isArray(v)) { let q = a, s = ''; if (!v.length) return [chip('empty', a, b, 70, 'none', M), 70, 34]; for (const e of v) { const w = Math.max(34, wide(show(e))); s += chip(show(e), q, b, w); q += w; } return [s, q - a, 34]; }
    if (v && v.head) { const n = v.head.length, ws = v.head.map((h, i) => Math.max(wide(h, 16), ...v.rows.map((z) => wide(show(z[i]), 16)))); let s = '', q = a; for (let i = 0; i < n; i++) { s += x(q + ws[i] / 2, b + 15, esc(v.head[i]), 16, M, 'middle', mono); v.rows.forEach((z, j) => { const off = v.off?.includes(j), hot = v.hot?.includes(j) || v.col === i; s += op(off ? .28 : 1, r(q, b + 22 + j * 25, ws[i] - 3, 22, hot ? G : P, 4) + x(q + ws[i] / 2, b + 39 + j * 25, esc(show(z[i])), 16, hot ? 'var(--on-gold)' : W, 'middle', mono)); }); q += ws[i]; } return [s, q - a, 24 + v.rows.length * 25]; }
    if (v && typeof v === 'object') { let q = a, s = ''; for (const [k, e] of Object.entries(v)) { const w = Math.max(wide(k, 16), wide(show(e), 18)); s += r(q, b, w - 4, 52, 'none', 6, `stroke="${fresh ? G : 'var(--line)'}" stroke-width="2.5"`) + x(q + (w - 4) / 2, b + 19, esc(k), 16, M, 'middle', mono) + x(q + (w - 4) / 2, b + 42, esc(show(e)), 18, W, 'middle', mono); q += w + 3; } return [s, q - a, 54]; }
    const w = Math.max(38, wide(show(v))); return [chip(show(v), a, b, w), w, 34];
  }
  function draw(q, s) {
    const n = q.steps.length, i = Math.round(clamp(s.v) * (n - 1)), now = {}, fresh = new Set(); let printed = '', out = '';
    for (let j = 0; j <= i; j++) { const [, vars, say] = q.steps[j]; fresh.clear(); for (const [k, v] of Object.entries(vars || {})) { if (v === undefined) delete now[k]; else now[k] = v; fresh.add(k); } printed = say ?? printed; } if (s.idle) { for (const k of Object.keys(now)) delete now[k]; printed = ''; }
    const at = q.steps[i][0]; out += r(16, 8, 608, q.code.length * H + 14, 'var(--raise)', 12, 'opacity=".55"');
    q.code.forEach((t, j) => { const y = 15 + j * H; if (j === at && !s.idle) out += r(16, y, 608, H, G, 0, 'opacity=".22"') + r(16, y, 5, H, G); out += x(32, y + 21, esc(t), S, /^\s*(#|\/\/)/.test(t) ? M : W, 'start', mono); });
    let a = 24, b = q.code.length * H + 58, tall = 0; for (const [k, v] of Object.entries(now)) { let [, w, h] = value(v, 0, 0, false); w = Math.max(w, wide(k, 17) - 10); if (a > 24 && a + w > 622) { a = 24; b += tall + 34; tall = 0; } out += x(a, b - 9, esc(k), 17, fresh.has(k) ? O : M, 'start', mono) + value(v, a, b, fresh.has(k))[0]; a += w + 24; tall = Math.max(tall, h); }
    if (printed !== '') out += x(24, 412, s.t('prints', 'چاپ:'), 17, M, 'start', s.t('', 'direction="rtl" style="text-anchor:end"')) + x(s.t(92, 78), 412, esc(printed), 19, T, 'start', mono);
    return out;
  }
  window.trace = (all) => { for (const [k, q] of Object.entries(all)) { TRACES[k] = q; const line = (y) => { const j = Math.floor((y - 15) / H); return j >= 0 && j < q.code.length ? j : null; }, n = q.steps.length;
    // The step that belongs to a line: the next time it runs, or the first. A line that only continues another goes to the one above it
    const find = (j, i) => { for (let l = j; l >= 0; l--) { for (let a = 1; a <= n; a++) if (q.steps[(i + a) % n][0] === l) return (i + a) % n; } return 0; };
    F[k] = { name: q.name, stops: n, says: q.says, worry: q.worry, tip: q.tip || ['Which box changes, and why?', 'کدوم جعبه عوض می‌شه و چرا؟'], line, find, draw: (s) => draw(q, s) }; window.TIPS[k] ??= F[k].tip; } };
  // A sheet of code, for the opening of these lessons
  const bar = (a, b, w, c) => r(a, b, w, 9, c, 4.5); window.SYMBOLS.sheet = `<svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${r(22, 6, 156, 214, 'var(--stone-1)', 8) + r(30, 14, 140, 206, 'var(--stone-3)', 5) + bar(44, 34, 60, G) + bar(44, 54, 92, W) + bar(62, 74, 74, T) + bar(62, 94, 50, W) + bar(80, 114, 66, O) + bar(62, 134, 84, W) + bar(44, 162, 48, G) + bar(44, 182, 104, W)}</svg>`;
})();
