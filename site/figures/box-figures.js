// The pictures of the lesson on data structures: which drawer of the box holds which number.
// Each figure follows the recipe of figures.js: FIGURES.name = { name: [English, Persian], draw(s) }, where s.v is the handle (0 to 1).
// One rule holds in all of them: teal belongs to the cells, gold to the genes. The small numbers are those of the code in the lesson.
(() => {
  'use strict';
  const F = window.FIGURES; if (!F || !window.DRAW) return;
  const { W, M, T, G, O, P, clamp, mix, seg, c, r, l, x, op, track } = window.DRAW, BOLD = 'font-weight="600"', MONO = 'style="font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr;white-space:pre"', esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const mono = (a, b, t, z = 18, col = W, how = 'middle', more = '') => x(a, b, esc(t), z, col, how, `${MONO} ${more}`), INK = 'var(--on-gold)';
  const pick = (v, n) => Math.round(clamp(v) * (n - 1));
  // A table of small squares: a, b is its corner, w and h the size of one square
  const grid = (a, b, cols, rows, w, h, col, more = '') => { let s = ''; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) s += r(a + j * w, b + i * h, w - 3, h - 3, col, 4, more); return s; };

  F['box-drawers'] = { name: ['The ten drawers of an AnnData box', 'ده کشوی جعبه AnnData'], draw(s) {
    const D = [
      ['X', ['cells × genes', 'سلول × ژن'], ['the marks of a class', 'نمره‌های یه کلاس']],
      ['layers', ['the same size again', 'یکی دیگه، همون اندازه'], ['marks before correction', 'نمره‌ها قبل از تصحیح']],
      ['obs', ['facts about each cell', 'مشخصات هر سلول'], ['each pupil: age, city', 'هر شاگرد: سن، شهر']],
      ['var', ['facts about each gene', 'مشخصات هر ژن'], ['each subject: its teacher', 'هر درس: معلمش']],
      ['obsm', ['some numbers per cell', 'چند عدد برای هر سلول'], ['where each pupil sits', 'هر شاگرد کجا می‌شینه']],
      ['varm', ['some numbers per gene', 'چند عدد برای هر ژن'], ['hours per week, by term', 'ساعت هر درس، ترم به ترم']],
      ['obsp', ['every cell with every cell', 'هر سلول با هر سلول'], ['who is friends with whom', 'کی با کی دوسته']],
      ['varp', ['every gene with every gene', 'هر ژن با هر ژن'], ['subjects that go together', 'درس‌هایی که به هم ربط دارن']],
      ['uns', ['whatever fits nowhere', 'هرچی جای دیگه جا نمی‌شه'], ['a note on the cover', 'یادداشت روی جلد']],
      ['raw', ['a frozen copy', 'یه نسخه یخ‌زده'], ['the register of day one', 'دفتر نمره روز اول']]];
    const i = pick(s.v, 10), on = D[i][0], lit = (k, z) => op(k === on ? 1 : .32, z), X = 166, Y = 206, CW = 36, CH = 30, tag = (k, a, b) => mono(a, b, k, 20, k === on ? W : M);
    return lit('raw', grid(24, Y, 3, 4, CW, CH, M)) + lit('layers', grid(X - 13, Y + 13, 3, 4, CW, CH, P, `stroke="${W}" stroke-width="1.5"`)) + lit('X', grid(X, Y, 3, 4, CW, CH, W))
      + lit('obs', grid(X + 116, Y, 1, 4, 28, CH, T)) + lit('obsm', grid(X + 152, Y, 2, 4, 24, CH, T)) + lit('obsp', grid(X + 208, Y, 4, 4, 30, CH, T))
      + lit('var', grid(X, Y - 32, 3, 1, CW, 28, G)) + lit('varm', grid(X, Y - 78, 3, 2, CW, 22, G)) + lit('varp', grid(X, Y - 194, 3, 3, CW, 37, G))
      + lit('uns', r(520, Y, 100, 117, 'none', 10, `stroke="${O}" stroke-width="3" stroke-dasharray="8 7"`))
      + tag('raw', 76, 354) + tag('X', 226, 366) + tag('layers', 172, 386) + tag('obs', 296, 350) + tag('obsm', 341, 372) + tag('obsp', 432, 350) + tag('var', 136, 197) + tag('varm', 130, 156) + tag('varp', 130, 70) + tag('uns', 570, 350)
      + mono(462, 48, on, 36, on[0] === 'o' ? T : on[0] === 'v' ? G : on === 'uns' ? O : W, 'middle', BOLD) + x(462, 92, s.t(...D[i][1]), 24, W, 'middle', BOLD) + x(462, 130, s.t(...D[i][2]), 22, M) + track(s.v, 428); } };

  F['box-cut'] = { name: ['Two cells and two genes are cut out of the box', 'دو سلول و دو ژن از جعبه بریده می‌شن'], draw(s) {
    const t = seg(s.v, .45, .95), a = seg(s.v, .05, .35), rows = [0, 0, 1, 1], cols = [1, 0, 1], H = 42, Y = 74;
    const table = (left, n, w, col, keep, name) => { let out = '', k = 0; const gone = keep ? keep.filter((q) => !q).length : 0;
      for (let i = 0, ri = 0; i < 4; i++) { const y = mix(i, ri, t) * H + Y; ri += rows[i]; let ci = 0; for (let j = 0; j < n; j++) { const stay = rows[i] && (!keep || keep[j]), px = left + mix(j, ci, t) * w; ci += keep ? keep[j] : 1; out += op(stay ? 1 : (1 - .7 * a) * (1 - t), r(px, y, w - 4, H - 4, col, 5)); k++; } }
      return out + mono(left + mix(n, n - gone, t) * w / 2 - 2, 58, name, 18, M); };
    let who = ''; for (let i = 0, k = 0; i < 4; i++) { who += op(rows[i] ? 1 : (1 - .5 * a) * (1 - t), mono(30, mix(i, k, t) * H + Y + 26, 'c' + (i + 1), 19, rows[i] && a > .5 ? T : W)); k += rows[i]; }
    let square = ''; for (let i = 0, k = 0; i < 4; i++) { for (let j = 0, q = 0; j < 4; j++) { square += op(rows[i] && rows[j] ? 1 : (1 - .7 * a) * (1 - t), r(304 + mix(j, q, t) * 34, mix(i, k, t) * H + Y, 30, H - 4, T, 5)); q += rows[j]; } k += rows[i]; }
    const end = t > .6;
    return who + table(62, 3, 42, W, cols, 'X') + table(214, 1, 34, T, null, 'obs') + square + mono(304 + mix(4, 2, t) * 17 - 2, 58, 'obsp', 18, M) + table(484, 3, 42, M, null, 'raw')
      + r(62, 276, 516, 54, 'none', 10, `stroke="${O}" stroke-width="3" stroke-dasharray="8 7"`) + mono(108, 311, 'uns', 20, O) + x(350, 311, s.t('“4 cells”', '«۴ سلول»'), 25, W, 'middle', BOLD)
      + x(320, 384, end ? s.t('The note still says four. Nobody told it.', 'یادداشت هنوز می‌گه چهارتا. کسی بهش نگفته.') : a > .5 ? s.t('Keep donor B, and two genes.', 'فقط اهداکننده B، و دو تا ژن.') : s.t('One box, four cells, three genes.', 'یه جعبه، چهار سلول، سه ژن.'), 24, W, 'middle', BOLD) + track(s.v, 428); } };

  F['box-mudata'] = { name: ['Two AnnData boxes of the same cells become one MuData', 'دو جعبه AnnData از همون سلول‌ها یه MuData می‌شن'], draw(s) {
    const t = seg(s.v, .08, .4), up = seg(s.v, .5, .72), done = seg(s.v, .84, 1), H = 44, Y = 96, dim = (i, z) => op(i === 2 ? 1 - .8 * done : 1, z); let out = '';
    for (let i = 0; i < 4; i++) {
      out += dim(i, mono(140, Y + i * H + 27, 'c' + (i + 1), 20) + grid(170, Y + i * H, 3, 1, 46, H, T) + r(mix(320, 40, up), Y + i * H, 58, H - 3, up > .5 ? G : P, 5) + mono(mix(320, 40, up) + 29, Y + i * H + 28, String([3, 2, 2, 3][i]), 20, up > .5 ? INK : W));
      const k = [0, 1, null, 2][i]; out += k === null ? op(t, r(456, Y + i * H, 101, H - 3, 'none', 5, `stroke="${M}" stroke-width="2" stroke-dasharray="6 6"`) + mono(506, Y + i * H + 27, '?', 20, M)) : grid(456, mix(k, i, t) * H + Y, 2, 1, 52, H, O) + mono(585, mix(k, i, t) * H + Y + 27, 'c' + (i + 1), 20);
    }
    const now = done > .5 ? s.t('Or keep only the cells that have both.', 'یا فقط سلول‌هایی رو نگه دار که هر دو رو دارن.') : up > .5 ? s.t('pull_obs() brings the facts up, with a new name.', 'با pull_obs() مشخصات میان بالا، با اسم تازه.') : t > .5 ? s.t('One list of cells. c3 has no protein.', 'یه فهرست از سلول‌ها. c3 پروتئین نداره.') : s.t('Two boxes. Who is who?', 'دو تا جعبه. کی به کیه؟');
    return op(t, r(14, 14, 612, 326, 'none', 16, `stroke="${W}" stroke-width="3"`) + mono(320, 326, 'MuData', 22, W, 'middle', BOLD)) + r(160, 40, 226, 246, 'none', 12, `stroke="${T}" stroke-width="2.5"`) + r(444, 40, 124, 246, 'none', 12, `stroke="${O}" stroke-width="2.5"`)
      + mono(238, 74, 'rna', 21, T) + mono(506, 74, 'protein', 21, O) + mono(up > .5 ? 82 : 348, 74, up > .5 ? 'rna:genes' : 'genes', 17, M) + out + x(320, 388, now, s.t(24, 23), W, 'middle', BOLD) + track(s.v, 428); } };

  F['box-spatial'] = { name: ['A photo, molecules, outlines and a table share one map', 'عکس، مولکول‌ها، دور سلول‌ها و جدول روی یه نقشه'], draw(s) {
    const i = pick(s.v, 5), K = 16, A = 18, B = 16, crop = i === 4, L = 20 * K, inside = (a, b) => !crop || (a <= 10 && b <= 10); let out = r(A, B, L, L, 'var(--raise)', 8);
    for (let q = 0; q < 64; q++) out += r(A + (q % 8) * 40, B + Math.floor(q / 8) * 40, 39, 39, W, 0, `opacity="${(.03 + .1 * Math.abs(Math.sin(q * 2.3 + 1))).toFixed(2)}"`);
    const where = [[5, 5], [12, 6], [8, 14]], mol = [[4, 5, 0], [5, 6, 0], [12, 6, 1], [8, 13, 1]], row = (k) => 122 + k * 46;
    if (i > 1) where.forEach(([a, b], k) => { out += op(inside(a, b) ? 1 : .22, c(A + a * K, B + b * K, 3 * K, T, 'opacity=".3"') + c(A + a * K, B + b * K, 3 * K, 'none', `stroke="${T}" stroke-width="3.5"`) + mono(A + a * K, B + b * K - 25, 'c' + (k + 1), 18)); });
    if (i > 0) mol.forEach(([a, b, g]) => { out += op(inside(a, b) ? 1 : .22, c(A + a * K, B + b * K, 6.5, g ? O : G)); });
    if (i > 2) { out += mono(452, 100, 'cell', 17, M) + mono(524, 100, 'CD3E', 17, G) + mono(588, 100, 'LYZ', 17, O); [[2, 0], [0, 1], [0, 1]].forEach((n, k) => { const keep = !crop || !k; out += op(keep ? 1 : .18, l(A + where[k][0] * K + 48, B + where[k][1] * K, 418, row(k), M, 2, 'stroke-dasharray="5 6"') + r(420, row(k) - 20, 62, 40, T, 6) + mono(451, row(k) + 6, 'c' + (k + 1), 19, 'var(--on-color)') + r(488, row(k) - 20, 68, 40, P, 6) + mono(522, row(k) + 6, String(n[0]), 19) + r(562, row(k) - 20, 58, 40, P, 6) + mono(591, row(k) + 6, String(n[1]), 19)); }); }
    if (crop) out += r(A, B, 10 * K, 10 * K, 'none', 4, `stroke="${G}" stroke-width="4"`);
    const say = [['images: the photo of the room', 'images: عکس اتاق'], ['points: every coin on the floor', 'points: هر سکه روی زمین'], ['shapes: the outline of each chair', 'shapes: دور هر صندلی'], ['tables: an ordinary AnnData', 'tables: یه AnnData معمولی'], ['Cut a corner, and the table follows.', 'یه گوشه رو ببر، جدول هم دنبالش میاد.']][i];
    return out + x(480, 44, s.t('one map,', 'یه نقشه،'), 23, M) + x(480, 72, s.t('four kinds of things', 'چهار جور چیز'), 23, M) + x(320, 388, s.t(...say), 25, W, 'middle', BOLD) + track(s.v, 428); } };

  F['box-seurat'] = { name: ['The shelves of a Seurat object', 'طبقه‌های یه شیء Seurat'], draw(s) {
    const D = [
      ['RNA', 'obj[["RNA"]]$counts', ['an assay, with its layers', 'یه assay، با لایه‌هاش']],
      ['ADT', 'obj[["ADT"]]$counts', ['another assay: the proteins', 'یه assay دیگه: پروتئین‌ها']],
      ['meta.data', 'obj[[]]   obj$donor', ['facts about each cell', 'مشخصات هر سلول']],
      ['active.ident', 'Idents(obj)', ['the name each cell has now', 'اسمی که هر سلول الان داره']],
      ['reductions', 'Embeddings(obj, "umap")', ['the maps: PCA, UMAP', 'نقشه‌ها: PCA و UMAP']],
      ['graphs', 'Graphs(obj)', ['who is a neighbour of whom', 'کی همسایه کیه']],
      ['images', 'Images(obj)', ['photos and places', 'عکس‌ها و جاها']],
      ['commands', 'Command(obj)', ['a diary of what was done', 'دفتر خاطرات کارها']]];
    const i = pick(s.v, D.length), Hh = 36, Y = 14; let out = r(16, 6, 608, D.length * Hh + 14, 'none', 12, `stroke="${M}" stroke-width="3"`);
    D.forEach(([name], k) => { const y = Y + k * Hh, on = k === i; if (on) out += r(22, y, 596, Hh - 2, G, 6, 'opacity=".22"'); if (k) out += l(22, y - 1, 618, y - 1, P, 2); out += mono(40, y + 25, name, 20, on ? W : M, 'start', on ? BOLD : '');
      const sheet = (a, t, col, w) => r(a, y + 4, w, Hh - 10, col, 5) + mono(a + w / 2, y + 22, t, 16, col === P ? W : INK), z = k === 0 ? sheet(250, 'counts', G, 90) + sheet(346, 'data', G, 90) + sheet(442, 'scale.data', G, 122) : k === 1 ? sheet(250, 'counts', G, 90) : k === 2 ? sheet(250, 'donor', T, 90) + sheet(346, 'nCount_RNA', T, 122) : k === 3 ? sheet(250, 'B cell', T, 90) : k === 4 ? sheet(250, 'pca', T, 90) + sheet(346, 'umap', T, 90) : k === 5 ? sheet(250, 'RNA_snn', T, 90) : k === 6 ? sheet(250, 'slice1', T, 90) : sheet(250, 'NormalizeData', P, 150); out += op(on ? 1 : .4, z); });
    return out + mono(320, 354, D[i][1], 25, G, 'middle', BOLD) + x(320, 396, s.t(...D[i][2]), 24, W, 'middle', BOLD) + track(s.v, 430); } };

  F['box-two'] = { name: ['The same class, written by two teachers', 'همون کلاس، به قلم دو تا معلم'], draw(s) {
    const D = [['X', '$data', 'logcounts'], ['layers["counts"]', '$counts', 'counts'], ['obs', 'meta.data', 'colData'], ['obsm["X_umap"]', 'reductions$umap', 'reducedDim'], ['obsp', 'graphs', 'colPairs'], ['uns', 'misc', 'metadata']], i = pick(s.v, 6), K = 28, cell = i === 2 || i === 3 || i === 4; let out = '';
    const L = 104, R = 400, Y = 46; // left: cells in rows. right: cells in columns. c3 is the marked cell on both sides
    for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) { const col = a === 2 ? T : i < 2 ? W : P; out += r(L + b * K, Y + a * K, K - 3, K - 3, col, 4) + r(R + a * K, Y + b * K, K - 3, K - 3, col, 4); }
    // The small tables about cells keep a cell in a row on both sides. Only the big table is turned
    if (cell) { const n = i === 4 ? 4 : i === 3 ? 2 : 1; for (let a = 0; a < 4; a++) for (let b = 0; b < n; b++) { const more = a === 2 ? '' : 'opacity=".45"'; out += r(L + 92 + b * 19, Y + a * K, 16, K - 3, G, 4, more) + r(R + 130 + b * 19, Y + a * K, 16, K - 3, G, 4, more); } }
    if (i === 5) out += [L + 96, R + 130].map((a) => r(a, Y, 60, 110, 'none', 8, `stroke="${O}" stroke-width="3" stroke-dasharray="7 6"`)).join('');
    out += x(L + 40, 32, s.t('a cell is a row', 'سلول یه سطره'), 20, T) + x(R + 54, 32, s.t('a cell is a column', 'سلول یه ستونه'), 20, T) + mono(L - 22, Y + 2 * K + 19, 'c3', 18, T) + mono(R + 2 * K + 12, Y + 104, 'c3', 18, T);
    if (cell) out += x(320, 194, s.t('Only the big table is turned.', 'فقط جدول بزرگ چرخیده.'), 21, W, 'middle', BOLD);
    out += x(118, 232, 'AnnData', 21, M) + x(330, 232, 'Seurat', 21, M) + x(536, 232, 'SCE', 21, M);
    D.forEach((q, k) => { const y = 240 + k * 27, on = k === i; if (on) out += r(14, y, 612, 27, G, 5, 'opacity=".25"'); q.forEach((t, j) => { out += mono([118, 330, 536][j], y + 20, t, 20, on ? W : M, 'middle', on ? BOLD : ''); }); });
    return out + track(s.v, 434); } };

  F['box-old'] = { name: ['Old lines and the lines that replace them', 'خط‌های قدیمی و خط‌هایی که جاشون رو گرفتن'], draw(s) {
    const D = [['ad.read("a.h5ad")', 'ad.read_h5ad("a.h5ad")'], ['a.concatenate(b)', 'ad.concat([a, b])'], ['a.isview', 'a.is_view'], ['obj@assays$RNA@counts', 'obj[["RNA"]]$counts'], ['GetAssayData(obj, slot = "data")', 'GetAssayData(obj, layer = "data")']], n = pick(s.v, 6); let out = '';
    D.forEach(([old, now], k) => { const y = 16 + k * 66, fixed = k < n; out += r(16, y, 608, 58, fixed ? 'var(--raise)' : P, 10, fixed ? '' : 'opacity=".6"') + r(16, y, 6, 58, k < 3 ? T : G) + mono(42, y + 36, fixed ? now : old, 21, fixed ? W : M, 'start') + (fixed ? `<path d="M582 ${y + 29}l9 10 17-20" fill="none" stroke="${T}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` : l(40, y + 29, 46 + old.length * 12.7, y + 29, O, 3)); });
    return out + x(320, 384, n === 5 ? s.t('Same work, and it runs today.', 'همون کار، و امروز اجرا می‌شه.') : s.t(`${5 - n} lines stop with an error today`, `${'۰۱۲۳۴۵'[5 - n]} خط امروز با خطا می‌ایسته`), 25, W, 'middle', BOLD) + track(s.v, 428); } };

  const tips = {
    'box-drawers': ['Look at the size of a drawer first. As tall as X? Then it is about cells.', 'اول اندازه کشو رو ببین. هم‌قد X هست؟ پس درباره سلول‌هاست.'],
    'box-cut': ['Pull, and watch who does not get smaller.', 'بکش، و ببین کی کوچیک‌تر نمی‌شه.'],
    'box-mudata': ['One cell lost its protein. Where does the hole appear?', 'یه سلول پروتئینش رو گم کرده. جای خالی کجا پیدا می‌شه؟'],
    'box-spatial': ['Which line ties a circle to a row of the table?', 'کدوم خط یه دایره رو به یه سطر جدول وصل می‌کنه؟'],
    'box-seurat': ['Pick a shelf and read the line that opens it.', 'یه طبقه رو انتخاب کن و خطی رو بخون که بازش می‌کنه.'],
    'box-two': ['Find c3 on both sides. Then find its map.', 'c3 رو دو طرف پیدا کن. بعد نقشه‌اش رو.'],
    'box-old': ['Would you have spotted all five?', 'تو هر پنج تا رو پیدا می‌کردی؟'],
  };
  for (const k in tips) (window.TIPS ||= {})[k] ??= tips[k];
  // A chest of drawers, for the opening of the lesson
  if (window.SYMBOLS) { const d = (y, col, pull = 0) => r(34 - pull, y, 132 + 2 * pull, 34, col, 5) + r(84, y + 13, 32, 8, 'var(--stone-1)', 4); window.SYMBOLS.drawers = `<svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${r(22, 14, 156, 206, 'var(--stone-3)', 8) + d(28, W) + d(68, T, 8) + d(108, G) + d(148, O) + r(34, 188, 132, 22, 'var(--stone-1)', 5)}</svg>`; }
})();
