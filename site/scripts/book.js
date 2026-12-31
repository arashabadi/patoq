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
  const FOLDER = /\/(en|fa)\/([\w-]+\.html)?$/, ROOT = window.PATOQ_ROOT || ''; let lang = (location.pathname.match(FOLDER)?.[1] || get('patoq-lang', 'en')) === 'fa' ? 'fa' : 'en', theme = get('patoq-colours') === 'day' ? 'day' : 'night';
  const tr = (en, fa) => lang === 'fa' ? fa : en, name = (p) => p[lang === 'fa' ? 2 : 1], own = (what) => $(`#sp-${what}, #ot-${what}`);

  // Everything a reader can choose, except the language. The first value is the book's own, and only another one is kept in the browser.
  // The window is settings.js. Whoever needs a choice asks patoq.choice('sound') and listens to 'patoq:choice'
  const CHOICES = { colours: ['night', 'day'], size: ['medium', 'small', 'large'], letters: ['book', 'device'], sleep: ['awake', 'asleep'], sound: ['off', 'on'], season: ['auto', 'christmas', 'winter', 'spring', 'nowruz', 'summer', 'autumn', 'none'] };
  const choice = (what) => { const v = get('patoq-' + what); return CHOICES[what].includes(v) ? v : CHOICES[what][0]; };
  function choose(what, to) {
    if (!CHOICES[what]?.includes(to) || choice(what) === to) return; const own_ = what === 'colours' && own('theme'); if (what === 'size') return resize(to);
    keep(what, to); if (what === 'letters') html.dataset.letters = to; if (what === 'colours') { if (own_) own_.click(); else { theme = to; sync(); } } dispatchEvent(new CustomEvent('patoq:choice', { detail: { what, to } }));
  }
  const keep = (what, to) => { try { if (to === CHOICES[what][0]) localStorage.removeItem('patoq-' + what); else localStorage.setItem('patoq-' + what, to); } catch { /* storage is off */ } };
  // A part of the site that most pages never need comes when somebody asks for it: the settings, the sounds
  const loaded = {}, load_ = (file) => loaded[file] ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = `${ROOT}assets/${file}.js`; s.onload = ok; s.onerror = () => { delete loaded[file]; no(); }; document.head.append(s); });
  // Silent for everybody until a reader turns the sounds on. Until then not one byte of them is loaded
  const sound = (...what) => { if (choice('sound') === 'on') load_('sound').then(() => window.PLAY(...what)).catch(() => { /* no net: no sound */ }); };
  // Something is pulled: the note goes with it, one for each small step and not for every pixel
  const pulled = new WeakMap(), slide = (at, v) => { const q = Math.round(v * 14); if (pulled.get(at) !== q) { pulled.set(at, q); sound('slide', q / 14); } };
  const settings = (at) => load_('settings').then(() => window.openSettings(at)).catch(() => { /* no net */ });
  const download = () => load_('offline').then(() => load_('download')).then(() => window.openDownload()).catch(() => { /* no net */ });
  // A kept book looks whether there is a newer version when there is internet, at most once in an hour. It brings nothing by itself: the download sign lights up, Mirza says it once, and the reader decides in the window
  let news = null; try { const q = JSON.parse(sessionStorage.getItem('patoq-news')); if (q && Date.now() - q.at < 36e5) news = q; } catch { /* storage is off */ }
  const getName = () => news?.version ? tr('A newer version of the book is here', 'نسخه تازه کتاب اومده') : tr('Download the book', 'دانلود کتاب');
  function fresh(q) { // q: { version, mb } or null
    news = { ...q, at: Date.now() }; try { sessionStorage.setItem('patoq-news', JSON.stringify(news)); } catch { /* storage is off */ } html.toggleAttribute('data-news', !!news.version);
    if (news.version) dispatchEvent(new Event('patoq:news'));
  }
  const ask = () => { if ((get('patoq-offline') || navigator.serviceWorker?.controller) && navigator.onLine && !news) load_('offline').then(() => window.OFFLINE.can && window.OFFLINE.news().then(fresh)).catch(() => { /* the next time */ }); };
  addEventListener('load', () => setTimeout(() => news?.version ? fresh(news) : ask(), 2500)); addEventListener('online', ask); html.toggleAttribute('data-news', !!news?.version);

  // The address follows the language, on the same page and at the same place. Both folders are equally deep, so relative links stay right
  // Quarto writes some links out in full while the page loads, with the language of that moment. After the button they must follow
  const links = () => { if (!FOLDER.test(location.pathname)) return; const home = location.pathname.replace(FOLDER, '/'); for (const a of document.links) { const rest = a.origin === location.origin && a.pathname.startsWith(home) && a.pathname.slice(home.length).match(/^(en|fa)(\/.*)$/); if (rest && rest[1] !== lang) a.pathname = home + lang + rest[2]; } };
  // Opened from a folder (the offline book): there a page cannot change its own address, so the button opens the other one
  const LOCAL = location.protocol === 'file:', address = () => { put('patoq-lang', lang); const to = location.pathname.replace(FOLDER, (_, l, file) => `/${lang}/${LOCAL ? file || 'index.html' : !file || file === 'index.html' ? '' : file}`); if (LOCAL) { if (to !== location.pathname) location.href = to + location.hash; return; } if (to !== location.pathname) history.replaceState(history.state, '', to + location.search + location.hash); links(); };

  /* Header */
  const head = document.createElement('header'); head.className = 'bk-head'; document.body.prepend(head);
  const ICON = {
    night: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/></svg>',
    find: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.6"/><path d="M15.5 15.5L21 21"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11L12 4.500 20 11M6.500 9.500V19.500H17.500V9.500M10.300 19.500V14H13.700V19.500"/></svg>',
    road: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 20C6 15 18 16 18 11S8 8.500 8 4"/><circle cx="6" cy="20" r="1.500"/><circle cx="8" cy="4" r="1.500"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg>',
    asks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.500 9C8.500 4 15.800 4.200 15.500 8.700 15.300 11.500 12 11.500 12 14.500M12 18.800V19"/></svg>',
    shelf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5V19M9 5V19M13 5.500L17.500 18.500M4 19.500H20"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.500 6H19.500V16.500H11L7 20V16.500H4.500ZM9 11.200H15"/></svg>',
    about: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.300"/><path d="M12 11V16M12 8V8.100"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v11.5M7 10.500l5 5 5-5M4 20h16"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="2.9"/><circle cx="9" cy="17" r="2.9"/></svg>',
    loud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500H7.500L12 5.500V18.500L7.500 14.500H4ZM15.500 9Q17.500 12 15.500 15M18.200 6.500Q21.800 12 18.200 17.500"/></svg>',
    silent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500H7.500L12 5.500V18.500L7.500 14.500H4ZM16 9.500L21 14.500M21 9.500L16 14.500"/></svg>',
    day: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>',
  };
  // The version stands beside the name. It is read from book-head.html
  const VERSION = $('meta[name="patoq-version"]')?.content || '';
  const edition = (l) => VERSION && `<small class="bk-version" dir="ltr" lang="${l}">${l === 'fa' ? VERSION.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]) : `v${VERSION}`}</small>`;
  // The sign shows how it is now: with sounds or silent
  const loud = () => choice('sound') === 'on', earName = () => loud() ? tr('Turn the sounds off', 'صدا رو قطع کن') : tr('Turn the sounds on', 'صدا رو روشن کن'), ear = () => ICON[loud() ? 'loud' : 'silent']; addEventListener('patoq:choice', ({ detail: { what } }) => { if (what === 'sound') drawHead(); });
  function drawHead() {
    head.lang = lang; head.dir = lang === 'fa' ? 'rtl' : 'ltr'; const find = tr('Search the book', 'جستجو توی کتاب'), at = here === 'index.html';
    // The contents with its name, and beside it the doors and switches as signs only: Mirza says what each is for (`tip-…`). Everything here is also in the window of the contents,
    // so on a phone only search, home, the other language and the contents stay. The word of the language you read in is orange
    const sign = (tip, icon, text, what) => `<${what[0] === '<' ? what.slice(1) : `button type="button" ${what}`} class="bk-sign" data-tip="${tip}" title="${text}" aria-label="${text}">${icon}</${what[0] === '<' ? 'a' : 'button'}>`, to = (href) => `<a href="${href}"${here === href ? ' aria-current="page"' : ''}`;
    head.innerHTML = `<a class="bk-brand" data-tip="brand" href="index.html" aria-label="${tr('PATOQ, home', 'پاتوق، خونه')}"><b lang="fa">پاتوق</b><span>PATOQ</span>${edition(lang)}</a>
<nav class="bk-tools" aria-label="${tr('Book', 'کتاب')}"><button type="button" data-find data-tip="search" aria-haspopup="dialog" aria-label="${find}" title="/">${ICON.find}<span>${tr('Search', 'جستجو')}</span></button><button type="button" data-contents data-tip="contents" aria-haspopup="dialog" aria-label="${tr('Contents and settings', 'فهرست و تنظیمات')}">${ICON.menu}<span>${tr('Contents', 'فهرست')}</span></button>
<div class="bk-signs-row">${sign('home', ICON.home, tr('Home', 'خونه'), to('index.html') + ' data-home')}${sign('road', ICON.road, tr('The road', 'نقشه راه'), to('index.html#road'))}${sign('questions', ICON.asks, tr('Questions', 'سوال‌ها'), to('learning-map.html'))}${sign('library', ICON.shelf, tr('Library', 'کتابخونه'), to('additional-resources.html'))}${sign('download', ICON.download, getName(), 'data-download')}${sign('about', ICON.about, tr('About', 'درباره'), to('about.html'))}<i></i>${sign('colours', ICON[theme], theme === 'night' ? tr('Light colours', 'رنگ روشن') : tr('Dark colours', 'رنگ تاریک'), 'data-theme-switch')}${sign('sound', ear(), loud() ? tr('Turn the sounds off', 'صدا رو قطع کن') : tr('Turn the sounds on', 'صدا رو روشن کن'), 'data-sound')}${sign('settings', ICON.settings, tr('Settings', 'تنظیمات'), 'data-settings')}</div>
<button type="button" class="bk-lang" data-language data-tip="language" lang="${tr('fa', 'en')}">${tr('فارسی', 'English')}</button></nav>`;
  }
  // Another size moves every line, so the line you were reading is put back where it was
  function resize(to) {
    const e = document.elementsFromPoint(innerWidth / 2, innerHeight * .4).find((q) => q.matches?.('p, h1, h2, h3, li, pre, svg')) || null, y = e?.getBoundingClientRect().top; html.dataset.size = to; keep('size', to);
    if (e) scrollBy(0, e.getBoundingClientRect().top - y); dispatchEvent(new Event('resize')); dispatchEvent(new CustomEvent('patoq:choice', { detail: { what: 'size', to } }));
  }
  head.addEventListener('click', (e) => {
    const b = e.target.closest('button, [data-home]'); if (!b) return; if ('home' in b.dataset) { if (here === 'index.html') { e.preventDefault(); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } return; }
    if ('contents' in b.dataset) openContents(b); if ('find' in b.dataset) openContents(b, true); if ('settings' in b.dataset) settings(); if ('download' in b.dataset) download();
    if ('themeSwitch' in b.dataset) { choose('colours', theme === 'night' ? 'day' : 'night'); /* dark for everybody. Only a press changes it */ $('[data-theme-switch]', head).focus({ preventScroll: true }); } if ('sound' in b.dataset) { choose('sound', loud() ? 'off' : 'on'); $('[data-sound]', head).focus({ preventScroll: true }); }
    if ('language' in b.dataset) { speak(lang === 'fa' ? 'en' : 'fa'); $('[data-language]', head).focus({ preventScroll: true }); }
  });

  function speak(to) { if (to === lang) return; const mine = own('language'); if (mine) mine.click(); else { lang = to; sync(); } }
  // A page turns: a link of the book is pressed
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a && a.origin === location.origin && a.pathname !== location.pathname && /\.html$|\/$/.test(a.pathname)) sound('page'); });

  // A number that is pulled, anywhere in the book. An ordinary press makes no sound: see “Sounds” in AGENTS.md
  document.addEventListener('input', (e) => { const i = e.target; if (i.type === 'range') slide(i, (i.value - i.min) / (i.max - i.min)); });

  // The small copy sign on a block of commands. What a program printed needs none (book.css)
  document.addEventListener('click', async (e) => { const b = e.target.closest?.('.code-copy-button'); if (!b) return; const code = b.parentElement.querySelector('code') || b.previousElementSibling?.querySelector('code') || b.closest('.sourceCode')?.querySelector('code'); if (!code) return; try { await navigator.clipboard.writeText(code.textContent.trimEnd() + '\n'); b.classList.add('code-copy-button-checked'); setTimeout(() => b.classList.remove('code-copy-button-checked'), 1500); dispatchEvent(new Event('mirza:copied')); } catch { /* the browser said no */ } });

  /* Contents */
  const box = document.createElement('dialog'); box.id = 'bk-contents'; box.setAttribute('aria-labelledby', 'bk-contents-title'); document.body.append(box); let from = null;
  function openContents(b, search) {
    from = b; box.lang = lang; box.dir = lang === 'fa' ? 'rtl' : 'ltr';
    const won = window.PROGRESS?.get() || { seals: [], points: 0 }, d = (n) => lang === 'fa' ? n.toLocaleString('fa-IR') : String(n), L = lang === 'fa' ? 1 : 0, lessons = PAGES.filter((p) => GROUPS[p[3]]);
    // Every lesson has its number on the road, so the list is also the reading order. The doors and the switches stand first: nobody has to scroll for them.
    // On a wide screen every part is open. On a small one they are closed, and all of them fit
    const wide = matchMedia('(min-width: 811px)').matches, row = (p) => `<a href="${p[0]}"${p === page ? ' aria-current="page"' : ''}><i>${d(lessons.indexOf(p) + 1)}</i><span>${name(p)}</span>${won.seals.includes(p[0].replace('.html', '')) ? window.SEAL : ''}</a>`;
    const door = (href, icon, text, small) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${ICON[icon]}<span>${text}<small>${small}</small></span></a>`, mine = GROUPS[page?.[3]] ? page[3] : '';
    const part = ([g, q], i) => { const all = lessons.filter((p) => p[3] === g), done = all.filter((p) => won.seals.includes(p[0].replace('.html', ''))).length; return `<details${wide ? ' open' : ''}${g === mine ? ' class="mine"' : ''} style="--wide:${Math.ceil(all.length / 4)}"><summary><i>${d(i + 1)}</i><h3>${q[L]}</h3><small>${g === mine && !wide ? name(page) : done ? `${d(done)}/${d(all.length)}` : d(all.length)}</small></summary><div>${all.map(row).join('')}</div></details>`; };
    box.innerHTML = `<div class="bk-top"><h2 id="bk-contents-title">${tr('Contents', 'فهرست')}</h2><div class="bk-switches"><button type="button" data-theme-switch>${ICON[theme]}<span>${theme === 'night' ? tr('Light', 'روشن') : tr('Dark', 'تاریک')}</span></button><button type="button" data-sound aria-pressed="${loud()}">${ear()}<span>${loud() ? tr('Quiet', 'بی‌صدا') : tr('Sounds', 'صدا')}</span></button><button type="button" data-settings aria-haspopup="dialog">${ICON.settings}<span>${tr('Settings', 'تنظیمات')}</span></button></div><button type="button" class="bk-close" aria-label="${tr('Close', 'بستن')}" title="${tr('Close', 'بستن')}">${ICON.close}</button></div>
<label class="bk-find">${ICON.find}<input type="search" autocomplete="off" spellcheck="false" placeholder="${tr('Search the whole book', 'توی کل کتاب بگرد')}" aria-label="${tr('Search the whole book', 'توی کل کتاب بگرد')}"><kbd>/</kbd></label><div class="bk-found" role="status" hidden></div>
<div class="bk-all"><nav class="bk-doors" aria-label="${tr('Pages', 'صفحه‌ها')}">${door('index.html#road', 'road', tr('The road', 'نقشه راه'), tr('seven steps', 'هفت قدم'))}${door('learning-map.html', 'asks', tr('Questions', 'سوال‌ها'), tr('start from yours', 'از سوال خودت'))}${door('additional-resources.html', 'shelf', tr('Library', 'کتابخونه'), tr('books, papers', 'کتاب و مقاله'))}<button type="button" data-download>${ICON.download}<span>${news?.version ? tr('Update', 'نسخه تازه') : tr('Download', 'دانلود')}<small>${tr('read it offline', 'بدون اینترنت')}</small></span></button>${door('write-to-us.html', 'help', tr('Help', 'کمک'), tr('write to us', 'برامون بنویس'))}${door('about.html', 'about', tr('About', 'درباره'), tr('who we are', 'ما کی هستیم'))}</nav>
<div class="bk-groups">${Object.entries(GROUPS).map(part).join('')}</div>${won.points ? `<p class="bk-won">${tr(`${won.seals.length} of ${window.PROGRESS.total} seals, ${won.points} points`, `${d(won.seals.length)} مهر از ${d(window.PROGRESS.total)} تا، ${d(won.points)} امتیاز`)}</p>` : ''}</div>`;
    if (!box.open) box.showModal(); $(search ? '.bk-find input' : '.bk-close', box).focus(); load();
  }
  /* Search. The index is made by tools/downloads.ts and loads when this window opens for the first time */
  const index = {}, load = () => Promise.all(['en', 'fa'].map((l) => index[l] ??= load_(`find-${l}`).then(() => window.FIND[l]).catch(() => [])));
  const fold = (q) => q.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[۰-۹]/g, (n) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(n)).replace(/\s/g, ' ');
  // A half space or a space inside a Persian word does not matter: نرمال‌سازی and نرمالسازی are the same
  const finder = (w) => new RegExp([...w.replace(/\u200c/g, '')].map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\u200c?'), 'g'), count = (t, w) => (t.match(w) || []).length;
  async function search() {
    const asked = $('.bk-find input', box).value, words = fold(asked).split(' ').map((w) => w.replace(/\u200c/g, '')).filter(Boolean).map(finder), out = $('.bk-found', box), all = $('.bk-all', box); all.hidden = !!words.length; out.hidden = !words.length; if (!words.length) return;
    const [en, fa] = await load(), mine = lang === 'fa' ? fa : en, other = lang === 'fa' ? en : fa, hits = new Map(); if ($('.bk-find input', box).value !== asked) return; // something newer was typed
    for (const [list, bonus] of [[mine, 1], [other, 0]]) for (const q of list) {
      const t = fold(q.t), page = PAGES.find((p) => p[0] === q.p + '.html'), names = fold(page.slice(1, 3).join(' ')), x = fold(q.x);
      const question = q.questions?.some((variant) => {
        const phrase = fold(variant);
        return words.every((word) => count(phrase, word));
      });
      if (!question && !words.every((w) => count(t, w) || count(x, w) || count(names, w))) continue;
      const key = q.p + '#' + q.id, score = bonus + (question ? 10 : 0) + words.reduce((n, w) => n + (count(t, w) ? 12 : 0) + (count(names, w) ? 5 : 0) + Math.min(4, count(x, w)), 0); if ((hits.get(key)?.score || 0) < score) hits.set(key, { q, score, page, own: bonus });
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
  box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.matches('.bk-close')) return; const again = (q) => { openContents(from); $(q, box)?.focus(); };
    if ('themeSwitch' in b.dataset) { choose('colours', theme === 'night' ? 'day' : 'night'); again('[data-theme-switch]'); } if ('sound' in b.dataset) { choose('sound', loud() ? 'off' : 'on'); again('[data-sound]'); } // dark for everybody. Only a press changes it
    if ('settings' in b.dataset) { box.close(); settings(); } if ('download' in b.dataset) { box.close(); download(); }
  });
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
    if (page[3] !== 'maps' && !/"off":true/.test(get('patoq-mirza', ''))) put('patoq-last', here); // unless the reader asked Mirza to forget
  }
  ($('.nav-footer .nav-footer-center') && !book && !atlas ? $('.nav-footer .nav-footer-center') : $('#living-book footer, #atlas .at-footer'))?.append(signs);
  function around() {
    if (!next.isConnected) return; const i = PAGES.indexOf(page), a = PAGES[i - 1], b = PAGES[(i + 1) % PAGES.length];
    next.lang = lang; next.dir = lang === 'fa' ? 'rtl' : 'ltr'; next.setAttribute('aria-label', tr('Next page', 'صفحه بعد'));
    // One line, and nothing twice: this page as a file, its source, and the version. The whole book is behind the download sign at the top
    const file = page[0].replace('.html', '-' + lang), get = (type, text) => `<a href="${LOCAL ? 'https://arashabadi.github.io/patoq/' : ROOT}downloads/${file}.${type}" download>${text}</a>`, shelf = here === 'additional-resources.html'; // made by tools/downloads.ts
    const keep = ['write-to-us.html', 'first-issue.html', 'about.html'].includes(here) ? '' : `<p class="bk-files">${tr('This page', 'همین صفحه')}: ${get('pdf', 'PDF')} ${get('md', 'Markdown')} <a href="${GITHUB}/edit/main/${page[4]}/text.qmd" target="_blank" rel="noopener">${tr('Edit', 'ویرایش')}</a> <a href="about.html#history">${tr('Version', 'نسخه')} ${lang === 'fa' ? VERSION.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]) : VERSION}</a></p>`;
    const tell = ['write-to-us.html', 'first-issue.html', 'learning-map.html'].includes(here) ? '' : `<p><a href="write-to-us.html?kind=${shelf ? 'idea' : 'fix'}&from=${here}">${shelf ? tr('Do you know something better? Write to us', 'چیز بهتری می‌شناسی؟ برامون بنویس') : tr('Something wrong or missing? Write to us', 'چیزی اشتباهه یا کمه؟ برامون بنویس')}</a></p>`;
    next.innerHTML = `<a href="${a[0]}"><small>${tr('Before', 'قبلی')}</small>${name(a)}</a><a href="${b[0]}"><small>${tr('Next', 'بعدی')}</small>${name(b)}</a>${tell}${keep}`;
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
    html.dataset.theme = theme; address(); if (both) { html.lang = lang; html.dir = lang === 'fa' ? 'rtl' : 'ltr'; if (book?.classList.contains('lesson') && book.lang !== lang) { book.lang = lang; book.dir = html.dir; } }
    $('meta[name="theme-color"]')?.setAttribute('content', theme === 'day' ? '#e8e3d8' : '#0b0b0c');
    drawHead(); where(); around(); dispatchEvent(new CustomEvent('patoq:change', { detail: { lang, theme } }));
  }
  if (book && !plain && here !== 'index.html') new MutationObserver(sync).observe(book, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
  window.patoq = { PAGES, CHOICES, ICON, VERSION, choice, choose, speak, sound, slide, settings, fresh, get news() { return news?.version ? news : null; }, load: load_, get lang() { return lang; }, get last() { return PAGES.find((p) => p[0] === get('patoq-last', '') && p[3] !== 'maps'); } };
  sync();
})();
