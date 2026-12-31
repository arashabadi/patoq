// Mirza: his one place, his one voice, and his faces. When he does what is decided in mirza-life.js.
//
// ONE MIRZA, ONE PLACE. In the whole book he stands on the line at the bottom, and only there. His words, his buttons and his face are there too.
// Nothing in a page may draw a second one. A picture, a terminal or a line of code that wants an explanation asks him: window.mirza.read(source, i).
//
//   mirza.talk(kind, words, { keys, stay, hum })   says one thing. hum: the feeling he hums it with, when the sounds are on (MOODS in sound.js). A weaker kind never interrupts a stronger one (see RANK)
//   mirza.hush(kind)                          ends it
//   mirza.read(source, i)                     walks through code line by line: source = { el, all, words(i), light(i), off(), rect(i), feel(i) }
//   mirza.feel(face, ms)  mirza.act(name)     a face (read, happy, worry, cross, think, sleepy) and a short movement (see ACTS)
//   mirza.flurry()                            a few seconds of snow, petals or leaves on his line, as the season wants (seasons.js)
//   mirza.card()                              the part you are reading in plain words: what it is, an example from daily life, what to try, how to know it is right
// Asleep (patoq.choice('sleep')) he sinks behind his line and only answers what he is asked. Sounds are off until the reader turns them on (sound.js).
// His words may hold a link, [like this](python.html#a-table). An address of the book stays in the book, one from outside opens beside it.
addEventListener('DOMContentLoaded', () => {
  'use strict'; const PAGE = document.documentElement;
  const book = document.querySelector('#living-book'), FLOW = window.FLOW; if (!book || !window.patoq) return;
  const home = book.querySelector('#home'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, fa = () => window.patoq.lang === 'fa', tr = (en, f) => fa() ? f : en;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, num = (n) => fa() ? n.toLocaleString('fa-IR') : String(n), any = (a) => a[Math.floor(Math.random() * a.length)];
  const P = window.patoq, asleep = () => P.choice('sleep') === 'asleep';
  const page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');

  /* ---------- The ground ---------- */
  const ground = document.createElement('div'), hero = document.createElement('button'), say = document.createElement('div');
  ground.className = 'ground'; ground.innerHTML = '<div class="air" aria-hidden="true"></div><div class="soil" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i><div class="way" aria-hidden="true"><div><u></u></div><div><u></u></div><em></em></div><b></b><svg class="goal" viewBox="0 0 44 40" aria-hidden="true"></svg></div><p><button type="button"></button><span></span></p><button type="button" class="mz-ask"></button>';
  hero.type = 'button'; hero.className = 'mz'; hero.innerHTML = window.PAPER.DRAWING; say.className = 'mz-say'; say.innerHTML = '<p role="status"></p><div></div>';
  document.body.append(ground, hero, say);
  const airy = ground.firstChild, soil = airy.nextSibling, stand = soil.querySelector('.goal'), ask = ground.lastChild, wet = soil.querySelector('i'), way = soil.querySelector('.way'), [fresh_, done_] = way.querySelectorAll('div'), heap = way.querySelector('em'), marks = soil.querySelector('b'), where = ground.querySelector('button'), left = ground.querySelector('span'), words = say.firstChild, picks = say.lastChild, legs = [...hero.querySelectorAll('.leg')].map(window.PAPER.leg), arms = home && document.querySelector('.stage') ? [] : [0, 1].map((i) => window.PAPER.arm(hero.querySelector('.body'), i)), body = hero.querySelector('.body');
  // On the first page he plays on a stage (home.js, puppet.js). There the button lies over the puppet, and what he does and how he looks is handed on to it
  const stage = home && document.querySelector('.stage'); let actor = null; const FACE_ = { glad: 'glad', fret: 'fret', cross: 'cross', think: 'think', sleepy: 'sleepy', read: 'think' }, PLAY_ = { wave: 'hello', beckon: 'hello', sip: 'tea', yawn: 'sleepy', nap: 'sleepy', no: 'cross', cheer: 'dance', dance: 'dance', copter: 'jump', flip: 'jump', sneeze: 'jump', lean: 'laugh', season: 'dance', warm: 'tea' }; // a small hop stays a small one there
  where.onclick = () => document.querySelector('.bk-head [data-contents]')?.click();
  const topics = [...book.querySelectorAll('.scene, .bench')].map((box) => ({ box, steps: [...box.querySelectorAll('.step')] })).filter((t) => t.steps.length);
  const idOf = (h) => h?.closest('section[id]')?.id || h?.id || ''; // Quarto puts the name on the section around the heading
  const parts = () => [...book.querySelectorAll('h2')].filter((h) => !h.closest('dialog, details') && h.getClientRects().length);
  // Everything here is measured once and kept. Asking the browser for sizes in every frame makes fast scrolling stutter
  let year = {}, heads = [], title = '', lane = 0, W = 0, H = 0, floor = 0, line = 0, long = 1, size = 46;
  const nameOf = (h) => h?.innerText.replace(/\s*v?[\d۰-۹]+(\.[\d۰-۹]+){2}$/, '').trim() || '';
  let sizes = null; // the size of his words, until they change
  // Where the line is. Safari on a phone changes the height of the page without saying so, so this is asked again whenever the page comes to rest
  function levels() { if (stage) { const s = (stage.place || stage.getBoundingClientRect()), k = Math.min(s.width / 620, s.height / 560), was = line; line = floor = s.bottom - 62 * k; lane = 0; size = 236 * k; hero.style.width = size + 'px'; hero.style.height = 372 * k + 'px'; return Math.abs(line - was) > 1; }
    const s = soil.getBoundingClientRect(), was = line; line = s.bottom - 2; floor = line; lane = ground.offsetHeight - (ground.getBoundingClientRect().bottom - s.top); return Math.abs(line - was) > 1; }
  function measure() {
    W = document.documentElement.clientWidth; H = innerHeight; levels(); title = nameOf(book.querySelector('h1')); sizes = null; long = Math.max(1, document.documentElement.scrollHeight - H); size = hero.offsetWidth || 46; if (stage) levels();
    heads = parts().map((h) => { const y = h.getBoundingClientRect().top + scrollY; return [clamp((y - H * .6) / long), h, nameOf(h), idOf(h), y]; }); let near = -1; const big = heads.filter(([, h]) => h.closest('.part')), show = big.length > 2 ? big : heads; marks.innerHTML = show.filter(([p]) => { if (p - near < .02 || p > .985) return false; near = p; return true; }).map(([p]) => `<s style="inset-inline-start:${(p * 100).toFixed(2)}%"></s>`).join('');
    arrive();
  }

  /* ---------- Where he belongs: on the ground, where the line is filled up to ---------- */
  // The line is always under his feet: on every page, in every season, on a phone too. He walks with it while the page scrolls, and stands still while he explains code
  const spot = () => {
    if (stage) { const s = (stage.place || stage.getBoundingClientRect()); return { x: s.left + s.width / 2 + (actor?.pose?.cx || 0) * size / 236, y: floor }; }
    if (voice?.kind === 'read' && ready) return { x: me.x, y: floor }; 
    const a = size / 2 + 6, tip = asleep() ? a : clamp(clamp(scrollY / long) * W, a, W - size / 2 - (year.stand ? 72 : 26)); return { x: fa() ? W - tip : tip, y: floor }; // at the end he stops before the flag and what stands beside it
  };
  // The step of a picture that is on the screen now, for his briefing
  function reading() {
    const head = parseFloat(getComputedStyle(document.body).paddingTop) || 70;
    for (const t of topics) { const b = t.box.getBoundingClientRect(); if (b.top < floor - 60 && b.bottom > head + H * .4) return { t, i: window.readingStep(t.steps) }; } return null;
  }

  /* ---------- How he moves ---------- */
  const me = { x: 0, y: 0, face: 1, step: 0, held: false, fall: null, game: false }; let frame = 0, last = 0, ready = false;
  // Where he should be and what he should say are only asked when the page stands still
  let goal = null, resting = 0; const settle = () => { clearTimeout(resting); resting = setTimeout(arrive, 160); };
  function arrive() { if (levels()) { H = innerHeight; sizes = null; } goal = spot(); if (follow) { const q = follow.el.getBoundingClientRect(); if (q.bottom < top() + 20 || q.top > foot()) hush('read'); } life('rest'); wake(); }
  function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } }
  function pose(moving, air) {
    const by = Math.round(me.step * 2.2) / 2.2; if (!stage) legs.forEach((leg, i) => { const a = by + i * Math.PI, hx = i ? 27.5 : 16.5, on = moving && !air, up = on ? Math.max(0, Math.cos(a)) : 0; leg(hx, 34, hx + (air ? (i ? 4 : -4) : on ? Math.sin(a) * 6 : 0), 47.2 - (air ? 3 : up * 5), air ? 18 : on ? Math.round(-Math.sin(a) * 16 + up * 8) : 0); });
    if (!stage) arms.forEach((a, i) => { const d = i ? -1 : 1; a.style.rotate = (air ? d * 128 : moving ? Math.round(Math.sin(by + i * Math.PI) * 24) : 0) + 'deg'; }); // they swing against the legs, and go up when he is lifted
    hero.style.transform = `translate3d(${(me.x - size / 2).toFixed(1)}px,${(me.y - size * (stage ? 1.55 : 1.115)).toFixed(1)}px,0)`; body.style.scale = `${me.face} 1`;
  }
  function tick(now) {
    frame = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; let busy = false; bar(); const to = goal || (goal = spot()), x0 = me.x;
    if (me.held || me.game) { /* a hand or the game moves him */ }
    else if (me.fall) { const v = me.fall; v.y += 2300 * dt; me.x = clamp(me.x + v.x * dt, size / 2, W - size / 2); if (me.x <= size / 2 || me.x >= W - size / 2) v.x *= -.7; me.y += v.y * dt; busy = true; if (me.y >= floor) { me.y = floor; if (v.y > 260) { if (!v.hit) snd('land'); v.hit = true; v.y *= -.45; v.x *= .7; } else { me.fall = null; settle(); } } }
    else {
      me.y = floor;
      if (ready && !still) { const go = to.x - me.x, most = Math.max(420, Math.abs(go) * 2.4) * dt; me.x += Math.max(-most, Math.min(most, go * (1 - Math.exp(-dt * 6)))); if (Math.abs(to.x - me.x) > .4) busy = true; else me.x = to.x; } else me.x = to.x;
      ready = true; 
    }
    const dx = me.x - x0, air = !!me.fall || me.held; if (Math.abs(dx) > .3) me.face = Math.sign(dx); me.step += Math.abs(dx) * .075;
    pose(Math.abs(dx) > .15, air); if (!say.hidden) place(); if (busy) wake();
  }
  let shown = '', named = null;
  // The way he has gone. Four pieces are moved, nothing is measured or drawn again, so it costs nothing while the page scrolls.
  // What he has cleared stays clear on this page, also when he walks back: snow, leaves and flowers begin and end at the farthest point he has reached (swept). Each picture is moved back by the same length, so it stands still while its window moves
  let gone = 0, swept = 0, stepped = 0, kicked = 0;
  function fill(p) {
    const far = me.game ? p : swept = Math.max(swept, p), d = fa() ? -1 : 1, q = (far * 100).toFixed(2), rest = ((1 - far) * 100).toFixed(2), move = (box, x) => { box.style.transform = `translateX(${x}%)`; box.firstChild.style.transform = `translateX(${-x}%)`; };
    wet.style.transform = `scaleX(${p.toFixed(4)})`; if (year.line) { move(fresh_, d * q); move(done_, -d * rest); heap.style.transform = `translateX(${((d < 0 ? W * (1 - far) : W * far) + d * size * .34).toFixed(1)}px) scaleX(${d})`; heap.style.opacity = far > .004 && far < .96 && !asleep() ? 1 : 0; }
    const way_ = (p - gone) * W; gone = p; if (Math.abs(way_) > W * .5) return; if (p < far || way_ <= 0) return; stepped += way_; if (stepped > 13) { stepped = 0; kick(p); }
  }
  // Snow, leaves, petals or sand fly up at his feet, only while he clears the way
  function kick(p) {
    const t = performance.now(); if (still || !year.line || t - kicked < 90 || asleep() || airy.childElementCount > 26) return; kicked = t; const [shape, colours] = year.line.kick, x = fa() ? W * (1 - p) : W * p, dir = fa() ? -1 : 1;
    for (let i = 0; i < 2; i++) { const e = document.createElement('i'), px = 3 + Math.random() * 5, far = dir * (10 + Math.random() * 26), up = 9 + Math.random() * 17; e.className = 'bit'; e.innerHTML = `<svg viewBox="0 0 10 12" width="${px.toFixed(0)}">${shape}</svg>`; e.style.cssText = `left:${(x + dir * size * .4).toFixed(0)}px`; e.firstChild.style.fill = any(colours); airy.append(e); e.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${(far * .55).toFixed(0)}px,${-up.toFixed(0)}px) rotate(120deg)`, opacity: 1, offset: .45 }, { transform: `translate(${far.toFixed(0)}px,3px) rotate(260deg)`, opacity: 0 }], { duration: 520 + Math.random() * 260, easing: 'ease-out' }).onfinish = () => e.remove(); }
  }
  function bar() {
    const p = clamp(scrollY / long), n = Math.ceil((1 - p) * 100 - .5); fill(p);
    const text = n ? tr(`${n}% left`, `${num(n)}٪ مونده`) : tr('We made it!', 'رسیدیم!'); if (shown !== text) { shown = left.textContent = text; soil.setAttribute('aria-valuenow', 100 - n); }
    let name = title; for (const q of heads) if (q[0] <= p + .004) name = q[2]; if (named !== name) named = where.textContent = name;
  }

  /* ---------- His one voice ---------- */
  // One thing at a time. What the reader asked for wins over what the page would like to say, and a joke waits for everybody
  const RANK = { joke: 1, news: 2, hover: 2, offer: 3, card: 4, read: 5, quiz: 6 }, ASKED = new Set(['card', 'read', 'quiz']);
  let voice = null, timer = 0, follow = null, line_ = 0;
  // Asleep, only what the reader asks for gets through: a press on him, a line of code, a symbol, a game
  let asking = false; const asked = (run) => { const was = asking; asking = true; try { return run(); } finally { asking = was; } };
  const nap_ = () => stage ? actor && (asleep() && !voice ? actor.act !== 'sleep' && actor.play('sleep') : actor.act === 'sleep' && !asleep() && actor.play('stand')) : hero.classList.toggle('asleep', asleep() && !voice && !me.game && !me.held);
  // A sound answers the hand of the reader, and one is enough: what he says, or what he does
  let touched = -1e4, rang = 0; for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => { touched = performance.now(); }, { capture: true, passive: true });
  const snd = (name, ...how) => { const t = performance.now(); if (t - touched > 2500 || t - rang < 110) return; rang = t; P.sound(name, ...how); };
  const same = (q) => q && voice?.kind === q;
  // [words](address) in his sentences becomes a real link. So does his cousin, his word for an AI. Everything else is only text
  const COUSIN = { en: ['Big Brain', 'https://en.wikipedia.org/wiki/Artificial_intelligence', 'Mirza’s word for artificial intelligence'], fa: ['مخ اعظم', 'https://fa.wikipedia.org/wiki/هوش_مصنوعی', 'اسمی که میرزا روی هوش مصنوعی گذاشته'] };
  function rich(text) {
    const out = [], [name, wiki, title] = COUSIN[fa() ? 'fa' : 'en']; let at = 0; const plain = (s) => { if (s) out.push(window.keepLatin(s)); }; text = String(text);
    if (!text.includes('](') && text.includes(name)) text = text.replace(name, `[${name}](${wiki})`);
    for (const m of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) { plain(text.slice(at, m.index)); at = m.index + m[0].length; const a = document.createElement('a'); a.href = m[2]; a.textContent = m[1]; if (/^https:/.test(m[2])) { a.target = '_blank'; a.rel = 'noopener'; a.className = 'out'; if (m[2] === wiki) { a.title = title; a.classList.add('big'); } } out.push(a); }
    plain(text.slice(at)); return out;
  }
  const key = (text, run, cls = 'do') => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.innerHTML = text; b.onclick = (e) => { e.stopPropagation(); asked(() => run(b)); }; return b; };
  // What he does or says on his own may be heard once in two minutes, not more
  let heard = -12e4, granted = null; const rare = () => { const t = performance.now(); if (t - heard < 12e4) return false; heard = t; return true; }, own = (...what) => { granted ??= rare(); if (granted) P.sound(...what); };
  function talk(kind, content, { keys = [], stay = 0, hum = '' } = {}) {
    if (me.game && kind !== 'quiz' || voice && RANK[voice.kind] > RANK[kind] || asleep() && !asking && !ASKED.has(kind)) return false;
    if (voice?.kind === 'read' && kind !== 'read') release(); clearTimeout(timer); const fresh = voice?.kind !== kind; voice = { kind, y: scrollY, hum }; nap_(); if (kind !== 'card') idle_();
    say.className = 'mz-say on'; say.dataset.kind = kind; say.style.width = say.style.maxWidth = ''; sizes = null; words.replaceChildren(...(Array.isArray(content) ? content : rich(content))); [...words.querySelectorAll('a.big')].slice(1).forEach((a) => a.replaceWith(a.textContent)); words.scrollTop = 0; if (kind !== 'read' || fresh) picks.replaceChildren(...keys);
    // Most of his sentences are silent. He hums where he feels something, and quieter when nobody asked
    const asked_ = asking || ASKED.has(kind); if (hum && (asked_ || rare())) P.sound('say', words.textContent, hum, asked_ ? .32 : .2);
    place(); if (stay) timer = setTimeout(function end() { if (say.matches(':hover, :focus-within')) { timer = setTimeout(end, 1500); return; } hush(kind); }, stay); return true;
  }
  function release() { const f = follow; follow = null; f?.off(); hero.dataset.face === 'read' && feel(''); }
  function hush(kind) {
    if (!voice || kind && !same(kind)) return; clearTimeout(timer); const was = voice; voice = null; if (was.kind === 'read') release(); say.classList.remove('on'); picks.replaceChildren(); if (was.hum) P.sound('hush'); life('hush', was.kind); nap_(); settle();
  }
  /* ---------- The small buttons on his card: sound, sleep, a surprise, the settings ---------- */
  const SIGN = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const SMALL = {
    sound: () => { const on = P.choice('sound') === 'on'; return [on ? P.ICON.loud : P.ICON.silent, on ? tr('Sound off', 'بی‌صدا') : tr('Sound on', 'با صدا'), on]; },
    sleep: () => asleep() ? [SIGN('<circle cx="12" cy="12" r="4"/><path d="M12 3V5M12 19V21M3 12H5M19 12H21M5.600 5.600L7 7M17 17L18.400 18.400M18.400 5.600L17 7M7 17L5.600 18.400"/>'), tr('Wake him up', 'بیدارش کن')] : [SIGN('<path d="M13 4H20L13 11H20M4 11H10L4 17.500H10"/>'), tr('Let him sleep', 'بخوابونش')],
    surprise: () => [SIGN('<rect x="4" y="4" width="16" height="16" rx="3.500"/><path d="M8.500 8.500V8.600M15.500 15.500V15.600M12 12V12.100M15.500 8.500V8.600M8.500 15.500V15.600" stroke-width="2.600"/>'), tr('Surprise me', 'غافلگیرم کن')],
    settings: () => [P.ICON.settings, tr('Settings', 'تنظیمات')],
  };
  const DOES = { sound: () => P.choose('sound', P.choice('sound') === 'on' ? 'off' : 'on'), sleep: () => P.choose('sleep', asleep() ? 'awake' : 'asleep'), surprise: () => { hush(); life('surprise'); }, settings: () => { hush(); P.settings(); } };
  function tray() {
    const row = document.createElement('span'); row.className = 'tray';
    for (const [name, look_] of Object.entries(SMALL)) { const [sign, text, on] = look_(), b = key(sign, DOES[name], 'mini'); b.dataset.small = name; b.title = text; b.setAttribute('aria-label', text); if (on) b.classList.add('on'); row.append(b); } return row;
  }
  const shut = () => { const b = key('×', () => hush(), 'shut'); b.setAttribute('aria-label', tr('Close', 'بستن')); return b; };

  /* ---------- Code, one line at a time ---------- */
  // The line lights up in the page. He puts on his glasses and says what it does, down here. “Next” brings the next line into view
  let back = null, count = null, on = null;
  function read(source, i, keys) {
    if (me.game || i < 0 || i >= source.all) return; if (follow && follow !== source) release();
    const again = follow === source; follow = source; line_ = i; source.light(i); const pair = source.words(i);
    if (!again || !back?.isConnected) { back = key('', () => read(follow, line_ - 1), 'step'); on = key('', () => read(follow, line_ + 1), 'step'); count = document.createElement('span'); }
    if (!talk('read', pair?.[fa() ? 1 : 0] || pair?.[1] || '', { keys: [back, count, on, shut()] })) return;
    if (!back.isConnected) picks.replaceChildren(back, count, on, shut());
    back.textContent = tr('Back', 'قبلی'); on.textContent = tr('Next', 'بعدی'); count.textContent = tr(`${i + 1} of ${source.all}`, `${num(i + 1)} از ${num(source.all)}`); back.disabled = i === 0; on.disabled = i === source.all - 1;
    snd('step', i); feel(source.feel?.(i) || 'read'); look(source.el); show(source.rect(i)); life('read', source, i); if (keys) on.focus({ preventScroll: true });
  }
  const top = () => (parseFloat(getComputedStyle(document.body).paddingTop) || 70) + 12, foot = () => (FLOW.matches && voice && !home ? say.getBoundingClientRect().top : line - lane) - 12;
  function show(r) { // never under the header, never under his words
    if (!r) return; const a = top(), b = foot(), d = r.bottom > b ? Math.min(r.bottom - b, r.top - a) : r.top < a ? r.top - a : 0; if (Math.abs(d) > 1) scrollBy({ top: d, behavior: still ? 'instant' : 'smooth' });
  }
  // The small triangle on the edge of his bubble that points at him. side: the edge it stands on (left, right, down, or none). at: how far along this edge, in pixels. book.css keeps it on the bubble
  const point = (side, at = 0) => { say.dataset.tail = side; say.style.setProperty('--tail', at.toFixed(0) + 'px'); };
  function place() { // beside him and on his line, on the side with more room. On a small screen book.css puts his words right above the bar
    if (stage && voice) say.classList.remove('popup', 'above', 'beside');
    if (stage?.talk && voice && !PAGE.classList.contains('on-road')) { // the first screen: whatever he says stands in one place, beside his face. On a small screen above his head
      const T = stage.talk, long = voice.kind === 'offer' || voice.kind === 'read'; say.classList.add('popup', T.above ? 'above' : 'beside'); say.dataset.near = T.near; say.style.maxWidth = T.width + 'px'; say.style.width = long ? T.width + 'px' : ''; const w = say.offsetWidth, h = say.offsetHeight, X = T.near === 'right' ? T.left + T.width - w : T.left;
      const Y = Math.max(top() - 6, long ? T.bottom - h : T.above ? T.bottom - h - 16 : Math.min(T.bottom - h, T.face - h / 2)); /* a short word stands as high as his face */ if (T.above) point('down', T.tail - X); else point(T.near, T.face - Y); say.style.transform = `translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0)`; return;
    }
    if (stage) { if (!voice) return; const s = (stage.place || stage.getBoundingClientRect()), wide = Math.min(voice.kind === 'offer' ? 420 : 340, W - 24); levels(); let x = spot().x; say.style.maxWidth = wide + 'px'; say.style.width = ''; say.dataset.side = 'over'; const w = say.offsetWidth, h = say.offsetHeight; const y = floor - size * 1.62 - h - 14, high = y < top() - 4, aside = high && W > w + size * 1.6; if (aside) x += (x > W / 2 ? -1 : 1) * (w / 2 + size * .62); const X = clamp(x - w / 2, 12, W - w - 12); point(high ? 'none' : 'down', x - X); say.style.transform = `translate3d(${X.toFixed(1)}px,${Math.max(top(), y).toFixed(1)}px,0)`; return; }
    if (!voice || FLOW.matches && !home) return;
    if (FLOW.matches && voice.kind === 'card') { // the first page on a phone: a card is too long to stand beside him, so it stands above him
      say.style.maxWidth = say.style.width = W - 24 + 'px'; say.dataset.side = 'over'; point('down', me.x - 12); say.style.transform = `translate3d(12px,${Math.max(top(), floor - size - 14 - say.offsetHeight).toFixed(1)}px,0)`; return;
    }
    const kind = voice.kind, gap = size / 2 + 13, right = me.x < W / 2, room = Math.min(kind === 'read' ? 700 : kind === 'card' ? 760 : kind === 'quiz' ? 460 : 680, Math.round(Math.max(120, (right ? W - me.x : me.x) - gap - 12)));
    if (!sizes || Math.abs(room - sizes.room) > 1 && (room < sizes.w || sizes.h > 44)) { say.style.maxWidth = room + 'px'; say.style.width = kind === 'read' ? room + 'px' : ''; sizes = { w: say.offsetWidth, h: say.offsetHeight, room }; } const { w, h } = sizes;
    const Y = floor - 6 - h - Math.max(0, (lane - 8 - h) / 2); say.dataset.side = right ? 'right' : 'left'; point(right ? 'left' : 'right', floor - size * .5 - Y); say.style.transform = `translate3d(${(right ? me.x + gap : me.x - gap - w).toFixed(1)}px,${Y.toFixed(1)}px,0)`;
  }

  /* ---------- One card for each part: what it is, an example, what to try, how to know it is right ---------- */
  // From `checklist` (three sentences) and `notes` (an example from daily life) of mirza.json, and `links` where another page helps
  function section(has) { // the last heading above the reading line that is in the list
    let id = ''; for (const [, , , q, y] of heads) if (y - scrollY < H * .72 && (!has || has[q])) id = q; return id;
  }
  const NOTES = Object.entries(window.SIMPLE?.[page] || {}).map(([name, [en, f]]) => { // 'uncertainty+1' is the second step of that section
    const [id, n] = name.split('+'), h = book.querySelector(`#${CSS.escape(id)}`)?.querySelector('h2') || book.querySelector(`h2#${CSS.escape(id)}`); let e = h && (h.closest('.step') || h.parentElement); for (let i = 0; e && i < (+n || 0); i++) e = e.nextElementSibling; return { id, el: e, en, f };
  }).filter((q) => q.el);
  const note = (id) => { const near = NOTES.filter((q) => q.id === id); return near.filter((q) => q.el.getBoundingClientRect().top < H * .72).pop() || near[0]; };
  function briefing() {
    const own = window.BRIEF?.[page] || {}, all = window.BRIEF?.any || {}; let id = '';
    const now = reading(); if (now) for (let i = now.i; i >= 0 && !id; i--) id = idOf(now.t.steps[i]?.querySelector('h2')); if (!id) id = section();
    const lines = own[id] || all[id] || own.page || all.page; return { id, lines: lines?.[fa() ? 1 : 0] };
  }
  function card() {
    const { id, lines } = briefing(), hard = note(id), more = window.LINKS?.[page]?.[id]; if (!lines) return false;
    const row = (name, text, cls = '') => { const e = document.createElement('span'); e.className = cls; if (name) { const b = document.createElement('b'); b.textContent = name; e.append(b, ' '); } e.append(...rich(text)); return e; };
    const rows = [row('', lines[0], 'is')]; if (hard) rows.push(row('', hard[fa() ? 'f' : 'en'].join(' '), 'like'));
    rows.push(row(tr('Try it:', 'امتحان کن:'), lines[1]), row(tr('How do you know it is right?', 'از کجا بفهمی درسته؟'), lines[2])); if (more) rows.push(row('', more[fa() ? 1 : 0], 'more'));
    return talk('card', rows, { keys: [shut(), tray()] });
  }

  /* ---------- He is alive ---------- */
  // Every act is short and ends. Between two acts nothing runs: only a timer waits. In a lesson the acts are small and rare, so that they do not disturb the reader
  const eyes = hero.querySelector('.eyes'), lip = hero.querySelector('.lip'); let next = 0, acts = [], alone = 0, mine = [];
  body.insertAdjacentHTML('beforeend', '<g class="tea"><path d="M34 27.5h7.4c0 3-1.7 3.4-1.7 5.2s1.4 2.4 1.4 5h-6.8c0-2.6 1.4-3.2 1.4-5S34 30.500 34 27.500Z" fill="#fff" opacity=".55"/><path d="M35 30h5.400c-.4 1.200-1.200 1.600-1.200 2.700 0 1.700 1.200 2.300 1.300 4.300h-5.600c.1-2 1.300-2.600 1.300-4.300 0-1.100-.8-1.500-1.200-2.700Z" fill="#b04a1c"/></g><g class="zz"><path d="M35 8h5l-5 6h5M42-1h4l-4 5h4"/></g>');
  const byHand = (ms) => `steps(${Math.max(2, Math.round(ms / 83))}, end)`, spin_ = (el, frames, ms, times = 1) => { const a = el.animate(frames.map((f) => ({ easing: 'ease-in-out', ...f })), { duration: ms, iterations: times, easing: byHand(ms) }); mine.push(a); return a; };
  // His faces are in the drawing from the start. A face is one word on the button (feel), and book.css shows the pieces that belong to it
  body.insertAdjacentHTML('beforeend', `<g class="specs" fill="none" stroke="#e8b64c" stroke-width="1.5"><circle cx="19" cy="19.8" r="4.5"/><circle cx="27" cy="19.8" r="4.5"/><path d="M14.5 19H11.500M31.500 19H34"/></g>
    <path class="glad" d="M16.4 21.400q2.600-4.600 5.200 0M24.400 21.400q2.600-4.600 5.200 0" fill="none" stroke="#f4efe6" stroke-width="2" stroke-linecap="round"/>
    <path class="fret" d="M16 17.200L20.600 15.500M25.400 15.500L30 17.200" fill="none" stroke="#f4efe6" stroke-width="1.700" stroke-linecap="round"/><path class="grim" d="M16 15.600L20.800 17.500M25.200 17.500L30 15.600" fill="none" stroke="#f4efe6" stroke-width="1.700" stroke-linecap="round"/>
    <g class="hand"><path d="M36.500 27Q42 25 42.500 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="42.500" cy="16.500" r="2.600" fill="currentColor"/></g>
    <g class="dots" fill="currentColor"><circle cx="33" cy="7" r="1.300"/><circle cx="37.500" cy="4.500" r="1.700"/><circle cx="42.500" cy="1.500" r="2.200"/></g>
    <g class="cap"><path d="M8 12.500Q13 1.500 25 1Q37 1.500 42 13L37.500 12.500Q36 9 33.500 8.500L36 12.500Z" fill="#46669f"/><path d="M7.500 12.800H36.500" stroke="#f4efe6" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="14" r="2.500" fill="#f4efe6"/></g>`);
  body.insertAdjacentHTML('beforeend', '<g class="wear"></g><g class="prop"></g>'); const wear = body.querySelector('.wear'), prop = body.querySelector('.prop');
  const [armL, armR] = arms, reach = (a, list, ms, times = 1) => a && spin_(a, list.map((q) => ({ transform: `rotate(${q}deg)` })), ms, times), both = (list, ms, times = 1) => { reach(armL, list, ms, times); reach(armR, list.map((q) => -q), ms, times); };
  // What his right hand does while he holds something: [how far up, how long]
  const HOLDS = { cocoa: [62, 8600], icecream: [58, 5200], fan: [48, 4200], umbrella: [28, 5200], sniff: [66, 3600], sip: 0 };
  const T_ = (...list) => list.map((transform) => ({ transform })), svg = hero.firstChild, hand = hero.querySelector('.hand'), tea = hero.querySelector('.tea'), zz = hero.querySelector('.zz');
  const blink = () => { if (!still && !document.hidden && !hero.classList.contains('asleep')) eyes.animate(T_('scaleY(1)', 'scaleY(.12)', 'scaleY(1)'), { duration: 170 }); setTimeout(blink, 2200 + Math.random() * 3200); };
  const longer = (ms) => (ACTS[hero.dataset.act]?.[0] || 0) > ms, quit = () => { stop(); hero.classList.remove('waving'); delete hero.dataset.act; }, idle_ = () => { if (longer(2500) && !longer(1e5)) quit(); };
  const hop = (n = 1, h = 9) => spin_(svg, T_('none', 'translateY(2px) scale(1.06,.93)', `translateY(${-h}px) scale(.97,1.04)`, 'none'), 360, n);
  const stroll = (dx, wait, then) => { const at0 = me.x; goal = { x: clamp(at0 + dx, size / 2 + 4, W - size / 2 - 4), y: floor }; wake(); setTimeout(() => { if (me.held || me.fall) return; then?.(); setTimeout(() => { goal = spot(); wake(); }, wait); }, 520); };
  const ahead = () => fa() ? -1 : 1; // the way of reading
  const ACTS = {
    beckon: [3400, () => { stroll(ahead() * 60, 1500, () => { me.face = -ahead(); wake(); hop(3, 11); spin_(eyes, T_('none', 'translateX(-3px)', 'translateX(-3px)', 'none'), 1300); }); }],
    look: [2600, () => spin_(eyes, T_('none', 'translateX(3.4px)', 'translateX(3.4px)', 'translateX(-3.4px)', 'translateX(-3.4px)', 'none'), 2500)],
    sip: [4200, () => { spin_(tea, [{ opacity: 0, transform: 'translate(3px,6px)' }, { opacity: 1, transform: 'translate(0,2px)', offset: .15 }, { opacity: 1, transform: 'translate(-9px,-5px) rotate(-24deg)', offset: .4 }, { opacity: 1, transform: 'translate(-9px,-5px) rotate(-30deg)', offset: .58 }, { opacity: 1, transform: 'translate(0,2px)', offset: .8 }, { opacity: 0, transform: 'translate(3px,6px)' }], 4000); reach(armR, [0, 20, 74, 80, 20, 0], 4000); spin_(lip, T_('none', 'none', 'none', 'scaleY(1.14)', 'scaleY(.94)', 'none', 'none'), 4000); spin_(eyes, T_('scaleY(1)', 'scaleY(1)', 'scaleY(.2)', 'scaleY(.2)', 'scaleY(1)', 'scaleY(1)'), 4000); }],
    wave: [2200, () => { hero.classList.add('waving'); spin_(hand, T_('rotate(0)', 'rotate(22deg)', 'rotate(-8deg)', 'rotate(22deg)', 'rotate(0)'), 1900); setTimeout(() => hero.classList.remove('waving'), 2100); }],
    yawn: [2600, () => { spin_(eyes, T_('none', 'scaleY(.12)', 'scaleY(.12)', 'none'), 2300); spin_(lip, T_('none', 'translateY(1px) scaleY(1.9)', 'translateY(1px) scaleY(1.9)', 'none'), 2300); spin_(svg, T_('none', 'rotate(-6deg)', 'rotate(-6deg)', 'none'), 2300); both([0, 140, 146, 0], 2300); }],
    no: [900, () => spin_(svg, T_('none', 'translateX(-4px)', 'translateX(4px)', 'translateX(-3px)', 'none'), 620)],
    cheer: [1500, () => { hop(3, 16); both([0, 150, 150, 0], 1300); spin_(lip, T_('none', 'scaleY(1.35)', 'none'), 300, 4); }],
    hop: [1000, () => hop(2, 8)],
    lean: [2200, () => { spin_(svg, T_('none', 'rotate(-7deg)', 'rotate(-7deg)', 'rotate(6deg)', 'none'), 2100); both([0, 26, 26, 12, 0], 2100); }],
    dance: [3000, () => { reach(armL, [0, 125, 0, 20, 0], 720, 4); reach(armR, [0, -20, 0, -125, 0], 720, 4); spin_(svg, T_('none', 'translate(-6px,-3px) rotate(-9deg)', 'none', 'translate(6px,-3px) rotate(9deg)', 'none'), 720, 4); spin_(lip, T_('none', 'scaleY(1.2)', 'none'), 360, 8); }],
    copter: [2600, () => { both([0, 70, 80, 70, 0], 2400); spin_(lip, T_('scaleX(1)', 'scaleX(-1)', 'scaleX(1)'), 170, 14); spin_(svg, T_('none', 'translateY(-26px)', 'translate(7px,-30px)', 'translate(-7px,-27px)', 'translateY(-26px)', 'none'), 2400); }],
    flip: [1100, () => spin_(svg, [{ transform: 'none' }, { transform: 'translateY(-28px) rotate(190deg)', offset: .5 }, { transform: 'rotate(360deg)' }], 900)],
    sneeze: [1700, () => { spin_(svg, [{ transform: 'none' }, { transform: 'rotate(-9deg)', offset: .6 }, { transform: 'translateX(-5px) rotate(15deg)', offset: .68 }, { transform: 'none' }], 1600); spin_(lip, [{ transform: 'none' }, { transform: 'scaleY(.9)', offset: .6 }, { transform: 'scaleY(1.9)', offset: .68 }, { transform: 'scaleY(.8)', offset: .8 }, { transform: 'none' }], 1600); }],
    nap: [8000, () => { spin_(svg, [{ transform: 'none' }, { transform: 'translateY(3px) scale(1.05,.92)', offset: .1 }, { transform: 'translateY(3px) scale(1.05,.94)', offset: .94 }, { transform: 'none' }], 7800); spin_(eyes, [{ transform: 'none' }, { transform: 'scaleY(.1)', offset: .08 }, { transform: 'scaleY(.1)', offset: .95 }, { transform: 'none' }], 7800); spin_(zz, [{ opacity: 0, transform: 'none' }, { opacity: 1, offset: .3 }, { opacity: 0, transform: 'translate(4px,-9px)' }], 2400, 3); }],
  };
  const hold = (shape, frames, ms) => { prop.innerHTML = shape; window.PAPER.dress(prop); return spin_(prop, frames, ms); };
  // What he does in one season only is drawn in seasons.js. It borrows his body: hold (something in his hand), spin (move a part), after (a moment later, if he still does it)
  Object.assign(ACTS, window.SEASONS.acts({ hold, spin: spin_, T: T_, svg, lip, eyes, wear, prop, hop, feel, sound: own, face: (d) => { me.face = d; wake(); }, wave: (on) => hero.classList.toggle('waving', on), after: (name, ms, run) => setTimeout(() => { if (hero.dataset.act === name) run(); }, ms) }));
  let warm = 0; const pick = (name) => name === 'warm' ? year.warm?.[warm++ % year.warm.length] : name === 'season' ? any(year.acts || ['hop']) : name;
  const RING = { sip: 'slurp', sneeze: 'sneeze' };
  const free = () => ready && !frame && !me.game && !me.held && !me.fall && !voice && !document.hidden && !hero.hidden;
  function stop() { for (const a of mine) a.cancel(); mine = []; }
  function act(name) { if (stage) { if (!actor || still || asleep() && !voice) return; const to = PLAY_[name]; if (to === 'sleepy' || to === 'cross') actor.feel(to, 3500); else if (to && ['stand', 'hello', 'jump'].includes(actor.act)) actor.play(to); return; }
    name = pick(name); granted = asking || null; if (still || !ACTS[name] || me.held || me.fall || asleep() && !voice) return; clearTimeout(next); stop(); const [ms, go] = ACTS[name]; hero.dataset.act = name; if (RING[name]) own(RING[name]); go(); if (HOLDS[name]) { const [up, ms_] = HOLDS[name]; reach(armR, [0, up, up, up, up, up, 0], ms_); } next = setTimeout(() => { delete hero.dataset.act; live(); }, ms); }
  function live() { // choose the next act. More on the first page, few and small beside a text
    clearTimeout(next); if (still || stage || asleep()) return; const late = PAGE.classList.contains('mz-late'), rest = home ? 2600 + Math.random() * 2600 : 13000 + Math.random() * 14000;
    next = setTimeout(() => {
      if (!free()) { live(); return; } alone++; if (!acts.length) acts = [...(home ? ['look', 'sip', 'dance', 'copter', 'lean', 'flip', 'sneeze', 'hop'] : ['look', 'sip', late ? 'yawn' : 'lean', 'sneeze']), ...(year.acts || [])].sort(() => Math.random() - .5);
      if (year.warm && alone % 4 === 2) { flurry(); act('warm'); return; } // it snows a little, nobody moves, and he is cold: each time he warms himself in another way
      act(home && alone % 4 === 2 ? 'beckon' : alone > (home ? 14 : 7) && alone % 4 === 0 ? 'nap' : acts.pop());
    }, rest);
  }
  addEventListener('scroll', () => { alone = 0; if (longer(5000)) { quit(); live(); /* the page moves on: the fire is out, the blanket away */ } }, { passive: true });
  if (!still && !stage) { setTimeout(blink, 1500); live(); }

  /* ---------- The season: his clothes, what stands at the end of the line, and what falls on it ---------- */
  // The large Mirza wears only the red hat, until the days of the new year are over (seasons.js). The other seasons are in his window, so that his antenna is seen
  const hat = () => actor?.wear(window.SEASONS.now() === 'christmas' ? year.wear : '');
  const tiles = {}; function dress() {
    const name = window.SEASONS.now(); year = window.SEASONS.ALL[name] || {}; acts = []; if (name) PAGE.dataset.season = name; else delete PAGE.dataset.season;
    if (stage) { hat(); return; } wear.innerHTML = year.wear || ''; stand.innerHTML = year.stand || ''; window.PAPER.dress(wear, undefined, true); window.PAPER.dress(stand, undefined, true); airy.replaceChildren(); const L = year.line, tile = (s, e) => { if (!s) { e.style.backgroundImage = 'none'; return; } window.PAPER.soon(() => { e.style.backgroundImage = tiles[s] ??= window.PAPER.tile(s, 150, 12); }); }; way.hidden = !L; ground.classList.toggle('feast', !!year.finish);
    if (L) { tile(L.ahead, fresh_.firstChild); tile(L.behind, done_.firstChild); heap.innerHTML = `<svg viewBox="0 0 24 12" width="24" height="12">${L.heap}</svg>`; window.PAPER.dress(heap, undefined, true); fill(clamp(scrollY / long)); }
  }
  // It falls once and for a few seconds, only in the strip above the line. The browser moves the pieces without this script
  function flurry(n = Math.round(clamp(W / 90, 6, 16)), playing = false) {
    if (still || stage || document.hidden || airy.querySelector('i:not(.bit)') || !year.wear || me.game && !playing) return; const tall = lane + 8;
    if (!year.fall) { const sun = document.createElement('i'); sun.className = 'sun'; airy.append(sun); sun.animate([{ transform: `translateY(${tall}px)`, opacity: 0 }, { transform: 'none', opacity: 1, offset: .35 }, { transform: 'none', opacity: 1, offset: .7 }, { transform: `translateY(${tall}px)`, opacity: 0 }], { duration: 9000, easing: 'ease-in-out' }).onfinish = () => sun.remove(); return; }
    const [shape, colours] = year.fall, snow = shape.includes('circle');
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i'), px = snow ? 4 + Math.random() * 5 : 11 + Math.random() * 5, drift = (Math.random() - .5) * 90, turn = snow ? 0 : 160 + Math.random() * 260; e.innerHTML = `<svg viewBox="0 0 10 12" width="${px.toFixed(0)}">${shape}</svg>`; e.style.cssText = `left:${((i + Math.random()) / n * 100).toFixed(1)}%;color:rgba(0,0,0,.25)`; e.firstChild.style.fill = any(colours); airy.append(e);
      e.animate([{ transform: 'translate(0,-10px)', opacity: 0 }, { opacity: 1, offset: .15 }, { transform: `translate(${(drift * .7).toFixed(0)}px,${(tall * .6).toFixed(0)}px) rotate(${(turn * .6).toFixed(0)}deg)`, offset: .6 }, { opacity: 1, offset: .85 }, { transform: `translate(${drift.toFixed(0)}px,${tall}px) rotate(${turn.toFixed(0)}deg)`, opacity: 0 }], { duration: 3600 + Math.random() * 3200, delay: Math.random() * 2600, fill: 'backwards', easing: 'linear' }).onfinish = () => e.remove();
    }
  }
  stand.addEventListener('click', (e) => { e.stopPropagation(); if (me.game) return; flurry(); if (window.SEASONS.now() === 'christmas') snd('bells'); asked(() => life('season')); });

  /* ---------- His faces ---------- */
  let faced = 0;
  function feel(face = '', ms = 0) { if (face && asleep() && !voice) return; if (stage) { if (actor && (!face || FACE_[face])) actor.feel(FACE_[face], ms); return; } clearTimeout(faced); if (face) hero.dataset.face = face; else delete hero.dataset.face; if (ms) faced = setTimeout(() => feel(follow ? 'read' : ''), ms); }
  // He looks at what you touched. This moves two small shapes, once
  function look(at) {
    if (still || hero.classList.contains('asleep')) return; const r = at.getBoundingClientRect ? at.getBoundingClientRect() : { left: at.x, width: 0, top: at.y, height: 0 }, dx = r.left + r.width / 2 - me.x, dy = r.top + r.height / 2 - me.y;
    eyes.style.translate = `${(clamp(dx / 260, -1, 1) * 2.6 * me.face).toFixed(1)}px ${(clamp(dy / 400, -1, 1) * 1.6).toFixed(1)}px`; clearTimeout(looked); looked = setTimeout(() => { eyes.style.translate = ''; }, 1600);
  } let looked = 0;
  addEventListener('pointerdown', (e) => { if (!me.game && !hero.contains(e.target)) look({ x: e.clientX, y: e.clientY }); }, { passive: true });

  /* ---------- Fast scrolling: he puts on his headband and runs, as in the running part of Arash's own site ---------- */
  for (const b of document.querySelectorAll('.mz .body')) b.insertAdjacentHTML('beforeend', '<g class="band"><rect x="6.6" y="11" width="30.8" height="3"/><path d="M7 12.4Q2 11-4 13M7 12.8Q3 15-2 18"/></g>');
  // Every piece of him becomes paper. What he wears and holds follows when he puts it on
  if (!stage) { window.PAPER.dress(body, undefined, true); addEventListener('patoq:choice', ({ detail: { what } }) => { if (what === 'colours') for (const e of [body, stand, heap]) window.PAPER.redo(e); }); }
  const run = PAGE.classList; let y0 = scrollY, t0 = 0, rested = 0;
  addEventListener('scroll', () => { // only a class changes here, so it costs nothing while the page moves
    const t = performance.now(), dt = t - t0; if (dt < 40) return; const speed = Math.abs(scrollY - y0) / dt * 1000; y0 = scrollY; t0 = t;
    if (dt < 250 && speed > H * 2.2 && !me.game) { if (!run.contains('running')) run.add('running'); clearTimeout(rested); rested = setTimeout(() => run.remove('running'), 900); wake(); }
  }, { passive: true });

  const spin = (el, frames, ms) => still ? null : el.animate(frames.map((f) => ({ easing: 'ease-in-out', ...f })), { duration: ms, easing: byHand(ms) });
  const TRICKS = [
    [(e) => spin(e, [{ transform: 'none' }, { transform: 'translateY(6px) scale(1.12,.84)', offset: .15 }, { transform: 'translateY(-90px) scale(.94,1.08)', offset: .5 }, { transform: 'translateY(4px) scale(1.1,.88)', offset: .88 }, { transform: 'none' }], 820), 'Almost touched the stars!', 'یه ذره مونده بود دستم به ستاره‌ها برسه!'],
    [(e) => spin(e, [{ transform: 'none' }, { transform: 'translateY(-60px) rotate(200deg)', offset: .5 }, { transform: 'rotate(360deg)' }], 760), 'Is my moustache still straight?', 'سبیلم هنوز صافه؟'],
    [(e) => { e.classList.add('goggles'); setTimeout(() => e.classList.remove('goggles'), 5200); spin(e, [{ transform: 'none' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'none' }], 1300); }, 'Whoa. I can see your DNA from here!', 'اوه! از اینجا دی‌ان‌ای‌ات رو می‌بینم!'],
    [(e) => { if (still) return; const two = e.cloneNode(true); two.classList.add('twin'); e.parentElement.append(two); spin(two, [{ transform: 'none' }, { transform: 'translateX(-54px)', offset: .3 }, { transform: 'translateX(-54px) translateY(-16px)', offset: .5 }, { transform: 'translateX(-54px)', offset: .7 }, { transform: 'none' }], 2200).onfinish = () => two.remove(); spin(e, [{ transform: 'none' }, { transform: 'scale(1.3,.9)', offset: .12 }, { transform: 'none', offset: .3 }, { transform: 'none' }], 2200); }, 'Mitosis! One of me was not enough.', 'تقسیم سلولی! یکی از من کم بود.'],
    [(e) => spin(e, [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ transform: `translateX(${i % 2 ? 9 : i % 4 ? -9 : 0}px) translateY(${i % 2 ? -7 : 0}px) rotate(${i % 2 ? 9 : i % 4 ? -9 : 0}deg)` })), 1900), 'This is how a double helix dances.', 'مارپیچ دوتایی این‌جوری می‌رقصه.'],
    [(e) => spin(e, [{ transform: 'none' }, { transform: 'scale(3)', offset: .25 }, { transform: 'scale(3)', offset: .7 }, { transform: 'none' }], 1800), 'Overexpressed. Give me a second.', 'زیادی بیان شدم! یه لحظه صبر کن.'],
  ];

  /* ---------- A press, a throw, and the end of a conversation ---------- */
  const pressed = (e) => { if (me.game) return; const h = stage && e?.clientY ? (hero.getBoundingClientRect().bottom - e.clientY) / size : 0; asked(() => life('press', h > 1.18 ? 'antenna' : h > .82 ? 'eyes' : h > .56 ? 'moustache' : h > .34 ? 'belly' : h ? 'feet' : '')); };
  ask.onclick = (e) => { e.stopPropagation(); pressed(); };
  let from = null;
  hero.addEventListener('pointerdown', (e) => { if (me.game || e.button || FLOW.matches && !stage) return; from = { x: e.clientX, y: e.clientY, t: e.timeStamp, vx: 0, vy: 0, id: e.pointerId }; hero.setPointerCapture(e.pointerId); });
  // On the stage home.js carries him: it only hears how far the hand went, and how fast it let go
  if (stage) hero.addEventListener('pointermove', (e) => { if (!from) return; const dx = e.clientX - from.x, dy = e.clientY - from.y, dt = Math.max(1, e.timeStamp - from.t) / 1000; if (!me.held && Math.hypot(dx, dy) > 9) { if (FLOW.matches && Math.abs(dy) > Math.abs(dx) * 1.2 && scrollY > 40) { from = null; return; } me.held = true; hush(); hero.classList.add('held'); snd('lift'); life('lifted'); } if (!me.held) return; from.vx = mix(from.vx, (e.clientX - (from.lx ?? e.clientX)) / dt, .4); from.vy = mix(from.vy, (e.clientY - (from.ly ?? e.clientY)) / dt, .4); from.lx = e.clientX; from.ly = e.clientY; from.t = e.timeStamp; dispatchEvent(new CustomEvent('patoq:lift', { detail: { phase: 'move', dx, dy } })); });
  hero.addEventListener('pointermove', (e) => { if (!from || stage) return; if (!me.held && Math.hypot(e.clientX - from.x, e.clientY - from.y) > 7) { me.held = true; me.fall = null; hush(); hero.classList.add('held'); nap_(); snd('lift'); } if (!me.held) return; const dt = Math.max(1, e.timeStamp - from.t) / 1000, x = e.clientX, y = e.clientY + size * .6; from.vx = mix(from.vx, (x - me.x) / dt, .4); from.vy = mix(from.vy, (y - me.y) / dt, .4); from.t = e.timeStamp; me.x = x; me.y = y; wake(); });
  const drop = () => { if (stage && me.held) { me.held = false; hero.classList.remove('held'); hero.dataset.thrown = '1'; setTimeout(() => delete hero.dataset.thrown, 60); dispatchEvent(new CustomEvent('patoq:lift', { detail: { phase: 'drop', vx: clamp(from?.vx || 0, -1500, 1500), vy: clamp(from?.vy || 0, -1500, 1500) } })); from = null; return; } if (me.held) { me.held = false; hero.classList.remove('held'); me.fall = { x: clamp(from.vx, -1600, 1600), y: clamp(from.vy, -1700, 1700) }; hero.dataset.thrown = '1'; setTimeout(() => delete hero.dataset.thrown, 60); nap_(); wake(); } from = null; };
  hero.addEventListener('pointerup', drop); hero.addEventListener('pointercancel', drop);
  hero.addEventListener('click', (e) => { e.stopPropagation(); if (!hero.dataset.thrown) pressed(e); });
  addEventListener('click', (e) => { if (voice && !me.game && !say.contains(e.target) && !follow?.el.contains(e.target)) hush(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && voice && !me.game) hush(); });
  // Reading always wins: when the reader scrolls on, he stops talking. Only the walk through code stays while its code is on the screen
  addEventListener('scroll', () => { if (voice && !me.game && voice.kind !== 'read' && Math.abs(scrollY - voice.y) > (ASKED.has(voice.kind) ? H * .3 : 30)) hush(); settle(); if (!me.game) goal = spot(); wake(); }, { passive: true });

  /* ---------- What the other scripts may ask of him ---------- */
  let life = () => {}; const cue = (text) => { if (asleep()) text = ''; ask.classList.toggle('cue', !!text); ask.textContent = text || tr('Explain', 'ساده بگو'); };
  window.mirza = { talk, hush, read, card, feel, act, look, cue, tray, asked, flurry, snd, section, note, rich, key, still, home, page, fa, tr, num, any, TRICKS, trick: (i) => { if (stage) actor?.play(['jump', 'jump', 'space', 'cell', 'dance', 'jump'][i % TRICKS.length]); else TRICKS[i % TRICKS.length][0](svg); return TRICKS[i % TRICKS.length][fa() ? 2 : 1]; }, hop, wide: () => !FLOW.matches,
    get asleep() { return asleep(); }, get voice() { return voice?.kind || ''; }, get playing() { return me.game; }, get busy() { return me.held || !!me.fall || me.game; }, get at() { return clamp(scrollY / long); }, get seen() { return heads.filter(([, , , , y]) => y - scrollY < H * .72).length; }, get heads() { return heads.map(([, , name, id, y]) => ({ name, id, y })); }, onlife(run) { life = run; }, measure };

  /* ---------- The games live in games.js and borrow his body and his voice ---------- */
  // In a game his line is the way to the flag: one step for each answer. 
  function walk(p) {
    const from_ = gone, a = me.x, tip = clamp(p * W, size / 2 + 6, W - size / 2 - (year.stand ? 72 : 26)), b = fa() ? W - tip : tip, t0 = performance.now(); if (Math.abs(b - a) < 1) { fill(p); return; } me.face = Math.sign(b - a);
    const go = (t) => { const k = clamp(still ? 1 : (t - t0) / 640), x = me.x, e = k * k * (3 - 2 * k); me.x = mix(a, b, e); fill(mix(from_, p, e)); me.step += Math.abs(me.x - x) * .075; pose(k < 1, false); if (voice) { sizes = null; place(); } if (k < 1 && me.game) requestAnimationFrame(go); }; requestAnimationFrame(go);
  }
  Object.assign(window.mirza, window.patoqGames({ me, walk, flurry: () => flurry(undefined, true), hero, say, words, picks, home, still, tr, fa, num, any, clamp, mix, spin, pose, rich, feel, act, wake: arrive, calm: () => hush(), hide: () => hush(), place: () => { sizes = null; place(); }, room: () => ({ W, H, floor: line, size }), tell: (text, stay) => talk('quiz', text, { stay, keys: [] }) }));

  function change() {
    hero.setAttribute('aria-label', tr('Ask Mirza', 'از میرزا بپرس')); cue(''); soil.setAttribute('aria-label', tr('Progress on this page', 'چقدر از این صفحه رو خوندی')); where.setAttribute('title', tr('Contents', 'فهرست')); for (const e of [ground, say]) { e.lang = window.patoq.lang; e.dir = fa() ? 'rtl' : 'ltr'; }
    dress(); nap_(); const f = follow, i = line_; measure(); if (f) read(f, i); else hush();
  }
  addEventListener('patoq:stage', ({ detail }) => { actor = detail; hat(); ready = false; let cx = 0; actor.onframe = (p) => { if (Math.abs(p.cx - cx) > 2) { cx = p.cx; goal = spot(); wake(); } }; measure(); nap_(); }); if (stage) for (const n of ['patoq:moved']) addEventListener(n, () => { levels(); goal = spot(); wake(); if (voice) place(); }, { passive: true });
  FLOW.addEventListener('change', () => { hush(); ready = false; measure(); }); addEventListener('resize', measure); window.visualViewport?.addEventListener('resize', settle); addEventListener('pageshow', settle); addEventListener('patoq:change', change); new ResizeObserver(measure).observe(book); document.fonts?.ready.then(measure); change();
  addEventListener('patoq:choice', ({ detail: { what } }) => {
    if (what === 'season') { dress(); flurry(); live(); }
    if (what === 'sound') P.sound('say', tr('Do, re, mi!', 'دو، ر، می!'), 'joy'); // so you hear at once that it is on
    if (what === 'sleep') { P.sound(asleep() ? 'sleep' : 'wake'); if (asleep()) { hush(); stop(); cue(''); feel(''); } nap_(); goal = spot(); wake(); live(); }
    const old = say.querySelector('.tray'); if (old) { const at = document.activeElement?.dataset?.small, fresh = tray(); old.replaceWith(fresh); fresh.querySelector(`[data-small="${at}"]`)?.focus({ preventScroll: true }); }
  });
  dispatchEvent(new Event('mirza:ready'));
});
