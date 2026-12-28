// The settings: everything a reader can choose, in one window. It comes only when somebody opens it (book.js loads it).
// The choices themselves live in book.js (CHOICES). A new one needs a line there and a row here.
(() => {
  'use strict';
  const P = window.patoq, KEYS = () => { try { return Object.keys(localStorage).filter((k) => k.startsWith('patoq-')); } catch { return []; } }, json = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
  const text = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const box = document.createElement('dialog'); box.id = 'bk-settings'; box.className = 'bk-window'; box.setAttribute('aria-labelledby', 'bk-settings-title'); document.body.append(box);
  let from = null, sure = ''; const fa = () => P.lang === 'fa', tr = (en, f) => fa() ? f : en, num = (n) => fa() ? n.toLocaleString('fa-IR') : String(n);
  const letter = (rem) => `<b style="font-size:${rem}rem">${tr('A', 'آ')}</b>`;
  // [the choice, its name, one line that says what it does, [value, words]]
  const ROWS = () => [
    [tr('Reading', 'خوندن'), [
      ['language', tr('Language', 'زبون'), '', [['en', 'English'], ['fa', 'فارسی']]],
      ['colours', tr('Colours', 'رنگ'), '', [['night', tr('Dark', 'تیره')], ['day', tr('Light', 'روشن')]]],
      ['size', tr('Text size', 'اندازه متن'), '', [['small', letter(1) + tr('Small', 'کوچیک')], ['medium', letter(1.35) + tr('Medium', 'متوسط')], ['large', letter(1.75) + tr('Large', 'بزرگ')]]],
      ['letters', tr('Typeface', 'فونت'), '', [['book', tr('The book’s', 'فونت کتاب')], ['device', tr('Your device’s', 'فونت دستگاه خودت')]]],
    ]],
    [tr('Mirza', 'میرزا'), [
      ['sleep', tr('Awake or asleep', 'بیدار یا خواب'), tr('Asleep, he says nothing on his own. Press him, and he still answers.', 'خواب که باشه، خودش هیچی نمی‌گه. روش بزنی، باز جواب می‌ده.'), [['awake', tr('Awake', 'بیدار')], ['asleep', tr('Asleep', 'خواب')]]],
      ['sound', tr('Sounds', 'صدا'), tr('Small sounds for what you do and what Mirza does: a press, his steps, his fire. No music.', 'صداهای کوچیک برای کارهای تو و میرزا: یه کلیک، قدم‌هاش، آتیشش. آهنگ نداره.'), [['off', tr('Off', 'بی‌صدا')], ['on', tr('On', 'با صدا')]]],
      ['season', tr('His season', 'فصل میرزا'), tr('What he wears, and what falls on his line.', 'چی می‌پوشه و روی خطش چی می‌باره.'), [['auto', tr('Follow the year', 'همراه تقویم')], ['christmas', tr('Christmas, new year', 'کریسمس و سال نو')], ['winter', tr('Winter', 'زمستون')], ['spring', tr('Spring', 'بهار')], ['nowruz', tr('Nowruz', 'نوروز')], ['summer', tr('Summer', 'تابستون')], ['autumn', tr('Autumn', 'پاییز')], ['none', tr('No season', 'بدون فصل')]]],
    ]],
  ];
  const now = (what) => what === 'language' ? P.lang : P.choice(what);
  function row([what, name, note, list]) {
    const id = 'set-' + what, control = list.length > 4 ? `<select data-choose="${what}" aria-labelledby="${id}">${list.map(([v, text]) => `<option value="${v}"${now(what) === v ? ' selected' : ''}>${text}</option>`).join('')}</select>`
      : `<div class="pick" role="group" aria-labelledby="${id}">${list.map(([v, text]) => `<button type="button" data-choose="${what}" value="${v}" aria-pressed="${now(what) === v}"${what === 'language' ? ` lang="${v}"` : ''}>${text}</button>`).join('')}</div>`;
    return `<div class="row"><p id="${id}"><b>${name}</b>${note ? `<small>${note}</small>` : ''}</p>${control}</div>`;
  }
  // What the browser keeps, said openly. No cookie, nothing leaves this device
  function memory() {
    const m = json('patoq-mirza'), won = window.PROGRESS?.get() || { seals: [], points: 0 }, off = !!m.off, place = m.at && !off ? P.PAGES.find((p) => p[0] === m.at.page + '.html') : null;
    const ask = (id, text, really) => `<button type="button" class="quiet" data-do="${id}">${sure === id ? really : text}</button>`;
    return `<section><h3>${tr('Cookies and memory', 'کوکی و حافظه')}</h3><p>${tr('This book has no cookies, no account and no tracking. What it remembers stays in this browser. Nobody else can see it, not even us.', 'این کتاب نه کوکی داره، نه حساب کاربری، نه ردیابی. هر چی یادش می‌مونه توی همین مرورگره. هیچ‌کس نمی‌بیندش، حتی ما.')}</p>
<ul><li>${off ? tr('Your place: Mirza does not remember it.', 'جایی که بودی: میرزا یادش نمی‌مونه.') : place ? tr(`Your place: “${place[1]}”`, `جایی که بودی: «${place[2]}»`) : tr('Your place: nothing yet', 'جایی که بودی: هنوز هیچی')}</li><li>${tr(`Games: ${won.seals.length} seals, ${won.points} points`, `بازی‌ها: ${num(won.seals.length)} مهر، ${num(won.points)} امتیاز`)}</li><li>${tr('What you choose in this window', 'انتخاب‌هات توی همین پنجره')}</li>${text('patoq-offline') ? `<li>${tr('The book itself, for reading offline', 'خود کتاب، برای خوندن بدون اینترنت')}</li>` : ''}</ul>
<p class="acts">${off ? ask('remember', tr('Remember my place again', 'دوباره یادت بمونه')) : ask('forget', tr('Forget my place', 'جام رو فراموش کن'))}${ask('all', tr('Delete everything', 'همه رو پاک کن'), tr('Sure? Your seals and points go too. Press again', 'مطمئنی؟ مهرها و امتیازهات هم می‌ره. یه بار دیگه بزن'))}</p></section>`;
  }
  function draw() {
    const at = document.activeElement?.dataset?.choose, was = document.activeElement?.value, y = box.scrollTop; box.lang = P.lang; box.dir = fa() ? 'rtl' : 'ltr';
    box.innerHTML = `<div class="bk-top"><h2 id="bk-settings-title">${tr('Settings', 'تنظیمات')}</h2><button type="button" class="bk-close">${tr('Close', 'بستن')}</button></div>${ROWS().map(([title, rows]) => `<section><h3>${title}</h3>${rows.map(row).join('')}</section>`).join('')}${memory()}`;
    box.scrollTop = y; if (at) (box.querySelector(`button[data-choose="${at}"][value="${was}"]`) || box.querySelector(`select[data-choose="${at}"]`))?.focus({ preventScroll: true });
  }
  const choose = (what, to) => { if (what === 'language') P.speak(to); else P.choose(what, to); if (to !== 'off') P.sound('tick'); sure = ''; draw(); };
  box.addEventListener('change', (e) => { if (e.target.matches('select')) choose(e.target.dataset.choose, e.target.value); });
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('.bk-close')) { box.close(); return; } const b = e.target.closest('button'); if (!b) return; if (b.dataset.choose) { choose(b.dataset.choose, b.value); return; }
    const what = b.dataset.do; if (what === 'all' && sure !== 'all') sure = 'all';
    else { sure = ''; if (what === 'all') { if (text('patoq-offline')) P.load('offline').then(() => window.OFFLINE.remove()); for (const [k, [first]] of Object.entries(P.CHOICES)) P.choose(k, first); for (const k of KEYS()) if (k !== 'patoq-lang') localStorage.removeItem(k); dispatchEvent(new Event('patoq:progress')); } dispatchEvent(new CustomEvent('patoq:memory', { detail: what })); }
    draw(); box.querySelector(`[data-do="${what}"]`)?.focus({ preventScroll: true });
  });
  box.addEventListener('close', () => { sure = ''; if (from?.isConnected) from.focus({ preventScroll: true }); });
  for (const n of ['patoq:change', 'patoq:choice', 'patoq:progress']) addEventListener(n, () => { if (box.open) draw(); });
  window.openSettings = () => { from = document.activeElement; draw(); if (!box.open) box.showModal(); box.querySelector('.bk-close').focus(); box.scrollTop = 0; };
})();
