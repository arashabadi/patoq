// The pictures of the lesson on single cells. Every number on screen is worked out here, with the invented numbers of the code in the lesson.
// Each figure follows the recipe of figures.js: FIGURES.name = { name: [English, Persian], draw(s) }, where s.v is the handle (0 to 1).
// One colour for each kind of cell in all of them: teal T cells, gold B cells, orange monocytes, muted what belongs to no cell.
(() => {
  'use strict';
  const F = window.FIGURES; if (!F || !window.DRAW) return;
  const { W, M, T, G, O, P, D, clamp, mix, seg, f, rand, c, r, l, line, op, at, poly, track } = window.DRAW, DRAW = window.DRAW, BOLD = 'font-weight="600"', MONO = 'style="font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr"', INK = 'var(--on-gold)';
  // A Persian text begins at its right end, so left and right change places for it. Here 'start' always means: from here to the right
  const x = (a, b, t, z, col, how = 'middle', more = '') => DRAW.x(a, b, t, z, col, how !== 'middle' && /[\u0621-\u06cc]/.test(t) ? (how === 'start' ? 'end' : 'start') : how, more);
  const mono = (a, b, t, z = 18, col = W, how = 'middle') => x(a, b, t, z, col, how, MONO), pick = (v, n) => Math.round(clamp(v) * (n - 1)), bell = (n) => Math.sqrt(-2 * Math.log(n() || 1e-9)) * Math.cos(6.2832 * n());
  const say = (y, t, z = 25) => x(320, y, t, z, W, 'middle', BOLD), pc = (s, q, d = 0) => s.t(`${s.n((q * 100).toFixed(d))}%`, `${s.n((q * 100).toFixed(d))}٪`);
  Object.assign(window.TIPS, {
    'cell-umi': ['Which strips are copies of each other?', 'کدوم نوارها کپی همدیگه‌ان؟'],
    'cell-load': ['Load more cells. When does it stop being worth it?', 'سلول بیشتری بریز. از کجا دیگه نمی‌ارزه؟'],
    'cell-soup': ['Take the soup away. Which gene is gone completely?', 'سوپ رو بردار. کدوم ژن کلا غیب می‌شه؟'],
    'cell-limit': ['Can you find one limit that is fair to all three?', 'می‌تونی یه حد پیدا کنی که برای هر سه تا عادلانه باشه؟'],
    'cell-axis': ['Turn the line. Where is the shadow widest?', 'خط رو بچرخون. کجا سایه از همه پهن‌تره؟'],
    'cell-ruler': ['Same cells, two maps. Did the kinds come closer?', 'همون سلول‌ها، دو تا نقشه. نوع‌ها به هم نزدیک شدن؟'],
    'cell-days': ['Slide Tuesday until teal lies beside teal.', 'سه‌شنبه رو بکش تا فیروزه‌ای کنار فیروزه‌ای بیفته.'],
    'cell-markers': ['Read one row at a time. Which one would you not name?', 'هر بار یه ردیف رو بخون. روی کدوم اسم نمی‌ذاری؟'],
    'cell-pie': ['Only the orange ones grow. Watch the others “fall”.', 'فقط نارنجی‌ها زیاد می‌شن. ببین بقیه چطور «کم» می‌شن.'],
    'cell-velocity': ['Find two moments at the same height with opposite arrows.', 'دو لحظه هم‌ارتفاع پیدا کن که فلششون برعکسه.'],
    'cell-talk': ['Which score would surprise you?', 'کدوم امتیاز غافلگیرت می‌کنه؟'],
    'cell-layers': ['Which layer would answer your own question?', 'کدوم لایه جواب سوال خودت رو می‌ده؟'],
  });

  // drop, molecule, gene: the reads of one-cell-one-drop.py, in the order they came out of the machine
  const READS = [['GGT', 'u1', 'LYZ'], ['AAC', 'u1', 'CD3E'], ['AAC', 'u3', 'LYZ'], ['GGT', 'u4', 'LYZ'], ['AAC', 'u1', 'CD3E'], ['GGT', 'u1', 'LYZ'], ['AAC', 'u2', 'CD3E'], ['AAC', 'u1', 'CD3E']];
  const SEEN = [...new Set([...READS].sort((a, b) => (a[0] + a[2] + a[1] < b[0] + b[2] + b[1] ? -1 : 1)).map((q) => q.join()))];
  F['cell-umi'] = { name: ['Eight reads become five molecules', 'هشت خوانش که پنج مولکول می‌شن'], draw(s) {
    const a = seg(s.v, .04, .45), b = seg(s.v, .55, .95), sorted = READS.map((q, i) => [SEEN.indexOf(q.join()), i]).sort((p, q) => p[0] - q[0] || p[1] - q[1]); let out = '';
    [...sorted].reverse().forEach(([m, i]) => { const place = sorted.findIndex((q) => q[1] === i), first = sorted.findIndex((q) => q[0] === m), y = mix(mix(i, place, a), m * 1.35, b) * 40 + 34, copy = place - first, px = 96 + copy * 7 * b, q = READS[i], col = q[0] === 'AAC' ? T : G;
      out += op(copy ? 1 - .55 * b : 1, r(px, y, 448, 34, P, 8, `stroke="${D}" stroke-width="2"`) + r(px, y, 112, 34, col, 8) + mono(px + 56, y + 24, q[0], 20, INK) + mono(px + 180, y + 24, q[1], 20, W) + mono(px + 340, y + 24, q[2], 20, W)); });
    return x(152, 24, s.t('which cell', 'کدوم سلول'), 18, M) + x(276, 24, s.t('which molecule', 'کدوم مولکول'), 18, M) + x(436, 24, s.t('which gene', 'کدوم ژن'), 18, M) + out
      + say(400, b > .5 ? s.t(`${s.n(5)} molecules. The copies are gone.`, `${s.n(5)} تا مولکول. تکراری‌ها رفتن.`) : a > .5 ? s.t('Now each cell has its own pile.', 'حالا هر سلول دسته خودش رو داره.') : s.t(`${s.n(8)} reads, all mixed`, `${s.n(8)} خوانش، همه قاطی`)) + track(s.v); } };

  const LUCK = (() => { const n = rand(11); return Array.from({ length: 70 }, () => [n(), n(), n()]); })();
  F['cell-load'] = { name: ['Drops with no cell, one cell, or more', 'قطره‌های خالی، تک‌سلولی و شریکی'], draw(s) {
    const load = .03 + .57 * s.v, none = Math.exp(-load), one = load * none, more = 1 - none - one; let out = '';
    LUCK.forEach(([u, p1, p2], i) => { let k = 0, sum = none, term = none; while (u > sum && k < 4) { k++; term *= load / k; sum += term; } const a = 56 + (i % 14) * 40.6, b = 48 + Math.floor(i / 14) * 58; out += c(a, b, 18, 'none', `stroke="${k > 1 ? O : k ? T : M}" stroke-width="${k ? 3.5 : 1.8}"`); for (let q = 0; q < k; q++) out += c(a + (k > 1 ? (q - (k - 1) / 2) * 13 : 0) + (p1 - .5) * 5, b + (p2 - .5) * 8, 6.5, k > 1 ? O : T); });
    return out + x(320, 344, s.t(`${s.n(load.toFixed(2))} cells for each drop`, `برای هر قطره ${s.n(load.toFixed(2))} سلول`), 22, M) + x(170, 388, s.t(`empty: ${pc(s, none)}`, `خالی: ${pc(s, none)}`), 25, W, 'middle', BOLD) + x(452, 388, s.t(`full but shared: ${pc(s, more / (one + more), 1)}`, `پر ولی شریکی: ${pc(s, more / (one + more), 1)}`), 25, O, 'middle', BOLD) + track(s.v); } };

  F['cell-soup'] = { name: ['What the cell made, and what floated in', 'چیزی که سلول ساخته، و چیزی که شناور اومده'], draw(s) {
    const counted = [12, 82, 6], soup = [12, 2, 6], names = ['HBB', 'CD3E', 'LYZ'], t = s.v; let out = '';
    names.forEach((n, i) => { const y = 74 + i * 84, k = 4.4, own = counted[i] - soup[i], left = soup[i] * (1 - t); out += mono(118, y + 32, n, 24, W, 'end') + r(138, y, own * k, 46, T, 6) + r(138 + own * k, y, left * k, 46, O, 6) + x(150 + (own + left) * k, y + 32, s.n(Math.round(own + left)), 24, W, 'start', BOLD); });
    return x(320, 36, s.t('one drop with a T cell', 'یه قطره با یه سلول T'), 22, M) + out + r(150, 336, 20, 20, T, 4) + x(180, 353, s.t('from the cell', 'مال سلول'), 21, W, 'start') + r(368, 336, 20, 20, O, 4) + x(398, 353, s.t('from the soup', 'مال سوپ'), 21, W, 'start')
      + say(402, t > .92 ? s.t('The monocyte gene was only soup.', 'ژن مونوسیت فقط سوپ بود.') : s.t('Is this T cell a little bit red?', 'این سلول T یه کم گلبول قرمزه؟'), 24) + track(s.v); } };

  const GROUPS = (() => { const n = rand(5), make = (m, sd, k) => Array.from({ length: k }, () => Math.max(.5, m + sd * bell(n))); return [[make(4, 1, 90), T, ['blood', 'خون']], [make(30, 4, 90), G, ['heart', 'قلب']], [make(63, 3.5, 12), O, ['dying', 'در حال مرگ']]]; })();
  F['cell-limit'] = { name: ['One limit for blood, heart and dying cells', 'یه حد برای خون، قلب و سلول‌های در حال مرگ'], draw(s) {
    const limit = 2 + 74 * s.v, X = (q) => 50 + q * 7.1; let out = '';
    GROUPS.forEach(([values, col, name], g) => { const y = 100 + g * 88, gone = values.filter((q) => q > limit).length; values.forEach((q, i) => { out += c(X(q), y + ((i * 37) % 44) - 22, 5, col, `opacity="${q > limit ? .22 : .95}"`); }); out += x(600, y - 34, s.t(`${name[0]}: ${s.n(gone)} of ${s.n(values.length)} thrown away`, `${name[1]}: ${s.n(gone)} از ${s.n(values.length)} رفت`), 20, W, 'end'); });
    const keep = GROUPS[0][0].every((q) => q <= limit) && GROUPS[1][0].every((q) => q <= limit), caught = GROUPS[2][0].every((q) => q > limit);
    return out + l(X(limit), 40, X(limit), 318, W, 3.5) + x(clamp(X(limit), 110, 530), 32, s.t(`limit ${s.n(Math.round(limit))}%`, `حد ${s.n(Math.round(limit))}٪`), 22, W, 'middle', BOLD) + l(50, 326, 600, 326, M, 2) + x(320, 354, s.t('share of mitochondrial RNA', 'سهم RNA میتوکندری'), 20, M)
      + say(402, keep && caught ? s.t('Fair here, only because dying is far away.', 'اینجا عادلانه‌ست، چون مرده‌ها خیلی دورن.') : keep ? s.t('Now nobody finds the dying ones.', 'حالا هیچ‌کس مرده‌ها رو پیدا نمی‌کنه.') : s.t('A healthy heart goes into the bin.', 'قلب سالم داره می‌ره توی سطل.'), 24) + track(s.v); } };

  const CLOUD = (() => { const n = rand(23), out = []; for (let i = 0; i < 46; i++) { const kind = i % 2, along = (kind ? 1 : -1) * 92 + 26 * bell(n), over = 24 * bell(n), a = .62; out.push([along * Math.cos(a) - over * Math.sin(a), along * Math.sin(a) + over * Math.cos(a), kind]); } const m = [0, 1].map((k) => out.reduce((q, z) => q + z[k], 0) / out.length); return out.map((q) => [q[0] - m[0], q[1] - m[1], q[2]]); })(), WHOLE = CLOUD.reduce((q, z) => q + z[0] ** 2 + z[1] ** 2, 0);
  F['cell-axis'] = { name: ['A line turning through a cloud of cells', 'خطی که وسط ابر سلول‌ها می‌چرخه'], draw(s) {
    const a = Math.PI * (.3 + s.v), u = Math.cos(a), w = -Math.sin(a), X = 320, Y = 176, share = CLOUD.reduce((q, z) => q + (z[0] * u + z[1] * w) ** 2, 0) / WHOLE; let out = l(X - 190 * u, Y - 190 * w, X + 190 * u, Y + 190 * w, W, 3);
    for (const q of CLOUD) { const d = q[0] * u + q[1] * w; out += l(X + q[0], Y + q[1], X + d * u, Y + d * w, M, 1, 'opacity=".5"') + c(X + q[0], Y + q[1], 6.5, q[2] ? G : T) + c(X + d * u, Y + d * w, 3.6, W); }
    return x(80, 60, s.t('T gene ↑', 'ژن T ↑'), 18, M) + x(556, 340, s.t('B gene →', 'ژن B ←'), 18, M) + out + r(140, 362, 360, 16, P, 8) + r(140, 362, 360 * share, 16, share > .9 ? G : T, 8)
      + say(410, share > .93 ? s.t(`${pc(s, share)} of the spread. This is PC1!`, `${pc(s, share)} از پخش‌شدگی. این همون PC1 ـه!`) : s.t(`this line keeps ${pc(s, share)} of the spread`, `این خط ${pc(s, share)} از پخش‌شدگی رو نگه می‌داره`), 24) + track(s.v); } };

  const MAPS = [[[150, 110], [214, 232], [330, 84], [420, 210], [512, 96], [330, 286]], [[118, 226], [470, 250], [214, 92], [356, 160], [540, 118], [238, 300]]], DOTS = (() => { const n = rand(8); return Array.from({ length: 6 }, () => Array.from({ length: 24 }, () => [17 * bell(n), 14 * bell(n)])); })(), HUES = [T, G, O, 'var(--blue)', 'var(--clay)', M];
  F['cell-ruler'] = { name: ['Two flat maps of the same six kinds of cells', 'دو نقشه تخت از همون شش نوع سلول'], draw(s) {
    const t = seg(s.v, .1, .9), mid = MAPS[0].map((q, i) => [mix(q[0], MAPS[1][i][0], t), mix(q[1], MAPS[1][i][1], t)]), [a, b] = mid, cm = Math.hypot(a[0] - b[0], a[1] - b[1]) / 32; let out = '';
    mid.forEach((q, i) => DOTS[i].forEach((d) => { out += c(q[0] + d[0], q[1] + d[1], 5.5, HUES[i], 'opacity=".9"'); }));
    return out + l(a[0], a[1], b[0], b[1], W, 4) + c(a[0], a[1], 6, W) + c(b[0], b[1], 6, W) + x(320, 30, t < .02 || t > .98 ? s.t(t < .5 ? 'map 1' : 'map 2', t < .5 ? 'نقشه ۱' : 'نقشه ۲') : '…', 21, M) + x(320, 362, s.t(`on the map: ${s.n(cm.toFixed(1))} cm`, `روی نقشه: ${s.n(cm.toFixed(1))} سانتی‌متر`), 25, W, 'middle', BOLD) + x(320, 402, s.t(`in the data: ${s.n(14.1)}, always, for every pair`, `توی داده: ${s.n(14.1)}، همیشه، برای هر دو تا`), 23, G, 'middle', BOLD) + track(s.v); } };

  F['cell-days'] = { name: ['Two days of measuring, moved against each other', 'دو روز اندازه‌گیری که روی هم جابه‌جا می‌شن'], draw(s) {
    const shift = 3 - 5.4 * s.v, Y = (q) => 252 - q * 24, n = rand(31), days = [[160, 16, 4, 0], [480, 4, 16, shift]]; let out = '', mean = [];
    for (const [a, t, b, add] of days) { for (let i = 0; i < t + b; i++) { const isB = i >= t; out += c(a + (n() - .5) * 150, Y((isB ? 4 : 0) + add + (n() - .5) * .9), 8, isB ? G : T); } const m = (4 * b) / (t + b) + add; mean.push(m); out += l(a - 100, Y(m), a + 100, Y(m), W, 2.5, 'stroke-dasharray="7 7"'); }
    const same = Math.abs(mean[0] - mean[1]) < .22, good = Math.abs(shift) < .22;
    return l(320, 40, 320, 340, 'var(--line)', 2) + x(160, 32, s.t('Monday', 'دوشنبه'), 23, W, 'middle', BOLD) + x(480, 32, s.t('Tuesday', 'سه‌شنبه'), 23, W, 'middle', BOLD) + out + x(320, 366, s.t(`T cells of the two days differ by ${s.n(shift.toFixed(1))}`, `سلول‌های T دو روز ${s.n(Math.abs(shift).toFixed(1))} تا فرق دارن`), 21, M)
      + say(404, good ? s.t('T beside T, B beside B. This is right.', 'T کنار T، B کنار B. درستش همینه.') : same ? s.t('The means agree, and the cells do not.', 'میانگین‌ها یکی شدن، سلول‌ها نه!') : s.t('The dashed line is the mean of a day.', 'خط‌چین، میانگین هر روزه.'), 24) + track(s.v); } };

  const GENES = ['CD3D', 'CD3E', 'MS4A1', 'CD79A', 'LYZ', 'VWF'], LEVEL = [[2.1, 1.8, 0, 0, .2, 0], [0, .1, 2.4, 2, 0, 0], [0, 0, 0, 0, .3, 1.9], [1.9, 1.7, 2, 1.8, 0, 0]], CALL = [['T cell', 'سلول T'], ['B cell', 'سلول B'], ['Not on our list. Say “unknown”.', 'توی فهرست ما نیست. بگو «نمی‌دونم».'], ['Two names at once. A doublet?', 'دو تا اسم با هم. دوتایی نیست؟']];
  F['cell-markers'] = { name: ['Which genes speak in which group', 'کدوم ژن‌ها توی کدوم گروه حرف می‌زنن'], draw(s) {
    const i = pick(s.v, 4); let out = r(62, 74 + i * 62, 540, 56, P, 10);
    GENES.forEach((g, j) => { out += mono(170 + j * 78, 52, g, 19, j < 2 ? T : j < 4 ? G : j < 5 ? O : M); }); LEVEL.forEach((row, k) => { out += x(100, 110 + k * 62, s.n(k), 25, k === i ? W : M, 'middle', BOLD); row.forEach((q, j) => { out += c(170 + j * 78, 102 + k * 62, 3 + q * 8.4, j < 2 ? T : j < 4 ? G : j < 5 ? O : M, `opacity="${k === i ? 1 : .35}"`); }); });
    return x(100, 52, s.t('group', 'گروه'), 18, M) + out + say(382, s.t(...CALL[i])) + track(s.v); } };

  F['cell-pie'] = { name: ['Only one kind grows, and all shares move', 'فقط یه نوع زیاد می‌شه و همه سهم‌ها جابه‌جا می‌شن'], draw(s) {
    const n = [500, 300, Math.round(mix(200, 1000, s.v) / 10) * 10], all = n[0] + n[1] + n[2], cols = [T, G, O], names = [['T cells', 'سلول T'], ['B cells', 'سلول B'], ['monocytes', 'مونوسیت']]; let out = '', a = 50, b = 50;
    n.forEach((q, i) => { const w = q * .3, v = (q / all) * 540; out += r(a, 78, w - 3, 58, cols[i], 6) + x(a + w / 2, 114, s.n(q), 21, INK, 'middle', BOLD); a += w; out += r(b, 218, v - 3, 58, cols[i], 6) + x(b + v / 2, 254, pc(s, q / all), 21, INK, 'middle', BOLD); b += v; });
    names.forEach((q, i) => { out += r(104 + i * 158, 306, 18, 18, cols[i], 4) + x(130 + i * 158, 322, s.t(...q), 20, W, 'start'); });
    return x(50, 62, s.t('in the blood', 'توی خون'), 22, M, 'start') + x(50, 202, s.t('what the machine reports', 'چیزی که دستگاه می‌گه'), 22, M, 'start') + out + say(384, s.v > .3 ? s.t('Not one T cell went away.', 'حتی یه سلول T هم نرفته.') : s.t('Make the orange ones grow.', 'نارنجی‌ها رو زیاد کن.')) + track(s.v); } };

  const LIFE = (() => { const out = []; let y = 0, z = 0; for (let i = 0; i <= 2000; i++) { const v = .6 * y - .3 * z; out.push([y, z, v]); y += .01 * ((i < 1000 ? 6 : 0) - .6 * y); z += .01 * v; } return out; })();
  F['cell-velocity'] = { name: ['Young and finished RNA of one gene over twenty hours', 'RNA جوون و کامل یه ژن توی بیست ساعت'], draw(s) {
    const i = Math.round(s.v * 2000), [y, z, v] = LIFE[i], X = (q) => 90 + q * 46, Y = (q) => 318 - q * 13.4, path = poly(LIFE.filter((_, k) => k % 20 === 0).map((q) => [X(q[0]), Y(q[1])])), len = v * 24, tip = Y(z) - len;
    return l(80, 324, 570, 324, M, 2) + l(80, 324, 80, 34, M, 2) + x(330, 352, s.t('young RNA, just copied', 'RNA جوون، تازه کپی شده'), 20, M) + x(98, 34, s.t('finished RNA ↑', 'RNA کامل ↑'), 20, M, 'start') + line(path, 'var(--line)', 4) + (Math.abs(len) > 5 ? l(X(y), Y(z), X(y), tip, O, 5) + line(`M${f(X(y) - 9)} ${f(tip + (v > 0 ? 11 : -11))}L${f(X(y))} ${f(tip)}L${f(X(y) + 9)} ${f(tip + (v > 0 ? 11 : -11))}`, O, 5) : '') + c(X(y), Y(z), 11, T)
      + x(560, 60, s.t(`hour ${s.n(Math.round(i / 100))}`, `ساعت ${s.n(Math.round(i / 100))}`), 23, W, 'end', BOLD) + say(402, Math.abs(v) < .25 ? s.t('Nothing moves. It is steady.', 'هیچی تکون نمی‌خوره. ثابته.') : v > 0 ? s.t('Much young RNA: it is going up.', 'RNA جوون زیاده: داره بالا می‌ره.') : s.t('Little young RNA: it is going down.', 'RNA جوون کمه: داره پایین میاد.'), 24) + track(s.v); } };

  let TALK; const talk = () => TALK ||= [[[4, .2, .2], [.2, 3, .2]], [[9, 9, 9], [8, 8, 8]]].map(([send, hear], k) => { const n = rand(57 + k), count = (m) => { let q = Math.exp(-m), i = 0, p = n(); while (p > q && i < 40) { i++; p *= n(); } return i; }, A = [], B = []; for (let g = 0; g < 3; g++) for (let i = 0; i < 60; i++) { A.push(count(send[g])); B.push(count(hear[g])); }
    const mean = (v, from) => { let q = 0; for (let i = from; i < from + 60; i++) q += v[i]; return q / 60; }, real = mean(A, 0) * mean(B, 60), luck = []; for (let j = 0; j < 260; j++) { const o = A.map((_, i) => i); for (let i = 179; i > 0; i--) { const z = Math.floor(n() * (i + 1)); [o[i], o[z]] = [o[z], o[i]]; } let a = 0, b = 0; for (let i = 0; i < 60; i++) { a += A[o[i]]; b += B[o[60 + i]]; } luck.push(a * b / 3600); } return { real, luck }; });
  F['cell-talk'] = { name: ['The real score beside 260 shuffles', 'امتیاز واقعی کنار ۲۶۰ بار قاطی کردن'], draw(s) {
    const i = s.v < .5 ? 0 : 1, { real, luck } = talk()[i], top = i ? 100 : 16, X = (q) => 60 + clamp(q / top) * 520, bins = new Map(); let out = '';
    for (const q of luck) { const k = Math.round(X(q) / 11); bins.set(k, (bins.get(k) || 0) + 1); } const high = Math.max(...bins.values()); for (const [k, n] of bins) out += r(k * 11 - 5, 300 - 190 * n / high, 10, 190 * n / high, M, 2, 'opacity=".7"'); const beaten = luck.filter((q) => q >= real).length / luck.length;
    return x(320, 40, i ? s.t('genes that all cells use', 'ژن‌هایی که همه سلول‌ها دارن') : s.t('a signal of its own', 'یه پیام مخصوص'), 25, W, 'middle', BOLD) + l(50, 302, 590, 302, M, 2) + out + l(X(real), 84, X(real), 302, O, 5) + x(clamp(X(real), 90, 540), 74, s.t(`real: ${s.n(Math.round(real))}`, `واقعی: ${s.n(Math.round(real))}`), 22, O, 'middle', BOLD) + x(320, 334, s.t('score, with the names of the cells shuffled', 'امتیاز، وقتی اسم سلول‌ها قاطی شده'), 20, M)
      + say(388, beaten < .02 ? s.t('Luck never gets this far.', 'شانس هیچ‌وقت به اینجا نمی‌رسه.') : s.t(`Luck does as well in ${pc(s, beaten)} of the shuffles.`, `شانس هم ${pc(s, beaten)} وقت‌ها به همین می‌رسه.`), 24) + track(s.v); } };

  const LAYER = [[['Open DNA', 'DNA باز'], 'scATAC-seq', ['which switches are open', 'کدوم کلیدها بازن']], [['Marks on the DNA', 'نشونه‌های روی DNA'], 'snmC-seq', ['what is kept silent', 'چی ساکت نگه داشته شده']], [['RNA', 'RNA'], 'scRNA-seq', ['what is being ordered now', 'الان چی سفارش داده شده']], [['Proteins on the skin', 'پروتئین‌های روی پوست'], 'CITE-seq', ['the face that it shows', 'چهره‌ای که نشون می‌ده']], [['The receptor of a T cell', 'گیرنده سلول T'], 'V(D)J-seq', ['which cells are one family', 'کدوم سلول‌ها یه خانواده‌ان']], [['A gene we switched off', 'ژنی که خاموش کردیم'], 'Perturb-seq', ['what follows from what', 'چی نتیجه چیه']]];
  F['cell-layers'] = { name: ['Six things you can read from one cell', 'شش چیزی که از یه سلول می‌شه خوند'], draw(s) {
    const i = pick(s.v, 6), on = (k) => (k === i ? 1 : .25), X = 178, Y = 200; let skin = '', rna = '', coil = '';
    for (let k = 0; k < 14; k++) { const a = k * .4488; skin += at(X + 142 * Math.cos(a), Y + 142 * Math.sin(a), l(0, 0, 0, -20, k % 7 ? G : O, 5) + c(0, -23, 6, k % 7 ? G : O), `rotate(${f(a * 57.3 + 90)})`); }
    [[-88, -58], [-96, 18], [-60, 88], [20, 104], [84, 66], [104, -6], [70, -82], [-10, -106]].forEach(([a, b]) => { rna += line(`M${X + a - 15} ${Y + b}q8 -11 15 0t15 0`, T, 4.5); });
    for (let k = 0; k < 6; k++) coil += c(X - 40 + k * 16, Y - 4 + (k % 2 ? 9 : -9), 9, 'none', `stroke="${W}" stroke-width="4"`);
    const [name, how, what] = LAYER[i];
    return c(X, Y, 140, P) + c(X, Y, 66, D, 'opacity=".55"') + op(on(0) + (i === 1 || i === 5 ? .4 : 0), coil) + op(on(1), [0, 2, 4].map((k) => c(X - 40 + k * 16, Y - 28, 6, O)).join('')) + op(on(2), rna) + op(i === 3 ? 1 : i === 4 ? .75 : .25, skin) + op(on(5), l(X - 22, Y - 22, X + 22, Y + 22, O, 8) + l(X + 22, Y - 22, X - 22, Y + 22, O, 8))
      + x(482, 128, s.t(...name), s.t(24, 25), W, 'middle', BOLD) + mono(482, 176, how, 26, G) + x(482, 226, s.t(...what), 21, M) + track(s.v, 420); } };
})();
