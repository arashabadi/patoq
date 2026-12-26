// "Suggest a change": two pictures, and a small form that opens a ready issue on GitHub. Nothing is sent from here.
(() => {
  'use strict';
  if (!window.DRAW) return;
  const { W, M, T, G, O, B, P, D, clamp, mix, seg, c, r, p, line, x, op, at, track } = window.DRAW, F = window.FIGURES, bold = 'font-weight="600"';
  const STEP = [[['1. Make an account', '۱. یک حساب بساز'], ['An email and a password. Free, and only once.', 'یک ایمیل و یک رمز. رایگان و فقط یک بار.']], [['2. Open a new issue', '۲. یک issue تازه باز کن'], ['An issue is a public note to the makers.', 'issue یک یادداشت عمومی برای سازندگان است.']], [['3. Write and submit', '۳. بنویس و ثبت کن'], ['A title, a few lines, one button.', 'یک عنوان، چند خط، یک دکمه.']], [['4. Follow the answer', '۴. جواب رو دنبال کن'], ['You get an email. Check why the issue was closed.', 'ایمیل می‌گیری. دلیل بسته شدنش رو بخون.']]];
  F.issue = { name: ['Four steps on GitHub, from an account to an answer', 'چهار قدم در گیت‌هاب، از ساختن حساب تا جواب'], draw(s) {
    const q = s.v * 3, i = Math.round(q), box = (a, b, w, h, col = D) => r(a, b, w, h, col, 8), press = (a, b, w, tx) => r(a, b, w, 42, G, 9) + x(a + w / 2, b + 28, tx, 20, 'var(--on-gold)', 'middle', bold);
    const view = [
      () => box(196, 146, 248, 36) + x(210, 171, '@', 21, M, 'start') + r(238, 160, 130, 8, P, 4) + box(196, 194, 248, 36) + [0, 1, 2, 3, 4, 5].map((j) => c(214 + j * 17, 212, 4.5, M)).join('') + press(196, 248, 248, s.t('Sign up', 'ساخت حساب')),
      () => x(100, 158, s.t('Code', 'کد'), 20, M) + x(196, 158, 'Issues', 21, W, 'middle', bold) + line('M160 172H232', O, 4) + line('M60 172H580', 'var(--line)', 2) + press(410, 188, 160, 'New issue') + [0, 1, 2].map((j) => c(82, 214 + j * 34, 7, 'none', `stroke="${T}" stroke-width="3"`) + r(104, 209 + j * 34, [190, 250, 160][j], 9, P, 4)).join(''),
      () => box(70, 138, 500, 38) + x(s.t(86, 554), 164, s.t('Biology: wrong word in the DNA picture', 'زیست‌شناسی: یک کلمه اشتباه در تصویر DNA'), 20, W, 'start', bold) + box(70, 188, 500, 76) + [300, 410, 220].map((w, j) => r(s.t(86, 554 - w), 202 + j * 19, w, 8, P, 4)).join('') + press(410, 276, 160, 'Submit'),
      () => c(92, 162, 17, B) + box(122, 142, 380, 42) + r(138, 158, 290, 8, P, 4) + at(549, 238, `<g transform="scale(.7)">${(window.MIRZA || '').replace('<svg ', '<svg x="-22" y="-25" width="44" height="50" ')}</g>`) + box(140, 216, 380, 42) + x(330, 244, s.t('Fixed. Thank you!', 'درست شد. ممنون!'), 21, W, 'middle', bold) + r(70, 276, 126, 34, T, 17) + x(133, 299, s.t('✓ Closed', '✓ بسته شد'), 19, '#101012', 'middle', bold),
    ];
    return x(320, 42, s.t(...STEP[i][0]), 30, W, 'middle', bold) + x(320, 74, s.t(...STEP[i][1]), 21, M) + r(44, 96, 552, 232, 'var(--panel)', 14) + [0, 1, 2].map((j) => c(66 + j * 18, 114, 5, P)).join('') + op(1 - Math.min(1, Math.abs(q - i) * 1.5), view[i]()) + [0, 1, 2, 3].map((j) => (j ? line(`M${170 + (j - 1) * 100 + 14} 372H${170 + j * 100 - 14}`, j <= i ? G : P, 4) : '') + c(170 + j * 100, 372, 13, j <= i ? G : P) + (j < i ? line(`M${164 + j * 100} 372l5 5 8-10`, 'var(--on-gold)', 3) : '')).join('') + track(s.v); } };
  const PART = [[['Where?', 'کجا؟'], ['Biology page, second picture', 'صفحه زیست‌شناسی، تصویر دوم'], T], [['What is wrong?', 'چه مشکلی؟'], ['The letter T is missing from the key', 'حرف T در راهنما نیست'], O], [['What do you suggest?', 'چه پیشنهادی؟'], ['Add T, in the same colour as the picture', 'T رو با همون رنگ تصویر اضافه کنید'], G]];
  F.clear = { name: ['A vague note becomes a clear one', 'یک یادداشت مبهم روشن می‌شه'], draw(s) {
    const n = Math.min(3, Math.floor(s.v * 3.6)), found = n / 3; let out = x(320, 48, n ? s.t('“A letter is missing in the DNA picture”', '«یک حرف در تصویر DNA نیست»') : s.t('“It does not work”', '«کار نمی‌کنه»'), 28, n ? W : M, 'middle', bold);
    PART.forEach(([a, b, col], i) => { const on = seg(s.v * 3.6, i + .7, i + 1.1), y = 84 + i * 82; out += r(70, y, 500, 68, on > .5 ? 'var(--panel)' : 'none', 12, `stroke="${on > .5 ? col : 'var(--line)'}" stroke-width="3" ${on > .5 ? '' : 'stroke-dasharray="7 8"'}`) + op(Math.max(on, .28), x(s.t(92, 548), y + 27, s.t(...a), 20, on > .5 ? col : M, 'start', bold)) + op(on, x(s.t(92, 548), y + 54, s.t(...b), 21, W, 'start')); });
    return out + x(320, 372, s.t(...[['Nobody can help with this yet.', 'هنوز کسی نمی‌تونه کمک کند.'], ['We found the place.', 'جایش رو پیدا کردیم.'], ['We understand the problem.', 'مشکل رو فهمیدیم.'], ['We can fix it right now.', 'همین الان می‌تونیم درستش کنیم.']][n]), 25, W, 'middle', bold) + r(170, 392, 300, 8, P, 4) + r(170, 392, 300 * found, 8, T, 4) + track(s.v); } };
  Object.assign(window.TIPS, { issue: ['Four steps. The first one is only for the first time.', 'چهار قدم با هم بریم. دفعه بعد از قدم دوم شروع کن.'], clear: ['Tell me three things and I can find it.', 'سه تا سرنخ بهم بده تا پیداش کنم.'] });

  const form = document.querySelector('.tell'); if (!form) return;
  const fa = () => document.documentElement.lang === 'fa', $ = (n) => form.querySelector(`[name="${n}"]`), go = form.querySelector('.lb-enter');
  const from = new URLSearchParams(location.search).get('from'), KINDS = { fix: ['Correction', 'اصلاح'], idea: ['Suggestion', 'پیشنهاد'], ask: ['Question', 'سوال'] };
  const names = () => { const at = $('page').value || from || 'index.html'; $('page').replaceChildren(...window.patoq.PAGES.map((q) => new Option(q[fa() ? 2 : 1], q[0]))); $('page').value = window.patoq.PAGES.some((q) => q[0] === at) ? at : 'index.html'; build(); };
  function build() {
    const page = window.patoq.PAGES.find((q) => q[0] === $('page').value), kind = KINDS[form.querySelector('[name="kind"]:checked').value], what = $('what').value.trim(), idea = $('idea').value.trim(), L = fa() ? 1 : 0;
    const title = `${kind[L]}, ${page[L ? 2 : 1]}: ${(what || '…').split('\n')[0].slice(0, 70)}`, body = `**${L ? 'کجا' : 'Where'}**\nhttps://arashabadi.github.io/patoq/${page[0]}\n\n**${L ? 'چی' : 'What'}**\n${what || '…'}\n\n**${L ? 'پیشنهاد' : 'Suggestion'}**\n${idea || '…'}\n`;
    go.href = `https://github.com/arashabadi/patoq/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }
  form.addEventListener('input', build); form.addEventListener('submit', (e) => e.preventDefault()); addEventListener('patoq:change', names); addEventListener('DOMContentLoaded', names); if (window.patoq) names();
})();
