// Mirza and his one line. The ground at the bottom never leaves: it shows how much of the page is left.
// He is never stiff: he blinks, looks around, drinks tea, dances (see “He is alive”). On the first page he stands under the photograph,
// says hello and offers his help, one thing at a time (see “What he offers”). When you scroll he jumps down to the line and walks along with you.
// In a lesson he stands beside the mark of the part you are reading. While you scroll he stays where he is; when you stop in another part, he walks there once. The tip of a picture stands under the picture (lesson.js).
// Click him for the language, the light and the size of the text, a short briefing (the checklists in mirza.json) and his games (games.js), or drag him to throw him. Nothing here blocks scrolling.
addEventListener('DOMContentLoaded', () => {
  'use strict';
  const book = document.querySelector('#living-book'), FLOW = window.FLOW; if (!book || !window.patoq) return;
  const home = book.querySelector('#home'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, fa = () => window.patoq.lang === 'fa', tr = (en, f) => fa() ? f : en;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, num = (n) => fa() ? n.toLocaleString('fa-IR') : String(n), any = (a) => a[Math.floor(Math.random() * a.length)];
  const BODY = `<svg viewBox="0 0 44 50" aria-hidden="true"><g class="body"><g stroke="currentColor" stroke-width="3.6" stroke-linecap="round" fill="none"><path class="leg"/><path class="leg"/></g><path d="M22 12V6" stroke="currentColor" stroke-width="2.2"/><circle cx="22" cy="4.4" r="3" fill="currentColor"/><rect x="7" y="11" width="30" height="26" rx="7" fill="var(--mirza)"/><rect x="11.5" y="14.5" width="21" height="10.5" rx="5.25" fill="#10171c"/><g class="eyes" fill="#f4efe6"><rect x="17.6" y="17.2" width="2.9" height="5.2" rx="1.45"/><rect x="25.5" y="17.2" width="2.9" height="5.2" rx="1.45"/></g><g class="vr"><rect x="8.6" y="13.2" width="26.8" height="12.6" rx="5" fill="#20262b" stroke="#f4efe6" stroke-width="1.8"/><path d="M12.6 17.2h10" stroke="#69d3cb" stroke-width="2" stroke-linecap="round"/></g><path class="lip" d="M22 27.2C18.5 24.6 13.5 26.4 11 29.6 9 32.2 5.4 32.4 3 30.4 4.4 35.6 9.6 37.2 14 35.8 17.4 34.8 20.4 33 22 31 23.6 33 26.6 34.8 30 35.8 34.4 37.2 39.6 35.6 41 30.4 38.6 32.4 35 32.2 33 29.6 30.5 26.4 25.5 24.6 22 27.2Z" fill="#f4efe6" stroke="#10171c" stroke-width=".8"/></g></svg>`;

  /* ---------- The ground ---------- */
  const ground = document.createElement('div'), hero = document.createElement('button'), say = document.createElement('div');
  ground.className = 'ground'; ground.innerHTML = '<div class="soil" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div><p><button type="button"></button><span></span></p><button type="button" class="mz-ask"></button>';
  hero.type = 'button'; hero.className = 'mz'; hero.innerHTML = BODY; say.className = 'mz-say'; say.innerHTML = '<p role="status"></p><div></div>';
  document.body.append(ground, hero, say); const stage = home?.querySelector('.calm'); let hall = false; // hall: he stands under the photograph of the first page, not on the line
  const soil = ground.firstChild, ask = ground.lastChild, wet = soil.querySelector('i'), marks = soil.querySelector('b'), where = ground.querySelector('button'), left = ground.querySelector('span'), words = say.firstChild, picks = say.lastChild, legs = hero.querySelectorAll('.leg'), body = hero.querySelector('.body');
  where.onclick = () => document.querySelector('.bk-head [data-contents]')?.click();
  const topics = [...book.querySelectorAll('.scene, .bench')].map((box) => ({ box, steps: [...box.querySelectorAll('.step')] })).filter((t) => t.steps.length);
  const idOf = (h) => h?.closest('section[id]')?.id || h?.id || ''; // Quarto puts the name on the section around the heading
  const parts = () => [...book.querySelectorAll('h2')].filter((h) => !h.closest('dialog, details') && h.getClientRects().length);
  // Everything here is measured once and kept. Asking the browser for sizes in every frame makes fast scrolling stutter
  let heads = [], title = '', lane = 0, W = 0, H = 0, floor = 0, line = 0, long = 1, size = 46;
  const nameOf = (h) => h?.innerText.replace(/\s*v?[\d۰-۹]+(\.[\d۰-۹]+){2}$/, '').trim() || '';
  let sizes = null; // the size of his words, until they change
  function measure() {
    W = document.documentElement.clientWidth; H = innerHeight; { const s = soil.getBoundingClientRect(); line = s.bottom - 2; floor = hall ? stage.offsetHeight - 1 : FLOW.matches && !home ? ask.getBoundingClientRect().bottom - 3 : line; lane = ground.offsetHeight - (ground.getBoundingClientRect().bottom - s.top); } title = nameOf(book.querySelector('h1')); sizes = null; long = Math.max(1, document.documentElement.scrollHeight - H); size = hero.offsetWidth || 46;
    heads = parts().map((h) => { const y = h.getBoundingClientRect().top + scrollY; return [clamp((y - H * .6) / long), h, nameOf(h), idOf(h), y]; }); let near = -1; const big = heads.filter(([, h]) => h.closest('.part')), show = big.length > 2 ? big : heads; marks.innerHTML = show.filter(([p]) => { if (p - near < .02 || p > .985) return false; near = p; return true; }).map(([p]) => `<s style="inset-inline-start:${(p * 100).toFixed(2)}%"></s>`).join('');
    arrive();
  }

  /* ---------- Where he belongs: on the ground, at the mark of the part you are reading ---------- */
  // On a phone he waits at the start of the line, so that his words have room beside him
  const mark = (p) => { if (p > .985) return 1; let a = 0; for (const [q] of heads) if (q <= p + .004) a = Math.max(a, q); return a; };
  const spot = () => { if (hall) return { x: door(), y: floor }; if (home) { const p = clamp(scrollY / long); return { x: mix(size / 2 + 8, W - size / 2 - 30, fa() ? 1 - p : p) + (fa() ? 22 * (1 - p) : 0), y: floor }; } if (FLOW.matches) return { x: W - size / 2 - 18, y: floor }; const p = W < 900 ? 0 : mark(clamp(scrollY / long)); return { x: mix(size / 2 + 6, W - size / 2 - 22, fa() ? 1 - p : p) + (fa() ? 16 * (1 - p) : 0), y: floor }; };
  // The step of a picture that is on the screen now, for his briefing
  function reading() {
    const head = parseFloat(getComputedStyle(document.body).paddingTop) || 70;
    for (const t of topics) { const b = t.box.getBoundingClientRect(); if (b.top < floor - 60 && b.bottom > head + H * .4) return { t, i: window.readingStep(t.steps) }; } return null;
  }

  /* ---------- How he moves ---------- */
  const me = { x: 0, y: 0, face: 1, step: 0, held: false, fall: null, game: false }; let frame = 0, last = 0, ready = false;
  // Where he should be and what he should say are only asked when the page stands still
  let goal = null, resting = 0; const settle = () => { clearTimeout(resting); resting = setTimeout(arrive, 160); };
  function arrive() { if (home) enter(); goal = spot(); if (!me.game && !me.held && !me.fall) speak(); wake(); }
  function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } }
  function pose(moving, air) {
    legs.forEach((l, i) => { const a = me.step + i * Math.PI, hx = i ? 27.5 : 16.5, on = moving && !air; l.setAttribute('d', `M${hx} 34L${(hx + (air ? (i ? 4 : -4) : on ? Math.sin(a) * 6 : 0)).toFixed(1)} ${(47.4 - (air ? 3 : on ? Math.max(0, Math.cos(a)) * 5 : 0)).toFixed(1)}`); });
    hero.style.transform = `translate3d(${(me.x - size / 2).toFixed(1)}px,${(me.y - size * 1.115).toFixed(1)}px,0)`; body.style.scale = `${me.face} 1`;
  }
  function tick(now) {
    frame = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; let busy = false; bar(); const to = goal || (goal = spot()), x0 = me.x;
    if (me.held || me.game) { /* a hand or the game moves him */ }
    else if (me.fall) { const v = me.fall; v.y += 2300 * dt; if (v.along) { goal = spot(); me.x = mix(me.x, goal.x, 1 - Math.exp(-dt * 7)); } me.x = clamp(me.x + v.x * dt, size / 2, W - size / 2); if (me.x <= size / 2 || me.x >= W - size / 2) v.x *= -.7; me.y += v.y * dt; busy = true; if (me.y >= floor) { me.y = floor; if (v.y > 260) { v.y *= -.45; v.x *= .7; } else { me.fall = null; settle(); } } }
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

  /* ---------- The first page: he says hello under the photograph ---------- */
  // His place there is where a line of text begins. He leaves it when the line under the photograph has left the middle of the screen
  const door = () => { const edge = Math.max(26, W * .05 + (FLOW.matches ? 6 : 24)) + size / 2; return fa() ? W - edge : edge; };
  const above = () => { const b = stage.getBoundingClientRect().bottom; return b > H * .34 && b < line - 8; };
  function enter() { // called when the page stands still
    const up = above(); if (me.game || me.held || me.fall || up === hall) return; if (up) { const top = stage.getBoundingClientRect().top; hall = true; stage.append(hero); hero.classList.add('hall'); size = hero.offsetWidth; floor = stage.offsetHeight - 1; const y = me.y - top; me.y = Math.min(floor - 40, y); me.x = door(); if (ready && !still) me.fall = { x: 0, y: -260 }; told = ''; ground.classList.remove('open'); } else down();
  }
  function down() { // from the photograph to the line at the bottom
    if (!hall) return; quiet(); const top = stage.getBoundingClientRect().top; hall = false; document.body.append(hero); hero.classList.remove('hall'); say.classList.remove('on'); size = hero.offsetWidth; floor = line; me.y = clamp(me.y + top, 0, line); if (!still) me.fall = { x: 0, y: 60, along: true }; told = ''; ground.classList.add('open'); wake();
  }
  function utter(pair) { tell(pair[fa() ? 1 : 0]); stage.append(say); say.classList.add('hall'); place(); }
  function greet() { if (told === 'hall') return; told = 'hall'; if (greeted) { say.classList.remove('on'); offers(5000); return; } greeted = true; utter(['I am Mirza! Come, I know the way.', 'من میرزام! بیا، راه رو بلدم.']); offers(4200); }
  if (home) {
    addEventListener('scroll', () => { if (hall) { if (!above()) down(); } else if (!me.game) { goal = spot(); wake(); } }, { passive: true }); // he walks along while you scroll. This reads one number and measures nothing
  }

  /* ---------- What he offers: what a page can do, said once, with the button beside the words ---------- */
  // He never asks twice: what he has offered or what you have used is remembered on this device only. Between two offers he is quiet, and scrolling ends them
  const TOP = document.querySelector('.bk-head'), press = (q) => TOP?.querySelector(q)?.click(), KEY = 'patoq-offers', dark = () => document.documentElement.dataset.theme !== 'day';
  let known = []; try { known = JSON.parse(localStorage.getItem(KEY)) || []; } catch { /* storage is off */ }
  const learn = (id) => { if (known.includes(id)) return; known.push(id); try { localStorage.setItem(KEY, JSON.stringify(known)); } catch { /* storage is off */ } };
  let greeted = false, later = 0, pause = 0, open = '';
  const reads = (l) => (navigator.languages || []).some((q) => q.startsWith(l)); // what the reader's own device is set to
  const OFFERS = [ // [name, his words, [what the button says, what it does], the button at the top]
    ['scroll', () => ['Come down with me!', 'با من بیا پایین!'], () => [[tr('Let’s go ↓', 'بریم ↓'), () => book.querySelector('.part')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' })]]],
    ['language', () => [reads('fa') ? '\u200fفارسی هم بلدم!\u200f' : 'I speak Persian too.', 'انگلیسی هم بلدم.'], () => [[tr('فارسی', 'English'), () => press('[data-language]')]], '[data-language]'],
    ['light', () => dark() ? ['Too dark for you?', 'برات تاریکه؟'] : ['Too bright for you?', 'نورش زیاده؟'], () => [[dark() ? tr('Make it light', 'روشنش کن') : tr('Make it dark', 'تاریکش کن'), () => press('[data-theme-switch]')]], '[data-theme-switch]'],
    ['size', () => ['Is this text size good?', 'اندازه متن خوبه؟'], () => sized(), '[data-size-menu]'],
    ['me', () => ['Need me? Press me any time.', 'کاری داشتی؟ هر وقت خواستی روی من بزن.'], () => []],
  ];
  const key = (text, run, cls = 'do') => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.innerHTML = text; b.onclick = (e) => { e.stopPropagation(); run(); }; return b; };
  const sized = () => [['small', 'Small', 'کوچیک', '.9rem'], ['medium', 'Medium', 'متوسط', '1.2rem'], ['large', 'Large', 'بزرگ', '1.6rem']].map(([to, en, f, rem]) => [`<i style="font-size:${rem}">${tr('A', 'آ')}</i><span>${tr(en, f)}</span>`, () => press(`[data-size-to="${to}"]`), document.documentElement.dataset.size === to]);
  if (!fa() && reads('fa')) OFFERS.unshift(...OFFERS.splice(1, 1)); // a Persian reader on an English page hears it first
  TOP?.addEventListener('click', (e) => { for (const [q, id] of [['[data-language]', 'language'], ['[data-theme-switch]', 'light'], ['[data-size-to]', 'size']]) if (e.target.closest(q)) learn(id); }); // you found it yourself: no need to tell you
  // The real button shines. On a phone it lives in the menu, so the menu shines
  function point(q) { const b = [q, '[data-menu]'].map((s) => TOP?.querySelector(s)).find((e) => e?.checkVisibility?.()); if (!b) return; b.classList.add('here'); setTimeout(() => b.classList.remove('here'), 2400); }
  function offers(wait) { clearTimeout(later); later = setTimeout(offer, wait); }
  function quiet() { clearTimeout(later); clearTimeout(pause); if (!open) return; open = ''; picks.replaceChildren(); say.classList.remove('on', 'offer'); }
  function offer() {
    if (!hall) return; if (document.hidden || me.held || me.fall || picks.children.length || document.querySelector('dialog[open], .bk-menu:not([hidden]), .bk-size:not([hidden])') || say.matches(':focus-within')) { offers(4000); return; }
    const next = OFFERS.find(([id]) => !known.includes(id)); if (!next) { if (told === 'hall') say.classList.remove('on'); return; }
    const [id, text, buttons, top] = next; learn(id); utter(text()); open = id; say.classList.add('offer');
    picks.replaceChildren(...buttons().map(([label, run, on]) => { const b = key(label, () => { quiet(); run(); react(id); }, on === undefined ? 'do' : 'set'); if (on !== undefined) b.setAttribute('aria-pressed', on); return b; })); sizes = null; place(); if (top) point(top);
    if (!still) { if (id === 'scroll' && W > 700) ACTS.beckon[1](); else hop(2, 8); } // on a phone he stays where he is, or his words would cover the photograph
    pause = setTimeout(function end() { if (say.matches(':hover, :focus-within')) { pause = setTimeout(end, 2000); return; } quiet(); offers(9000); }, 9000); // enough to read it slowly
  }
  // He answers what you chose. The page draws itself again first
  const ANSWERS = { language: ['Now in English!', 'حالا فارسی حرف می‌زنیم!'], day: ['Good morning!', 'صبح بخیر!'], night: ['Dark now. Good for the evening.', 'تاریک شد. برای شب خوبه.'], small: ['More fits on the page now.', 'حالا بیشتر جا می‌شه.'], medium: ['Just right.', 'همین خوبه.'], large: ['Now even I can read it without glasses!', 'حالا من هم بی‌عینک می‌خونم!'] };
  function react(id) {
    const line = id === 'language' ? 'language' : id === 'light' ? (dark() ? 'night' : 'day') : id === 'size' ? document.documentElement.dataset.size : ''; if (!line) return;
    setTimeout(() => { if (picks.children.length) return; if (hall) { utter(ANSWERS[line]); told = 'hall'; offers(12000); clearTimeout(pause); pause = setTimeout(() => { if (!picks.children.length) say.classList.remove('on'); }, 5000); } if (!still && !me.fall) { hop(2, 10); if (line === 'day' || line === 'night') spin_(eyes, T_('scaleY(1)', 'scaleY(.1)', 'scaleY(.1)', 'scaleY(1)'), 700); } }, 260);
  }
  // The same three choices, always there when you press him
  function settings() {
    const box = document.createElement('div'), row = (name, id, list) => { const e = document.createElement('span'); e.setAttribute('role', 'group'); e.setAttribute('aria-label', name); e.append(...list.map(([label, run, on]) => { const b = key(label, () => { learn(id); if (!on) run(); setTimeout(() => { trick(null, null); hop(2, 8); }, 90); }, 'set'); b.setAttribute('aria-pressed', on); return b; })); const b = document.createElement('b'); b.textContent = name; box.append(b, e); };
    box.className = 'sets'; row(tr('Language', 'زبان'), 'language', [['فارسی', () => press('[data-language]'), fa()], ['English', () => press('[data-language]'), !fa()]]);
    row(tr('Colours', 'رنگ صفحه'), 'light', [[tr('Light', 'روشن'), () => press('[data-theme-switch]'), !dark()], [tr('Dark', 'تاریک'), () => press('[data-theme-switch]'), dark()]]); row(tr('Text size', 'اندازه متن'), 'size', sized()); return [box];
  }

  /* ---------- He is alive ---------- */
  // Every act is short and ends. Between two acts nothing runs: only a timer waits. In a lesson the acts are small and rare, so that they do not disturb the reader
  const eyes = hero.querySelector('.eyes'), lip = hero.querySelector('.lip'); let next = 0, acts = [], alone = 0, mine = [];
  body.insertAdjacentHTML('beforeend', '<g class="tea"><path d="M34 27.5h7.4c0 3-1.7 3.4-1.7 5.2s1.4 2.4 1.4 5h-6.8c0-2.6 1.4-3.2 1.4-5S34 30.500 34 27.500Z" fill="#fff" opacity=".55"/><path d="M35 30h5.400c-.4 1.200-1.200 1.600-1.200 2.700 0 1.700 1.200 2.300 1.300 4.300h-5.600c.1-2 1.300-2.600 1.300-4.300 0-1.100-.8-1.500-1.200-2.700Z" fill="#b04a1c"/></g><g class="zz"><path d="M35 8h5l-5 6h5M42-1h4l-4 5h4"/></g>');
  const spin_ = (el, frames, ms, times = 1) => { const a = el.animate(frames, { duration: ms, iterations: times, easing: 'ease-in-out' }); mine.push(a); return a; };
  const T_ = (...list) => list.map((transform) => ({ transform })), svg = hero.firstChild, tea = hero.querySelector('.tea'), zz = hero.querySelector('.zz');
  const blink = () => { if (!still && !document.hidden) eyes.animate(T_('scaleY(1)', 'scaleY(.12)', 'scaleY(1)'), { duration: 170 }); setTimeout(blink, 2200 + Math.random() * 3200); };
  const hop = (n = 1, h = 9) => spin_(svg, T_('none', 'translateY(2px) scale(1.06,.93)', `translateY(${-h}px) scale(.97,1.04)`, 'none'), 360, n);
  const stroll = (dx, wait, then) => { const at0 = me.x; goal = { x: clamp(at0 + dx, size / 2 + 4, W - size / 2 - 4), y: floor }; wake(); setTimeout(() => { if (me.held || me.fall) return; then?.(); setTimeout(() => { goal = spot(); wake(); }, wait); }, 520); };
  const ahead = () => fa() ? -1 : 1; // the way of reading
  const ACTS = {
    beckon: [3400, () => { stroll(ahead() * (hall ? 74 : 40), 1500, () => { me.face = -ahead(); wake(); hop(3, 11); spin_(eyes, T_('none', 'translateX(-3px)', 'translateX(-3px)', 'none'), 1300); }); }],
    look: [2600, () => spin_(eyes, T_('none', 'translateX(3.4px)', 'translateX(3.4px)', 'translateX(-3.4px)', 'translateX(-3.4px)', 'none'), 2500)],
    sip: [4200, () => { spin_(tea, [{ opacity: 0, transform: 'translate(3px,6px)' }, { opacity: 1, transform: 'translate(0,2px)', offset: .15 }, { opacity: 1, transform: 'translate(-9px,-5px) rotate(-24deg)', offset: .4 }, { opacity: 1, transform: 'translate(-9px,-5px) rotate(-30deg)', offset: .58 }, { opacity: 1, transform: 'translate(0,2px)', offset: .8 }, { opacity: 0, transform: 'translate(3px,6px)' }], 4000); spin_(lip, T_('none', 'none', 'none', 'scaleY(1.14)', 'scaleY(.94)', 'none', 'none'), 4000); spin_(eyes, T_('scaleY(1)', 'scaleY(1)', 'scaleY(.2)', 'scaleY(.2)', 'scaleY(1)', 'scaleY(1)'), 4000); }],
    hop: [1000, () => hop(2, 8)],
    lean: [2200, () => spin_(svg, T_('none', 'rotate(-7deg)', 'rotate(-7deg)', 'rotate(6deg)', 'none'), 2100)],
    dance: [3000, () => { spin_(svg, T_('none', 'translate(-6px,-3px) rotate(-9deg)', 'none', 'translate(6px,-3px) rotate(9deg)', 'none'), 720, 4); spin_(lip, T_('none', 'scaleY(1.2)', 'none'), 360, 8); }],
    copter: [2600, () => { spin_(lip, T_('scaleX(1)', 'scaleX(-1)', 'scaleX(1)'), 170, 14); spin_(svg, T_('none', 'translateY(-26px)', 'translate(7px,-30px)', 'translate(-7px,-27px)', 'translateY(-26px)', 'none'), 2400); }],
    flip: [1100, () => spin_(svg, [{ transform: 'none' }, { transform: 'translateY(-28px) rotate(190deg)', offset: .5 }, { transform: 'rotate(360deg)' }], 900)],
    sneeze: [1700, () => { spin_(svg, [{ transform: 'none' }, { transform: 'rotate(-9deg)', offset: .6 }, { transform: 'translateX(-5px) rotate(15deg)', offset: .68 }, { transform: 'none' }], 1600); spin_(lip, [{ transform: 'none' }, { transform: 'scaleY(.9)', offset: .6 }, { transform: 'scaleY(1.9)', offset: .68 }, { transform: 'scaleY(.8)', offset: .8 }, { transform: 'none' }], 1600); }],
    nap: [8000, () => { spin_(svg, [{ transform: 'none' }, { transform: 'translateY(3px) scale(1.05,.92)', offset: .1 }, { transform: 'translateY(3px) scale(1.05,.94)', offset: .94 }, { transform: 'none' }], 7800); spin_(eyes, [{ transform: 'none' }, { transform: 'scaleY(.1)', offset: .08 }, { transform: 'scaleY(.1)', offset: .95 }, { transform: 'none' }], 7800); spin_(zz, [{ opacity: 0, transform: 'none' }, { opacity: 1, offset: .3 }, { opacity: 0, transform: 'translate(4px,-9px)' }], 2400, 3); }],
  };
  const free = () => ready && !frame && !me.game && !me.held && !me.fall && !picks.children.length && !document.hidden && !hero.hidden;
  function stop() { for (const a of mine) a.cancel(); mine = []; }
  function live() { // choose the next act. More on the first page, less beside a text
    clearTimeout(next); if (still) return; const small = !home, rest = hall ? 1300 + Math.random() * 1900 : home ? 2400 + Math.random() * 2600 : 6500 + Math.random() * 6500;
    next = setTimeout(() => {
      if (!free()) { live(); return; } mine = []; alone++; if (!acts.length) acts = (small ? ['look', 'sip', 'lean', 'look', 'hop', 'sneeze'] : ['look', 'sip', 'dance', 'copter', 'lean', 'flip', 'sneeze', 'hop']).sort(() => Math.random() - .5);
      const name = home && alone % 5 === 3 ? 'beckon' : alone > (small ? 7 : 14) && alone % 4 === 0 ? 'nap' : acts.pop(), [ms, go] = ACTS[name]; hero.dataset.act = name; go(); next = setTimeout(() => { delete hero.dataset.act; live(); }, ms);
    }, rest);
  }
  addEventListener('scroll', () => { alone = 0; if (hero.dataset.act === 'nap') { stop(); live(); } }, { passive: true });
  if (!still) { setTimeout(blink, 1500); live(); }

  /* ---------- Fast scrolling: he puts on his headband and runs, as in the running part of Arash's own site ---------- */
  for (const b of document.querySelectorAll('.mz .body')) b.insertAdjacentHTML('beforeend', '<g class="band"><rect x="6.6" y="11" width="30.8" height="3"/><path d="M7 12.4Q2 11-4 13M7 12.8Q3 15-2 18"/></g>');
  const run = document.documentElement.classList; let y0 = scrollY, t0 = 0, rested = 0;
  addEventListener('scroll', () => { // only a class changes here, so it costs nothing while the page moves
    const t = performance.now(), dt = t - t0; if (dt < 40) return; const speed = Math.abs(scrollY - y0) / dt * 1000; y0 = scrollY; t0 = t;
    if (dt < 250 && speed > H * 2.2 && !me.game && !hall) { if (!run.contains('running')) run.add('running'); clearTimeout(rested); rested = setTimeout(() => run.remove('running'), 900); wake(); }
  }, { passive: true });

  /* ---------- What he says ---------- */
  let told = '', timer = 0, at = null;
  const hide = () => { if (picks.children.length) return; say.classList.remove('on'); };
  function tell(text, stay = 0) { clearTimeout(timer); at = null; say.classList.remove('quiz', 'brief', 'lane', 'hall', 'offer'); if (say.parentElement !== document.body) document.body.append(say); say.style.maxWidth = ''; sizes = null; words.textContent = text; picks.replaceChildren(); say.classList.toggle('on', !!text); place(); if (stay) timer = setTimeout(hide, stay); }
  // What he says while you read stays on his own strip of the ground, never on the text
  const aside = (text) => { tell(text); say.classList.add('lane'); sizes = null; place(); };
  function speak() {
    if (picks.children.length || me.game) return;
    if (hall) { greet(); return; } if (FLOW.matches && !home) { aloud(); return; }
    const p = scrollY / long, k = p < .004 ? 0 : p > .985 ? 2 : 1, jokes = window.JOKES?.[(location.pathname.split('/').pop() || 'index.html').replace('.html', '')] || {}, id = k === 1 ? section(jokes) : '', key = 'g' + k + id;
    const line = k === 0 ? (jokes.hello || window.JOKES?.any?.hello)?.[fa() ? 1 : 0] : k === 2 ? (jokes.end || window.JOKES?.any?.end)?.[fa() ? 1 : 0] : jokes[id]?.[fa() ? 1 : 0];
    if (told !== key) { told = key; if (k === 2) finished(); if (line) aside(line); else hide(); }
  }
  // On a small screen he waits in the bar. He speaks when you press him; his notes and jokes stand in the text itself
  let part = null;
  function aloud() {
    if (scrollY / long > .985 && part !== 'end') { part = 'end'; finished(); }
    const id = section(); if (part !== 'end' && id !== part) { if (part !== null) spin(hero.firstChild, [{ transform: 'none' }, { transform: 'translateY(-7px)' }, { transform: 'none' }], 320); part = id; } // a small hop: a new part begins
  }
  function place() {
    if (FLOW.matches && !say.classList.contains('hall') && !(home && say.classList.contains('lane'))) return; // book.css puts his words above the bar
    if (say.classList.contains('lane')) { // beside him, on the side with more room
      const gap = size / 2 + 13, right = me.x < W / 2, room = Math.min(680, Math.round(Math.max(120, (right ? W - me.x : me.x) - gap - 12))), y = floor - 1;
      if (!sizes || room < sizes.w || (room > sizes.room && sizes.h > 44)) { say.style.maxWidth = room + 'px'; sizes = { w: say.offsetWidth, h: say.offsetHeight, room }; } const { w, h } = sizes;
      say.dataset.side = right ? 'right' : 'left'; say.style.transform = `translate3d(${(right ? me.x + gap : me.x - gap - w).toFixed(1)}px,${(y - 5 - h - Math.max(0, (lane - 8 - h) / 2)).toFixed(1)}px,0)`; return;
    }
    const r = at ? at() : { x: me.x, y: me.y }, w = say.offsetWidth, h = say.offsetHeight, gap = size / 2 + 13, room = [r.x + gap + w < W - 8, r.x - gap - w > 8], right = fa() ? !room[1] && room[0] : room[0] || !room[1]; let x = right ? r.x + gap : r.x - gap - w, y = r.y - Math.max(h + 6, size * .5 + h / 2); const over = !room[0] && !room[1];
    if (over) { x = clamp(r.x - w / 2, 8, W - w - 8); y = r.y - size * 1.2 - h - 8; } say.dataset.side = over ? 'over' : right ? 'right' : 'left'; say.style.transform = `translate3d(${x.toFixed(1)}px,${(hall && !at ? y : Math.max(8, y)).toFixed(1)}px,0)`;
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
  /* ---------- A click: one trick, and the briefing of the section you are reading (the checklists in mirza.json) ---------- */
  function section(has) { // the last heading above the reading line that is in the list
    let id = ''; for (const [, , , q, y] of heads) if (y - scrollY < H * .72 && (!has || has[q])) id = q; return id;
  }
  function briefing() {
    const page = window.BRIEF?.[(location.pathname.split('/').pop() || 'index.html').replace('.html', '')] || {}, any = window.BRIEF?.any || {}; let id = '';
    const now = reading(); if (now) for (let i = now.i; i >= 0 && !id; i--) id = idOf(now.t.steps[i]?.querySelector('h2'));
    if (!id) for (const h of parts()) if (h.getBoundingClientRect().top < H * .72) id = idOf(h);
    const lines = page[id] || any[id] || page.page || any.page; return lines ? lines[fa() ? 1 : 0] : null;
  }
  /* ---------- His notes under the hard passages (the notes in mirza.json) ---------- */
  const NOTES = window.SIMPLE?.[(location.pathname.split('/').pop() || 'index.html').replace('.html', '')] || {}, cards = [], both = (en, f, cls = '') => `<p class="${cls}" lang="en">${en}</p><p class="${cls}" lang="fa">${window.keepLatin(f)}</p>`;
  for (const [key, [en, f]] of Object.entries(NOTES)) { // 'uncertainty+1' is the second step of that section
    const [id, n] = key.split('+'), h = book.querySelector(`#${CSS.escape(id)}`)?.querySelector('h2') || book.querySelector(`h2#${CSS.escape(id)}`); if (!h) continue; let e = h.closest('.step') || h.parentElement; for (let i = 0; i < (+n || 0); i++) e = e.nextElementSibling; if (!e) continue;
    const card = document.createElement('div'); card.className = 'mz-note'; card.innerHTML = `${BODY.replace(/<path class="leg"\/><path class="leg"\/>/, '<path d="M16.5 34V47.4M27.5 34V47.4"/>')}<div>${both(en[0], f[0], 'plainly')}</div><details${FLOW.matches ? '' : ' open'}><summary><span class="more"><span lang="en">Show me an example</span><span lang="fa">نشونم بده</span></span><span class="less"><span lang="en">Close</span><span lang="fa">بستن</span></span></summary>${both(en[1], f[1])}</details>`;
    const last = [...e.children].find((q) => q.matches('.bench-view')); last ? last.before(card) : e.append(card); cards.push({ id, card, en, f });
  }
  FLOW.addEventListener('change', () => { for (const { card } of cards) card.querySelector('details').open = !FLOW.matches; told = ''; say.classList.remove('on'); ready = false; measure(); });
  // His jokes stand at the end of their section on a small screen. On a wide one he tells them himself
  const JOKES = window.JOKES?.[(location.pathname.split('/').pop() || 'index.html').replace('.html', '')] || {};
  if (!home) for (const [id, pair] of Object.entries(JOKES)) {
    const h = [...book.querySelectorAll('h2')].find((q) => idOf(q) === id); if (!h || h.closest('details, .code-pack, .papers')) continue; let e = h.closest('.step') || h.parentElement; if (e.matches('.step')) while (e.nextElementSibling?.matches('.step') && !e.nextElementSibling.querySelector('h2')) e = e.nextElementSibling;
    const row = document.createElement('div'); row.className = 'mz-joke'; row.innerHTML = BODY.replace(/<path class="leg"\/><path class="leg"\/>/, '<path d="M16.5 34V47.4M27.5 34V47.4"/>') + both(pair[0], pair[1]); e.append(row);
  }
  let words_ = null; const glossary = () => words_ ??= fetch(`${window.PATOQ_ROOT || ''}words.json`).then((r) => r.ok ? r.json() : []).catch(() => []);
  // The words of the book that stand in the section you are reading, each with its one-line meaning
  async function terms(id) {
    const all = await glossary(), list = [...book.querySelectorAll('h2')], i = list.findIndex((h) => idOf(h) === id), r = document.createRange(); if (i < 0) return []; r.setStartBefore(list[i]); list[i + 1] ? r.setEndBefore(list[i + 1]) : r.setEndAfter(list[i].closest('section, .step') || list[i]); const text = String(r);
    return all.filter((q) => fa() ? text.includes(q.fa.replace(/\s*\(.*\)/, '')) : new RegExp(`\\b${q.en.replace(/[^\w\s-].*/, '').trim()}s?\\b`, 'i').test(text)).slice(0, 7);
  }
  let turn = 0; const standing = () => { const r = hero.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom }; };
  function trick(el, from) { // without el he only opens his settings again
    const [go, en, f] = TRICKS[turn++ % TRICKS.length], check = briefing(), id = section(), near = cards.filter((q) => q.id === id), card = near.findLast((q) => q.card.getBoundingClientRect().top < H * .9) || near[0]; quiet(); if (el) go(el); tell(''); at = from || (hall ? standing : null); told = '?'; say.classList.add('on', 'brief');
    const row = (name, text) => { const e = document.createElement('span'); if (name) { const b = document.createElement('b'); b.textContent = name; e.append(b, ' '); } e.append(window.keepLatin(text)); return e; };
    const pages = [], mine_ = [tr('Settings', 'تنظیم'), settings]; if (home) pages.push(mine_);
    if (card || check) pages.push([tr('In plain words', 'ساده بگو'), () => card ? card[fa() ? 'f' : 'en'].map((q, i) => row(i ? tr('For example', 'مثلا') : '', q)) : [row('', check[0]), row(tr('Try', 'امتحان کن'), check[1])]]);
    if (check) pages.push([tr('Checklist', 'چک‌لیست'), () => check.map((q, i) => row([tr('Aim', 'هدف'), tr('Do', 'انجام بده'), tr('Check', 'بررسی کن')][i], q))]);
    if (!home && id) pages.push([tr('Words', 'کلمه‌ها'), async () => { const list = await terms(id); return list.length ? list.map((q) => row(fa() ? q.fa : q.en, fa() ? q.faSays : q.enSays)) : [row('', tr('No special words here. Read on!', 'اینجا کلمه سختی نداره. بزن بریم!'))]; }]);
    if (!home) pages.push(mine_); const choice = (text, run) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = (e) => { e.stopPropagation(); run(b); }; return b; };
    pages.push([tr('Play', 'بازی'), () => { const box = document.createElement('div'); box.append(choice(tr('Catch the letters', 'شکار حرف‌ها'), () => { down(); hunt(from); }), choice(tr('Odd one out', 'اون یکی فرق داره'), () => odd(from))); return [row('', tr(en, f)), box]; }]);
    const tabs = document.createElement('div'); tabs.className = 'tabs'; const show = async (i) => { [...tabs.children].forEach((b, n) => { b.setAttribute('aria-pressed', n === i); }); const list = await pages[i][1](); if (!tabs.isConnected) return; words.replaceChildren(...list); words.scrollTop = 0; place(); };
    const shut = choice('×', calm); shut.className = 'shut'; shut.setAttribute('aria-label', tr('Close', 'بستن')); tabs.append(...pages.map(([name], i) => choice(name, () => show(i)))); picks.append(tabs, shut); show(el ? 0 : pages.indexOf(mine_)); place();
  }
  ask.onclick = (e) => { e.stopPropagation(); if (say.classList.contains('brief') && say.classList.contains('on')) calm(); else if (!me.game) trick(hero.firstChild); };
  function calm() { quiet(); if (!picks.children.length) return; picks.replaceChildren(); say.classList.remove('on'); told = ''; at = null; settle(); }
  let from = null;
  hero.addEventListener('pointerdown', (e) => { if (me.game || e.button || FLOW.matches) return; from = { x: e.clientX, y: e.clientY, t: e.timeStamp, vx: 0, vy: 0, id: e.pointerId }; hero.setPointerCapture(e.pointerId); });
  hero.addEventListener('pointermove', (e) => { if (!from) return; if (!me.held && Math.hypot(e.clientX - from.x, e.clientY - from.y) > 7) { me.held = true; me.fall = null; if (hall) { const top = stage.getBoundingClientRect().top; down(); me.y += top; } calm(); hide(); hero.classList.add('held'); } if (!me.held) return; const dt = Math.max(1, e.timeStamp - from.t) / 1000, x = e.clientX, y = e.clientY + size * .6; from.vx = mix(from.vx, (x - me.x) / dt, .4); from.vy = mix(from.vy, (y - me.y) / dt, .4); from.t = e.timeStamp; me.x = x; me.y = y; wake(); });
  const drop = () => { if (me.held) { me.held = false; hero.classList.remove('held'); me.fall = { x: clamp(from.vx, -1600, 1600), y: clamp(from.vy, -1700, 1700) }; hero.dataset.thrown = '1'; setTimeout(() => delete hero.dataset.thrown, 60); wake(); } from = null; };
  hero.addEventListener('pointerup', drop); hero.addEventListener('pointercancel', drop);
  hero.addEventListener('click', () => { if (!hero.dataset.thrown && !me.game) trick(hero.firstChild); });
  addEventListener('click', (e) => { if (!say.contains(e.target) && !hero.contains(e.target)) calm(); });

  /* ---------- The games live in games.js and borrow his body and his voice ---------- */
  const { finished, hunt, odd } = window.patoqGames({ me, hero, say, words, picks, home, still, tr, fa, num, any, clamp, mix, spin, pose, wake: arrive, calm, hide, place, room: () => ({ W, H, floor: line, size }), tell: (text, stay, from) => { tell(text, stay); at = from || null; told = '?'; } });

  function change() { hero.setAttribute('aria-label', tr('Ask Mirza', 'از میرزا بپرس')); ask.textContent = tr('Explain', 'ساده بگو'); soil.setAttribute('aria-label', tr('Progress on this page', 'چقدر از این صفحه رو خوندی')); where.setAttribute('title', tr('Contents', 'فهرست')); for (const e of [ground, say]) { e.lang = window.patoq.lang; e.dir = fa() ? 'rtl' : 'ltr'; } picks.replaceChildren(); say.classList.remove('on'); told = ''; ready = false; measure(); }
  // Reading always wins: a bubble with buttons closes by itself when the reader scrolls on
  let since = scrollY; new MutationObserver(() => { since = scrollY; }).observe(picks, { childList: true });
  addEventListener('scroll', () => { if (!me.game && picks.children.length && Math.abs(scrollY - since) > H * .3) { picks.replaceChildren(); hide(); } calm(); settle(); wake(); }, { passive: true }); addEventListener('resize', measure); addEventListener('patoq:change', change); new ResizeObserver(measure).observe(book); document.fonts?.ready.then(measure); change();
});
