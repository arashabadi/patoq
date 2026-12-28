// The pictures of the lessons on a model of your own and on Google Colab. The sums are those of the code in the lessons.
// Each figure follows the recipe of figures.js: FIGURES.name = { name: [English, Persian], draw(s) }, where s.v is the handle (0 to 1).
(() => {
  'use strict';
  const F = window.FIGURES; if (!F || !window.DRAW) return;
  const { W, M, T, G, O, P, clamp, mix, seg, f, rand, c, r, l, p, line, op, poly, track } = window.DRAW, DRAW = window.DRAW, BOLD = 'font-weight="600"', INK = 'var(--on-gold)';
  // A Persian text begins at its right end, so left and right change places for it. Here 'start' always means: from here to the right
  const x = (a, b, t, z, col, how = 'middle', more = '') => DRAW.x(a, b, t, z, col, how !== 'middle' && /[\u0621-\u06cc]/.test(t) ? (how === 'start' ? 'end' : 'start') : how, more);
  const say = (y, t, z = 25) => x(320, y, t, z, W, 'middle', BOLD), pc = (s, q) => s.t(`${s.n(Math.round(q * 100))}%`, `${s.n(Math.round(q * 100))}٪`);
  Object.assign(window.TIPS, {
    'own-fit': ['Pack the model tighter. When does it move in?', 'مدل رو فشرده‌تر کن. کی جا می‌شه؟'],
    'own-bits': ['Where do the steps begin to hurt?', 'از کجا پله‌ها دردسر می‌شن؟'],
    'own-desk': ['How long may you talk before the desk is full?', 'چقدر می‌تونی حرف بزنی تا میز پر بشه؟'],
    'own-time': ['Which part makes you wait?', 'کدوم بخش منتظرت می‌ذاره؟'],
    'own-forget': ['Keep talking. When does your rule fall down?', 'حرف بزن. قانونت کی می‌افته پایین؟'],
    'own-chain': ['Add steps. Which line would you stand on?', 'قدم اضافه کن. روی کدوم خط وایمیسی؟'],
    'lab-where': ['Let the evening pass. What is still there?', 'بذار شب بگذره. چی هنوز سر جاشه؟'],
  });

  F['own-fit'] = { name: ['A model, a talk and a browser share the memory', 'مدل، گفت‌وگو و مرورگر توی یه حافظه'], draw(s) {
    const bits = Math.round(mix(16, 2, s.v) * 2) / 2, model = 9 * bits / 8, all = model + 6.5, k = 19.5, X = 70, parts = [[5, M, ['system and browser', 'سیستم و مرورگر']], [1.5, T, ['the talk', 'گفت‌وگو']], [model, all > 16 ? O : G, ['the model', 'مدل']]]; let a = X, out = '';
    parts.forEach(([q, col, name], i) => { out += r(a, 140, q * k - 3, 84, col, 8) + r([76, 312, 456][i], 270, 18, 18, col, 4) + x([102, 338, 482][i], 286, s.t(...name), 19, W, 'start'); a += q * k; });
    return x(320, 62, s.t(`9 billion weights, ${s.n(bits)} bits each`, `${s.n(9)} میلیارد وزن، هرکدوم ${s.n(bits)} بیت`), 25, W, 'middle', BOLD) + out + r(X, 128, 16 * k, 108, 'none', 12, `stroke="${W}" stroke-width="3.5"`) + x(X + 16 * k, 118, s.t(`${s.n(16)} GB of memory`, `${s.n(16)} گیگابایت رم`), 20, M, 'end') + x(320, 340, s.t(`the file: ${s.n(model.toFixed(1))} GB`, `فایل: ${s.n(model.toFixed(1))} گیگابایت`), 22, M)
      + say(388, all > 16 ? s.t('It hangs out of the door.', 'از در زده بیرون.') : bits < 3.5 ? s.t('It fits. But it has become stupid.', 'جا شد. ولی خنگ شده.') : s.t('It fits, and it still has its wits.', 'جا شد، و هنوز عقلش سر جاشه.')) + track(s.v, 432); } };

  const WAVE = (() => { const n = rand(12); return Array.from({ length: 24 }, (_, i) => .92 * Math.sin(i * .52 + .4) * (.55 + .45 * n())); })(), TOPS = Math.max(...WAVE.map(Math.abs));
  F['own-bits'] = { name: ['Weights rounded to fewer steps', 'وزن‌هایی که به پله‌های کمتر گرد می‌شن'], draw(s) {
    const bits = [8, 6, 5, 4, 3, 2][Math.round(s.v * 5)], top = 2 ** (bits - 1) - 1, step = TOPS / top, Y = 186, k = 142; let out = '', wrong = 0, all = 0;
    if (top < 32) for (let q = -top; q <= top; q++) out += l(50, Y - q * step * k, 590, Y - q * step * k, 'var(--line)', 1.5);
    WAVE.forEach((q, i) => { const v = Math.round(q / step) * step, a = 64 + i * 22; wrong += (v - q) ** 2; all += q * q; out += r(a, v > 0 ? Y - v * k : Y, 15, Math.max(2, Math.abs(v) * k), G, 3) + l(a - 2, Y - q * k, a + 17, Y - q * k, O, 3); });
    return out + x(320, 364, s.t(`${s.n(bits)} bits: ${s.n(2 * top + 1)} steps on the ruler, orange is the real value`, `${s.n(bits)} بیت: ${s.n(2 * top + 1)} پله روی خط‌کش، نارنجی مقدار واقعیه`), 20, M) + say(402, s.t(`off by ${pc(s, Math.sqrt(wrong / all))}`, `خطا: ${pc(s, Math.sqrt(wrong / all))}`)) + track(s.v); } };

  F['own-desk'] = { name: ['A talk that fills the desk', 'گفت‌وگویی که میز رو پر می‌کنه'], draw(s) {
    const tokens = Math.round(131072 * s.v ** 2 / 1024) * 1024, gb = tokens * 131072 / 1e9, pages = Math.round(tokens / 700), n = Math.min(48, Math.ceil(tokens / 2731)); let out = r(60, 246, 520, 16, 'var(--clay)', 6) + r(88, 262, 16, 66, 'var(--clay)', 3) + r(536, 262, 16, 66, 'var(--clay)', 3);
    for (let i = 0; i < n; i++) { const a = 92 + (i % 8) * 58, b = 234 - Math.floor(i / 8) * 31; out += r(a, b - 18, 50, 28, i % 2 ? T : G, 4, 'opacity=".9"') + l(a + 8, b - 9, a + 40, b - 9, INK, 2) + l(a + 8, b - 1, a + 32, b - 1, INK, 2); }
    return out + x(320, 356, s.t(`${s.n(tokens.toLocaleString('en'))} pieces of words, about ${s.n(pages)} pages`, `${s.n(tokens.toLocaleString('en'))} تکه کلمه، حدود ${s.n(pages)} صفحه`), 21, M) + say(398, s.t(`${s.n(gb.toFixed(1))} GB, on top of the model`, `${s.n(gb.toFixed(1))} گیگابایت، جدا از خود مدل`)) + track(s.v); } };

  F['own-time'] = { name: ['Where the seconds go', 'ثانیه‌ها کجا می‌رن'], draw(s) {
    const read = Math.round(12000 * s.v / 100) * 100 + 200, rows = [[['reading', 'خوندن'], read / 300, T], [['thinking', 'فکر کردن'], s.k > .5 ? 2000 / 30 : 0, O], [['writing', 'نوشتن'], 10, G]], all = rows.reduce((q, z) => q + z[1], 0); let out = '';
    rows.forEach(([name, sec, col], i) => { const y = 90 + i * 74; out += x(150, y + 32, s.t(...name), 23, W, 'end') + r(168, y, Math.max(3, sec * 5.4), 46, col, 6) + x(180 + sec * 5.4, y + 32, s.t(`${s.n(Math.round(sec))} s`, `${s.n(Math.round(sec))} ثانیه`), 21, W, 'start'); });
    return x(320, 46, s.t(`${s.n(read.toLocaleString('en'))} pieces to read first`, `اول ${s.n(read.toLocaleString('en'))} تکه برای خوندن`), 23, M) + out + say(376, s.t(`you wait ${s.n(Math.round(all))} seconds`, `${s.n(Math.round(all))} ثانیه منتظری`)) + track(s.v, 432); } };

  const LINES = [['Never install without asking me.', 'بدون اجازه من چیزی نصب نکن.'], ['The samples are in raw.', 'نمونه‌ها توی پوشه raw هستن.'], ['At least 200 genes.', 'دست‌کم ۲۰۰ تا ژن.'], ['Figure 5 is the lung.', 'شکل ۵ ریه‌ست.'], ['Make the title larger.', 'عنوان رو بزرگ‌تر کن.'], ['Now make it blue.', 'حالا آبیش کن.'], ['Thanks, good.', 'مرسی، خوبه.']];
  F['own-forget'] = { name: ['Old lines fall off a small desk', 'حرف‌های قدیمی از یه میز کوچیک می‌افتن'], draw(s) {
    const n = Math.min(7, 1 + Math.floor(s.v * 6.99)), first = Math.max(0, n - 3), found = s.k > .5 && n > 3; let out = '';
    for (let i = 0; i < n; i++) { const on = i >= first, back = found && i === 0, y = on ? 60 + (i - first) * 50 : 264 + (i % 2) * 44, a = on ? 320 : 170 + (Math.floor(i / 2) % 2) * 300; out += op(on ? 1 : back ? 1 : .45, r(a - (on ? 200 : 142), y - 26, on ? 400 : 284, 38, back ? O : on ? P : 'none', 8, on || back ? '' : `stroke="${M}" stroke-width="2" stroke-dasharray="6 6"`) + x(a, y, s.t(...LINES[i]), on ? 21 : 17, back ? 'var(--on-color)' : i ? W : G, 'middle', i ? '' : BOLD)); }
    return x(320, 24, s.t('on the desk', 'روی میز'), 19, M) + r(108, 194, 424, 10, 'var(--clay)', 5) + (first ? x(320, 228, s.t('on the floor', 'روی زمین'), 19, M) : '') + out + say(384, !first ? s.t('Your rule is still on the desk.', 'قانونت هنوز روی میزه.') : found ? s.t('We kept everything, so we can look for it.', 'همه رو نگه داشتیم، پس می‌شه پیداش کرد.') : s.t('It does not know your rule any more.', 'دیگه از قانونت خبر نداره.')) + track(s.v, 432); } };

  F['own-chain'] = { name: ['A chain of steps, with and without a check', 'زنجیری از قدم‌ها، با چک و بدون چک'], draw(s) {
    const n = 1 + Math.round(s.v * 39), X = (q) => 80 + (q - 1) * 12.8, Y = (q) => 312 - q * 260, one = (q) => .95 ** q, two = (q) => .9975 ** q, path = (g) => poly(Array.from({ length: 40 }, (_, i) => [X(i + 1), Y(g(i + 1))]));
    return l(70, 312, 590, 312, M, 2) + l(70, 312, 70, 42, M, 2) + line(path(two), T, 5) + line(path(one), O, 5) + l(X(n), 312, X(n), 52, W, 2, 'stroke-dasharray="6 6"') + c(X(n), Y(two(n)), 10, T) + c(X(n), Y(one(n)), 10, O) + x(576, Y(two(39)) + 34, s.t('each step checked', 'هر قدم چک می‌شه'), 20, T, 'end') + x(X(11) + 12, Y(one(11)) - 8, s.t('nobody checks', 'هیچ‌کس چک نمی‌کنه'), 20, O, 'start')
      + x(320, 344, s.t(`${s.n(n)} ${n === 1 ? 'step' : 'steps'}, each right 95 times in 100`, `${s.n(n)} قدم، هرکدوم ۹۵ بار از ۱۰۰ درست`), 21, M) + say(388, s.t(`${pc(s, one(n))} without a check, ${pc(s, two(n))} with`, `بدون چک ${pc(s, one(n))}، با چک ${pc(s, two(n))}`)) + track(s.v, 432); } };

  F['lab-where'] = { name: ['Your screen, the machine of Google and your Drive', 'صفحه تو، دستگاه گوگل و درایوت'], draw(s) {
    const gone = seg(s.v, .72, .86), hour = Math.round(s.v * 15), box = (a, name, sub, col, o = 1) => op(o, r(a, 84, 176, 170, P, 14, `stroke="${col}" stroke-width="3.5"`) + x(a + 88, 72, s.t(...name), 22, W, 'middle', BOLD) + x(a + 88, 280, s.t(...sub), 18, M)), item = (a, y, t, col = W, o = 1) => op(o, r(a + 14, y, 148, 30, 'var(--bg)', 7) + x(a + 88, y + 21, s.t(...t), 17, col));
    const flow = Math.min(1, s.v / .3), saved = seg(s.v, .45, .6);
    return box(22, ['Your screen', 'صفحه تو'], ['only a window', 'فقط یه پنجره'], M) + item(22, 104, ['the notebook', 'نوت‌بوک']) + box(232, ['The machine', 'دستگاه'], gone > .5 ? ['deleted', 'پاک شد'] : ['borrowed from Google', 'امانتی از گوگل'], O, 1 - .82 * gone) + op((1 - gone) * flow, item(232, 104, ['your variables', 'متغیرهات']) + item(232, 142, ['installed packages', 'بسته‌های نصب شده']) + item(232, 180, ['files you made', 'فایل‌هایی که ساختی']))
      + box(442, ['Your Drive', 'درایوت'], ['stays', 'می‌مونه'], T) + item(442, 104, ['the notebook', 'نوت‌بوک']) + item(442, 142, ['result.h5ad', 'result.h5ad'], T, saved) + (saved > .05 && saved < .98 ? c(mix(400, 450, saved), 158, 8, T) : '')
      + x(320, 330, s.t(`hour ${s.n(hour)}`, `ساعت ${s.n(hour)}`), 22, M) + say(384, gone > .5 ? s.t('What was not in the Drive is gone.', 'هر چی توی درایو نبود، رفت.') : saved > .5 ? s.t('One file was carried home.', 'یه فایل رفت خونه.') : s.t('All the work happens in the middle.', 'همه کار اون وسط انجام می‌شه.')) + track(s.v, 432); } };
})();
