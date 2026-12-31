// Shared by every page: the header, the contents, day and night, the language, and the way to the next page.
(() => {
  'use strict';
  // file, English, Persian, part, folder. tools/assemble.py fills this list from the folders of book/
  const PAGES = [
    ['index.html', 'Home', 'خونه', '', 'book/0-home/1-index'],
    ['prerequisites.html', 'Where to begin', 'از کجا شروع کنیم', 'base', 'book/1-start-here/1-prerequisites'],
    ['biology_fundamentals.html', 'Biology', 'زیست‌شناسی', 'base', 'book/1-start-here/2-biology_fundamentals'],
    ['mathematics_fundamentals.html', 'Luck and numbers', 'شانس و عددها', 'base', 'book/1-start-here/3-mathematics_fundamentals'],
    ['computer_science_fundamentals.html', 'Thinking in steps', 'فکر کردن قدم‌به‌قدم', 'base', 'book/1-start-here/4-computer_science_fundamentals'],
    ['terminal.html', 'The terminal', 'خط فرمان', 'work', 'book/2-workbench/1-terminal'],
    ['git-github.html', 'Git and GitHub', 'گیت و گیت‌هاب', 'work', 'book/2-workbench/2-git-github'],
    ['conda-docker.html', 'Conda and Docker', 'کاندا و داکر', 'work', 'book/2-workbench/3-conda-docker'],
    ['python.html', 'Read Python', 'پایتون رو بخون', 'work', 'book/2-workbench/4-python'],
    ['python-omics.html', 'Python for omics', 'پایتون برای اومیکس', 'work', 'book/2-workbench/5-python-omics'],
    ['r.html', 'Read R', 'R رو بخون', 'work', 'book/2-workbench/6-r'],
    ['bash-groovy.html', 'Read Bash and Groovy', 'بش و گرووی رو بخون', 'work', 'book/2-workbench/7-bash-groovy'],
    ['data-structures.html', 'Boxes for single-cell data', 'جعبه‌های داده تک‌سلولی', 'work', 'book/2-workbench/8-data-structures'],
    ['colab.html', 'Google Colab', 'گوگل کولب', 'work', 'book/2-workbench/9-colab'],
    ['local-llm.html', 'A model of your own', 'مدلی مال خودت', 'work', 'book/2-workbench/10-local-llm'],
    ['nextflow-intro.html', 'What it is', 'نکست فلو چیه؟', 'flow', 'book/3-nextflow/1-nextflow-intro'],
    ['nextflow-run.html', 'Run it', 'اجراش کن', 'flow', 'book/3-nextflow/2-nextflow-run'],
    ['nextflow-build.html', 'Build it', 'خودت بساز', 'flow', 'book/3-nextflow/3-nextflow-build'],
    ['nextflow-real.html', 'Real data', 'با داده واقعی', 'flow', 'book/3-nextflow/4-nextflow-real'],
    ['omics-data.html', 'Counting molecules', 'شمردن مولکول‌ها', 'field', 'book/4-fields/1-omics-data'],
    ['single-cell.html', 'Single cells', 'سلول به سلول', 'field', 'book/4-fields/2-single-cell'],
    ['spatial-intro.html', 'Spatial biology', 'زیست‌شناسی فضایی', 'field', 'book/4-fields/3-spatial-intro'],
    ['spatial-python.html', 'Inside a tissue', 'توی بافت', 'field', 'book/4-fields/4-spatial-python'],
    ['spatial-omics.html', 'Every layer in its place', 'هر لایه سر جاش', 'field', 'book/4-fields/5-spatial-omics'],
    ['modeling-simulation.html', 'Models', 'مدل‌ها', 'field', 'book/4-fields/6-modeling-simulation'],
    ['specialized-topics.html', 'Designing life', 'طراحی زیستی', 'field', 'book/4-fields/7-specialized-topics'],
    ['optimal-transport.html', 'Optimal transport', 'انتقال بهینه', 'deep', 'book/5-deeper/1-optimal-transport'],
    ['integrated-platforms.html', 'Work others can repeat', 'کاری که بشه تکرارش کرد', 'deep', 'book/5-deeper/2-integrated-platforms'],
    ['research-directions.html', 'Research with AI', 'پژوهش با هوش مصنوعی', 'deep', 'book/5-deeper/3-research-directions'],
    ['learning-map.html', 'Questions', 'سوال‌ها', 'maps', 'book/6-find/1-learning-map'],
    ['atlas.html', 'Words', 'واژه‌ها', 'maps', 'book/6-find/2-atlas'],
    ['additional-resources.html', 'Library', 'کتابخونه', 'maps', 'book/6-find/3-additional-resources'],
    ['write-to-us.html', 'Write to us', 'برامون بنویس', 'maps', 'book/6-find/4-write-to-us'],
    ['first-issue.html', 'Your first note on GitHub', 'اولین یادداشتت توی گیت‌هاب', 'maps', 'book/6-find/5-first-issue'],
    ['about.html', 'About', 'درباره', 'maps', 'book/6-find/6-about'],
  ];
  const GROUPS = { base: ['Start here', 'شروع'], work: ['Your workbench', 'میز کار'], flow: ['Nextflow', 'نکست فلو'], field: ['Fields', 'حوزه‌ها'], deep: ['Go deeper', 'عمیق‌تر'] }, GITHUB = 'https://github.com/arashabadi/patoq';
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
  const head = document.querySelector('.bk-head') || document.createElement('header'); if (!head.isConnected) document.body.prepend(head); // it stands in the page from the beginning (book-top.html)
  const ICON = {
    night: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3.200v1.600M12 19.200v1.600M3.200 12h1.600M19.200 12h1.600M5.800 5.800l1.100 1.100M17.100 17.100l1.100 1.100M18.200 5.800l-1.100 1.100M6.900 17.100l-1.100 1.100"/></svg>',
    find: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.800" cy="10.800" r="6.300"/><path d="M15.500 15.500L20 20"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.500 8h15M4.500 16h15"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.200L12 4.300l8 6.900M6.200 9.500V19.500h11.600V9.500"/></svg>',
    road: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="18.500" r="2"/><circle cx="18" cy="5.500" r="2"/><path d="M8 18.500h7.500a3.250 3.250 0 0 0 0-6.500h-7a3.250 3.250 0 0 1 0-6.500H16"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.9a10.3 10.3 0 0 0-3.25 20.07c.51.1.7-.22.7-.49v-1.73c-2.87.62-3.47-1.38-3.47-1.38-.47-1.19-1.15-1.51-1.15-1.51-.93-.64.07-.62.07-.62 1.04.07 1.58 1.06 1.58 1.06.92 1.58 2.42 1.12 3.01.86.09-.67.36-1.12.65-1.38-2.29-.26-4.69-1.14-4.69-5.09 0-1.13.4-2.05 1.06-2.77-.11-.26-.46-1.31.1-2.73 0 0 .86-.28 2.83 1.06a9.8 9.8 0 0 1 5.15 0c1.97-1.34 2.83-1.06 2.83-1.06.56 1.42.21 2.47.1 2.73.66.72 1.06 1.64 1.06 2.77 0 3.96-2.41 4.83-4.71 5.08.37.32.7.95.7 1.91v2.83c0 .27.18.6.71.49A10.3 10.3 0 0 0 12 1.9Z"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.500 19.500l1-4.200L16 4.800a1.900 1.900 0 0 1 2.700 0l.5.5a1.900 1.900 0 0 1 0 2.700L8.700 18.500ZM14 6.800l3.200 3.200"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.500" y="8.500" width="11" height="11" rx="2"/><path d="M15.500 8.500V6.500a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19.500H5.500a1 1 0 0 1-1-1V12a7.500 7.500 0 1 1 7.500 7.500ZM12 9v6M9 12h6"/></svg>',
    mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.500h10v15l-5-3.700-5 3.700Z"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.500 20V4.500M6.500 5.200h11l-2.600 3.600 2.600 3.600h-11"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg>',
    asks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.500"/><path d="M9.600 9.700a2.400 2.400 0 1 1 3.500 2.100c-.8.400-1.100.900-1.100 1.700M12 16.400v.1"/></svg>',
    shelf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5v14.500M9 5v14.500M13.300 5.600l4.200 13.600M3.800 19.500h16.400"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7.500a1.800 1.800 0 0 1 1.800-1.800h12.400A1.800 1.800 0 0 1 20 7.500v9a1.800 1.800 0 0 1-1.800 1.800H5.800A1.800 1.800 0 0 1 4 16.500ZM4.600 7l7.400 5.800L19.400 7"/></svg>',
    about: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.500"/><path d="M12 11.300v4.900M12 7.900V8"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.500 10.700L12 15.200l4.500-4.500M5 19.500h14"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h8.500M17.500 8H20M4 16h2.500M11.500 16H20"/><circle cx="15" cy="8" r="2.500"/><circle cx="9" cy="16" r="2.500"/></svg>',
    loud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.700h3L11.500 6v12L7 14.300H4ZM15 9.500a3.600 3.600 0 0 1 0 5M17.700 7a7.200 7.200 0 0 1 0 10"/></svg>',
    silent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.700h3L11.500 6v12L7 14.300H4ZM15.500 9.800l4.500 4.500M20 9.800l-4.500 4.500"/></svg>',
    day: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.500 14.300A8 8 0 0 1 9.700 4.500 8 8 0 1 0 19.500 14.300Z"/></svg>',
  };
  // The version stands beside the name. It is read from book-head.html
  const VERSION = $('meta[name="patoq-version"]')?.content || '';
  const edition = (l) => VERSION && `<small class="bk-version" dir="ltr" lang="${l}">${l === 'fa' ? VERSION.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]) : `v${VERSION}`}</small>`;
  // The sign shows how it is now: with sounds or silent
  const loud = () => choice('sound') === 'on', earName = () => loud() ? tr('Turn the sounds off', 'صدا رو قطع کن') : tr('Turn the sounds on', 'صدا رو روشن کن'), ear = () => ICON[loud() ? 'loud' : 'silent']; addEventListener('patoq:choice', ({ detail: { what } }) => { if (what === 'sound') drawHead(); });
  function drawHead() {
    head.className = 'bk-head'; head.lang = lang; head.dir = lang === 'fa' ? 'rtl' : 'ltr'; const find = tr('Search the book', 'جستجو توی کتاب'), at = here === 'index.html';
    // The contents with its name, and beside it the doors and switches as signs only: Mirza says what each is for (`tip-…`). Everything here is also in the window of the contents,
    // so on a phone only search, home, GitHub, the other language and the contents stay. The word of the language you read in is orange
    const sign = (tip, icon, text, what) => `<${what[0] === '<' ? what.slice(1) : `button type="button" ${what}`} class="bk-sign" data-tip="${tip}" title="${text}" aria-label="${text}">${icon}</${what[0] === '<' ? 'a' : 'button'}>`, to = (href) => `<a href="${href}"${here === href ? ' aria-current="page"' : ''}`;
    head.innerHTML = `<a class="bk-brand" data-tip="brand" href="index.html" aria-label="${tr('PATOQ, home', 'پاتوق، خونه')}"><b lang="fa">پاتوق</b><span>PATOQ</span>${edition(lang)}</a>
<nav class="bk-tools" aria-label="${tr('Book', 'کتاب')}"><button type="button" data-find data-tip="search" aria-haspopup="dialog" aria-label="${find}" title="/">${ICON.find}<span>${tr('Search', 'جستجو')}</span></button><button type="button" data-contents data-tip="contents" aria-haspopup="dialog" aria-label="${tr('Contents and settings', 'فهرست و تنظیمات')}">${ICON.menu}<span>${tr('Contents', 'فهرست')}</span></button>
<div class="bk-signs-row">${sign('home', ICON.home, tr('Home', 'خونه'), to('index.html') + ' data-home')}${sign('road', ICON.road, tr('The road', 'نقشه راه'), to('index.html#road'))}${sign('questions', ICON.asks, tr('Questions', 'سوال‌ها'), to('learning-map.html'))}${sign('library', ICON.shelf, tr('Library', 'کتابخونه'), to('additional-resources.html'))}${sign('download', ICON.download, getName(), 'data-download')}${sign('about', ICON.about, tr('About', 'درباره'), to('about.html'))}${sign('github', ICON.github, tr('The book on GitHub', 'کتاب توی گیت‌هاب'), `<a href="${GITHUB}" target="_blank" rel="noopener" data-github`)}</div>
<div class="bk-signs-row bk-switch-row">${sign('colours', ICON[theme], theme === 'night' ? tr('Light colours', 'رنگ روشن') : tr('Dark colours', 'رنگ تاریک'), 'data-theme-switch')}${sign('sound', ear(), loud() ? tr('Turn the sounds off', 'صدا رو قطع کن') : tr('Turn the sounds on', 'صدا رو روشن کن'), 'data-sound')}${sign('settings', ICON.settings, tr('Settings', 'تنظیمات'), 'data-settings')}<button type="button" class="bk-lang" data-language data-tip="language" lang="${tr('fa', 'en')}">${tr('فارسی', 'English')}</button></div></nav>`;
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

  /* The other language, in the same place. Both languages are not equally long, so whatever the reader looks at is held where it is while the page changes around it */
  const PIECE = 'p, li, h1, h2, h3, h4, dt, dd, td, th, pre, figure, table, summary, blockquote, img, svg, textarea';
  function eyes() { // the piece under the reader's eyes, and how it lies there. A piece that is there in one language only is replaced by what is around it
    const line_ = innerHeight * .36, W = document.documentElement.clientWidth, low = head.offsetHeight, inner = document.querySelector('main') || document.body;
    for (const dy of [0, 26, -26, 56, -56, 100, -100, 160, -160]) for (const x of [.5, .3, .7, .15, .85]) for (const e of document.elementsFromPoint(W * x, line_ + dy)) {
      if (e.closest('.bk-head, .ground, .mz, .mz-say, .seek, .stage, dialog') || !inner.contains(e)) continue; let at = e.closest(PIECE); if (!at) continue; const one = at.parentElement.closest('[lang]'); if (at.lang) at = at.parentElement; else if (one && inner.contains(one) && !one.matches('#living-book, #home')) at = one.parentElement;
      const r = at.getBoundingClientRect(); if (!r.height) continue; return { at, top: r.top >= low - 4 ? r.top : null, y: line_, part: (line_ - r.top) / r.height };
    }
    return null;
  }
  function stay(seen, change) { // hold it, also while pictures and scripts of the page still settle. The first movement of the reader ends it
    change(); if (!seen) return; let on = true; const free = () => { on = false; }, ends = performance.now() + 1100, ways = ['wheel', 'touchstart', 'keydown', 'pointerdown']; for (const n of ways) addEventListener(n, free, { passive: true, once: true, capture: true });
    const hold = () => { if (!on || !seen.at.isConnected) return; const r = seen.at.getBoundingClientRect(), d = seen.top !== null ? r.top - seen.top : r.top + seen.part * r.height - seen.y; if (r.height && Math.abs(d) > 1) scrollBy({ top: d, behavior: 'instant' }); if (performance.now() < ends) requestAnimationFrame(hold); else ways.forEach((n) => removeEventListener(n, free, { capture: true })); }; hold();
  }
  // From a folder each language is a file of its own: the place travels along, as the number of the piece in the page
  const KEEP = 'patoq-place';
  // The code of a part stands right behind it (tools/lessons.py) and belongs to it
  const codeOf = (s) => s.id ? document.querySelector(`.code-here[data-of="${s.id}"]`) : null, partOf = (e) => { const c = e?.closest?.('.code-here'); return c ? document.getElementById(c.dataset.of) : e?.closest?.('#living-book section[id], .leg[id], .road-detour[id]'); };
  const inside = (box) => [box, codeOf(box)].flatMap((e) => e ? [...e.querySelectorAll('p, li, h1, h2, h3, h4, dt, dd, td, th, pre, figure')] : []);
  const carry = () => { const s = scrollY > 4 && eyes(); if (!s) return; const box = partOf(s.at), all = box ? inside(box) : []; try { if (box) sessionStorage.setItem(KEEP, JSON.stringify({ id: box.id, n: all.indexOf(s.at), top: s.top, part: s.part, y: s.y })); } catch { /* no memory */ } };
  function land() { let q = null; try { q = JSON.parse(sessionStorage.getItem(KEEP)); sessionStorage.removeItem(KEEP); } catch { /* no memory */ } const box = q && document.getElementById(q.id); if (box) stay({ at: inside(box)[q.n] || box, top: q.n < 0 ? 120 : q.top, part: q.part, y: q.y }, () => {}); }
  function speak(to) { if (to === lang) return; if (LOCAL) carry(); const mine = own('language'); stay(scrollY > 4 ? eyes() : null, () => { if (mine) mine.click(); else { lang = to; sync(); } }); }

  /* Write to us from here: one quiet line at the end of every part, and a small sign beside words that somebody has marked. The window is note.js, and comes only when it is asked for */
  const PARTS_ = '#living-book section.level2, #living-book section.level1', write = (section, words, code) => load_('note').then(() => window.openNote(section, words, code)).catch(() => { /* no net */ });
  function notes() {
    if (['write-to-us.html', 'first-issue.html', 'index.html'].includes(here)) return; const say = tr('Write about this part', 'درباره این بخش بنویس');
    for (const s of document.querySelectorAll(PARTS_)) { if (!s.querySelector('p, li, pre, table') || s.matches('.code-pack')) continue; let b = [...s.children].find((e) => e.matches('.bk-note')); if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'bk-note'; b.onclick = () => write(s); s.append(b); } b.lang = lang; b.dir = lang === 'fa' ? 'rtl' : 'ltr'; b.innerHTML = ICON.note + `<span>${say}</span>`; }
    for (const c of document.querySelectorAll('.code-here[data-of]')) { const s = partOf(c), name = c.querySelector('[data-filename]')?.dataset.filename; if (!s || !name) continue; let b = c.querySelector(':scope > .bk-note'); if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'bk-note'; b.onclick = () => write(s, '', name); c.append(b); } b.lang = lang; b.dir = lang === 'fa' ? 'rtl' : 'ltr'; b.innerHTML = ICON.note + `<span>${tr('Write about this code', 'درباره این کد بنویس')}</span>`; }
  }
  const pick = document.createElement('button'); pick.type = 'button'; pick.className = 'bk-pick'; pick.hidden = true; document.body.append(pick); let marked = null;
  document.addEventListener('click', (e) => { const a = e.target.closest?.('.road-feedback'); if (!a || e.metaKey || e.ctrlKey) return; e.preventDefault(); write(a.closest('section, aside') || a.parentElement, ''); });
  document.addEventListener('selectionchange', () => { clearTimeout(pick.wait); pick.wait = setTimeout(() => {
    const s = getSelection(), words = s.toString().replace(/\s+/g, ' ').trim(), n = s.anchorNode?.nodeType === 1 ? s.anchorNode : s.anchorNode?.parentElement, section = partOf(n) || n?.closest?.('#living-book section, #home .leg, #home .road-detour'); if (s.isCollapsed || words.length < 4 || !section || document.querySelector('dialog[open]') || n.closest('textarea, input, .term')) { pick.hidden = true; return; }
    const r = s.getRangeAt(0).getBoundingClientRect(); marked = [section, words, n.closest('[data-filename]')?.dataset.filename]; pick.lang = lang; pick.innerHTML = ICON.note + `<span>${tr('Write about this', 'درباره این بنویس')}</span>`; pick.hidden = false; pick.style.left = Math.max(8, Math.min(document.documentElement.clientWidth - pick.offsetWidth - 8, r.left + r.width / 2 - pick.offsetWidth / 2)) + scrollX + 'px'; pick.style.top = r.bottom + scrollY + 12 + 'px';
  }, 220); });
  pick.addEventListener('pointerdown', (e) => e.preventDefault()); pick.onclick = () => { pick.hidden = true; write(...marked); };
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
    // Where the reader stopped, if Mirza remembers it. The same two ways that he offers on the first page
    const left = (() => { try { const q = JSON.parse(get('patoq-mirza', '{}')), p = !q.off && q.at && PAGES.find((z) => z[0] === q.at.page + '.html'); return p && p !== page && GROUPS[p[3]] ? { href: p[0] + (q.at.id ? '#' + q.at.id : ''), name: name(p) } : null; } catch { return null; } })();
    const wide = matchMedia('(min-width: 811px)').matches, row = (p) => `<a href="${p[0]}"${p === page ? ' aria-current="page"' : ''}><i>${d(lessons.indexOf(p) + 1)}</i><span>${name(p)}</span>${won.seals.includes(p[0].replace('.html', '')) ? window.SEAL : ''}</a>`;
    const door = (href, icon, text, small) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${ICON[icon]}<span>${text}<small>${small}</small></span></a>`, mine = GROUPS[page?.[3]] ? page[3] : '';
    const part = ([g, q], i) => { const all = lessons.filter((p) => p[3] === g), done = all.filter((p) => won.seals.includes(p[0].replace('.html', ''))).length; return `<details${wide ? ' open' : ''}${g === mine ? ' class="mine"' : ''} style="--wide:${Math.ceil(all.length / 4)}"><summary><i>${d(i + 1)}</i><h3>${q[L]}</h3><small>${g === mine && !wide ? name(page) : done ? `${d(done)}/${d(all.length)}` : d(all.length)}</small></summary><div>${all.map(row).join('')}</div></details>`; };
    box.innerHTML = `<div class="bk-top"><h2 id="bk-contents-title">${tr('Contents', 'فهرست')} ${edition(lang)}</h2><div class="bk-switches"><button type="button" data-theme-switch>${ICON[theme]}<span>${theme === 'night' ? tr('Light', 'روشن') : tr('Dark', 'تاریک')}</span></button><button type="button" data-sound aria-pressed="${loud()}">${ear()}<span>${loud() ? tr('Quiet', 'بی‌صدا') : tr('Sounds', 'صدا')}</span></button><button type="button" data-settings aria-haspopup="dialog">${ICON.settings}<span>${tr('Settings', 'تنظیمات')}</span></button></div><button type="button" class="bk-close" aria-label="${tr('Close', 'بستن')}" title="${tr('Close', 'بستن')}">${ICON.close}</button></div>
<div class="bk-first"><label class="bk-find">${ICON.find}<input type="search" autocomplete="off" spellcheck="false" placeholder="${tr('Search the whole book', 'توی کل کتاب بگرد')}" aria-label="${tr('Search the whole book', 'توی کل کتاب بگرد')}"><kbd>/</kbd></label><div class="bk-ways">${left ? `<a class="main" href="${left.href}">${ICON.mark}<span>${tr('Go on', 'ادامه بدیم')}<small>${left.name}</small></span></a>` : ''}<a href="prerequisites.html">${ICON.flag}<span>${tr('Start from zero', 'از صفر شروع کنیم')}</span></a></div></div><div class="bk-found" role="status" hidden></div>
<div class="bk-all"><nav class="bk-doors" aria-label="${tr('Pages', 'صفحه‌ها')}">${door('index.html#road', 'road', tr('The road', 'نقشه راه'), tr('step by step', 'قدم به قدم'))}${door('learning-map.html', 'asks', tr('Questions', 'سوال‌ها'), tr('ask yours', 'از سوال خودت'))}${door('additional-resources.html', 'shelf', tr('Library', 'کتابخونه'), tr('to read on', 'کتاب و مقاله'))}<button type="button" data-download>${ICON.download}<span>${news?.version ? tr('Update', 'نسخه تازه') : tr('Download', 'دانلود')}<small>${tr('go offline', 'بدون اینترنت')}</small></span></button>${door('write-to-us.html', 'help', tr('Help', 'کمک'), tr('write to us', 'برامون بنویس'))}${door('about.html', 'about', tr('About', 'درباره'), tr('who we are', 'ما کی هستیم'))}<a href="${GITHUB}" target="_blank" rel="noopener" data-github>${ICON.github}<span>${tr('GitHub', 'گیت‌هاب')}<small>${tr('the source', 'کد کتاب')}</small></span></a><a class="small-only" href="index.html">${ICON.home}<span>${tr('Home', 'خونه')}</span></a></nav>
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
  const path = document.querySelector('.bk-path') || document.createElement('nav'), top = GROUPS[page?.[3]] && $('.opener, .plain.top, .plain', book || document); path.className = 'bk-path'; if (!path.isConnected) top?.prepend(path); // tools/downloads.ts writes it into the page, so that nothing moves when this script comes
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
    drawHead(); where(); around(); notes(); dispatchEvent(new CustomEvent('patoq:change', { detail: { lang, theme } }));
  }
  if (book && !plain && here !== 'index.html') new MutationObserver(sync).observe(book, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
  window.patoq = { PAGES, CHOICES, ICON, VERSION, choice, choose, speak, sound, slide, settings, fresh, get news() { return news?.version ? news : null; }, load: load_, get lang() { return lang; }, get last() { return PAGES.find((p) => p[0] === get('patoq-last', '') && p[3] !== 'maps'); } };
  sync(); if (LOCAL) { if (document.readyState === 'complete') land(); else addEventListener('load', land); }
})();
