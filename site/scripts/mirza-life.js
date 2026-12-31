// When Mirza does what. He is a drawing on a static page, but he notices what you do: where you are, how fast you scroll, what you press, when you come back.
// Every moment has its words in book/shared/mirza.json (`moments`), a few for each, so he does not repeat himself. How he moves and speaks is in mirza.js.
//
// Three rules keep him from being annoying:
//   1. While you read he is quiet. On his own he speaks only when the page has stood still for a while, at most once in 45 seconds, and scrolling ends it.
//   2. On a small screen he never opens anything on his own: he waves, or the words on his button change.
//   Asleep, he does none of this: he waits until somebody presses him.
//   3. In a lesson he puts no buttons in front of you unasked. He says what he has, and one press on him does it.
// He never pretends to be a person or an AI. What he remembers stays in this browser (localStorage), is never sent anywhere, and one press makes him forget it.
addEventListener('mirza:ready', () => {
  'use strict';
  const m = window.mirza, { fa, tr, num, any, home, page, still } = m, WORDS = window.MOMENTS || {}, JOKES = window.JOKES?.[page] || {}, PAGE = document.documentElement, now = () => Date.now(), MIN = 6e4, DAY = 864e5;
  const pageName = (id) => { const p = window.patoq.PAGES.find((q) => q[0] === id + '.html'); return p ? p[fa() ? 2 : 1] : ''; }, top = document.querySelector('.bk-head'), P = window.patoq;

  /* ---------- What he remembers: where you were, how often you came, what he already told you ---------- */
  const KEY = 'patoq-mirza', read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, keep = (q) => { try { localStorage.setItem(KEY, JSON.stringify(q)); } catch { /* storage is off: he meets you for the first time, every time */ } };
  let mem = read(); const before = { ...mem }; if (!mem.off) { mem.n = (mem.n || 0) + (now() - (mem.seen || 0) > 30 * MIN ? 1 : 0); mem.seen = now(); keep(mem); }
  const remember = (edit) => { if (mem.off) return; edit(mem); mem.seen = now(); keep(mem); };
  const forget = () => { mem = { off: true, told: true }; keep(mem); try { for (const k of ['patoq-last', 'patoq-offers']) localStorage.removeItem(k); } catch { /* nothing was kept */ } dispatchEvent(new Event('patoq:forgot')); m.feel('glad', 3000); m.act('hop'); one('forgot', { stay: 6000 }); };
  const again = () => { mem = { told: true, n: 1 }; keep(mem); m.feel('glad', 3000); one('remembers'); };
  // The settings window asks for the same things. After “Delete everything” he starts from the beginning, and says so on the next page
  addEventListener('patoq:memory', ({ detail }) => { if (detail === 'remember') again(); if (detail === 'forget') forget(); if (detail === 'all') { mem = {}; known.length = 0; } });

  /* ---------- His words for a moment ---------- */
  const said = {}; let lastTalk = 0, dare = null; // dare: what the next press on him does, because he has just offered it
  function line(name, fill = {}) { const list = WORDS[name] || []; if (!list.length) return ''; const old = said[name] ?? -1, i = list.length > 1 ? (old < 0 ? Math.floor(Math.random() * list.length) : (old + 1) % list.length) : 0; said[name] = i; return list[i][fa() ? 1 : 0].replace(/\{(\w+)\}/g, (_, k) => fill[k] ?? ''); }
  // The moments he hums, and how he feels in them. Every other sentence is only written
  const HUMS = { hello: 'warm', 'welcome-back': 'joy', 'long-time': 'warm', back: 'warm', forgot: 'warm', remembers: 'joy', online: 'joy', offline: 'sad', late: 'sleepy', tickle: 'laugh', enough: 'cross', 'poked-game': 'cross', 'the-end': 'joy' };
  const one = (name, { kind = 'news', fill, keys, stay = 5500 } = {}) => { const ok = m.talk(kind, line(name, fill), { keys, stay, hum: HUMS[name] || (name.startsWith('season-') ? 'joy' : '') }); if (ok) lastTalk = now(); return ok; };
  // On his own: only where his strip of the ground is free, only when nothing else is open
  const room = () => !m.asleep && m.wide() && !m.voice && !m.busy && !document.hidden && !document.activeElement?.matches('input, textarea') && !document.querySelector('dialog[open]');
  const aside = (name, o = {}, gap = 45e3) => room() && now() - lastTalk > gap && one(name, o);
  function invite(name, label, run, o = {}) { if (m.asleep) return; dare = run; if (m.wide()) one(name, { kind: 'offer', stay: 9000, ...o }); else m.cue(label); if (!still) m.act('wave'); setTimeout(() => { if (dare === run) { dare = null; m.cue(''); } }, 14e3); }

  /* ---------- What the page can do: on the first page, one thing at a time ---------- */
  const SEEN = 'patoq-offers', dark = () => PAGE.dataset.theme !== 'day', reads = (l) => (navigator.languages || []).some((q) => q.startsWith(l));
  let known = []; try { known = JSON.parse(localStorage.getItem(SEEN)) || []; } catch { /* storage is off */ }
  const learn = (id) => { if (known.includes(id)) return; known.push(id); try { if (!mem.off) localStorage.setItem(SEEN, JSON.stringify(known)); } catch { /* storage is off */ } };
  const sizes = () => [['small', 'Small', 'کوچیک', '.9rem'], ['medium', 'Medium', 'متوسط', '1.2rem'], ['large', 'Large', 'بزرگ', '1.6rem']].map(([to, en, f, rem]) => { const b = m.key(`<i style="font-size:${rem}">${tr('A', 'آ')}</i><span>${tr(en, f)}</span>`, () => { m.hush(); P.choose('size', to); }, 'set'); b.setAttribute('aria-pressed', PAGE.dataset.size === to); return b; });
  const does = (text, run) => m.key(text, () => { m.hush(); run(); });
  const memory = () => mem.off ? [does(tr('Remember again', 'یادت بمونه'), again)] : [does(tr('Forget it', 'فراموش کن'), forget)];
  const OFFERS = [ // [name, his words, the buttons, the button at the top that shines]
    ['scroll', 'offer-scroll', () => [does(tr('Let’s go ↓', 'بریم ↓'), () => document.querySelector('#living-book .part')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }))]],
    ['language', 'offer-language', () => [does(tr('فارسی', 'English'), () => P.speak(fa() ? 'en' : 'fa'))], '[data-language]'],
    ['light', () => dark() ? 'offer-light' : 'offer-dark', () => [does(dark() ? tr('Make it light', 'روشنش کن') : tr('Make it dark', 'تاریکش کن'), () => P.choose('colours', dark() ? 'day' : 'night'))], '[data-theme-switch]'],
    ['size', 'offer-size', sizes, '[data-settings]'],
    ['sound', () => P.choice('sound') === 'on' ? 'sound-off' : 'offer-sound', () => [does(P.choice('sound') === 'on' ? tr('Quiet, please', 'ساکت شو') : tr('Let me hear', 'بذار بشنوم'), () => P.choose('sound', P.choice('sound') === 'on' ? 'off' : 'on'))], '[data-sound]'],
    ['memory', () => mem.off ? 'memory-off' : 'memory', memory],
    ['me', 'offer-me', () => []],
  ];
  if (!fa() && reads('fa')) OFFERS.unshift(...OFFERS.splice(1, 1)); // a Persian reader on an English page hears it first
  if (mem.told) learn('memory'); else { const i = OFFERS.findIndex((q) => q[0] === 'memory'); OFFERS.unshift(...OFFERS.splice(i, 1)); } // the first thing you should know about somebody who remembers
  addEventListener('patoq:choice', ({ detail: { what } }) => learn({ colours: 'light' }[what] || what)); // you found it yourself: no need to tell you
  function shine(q) { const b = [q, '[data-contents]'].map((s) => top?.querySelector(s)).find((e) => e?.getClientRects().length); if (!b) return; b.classList.add('here'); setTimeout(() => b.classList.remove('here'), 2400); }
  function offer([id, words, keys, at], asked) { if (m.asleep && !asked) return; learn(id); if (id === 'memory') { mem.told = true; keep(mem); } const ok = m.talk('offer', line(typeof words === 'function' ? words() : words), { keys: [...keys(), ...(asked ? [m.tray()] : [])], stay: id === 'memory' ? 14e3 : asked ? 14e3 : 9000 }); if (!ok) return; lastTalk = now(); if (at) shine(at); m.act(id === 'scroll' && innerWidth > 700 ? 'beckon' : 'hop'); }

  /* ---------- Hello ---------- */
  let greeted = false, soon = 0, turn = 0; const later = (run, ms) => { clearTimeout(soon); soon = setTimeout(run, ms); }, start = () => m.at < .004;
  // On the first page he greets who comes back, once. Who we are stands beside him, and what the book is he shows (home.js). When he is pressed he offers the way, as buttons would
  const go = (to) => () => { location.href = to; }, show = (name) => dispatchEvent(new CustomEvent('patoq:play', { detail: name })), roadward = () => document.querySelector('#road')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
  let plays = 0;
  // Only lessons have a reading position. Older bookmarks can point to About or another reference page.
  const lesson = (id) => P.PAGES.find(([file, , , group]) => file === id + '.html' && group && group !== 'maps');
  function ways() {
    const way = (icon, text, run) => m.key(`${P.ICON[icon]}<span>${text}</span>`, () => { m.hush(); run(); }, 'mz-way');
    const saved = lesson(mem.at?.page), last = !mem.off && (saved || P.last);
    const section = saved && mem.at.id ? '#' + encodeURIComponent(mem.at.id) : '';
    const startOrResume = last && last[0] !== 'index.html'
      ? way('mark', tr('Continue', 'ادامه بدیم'), go(last[0] + section))
      : way('flag', tr('Start from zero', 'از صفر شروع کنیم'), go('prerequisites.html'));
    return [startOrResume, way('road', tr('Show me the road', 'راه رو نشونم بده'), roadward)];
  }
  // His own words about the book, and the ways to begin, in one bubble. It is there as long as nothing else is said, and comes back afterwards. The sentence itself is the heading of the page (text.qmd)
  let lit = performance.now() > 2500; /* who had to wait has read it already: nothing goes dark again */ function intro() {
    if (!home || !start() || m.voice || m.busy || document.activeElement?.matches('input') || document.querySelector('dialog[open], .mz.held')) return; const hi = document.createElement('span'), b = document.createElement('b'), words = (document.querySelector(`.who h1 [lang="${PAGE.lang}"]`)?.textContent || '').split(' ');
    hi.className = 'hi'; hi.textContent = tr('Hi, I am Mirza. Welcome to the patoq!', 'سلام، من میرزام. به پاتوق خوش اومدی!'); b.className = lit ? '' : 'unsaid'; words.forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; s.style.setProperty('--at', (1 + i * Math.min(.36, 5.1 / words.length)).toFixed(2) + 's'); b.append(s, ' '); });
    if (m.talk('offer', [hi, b], { keys: ways() })) { PAGE.classList.add('he-says'); dispatchEvent(new Event('patoq:intro')); }
  }
  // On the road he shows and is quiet. One thing he says, once: beside the 120 cells of two people, with his abacus. It goes when the reader goes on
  let counted = false; if (home) addEventListener('patoq:step', ({ detail }) => { if (detail !== 'counting') { m.hush('joke'); return; } if (counted) return; setTimeout(() => { if (document.querySelector('.road-map') && !counted && !m.voice && !document.querySelector('dialog[open]')) counted = !!one('road-count', { kind: 'joke', stay: 12e3 }); if (counted && !m.wide()) { const y = scrollY, gone = () => { if (Math.abs(scrollY - y) < 60) return; removeEventListener('scroll', gone); m.hush('joke'); }; addEventListener('scroll', gone, { passive: true }); } }, 700); }); // on a small screen it goes at the first movement
  if (home) { addEventListener('patoq:says', () => { const b = document.querySelector('.mz-say b.unsaid'); lit = true; if (b) { b.classList.remove('unsaid'); if (!still) b.classList.add('says'); } }); setTimeout(intro); setInterval(intro, 500); addEventListener('patoq:moved', () => { if (m.voice === 'offer' && PAGE.classList.contains('on-road')) m.hush('offer'); }); addEventListener('patoq:change', () => { if (m.voice === 'offer') { m.hush('offer'); intro(); } }); }
  if (home) {
    // Back can restore the old welcome bubble without reloading the page.
    const refreshWays = () => {
      mem = read();
      if (document.querySelector('.mz-say.on .mz-way')) { m.hush('offer'); intro(); }
    };
    addEventListener('pageshow', (e) => { if (e.persisted) refreshWays(); });
    addEventListener('storage', (e) => { if (!e.key || e.key === KEY || e.key === 'patoq-last') refreshWays(); });
    addEventListener('patoq:memory', refreshWays);
  }
  // Play with him: every part of him answers in its own way. After a few times he reminds you of the way down
  function played(where) {
    const doing = document.querySelector('.stage canvas')?.dataset.act, caught = start() && { doze: 'poke-asleep', sleep: 'poke-asleep', insta: 'poke-phone', tube: 'poke-phone' }[doing]; if (caught) { show('tickle'); one(caught, { kind: 'card', stay: 5200 }); return; }
    plays++; const quick = pokes > 4; if (quick) { pokes = 0; m.feel('cross', 4000); one('enough', { kind: 'card', stay: 4500 }); return; }
    if (where === 'antenna') show('boing'); else if (where === 'belly' || where === 'moustache') show('tickle'); else if (where === 'eyes') { show('jump'); } else if (where === 'feet') show('dance'); else show(['tickle', 'jump'][plays % 2]); one('poke-' + (where || 'any'), { kind: 'card', stay: 4200 });
  }
  function hello() {
    if (home) return;
    if (!start() || m.busy || m.voice || m.asleep || document.querySelector('dialog[open]')) return; const back = before.at && !mem.off && before.at.page !== 'index' ? before.at : null, long = now() - (before.seen || now()) > 10 * DAY;
    if (!greeted) {
      greeted = true;
      if (home) { if (back && pageName(back.page)) { m.act('wave'); one(long ? 'long-time' : 'welcome-back', { kind: 'offer', stay: 9000, fill: { page: pageName(back.page) }, keys: [does(tr('Continue', 'ادامه بدیم'), () => { location.href = back.page + '.html' + (back.id ? '#' + back.id : ''); })] }); } else { m.act('wave'); one(season() || 'hello', { stay: 6000 }); } m.flurry(); return; }
      m.flurry();
      if (!mem.told) { offer(OFFERS.find((q) => q[0] === 'memory')); return; }
      if (back?.page === page && back.id && back.i > 1) { const go = () => document.getElementById(back.id)?.scrollIntoView({ behavior: still ? 'instant' : 'smooth' }); if (m.wide()) one('here-before', { kind: 'offer', stay: 9000, fill: { part: NAMES().find((h) => h.id === back.id)?.name || back.name /* he may have read there in the other language */ }, keys: [does(tr('Take me there', 'ببرم اونجا'), go)] }); else invite('here-before', tr('Continue', 'ادامه'), go); return; }
      if (m.wide()) { const joke = JOKES.hello?.[fa() ? 1 : 0]; if (joke) { m.talk('joke', joke, { stay: 6500 }); lastTalk = now(); } } return;
    }
    if (home) { const next = OFFERS.find(([id]) => !known.includes(id)); if (next) offer(next); }
  }

  // The season has its own words. The new year has them for a week
  const season = () => { const q = window.SEASONS.now(), id = 'season-' + (q === 'christmas' && window.SEASONS.newYear() ? 'new-year' : q); return q && WORDS[id] ? id : ''; };
  let fell = now(); if (home) setInterval(() => { if (document.hidden || m.asleep || m.voice || now() - fell < 45e3) return; fell = now(); m.flurry(); }, 15e3); // on the first page it falls again now and then. In a lesson only at the beginning and at the end

  /* ---------- While you read ---------- */
  let part = '', since = now(), told = new Set(), waved = new Set(), jokeAt = 0, handAt = 0, ended = false, before_ends = 0;
  const NAMES = () => m.heads; let slowY = scrollY, slowT = now();
  function rest() {
    if (m.playing) return; const y = scrollY, dt = now() - slowT, screens = (y - slowY) / innerHeight; // how fast did you come here?
    if (screens > 4 && dt / screens < 2600) bored('skim'); if (Math.abs(screens) > 1 || dt > 2e4) { slowY = y; slowT = now(); }
    if (start()) { if (home) return; if (!greeted) later(hello, 1500); return; }
    clearTimeout(soon); if (home) return;
    if (m.at > .985) { if (!ended) { ended = true; m.finished?.(); if (m.asleep) return; m.feel('glad', 6000); m.act('cheer'); m.flurry(); const ends = JOKES.end?.[fa() ? 1 : 0] || [], joke = ends[((mem.n || 0) + before_ends++) % ends.length]; /* another one at the next visit */ if (joke && room()) { m.talk('joke', joke, { stay: 9000, hum: 'joy' }); lastTalk = now(); } if (!m.wide() && m.game) { dare = theEnd; m.cue(tr('A game?', 'بازی؟')); } } return; }
    if (ended) { ended = false; dare = null; m.cue(''); }
    const id = m.section(), i = NAMES().findIndex((h) => h.id === id); if (id === part) return; part = id; since = now(); clearTimeout(jokeAt); clearTimeout(handAt); if (!id) return;
    if (lesson(page)) remember((q) => { q.at = { page, id, i, name: NAMES()[i]?.name || '' }; });
    if (!m.voice) m.hop(1, 6);
    // You stay here a while: a joke of this part, once. You stay longer at a hard place: he raises his hand, once
    jokeAt = setTimeout(() => { if (part !== id || told.has(id) || !JOKES[id] || !room() || now() - lastTalk < 45e3) return; told.add(id); m.talk('joke', JOKES[id][fa() ? 1 : 0], { stay: 6500 }); lastTalk = now(); }, 9000);
    handAt = setTimeout(() => { if (m.asleep || part !== id || waved.has(id) || m.voice || !m.note(id)) return; waved.add(id); m.act('wave'); aside('stuck', { stay: 5000 }); }, 26e3);
  }

  /* ---------- Bored? Nobody can see that from a page. These signs together are a good guess ---------- */
  // You skim, you scroll up and down, you leave and come back, you keep pressing him, or you did nothing for minutes. Two different signs, and he offers a game. Once on a page
  const signs = new Set(); let offered = false;
  function bored(sign) { signs.add(sign); if (offered || signs.size < 2 || !m.game || m.voice === 'read' || m.voice === 'quiz' || home) return; offered = true; setTimeout(() => { if (!m.busy && m.voice !== 'read') invite('bored', tr('Bored? A game', 'یه بازی؟'), () => m.game()); }, 900); }
  let dir = 0, edge = scrollY, flips = []; addEventListener('scroll', () => { const y = scrollY, d = y - edge; if (Math.abs(d) < 260) return; const to = Math.sign(d); edge = y; if (dir && to !== dir) { flips.push(now()); flips = flips.filter((t) => now() - t < 25e3); if (flips.length > 4) bored('up and down'); } dir = to; }, { passive: true });
  let touched = now(); for (const n of ['pointerdown', 'keydown', 'scroll']) addEventListener(n, () => { if (now() - touched > 3 * MIN) bored('still'); touched = now(); }, { passive: true, capture: true });
  let gone = 0, left = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) { left = now(); return; } gone++; if (gone > 2) bored('away'); if (left && now() - left > 5 * MIN) { m.act('wave'); aside('back', { fill: { part: NAMES().find((h) => h.id === part)?.name || pageName(page) } }, 0); } });

  /* ---------- You press him ---------- */
  let pokes = 0, poked = 0;
  function theEnd() { const keys = []; if (m.question && !m.sealed?.()) keys.push(does(tr('Three questions', 'سه تا سوال'), m.question)); if (m.game) keys.push(does(m.gameName?.() || tr('A game', 'یه بازی'), m.game)); one('the-end', { kind: 'card', keys, stay: 0 }); m.feel('glad', 3000); m.act('hop'); }
  function pressed(where) {
    if (m.playing) return;
    const quick = now() - poked < 6000; pokes = quick ? pokes + 1 : 0; poked = now(); clearTimeout(soon);
    if (dare && !quick) { const run = dare; dare = null; m.cue(''); m.hush(); run(); return; }
    if (m.voice === 'card' && !quick) { m.hush(); return; } const open = m.voice; m.hush();
    if (home) { played(where); return; }
    const p = pokes % 6;
    if (p === 0 && open !== 'card') { if (ended) { theEnd(); return; } if (m.card()) { m.act('hop'); m.feel('read', 4000); return; } }
    if (p === 1 || p === 0) { const joke = JOKES[part] || JOKES.hello; if (joke) { m.feel('glad', 4000); m.act('lean'); m.talk('card', joke[fa() ? 1 : 0], { stay: 6500, hum: 'laugh' }); return; } }
    if (p === 2) { m.talk('card', m.trick(turn++), { stay: 5000 }); return; }
    if (p === 3) { m.feel('glad', 3500); m.act('no'); one('tickle', { kind: 'card', stay: 5000 }); return; }
    if (p === 4) { m.feel('cross', 5000); m.act('no'); one('enough', { kind: 'card', stay: 5000 }); return; }
    signs.add('pressing'); m.feel('sleepy', 5000); one(m.game ? 'poked-game' : 'enough', { kind: 'card', stay: 9000, keys: m.game ? [does(tr('Play', 'بازی کنیم'), m.game)] : [] });
  }

  // “Surprise me”: a joke of this place, a trick, a word about the season, a game. Always something else
  let next = 0; function surprise() {
    const list = [() => { const joke = JOKES[part] || JOKES.hello; if (!joke) return false; m.feel('glad', 4000); m.act('lean'); return m.talk('card', joke[fa() ? 1 : 0], { stay: 7000, hum: 'laugh' }); }, () => m.talk('card', m.trick(turn++), { stay: 6000 }), () => { if (!season()) return false; m.flurry(); m.act('season'); return one(season(), { kind: 'card', stay: 7000 }); }, () => m.game && one('poked-game', { kind: 'card', stay: 9000, keys: [does(m.gameName?.() || tr('Play', 'بازی کنیم'), m.game)] })];
    for (let i = 0; i < list.length; i++) if (list[next++ % list.length]()) return;
  }

  /* ---------- On the first page he has a word for everything the pointer touches. On every page he says what a button at the top is for ---------- */
  // The words are in book/0-home/1-index/mirza.json (`hover`), by address, by section or by name, and for the top in book/shared/mirza.json (`tip-…`). A finger has no pointer: there he waits to be pressed
  const NAMED = [['.down', 'road'], ['.again', 'again'], ['.lb-enter.on', 'go-on'], ['.bk-signs', 'signs']], HOVER = { ...window.HOVER?.[page], ...Object.fromEntries(Object.entries(WORDS).filter(([n]) => n.startsWith('tip-'))) };
  if (matchMedia('(hover: hover)').matches) {
    const nameOf = (e) => { const tip = e.closest('[data-tip]'); if (tip) return 'tip-' + tip.dataset.tip; for (const [q, id] of NAMED) if (e.closest(q)) return id; const a = e.closest('a[href]'); if (a) { const at = a.hash.slice(1), file = a.pathname.split('/').pop().replace('.html', ''); return HOVER[at] ? at : file; } return e.closest('h2, .lead') ? 'part-' + (e.closest('.part')?.id || '') : ''; };
    let over = '', wait = 0; const count = {};
    const point = (e, soon_) => {
      const id = home || e.target.closest?.('.bk-head') ? nameOf(e.target) : '', say = HOVER[id]; if (id === over) return; over = id; clearTimeout(wait); if (!say) { wait = setTimeout(() => m.hush('hover'), 900); return; }
      wait = setTimeout(() => { // an offer with a button stays until the pointer has rested on something else for a moment
        if (m.asleep || m.busy || over !== id || document.querySelector('dialog[open]')) return; if (m.voice && m.voice !== 'hover') { if (['card', 'read', 'quiz'].includes(m.voice)) return; m.hush(); }
        clearTimeout(soon); const i = count[id] = (count[id] ?? -1) + 1; if (m.talk('hover', say[i % say.length][fa() ? 1 : 0], { stay: 6500 })) { m.look(e.target); lastTalk = now(); }
      }, m.voice === 'offer' ? 650 : soon_);
    };
    document.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') point(e, 70); }, { passive: true }); document.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) point(e, 0); }); document.documentElement.addEventListener('pointerleave', () => { over = ''; clearTimeout(wait); });
  }

  /* ---------- What else he notices ---------- */
  const noticed = (id) => { if (m.wide() || home) setTimeout(() => { if (!m.voice && !document.querySelector('dialog[open]')) one(id, { stay: 4500 }); }, 300); };
  let spoke = PAGE.lang; addEventListener('patoq:change', () => { night(); if (PAGE.lang === spoke) return; spoke = PAGE.lang; m.act('hop'); learn('language'); noticed('to-language'); });
  addEventListener('patoq:choice', ({ detail: { what, to } }) => { if (what === 'colours') m.feel(to === 'day' ? 'glad' : 'sleepy', 2500); if (what === 'colours' || what === 'size') { m.act('hop'); noticed('to-' + to); } if (what === 'sound') noticed('to-sound-' + to); if (what === 'sleep' && to === 'awake') { m.act('yawn'); noticed('awake'); } if (what === 'season' && season()) noticed(season()); });
  let copied = 0; document.addEventListener('copy', () => copy()); addEventListener('mirza:copied', () => copy());
  function copy() { if (now() - copied < 4 * MIN) return; copied = now(); m.feel('read', 3000); aside('copied', {}, 0); }
  if (home) addEventListener('patoq:landed', () => one('landed', { kind: 'card', stay: 4200 }));
  addEventListener('offline', () => { m.feel('fret', 5000); aside('offline', {}, 0); }); addEventListener('online', () => { m.feel('glad', 4000); aside('online', {}, 0); });
  // A kept book has a newer version: he says it once, and the sign for the download shines
  let toldOf = ''; const newer = (again_ = 0) => { const v = P.news?.version; if (!v || mem.news === v || toldOf === v) return; if (aside('newer', { stay: 8000 }, 0)) { toldOf = v; shine('[data-download]'); remember((q) => { q.news = v; }); } else if (again_ < 5) setTimeout(newer, 7000, again_ + 1); /* he is just saying something else */ }; addEventListener('patoq:news', () => setTimeout(newer, 4000));
  addEventListener('mirza:feel', (e) => { if (m.playing) return; if (e.detail === 'fret') P.sound('no'); m.feel(e.detail, 3200); m.act(e.detail === 'fret' ? 'no' : 'hop'); }); // a terminal tells him how it went
  document.querySelector('.bk-head [data-find]')?.addEventListener('click', () => m.feel('read', 2500));
  function night() { const h = new Date().getHours(), late = (h >= 23 || h < 5) && dark(); PAGE.classList.toggle('mz-late', late); return late; }
  if (night() && !home) setTimeout(() => { if (now() - (before.late || 0) > DAY / 2 && aside('late', {}, 0)) { m.act('yawn'); remember((q) => { q.late = now(); }); } }, 8 * MIN);

  m.onlife((what, a, b) => {
    if (what === 'rest') rest(); else if (what === 'press') pressed(a); else if (what === 'lifted') { plays++; setTimeout(() => one('lifted', { kind: 'card', stay: 2600 }), 250); } else if (what === 'surprise') surprise(); else if (what === 'season') { if (season()) one(season(), { kind: 'card', stay: 6500 }); m.act('hop'); }
    else if (what === 'hush') { lastTalk = Math.max(lastTalk, now() - 25e3); }
    else if (what === 'read' && b === a.all - 1) { m.feel('glad', 1600); m.act('hop'); }
  }); rest();
});
