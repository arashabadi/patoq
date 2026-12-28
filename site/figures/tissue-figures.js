// The pictures of the lesson on every spatial layer. Every number on screen is worked out here, with the invented numbers of the code in the lesson.
// Each figure follows the recipe of figures.js: FIGURES.name = { name: [English, Persian], draw(s) }, where s.v is the handle (0 to 1).
(() => {
  'use strict';
  const F = window.FIGURES; if (!F || !window.DRAW) return;
  const { W, M, T, G, O, P, D, clamp, mix, seg, f, rand, c, r, l, p, line, op, poly, track } = window.DRAW, DRAW = window.DRAW, BOLD = 'font-weight="600"', MONO = 'style="font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr"';
  // A Persian text begins at its right end, so left and right change places for it. Here 'start' always means: from here to the right
  const x = (a, b, t, z, col, how = 'middle', more = '') => DRAW.x(a, b, t, z, col, how !== 'middle' && /[\u0621-\u06cc]/.test(t) ? (how === 'start' ? 'end' : 'start') : how, more);
  const mono = (a, b, t, z = 18, col = W, how = 'middle') => x(a, b, t, z, col, how, MONO), say = (y, t, z = 25) => x(320, y, t, z, W, 'middle', BOLD), pc = (s, q) => s.t(`${s.n(Math.round(q * 100))}%`, `${s.n(Math.round(q * 100))}٪`), bell = (n) => Math.sqrt(-2 * Math.log(n() || 1e-9)) * Math.cos(6.2832 * n());
  Object.assign(window.TIPS, {
    'tissue-code': ['Follow one dot through all eight photos.', 'یه نقطه رو توی هر هشت تا عکس دنبال کن.'],
    'tissue-glow': ['Take away too little, then too much. What happens?', 'اول کم بردار، بعد زیادی. چی می‌شه؟'],
    'tissue-hills': ['Push the two cells together. When do the hills melt into one?', 'دو تا سلول رو به هم فشار بده. کی تپه‌ها یکی می‌شن؟'],
    'tissue-leak': ['How small must the leak be before you trust a “new” cell?', 'نشت باید چقدر کم باشه تا به سلول «تازه» اعتماد کنی؟'],
    'tissue-limit': ['Find a limit that removes only the broken spot. Can you?', 'یه حد پیدا کن که فقط نقطه خراب رو برداره. می‌شه؟'],
    'tissue-moran': ['The numbers stay the same at first. What changes?', 'اولش عددها همونن. چی عوض می‌شه؟'],
    'tissue-street': ['How many neighbours do you need to see the two regions?', 'چند تا همسایه لازمه تا دو تا ناحیه رو ببینی؟'],
    'tissue-mass': ['Make the balance finer. Who stays inside to the end?', 'ترازو رو دقیق‌تر کن. کی تا آخر توش می‌مونه؟'],
    'tissue-layers': ['Let the cells of a region speak together.', 'بذار سلول‌های یه ناحیه با هم حرف بزنن.'],
  });

  const DOTS = ['11110000', '11010000', '10101011', '11000000', '00111100'], CALL = ['CD3E', 'CD3E', 'LYZ', '?', 'blank'];
  F['tissue-code'] = { name: ['Five dots over eight rounds of light', 'پنج نقطه توی هشت دور روشنایی'], draw(s) {
    const n = Math.round(clamp(s.v) * 8); let out = '';
    for (let j = 0; j < 8; j++) out += x(74 + j * 58, 44, s.n(j + 1), 21, j < n ? W : M);
    DOTS.forEach((d, i) => { const y = 84 + i * 56; [...d].forEach((q, j) => { const on = q === '1', bad = i === 1 && j === 2 || i === 2 && j === 7; out += j < n ? (on ? c(74 + j * 58, y, 20, G, 'opacity=".25"') : '') + c(74 + j * 58, y, 13, on ? G : 'none', `stroke="${n === 8 && bad ? O : on ? G : M}" stroke-width="${n === 8 && bad ? 5 : 2}"`) : c(74 + j * 58, y, 3, M); }); if (n === 8) out += mono(576, y + 7, CALL[i], 21, i < 3 ? T : M); });
    return out + say(396, n < 8 ? s.t(`photo ${s.n(n)} of ${s.n(8)}`, `عکس ${s.n(n)} از ${s.n(8)}`) : s.t('One wrong light can be repaired. Two cannot.', 'یه نور اشتباه تعمیر می‌شه. دو تا نه.'), 24) + track(s.v); } };

  const CELLS = [['fibroblast', 'فیبروبلاست', 10, 24], ['T cell', 'سلول T', 12, 124], ['red blood cell', 'گلبول قرمز', 90, 184], ['T cell', 'سلول T', 11, 322]];
  F['tissue-glow'] = { name: ['Taking the glow of the tissue away', 'کم کردن درخشش خود بافت'], draw(s) {
    const k = 3 * s.v, Y = 246, z = .62; let out = l(40, Y, 600, Y, M, 2) + l(40, Y - 50 * z, 600, Y - 50 * z, W, 2, 'stroke-dasharray="7 7"') + x(604, Y - 50 * z - 8, s.t('limit', 'حد'), 18, M, 'end'), wrong = 0;
    CELLS.forEach(([en, fa, glow, raw], i) => { const v = raw - glow * k, a = 56 + i * 134, on = v > 50, right = on === (i % 2 === 1) && v > -8; wrong += !right; out += r(a, v > 0 ? Y - v * z : Y, 84, Math.abs(v) * z, v < 0 ? O : on ? G : M, 5) + x(a + 42, (v > 0 ? Y - v * z : Y) - 10, s.n(Math.round(v)), 21, W, 'middle', BOLD) + x(a + 42, 356, s.t(en, fa), 19, right ? W : O); });
    return out + say(400, Math.abs(k - 2) < .25 ? s.t('Twice the glow: just right.', 'دو برابر درخشش: درست همینه.') : k < 2 ? s.t(`glow × ${s.n(k.toFixed(1))}: the red cell still pretends`, `درخشش × ${s.n(k.toFixed(1))}: گلبول قرمز هنوز ادا درمیاره`) : s.t(`glow × ${s.n(k.toFixed(1))}: too much, dark holes`, `درخشش × ${s.n(k.toFixed(1))}: زیادیه، چاله سیاه شد`), 24) + track(s.v); } };

  F['tissue-hills'] = { name: ['Two touching cells and the hills inside them', 'دو سلول چسبیده و تپه‌های توشون'], draw(s) {
    const R = 74, gap = 196 - 176 * s.v, a = 320 - gap / 2, b = 320 + gap / 2, Y = 116, base = 326; let pts = [];
    const deep = (q) => { let best = 0; for (const m of [a, b]) if (Math.abs(q - m) < R) best = Math.max(best, R - Math.abs(q - m)); const half = gap / 2, waist = half < R ? Math.sqrt(R * R - half * half) : 0; return Math.abs(q - 320) < half ? Math.max(best, Math.hypot(q - 320, 0) < half ? Math.min(R, Math.hypot(q - 320, waist)) * (half < R ? 1 : 0) : 0) : best; };
    for (let q = 130; q <= 510; q += 4) pts.push([q, base - deep(q) * .95]); const joined = gap < 2 * R, waist = joined ? Math.sqrt(R * R - gap * gap / 4) : 0, hills = R - waist > 7 ? 2 : 1, simple = joined ? 1 : 2;
    return c(a, Y, R, T, 'opacity=".85"') + c(b, Y, R, T, 'opacity=".85"') + (hills > 1 ? c(a, Y, 8, O) + c(b, Y, 8, O) : c(320, Y, 8, O)) + p(poly([[130, base], ...pts, [510, base]]) + 'Z', P) + line(poly(pts), G, 4) + l(110, base, 530, base, M, 2) + x(66, 300, s.t('how far', 'فاصله'), 18, M) + x(66, 322, s.t('from the dark', 'از تاریکی'), 18, M)
      + x(170, 384, s.t(`connected: ${s.n(simple)}`, `به هم وصل: ${s.n(simple)}`), 24, simple === 2 ? W : O, 'middle', BOLD) + x(470, 384, s.t(`hills: ${s.n(hills)}`, `تپه: ${s.n(hills)}`), 24, hills === 2 ? W : O, 'middle', BOLD) + track(s.v, 432); } };

  const SPOTS = (() => { const n = rand(17); return Array.from({ length: 60 }, () => n()); })();
  F['tissue-leak'] = { name: ['T cells beside leaking B cells', 'سلول‌های T کنار سلول‌های B نشت‌کننده'], draw(s) {
    const leak = .2 * s.v * s.v, both = 1 - Math.exp(-10 * leak); let out = '', n = 0;
    SPOTS.forEach((q, i) => { const a = 54 + (i % 12) * 48.4, b = 52 + Math.floor(i / 12) * 54, hit = q < both; n += hit; out += c(a, b, 20, T) + c(a, b, 7, D, 'opacity=".45"') + (hit ? c(a + 9, b - 9, 7.5, G, `stroke="${D}" stroke-width="2"`) : ''); });
    return out + x(320, 334, s.t(`${s.n((leak * 100).toFixed(1))}% of the molecules lie in the wrong cell`, `${s.n((leak * 100).toFixed(1))}٪ از مولکول‌ها توی سلول اشتباهن`), 22, M) + say(384, s.t(`${s.n(n)} of ${s.n(60)} T cells look like B cells too`, `${s.n(n)} تا از ${s.n(60)} سلول T شبیه B هم شدن`)) + track(s.v); } };

  const BRAIN = (() => { const n = rand(29); return Array.from({ length: 100 }, (_, i) => i === 42 ? 300 : (i % 10 < 6 ? 1000 : 300) + 45 * bell(n)); })();
  F['tissue-limit'] = { name: ['One limit for the whole slide, or the neighbours', 'یه حد برای کل لام، یا همسایه‌ها'], draw(s) {
    const local = s.k > .5 && s.k < 9, limit = 1150 * s.v; let out = '', lost = 0;
    BRAIN.forEach((q, i) => { const near = [], a = i % 10, b = Math.floor(i / 10); if (local) { for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) if ((u || v) && a + u >= 0 && a + u < 10 && b + v >= 0 && b + v < 10) near.push(BRAIN[(b + v) * 10 + a + u]); near.sort((m, k) => m - k); } const gone = local ? q < near[near.length >> 1] / 2 : q < limit, X = 190 + a * 27, Y = 40 + b * 29; lost += gone; out += c(X, Y, 11.5, T, `opacity="${(q / 1150).toFixed(2)}"`) + (gone ? l(X - 7, Y - 7, X + 7, Y + 7, O, 3.5) + l(X + 7, Y - 7, X - 7, Y + 7, O, 3.5) : ''); });
    return out + x(92, 160, s.t('grey matter', 'ماده خاکستری'), 20, M) + x(544, 160, s.t('white matter', 'ماده سفید'), 20, M) + x(320, 346, local ? s.t('each spot against its eight neighbours', 'هر نقطه، در برابر هشت همسایه‌اش') : s.t(`throw away below ${s.n(Math.round(limit / 10) * 10)} counts`, `زیر ${s.n(Math.round(limit / 10) * 10)} تا رو دور بریز`), 22, M) + say(388, s.t(`${s.n(lost)} thrown away, 1 is broken`, `${s.n(lost)} تا دور ریخته شد، ${s.n(1)} تا خرابه`)) + track(s.v, 432); } };

  const ORDER = (() => { const n = rand(3), at = Array.from({ length: 100 }, (_, i) => i), when = at.map(() => n()); for (let i = 99; i > 0; i--) { const j = Math.floor(n() * (i + 1)); [at[i], at[j]] = [at[j], at[i]]; } return { at, when }; })();
  F['tissue-moran'] = { name: ['The same numbers in order, mixed, and as a chessboard', 'همون عددها: مرتب، قاطی، و شطرنجی'], draw(s) {
    const a = clamp(s.v / .5), b = clamp((s.v - .5) / .5), z = []; let out = '';
    if (b === 0) { const move = ORDER.at.map((_, i) => i).filter((i) => ORDER.when[i] < a), to = [...move].sort((u, v) => ORDER.at[u] - ORDER.at[v]); for (let i = 0; i < 100; i++) z[i] = i % 10; const old = move.map((i) => z[i]); to.forEach((i, k) => { z[i] = old[k]; }); } else for (let i = 0; i < 100; i++) z[i] = ORDER.when[i] < b * 1.001 ? ((i % 10 + Math.floor(i / 10)) % 2) * 9 : ORDER.at[i] % 10;
    const mean = z.reduce((q, v) => q + v) / 100, d = z.map((q) => q - mean), all = d.reduce((q, v) => q + v * v, 0); let sum = 0; for (let i = 0; i < 100; i++) { if (i % 10 < 9) sum += d[i] * d[i + 1]; if (i < 90) sum += d[i] * d[i + 10]; } const I = 100 / 180 * sum / all;
    z.forEach((q, i) => { out += r(186 + (i % 10) * 27, 26 + Math.floor(i / 10) * 27, 25, 25, G, 5, `opacity="${(.1 + q / 10).toFixed(2)}"`); });
    return out + x(320, 338, s.t(`mean ${s.n(mean.toFixed(1))}`, `میانگین ${s.n(mean.toFixed(1))}`), 22, M) + say(384, s.t(`Moran’s I = ${s.n((I < 0 ? '−' : '+') + Math.abs(I).toFixed(2))}`, `عدد موران = ${s.n(Math.abs(I).toFixed(2))}${I < 0 ? ' منفی' : ''}`)) + track(s.v, 432); } };

  const TOWN = (() => { const n = rand(77), out = []; for (let t = 0; t < 4000 && out.length < 260; t++) { const a = 40 + n() * 560, b = 24 + n() * 290; if (out.some((q) => Math.hypot(q.a - a, q.b - b) < 20)) continue; out.push({ a, b, left: a < 320, kind: n() < (a < 320 ? .75 : .25) }); } for (const q of out) q.near = out.map((z) => [Math.hypot(z.a - q.a, z.b - q.b), z.kind]).sort((u, v) => u[0] - v[0]).map((z) => +z[1]); return out; })();
  F['tissue-street'] = { name: ['Two regions found by asking the neighbours', 'دو ناحیه که با پرسیدن از همسایه‌ها پیدا می‌شن'], draw(s) {
    const k = 1 + 2 * Math.round(s.v * 10), ok = (q) => (q.near.slice(0, k).reduce((u, v) => u + v, 0) > k / 2), good = TOWN.filter((q) => ok(q) === q.left).length / TOWN.length;
    return l(320, 14, 320, 322, 'var(--line)', 3, 'stroke-dasharray="8 8"') + TOWN.map((q) => c(q.a, q.b, 8.5, ok(q) ? G : T)).join('') + x(320, 348, k === 1 ? s.t('the colour is the kind of the cell itself', 'رنگ یعنی نوع خود سلول') : s.t(`the colour is what ${s.n(k - 1)} neighbours and the cell say`, `رنگ یعنی نظر خود سلول و ${s.n(k - 1)} همسایه`), 21, M) + say(390, s.t(`${pc(s, good)} in the right region`, `${pc(s, good)} توی ناحیه درست`)) + track(s.v, 432); } };

  const MASS = [[181.070665, ['glucose', 'گلوکز'], T], [181.070665, ['fructose', 'فروکتوز'], G], [181.072002, ['theophylline', 'تئوفیلین'], O]], HERE = 181.0708;
  F['tissue-mass'] = { name: ['A balance that gets finer', 'ترازویی که دقیق‌تر می‌شه'], draw(s) {
    const ppm = 15 * (1.2 / 15) ** s.v, half = HERE * ppm / 1e6, X = (m) => 250 + (m - HERE) * 88000, inside = MASS.filter((q) => Math.abs(q[0] - HERE) <= half); let out = '';
    MASS.forEach(([m, name, col], i) => { const a = X(m) + (i === 0 ? -5 : i === 1 ? 5 : 0), on = Math.abs(m - HERE) <= half; out += op(on ? 1 : .3, l(a, 262, a, 122 + (i === 1 ? 34 : 0), col, 8) + x(i === 0 ? a - 10 : i === 1 ? a + 12 : a, i === 1 ? 150 : 106, s.t(...name), 22, W, i === 0 ? 'end' : i === 1 ? 'start' : 'middle')); });
    return r(Math.max(20, X(HERE - half)), 74, Math.min(620, X(HERE + half)) - Math.max(20, X(HERE - half)), 190, P, 8) + out + l(30, 264, 610, 264, M, 2) + l(X(HERE), 264, X(HERE), 284, W, 4) + x(X(HERE), 308, s.t(`measured: ${s.n(181.0708)}`, `اندازه گرفتیم: ${s.n(181.0708)}`), 20, M) + x(320, 48, s.t(`we accept ± ${s.n(ppm.toFixed(ppm < 10 ? 1 : 0))} ppm`, `تا ${s.n(ppm.toFixed(ppm < 10 ? 1 : 0))} قسمت در میلیون قبوله`), 23, W, 'middle', BOLD)
      + say(384, inside.length > 2 ? s.t('Sugar or an asthma drug? Nobody knows.', 'قنده یا داروی آسم؟ معلوم نیست.') : s.t('A sugar. But which one?', 'یه قنده. ولی کدوم یکی؟')) + track(s.v, 432); } };

  const PAIR = (() => { const n = rand(91), pois = (m) => { let q = Math.exp(-m), i = 0, z = n(); while (z > q && i < 30) { i++; z *= n(); } return i; }, out = []; for (let g = 0; g < 12; g++) { const act = .25 + g * .25, cells = Array.from({ length: 16 }, () => [pois(.5 * act) + (n() - .5) * .5, act * Math.exp(.5 * bell(n))]); out.push({ cells, mean: [0, 1].map((k) => cells.reduce((q, z) => q + z[k], 0) / 16) }); } return out; })();
  const corr = (v) => { const m = [0, 1].map((k) => v.reduce((q, z) => q + z[k], 0) / v.length); let a = 0, b = 0, d = 0; for (const z of v) { a += (z[0] - m[0]) * (z[1] - m[1]); b += (z[0] - m[0]) ** 2; d += (z[1] - m[1]) ** 2; } return a / Math.sqrt(b * d); };
  F['tissue-layers'] = { name: ['RNA and protein, cell by cell and region by region', 'RNA و پروتئین، سلول به سلول و ناحیه به ناحیه'], draw(s) {
    const t = seg(s.v, .05, .95), pts = PAIR.flatMap((q) => q.cells.map((z) => [mix(z[0], q.mean[0], t), mix(z[1], q.mean[1], t)])), wide = mix(4.4, 2, t), high = mix(7, 4, t), X = (q) => 96 + clamp(q / wide, -.06, 1.04) * 480, Y = (q) => 318 - clamp(q / high, 0, 1.03) * 270;
    return l(82, 324, 596, 324, M, 2) + l(82, 324, 82, 36, M, 2) + x(340, 350, s.t('RNA molecules we caught', 'مولکول‌های RNA که گرفتیم'), 20, M) + x(96, 36, s.t('protein ↑', 'پروتئین ↑'), 20, M, 'start') + pts.map((q) => c(X(q[0]), Y(q[1]), 5 + 3 * t, t > .97 ? G : T, 'opacity=".8"')).join('') + say(392, s.t(`they agree: ${s.n(corr(pts).toFixed(2))}`, `هم‌خوانی: ${s.n(corr(pts).toFixed(2))}`)) + track(s.v, 432); } };
})();
