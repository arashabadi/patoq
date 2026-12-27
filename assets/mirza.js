// Mirza and his one line. The ground at the bottom never leaves: it shows how much of the page is left.
// He stands on it beside the mark of the part you are reading. While you scroll he stays where he is; when you stop in another part, he walks there once. The tip of a picture stands under the picture (lesson.js).
// Click him for a trick and a short briefing (brief.js), drag him to throw him, or play his games (games.js). Nothing here blocks scrolling.
addEventListener('DOMContentLoaded', () => {
  'use strict';
  const book = document.querySelector('#living-book'); if (!book || !window.patoq) return;
  const home = book.querySelector('#home'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, fa = () => window.patoq.lang === 'fa', tr = (en, f) => fa() ? f : en;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, num = (n) => fa() ? n.toLocaleString('fa-IR') : String(n), any = (a) => a[Math.floor(Math.random() * a.length)];
  const BODY = `<svg viewBox="0 0 44 50" aria-hidden="true"><g class="body"><g stroke="currentColor" stroke-width="3.6" stroke-linecap="round" fill="none"><path class="leg"/><path class="leg"/></g><path d="M22 12V6" stroke="currentColor" stroke-width="2.2"/><circle cx="22" cy="4.4" r="3" fill="currentColor"/><rect x="7" y="11" width="30" height="26" rx="7" fill="var(--mirza)"/><rect x="11.5" y="14.5" width="21" height="10.5" rx="5.25" fill="#10171c"/><g class="eyes" fill="#f4efe6"><rect x="17.6" y="17.2" width="2.9" height="5.2" rx="1.45"/><rect x="25.5" y="17.2" width="2.9" height="5.2" rx="1.45"/></g><g class="vr"><rect x="8.6" y="13.2" width="26.8" height="12.6" rx="5" fill="#20262b" stroke="#f4efe6" stroke-width="1.8"/><path d="M12.6 17.2h10" stroke="#69d3cb" stroke-width="2" stroke-linecap="round"/></g><path class="lip" d="M22 27.2C18.5 24.6 13.5 26.4 11 29.6 9 32.2 5.4 32.4 3 30.4 4.4 35.6 9.6 37.2 14 35.8 17.4 34.8 20.4 33 22 31 23.6 33 26.6 34.8 30 35.8 34.4 37.2 39.6 35.6 41 30.4 38.6 32.4 35 32.2 33 29.6 30.5 26.4 25.5 24.6 22 27.2Z" fill="#f4efe6" stroke="#10171c" stroke-width=".8"/></g></svg>`;

  /* ---------- The ground ---------- */
  const ground = document.createElement('div'), hero = document.createElement('button'), say = document.createElement('div');
  ground.className = 'ground'; ground.innerHTML = '<div class="soil" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div><p><button type="button"></button><span></span></p>';
  hero.type = 'button'; hero.className = 'mz'; hero.innerHTML = BODY; say.className = 'mz-say'; say.innerHTML = '<p role="status"></p><div></div>';
  document.body.append(ground, hero, say); if (home) hero.hidden = true;
  const soil = ground.firstChild, wet = soil.querySelector('i'), marks = soil.querySelector('b'), where = ground.querySelector('button'), left = ground.querySelector('span'), words = say.firstChild, picks = say.lastChild, legs = hero.querySelectorAll('.leg'), body = hero.querySelector('.body');
  where.onclick = () => document.querySelector('.bk-head [data-contents]')?.click();
  const topics = [...book.querySelectorAll('.scene, .bench')].map((box) => ({ box, steps: [...box.querySelectorAll('.step')] })).filter((t) => t.steps.length);
  const idOf = (h) => h?.closest('section[id]')?.id || h?.id || ''; // Quarto puts the name on the section around the heading
  const parts = () => [...book.querySelectorAll('h2')].filter((h) => !h.closest('dialog, details') && h.getClientRects().length);
  // Everything here is measured once and kept. Asking the browser for sizes in every frame makes fast scrolling stutter
  let heads = [], title = '', lane = 0, W = 0, H = 0, floor = 0, long = 1, size = 46;
  const nameOf = (h) => h?.innerText.replace(/\s*v?[\d۰-۹]+(\.[\d۰-۹]+){2}$/, '').trim() || '';
  let sizes = null; // the size of his words, until they change
  function measure() {
    W = document.documentElement.clientWidth; H = innerHeight; { const s = soil.getBoundingClientRect(); floor = s.bottom - 2; lane = ground.offsetHeight - (ground.getBoundingClientRect().bottom - s.top); } title = nameOf(book.querySelector('h1')); sizes = null; lay(); long = Math.max(1, document.documentElement.scrollHeight - H); size = hero.offsetWidth || 46;
    heads = parts().map((h) => { const y = h.getBoundingClientRect().top + scrollY; return [clamp((y - H * .6) / long), h, nameOf(h), idOf(h), y]; }); let near = -1; const big = heads.filter(([, h]) => h.closest('.part')), show = big.length > 2 ? big : heads; marks.innerHTML = show.filter(([p]) => { if (p - near < .02 || p > .985) return false; near = p; return true; }).map(([p]) => `<s style="inset-inline-start:${(p * 100).toFixed(2)}%"></s>`).join('');
    arrive();
  }

  /* ---------- Where he belongs: on the ground, at the mark of the part you are reading ---------- */
  // On a phone he waits at the start of the line, so that his words have room beside him
  const mark = (p) => { if (p > .985) return 1; let a = 0; for (const [q] of heads) if (q <= p + .004) a = Math.max(a, q); return a; };
  const spot = () => { const p = W < 900 ? 0 : mark(clamp(scrollY / long)); return { x: mix(size / 2 + 6, W - size / 2 - 22, fa() ? 1 - p : p) + (fa() ? 16 * (1 - p) : 0), y: floor }; };
  // The step of a picture that is on the screen now, for his briefing
  function reading() {
    const head = parseFloat(getComputedStyle(document.body).paddingTop) || 70;
    for (const t of topics) { const b = t.box.getBoundingClientRect(); if (b.top < floor - 60 && b.bottom > head + H * .4) return { t, i: window.readingStep(t.steps) }; } return null;
  }

  /* ---------- How he moves ---------- */
  const me = { x: 0, y: 0, face: 1, step: 0, held: false, fall: null, game: false }; let frame = 0, last = 0, ready = false;
  // Where he should be and what he should say are only asked when the page stands still
  let goal = null, resting = 0; const settle = () => { clearTimeout(resting); resting = setTimeout(arrive, 160); };
  function arrive() { goal = spot(); if (!home && !me.game && !me.held && !me.fall) speak(); wake(); }
  function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } }
  function pose(moving, air) {
    legs.forEach((l, i) => { const a = me.step + i * Math.PI, hx = i ? 27.5 : 16.5, on = moving && !air; l.setAttribute('d', `M${hx} 34L${(hx + (air ? (i ? 4 : -4) : on ? Math.sin(a) * 6 : 0)).toFixed(1)} ${(47.4 - (air ? 3 : on ? Math.max(0, Math.cos(a)) * 5 : 0)).toFixed(1)}`); });
    hero.style.transform = `translate3d(${(me.x - size / 2).toFixed(1)}px,${(me.y - size * 1.115).toFixed(1)}px,0)`; body.style.scale = `${me.face} 1`;
  }
  function tick(now) {
    frame = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; let busy = false; bar(); if (home && !me.game) return; const to = goal || (goal = spot()), x0 = me.x;
    if (me.held || me.game) { /* a hand or the game moves him */ }
    else if (me.fall) { const v = me.fall; v.y += 2300 * dt; me.x = clamp(me.x + v.x * dt, size / 2, W - size / 2); if (me.x <= size / 2 || me.x >= W - size / 2) v.x *= -.7; me.y += v.y * dt; busy = true; if (me.y >= floor) { me.y = floor; if (v.y > 260) { v.y *= -.45; v.x *= .7; } else { me.fall = null; settle(); } } }
    else {
      me.y = floor;
      if (ready && !still) { const go = to.x - me.x, most = Math.max(420, Math.abs(go) * 2.4) * dt; me.x += Math.max(-most, Math.min(most, go * (1 - Math.exp(-dt * 6)))); if (Math.abs(to.x - me.x) > .4) busy = true; else me.x = to.x; } else me.x = to.x;
      ready = true; 
    }
    const dx = me.x - x0, air = !!me.fall || me.held; if (Math.abs(dx) > .3) me.face = Math.sign(dx); me.step += Math.abs(dx) * .075;
    pose(Math.abs(dx) > .15, air); if (!say.hidden) place(); if (busy) wake();
  }
  let shown = '', named = null;
  function bar() {
    const p = clamp(scrollY / long), n = Math.ceil((1 - p) * 100 - .5); wet.style.transform = `scaleX(${p.toFixed(4)})`;
    const text = n ? tr(`${n}% left`, `${num(n)}٪ مونده`) : tr('We made it!', 'رسیدیم!'); if (shown !== text) { shown = left.textContent = text; soil.setAttribute('aria-valuenow', 100 - n); }
    let name = title; for (const q of heads) if (q[0] <= p + .004) name = q[2]; if (named !== name) named = where.textContent = name;
  }

  /* ---------- Fast scrolling: he puts on his headband and runs, as in the running part of Arash's own site ---------- */
  for (const b of document.querySelectorAll('.mz .body, .walker .body')) b.insertAdjacentHTML('beforeend', '<g class="band"><rect x="6.6" y="11" width="30.8" height="3"/><path d="M7 12.4Q2 11-4 13M7 12.8Q3 15-2 18"/></g>');
  const run = document.documentElement.classList; let y0 = scrollY, t0 = 0, rested = 0;
  addEventListener('scroll', () => { // only a class changes here, so it costs nothing while the page moves
    const t = performance.now(), dt = t - t0; if (dt < 40) return; const speed = Math.abs(scrollY - y0) / dt * 1000; y0 = scrollY; t0 = t;
    if (dt < 250 && speed > H * 2.2 && !me.game) { if (!run.contains('running')) run.add('running'); clearTimeout(rested); rested = setTimeout(() => run.remove('running'), 900); wake(); }
  }, { passive: true });

  /* ---------- The code of the lesson, line by line, in everyday Persian ---------- */
  // The words are in assets/explain/<page>.json and shared.json: the line of code, then what it does. scripts/check-explain.py checks them
  const pack = book.querySelector('.code-pack'); let rows = null, lines = [], lit = null, picked = null, clickedAt = 0;
  async function learn() { // only a Persian reader who comes near the code needs the words
    if (rows || !pack || !fa()) return; rows = []; const page = (location.pathname.split('/').pop() || '').replace('.html', '');
    const [ours, shared] = await Promise.all([page, 'shared'].map((n) => fetch(`${window.PATOQ_ROOT || ''}assets/explain/${n}.json`).then((r) => r.ok ? r.json() : {}).catch(() => ({})))), known = { ...shared, ...ours };
    let text = ''; for (const e of pack.querySelectorAll('pre code > span[id]')) { text = known[e.textContent.trim()] || text; if (text) rows.push([e, text]); }
    lay(); arrive();
  }
  function lay() { lines = fa() && rows ? rows.map(([e, text]) => { const r = e.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY, text, e]; }) : []; if (!lines.length) light(null); }
  function light(e) { if (lit === e) return; lit?.classList.remove('mz-line'); lit = e; lit?.classList.add('mz-line'); }
  // The line in the upper middle of the screen, or the one you clicked
  function codeLine() {
    if (!lines.length) return null; const y = scrollY + H * .42; if (y < lines[0][0] || y > lines.at(-1)[1] + 40) return null;
    if (picked) return picked; let a = 0, b = lines.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (lines[m][0] <= y) a = m; else b = m - 1; } return y - lines[a][1] < 40 ? lines[a] : null;
  }
  if (pack) {
    new IntersectionObserver((e, me_) => { if (e[0].isIntersecting && fa()) { me_.disconnect(); learn(); } }, { rootMargin: '1200px' }).observe(pack);
    pack.addEventListener('click', (e) => { const row = e.target.closest('code > span[id]'), hit = row && lines.find((l) => l[3] === row); if (!hit || String(getSelection())) return; picked = hit; clickedAt = scrollY; speak(); });
  }

  /* ---------- What he says ---------- */
  let told = '', timer = 0, at = null;
  const hide = () => { if (picks.children.length) return; say.classList.remove('on'); };
  function tell(text, stay = 0) { clearTimeout(timer); at = null; say.classList.remove('quiz', 'brief', 'lane'); say.style.maxWidth = ''; sizes = null; words.textContent = text; picks.replaceChildren(); say.classList.toggle('on', !!text); place(); if (stay) timer = setTimeout(hide, stay); }
  // What he says while you read stays on his own strip of the ground, never on the text
  const aside = (text) => { tell(text); say.classList.add('lane'); sizes = null; place(); };
  function speak() {
    if (picks.children.length || me.game) return;
    if (picked && Math.abs(scrollY - clickedAt) > 24) picked = null;
    const now = codeLine(); if (now) { light(now[3]); if (!run.contains('running') && told !== now[2]) { told = now[2]; aside(window.keepLatin ? window.keepLatin(now[2]) : now[2]); } return; } light(null);
    const p = scrollY / long, k = p < .004 ? 0 : p > .985 ? 2 : 1, jokes = window.JOKES?.[(location.pathname.split('/').pop() || 'index.html').replace('.html', '')] || {}, id = k === 1 ? section(jokes) : '', key = 'g' + k + id;
    const line = k === 0 ? (jokes.hello || window.JOKES?.any?.hello)?.[fa() ? 1 : 0] : k === 2 ? (jokes.end || window.JOKES?.any?.end)?.[fa() ? 1 : 0] : jokes[id]?.[fa() ? 1 : 0];
    if (told !== key) { told = key; if (k === 2) finished(); if (line) aside(line); else hide(); }
  }
  function place() {
    if (say.classList.contains('lane')) { // beside him, on the side with more room
      const gap = size / 2 + 13, right = me.x < W / 2, room = Math.min(680, Math.round(Math.max(120, (right ? W - me.x : me.x) - gap - 12))), y = floor - 1;
      if (!sizes || room < sizes.w || (room > sizes.room && sizes.h > 44)) { say.style.maxWidth = room + 'px'; sizes = { w: say.offsetWidth, h: say.offsetHeight, room }; } const { w, h } = sizes;
      say.dataset.side = right ? 'right' : 'left'; say.style.transform = `translate3d(${(right ? me.x + gap : me.x - gap - w).toFixed(1)}px,${(y - 5 - h - Math.max(0, (lane - 8 - h) / 2)).toFixed(1)}px,0)`; return;
    }
    const r = at ? at() : { x: me.x, y: me.y }, w = say.offsetWidth, h = say.offsetHeight, gap = size / 2 + 13, room = [r.x + gap + w < W - 8, r.x - gap - w > 8], right = fa() ? !room[1] && room[0] : room[0] || !room[1]; let x = right ? r.x + gap : r.x - gap - w, y = r.y - Math.max(h + 6, size * .5 + h / 2); const over = !room[0] && !room[1];
    if (over) { x = clamp(r.x - w / 2, 8, W - w - 8); y = r.y - size * 1.2 - h - 8; } say.dataset.side = over ? 'over' : right ? 'right' : 'left'; say.style.transform = `translate3d(${x.toFixed(1)}px,${Math.max(8, y).toFixed(1)}px,0)`;
  }

  /* ---------- Tricks: every click is a different one ---------- */
  const spin = (el, frames, ms) => still ? null : el.animate(frames, { duration: ms, easing: 'cubic-bezier(.3,.1,.3,1)' });
  const TRICKS = [
    [(e) => spin(e, [{ transform: 'none' }, { transform: 'translateY(6px) scale(1.12,.84)', offset: .15 }, { transform: 'translateY(-90px) scale(.94,1.08)', offset: .5 }, { transform: 'translateY(4px) scale(1.1,.88)', offset: .88 }, { transform: 'none' }], 820), 'Almost touched the stars!', 'یه ذره مونده بود دستم به ستاره‌ها برسه!'],
    [(e) => spin(e, [{ transform: 'none' }, { transform: 'translateY(-60px) rotate(200deg)', offset: .5 }, { transform: 'rotate(360deg)' }], 760), 'Is my moustache still straight?', 'سبیلم هنوز صافه؟'],
    [(e) => { e.classList.add('goggles'); setTimeout(() => e.classList.remove('goggles'), 5200); spin(e, [{ transform: 'none' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'none' }], 1300); }, 'Whoa. I can see your DNA from here!', 'اوه! از اینجا دی‌ان‌ای‌ات رو می‌بینم!'],
    [(e) => { if (still) return; const two = e.cloneNode(true); two.classList.add('twin'); e.parentElement.append(two); spin(two, [{ transform: 'none' }, { transform: 'translateX(-54px)', offset: .3 }, { transform: 'translateX(-54px) translateY(-16px)', offset: .5 }, { transform: 'translateX(-54px)', offset: .7 }, { transform: 'none' }], 2200).onfinish = () => two.remove(); spin(e, [{ transform: 'none' }, { transform: 'scale(1.3,.9)', offset: .12 }, { transform: 'none', offset: .3 }, { transform: 'none' }], 2200); }, 'Mitosis! One of me was not enough.', 'تقسیم سلولی! یکی از من کم بود.'],
    [(e) => spin(e, [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ transform: `translateX(${i % 2 ? 9 : i % 4 ? -9 : 0}px) translateY(${i % 2 ? -7 : 0}px) rotate(${i % 2 ? 9 : i % 4 ? -9 : 0}deg)` })), 1900), 'This is how a double helix dances.', 'مارپیچ دوتایی این‌جوری می‌رقصه.'],
    [(e) => spin(e, [{ transform: 'none' }, { transform: 'scale(3)', offset: .25 }, { transform: 'scale(3)', offset: .7 }, { transform: 'none' }], 1800), 'Overexpressed. Give me a second.', 'زیادی بیان شدم! یه لحظه صبر کن.'],
  ];
  /* ---------- A click: one trick, and the briefing of the section you are reading (brief.js) ---------- */
  function section(has) { // the last heading above the reading line that is in the list
    let id = ''; for (const [, , , q, y] of heads) if (y - scrollY < H * .72 && (!has || has[q])) id = q; return id;
  }
  function briefing() {
    const page = window.BRIEF?.[(location.pathname.split('/').pop() || 'index.html').replace('.html', '')] || {}, any = window.BRIEF?.any || {}; let id = '';
    const now = reading(); if (now) for (let i = now.i; i >= 0 && !id; i--) id = idOf(now.t.steps[i]?.querySelector('h2'));
    if (!id) for (const h of parts()) if (h.getBoundingClientRect().top < H * .72) id = idOf(h);
    const lines = page[id] || any[id] || page.page || any.page; return lines ? lines[fa() ? 1 : 0] : null;
  }
  let turn = 0;
  function trick(el, from) {
    const [go, en, f] = TRICKS[turn++ % TRICKS.length], lines = briefing(); go(el); tell(lines ? '' : tr(en, f)); at = from || null; told = '?'; say.classList.add('on', 'brief');
    if (lines) words.replaceChildren(...lines.map((text, i) => { const row = document.createElement('span'), name = document.createElement('b'); name.textContent = [tr('Aim', 'هدف'), tr('Do', 'انجام بده'), tr('Check', 'بررسی کن')][i]; row.append(name, ' ', window.keepLatin(text)); return row; }));
    const choice = (text, run) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = (e) => { e.stopPropagation(); run(); }; picks.append(b); };
    choice(tr('Play', 'بازی'), () => { tell(tr(en, f)); at = from || null; told = '?'; choice(tr('Catch the letters', 'شکار حرف‌ها'), () => hunt(from)); choice(tr('Odd one out', 'اون یکی فرق داره'), () => odd(from)); place(); }); place();
  }
  const calm = () => { if (!picks.children.length) return; picks.replaceChildren(); say.classList.remove('on'); told = ''; at = null; settle(); };
  let from = null;
  hero.addEventListener('pointerdown', (e) => { if (me.game || e.button) return; from = { x: e.clientX, y: e.clientY, t: e.timeStamp, vx: 0, vy: 0, id: e.pointerId }; hero.setPointerCapture(e.pointerId); });
  hero.addEventListener('pointermove', (e) => { if (!from) return; if (!me.held && Math.hypot(e.clientX - from.x, e.clientY - from.y) > 7) { me.held = true; me.fall = null; calm(); hide(); hero.classList.add('held'); } if (!me.held) return; const dt = Math.max(1, e.timeStamp - from.t) / 1000, x = e.clientX, y = e.clientY + size * .6; from.vx = mix(from.vx, (x - me.x) / dt, .4); from.vy = mix(from.vy, (y - me.y) / dt, .4); from.t = e.timeStamp; me.x = x; me.y = y; wake(); });
  const drop = () => { if (me.held) { me.held = false; hero.classList.remove('held'); me.fall = { x: clamp(from.vx, -1600, 1600), y: clamp(from.vy, -1700, 1700) }; hero.dataset.thrown = '1'; setTimeout(() => delete hero.dataset.thrown, 60); wake(); } from = null; };
  hero.addEventListener('pointerup', drop); hero.addEventListener('pointercancel', drop);
  hero.addEventListener('click', () => { if (!hero.dataset.thrown && !me.game) trick(hero.firstChild); });
  const walker = book.querySelector('.walker button'); walker?.addEventListener('click', () => trick(walker.firstElementChild, () => { const r = walker.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom }; }));
  addEventListener('click', (e) => { if (!say.contains(e.target) && !hero.contains(e.target) && !walker?.contains(e.target)) calm(); });

  /* ---------- The games live in games.js and borrow his body and his voice ---------- */
  const { finished, hunt, odd } = window.patoqGames({ me, hero, say, words, picks, home, still, tr, fa, num, any, clamp, mix, spin, pose, wake: arrive, calm, hide, place, room: () => ({ W, H, floor, size }), tell: (text, stay, from) => { tell(text, stay); at = from || null; told = '?'; } });

  function change() { hero.setAttribute('aria-label', tr('Play with Mirza', 'بازی با میرزا')); soil.setAttribute('aria-label', tr('Progress on this page', 'چقدر از این صفحه رو خوندی')); where.setAttribute('title', tr('Contents', 'فهرست')); for (const e of [ground, say]) { e.lang = window.patoq.lang; e.dir = fa() ? 'rtl' : 'ltr'; } picks.replaceChildren(); say.classList.remove('on'); told = ''; ready = false; measure(); if (pack && fa()) { const r = pack.getBoundingClientRect(); if (r.top < H * 3 && r.bottom > -H) learn(); } }
  // Reading always wins: a bubble with buttons closes by itself when the reader scrolls on
  let since = scrollY; new MutationObserver(() => { since = scrollY; }).observe(picks, { childList: true });
  addEventListener('scroll', () => { if (!me.game && picks.children.length && Math.abs(scrollY - since) > H * .3) { picks.replaceChildren(); hide(); } calm(); settle(); wake(); }, { passive: true }); addEventListener('resize', measure); addEventListener('patoq:change', change); new ResizeObserver(measure).observe(book); document.fonts?.ready.then(measure); change();
});
