// When Mirza does what. He is a drawing on a static page, but he notices what you do: where you are, how fast you scroll, what you press, when you come back.
// Every moment has its words in book/shared/mirza.json (`moments`), a few for each, so he does not repeat himself. How he moves and speaks is in mirza.js.
//
// Three rules keep him from being annoying:
//   1. While you read he is quiet. On his own he speaks only when the page has stood still for a while, at most once in 45 seconds, and scrolling ends it.
//   2. On a small screen he never opens anything on his own: he waves, or the words on his button change.
//   3. In a lesson he puts no buttons in front of you unasked. He says what he has, and one press on him does it.
// He never pretends to be a person or an AI. What he remembers stays in this browser (localStorage), is never sent anywhere, and one press makes him forget it.
addEventListener('mirza:ready', () => {
  'use strict';
  const m = window.mirza, { fa, tr, num, any, home, page, still } = m, WORDS = window.MOMENTS || {}, JOKES = window.JOKES?.[page] || {}, PAGE = document.documentElement, now = () => Date.now(), MIN = 6e4, DAY = 864e5;
  const pageName = (id) => { const p = window.patoq.PAGES.find((q) => q[0] === id + '.html'); return p ? p[fa() ? 2 : 1] : ''; }, top = document.querySelector('.bk-head'), press = (q) => top?.querySelector(q)?.click();

  /* ---------- What he remembers: where you were, how often you came, what he already told you ---------- */
  const KEY = 'patoq-mirza', read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, keep = (q) => { try { localStorage.setItem(KEY, JSON.stringify(q)); } catch { /* storage is off: he meets you for the first time, every time */ } };
  let mem = read(); const before = { ...mem }; if (!mem.off) { mem.n = (mem.n || 0) + (now() - (mem.seen || 0) > 30 * MIN ? 1 : 0); mem.seen = now(); keep(mem); }
  const remember = (edit) => { if (mem.off) return; edit(mem); mem.seen = now(); keep(mem); };
  const forget = () => { mem = { off: true, told: true }; keep(mem); try { for (const k of ['patoq-last', 'patoq-offers']) localStorage.removeItem(k); } catch { /* nothing was kept */ } dispatchEvent(new Event('patoq:forgot')); m.feel('glad', 3000); m.act('hop'); one('forgot', { stay: 6000 }); };

  /* ---------- His words for a moment ---------- */
  const said = {}; let lastTalk = 0, dare = null; // dare: what the next press on him does, because he has just offered it
  function line(name, fill = {}) { const list = WORDS[name] || []; if (!list.length) return ''; const old = said[name] ?? -1, i = list.length > 1 ? (old < 0 ? Math.floor(Math.random() * list.length) : (old + 1) % list.length) : 0; said[name] = i; return list[i][fa() ? 1 : 0].replace(/\{(\w+)\}/g, (_, k) => fill[k] ?? ''); }
  const one = (name, { kind = 'news', fill, keys, stay = 5500 } = {}) => { const ok = m.talk(kind, line(name, fill), { keys, stay }); if (ok) lastTalk = now(); return ok; };
  // On his own: only where his strip of the ground is free, only when nothing else is open
  const room = () => m.wide() && !m.voice && !m.busy && !document.hidden && !document.activeElement?.matches('input, textarea') && !document.querySelector('dialog[open], .bk-menu:not([hidden]), .bk-size:not([hidden])');
  const aside = (name, o = {}, gap = 45e3) => room() && now() - lastTalk > gap && one(name, o);
  function invite(name, label, run, o = {}) { dare = run; if (m.wide()) one(name, { kind: 'offer', stay: 9000, ...o }); else m.cue(label); if (!still) m.act('wave'); setTimeout(() => { if (dare === run) { dare = null; m.cue(''); } }, 14e3); }

  /* ---------- What the page can do: on the first page, one thing at a time ---------- */
  const SEEN = 'patoq-offers', dark = () => PAGE.dataset.theme !== 'day', reads = (l) => (navigator.languages || []).some((q) => q.startsWith(l));
  let known = []; try { known = JSON.parse(localStorage.getItem(SEEN)) || []; } catch { /* storage is off */ }
  const learn = (id) => { if (known.includes(id)) return; known.push(id); try { if (!mem.off) localStorage.setItem(SEEN, JSON.stringify(known)); } catch { /* storage is off */ } };
  const sizes = () => [['small', 'Small', 'کوچیک', '.9rem'], ['medium', 'Medium', 'متوسط', '1.2rem'], ['large', 'Large', 'بزرگ', '1.6rem']].map(([to, en, f, rem]) => { const b = m.key(`<i style="font-size:${rem}">${tr('A', 'آ')}</i><span>${tr(en, f)}</span>`, () => { m.hush(); press(`[data-size-to="${to}"]`); }, 'set'); b.setAttribute('aria-pressed', PAGE.dataset.size === to); return b; });
  const does = (text, run) => m.key(text, () => { m.hush(); run(); });
  const memory = () => mem.off ? [does(tr('Remember again', 'یادت بمونه'), () => { mem = { told: true, n: 1 }; keep(mem); m.feel('glad', 3000); one('remembers'); })] : [does(tr('Forget it', 'فراموش کن'), forget)];
  const OFFERS = [ // [name, his words, the buttons, the button at the top that shines]
    ['scroll', 'offer-scroll', () => [does(tr('Let’s go ↓', 'بریم ↓'), () => document.querySelector('#living-book .part')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }))]],
    ['language', reads('fa') && !fa() ? 'offer-persian' : 'offer-language', () => [does(tr('فارسی', 'English'), () => press('[data-language]'))], '[data-language]'],
    ['light', () => dark() ? 'offer-light' : 'offer-dark', () => [does(dark() ? tr('Make it light', 'روشنش کن') : tr('Make it dark', 'تاریکش کن'), () => press('[data-theme-switch]'))], '[data-theme-switch]'],
    ['size', 'offer-size', sizes, '[data-size-menu]'],
    ['memory', () => mem.off ? 'memory-off' : 'memory', memory],
    ['me', 'offer-me', () => []],
  ];
  if (!fa() && reads('fa')) OFFERS.unshift(...OFFERS.splice(1, 1)); // a Persian reader on an English page hears it first
  if (mem.told) learn('memory'); else { const i = OFFERS.findIndex((q) => q[0] === 'memory'); OFFERS.unshift(...OFFERS.splice(i, 1)); } // the first thing you should know about somebody who remembers
  top?.addEventListener('click', (e) => { for (const [q, id] of [['[data-language]', 'language'], ['[data-theme-switch]', 'light'], ['[data-size-to]', 'size']]) if (e.target.closest(q)) learn(id); }); // you found it yourself: no need to tell you
  function shine(q) { const b = [q, '[data-menu]'].map((s) => top?.querySelector(s)).find((e) => e?.checkVisibility?.()); if (!b) return; b.classList.add('here'); setTimeout(() => b.classList.remove('here'), 2400); }
  function offer([id, words, keys, at]) { learn(id); if (id === 'memory') { mem.told = true; keep(mem); } const ok = m.talk('offer', line(typeof words === 'function' ? words() : words), { keys: keys(), stay: id === 'memory' ? 14e3 : 9000 }); if (!ok) return; lastTalk = now(); if (at) shine(at); m.act(id === 'scroll' && innerWidth > 700 ? 'beckon' : 'hop'); }

  /* ---------- Hello ---------- */
  let greeted = false, soon = 0, turn = 0; const later = (run, ms) => { clearTimeout(soon); soon = setTimeout(run, ms); }, start = () => m.at < .004;
  function hello() {
    if (!start() || m.busy || m.voice) return; const back = before.at && !mem.off && before.at.page !== 'index' ? before.at : null, long = now() - (before.seen || now()) > 10 * DAY;
    if (!greeted) {
      greeted = true;
      if (home) { if (back && pageName(back.page)) { m.act('wave'); one(long ? 'long-time' : 'welcome-back', { kind: 'offer', stay: 9000, fill: { page: pageName(back.page) }, keys: [does(tr('Continue', 'ادامه بدیم'), () => { location.href = back.page + '.html' + (back.id ? '#' + back.id : ''); })] }); } else { m.act('wave'); one('hello', { stay: 5000 }); } return; }
      if (!mem.told) { offer(OFFERS.find((q) => q[0] === 'memory')); return; }
      if (back?.page === page && back.id && back.i > 1) { const go = () => document.getElementById(back.id)?.scrollIntoView({ behavior: still ? 'instant' : 'smooth' }); if (m.wide()) one('here-before', { kind: 'offer', stay: 9000, fill: { part: back.name }, keys: [does(tr('Take me there', 'ببرم اونجا'), go)] }); else invite('here-before', tr('Continue', 'ادامه'), go); return; }
      if (m.wide()) { const joke = JOKES.hello?.[fa() ? 1 : 0]; if (joke) { m.talk('joke', joke, { stay: 6500 }); lastTalk = now(); } } return;
    }
    if (home) { const next = OFFERS.find(([id]) => !known.includes(id)); if (next) offer(next); }
  }

  /* ---------- While you read ---------- */
  let part = '', since = now(), told = new Set(), waved = new Set(), jokeAt = 0, handAt = 0, ended = false;
  const NAMES = () => m.heads; let slowY = scrollY, slowT = now();
  function rest() {
    if (m.playing) return; const y = scrollY, dt = now() - slowT, screens = (y - slowY) / innerHeight; // how fast did you come here?
    if (screens > 4 && dt / screens < 2600) bored('skim'); if (Math.abs(screens) > 1 || dt > 2e4) { slowY = y; slowT = now(); }
    if (start()) { if (!greeted) later(hello, home ? 500 : 1500); else if (home && !m.voice) later(hello, 5000); return; }
    clearTimeout(soon); if (home) return;
    if (m.at > .985) { if (!ended) { ended = true; m.finished?.(); m.feel('glad', 6000); m.act('cheer'); const joke = (JOKES.end || window.JOKES?.any?.end)?.[fa() ? 1 : 0]; if (joke && room()) { m.talk('joke', joke, { stay: 9000 }); lastTalk = now(); } if (!m.wide() && m.game) { dare = theEnd; m.cue(tr('A game?', 'بازی؟')); } } return; }
    if (ended) { ended = false; dare = null; m.cue(''); }
    const id = m.section(), i = NAMES().findIndex((h) => h.id === id); if (id === part) return; part = id; since = now(); clearTimeout(jokeAt); clearTimeout(handAt); if (!id) return;
    remember((q) => { q.at = { page, id, i, name: NAMES()[i]?.name || '' }; }); if (!m.voice) m.hop(1, 6);
    // You stay here a while: a joke of this part, once. You stay longer at a hard place: he raises his hand, once
    jokeAt = setTimeout(() => { if (part !== id || told.has(id) || !JOKES[id] || !room() || now() - lastTalk < 45e3) return; told.add(id); m.talk('joke', JOKES[id][fa() ? 1 : 0], { stay: 6500 }); lastTalk = now(); }, 9000);
    handAt = setTimeout(() => { if (part !== id || waved.has(id) || m.voice || !m.note(id)) return; waved.add(id); m.act('wave'); aside('stuck', { stay: 5000 }); }, 26e3);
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
  function pressed() {
    if (m.playing) return;
    const quick = now() - poked < 6000; pokes = quick ? pokes + 1 : 0; poked = now(); clearTimeout(soon);
    if (dare && !quick) { const run = dare; dare = null; m.cue(''); m.hush(); run(); return; }
    if (m.voice === 'card' && !quick) { m.hush(); return; } const open = m.voice; m.hush();
    if (home && pokes < 6 || home && !quick) { m.act('hop'); offer(OFFERS[turn++ % (OFFERS.length - 1)]); return; }
    const p = pokes % 6;
    if (p === 0 && open !== 'card') { if (ended) { theEnd(); return; } if (m.card()) { m.act('hop'); m.feel('read', 4000); return; } }
    if (p === 1 || p === 0) { const joke = JOKES[part] || JOKES.hello; if (joke) { m.feel('glad', 4000); m.act('lean'); m.talk('card', joke[fa() ? 1 : 0], { stay: 6500 }); return; } }
    if (p === 2) { m.talk('card', m.trick(turn++), { stay: 5000 }); return; }
    if (p === 3) { m.feel('glad', 3500); m.act('no'); one('tickle', { kind: 'card', stay: 5000 }); return; }
    if (p === 4) { m.feel('cross', 5000); m.act('no'); one('enough', { kind: 'card', stay: 5000 }); return; }
    signs.add('pressing'); m.feel('sleepy', 5000); one(m.game ? 'poked-game' : 'enough', { kind: 'card', stay: 9000, keys: m.game ? [does(tr('Play', 'بازی کنیم'), m.game)] : [] });
  }

  /* ---------- What else he notices ---------- */
  let looks = [PAGE.lang, PAGE.dataset.theme, PAGE.dataset.size];
  addEventListener('patoq:change', () => { const next = [PAGE.lang, PAGE.dataset.theme, PAGE.dataset.size], i = next.findIndex((q, k) => q !== looks[k]); looks = next; night(); if (i < 0) return; m.act('hop'); if (i === 1) m.feel(next[1] === 'day' ? 'glad' : 'sleepy', 2500); if (m.wide() || home) setTimeout(() => { if (!m.voice) one(i ? 'to-' + next[i] : 'to-language', { stay: 4500 }); }, 300); if (home) later(hello, 12e3); });
  let copied = 0; document.addEventListener('copy', () => copy()); addEventListener('mirza:copied', () => copy());
  function copy() { if (now() - copied < 4 * MIN) return; copied = now(); m.feel('read', 3000); aside('copied', {}, 0); }
  addEventListener('offline', () => { m.feel('fret', 5000); aside('offline', {}, 0); }); addEventListener('online', () => { m.feel('glad', 4000); aside('online', {}, 0); });
  addEventListener('mirza:feel', (e) => { if (m.playing) return; m.feel(e.detail, 3200); m.act(e.detail === 'fret' ? 'no' : 'hop'); }); // a terminal tells him how it went
  document.querySelector('.bk-head [data-find]')?.addEventListener('click', () => m.feel('read', 2500));
  function night() { const h = new Date().getHours(), late = (h >= 23 || h < 5) && dark(); PAGE.classList.toggle('mz-late', late); return late; }
  if (night() && !home) setTimeout(() => { if (now() - (before.late || 0) > DAY / 2 && aside('late', {}, 0)) { m.act('yawn'); remember((q) => { q.late = now(); }); } }, 8 * MIN);

  m.onlife((what, a, b) => {
    if (what === 'rest') rest(); else if (what === 'press') pressed();
    else if (what === 'hush') { lastTalk = Math.max(lastTalk, now() - 25e3); if (home && start() && a !== 'quiz') later(hello, a === 'news' ? 1200 : 9000); }
    else if (what === 'read' && b === a.all - 1) { m.feel('glad', 1600); m.act('hop'); }
  }); rest();
});
