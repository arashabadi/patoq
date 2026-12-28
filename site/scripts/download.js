// The window behind the download sign: the book for a device, a memory stick, a printer, an AI, and for those who build. It comes only when somebody opens it (book.js).
// Every choice says in one line what it is good for and what it cannot do, because not everybody knows the difference between HTML and PDF.
(() => {
  'use strict';
  const P = window.patoq, WEB = 'https://arashabadi.github.io/patoq/', GITHUB = 'https://github.com/arashabadi/patoq', ROOT = location.protocol === 'file:' ? WEB : window.PATOQ_ROOT || '', off = window.OFFLINE;
  const box = document.createElement('dialog'); box.id = 'bk-download'; box.className = 'bk-window'; box.setAttribute('aria-labelledby', 'bk-download-title'); document.body.append(box);
  let from = null, state = '', size = ''; const fa = () => P.lang === 'fa', tr = (en, f) => fa() ? f : en, num = (n) => fa() ? n.toLocaleString('fa-IR') : String(n), phone = () => /iPhone|iPad/.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform);
  const row = (name, good, limit, acts) => `<div class="row"><p><b>${name}</b><small>${good}</small>${limit ? `<small class="limit">${limit}</small>` : ''}</p><p class="acts">${acts}</p></div>`;
  const file = (type, lang) => `<a href="${ROOT}downloads/patoq-${lang}.${type}" download>${lang === 'fa' ? 'فارسی' : 'English'}</a>`, both = (type) => [P.lang, fa() ? 'en' : 'fa'].map((l) => file(type, l)).join(''), out = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
  function device() {
    if (!off.can) return ''; const kept = off.kept(), note = phone() ? tr('Then press Share and “Add to Home Screen”, or the iPhone may tidy it away after some weeks.', 'بعدش Share و «Add to Home Screen» رو بزن، وگرنه آیفون شاید بعد از چند هفته پاکش کنه.') : tr('It stays on this device only. When you are online, it brings itself up to date.', 'فقط روی همین دستگاهه. هر وقت آنلاین باشی، خودش رو به‌روز می‌کنه.');
    const act = state === 'error' ? `<button type="button" data-do="keep">${tr('It stopped. Try again', 'قطع شد. دوباره')}</button>` : state ? `<span role="status">${state}</span>` : kept ? `<span>${tr('It is here ✓', 'اینجاست ✓')}</span><button type="button" data-do="remove">${tr('Remove it', 'پاکش کن')}</button>` : `<button type="button" class="main" data-do="keep">${tr('Keep it', 'نگهش دار')}</button>`;
    return row(tr('On this device, without internet', 'روی همین دستگاه، بدون اینترنت'), tr('One press, and the whole book works offline: pictures, terminals, games and Mirza.', 'یه دکمه، و کل کتاب آفلاین کار می‌کنه: شکل‌ها، ترمینال‌ها، بازی‌ها و میرزا.') + (size ? ` ${size}` : ''), note, act);
  }
  function draw() {
    box.lang = P.lang; box.dir = fa() ? 'rtl' : 'ltr'; const y = box.scrollTop;
    box.innerHTML = `<div class="bk-top"><h2 id="bk-download-title">${tr('Download', 'دانلود')}</h2><button type="button" class="bk-close">${tr('Close', 'بستن')}</button></div><section>${device()}
${row('HTML', tr('The living book in one ZIP file, for a computer or a memory stick. Nothing to install.', 'کتاب زنده توی یه فایل ZIP، برای کامپیوتر یا فلش. نصب نمی‌خواد.'), tr('Unpack it first, then open START-HERE.html. An iPhone shows it badly: use the button above there.', 'اول از ZIP بازش کن، بعد START-HERE.html رو باز کن. آیفون خوب نشونش نمی‌ده: اونجا دکمه بالا رو بزن.'), `<a href="${ROOT}downloads/patoq-offline.zip" download="patoq-v${P.VERSION}.zip">ZIP</a>`)}
${row('PDF', tr('For paper and quiet reading. Every device opens it.', 'برای چاپ و خوندن آروم. همه دستگاه‌ها بازش می‌کنن.'), tr('The pictures stand still, and nothing can be tried.', 'شکل‌ها ثابتن و چیزی رو نمی‌شه امتحان کرد.'), both('pdf'))}
${row('Markdown', tr('Plain text, for your notes or for an AI that should read the book.', 'متن ساده، برای یادداشت‌هات یا برای هوش مصنوعی که قراره کتاب رو بخونه.'), '', both('md'))}
${row(tr('To build with us', 'برای ساختن با ما'), tr('All files of the book on GitHub. “Fork” makes a copy of your own: change it there and send a pull request.', 'همه فایل‌های کتاب توی گیت‌هاب. «فورک» یه نسخه برای خودت می‌سازه: همون‌جا عوضش کن و پول ریکوئست بفرست.'), '', out(GITHUB, 'GitHub') + out(GITHUB + '/fork', tr('Fork', 'فورک')) + out(GITHUB + '/archive/refs/heads/main.zip', 'ZIP') + `<a href="about.html#join">${tr('How to help', 'چطور کمک کنی')}</a>`)}</section>
<p class="foot">${tr(`Version ${P.VERSION}`, `نسخه ${P.VERSION.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])}`)} · <a href="about.html#history">${tr('What changed', 'چی عوض شده')}</a></p>`; box.scrollTop = y;
  }
  box.addEventListener('click', async (e) => {
    if (e.target === box || e.target.closest('.bk-close, a[href^="about"]')) { box.close(); return; } const what = e.target.closest('[data-do]')?.dataset.do; if (!what) return;
    if (what === 'remove') { await off.remove(); state = ''; draw(); return; } const tell = (p) => { state = `${num(Math.round(p * 100))}${tr('%', '٪')}`; const s = box.querySelector('[role="status"]'); if (s) s.textContent = state; else draw(); };
    try { tell(0); await off.fill(tell); state = ''; P.sound('glad'); } catch { state = 'error'; } draw(); box.querySelector('[data-do]')?.focus({ preventScroll: true });
  });
  box.addEventListener('close', () => { if (from?.isConnected) from.focus({ preventScroll: true }); }); for (const n of ['patoq:change', 'patoq:memory']) addEventListener(n, () => { if (box.open) draw(); });
  window.openDownload = () => { from = document.activeElement; draw(); if (!box.open) box.showModal(); box.querySelector('.bk-close').focus(); if (off.can && !size) fetch(ROOT + 'offline.json?fresh').then((r) => r.json()).then((q) => { size = tr(`About ${q.mb} MB.`, `حدود ${num(q.mb)} مگابایت.`); draw(); }).catch(() => { /* no net */ }); };
})();
