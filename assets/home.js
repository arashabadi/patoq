// First page: the line, the gathering, Mirza, and the short readings that open from it.
addEventListener('DOMContentLoaded', () => { // the shared script runs first
  'use strict';
  const root = document.querySelector('#home'); if (!root) return;
  const $ = (q, e = root) => e.querySelector(q), $$ = (q, e = root) => [...e.querySelectorAll(q)], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = window.patoq.lang;
  // Old addresses of the short readings
  const OLD = { life: 'biology_fundamentals.html', reason: 'mathematics_fundamentals.html', make: 'computer_science_fundamentals.html', genomes: 'omics-data.html#genomics', regulation: 'omics-data.html#epigenomics', molecules: 'omics-data.html#proteomics', cells: 'omics-data.html#transcriptomics', structure: 'modeling-simulation.html#molecular-modeling-and-dynamics', systems: 'modeling-simulation.html#systems-biology', evolution: 'modeling-simulation.html#computational-ecology-evolution-and-phylogenetics', engineering: 'specialized-topics.html#genetic-engineering' };
  const moved = () => { const to = OLD[location.hash.replace('#chapter/', '')]; if (to && location.hash.startsWith('#chapter/')) location.replace(to); }; moved(); addEventListener('hashchange', moved);

  /* One object for each chapter, standing on the line */
  for (const e of $$('.thing')) e.innerHTML = window.SYMBOLS?.[e.dataset.symbol] || '';

  function speak() {
    lang = window.patoq.lang; root.lang = lang; root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    const last = window.patoq.last, a = $('.again'); a.hidden = !last; if (last) { a.href = last[0]; a.textContent = lang === 'fa' ? 'ادامه: ' + last[2] : 'Continue: ' + last[1]; }
    said = -1; measure();
  }

  /* The way follows the eye: along a row in reading order, down, back through the gap between two rows, and along the next one.
     Horizontal stretches are where he talks */
  const HELLO = ['I am Mirza! Come, I know the way.', 'من میرزا هستم! بیا، راه رو بلدم.'], INVITE = ['Scroll down with me!', 'با من بیا، اسکرول کن!'], SAYS = [
    ['Not sure where to go? Start with a question.', 'نمی‌دونی از کجا شروع کنی؟ یه سوال انتخاب کن.'],
    ['Three tools, and the rest becomes easy.', 'سه تا ابزار، بعدش بقیه‌اش راحته.'],
  ];
  const main = $('main'), svg = $('.channel'), way = $('.way'), water = $('.channel > .water'), wet = $('#wet path'), flow = $('.flow'), hero = $('.walker'), speech = $('.speech'), legs = $$('.legs path', hero), lip = $('.lip', hero);
  let met = false; // has he said his name?
  let W = 0, keys = [], runs = [], corners = [], total = 1, at = 0, want = 0, said = -1, jump = 0, vy = 0, phase = 0, face = 1, then = 0, near = false;
  function measure() {
    const box = main.getBoundingClientRect(), rtl = root.dir === 'rtl', edge = parseFloat(getComputedStyle(root).getPropertyValue('--edge')) || 5, m = Math.max(11, innerWidth * edge / 100 / 2); W = box.width;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize), stops = [{ y: $('.calm').getBoundingClientRect().bottom - box.top, say: met ? INVITE : HELLO }];
    for (const e of $$('.run, .thing')) {
      const y = e.getBoundingClientRect().bottom - box.top; if (stops.some((q) => Math.abs(q.y - y) < 4)) continue;
      // the way back hugs the row: just above its cards, never up beside the heading
      const cards = e.matches('.run') ? [...(e.nextElementSibling?.matches('.rest') ? e.nextElementSibling.children : [])] : [e.closest('a')].filter(Boolean);
      const over = cards.length ? Math.min(...cards.map((c) => c.getBoundingClientRect().top)) - box.top : y - rem * 4;
      // the way back runs in the empty band under the heading of this part, or just above this row
      const part = e.closest('.part'), first = !part.contains(stops.at(-1).e || null);
      stops.push({ e, y, say: SAYS[e.dataset.say], back: first ? part.getBoundingClientRect().top - box.top + rem * (innerWidth <= 680 ? 3.8 : 4.8) : over - rem });
    }
    const first = rtl ? W - m : m, end = rtl ? m : W - m; corners = []; runs = []; keys = []; let len = 0;
    const go = (x, yy) => { const p = corners.at(-1); if (p) len += Math.abs(x - p[0]) + Math.abs(yy - p[1]); corners.push([x, yy, len]); };
    go(rtl ? W : 0, stops[0].y); stops.forEach((q, i) => {
      if (i) { go(end, q.back); go(first, q.back); } if (i) go(corners.at(-1)[0], q.y);
      const a = len; go(end, q.y); const x0 = corners.at(-2)?.[0] ?? 0, row = !q.e ? [] : q.e.matches('.run') ? [...(q.e.nextElementSibling?.matches('.rest') ? q.e.nextElementSibling.children : [])] : $$('.thing').filter((e) => Math.abs(e.getBoundingClientRect().bottom - box.top - q.y) < 4);
      const rests = row.map((e) => { const r = e.getBoundingClientRect(); return a + Math.abs((r.left + r.right) / 2 - box.left - x0); }).filter((l) => l > a + 40 && l < len - 40).sort((m, n) => m - n); // the places of the cards along this row
      runs.push({ y: q.y, a: i ? a : 0, b: len, say: q.say, rests });
    });
    total = len; const d = 'M' + corners.map((c) => c[0].toFixed(1) + ' ' + c[1].toFixed(1)).join('L'); svg.setAttribute('viewBox', `0 0 ${W} ${main.offsetHeight}`); for (const p of [way, water, wet, flow]) p.setAttribute('d', d);
    // each stretch takes some scrolling, in the middle of the screen
    const top = box.top + scrollY, max = document.documentElement.scrollHeight - innerHeight, start = Math.min(W * .3, innerWidth <= 680 ? 38 : innerWidth * edge / 100 + 40);
    keys = [[0, start]]; runs.forEach((r, i) => { const c = r.y + top - innerHeight * .58; if (!i) keys.push([Math.max(60, innerHeight * .3), r.b]); else { const s = Math.max(keys.at(-1)[0] + 40, c - innerHeight * .2), room = (runs[i + 1]?.y ?? Infinity) - r.y; const span = Math.min(innerHeight * .5, room * .62), n = r.rests.length; const was = keys.at(-1)[0]; keys.push([was + (s - was) * .4, r.a + 34]); r.rests.forEach((l, k) => keys.push([s + span * (k + .3) / n, l - 5], [s + span * (k + .78) / n, l + 5])); keys.push([s + span, r.b - 34]); } }); // he crosses the empty way back quickly, then slows down beside every card
    const over = keys.at(-1)[0]; if (over > max) { const k = keys.length; keys[k - 1][0] = Math.max(1, max); for (let i = k - 2; i > 0; i--) keys[i][0] = Math.min(keys[i][0], keys[i + 1][0] - 30); }
    if (!then) at = target(); if (still) step(0);
  }
  const target = () => { const s = scrollY; let i = 1; while (i < keys.length - 1 && s > keys[i][0]) i++; const [a, p] = keys[i - 1], [b, q] = keys[i]; return p + (q - p) * Math.min(1, Math.max(0, (s - a) / Math.max(1, b - a))); };
  const place = (l) => { let i = 1; while (i < corners.length - 1 && l > corners[i][2]) i++; const a = corners[i - 1], b = corners[i], t = (l - a[2]) / Math.max(1, b[2] - a[2]); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0])]; };
  function step(dt) {
    want = target(); const before = at; const lag = Math.abs(want - at), row = place(at)[1] + main.getBoundingClientRect().top, lost = row < 60 || row > innerHeight - 20, most = Math.max(620, lag * (lost ? 14 : 2.4)) * dt; // out of sight he hurries back to you
    at = still || !dt ? want : at + Math.max(-most, Math.min(most, (want - at) * (1 - Math.exp(-dt * (lost ? 14 : 6))))); // he walks; he only runs when you are far ahead
    if (Math.abs(want - at) < .3) at = want;
    const speed = dt ? (at - before) / dt : 0, [px, py, falling] = place(at), [bx] = place(Math.min(total, at + 2)), going = Math.min(1, Math.abs(speed) / 60);
    vy -= 1500 * dt; jump = Math.max(0, jump + vy * dt); if (!jump) vy = 0;
    if (Math.abs(speed) > 8 && !falling) face = Math.sign((bx - px) * speed) || face; phase += Math.abs(speed) * dt * .055;
    hero.classList.toggle('fly', falling && !still); hero.style.transform = `translate(${px.toFixed(1)}px,${(py - jump).toFixed(1)}px)`; $('.body', hero).style.scale = `${face} 1`;
    legs.forEach((l, i) => { const a = phase + i * Math.PI, hx = i ? 27.5 : 16.5, air = falling || jump > 2; l.setAttribute('d', `M${hx} 34L${(hx + (air ? (i ? 4 : -4) : Math.sin(a) * 6 * going)).toFixed(1)} ${(47.4 - (air ? 3 : Math.max(0, Math.cos(a)) * 5 * going)).toFixed(1)}`); });
    water.style.strokeDasharray = wet.style.strokeDasharray = `${at.toFixed(1)} ${total + 9}`;
    const n = falling ? -1 : runs.findIndex((r) => r.say && at >= r.a - 1 && at <= r.b + 1);
    if (n !== said) { said = n; speech.classList.toggle('on', n >= 0); if (n >= 0) { speech.innerHTML = runs[n].say[lang === 'fa' ? 1 : 0]; speech.dataset.w = speech.offsetWidth; speech.dataset.h = speech.offsetHeight; } }
    if (n >= 0) { const w = +speech.dataset.w, h = +speech.dataset.h, half = hero.offsetWidth / 2 + 12, fits = [px - half - w > 8, px + half + w < W - 8], over = !fits[0] && !fits[1], right = root.dir === 'rtl' ? !fits[0] : fits[1]; speech.classList.toggle('left', !right && !over); speech.classList.toggle('over', over); speech.style.transform = `translate(${(over ? Math.max(8, Math.min(W - w - 8, px - w / 2)) : right ? px + half : px - half - w).toFixed(1)}px,${(py - h - (over ? hero.offsetHeight + 8 : 12)).toFixed(1)}px)`; }
  }
  // First his name, then the invitation
  requestAnimationFrame(() => setTimeout(() => { met = true; if (runs[0]) runs[0].say = INVITE; if (said === 0) { said = -1; if (still) step(0); } }, 6000));
  const loop = (ms) => { const dt = Math.min(.1, (ms - then) / 1000); then = ms; if (near) step(dt); requestAnimationFrame(loop); };
  addEventListener('patoq:change', speak); addEventListener('resize', measure); new ResizeObserver(measure).observe(main); document.fonts?.ready.then(measure);
  new IntersectionObserver((e) => { near = e[0].isIntersecting; }).observe(main);
  if (still) addEventListener('scroll', () => step(0), { passive: true }); speak(); if (!still) requestAnimationFrame((ms) => { then = ms; at = target(); near = true; requestAnimationFrame(loop); });

});

addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('#home');
  if (!root) return;
  const dialog = root.querySelector('.media-view');
  const story = root.querySelector('.story');
  const film = dialog.querySelector('.film');
  // The photograph itself opens nothing. Only this button opens the film
  root.querySelector('.watch').onclick = () => {
    const frame = document.createElement('iframe');
    frame.title = root.lang === 'fa' ? 'تخت جمشید' : 'Persepolis';
    dialog.setAttribute('aria-label', frame.title);
    frame.src = 'https://www.youtube-nocookie.com/embed/DYM3PSwpELw?autoplay=1';
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    film.replaceChildren(frame);
    dialog.showModal();
    dialog.querySelector('form button').focus();
  };
  root.querySelector('.about').onclick = () => story.showModal();
  dialog.onclose = () => film.replaceChildren();
  for (const modal of [dialog, story]) {
    modal.onclick = event => { if (event.target === modal) modal.close(); };
  }
});
