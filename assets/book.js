// Shared by every page: the header, the contents, day and night, the language, and the way to the next page.
(() => {
  'use strict';
  // file, English, Persian, group. Every page is in both languages
  const PAGES = [
    ['index.html', 'Home', 'خونه', ''],
    ['prerequisites.html', 'Where to begin', 'از کجا شروع کنیم', 'base'],
    ['biology_fundamentals.html', 'Biology', 'زیست‌شناسی', 'base'],
    ['omics-data.html', 'Counting molecules', 'شمردن مولکول‌ها', 'data'],
    ['mathematics_fundamentals.html', 'Luck and numbers', 'شانس و عددها', 'data'],
    ['computer_science_fundamentals.html', 'Thinking in steps', 'فکر کردن قدم‌به‌قدم', 'code'],
    ['integrated-platforms.html', 'Work others can repeat', 'کاری که بشه تکرارش کرد', 'code'],
    ['nextflow-intro.html', 'What it is', 'نکست فلو چیه؟', 'flow'],
    ['nextflow-run.html', 'Run it', 'اجراش کن', 'flow'],
    ['nextflow-build.html', 'Build it', 'خودت بساز', 'flow'],
    ['nextflow-real.html', 'Real data', 'با داده واقعی', 'flow'],
    ['spatial-intro.html', 'The map', 'نقشه', 'space'],
    ['spatial-python.html', 'Inside a tissue', 'توی بافت', 'space'],
    ['modeling-simulation.html', 'Models', 'مدل‌ها', 'deep'],
    ['specialized-topics.html', 'Designing life', 'طراحی زیستی', 'deep'],
    ['optimal-transport.html', 'Optimal transport', 'انتقال بهینه', 'deep'],
    ['research-directions.html', 'Research with AI', 'پژوهش با هوش مصنوعی', 'ai'],
    ['learning-map.html', 'Questions', 'سوال‌ها', 'maps'],
    ['atlas.html', 'Words', 'واژه‌ها', 'maps'],
    ['additional-resources.html', 'Library', 'کتابخونه', 'maps'],
    ['suggest.html', 'Suggest a change', 'پیشنهاد و اصلاح', 'maps'],
    ['contributors.html', 'People behind PATOQ', 'آدم‌های پشت پاتوق', 'maps'],
  ];
  const GROUPS = { base: ['Start here', 'شروع'], data: ['Data and numbers', 'داده و عدد'], code: ['Computing', 'محاسبات'], flow: ['Nextflow', 'نکست فلو'], space: ['Spatial biology', 'زیست‌شناسی فضایی'], deep: ['Go deeper', 'عمیق‌تر'], ai: ['Work with AI', 'کار با هوش مصنوعی'], maps: ['Find', 'پیدا کن'] };
  const $ = (q, e = document) => e.querySelector(q), html = document.documentElement, book = $('#living-book'), atlas = $('#atlas'), plain = book?.classList.contains('lesson'); // a plain lesson takes its language and colours from here
  const here = location.pathname.split('/').pop() || 'index.html', page = PAGES.find((p) => p[0] === here), both = !!page || !!book;
  const get = (k, v) => { try { return localStorage.getItem(k) || v; } catch { return v; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage is off */ } };
  const asked = new URLSearchParams(location.search).get('lang'); let lang = ['en', 'fa'].includes(asked) ? asked : get('patoq-language', navigator.language.startsWith('fa') ? 'fa' : 'en') === 'fa' ? 'fa' : 'en', theme = get('patoq-theme', 'night') === 'day' ? 'day' : 'night';
  const tr = (en, fa) => lang === 'fa' ? fa : en, name = (p) => p[lang === 'fa' ? 2 : 1], own = (what) => $(`#sp-${what}, #ot-${what}`);

  /* Header */
  const head = document.createElement('header'); head.className = 'bk-head'; document.body.prepend(head);
  const ICON = {
    night: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/></svg>',
    day: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>',
  };
  function drawHead() {
    const link = (href, text, on) => `<a href="${href}"${on ? ' aria-current="page"' : ''}>${text}</a>`;
    head.lang = lang; head.dir = lang === 'fa' ? 'rtl' : 'ltr';
    head.innerHTML = `<a class="bk-brand" href="index.html" aria-label="${tr('PATOQ, home', 'پاتوق، خونه')}"><b lang="fa">پاتوق</b><span>PATOQ</span></a>
<nav class="bk-links" aria-label="${tr('Book', 'کتاب')}"><button type="button" data-contents aria-haspopup="dialog">${tr('Contents', 'فهرست')}</button>${link('learning-map.html', tr('Questions', 'سوال‌ها'), here === 'learning-map.html')}${link('additional-resources.html', tr('Library', 'کتابخونه'), here === 'additional-resources.html')}</nav>
<div class="bk-tools"><button type="button" class="bk-lang" data-language lang="${tr('fa', 'en')}">${tr('فارسی', 'English')}</button><button type="button" class="bk-icon" data-theme-switch aria-label="${theme === 'night' ? tr('Day colours', 'رنگ روز') : tr('Night colours', 'رنگ شب')}">${ICON[theme]}</button></div>`;
  }
  head.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if ('contents' in b.dataset) openContents(b);
    if ('themeSwitch' in b.dataset) { const mine = own('theme'); if (mine) mine.click(); else { theme = theme === 'night' ? 'day' : 'night'; sync(); } $('[data-theme-switch]', head).focus({ preventScroll: true }); }
    if ('language' in b.dataset) { const mine = own('language'); if (mine) mine.click(); else { lang = lang === 'fa' ? 'en' : 'fa'; sync(); } $('[data-language]', head).focus({ preventScroll: true }); }
  });

  /* Contents */
  const box = document.createElement('dialog'); box.id = 'bk-contents'; box.setAttribute('aria-labelledby', 'bk-contents-title'); document.body.append(box); let from = null;
  function openContents(b) {
    from = b; box.lang = lang; box.dir = lang === 'fa' ? 'rtl' : 'ltr';
    const inside = [...document.querySelectorAll('main h2')].filter((h) => !h.closest('dialog') && h.getClientRects().length && here !== 'index.html').slice(0, 14); inside.forEach((h, i) => { if (!h.id) h.id = 'part-' + (i + 1); });
    const row = (href, text, note, on) => `<a href="${href}"${on ? ' aria-current="page"' : ''}><span>${text}</span><small>${note}</small></a>`, esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    const won = window.PROGRESS?.get() || { seals: [], points: 0 }, d = (n) => lang === 'fa' ? n.toLocaleString('fa-IR') : String(n);
    box.innerHTML = `<div class="bk-top"><h2 id="bk-contents-title">${tr('Contents', 'فهرست')}</h2><button type="button" class="bk-close">${tr('Close', 'بستن')}</button></div>${won.points ? `<p class="bk-won">${tr(`${won.seals.length} of ${window.PROGRESS.total} seals, ${won.points} points`, `${d(won.seals.length)} مهر از ${d(window.PROGRESS.total)} تا، ${d(won.points)} امتیاز`)}</p>` : ''}<div class="bk-groups">${Object.entries(GROUPS).map(([g, t]) => `<section><h3>${t[lang === 'fa' ? 1 : 0]}</h3>${PAGES.filter((p) => p[3] === g).map((p) => row(p[0], name(p), won.seals.includes(p[0].replace('.html', '')) ? window.SEAL : '', p === page)).join('')}</section>`).join('')}${inside.length > 1 ? `<section><h3>${tr('On this page', 'توی همین صفحه')}</h3>${inside.map((h) => row('#' + h.id, esc(h.innerText.trim()), '')).join('')}</section>` : ''}<section><h3>${tr('Take the book with you', 'کتاب رو با خودت ببر')}</h3>${row(`downloads/patoq-${lang}.pdf`, 'PDF', '')}${row(`downloads/patoq-${lang}.md`, 'Markdown', '')}</section></div>`;
    box.showModal(); $('.bk-close', box).focus();
  }
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.bk-close') || e.target.closest('a[href^="#"]')) box.close(); });
  box.addEventListener('close', () => { if (from?.isConnected) from.focus({ preventScroll: true }); });

  /* One small line in the footer opens the words */
  const words = document.createElement('dialog'), SIGNS = '𐎲𐎱𐎼𐎿 𐏐 𐎲𐎹𐎠𐏀𐎶𐎠 𐏐 𐎲𐎹𐎠𐎶𐎢𐏀'; words.id = 'bk-inscription'; words.setAttribute('aria-label', 'Ask. Test. Learn.');
  words.innerHTML = `<p class="bk-signs" lang="peo">${SIGNS}</p><p lang="fa" dir="rtl">بپرس، امتحان کن، یاد بگیر.</p><p lang="en" dir="ltr">Ask. Test. Learn.</p><small lang="en" dir="ltr">Words of today, written approximately in the signs of Old Persian. Not a historical quotation or a translation.</small><small lang="fa" dir="rtl">حرف امروزه که تقریبی با نشونه‌های فارسی باستان نوشتیم. نقل‌قول تاریخی یا ترجمه نیست.</small><form method="dialog"><button class="bk-close">Close / بستن</button></form>`;
  document.body.append(words); words.addEventListener('click', (e) => { if (e.target === words) words.close(); });
  const signs = document.createElement('button'); signs.type = 'button'; signs.className = 'bk-signs'; signs.lang = 'peo'; signs.innerHTML = `<span>${SIGNS}</span><small lang="fa">بپرس، امتحان کن، یاد بگیر</small><small lang="en">Ask. Test. Learn.</small>`; signs.setAttribute('aria-label', 'Ask. Test. Learn. / بپرس، امتحان کن، یاد بگیر'); signs.setAttribute('aria-haspopup', 'dialog'); signs.onclick = () => words.showModal();

  /* Before, next, and a hand for Persian readers */
  const next = document.createElement('nav'); next.className = 'bk-next';
  if (page && here !== 'index.html') {
    const main = atlas || book || $('main.content'); (book || atlas ? main : $('#quarto-content')).after(next);
    if (page[3] !== 'maps') put('patoq-last', here);
  }
  ($('.nav-footer .nav-footer-center') && !book && !atlas ? $('.nav-footer .nav-footer-center') : $('#living-book footer, #atlas .at-footer'))?.append(signs);
  function around() {
    if (!next.isConnected) return; const i = PAGES.indexOf(page), a = PAGES[i - 1], b = PAGES[(i + 1) % PAGES.length];
    next.lang = lang; next.dir = lang === 'fa' ? 'rtl' : 'ltr'; next.setAttribute('aria-label', tr('Next page', 'صفحه بعد'));
    const file = page[0].replace('.html', '-' + lang), full = 'patoq-' + lang, get = (f, type) => `<a href="downloads/${f}.${type}" download>${type === 'md' ? 'Markdown' : 'PDF'}</a>`; // made by scripts/downloads.ts
    const keep = ['suggest.html', 'contributors.html'].includes(here) ? '' : `<p class="bk-files">${tr('Keep this page', 'این صفحه رو نگه دار')}: ${get(file, 'pdf')} ${get(file, 'md')} <span>${tr('The whole book', 'کل کتاب')}: ${get(full, 'pdf')} ${get(full, 'md')}</span> <a href="https://github.com/arashabadi/patoq/blob/main/CHANGELOG.md">${tr('Version', 'نسخه')} ${$('meta[name="patoq-version"]')?.content || ''}</a></p>`;
    next.innerHTML = `<a href="${a[0]}"><small>${tr('Before', 'قبلی')}</small>${name(a)}</a><a href="${b[0]}"><small>${tr('Next', 'بعدی')}</small>${name(b)}</a>${here === 'suggest.html' ? '' : `<p><a href="suggest.html?from=${here}">${tr('Something wrong or missing? Tell us', 'چیزی اشتباهه یا کمه؟ بهمون بگو')}</a></p>`}${keep}`;
  }

  /* The lessons and the header always agree */
  function sync() {
    if (book && !plain && here !== 'index.html') { lang = book.lang === 'fa' ? 'fa' : 'en'; theme = book.dataset.theme === 'day' ? 'day' : 'night'; }
    html.dataset.theme = theme; put('patoq-theme', theme); put('patoq-language', lang); if (both) { html.lang = lang; html.dir = lang === 'fa' ? 'rtl' : 'ltr'; if (book?.classList.contains('lesson') && book.lang !== lang) { book.lang = lang; book.dir = html.dir; } }
    $('meta[name="theme-color"]')?.setAttribute('content', theme === 'day' ? '#e8e3d8' : '#0b0b0c');
    drawHead(); around(); dispatchEvent(new CustomEvent('patoq:change', { detail: { lang, theme } }));
  }
  if (book && !plain && here !== 'index.html') new MutationObserver(sync).observe(book, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
  window.patoq = { PAGES, get lang() { return lang; }, get last() { return PAGES.find((p) => p[0] === get('patoq-last', '') && p[3] !== 'maps'); } };
  sync();
})();
