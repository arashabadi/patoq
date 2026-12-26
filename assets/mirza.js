// Mirza and his one line. The ground at the bottom never leaves: it shows how much of the page is left.
// While you read he slides down the line beside your sentence. At the last word he hops to the picture.
// Click him for a trick and a short briefing (brief.js), drag him to throw him, or play his games (games.js). Nothing here blocks scrolling.
addEventListener('DOMContentLoaded', () => {
  'use strict';
  const book = document.querySelector('#living-book'); if (!book || !window.patoq) return;
  const home = book.querySelector('#home'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, fa = () => window.patoq.lang === 'fa', tr = (en, f) => fa() ? f : en;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t), num = (n) => fa() ? n.toLocaleString('fa-IR') : String(n), any = (a) => a[Math.floor(Math.random() * a.length)];
  const BODY = `<svg viewBox="0 0 44 50" aria-hidden="true"><g class="body"><g stroke="currentColor" stroke-width="3.6" stroke-linecap="round" fill="none"><path class="leg"/><path class="leg"/></g><path d="M22 12V6" stroke="currentColor" stroke-width="2.2"/><circle cx="22" cy="4.4" r="3" fill="currentColor"/><rect x="7" y="11" width="30" height="26" rx="7" fill="var(--mirza)"/><rect x="11.5" y="14.5" width="21" height="10.5" rx="5.25" fill="#10171c"/><g class="eyes" fill="#f4efe6"><rect x="17.6" y="17.2" width="2.9" height="5.2" rx="1.45"/><rect x="25.5" y="17.2" width="2.9" height="5.2" rx="1.45"/></g><g class="vr"><rect x="8.6" y="13.2" width="26.8" height="12.6" rx="5" fill="#20262b" stroke="#f4efe6" stroke-width="1.8"/><path d="M12.6 17.2h10" stroke="#69d3cb" stroke-width="2" stroke-linecap="round"/></g><path class="lip" d="M22 27.2C18.5 24.6 13.5 26.4 11 29.6 9 32.2 5.4 32.4 3 30.4 4.4 35.6 9.6 37.2 14 35.8 17.4 34.8 20.4 33 22 31 23.6 33 26.6 34.8 30 35.8 34.4 37.2 39.6 35.6 41 30.4 38.6 32.4 35 32.2 33 29.6 30.5 26.4 25.5 24.6 22 27.2Z" fill="#f4efe6" stroke="#10171c" stroke-width=".8"/></g></svg>`;

  /* ---------- The ground ---------- */
  const ground = document.createElement('div'), hero = document.createElement('button'), say = document.createElement('div');
  ground.className = 'ground'; ground.innerHTML = '<div class="soil" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div><p><button type="button"></button><span></span></p>';
  hero.type = 'button'; hero.className = 'mz'; hero.innerHTML = BODY; say.className = 'mz-say'; say.innerHTML = '<p role="status"></p><div></div>';
  document.body.append(ground, hero, say); if (home) hero.hidden = true;
  const soil = ground.firstChild, wet = soil.querySelector('i'), marks = soil.querySelector('b'), where = ground.querySelector('button'), left = ground.querySelector('span'), words = say.firstChild, picks = say.lastChild, legs = hero.querySelectorAll('.leg'), body = hero.querySelector('.body');
  where.onclick = () => document.querySelector('.bk-head [data-contents]')?.click();
  const topics = [...book.querySelectorAll('.scene, .bench')].map((box) => { const view = box.querySelector('.scene-pic, .bench-view'), wire = document.createElement('div'); wire.className = 'wire'; wire.innerHTML = '<i></i>'; box.append(wire); return { box, view, wire: wire.firstChild, guide: view?.querySelector('.guide'), steps: [...box.querySelectorAll('.step')] }; }).filter((t) => t.guide);
  const parts = () => [...book.querySelectorAll('h2')].filter((h) => !h.closest('dialog, details') && h.getClientRects().length);
  let heads = [], W = 0, H = 0, floor = 0, long = 1, size = 46;
  function measure() {
    W = document.documentElement.clientWidth; H = innerHeight; floor = soil.getBoundingClientRect().bottom - 2; long = Math.max(1, document.documentElement.scrollHeight - H); size = hero.offsetWidth || 46;
    heads = parts().map((h) => [clamp((h.getBoundingClientRect().top + scrollY - H * .6) / long), h]); let near = -1; const big = heads.filter(([, h]) => h.closest('.part')), show = big.length > 2 ? big : heads; marks.innerHTML = show.filter(([p]) => { if (p - near < .02 || p > .985) return false; near = p; return true; }).map(([p]) => `<s style="inset-inline-start:${(p * 100).toFixed(2)}%"></s>`).join('');
    wake();
  }

  /* ---------- Where he belongs now ---------- */
  let grip = null; // a picture somebody touched before the text was finished
  function spot() {
    const p = clamp(scrollY / long), rtl = fa(), narrow = W < 900, head = parseFloat(getComputedStyle(document.body).paddingTop) || 70;
    for (const t of topics) {
      const b = t.box.getBoundingClientRect(); if (b.top > floor - 60 || b.bottom < head + 80) continue;
      const i = window.readingStep(t.steps), step = t.steps[i], g = t.guide.getBoundingClientRect(); if (!step || g.bottom < head + 90 || !narrow && !t.guide.closest('.bench') && g.bottom < floor - 140) continue;
      const a = step.firstElementChild.getBoundingClientRect().top, z = step.lastElementChild.getBoundingClientRect().bottom, top = narrow ? g.bottom : head, line = mix(top, floor, narrow ? .55 : .62), key = topics.indexOf(t) * 100 + i; if (a > floor - 40) continue; if (grip && grip !== key) grip = null;
      const w = t.wire.parentElement.getBoundingClientRect(); t.wire.style.height = clamp(line - b.top, 0, b.height) + 'px';
      if (z < line || grip === key) return { mode: 'pic', key, t, i, x: rtl ? g.right - size / 2 - 6 : g.left + size / 2 + 6, y: g.bottom - 1 };
      return { mode: 'text', key, t, i, x: w.left + w.width / 2, y: clamp(line + size * .5, Math.max(a + size, top + size + 4), z + 4) };
    }
    return { mode: 'ground', key: -1, x: mix(size / 2 + 6, W - size / 2 - 22, rtl ? 1 - p : p) + (rtl ? 16 * (1 - p) : 0), y: floor };
  }
  for (const t of topics) { const come = () => { grip = topics.indexOf(t) * 100 + window.readingStep(t.steps); wake(); }; t.view.addEventListener('pointerdown', come); t.view.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) come(); }); }

  /* ---------- How he moves ---------- */
  const me = { x: 0, y: 0, face: 1, step: 0, mode: '', key: null, hop: null, held: false, fall: null, game: false }; let frame = 0, last = 0, ready = false;
  function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } }
  function pose(moving, air) {
    legs.forEach((l, i) => { const a = me.step + i * Math.PI, hx = i ? 27.5 : 16.5, on = moving && !air; l.setAttribute('d', `M${hx} 34L${(hx + (air ? (i ? 4 : -4) : on ? Math.sin(a) * 6 : 0)).toFixed(1)} ${(47.4 - (air ? 3 : on ? Math.max(0, Math.cos(a)) * 5 : 0)).toFixed(1)}`); });
    hero.style.transform = `translate3d(${(me.x - size / 2).toFixed(1)}px,${(me.y - size * 1.115).toFixed(1)}px,0)`; body.style.scale = `${me.face} 1`;
  }
  function tick(now) {
    frame = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; let busy = false; bar(); if (home && !me.game) return; const to = me.game ? null : spot(), x0 = me.x, y0 = me.y;
    if (me.held || me.game) { /* a hand or the game moves him */ }
    else if (me.fall) { const v = me.fall; v.y += 2300 * dt; me.x = clamp(me.x + v.x * dt, size / 2, W - size / 2); if (me.x <= size / 2 || me.x >= W - size / 2) v.x *= -.7; me.y += v.y * dt; busy = true; if (me.y >= floor) { me.y = floor; if (v.y > 260) { v.y *= -.45; v.x *= .7; } else { me.fall = null; me.hop = null; me.key = null; } } }
    else {
      if (to.key !== me.key || to.mode !== me.mode) { const far = Math.hypot(to.x - me.x, to.y - me.y); me.hop = ready && !still && far > 26 ? { x: me.x, y: me.y, t: 0, d: clamp(far / 1100, .3, .62), up: 26 + far * .1 } : null; me.mode = to.mode; me.key = to.key; told = ''; hide(); }
      if (me.hop) { const h = me.hop; h.t += dt / h.d; const e = ease(clamp(h.t)); me.x = mix(h.x, to.x, e); me.y = mix(h.y, to.y, e) - Math.sin(Math.PI * clamp(h.t)) * h.up; if (h.t >= 1) me.hop = null; busy = true; }
      else if (ready && !still && to.mode === 'ground') { me.x += (to.x - me.x) * (1 - Math.exp(-dt * 9)); me.y = to.y; if (Math.abs(to.x - me.x) > .4) busy = true; else me.x = to.x; }
      else { me.x = to.x; me.y = to.y; }
      ready = true; if (!me.hop) speak(to);
    }
    const dx = me.x - x0, air = !!me.hop || !!me.fall || me.held; if (Math.abs(dx) > .3) me.face = Math.sign(dx); else if (me.mode === 'text' && !air) me.face = fa() ? -1 : 1; else if (me.mode === 'pic' && !air) me.face = fa() ? -1 : 1; me.step += Math.hypot(dx, me.mode === 'text' ? me.y - y0 : 0) * .075;
    pose(Math.abs(dx) > .15, air || me.mode === 'text'); if (!say.hidden) place(); if (busy) wake();
  }
  function bar() {
    const p = clamp(scrollY / long), n = Math.ceil((1 - p) * 100 - .5); wet.style.width = (p * 100).toFixed(2) + '%'; soil.setAttribute('aria-valuenow', 100 - n);
    left.textContent = n ? tr(`${n}% left`, `${num(n)}٪ مونده`) : tr('We made it!', 'رسیدیم!'); let h = null; for (const q of heads) if (q[0] <= p + .004) h = q[1]; const name = (h || book.querySelector('h1'))?.innerText.trim() || ''; if (where.textContent !== name) where.textContent = name;
  }

  /* ---------- What he says ---------- */
  let told = '', timer = 0, at = null;
  const hide = () => { if (picks.children.length) return; say.classList.remove('on'); };
  function tell(text, stay = 0) { clearTimeout(timer); at = null; say.classList.remove('quiz', 'brief'); words.textContent = text; picks.replaceChildren(); say.classList.toggle('on', !!text); place(); if (stay) timer = setTimeout(hide, stay); }
  function speak(to) {
    if (picks.children.length || me.game) return;
    if (to.mode === 'pic') { const q = to.t.guide.say, text = q ? q[fa() ? 1 : 0] : ''; if (told !== text) { told = text; tell(text); } return; }
    if (to.mode === 'text') { if (told) { told = ''; hide(); } return; }
    const p = scrollY / long, k = p < .004 ? 0 : p > .985 ? 2 : 1, line = [book.querySelector('.opener') ? tr('Come on, scroll down with me!', 'بیا بریم پایین، من جلو می‌رم!') : tr('I’m down here if you need me.', 'من همین پایینم، کاری داشتی صدام کن.'), '', tr('That’s it. Could you explain it to a friend?', 'تموم شد! حالا می‌تونی برای یه دوست تعریفش کنی؟')][k];
    if (told !== 'g' + k) { told = 'g' + k; if (k === 2) finished(); if (line) tell(line, 6000); else hide(); }
  }
  function place() {
    const r = at ? at() : { x: me.x, y: me.y }, w = say.offsetWidth, h = say.offsetHeight, gap = size / 2 + 13, room = [r.x + gap + w < W - 8, r.x - gap - w > 8], right = fa() ? !room[1] && room[0] : room[0] || !room[1]; let x = right ? r.x + gap : r.x - gap - w, y = r.y - Math.max(h + 6, size * .5 + h / 2); const over = !room[0] && !room[1];
    if (over) { x = clamp(r.x - w / 2, 8, W - w - 8); y = r.y - size * 1.2 - h - 8; } say.dataset.side = over ? 'over' : right ? 'right' : 'left'; say.style.transform = `translate3d(${x.toFixed(1)}px,${Math.max(8, y).toFixed(1)}px,0)`;
  }
  addEventListener('mirza:say', () => { if (me.mode === 'pic') { told = '-'; wake(); } });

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
  function briefing() {
    const page = window.BRIEF?.[(location.pathname.split('/').pop() || 'index.html').replace('.html', '')] || {}, any = window.BRIEF?.any || {}, idOf = (h) => h?.closest('section[id]')?.id || h?.id || ''; let id = ''; // Quarto puts the name on the section around the heading
    if (me.key >= 0 && topics[Math.floor(me.key / 100)]) { const t = topics[Math.floor(me.key / 100)]; for (let i = me.key % 100; i >= 0 && !id; i--) id = idOf(t.steps[i]?.querySelector('h2')); }
    else for (const h of parts()) if (h.getBoundingClientRect().top < H * .72) id = idOf(h);
    const lines = page[id] || any[id] || page.page || any.page; return lines ? lines[fa() ? 1 : 0] : null;
  }
  let turn = 0;
  function trick(el, from) {
    const [go, en, f] = TRICKS[turn++ % TRICKS.length], lines = briefing(); go(el); tell(lines ? '' : tr(en, f)); at = from || null; told = '?'; say.classList.add('on', 'brief');
    if (lines) words.replaceChildren(...lines.map((text, i) => { const row = document.createElement('span'), name = document.createElement('b'); name.textContent = [tr('Aim', 'هدف'), tr('Do', 'انجام بده'), tr('Check', 'بررسی کن')][i]; row.append(name, ' ', window.keepLatin(text)); return row; }));
    const choice = (text, run) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = (e) => { e.stopPropagation(); run(); }; picks.append(b); };
    choice(tr('Play', 'بازی'), () => { tell(tr(en, f)); at = from || null; told = '?'; choice(tr('Catch the letters', 'شکار حرف‌ها'), () => hunt(from)); choice(tr('Odd one out', 'اون یکی فرق داره'), () => odd(from)); place(); }); place();
  }
  const calm = () => { if (!picks.children.length) return; picks.replaceChildren(); say.classList.remove('on'); told = ''; at = null; };
  let from = null;
  hero.addEventListener('pointerdown', (e) => { if (me.game || e.button) return; from = { x: e.clientX, y: e.clientY, t: e.timeStamp, vx: 0, vy: 0, id: e.pointerId }; hero.setPointerCapture(e.pointerId); });
  hero.addEventListener('pointermove', (e) => { if (!from) return; if (!me.held && Math.hypot(e.clientX - from.x, e.clientY - from.y) > 7) { me.held = true; me.fall = me.hop = null; calm(); hide(); hero.classList.add('held'); } if (!me.held) return; const dt = Math.max(1, e.timeStamp - from.t) / 1000, x = e.clientX, y = e.clientY + size * .6; from.vx = mix(from.vx, (x - me.x) / dt, .4); from.vy = mix(from.vy, (y - me.y) / dt, .4); from.t = e.timeStamp; me.x = x; me.y = y; wake(); });
  const drop = () => { if (me.held) { me.held = false; hero.classList.remove('held'); me.fall = { x: clamp(from.vx, -1600, 1600), y: clamp(from.vy, -1700, 1700) }; hero.dataset.thrown = '1'; setTimeout(() => delete hero.dataset.thrown, 60); wake(); } from = null; };
  hero.addEventListener('pointerup', drop); hero.addEventListener('pointercancel', drop);
  hero.addEventListener('click', () => { if (!hero.dataset.thrown && !me.game) trick(hero.firstChild); });
  const walker = book.querySelector('.walker button'); walker?.addEventListener('click', () => trick(walker.firstElementChild, () => { const r = walker.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom }; }));
  addEventListener('click', (e) => { if (!say.contains(e.target) && !hero.contains(e.target) && !walker?.contains(e.target)) calm(); });

  /* ---------- The games live in games.js and borrow his body and his voice ---------- */
  const { finished, hunt, odd } = window.patoqGames({ me, hero, say, words, picks, home, still, tr, fa, num, any, clamp, mix, spin, pose, wake, calm, hide, place, room: () => ({ W, H, floor, size }), tell: (text, stay, from) => { tell(text, stay); at = from || null; told = '?'; } });

  function change() { hero.setAttribute('aria-label', tr('Play with Mirza', 'بازی با میرزا')); soil.setAttribute('aria-label', tr('Progress on this page', 'چقدر از این صفحه رو خوندی')); where.setAttribute('title', tr('Contents', 'فهرست')); for (const e of [ground, say]) { e.lang = window.patoq.lang; e.dir = fa() ? 'rtl' : 'ltr'; } picks.replaceChildren(); say.classList.remove('on'); told = ''; ready = false; me.key = null; measure(); }
  // Reading always wins: a bubble with buttons closes by itself when the reader scrolls on
  let since = scrollY; new MutationObserver(() => { since = scrollY; }).observe(picks, { childList: true });
  addEventListener('scroll', () => { if (!me.game && picks.children.length && Math.abs(scrollY - since) > H * .3) { picks.replaceChildren(); hide(); } calm(); wake(); }, { passive: true }); addEventListener('resize', measure); addEventListener('patoq:change', change); new ResizeObserver(measure).observe(book); document.fonts?.ready.then(measure); change();
});
