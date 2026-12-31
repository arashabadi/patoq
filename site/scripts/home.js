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
  function name() { field.placeholder = tr('What do you want to know?', 'دوست داری چی بدونی؟'); field.setAttribute('aria-label', field.placeholder); $('button', box).setAttribute('aria-label', tr('Search', 'جستجو')); shut(); }

  /* Mirza. In the first screen the field is his stage: he stands on it, tells what this is, offers the way, and can be played with. Then he jumps down
     and stands beside the road, and shows what each step is about. What he says is in mirza-life.js, how he moves in puppet.js */
  const SHOWS = { cells: 'cell', counting: 'count', chance: 'dice', code: 'type', analysis: 'data', doubt: 'tomato', building: 'build', rest: 'tea' }, LONG = { tea: 7.6, space: 13.9, lens: 6.3, lift: 8.1, dance: 4.6, laugh: 4.8, walk: 4, dice: 4.5, build: 8.3, sign: 6, point: 3, cell: 7.4, hello: 3.4 }, MOODS = ['calm', 'glad', 'calm', 'think', 'wink'];
  const box_ = $('.stage'), legs = $$('.leg, #rest'), home_ = { x: 0, y: 0, vx: 0, vy: 0, held: false }; let him = null, scene = '', wait = 0, list_ = [], busy = 0, touched = Date.now(), side = null, falling = 0, shows = 0;
  const later = (run, s) => { clearTimeout(wait); wait = setTimeout(run, s * 1000); }, small = () => innerWidth <= 930, ease = (q) => q * q * (3 - 2 * q), up = () => scrollY < innerHeight * .3;
  // The field and Mirza are one thing. While the reader scrolls it glides on one smooth way from the middle of the screen to its place beside the road (on a small
  // screen to the foot of it), and stays there: he on it, and the search always at hand. It never goes up first and down later, so nothing falls
  const bar = field.closest('.seek'), floor_ = $('.stage-floor'); let q = 0, qv = 0, gliding = 0, glideAt = 0, stopped = 0;
  const goal_ = () => Math.min(1, Math.max(0, scrollY / (innerHeight * (small() ? .3 : .42))));
  function measure() {
    const head = document.querySelector('.bk-head')?.offsetHeight || 66, W = document.documentElement.clientWidth, H = innerHeight, tall = 415 / 620; html.classList.add('staged');
    const A = { w: Math.min(752, W - (small() ? 30 : W * .12)) }; bar.style.width = A.w + 'px'; const high = bar.firstElementChild.offsetHeight; A.x = (W - A.w) / 2; A.y = head + (H - head) * (small() ? .52 : .6); A.s = Math.min(A.w * (small() ? 1.1 : .98), (A.y - head - (small() ? 100 : 120)) / tall);
    const B = {}; if (small()) { B.w = Math.min(A.w, 560) * .94; B.x = (W - B.w) / 2; B.y = H - high * B.w / A.w - 12; B.s = Math.min(B.w * .62, H * .2 / tall); } else { B.w = Math.min(A.w * .8, W * .37); B.s = Math.min(B.w * 1.04, (H - head) * .62 / tall); const all = B.s * tall + high * B.w / A.w; B.x = lang === 'fa' ? W * .045 : W - W * .045 - B.w; B.y = head + (H - head - all) / 2 + B.s * tall; }
    side = { A, B, big: Math.max(A.s, B.s), H }; box_.style.width = side.big + 'px'; box_.style.height = side.big * 560 / 620 + 'px'; q = goal_(); put_(); him?.size();
  }
  function put_() { // only numbers that are known already: it runs in every frame of the glide
    if (!side) return; const { A, B, big, H } = side, e = ease(q), m = (n) => A[n] + (B[n] - A[n]) * e, w = m('w'), x = m('x'), y = m('y') - Math.sin(e * Math.PI) * (small() ? 0 : 26), s = m('s'), left = x + w / 2 - s / 2 + home_.x, top = y + 3 - s * (560 - 62) / 620 + home_.y;
    bar.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(w / A.w).toFixed(4)})`; box_.style.transform = `translate3d(${left.toFixed(1)}px,${top.toFixed(1)}px,0) scale(${(s / big).toFixed(4)})`; box_.place = { left, top, width: s, height: s * 560 / 620, bottom: top + s * 560 / 620 };
    floor_.style.transform = `translate3d(0,${(y - s * .62).toFixed(1)}px,0)`; floor_.style.opacity = small() ? Math.min(1, q * 9).toFixed(2) : 0; html.classList.toggle('docked', q > .6); html.classList.toggle('on-road', q > .03); dispatchEvent(new Event('patoq:moved'));
  }
  function glide(t) { // it follows the scrolling a little softly, so that a hard turn of the wheel does not tear it along
    gliding = 0; const dt = Math.min(.04, (t - glideAt) / 1000 || .016); glideAt = t; const to = goal_(), was = q; if (still) q = to; else { qv += ((to - q) * 95 - qv * 19.5) * dt; q = Math.min(1, Math.max(0, q + qv * dt)); if (q === 0 || q === 1) qv = 0; } if (Math.abs(to - q) < .0008 && Math.abs(qv) < .004) { q = to; qv = 0; } put_();
    if (him && !still && !home_.held) { const v = (q - was) / dt; him.lean((small() ? .5 : lang === 'fa' ? -1 : 1) * v * .8); if (Math.abs(v) > .12) { stopped = 0; if (him.act !== 'surf' && him.act !== 'hang') { clearTimeout(wait); him.play('surf'); } } else if (him.act === 'surf' && ++stopped > 5) { stopped = 0; perform(); } }
    if (q !== to || qv || him?.act === 'surf') go_();
  }
  const go_ = () => { if (!gliding) { if (performance.now() - glideAt > 80) glideAt = performance.now() - 16; gliding = requestAnimationFrame(glide); } };
  function idle() { // one short piece, a rest, the next piece. Now and then he holds up the sign with the way down. After a minute without a reader he falls asleep, and then nothing runs
    if (!him || scene || home_.held) return; if ((Date.now() - touched) / 1000 > 60) { him.play('sleep'); later(() => him.stop(), 40); return; } if (window.patoq.choice('sleep') === 'asleep') { him.play('sleep'); return; }
    if (busy > Date.now()) { later(idle, 2); return; } if (!list_.length) list_ = ['space', 'tea', 'lift', 'lens', 'dance', 'laugh', 'walk', 'dice'].map((n) => [Math.random(), n]).sort((a, b) => a[0] - b[0]).map((n) => n[1]);
    const next = shows++ % 3 === 1 ? 'sign' : list_.pop(); him.play(next); later(() => { him.play('stand', MOODS[Math.floor(Math.random() * MOODS.length)]); later(idle, 3 + Math.random() * 3); }, LONG[next]);
  }
  function follow() { // which step the reader is at
    go_(); let now = ''; for (const l of legs) if (l.getBoundingClientRect().top < innerHeight * (small() ? .34 : .56)) now = l.id; if (scrollY < innerHeight * .12) now = ''; else now ||= 'way'; if (now === scene) return; scene = now; busy = 0; if (him && him.act !== 'surf' && !home_.held) perform();
  }
  function perform() { // what belongs to this place. While the ground glides he only keeps his balance
    clearTimeout(wait); if (!scene) { him.play('stand', 'glad'); later(idle, 4); return; } him.play(SHOWS[scene] || 'stand'); const stay = () => { if (Date.now() - touched > 75e3) { him.play('sleep'); later(() => him.stop(), 40); } else later(stay, 10); }; later(stay, 75);
  }
  for (const n of ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart']) addEventListener(n, () => { const slept = Date.now() - touched > 60e3; touched = Date.now(); if (!him) return; if (him.resting && !document.hidden) him.start(); if (slept && him.act === 'sleep' && window.patoq.choice('sleep') !== 'asleep') { him.play(SHOWS[scene] || 'jump'); if (!scene) later(idle, 5); } }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (him) document.hidden ? him.stop() : him.start(); }); addEventListener('resize', () => { measure(); follow(); });
  addEventListener('pointermove', (e) => { if (!him || e.pointerType !== 'mouse' || !side) return; const r = box_.place; him.look((e.clientX - r.left - r.width / 2) / (innerWidth * .5), (e.clientY - r.top - r.height * .55) / (innerHeight * .5)); }, { passive: true });
  // What he plays when mirza-life.js or a hand asks for it
  const play = (name) => { if (!him || (scene && !['tickle', 'boing', 'laugh', 'jump'].includes(name))) return; busy = Date.now() + 1000 * (LONG[name] || 3); him.play(name); later(() => { if (scene) him.play(SHOWS[scene] || 'stand'); else { him.play('stand', 'glad'); later(idle, 4); } }, LONG[name] || (PIECES[name] ?? 2.2)); }, PIECES = { tickle: 2.1, boing: 1.7, jump: 2.1, land: 1 };
  addEventListener('patoq:play', ({ detail }) => play(detail));
  // Take him with the mouse or a finger, carry him about and let go: he falls back to his place, bounces, and shakes himself
  addEventListener('patoq:lift', ({ detail: { phase, dx, dy, vx, vy } }) => {
    if (!him) return; cancelAnimationFrame(falling); if (phase === 'move') { if (!home_.held) { home_.held = true; clearTimeout(wait); him.play('hang'); } home_.x = dx; home_.y = dy; put_(); return; }
    home_.held = false; home_.vx = vx; home_.vy = vy; let t0 = performance.now(), hits = 0; const drop = (t) => { const dt = Math.min(.03, (t - t0) / 1000); t0 = t; if (hits < 3) { home_.vy += 3000 * dt; home_.x += home_.vx * dt; home_.y += home_.vy * dt; const r = box_.place.left, w_ = box_.place.width; if (r < -w_ * .3 || r > innerWidth - w_ * .7) { home_.vx *= -.6; home_.x -= home_.vx * dt * -2; } if (home_.y >= 0 && home_.vy > 0) { home_.y = 0; hits++; home_.vy *= -.34; home_.vx *= .4; if (hits === 1) { him.play('land'); dispatchEvent(new Event('patoq:landed')); } if (Math.abs(home_.vy) < 120) hits = 3; } } else { home_.y = 0; home_.x *= Math.exp(-dt * 5); if (Math.abs(home_.x) < 1.5) { home_.x = 0; put_(); if (scene) him.play(SHOWS[scene] || 'stand'); else { him.play('stand', 'wink'); later(idle, 5); } dispatchEvent(new Event('scroll')); return; } if (him.act !== 'walk' && Math.abs(home_.x) > 30) him.play('walk'); } put_(); falling = requestAnimationFrame(drop); }; falling = requestAnimationFrame(drop);
  });
  // He takes part in the search: he looks at what you write, is glad when there is an answer, and worries when there is none
  const react = (face, s = 3) => { if (!him || home_.held) return; if (scene) { him.feel(face, s * 1000); return; } busy = Date.now() + 6000; if (him.act !== 'stand') him.play('stand', face); else him.feel(face, s * 1000); him.look(0, 1); later(idle, 8); };
  let thought = 0; field.addEventListener('focus', () => { busy = Date.now() + 7000; him && !scene && him.play('point'); later(() => { him?.play('stand'); later(idle, 6); }, 2.4); }); field.addEventListener('input', () => { react('think', 2); clearTimeout(thought); thought = setTimeout(() => react(!plain(field.value) ? 'calm' : list.querySelector('a:not(.all)') ? 'glad' : 'fret', 4), 700); });
  html.classList.add('home-top'); measure(); document.fonts?.ready.then(measure); addEventListener('patoq:change', () => { measure(); setTimeout(measure, 60); }); addEventListener('patoq:choice', () => setTimeout(measure, 60));
  window.patoq.load('puppet').then(() => { him = window.PUPPET($('canvas', box_), { w: 620, h: 560 }); him.table = 0; measure(); box_.classList.add('on'); if (!document.hidden) him.start(); follow(); if (scene) perform(); else { him.play('hello'); later(idle, 14); } dispatchEvent(new CustomEvent('patoq:stage', { detail: him })); }).catch(() => { /* the words and the road are complete without him */ });

  /* The road: the gold goes down with the reader, and a lesson that is done wears its seal */
  const way = $('.road-way'), stops = $$('.road-stop'); let due = 0;
  const gone = () => { due = 0; const r = way.getBoundingClientRect(), at = innerHeight * .62; way.style.setProperty('--gone', still ? 1 : Math.min(1, Math.max(0, (at - r.top - 40) / (r.height - 40)))); stops.forEach((s) => s.classList.toggle('gone', still || s.getBoundingClientRect().top < at)); follow(); };
  for (const e of ['scroll', 'resize']) addEventListener(e, () => { due ||= requestAnimationFrame(gone); }, { passive: true }); gone();
  const seals = window.PROGRESS?.get().seals || []; for (const a of $$('.leg .rest a')) if (seals.includes(a.getAttribute('href').split('/').pop().replace('.html', ''))) $$('b > span', a).forEach((b) => b.insertAdjacentHTML('beforeend', window.SEAL));

  addEventListener('patoq:change', () => { speak(); name(); }); speak(); name();
});
