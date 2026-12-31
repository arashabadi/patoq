// First page: its words, the old addresses, the field, the road, and what Mirza plays on his stage (puppet.js). His voice is in mirza.js
addEventListener('DOMContentLoaded', () => { // the shared script runs first
  'use strict';
  const root = document.querySelector('#home'); if (!root) return;
  const $ = (q, e = root) => e.querySelector(q), $$ = (q, e = root) => [...e.querySelectorAll(q)];
  let lang = window.patoq.lang;
  const html = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Old addresses of the short readings
  const OLD = { life: 'biology_fundamentals.html', reason: 'mathematics_fundamentals.html', make: 'computer_science_fundamentals.html', genomes: 'omics-data.html#genomics', regulation: 'omics-data.html#epigenomics', molecules: 'omics-data.html#proteomics', cells: 'omics-data.html#transcriptomics', structure: 'modeling-simulation.html#molecular-modeling-and-dynamics', systems: 'modeling-simulation.html#systems-biology', evolution: 'modeling-simulation.html#computational-ecology-evolution-and-phylogenetics', engineering: 'specialized-topics.html#genetic-engineering' };
  const moved = () => { const to = OLD[location.hash.replace('#chapter/', '')]; if (to && location.hash.startsWith('#chapter/')) location.replace(to); }; moved(); addEventListener('hashchange', moved);

  function speak() { lang = window.patoq.lang; root.lang = lang; root.dir = lang === 'fa' ? 'rtl' : 'ltr'; }

  /* The field: the questions of the book, and the whole book behind them. The questions load when somebody comes near */
  const fa = () => lang === 'fa', tr = (en, per) => fa() ? per : en, box = $('.seek'), field = $('input', box), list = $('.seek-list', box); let on = -1, asked = '';
  const plain = (s) => s.toLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[\u064b-\u0652]/g, '').replace(/[\u200c؟?!،,.:()«»“”~-]/g, ' ').replace(/\s+/g, ' ').trim();
  const EMPTY = new Set('the and for with what how why does did can are is do my of to in on یه یک از به با رو را که چی چه چرا چطور چجوری آیا این اون توی در برای هر من می یا هم و است هست'.split(' ')), FIRST = ['omics-data.html', 'spatial-python.html#cells-or-animals', 'mathematics_fundamentals.html#signal-and-noise', 'research-directions.html#check-ai'];
  // Words people write that the question itself does not contain
  const ALSO = { 'mathematics_fundamentals.html#many-tests': 'p value pvalue fdr پی ولیو معنی دار', 'mathematics_fundamentals.html#signal-and-noise': 'significant معنی دار تفاوت', 'omics-data.html#transcriptomics': 'bulk rnaseq rna seq deseq2 count بالک', 'single-cell.html#two-days': 'batch effect harmony integration بچ', 'single-cell.html#two-in-one-drop': 'doublet دابلت', 'spatial-intro.html': 'visium xenium merfish cancer tumor سرطان تومور', 'omics-data.html#genomics': 'variant snp cancer واریانت سرطان', 'research-directions.html': 'chatgpt claude gemini چت جی پی تی', 'python-omics.html': 'chatgpt claude', 'spatial-python.html#cells-or-animals': 'replicate sample size تکرار', 'single-cell.html#will-my-laptop-do': 'ram memory laptop لپ تاپ حافظه', 'omics-data.html#metagenomics': 'microbiome میکروبیوم باکتری', 'biology_fundamentals.html': 'start beginner شروع مبتدی', 'terminal.html': 'linux لینوکس' };
  function best(text) {
    const all = plain(text).split(' ').filter(Boolean), some = all.filter((w) => !EMPTY.has(w)), words = some.length ? some : all, Q = window.QUESTIONS.map((q) => [q, plain(q[1] + ' ' + q[2]).split(' '), (ALSO[q[0]] || '').split(' '), plain((window.patoq.PAGES.find((p) => p[0] === q[0].split('#')[0]) || []).slice(1, 3).join(' ')).split(' ')]);
    const has = (l, w) => l.some((x) => x.startsWith(w)), rare = (w) => Math.log(1 + Q.length / (1 + Q.filter((q) => has(q[1], w)).length));
    const hits = Q.map(([q, own, also, page]) => [words.reduce((n, w) => n + rare(w) * (own.includes(w) ? 1.2 : has(own, w) ? 1 : w.length > 1 && has(also, w) ? .9 : has(page, w) ? .5 : 0), 0), q]).filter((h) => h[0] > 0).sort((a, b) => b[0] - a[0]);
    return hits.filter((h) => h[0] >= hits[0][0] * .55).slice(0, 4).map((h) => h[1]);
  }
  const whole = () => { shut(); document.querySelector('.bk-head [data-find]').click(); const i = document.querySelector('.bk-find input'), w = plain(field.value).split(' ').filter((x) => !EMPTY.has(x)).join(' '); i.value = w || field.value; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); };
  function shut() { list.hidden = true; on = -1; }
  async function look() {
    const now = field.value; asked = now; await window.patoq.load('questions').catch(() => 0); if (asked !== field.value || document.activeElement !== field || !window.QUESTIONS) return;
    const real = !!plain(now), hits = real ? best(now) : FIRST.map((a) => window.QUESTIONS.find((q) => q[0] === a)).filter(Boolean); on = -1;
    list.innerHTML = hits.map((q) => `<a href="${q[0]}">${q[fa() ? 2 : 1]}</a>`).join('') + (real ? `<button type="button" class="all">${tr('Search the whole book', 'توی کل کتاب بگرد')}</button>` : `<a class="all" href="learning-map.html">${tr('All the questions', 'همه سوال‌ها')}</a>`); list.hidden = false; const b = $('button', list); if (b) b.onclick = whole;
  }
  const rows = () => [...list.children], go = (i) => { rows()[on]?.classList.remove('on'); on = i; rows()[on]?.classList.add('on'); };
  field.addEventListener('focus', look); field.addEventListener('click', () => { if (list.hidden) look(); }); field.addEventListener('input', look);
  field.addEventListener('keydown', (e) => { if (e.isComposing) return; const n = rows().length; if (e.key === 'Escape') { shut(); e.preventDefault(); } else if (n && !list.hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); go(e.key === 'ArrowDown' ? (on + 1) % n : (on <= 0 ? n : on) - 1); } });
  box.addEventListener('submit', (e) => { e.preventDefault(); if (on >= 0) rows()[on].click(); else if (!plain(field.value)) field.focus(); else if (list.querySelector('a:not(.all)')) list.querySelector('a').click(); else whole(); });
  box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) setTimeout(() => { if (!box.contains(document.activeElement)) shut(); }, 150); });
  function name() { const ask = tr('What do you want to know?', 'دوست داری چی بدونی؟'); field.placeholder = small() ? tr('Ask me', 'سوالت چیه؟') : ask; /* on a small screen his legs hang beside it */ field.setAttribute('aria-label', ask); $('button', box).setAttribute('aria-label', tr('Search', 'جستجو')); shut(); }

  /* Mirza. He sits on the field and reads. That is most of what he does. Now and then he tells what this book is, without a word and with nothing but paper (STORY):
     a question comes, he looks closely, what he writes is wrong, he writes it again and lays the page on the pile for whoever comes next. Then he reads again.
     He listens when somebody writes, answers a press, and goes along beside the road. What he says is in mirza-life.js, how he moves in puppet.js */
  const SHOWS = { cells: 'cell', counting: 'count', chance: 'dice', code: 'type', analysis: 'data', doubt: 'tomato', building: 'build', rest: 'tea' }, LONG = { tea: 7.6, space: 13.9, lens: 6.3, lift: 8.1, dance: 4.6, laugh: 4.8, walk: 4, dice: 4.5, build: 8.3, sign: 6, point: 3, cell: 7.4, count: 12, type: 9, data: 11, tomato: 9, hello: 3.4, notice: 2.7, invite: 4.7, letgo: 4.5, wonder: 5.1, crumple: 4.1, leave: 4.9, stretch: 4.5, read: 8, sleep: 6, tickle: 2.1, boing: 1.7, jump: 2.1, land: 1, insta: 13.3, tube: 11.9, doze: 38, wake: 2.9, tell: 7.3 };
  const STORY = ['wonder', 'lens', 'crumple', 'leave'], ALONE = 150e3; // how long he waits for somebody who does nothing
  // His energy follows the clock of the reader's own device. Nothing is asked or sent, so it also works without the internet. What he wears follows the season (seasons.js)
  const HOURS = [[5, 'night'], [11, 'morning'], [16, 'noon'], [21, 'evening'], [24, 'night']], hour = () => HOURS.find(([h]) => new Date().getHours() < h)[1];
  const DAY = { morning: ['lift', 'stretch', 'tea'], noon: ['type', 'tea', 'data'], evening: ['tea', 'tube', 'dance'], night: ['doze', 'stretch', 'doze'] }; // the larger things beside reading
  const some = (a, b) => a + Math.random() * (b - a); let checks = 0, enough = 3;
  const box_ = $('.stage'), legs = $$('.leg, #rest'), page_ = $('.down'), home_ = { x: 0, y: 0, vx: 0, vy: 0, held: false }; let over_ = false, him = null, scene = '', wait = 0, touched = Date.now(), side = null, falling = 0, shows = 0, hears = false;
  const later = (run, s) => { clearTimeout(wait); wait = setTimeout(run, s * 1000); }, small = () => innerWidth <= 930, ease = (q) => q * q * (3 - 2 * q);
  // The field and Mirza are one thing. While the reader scrolls it glides on one smooth way from the middle of the screen to its place beside the road (on a small
  // screen to the foot of it), and stays there: he on it, and the search always at hand. It never goes up first and down later, so nothing falls
  const bar = field.closest('.seek'), floor_ = $('.stage-floor'); let spoken = 0, q = 0, qv = 0, lifted = 0, gliding = 0, glideAt = 0, stopped = 0;
  const goal_ = () => Math.min(1, Math.max(0, scrollY / (innerHeight * (small() ? .3 : .42))));
  function measure() {
    const head = document.querySelector('.bk-head')?.offsetHeight || 66, W = document.documentElement.clientWidth, H = innerHeight, tall = 415 / 620; html.classList.add('staged');
    // The first screen: he sits at the corner of the field where a line begins, the pages at his outer side, and who we are is written beside him. On a small screen it stands above him
    const who = $('.who'), S = small(), A = { w: Math.min(880, W - (S ? 30 : W * .14)) }; bar.style.width = A.w + 'px'; const high = bar.firstElementChild.offsetHeight, set = (n, v) => html.style.setProperty(n, v.toFixed(0) + 'px'), tall_ = 318 / 620; A.x = (W - A.w) / 2;
    const beside = (s) => s * 470 / 620, sits_ = 326 / 620; A.s = S ? Math.min(A.w * .84, 380) : Math.min(480, (H - head) * .74); const bubble = document.querySelector('.mz-say.on.popup[data-kind="offer"]'); if (bubble) { bubble.style.width = (S ? A.w : A.w - beside(A.s) - 14) + 'px'; spoken = bubble.offsetHeight; } const words = spoken || who.offsetHeight, low = H - high - (S ? 92 : 112); if (S) A.s = Math.max(150, Math.min(A.s, (low - head - words - 30) / sits_));
    const from = $('.open').getBoundingClientRect().top + scrollY; A.y = Math.min(low, S ? Math.max(head + words + A.s * sits_ + 30, from + (H - head) * .56) : from + (H - head) * .6); root.style.setProperty('--y', (A.y - from).toFixed(1) + 'px'); /* his picture (.poster) sits exactly where the living one will */ A.off = (lang === 'fa' ? 1 : -1) * (A.w / 2 - A.s * 252 / 620 - 4); A.up = S ? Math.max(0, A.y - head - A.s * tall_ - 10) : 0;
    set('--legs', A.w / 2 - Math.abs(A.off) + A.s * 134 / 620 + 10); box_.talk = S ? { left: A.x, width: A.w, bottom: A.y - A.s * sits_ - 12, near: lang === 'fa' ? 'right' : 'left', above: true, tail: A.x + A.w / 2 + A.off } : { left: lang === 'fa' ? A.x : A.x + beside(A.s) + 14, width: A.w - beside(A.s) - 14, bottom: A.y - 26, near: lang === 'fa' ? 'right' : 'left', face: A.y - A.s * .24 };
    const B = {}; if (small()) { B.w = Math.min(A.w, 560) * .94; B.x = (W - B.w) / 2; B.y = H - high * B.w / A.w - 12; B.s = Math.min(B.w * .62, H * .2 / tall); } else { B.w = Math.min(A.w * .8, W * .37); B.s = Math.min(B.w * 1.04, (H - head) * .62 / tall); const all = B.s * tall + high * B.w / A.w; B.x = lang === 'fa' ? W * .045 : W - W * .045 - B.w; B.y = head + (H - head - all) / 2 + B.s * tall; }
    side = { A, B, big: Math.max(A.s, B.s), H }; box_.style.width = side.big + 'px'; box_.style.height = side.big * 560 / 620 + 'px'; q = goal_(); put_(); him?.size();
  }
  function put_() { // only numbers that are known already: it runs in every frame of the glide
    if (!side) return; const { A, B, big, H } = side, e = ease(q), m = (n) => A[n] + (B[n] - A[n]) * e, w = m('w'), x = m('x'), y = m('y') - Math.sin(e * Math.PI) * (small() ? 0 : Math.min(26, Math.max(0, B.y - A.y) * .28)) /* a small arc, but never up first */ - A.up * lifted * (1 - e), s = m('s'), left = x + w / 2 + A.off * (1 - e) - s / 2 + home_.x, top = y + 3 - s * (560 - 62) / 620 + home_.y;
    bar.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(w / A.w).toFixed(4)})`; box_.style.transform = `translate3d(${left.toFixed(1)}px,${top.toFixed(1)}px,0) scale(${(s / big).toFixed(4)})`; box_.place = { left, top, width: s, height: s * 560 / 620, bottom: top + s * 560 / 620 };
    floor_.style.transform = `translate3d(0,${(y - s * .62).toFixed(1)}px,0)`; floor_.style.opacity = small() ? Math.min(1, q * 9).toFixed(2) : 0; if (him) { him.pileAt = Math.max(0, 1 - q * 5); him.side = lang === 'fa' ? 1 : -1; him.dir = q < .5 || small() ? him.side : -him.side; /* he looks to where the words are */ } html.classList.toggle('docked', q > .6); html.classList.toggle('on-road', q > .03); dispatchEvent(new Event('patoq:moved'));
  }
  function glide(t) { // it follows the scrolling a little softly, so that a hard turn of the wheel does not tear it along
    gliding = 0; const dt = Math.min(.04, (t - glideAt) / 1000 || .016); glideAt = t; const to = goal_(), was = q; if (still) q = to; else { qv += ((to - q) * 95 - qv * 19.5) * dt; q = Math.min(1, Math.max(0, q + qv * dt)); if (q === 0 || q === 1) qv = 0; } if (Math.abs(to - q) < .0008 && Math.abs(qv) < .004) { q = to; qv = 0; } const up = hears && small() && !scene ? 1 : 0; lifted = still || Math.abs(up - lifted) < .004 ? up : lifted + (up - lifted) * (1 - Math.exp(-dt * 9)); put_();
    if (him && !still && !home_.held) { const v = (q - was) / dt; him.lean((small() ? .3 : lang === 'fa' ? -1 : 1) * v * .5); if (Math.abs(v) > .12) { stopped = 0; if (him.act !== 'ride' && him.act !== 'hang') { clearTimeout(wait); him.play('ride'); } } else if (him.act === 'ride' && ++stopped > 5) { stopped = 0; perform(); } }
    if (q !== to || qv || lifted !== up || him?.act === 'ride') go_();
  }
  const go_ = () => { if (!gliding) { if (performance.now() - glideAt > 80) glideAt = performance.now() - 16; gliding = requestAnimationFrame(glide); } };
  function play(names, then) { // one after the other, and then on with his life
    const [name, ...rest] = names; if (!name) { then(); return; } him.play(name); if (name === 'leave') later(() => { him.pile = Math.min(11, him.pile + 1); later(() => play(rest, then), LONG.leave - 3.25); }, 3.25); else if (name === 'letgo') later(() => { page_.classList.add('on'); later(() => play(rest, then), LONG.letgo - 1.9); }, 1.9); else later(() => play(rest, then), LONG[name]);
  }
  const night = () => { him.sky = hour(); him.season = window.SEASONS.now(); him.tire(him.sky === 'night' ? 1 : 0); }, dozing = () => him.act === 'doze' || him.act === 'sleep', off = () => him.act === 'insta' || him.act === 'tube', sleepy = () => window.patoq.choice('sleep') === 'asleep';
  // He wants to read. But every few seconds his telephone calls: one glance, or he is lost in it. How long he reads and how long he looks is never the same. After a few times comes one larger thing
  function life(first = 0) {
    if (!him || scene || hears || home_.held) return; night(); if (sleepy()) { him.play('doze'); return; } him.play('sit'); if (still) return;
    later(() => { if (checks++ < enough) { peek(); return; } checks = 0; enough = 2 + Math.floor(Math.random() * 4); const own = DAY[hour()], n = shows++; play(n % 2 ? [own[(n >> 1) % 3]] : n % 4 ? ['tube'] : STORY, () => life(some(7, 12))); }, first || some(3, 9));
  }
  function peek() { // a glance (3 seconds), a while, or so long that he starts up
    const r = Math.random(), hold = r < .45 ? some(2.2, 3.6) : r < .8 ? some(4.5, 7) : 0; him.play('insta'); if (!hold) { later(() => life(), LONG.insta); return; } later(() => { him.skip(10.9); later(() => life(), 1.3); }, hold);
  }
  // Somebody touches him, or goes past him with the pointer. Asleep, he starts up, and the first thing he does is look at his telephone. With the telephone in his hand he is caught
  function stir() { if (!him || still || scene || hears || home_.held) return false; if (dozing()) { if (sleepy()) return true; play(['wake', 'insta'], life); return true; } if (off()) { const t = him.act === 'insta' ? 9.3 : 9; if (him.time > 1.4 && him.time < t) { const left = LONG[him.act] - t; him.skip(t); later(() => life(), left); } return true; } return false; }
  // Every time somebody comes in he says himself what this book is, and what you can do now. The words are in his bubble (intro in mirza-life.js): they light up when he begins
  const say = () => dispatchEvent(new Event('patoq:says')); addEventListener('patoq:intro', () => measure());
  const arrive = () => { night(); if (sleepy()) { him.play('doze'); page_.classList.add('on'); return; } if (still) { him.play('sit'); say(); page_.classList.add('on'); return; } say(); play(['tell'], () => { him.play('sit'); later(() => play(['letgo'], () => life(6)), 3.5); }); }; // then a page falls down to where the road begins
  function follow() { // which step the reader is at
    go_(); let now = ''; for (const l of legs) if (l.getBoundingClientRect().top < innerHeight * (small() ? .34 : .56)) now = l.id; if (scrollY < innerHeight * .12) now = ''; else now ||= 'way'; if (now === scene) return; scene = now; dispatchEvent(new CustomEvent('patoq:step', { detail: now })); if (him && him.act !== 'ride' && !home_.held) perform();
  }
  function perform() { // at every step of the road he shows once what it is about, and is quiet again
    clearTimeout(wait); if (!scene) { life(20); return; } if (!SHOWS[scene]) { him.play('stand'); return; } him.play(SHOWS[scene]); later(() => him.play('stand'), LONG[SHOWS[scene]]);
  }
  setInterval(() => { if (!him || still || him.resting || document.hidden || Date.now() - touched < ALONE) return; if (!dozing()) { clearTimeout(wait); him.play(scene ? 'sleep' : 'doze'); } else if (Date.now() - touched > ALONE + 40e3) him.stop(); }, 10e3); // nobody is here any more: he falls asleep, and then nothing runs
  for (const n of ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart']) addEventListener(n, () => { const slept = Date.now() - touched > ALONE; touched = Date.now(); if (!him) return; if (him.resting && !document.hidden) him.start(); if (slept && dozing() && !sleepy()) { if (scene) him.play('stand'); else if (!stir()) life(20); } }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (him) document.hidden ? him.stop() : him.start(); }); addEventListener('resize', () => { measure(); follow(); });
  addEventListener('pointermove', (e) => { if (!him || e.pointerType !== 'mouse' || !side) return; const r = box_.place, x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height * .62, far = Math.hypot(x, y) / r.width; him.look(x / (r.width * .8), y / (r.width * .6), far < .75 ? 1 : 0); const now = far < .24; if (now && !over_ && !stir() && !scene && him.act === 'sit') him.feel('glad', 1500); over_ = now; }, { passive: true });
  // What he plays when mirza-life.js or a hand asks for it
  const back = () => { if (hears) him.play('listen'); else if (scene) him.play('stand'); else life(24); };
  addEventListener('patoq:play', ({ detail }) => { if (him && !home_.held && !stir() && !(scene && !['tickle', 'boing', 'laugh', 'jump'].includes(detail))) play([detail], back); }); addEventListener('patoq:choice', ({ detail: { what, to } }) => { if (what === 'season' && him) night(); if (what === 'sleep' && him && !scene) { clearTimeout(wait); if (to === 'asleep') him.play('doze'); else play(['wake'], life); } });
  // Take him with the mouse or a finger, carry him about and let go: he falls back to his place, bounces, and shakes himself
  addEventListener('patoq:lift', ({ detail: { phase, dx, dy, vx, vy } }) => {
    if (!him) return; cancelAnimationFrame(falling); if (phase === 'move') { if (!home_.held) { home_.held = true; clearTimeout(wait); him.play('hang'); } home_.x = dx; home_.y = dy; put_(); return; }
    home_.held = false; home_.vx = vx; home_.vy = vy; let t0 = performance.now(), hits = 0; const drop = (t) => { const dt = Math.min(.03, (t - t0) / 1000); t0 = t; if (hits < 3) { home_.vy += 3000 * dt; home_.x += home_.vx * dt; home_.y += home_.vy * dt; const r = box_.place.left, w_ = box_.place.width; if (r < -w_ * .3 || r > innerWidth - w_ * .7) { home_.vx *= -.6; home_.x -= home_.vx * dt * -2; } if (home_.y >= 0 && home_.vy > 0) { home_.y = 0; hits++; home_.vy *= -.34; home_.vx *= .4; if (hits === 1) { him.play('land'); dispatchEvent(new Event('patoq:landed')); } if (Math.abs(home_.vy) < 120) hits = 3; } } else { home_.y = 0; home_.x *= Math.exp(-dt * 5); if (Math.abs(home_.x) < 1.5) { home_.x = 0; put_(); back(); dispatchEvent(new Event('scroll')); return; } if (him.act !== 'walk' && Math.abs(home_.x) > 30) him.play('walk'); } put_(); falling = requestAnimationFrame(drop); }; falling = requestAnimationFrame(drop);
  });
  // He takes part in the search: he puts the book away and listens. When you stop writing he shows what the question is about (reactions.json), once for each subject
  let thought = 0, about = ''; const reaction = (q) => window.REACTIONS?.[q[0].replace('.html', '')] || window.REACTIONS?.[q[0].split('.html')[0]];
  function hear() { hears = true; window.mirza?.hush('offer'); html.classList.toggle('asking', small()); go_(); if (!him || home_.held) return; clearTimeout(wait); if (him.act !== 'listen' && him.act !== 'ride') him.play('listen'); }
  const knees = () => him?.knees(document.activeElement === field || !!field.value); for (const n of ['focus', 'blur', 'input']) field.addEventListener(n, () => setTimeout(knees)); // nobody writes under his feet
  field.addEventListener('focus', hear); field.addEventListener('blur', () => { clearTimeout(thought); thought = setTimeout(() => { hears = false; html.classList.remove('asking'); go_(); about = ''; if (him && !home_.held && him.act === 'listen') back(); }, 1800); });
  field.addEventListener('input', () => { clearTimeout(thought); if (him && about === '') hear(); thought = setTimeout(() => {
    if (!him || home_.held || document.activeElement !== field) return; const q = plain(field.value).length > 1 && window.QUESTIONS ? best(field.value)[0] : null, to = q ? q[0] : ''; if (to === about) return; about = to; if (to) play([reaction(q) || 'wonder'], () => { him.play('listen', 'glad'); }); else { hear(); if (plain(field.value).length > 2) him.feel('fret', 3500); }
  }, 900); });
  html.classList.add('home-top'); measure(); document.fonts?.ready.then(measure); addEventListener('patoq:change', () => setTimeout(measure, 60)); addEventListener('patoq:choice', () => setTimeout(measure, 60));
  // He has come in as a picture (.poster in home.css). The living one takes over when that one sits, and not before
  const poster = $('.poster'), seated = () => still || !poster ? Promise.resolve() : Promise.race([new Promise((ok) => { const look_ = () => poster.classList.contains('in') ? setTimeout(ok, Math.max(0, 1530 - (poster.getAnimations?.()[0]?.currentTime ?? 1530))) : setTimeout(look_, 60); look_(); }), new Promise((ok) => setTimeout(ok, 3000))]);
  const calm_ = () => new Promise((ok) => requestAnimationFrame(() => setTimeout(ok, 60))); // his words are on the screen before the paper is made
  calm_().then(() => Promise.all([window.patoq.load('puppet'), window.patoq.load('puppet-paper')])).then(() => window.PUPPET.paper(window.PUPPET_PAPER, window.PATOQ_ROOT)).catch(() => 0 /* then he makes his paper himself */).then(seated).then(() => { him = window.PUPPET($('canvas', box_), { w: 620, h: 560, act: 'tell' }); him.table = 0; him.pile = 5; window.PAPER.dress($('.fallen', page_)); measure(); box_.classList.add('on'); if (!document.hidden) him.start(); follow(); if (scene) { page_.classList.add('on'); perform(); } else arrive(); dispatchEvent(new CustomEvent('patoq:stage', { detail: him })); }).catch(() => { say(); page_.classList.add('on'); } /* the words and the road are complete without him */);

  /* The road: the gold goes down with the reader, and a lesson that is done wears its seal */
  const way = $('.road-way'), stops = $$('.road-stop'); let due = 0;
  const gone = () => { due = 0; const r = way.getBoundingClientRect(), at = innerHeight * .62; way.style.setProperty('--gone', still ? 1 : Math.min(1, Math.max(0, (at - r.top - 40) / (r.height - 40)))); stops.forEach((s) => s.classList.toggle('gone', still || s.getBoundingClientRect().top < at)); follow(); };
  for (const e of ['scroll', 'resize']) addEventListener(e, () => { due ||= requestAnimationFrame(gone); }, { passive: true }); gone();
  const seals = window.PROGRESS?.get().seals || []; for (const a of $$('.leg .rest a')) if (seals.includes(a.getAttribute('href').split('/').pop().replace('.html', ''))) $$('b > span', a).forEach((b) => b.insertAdjacentHTML('beforeend', window.SEAL));

  addEventListener('patoq:change', () => { speak(); name(); measure(); }); speak(); name();
});
