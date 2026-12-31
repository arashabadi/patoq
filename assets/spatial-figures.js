// The pictures of the spatial biology introduction. All cells and numbers are invented; every value on screen is computed here.
// Each figure follows the same recipe as figures.js: FIGURES.name = { name: [English, Persian], draw(s) }, where s.v is the handle (0 to 1).
(() => {
  'use strict';
  const F = window.FIGURES; if (!F || !window.DRAW) return;
  const { W, M, T, G, O, P, D, clamp, mix, f, rand, c, r, l, x, op, track } = window.DRAW, BOLD = 'font-weight="600"', ON = 'var(--on-color)';

  /* ---------- One imaginary tissue: a cluster of orange cells, a gold ring, teal everywhere else ---------- */
  const COLOR = [T, O, G];
  const tissue = (() => {
    const next = rand(19), cells = [];
    for (let tries = 0; tries < 9000 && cells.length < 120; tries++) {
      const a = 34 + next() * 572, b = 20 + next() * 300; if (cells.some((q) => Math.hypot(q.x - a, q.y - b) < 34)) continue;
      const d = Math.hypot(a - 250, b - 170), luck = next(); cells.push({ x: a, y: b, type: d < 72 ? +(luck < .9) : d < 125 ? (luck < .6 ? 2 : 0) : (luck < .1 ? 2 : 0), tx: 210 + next() * 220, ty: 60 + next() * 250 });
    }
    return cells;
  })();
  const cell = (a, b, type, R = 14) => c(a, b, R, COLOR[type]) + c(a, b, R * .36, D, 'opacity=".45"');

  F.dissolve = { name: ['A tissue taken apart into loose cells', 'بافتی که به سلول‌های جدا تبدیل می‌شه'], draw(s) {
    const t = s.v * s.v * (3 - 2 * s.v), n = tissue.length, share = [0, 1, 2].map((q) => tissue.filter((z) => z.type === q).length / n); let bar = '', at = 90;
    share.forEach((q, i) => { bar += r(at, 352, q * 460, 18, COLOR[i]); at += q * 460; });
    return op(t, `<path d="M200 40V300Q200 336 236 336H404Q440 336 440 300V40" fill="${P}" stroke="${M}" stroke-width="4"/>`) + tissue.map((q) => cell(mix(q.x, q.tx, t), mix(q.y, q.ty, t), q.type)).join('') + bar
      + x(320, 408, s.v < .15 ? s.t('who is here, and where', 'کی اینجاست، و کجا') : s.t('who is here. Where? Gone.', 'کی اینجاست. کجا؟ دیگه نمی‌دونیم.'), 27, W, 'middle', BOLD) + track(s.v); } };

  // In this drawing 2.8 units are one micrometre, so a cell is about 10 micrometres wide
  F.zoom = { name: ['The same tissue seen through larger or smaller squares', 'یه بافت، از پشت خونه‌های بزرگ‌تر و کوچیک‌تر'], draw(s) {
    const um = 55 * (5 / 55) ** s.v, side = um * 2.8, bins = new Map();
    for (const q of tissue) { const key = `${Math.floor(q.x / side)},${Math.floor(q.y / side)}`; if (!bins.has(key)) bins.set(key, [0, 0, 0]); bins.get(key)[q.type]++; }
    // a square reports one answer for everything inside it; tiny squares also catch the parts of a cell
    let out = ''; const fine = side < 34;
    if (fine) { for (let i = 0; i * side < 612; i++) for (let j = 0; j * side < 330; j++) { const q = tissue.find((z) => Math.hypot(z.x - (i + .5) * side, z.y - (j + .5) * side) < 15); if (q) out += r(i * side + 14, j * side + 6, side - 1, side - 1, COLOR[q.type]); } }
    else for (const [key, n] of bins) { const [i, j] = key.split(',').map(Number), all = n[0] + n[1] + n[2], first = n[0] + n[1] ? n[0] / (n[0] + n[1]) * 100 : 0, mixed = `color-mix(in srgb, color-mix(in srgb, ${T} ${f(first)}%, ${O}) ${f((n[0] + n[1]) / all * 100)}%, ${G})`; out += r(i * side + 14, j * side + 6, side - 3, side - 3, mixed, 5); }
    const per = tissue.length / bins.size;
    return `<svg x="0" y="0" width="640" height="340" viewBox="0 0 640 340">${out}</svg>` + x(320, 372, s.t(`one square: ${s.n(Math.round(um))} µm wide`, `عرض هر خونه: ${s.n(Math.round(um))} میکرون`), 27, W, 'middle', BOLD) + x(320, 406, per > 1.5 ? s.t(`about ${s.n(Math.round(per))} cells share one answer`, `حدود ${s.n(Math.round(per))} سلول، فقط یه جواب`) : fine && um < 9 ? s.t('several squares for one cell', 'چند خونه برای یه سلول') : s.t('about one cell in a square', 'تقریبا هر خونه یه سلول'), 23, M) + track(s.v); } };

  /* ---------- One cell, three records ---------- */
  const SIX = [[70, 80, 0], [150, 62, 1], [226, 104, 2], [92, 176, 1], [176, 192, 0], [244, 226, 2]], GENES = ['CD3E', 'MS4A1', 'EPCAM'], COUNTS = [[9, 0, 1], [0, 12, 0], [1, 0, 15], [1, 8, 0], [7, 1, 0], [0, 1, 11]];
  F.linked = { name: ['One cell in the picture, the table and the map', 'یه سلول توی عکس، جدول و نقشه'], draw(s) {
    const pick = Math.min(5, Math.floor(s.v * 6)), [a, b, type] = SIX[pick], row = (i) => 92 + i * 40; let out = r(24, 28, 270, 270, P, 14);
    SIX.forEach(([p, q, t], i) => { out += `<ellipse cx="${p}" cy="${q}" rx="31" ry="25" fill="${COLOR[t]}" opacity="${i === pick ? 1 : .45}" transform="rotate(${i * 31} ${p} ${q})" ${i === pick ? `stroke="${W}" stroke-width="4"` : ''}/>` + x(p, q + 8, s.n(i + 1), 22, ON, 'middle', BOLD); });
    out += GENES.map((q, j) => x(420 + j * 82, 58, q, 19, M, 'middle', BOLD)).join('');
    COUNTS.forEach((nums, i) => { const on = i === pick; out += r(330, row(i) - 26, 290, 35, on ? COLOR[SIX[i][2]] : P, 7) + x(352, row(i), s.n(i + 1), 20, on ? ON : M, 'middle', BOLD) + nums.map((q, j) => x(420 + j * 82, row(i), s.n(q), 21, on ? ON : W, 'middle', BOLD)).join(''); });
    out += l(a + 32, b, 330, row(pick) - 8, W, 2.5, 'stroke-dasharray="2 9"');
    return out + x(320, 350, s.t(`cell ${s.n(pick + 1)}: across ${s.n(a)}, down ${s.n(b)}`, `سلول ${s.n(pick + 1)}: ${s.n(a)} از چپ، ${s.n(b)} از بالا`), 27, W, 'middle', BOLD) + x(320, 390, s.t('invented counts', 'عددها ساختگی‌ان'), 20, M) + track(s.v); } };

  /* ---------- Which pixels set the brightness? The 1st and 99th percentiles become black and white ---------- */
  const TISSUE = Array.from({ length: 200 }, (_, i) => 20 + i * .4), quantile = (list, q) => list[Math.min(list.length - 1, Math.max(0, Math.round(q * (list.length - 1))))];
  F.scale = { name: ['Blank glass changes how bright the cells look', 'شیشه خالی، روشنی سلول‌ها رو عوض می‌کنه'], draw(s) {
    const blank = Math.round(s.v * 90), extra = Math.round(200 * blank / (100 - blank)), patch = [...Array.from({ length: extra }, (_, i) => 2 + i % 4), ...TISSUE].sort((p, q) => p - q);
    const view = (list) => { const low = quantile(list, .01), high = quantile(list, .99); return (q) => clamp((q - low) / (high - low)); }, look = [view(TISSUE), view(patch)], cells = [24, 34, 46, 60, 78, 96];
    const strip = (y, show, title) => x(320, y - 14, title, 22, W) + r(70, y, 500, 82, '#08090a', 12) + cells.map((q, i) => c(120 + i * 80, y + 41, 28, '#fff', `opacity="${f(show(q) * 100) / 100}"`) + `<circle cx="${120 + i * 80}" cy="${y + 41}" r="28" fill="none" stroke="#77736a" stroke-width="1.5"/>`).join('');
    return strip(50, look[0], s.t('scale taken from the tissue', 'مقیاس از روی خود بافت')) + strip(186, look[1], s.t('scale taken from the whole picture', 'مقیاس از روی کل عکس'))
      + x(320, 320, s.t(`${s.n(blank)}% of the picture is blank glass`, `${s.n(blank)}٪ عکس شیشه خالیه`), 26, W, 'middle', BOLD) + x(320, 358, s.t(`the dimmest cell: ${s.n(Math.round(look[0](24) * 100))}% or ${s.n(Math.round(look[1](24) * 100))}% bright`, `کم‌نورترین سلول: ${s.n(Math.round(look[0](24) * 100))}٪ یا ${s.n(Math.round(look[1](24) * 100))}٪ روشن`), 23, G) + track(s.v); } };

  /* ---------- A cell on the line between two tiles ---------- */
  F.seam = { name: ['A cell on the border between two tiles', 'سلولی روی مرز دو کاشی'], draw(s) {
    const a = mix(130, 510, s.v), R = 46, HALO = 60, ruled = s.k > .5, left = a - R < 320 + HALO && a < 320 + HALO, right = a + R > 320 - HALO && a > 320 - HALO, owner = a < 320 ? 0 : 1, count = ruled ? 1 : left + right;
    const tile = (from, on, name) => r(from, 40, 268, 240, P, 10, on ? `stroke="${ruled ? G : O}" stroke-width="5"` : '') + x(from + 134, 270, name, 20, M);
    return tile(48, ruled ? owner === 0 : left, s.t('tile 1', 'کاشی ۱')) + tile(324, ruled ? owner === 1 : right, s.t('tile 2', 'کاشی ۲')) + r(320 - HALO, 40, HALO * 2, 240, G, 0, 'opacity=".16"') + l(320, 30, 320, 290, W, 3)
      + `<ellipse cx="${f(a)}" cy="150" rx="${R}" ry="38" fill="${T}"/>` + c(a, 150, 8, ruled ? G : D) + (ruled ? l(a, 150, a, 292, G, 3, 'stroke-dasharray="3 8"') : '')
      + x(320, 336, s.t(`counted ${count === 2 ? 'twice' : 'once'}`, `${count === 2 ? 'دو بار' : 'یه بار'} شمرده شد`), 28, count === 2 ? O : W, 'middle', BOLD) + x(320, 376, ruled ? s.t('the tile that holds the centre keeps it', 'مال همون کاشیه که مرکز سلول توشه') : s.t('each tile looks a little past its edge', 'هر کاشی یه‌کم اون‌طرف مرزش رو هم می‌بینه'), 22, M) + track(s.v); } };

  Object.assign(window.TIPS ||= {}, {
    dissolve: [['Pull my handle. What do we lose, and what stays the same?', 'دسته رو بکش. چی از دست می‌ره و چی همون می‌مونه؟'], ['Watch the colour bar while the cells move.', 'وقتی سلول‌ها جابه‌جا می‌شن، نوار رنگی رو نگاه کن.']],
    zoom: [['Make the squares smaller. When does the orange group appear?', 'خونه‌ها رو کوچیک کن. گروه نارنجی از کی پیدا می‌شه؟'], ['Stop where one square is about one cell.', 'جایی وایسا که هر خونه تقریبا یه سلوله.'], ['Go to the end. Is a square still a cell?', 'تا آخر برو. هنوز هر خونه یه سلوله؟']],
    linked: [['Choose a cell. Which gene gives it away?', 'یه سلول انتخاب کن. کدوم ژن لوش می‌ده؟'], ['What would break if row 3 pointed at cell 4?', 'اگه ردیف ۳ به سلول ۴ وصل بشه، چی خراب می‌شه؟']],
    scale: [['Add more blank glass. Which row of cells changes?', 'شیشه خالی رو بیشتر کن. کدوم ردیف عوض می‌شه؟'], ['Compare the first cell in both rows.', 'سلول اول هر دو ردیف رو با هم مقایسه کن.']],
    seam: [['Put the cell right on the line. How many do we count?', 'سلول رو درست بذار روی خط. چند تا شمردیم؟'], ['Cross the line slowly. When does it change owner?', 'آروم از خط ردش کن. کی صاحبش عوض می‌شه؟']],
  });

  // What to do about it
  const A2 = (en, fa) => `<p lang="en">${en}</p><p lang="fa">${fa}</p>`;
  window.FIGURES.zoom.advice = (s) => { const um = Math.round(55 * (5 / 55) ** s.v), fine = um < 14;
    return A2(fine
      ? `<b>Squares of about ${um} µm: smaller than a cell.</b> Now each square holds a piece of a cell, and its counts are small and noisy. Join the squares into cells first, then count; or keep the squares and say clearly that a square is not a cell.`
      : `<b>Squares of about ${um} µm: several cells in each.</b> Everything you measure here is an average of a neighbourhood. That is fine for a map of regions, but not for “this cell type talks to that one”. For that, go smaller, or take the mixture apart. See <a href="spatial-python.html#mixed-spots">One spot, many cells</a>.`,
      fine
      ? `<b>خونه‌های حدود ${s.n(um)} میکرون: کوچیک‌تر از یه سلول.</b> هر خونه فقط تکه‌ای از یه سلوله و شمارشش کم و پرنویز می‌شه. اول خونه‌ها رو به سلول تبدیل کن بعد بشمار؛ یا خونه‌ها رو نگه دار و صریح بگو که خونه، سلول نیست.`
      : `<b>خونه‌های حدود ${s.n(um)} میکرون: چند سلول توی هرکدوم.</b> هرچی اینجا اندازه می‌گیری میانگین یه همسایگیه. برای نقشه ناحیه‌ها خوبه، ولی برای «این نوع سلول با اون یکی حرف می‌زنه» نه. برای اون باید کوچیک‌تر بری یا مخلوط رو باز کنی. <a href="spatial-python.html#mixed-spots">یه نقطه، چند سلول</a> رو ببین.`);
  };

})();
