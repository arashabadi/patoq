// Shared by every page: the header, the contents, day and night, the language, and the way to the next page.
(() => {
  'use strict';
  // file, English, Persian, part, folder. tools/assemble.py fills this list from the folders of book/
  const PAGES = [/* PAGES */
  ];
  const GROUPS = { /* PARTS */ }, GITHUB = 'https://github.com/arashabadi/patoq';
  const $ = (q, e = document) => e.querySelector(q), html = document.documentElement, book = $('#living-book'), atlas = $('#atlas'), plain = book?.classList.contains('lesson'); // a plain lesson takes its language and colours from here
  const here = location.pathname.split('/').pop() || 'index.html', page = PAGES.find((p) => p[0] === here), both = !!page || !!book;
  const get = (k, v) => { try { return localStorage.getItem(k) || v; } catch { return v; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage is off */ } };
  // The language: the address says it, /en/ or /fa/. tools/downloads.ts makes both folders. In a local preview there is no folder, so the last choice counts
  const FOLDER = /\/(en|fa)\/([\w-]+\.html)?$/, ROOT = window.PATOQ_ROOT || ''; let lang = (location.pathname.match(FOLDER)?.[1] || get('patoq-lang', 'en')) === 'fa' ? 'fa' : 'en', theme = get('patoq-theme', 'night') === 'day' ? 'day' : 'night';
  const tr = (en, fa) => lang === 'fa' ? fa : en, name = (p) => p[lang === 'fa' ? 2 : 1], own = (what) => $(`#sp-${what}, #ot-${what}`);

  // The address follows the language, on the same page and at the same place. Both folders are equally deep, so relative links stay right
  // Quarto writes some links out in full while the page loads, with the language of that moment. After the button they must follow
  const links = () => { if (!FOLDER.test(location.pathname)) return; const home = location.pathname.replace(FOLDER, '/'); for (const a of document.links) { const rest = a.origin === location.origin && a.pathname.startsWith(home) && a.pathname.slice(home.length).match(/^(en|fa)(\/.*)$/); if (rest && rest[1] !== lang) a.pathname = home + lang + rest[2]; } };
  const address = () => { put('patoq-lang', lang); const to = location.pathname.replace(FOLDER, (_, l, file) => `/${lang}/${!file || file === 'index.html' ? '' : file}`); if (to !== location.pathname) history.replaceState(history.state, '', to + location.search + location.hash); links(); };

  /* Header */
  const head = document.createElement('header'); head.className = 'bk-head'; document.body.prepend(head);
  const ICON = {
    taller: '<svg viewBox="0 0 11 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.500 3v18M2 6.500L5.500 3 9 6.500M2 17.500L5.500 21 9 17.500"/></svg>',
    night: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/></svg>',
    find: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.6"/><path d="M15.5 15.5L21 21"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.9a10.3 10.3 0 0 0-3.25 20.07c.51.1.7-.22.7-.49v-1.73c-2.87.62-3.47-1.38-3.47-1.38-.47-1.19-1.15-1.51-1.15-1.51-.93-.64.07-.62.07-.62 1.04.07 1.58 1.06 1.58 1.06.92 1.58 2.42 1.12 3.01.86.09-.67.36-1.12.65-1.38-2.29-.26-4.69-1.14-4.69-5.09 0-1.13.4-2.05 1.06-2.77-.11-.26-.46-1.31.1-2.73 0 0 .86-.28 2.83 1.06a9.8 9.8 0 0 1 5.15 0c1.97-1.34 2.83-1.06 2.83-1.06.56 1.42.21 2.47.1 2.73.66.72 1.06 1.64 1.06 2.77 0 3.96-2.41 4.83-4.71 5.08.37.32.7.95.7 1.91v2.83c0 .27.18.6.71.49A10.3 10.3 0 0 0 12 1.9Z"/></svg>',
    day: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>',
  };
  // The version stands beside the name. It is read from book-head.html
  const VERSION = $('meta[name="patoq-version"]')?.content || '';
  const edition = (l) => VERSION && `<small class="bk-version" dir="ltr" lang="${l}">${l === 'fa' ? VERSION.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]) : `v${VERSION}`}</small>`;
  document.querySelectorAll('#home .open-words h1 > span').forEach((e) => e.insertAdjacentHTML('beforeend', ` ${edition(e.lang)}`));
  const SIZES = [['small', 'Small', 'کوچیک'], ['medium', 'Medium', 'متوسط'], ['large', 'Large', 'بزرگ']];
  function drawHead() {
    const link = (href, text, on) => `<a href="${href}"${on ? ' aria-current="page"' : ''}>${text}</a>`, pages = [['learning-map.html', tr('Questions', 'سوال‌ها')], ['additional-resources.html', tr('Library', 'کتابخونه')], ['contributors.html', tr('Contributors', 'مشارکت‌کننده‌ها')]].map(([to, text]) => link(to, text, here === to)).join('');
    const sizeButtons = SIZES.map(([k, en, fa]) => `<button type="button" data-size-to="${k}" aria-pressed="${html.dataset.size === k}"><b>${tr('A', 'آ')}</b>${tr(en, fa)}</button>`).join('');
    head.lang = lang; head.dir = lang === 'fa' ? 'rtl' : 'ltr'; const dayNight = theme === 'night' ? tr('Light colours', 'رنگ روشن') : tr('Dark colours', 'رنگ تاریک');
    head.innerHTML = `<a class="bk-brand" href="index.html" aria-label="${tr('PATOQ, home', 'پاتوق، خونه')}"><b lang="fa">پاتوق</b><span>PATOQ</span>${edition(lang)}</a>
<nav class="bk-links" aria-label="${tr('Book', 'کتاب')}"><button type="button" data-contents aria-haspopup="dialog">${tr('Contents', 'فهرست')}</button>${pages}</nav>
<div class="bk-tools"><button type="button" class="bk-icon" data-find aria-haspopup="dialog" aria-label="${tr('Search the book', 'جستجو توی کتاب')}" title="/">${ICON.find}</button><button type="button" class="bk-lang" data-language lang="${tr('fa', 'en')}">${tr('فارسی', 'English')}</button><a class="bk-icon bk-github" href="${GITHUB}" target="_blank" rel="noopener" aria-label="${tr('PATOQ on GitHub', 'پاتوق توی گیت‌هاب')}" title="GitHub">${ICON.github}</a><button type="button" class="bk-icon" data-theme-switch title="${dayNight}" aria-label="${dayNight}">${ICON[theme]}<span class="bk-name">${theme === 'night' ? tr('Light', 'روشن') : tr('Dark', 'تاریک')}</span></button><button type="button" class="bk-aa" data-size-menu aria-expanded="false" title="${tr('Size of the text', 'اندازه متن')}" aria-label="${tr('Size of the text', 'اندازه متن')}"><span aria-hidden="true">${tr('A', 'آ')}</span>${ICON.taller}<span class="bk-name">${tr('Text size', 'اندازه متن')}</span></button><div class="bk-size" role="group" aria-label="${tr('Size of the text', 'اندازه متن')}" hidden>${sizeButtons}</div><button type="button" class="bk-icon bk-burger" data-menu aria-expanded="false" aria-controls="bk-menu" aria-label="${tr('Menu', 'منو')}">${ICON.menu}</button></div>
<nav class="bk-menu" id="bk-menu" aria-label="${tr('Menu', 'منو')}" hidden><button type="button" data-contents aria-haspopup="dialog">${tr('Contents', 'فهرست')}</button>${pages}<a href="${GITHUB}" target="_blank" rel="noopener">${ICON.github}${tr('PATOQ on GitHub', 'پاتوق توی گیت‌هاب')}</a><button type="button" data-theme-switch>${ICON[theme]}${dayNight}</button><div class="bk-menu-size" role="group" aria-label="${tr('Size of the text', 'اندازه متن')}">${sizeButtons}</div></nav>`;
  }
  // Another size moves every line, so the line you were reading is put back where it was
  function resize(to) {
    const e = document.elementsFromPoint(innerWidth / 2, innerHeight * .4).find((q) => q.matches?.('p, h1, h2, h3, li, pre, svg')) || null, y = e?.getBoundingClientRect().top; html.dataset.size = to; put('patoq-size', to);
    if (e) scrollBy(0, e.getBoundingClientRect().top - y); dispatchEvent(new Event('resize')); head.querySelectorAll('[data-size-to]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.sizeTo === to));
  }
  const sizes = (open) => { const m = $('.bk-size', head); if (m.hidden !== open) return; m.hidden = !open; $('[data-size-menu]', head).setAttribute('aria-expanded', open); };
  // On a phone one button holds every page and setting, so nothing gets lost when the line at the top is short
  const menu = (open) => { const m = $('.bk-menu', head); if (m.hidden !== open) return; m.hidden = !open; $('[data-menu]', head).setAttribute('aria-expanded', open); };
  addEventListener('click', (e) => { if (!e.target.closest('.bk-size, [data-size-menu]')) sizes(false); if (!e.target.closest('.bk-menu, [data-menu], [data-theme-switch]')) menu(false); }, true);
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; sizes(false); if (!$('.bk-menu', head).hidden) { menu(false); $('[data-menu]', head).focus(); } });
  head.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if ('sizeMenu' in b.dataset) sizes($('.bk-size', head).hidden); if (b.dataset.sizeTo) resize(b.dataset.sizeTo); if ('menu' in b.dataset) menu($('.bk-menu', head).hidden);
    if ('contents' in b.dataset) { menu(false); openContents(b.closest('.bk-menu') ? $('[data-menu]', head) : b); } if ('find' in b.dataset) openContents(b, true);
    if ('themeSwitch' in b.dataset) { const inside = !!b.closest('.bk-menu'), mine = own('theme'); if (mine) mine.click(); else { theme = theme === 'night' ? 'day' : 'night'; sync(); } menu(inside); $(`${inside ? '.bk-menu' : '.bk-tools'} [data-theme-switch]`, head).focus({ preventScroll: true }); }
    if ('language' in b.dataset) { const mine = own('language'); if (mine) mine.click(); else { lang = lang === 'fa' ? 'en' : 'fa'; sync(); } $('[data-language]', head).focus({ preventScroll: true }); }
  });

  /* Contents */
  const box = document.createElement('dialog'); box.id = 'bk-contents'; box.setAttribute('aria-labelledby', 'bk-contents-title'); document.body.append(box); let from = null;
  function openContents(b, search) {
    from = b; box.lang = lang; box.dir = lang === 'fa' ? 'rtl' : 'ltr';
    const won = window.PROGRESS?.get() || { seals: [], points: 0 }, d = (n) => lang === 'fa' ? n.toLocaleString('fa-IR') : String(n), L = lang === 'fa' ? 1 : 0, lessons = PAGES.filter((p) => GROUPS[p[3]]);
    // Every lesson has its number on the road, so the list is also the reading order
    const row = (p) => `<a href="${p[0]}"${p === page ? ' aria-current="page"' : ''}><i>${d(lessons.indexOf(p) + 1)}</i><span>${name(p)}</span>${won.seals.includes(p[0].replace('.html', '')) ? window.SEAL : ''}</a>`, quick = (href, text) => `<a href="${href}">${text}</a>`;
    box.innerHTML = `<div class="bk-top"><h2 id="bk-contents-title">${tr('Contents', 'فهرست')}</h2>${won.points ? `<p class="bk-won">${tr(`${won.seals.length} of ${window.PROGRESS.total} seals, ${won.points} points`, `${d(won.seals.length)} مهر از ${d(window.PROGRESS.total)} تا، ${d(won.points)} امتیاز`)}</p>` : ''}<button type="button" class="bk-close">${tr('Close', 'بستن')}</button></div>
<label class="bk-find">${ICON.find}<input type="search" autocomplete="off" spellcheck="false" placeholder="${tr('Search the whole book', 'توی کل کتاب بگرد')}" aria-label="${tr('Search the whole book', 'توی کل کتاب بگرد')}"><kbd>/</kbd></label><div class="bk-found" role="status" hidden></div>
<div class="bk-all"><div class="bk-groups">${Object.entries(GROUPS).map(([g, t]) => `<section><h3>${t[L]}</h3>${lessons.filter((p) => p[3] === g).map(row).join('')}</section>`).join('')}</div>
<div class="bk-quick"><p><b>${tr('Find', 'پیدا کن')}</b>${PAGES.filter((p) => p[3] === 'maps').map((p) => quick(p[0], name(p))).join('')}</p><p><b>${tr('Take the book with you', 'کتاب رو با خودت ببر')}</b>${quick(`${ROOT}downloads/patoq-${lang}.pdf`, 'PDF')}${quick(`${ROOT}downloads/patoq-${lang}.md`, 'Markdown')}</p></div></div>`;
    if (!box.open) box.showModal(); $(search ? '.bk-find input' : '.bk-close', box).focus(); load();
  }
  /* Search. The index is made by tools/downloads.ts and loads when this window opens for the first time */
  const index = {}, load = () => Promise.all(['en', 'fa'].map((l) => index[l] ??= fetch(`${ROOT}find-${l}.json`).then((r) => r.ok ? r.json() : []).catch(() => [])));
  const fold = (q) => q.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[۰-۹]/g, (n) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(n)).replace(/\s/g, ' ');
  // A half space or a space inside a Persian word does not matter: نرمال‌سازی and نرمالسازی are the same
  const finder = (w) => new RegExp([...w.replace(/\u200c/g, '')].map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\u200c?'), 'g'), count = (t, w) => (t.match(w) || []).length;
  async function search() {
    const asked = $('.bk-find input', box).value, words = fold(asked).split(' ').map((w) => w.replace(/\u200c/g, '')).filter(Boolean).map(finder), out = $('.bk-found', box), all = $('.bk-all', box); all.hidden = !!words.length; out.hidden = !words.length; if (!words.length) return;
    const [en, fa] = await load(), mine = lang === 'fa' ? fa : en, other = lang === 'fa' ? en : fa, hits = new Map(); if ($('.bk-find input', box).value !== asked) return; // something newer was typed
    for (const [list, bonus] of [[mine, 1], [other, 0]]) for (const q of list) {
      const t = fold(q.t), page = PAGES.find((p) => p[0] === q.p + '.html'), names = fold(page.slice(1, 3).join(' ')), x = fold(q.x); if (!words.every((w) => count(t, w) || count(x, w) || count(names, w))) continue;
      const key = q.p + '#' + q.id, score = bonus + words.reduce((n, w) => n + (count(t, w) ? 12 : 0) + (count(names, w) ? 5 : 0) + Math.min(4, count(x, w)), 0); if ((hits.get(key)?.score || 0) < score) hits.set(key, { q, score, page, own: bonus });
    }
    const best = [...hits.values()].sort((a, b) => b.score - a.score).slice(0, 12), esc = (v) => v.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); out.replaceChildren(); if (!best.length) { out.textContent = tr('Nothing found. Try a shorter word.', 'چیزی پیدا نشد. یه کلمه کوتاه‌تر امتحان کن.'); return; }
    for (const { q, page } of best) {
      const here_ = mine.find((z) => z.p === q.p && z.id === q.id) || q, body = fold(here_.x), first = words.map((w) => body.search(w)).filter((n) => n >= 0).sort((a, b) => a - b)[0] ?? 0, a = Math.max(0, here_.x.lastIndexOf(' ', Math.max(0, first - 40))), cut = here_.x.slice(a, a + 150); let html_ = '', low = fold(cut), at = 0;
      while (at < cut.length) { const next = words.map((w) => { w.lastIndex = at; const m = w.exec(low); return m ? [m.index, m[0].length] : [-1, 0]; }).filter((n) => n[0] >= 0).sort((m, n) => m[0] - n[0])[0]; if (!next) break; html_ += esc(cut.slice(at, next[0])) + `<mark>${esc(cut.slice(next[0], next[0] + next[1]))}</mark>`; at = next[0] + next[1]; }
      const link = document.createElement('a'); link.href = page[0] + (q.id ? '#' + q.id : ''); link.innerHTML = `<small>${name(page)}</small><b>${esc(here_.t)}</b><span>${a ? '… ' : ''}${html_}${esc(cut.slice(at))}${a + 150 < here_.x.length ? ' …' : ''}</span>`; link.onclick = () => box.close(); out.append(link);
    }
  }
  box.addEventListener('input', search);
  box.addEventListener('keydown', (e) => { // up and down walk through the results
    if (e.key === 'Escape') { e.preventDefault(); box.close(); return; } // once is enough, also with a word in the field
    const links = [...box.querySelectorAll('.bk-found a')], i = links.indexOf(document.activeElement); if (!links.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); (links[i + 1] || links[0]).focus(); } if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); (links[i - 1] || $('.bk-find input', box)).focus(); } if (e.key === 'Enter' && i < 0) links[0].click();
  });
  addEventListener('keydown', (e) => { if (e.target.closest?.('input, textarea, select, [contenteditable]') || document.documentElement.classList.contains('hunting') || document.querySelector('dialog[open]:not(#bk-contents)')) return; if (e.key === '/' || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openContents($('[data-find]', head), true); } });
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
    const file = page[0].replace('.html', '-' + lang), full = 'patoq-' + lang, get = (f, type) => `<a href="${ROOT}downloads/${f}.${type}" download>${type === 'md' ? 'Markdown' : 'PDF'}</a>`; // made by tools/downloads.ts
    const keep = ['suggest.html', 'contributors.html'].includes(here) ? '' : `<p class="bk-files">${tr('Keep this page', 'این صفحه رو نگه دار')}: ${get(file, 'pdf')} ${get(file, 'md')} <span>${tr('The whole book', 'کل کتاب')}: ${get(full, 'pdf')} ${get(full, 'md')}</span> <a href="${GITHUB}/edit/main/${page[4]}/text.qmd">${tr('Edit on GitHub', 'ویرایش توی گیت‌هاب')}</a> <a href="contributors.html#history">${tr('Version', 'نسخه')} ${$('meta[name="patoq-version"]')?.content || ''}</a></p>`;
    next.innerHTML = `<a href="${a[0]}"><small>${tr('Before', 'قبلی')}</small>${name(a)}</a><a href="${b[0]}"><small>${tr('Next', 'بعدی')}</small>${name(b)}</a>${['suggest.html', 'learning-map.html'].includes(here) ? '' : `<p><a href="learning-map.html?from=${here}#ask">${tr('Something wrong or missing? Tell us', 'چیزی اشتباهه یا کمه؟ بهمون بگو')}</a></p>`}${keep}`;
  }

  /* Above the title: which part of the book this is, and the other lessons of that part */
  const path = document.createElement('nav'), top = GROUPS[page?.[3]] && $('.opener, .plain.top, .plain', book || document); path.className = 'bk-path'; top?.prepend(path);
  function where() {
    if (!top) return; const keys = Object.keys(GROUPS), g = page[3], n = keys.indexOf(g) + 1;
    path.lang = lang; path.dir = lang === 'fa' ? 'rtl' : 'ltr'; path.setAttribute('aria-label', tr('This part of the book', 'این بخش کتاب'));
    path.innerHTML = `<b>${tr(`Part ${n}. ${GROUPS[g][0]}`, `بخش ${n.toLocaleString('fa-IR')}: ${GROUPS[g][1]}`)}</b>${PAGES.filter((p) => p[3] === g).map((p) => `<a href="${p[0]}"${p === page ? ' aria-current="page"' : ''}>${name(p)}</a>`).join('')}`;
  }

  /* A download carries the day it was taken, inside the file and in its name. The files are made by tools/downloads.ts */
  document.addEventListener('click', async (e) => {
    const a = e.target.closest?.('a[href*="downloads/"]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || !/\/downloads\/[\w-]+\.(pdf|md)$/.test(a.pathname) || a.origin !== location.origin) return;
    e.preventDefault(); const now = new Date(), day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-'), [, file, type] = a.pathname.match(/([\w-]+)\.(\w+)$/);
    try {
      const reply = await fetch(a.href); if (!reply.ok) throw 0; let data;
      if (type === 'md') data = (await reply.text()).replace(/^exported: .*$/m, `exported: ${day}`).replace(/(Exported |تاریخ خروجی: )\d{4}-\d\d-\d\d/, `$1${day}`);
      else { data = new Uint8Array(await reply.arrayBuffer()); const mark = [...'%PATOQ-DATE\n('].map((c) => c.charCodeAt(0)); let i = data.length - mark.length; while (i >= 0 && !mark.every((c, k) => data[i + k] === c)) i--; if (i >= 0) [...day].forEach((c, k) => { data[i + mark.length + k] = c.charCodeAt(0); }); }
      const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([data], { type: type === 'md' ? 'text/markdown' : 'application/pdf' })); link.download = `${file.startsWith('patoq') ? '' : 'patoq-'}${file}-v${VERSION}-${day}.${type}`; link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    } catch { location.href = a.href; } // no luck: the plain file, with the day it was made
  });

  /* The lessons and the header always agree */
  function sync() {
    if (book && !plain && here !== 'index.html') { lang = book.lang === 'fa' ? 'fa' : 'en'; theme = book.dataset.theme === 'day' ? 'day' : 'night'; }
    html.dataset.theme = theme; put('patoq-theme', theme); address(); if (both) { html.lang = lang; html.dir = lang === 'fa' ? 'rtl' : 'ltr'; if (book?.classList.contains('lesson') && book.lang !== lang) { book.lang = lang; book.dir = html.dir; } }
    $('meta[name="theme-color"]')?.setAttribute('content', theme === 'day' ? '#e8e3d8' : '#0b0b0c');
    drawHead(); where(); around(); dispatchEvent(new CustomEvent('patoq:change', { detail: { lang, theme } }));
  }
  if (book && !plain && here !== 'index.html') new MutationObserver(sync).observe(book, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
  window.patoq = { PAGES, get lang() { return lang; }, get last() { return PAGES.find((p) => p[0] === get('patoq-last', '') && p[3] !== 'maps'); } };
  sync();
})();
