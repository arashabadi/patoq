// First page: the line, the garden, Mirza, and the short readings that open from it.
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

  /* The garden: the tomb of Cyrus at Pasargadae, simplified. Six steps, a small stone house, a rosette above its door */
  const tree = (x, h, w) => `<g class="tree"><path fill="var(--tree-1)" d="M${x} ${420 - h}C${x + w * .9} ${420 - h * .62} ${x + w} ${420 - h * .2} ${x + w * .35} 404H${x - w * .35}C${x - w} ${420 - h * .2} ${x - w * .9} ${420 - h * .62} ${x} ${420 - h}Z"/><path fill="var(--tree-2)" d="M${x} ${420 - h}C${x + w * .9} ${420 - h * .62} ${x + w} ${420 - h * .2} ${x + w * .35} 404H${x}Z"/><path fill="var(--stone-3)" d="M${x - 3} 404h6v16h-6z"/></g>`;
  let y = 420; const tiers = [[330, 38], [290, 25], [254, 25], [222, 14], [200, 14], [178, 14]].map(([w, h]) => { y -= h; return `<path fill="var(--stone-2)" d="M${400 - w / 2} ${y}h${w}v${h}H${400 - w / 2}z"/><path fill="var(--stone-1)" d="M${400 - w / 2} ${y}h${w}v4H${400 - w / 2}z"/><path fill="var(--stone-3)" d="M${400 + w / 2 - w * .16} ${y + 4}h${w * .16}v${h - 4}h-${w * .16}z"/>`; }).join('');
  const petal = Array.from({ length: 12 }, (_, i) => `<ellipse cx="400" cy="${y - 104 - 7.2}" rx="2.3" ry="5" transform="rotate(${i * 30} 400 ${y - 104})"/>`).join('');
  $('.garden').innerHTML = `${tree(70, 250, 26)}${tree(150, 330, 31)}${tree(214, 214, 23)}<g>${tiers}<path fill="var(--stone-1)" d="M340 ${y - 72}h120v72H340z"/><path fill="var(--stone-2)" d="M438 ${y - 72}h22v72h-22z"/><path fill="var(--stone-2)" d="M334 ${y - 79}h132v8H334z"/><path fill="var(--stone-1)" d="M336 ${y - 79}L400 ${y - 134}L464 ${y - 79}z"/><path fill="var(--stone-2)" d="M400 ${y - 134}L464 ${y - 79}H438L396 ${y - 131}z"/><path fill="#0d0d0f" d="M389 ${y - 36}h22v36h-22z"/><g fill="var(--gold)">${petal}<circle cx="400" cy="${y - 104}" r="2.4"/></g></g>${tree(600, 236, 25)}${tree(668, 350, 32)}${tree(742, 270, 27)}`;

  /* The way: down one side, across, down the other. Horizontal stretches are where he talks */
  const HELLO = ['I am Mirza. Come, I know the way.', 'من میرزا هستم. بیا، راه را بلدم.'], SAYS = [
    ['Let’s grow together.', 'همگی در کنار هم رشد کنیم.'],
    ['Not sure where to go? Start with a question.', 'نمی‌دانی کجا بروی؟ با یک سؤال شروع کن.'],
  ];
  const main = $('main'), svg = $('.channel'), way = $('.way'), water = $('.channel > .water'), wet = $('#wet path'), flow = $('.flow'), hero = $('.walker'), speech = $('.speech'), legs = $$('.legs path', hero), lip = $('.lip', hero);
  let W = 0, keys = [], runs = [], corners = [], total = 1, at = 0, want = 0, said = -1, jump = 0, vy = 0, phase = 0, face = 1, then = 0, near = false;
  function measure() {
    const box = main.getBoundingClientRect(), rtl = root.dir === 'rtl', edge = parseFloat(getComputedStyle(root).getPropertyValue('--edge')) || 5, m = Math.max(11, innerWidth * edge / 100 / 2); W = box.width;
    const stops = []; for (const e of $$('.run, .thing')) { const b = e.getBoundingClientRect().bottom - box.top; if (!stops.some((q) => Math.abs(q[0] - b) < 4)) stops.push([b, SAYS[e.dataset.say]]); }
    const ys = [$('.open').offsetTop + $('.open').offsetHeight * (innerWidth <= 680 ? .66 : .73), ...stops.map((q) => q[0])], side = (right) => right !== rtl ? W - m : m;
    corners = []; runs = []; let len = 0, x0 = rtl ? W : 0; keys = [];
    const go = (x, yy) => { const p = corners.at(-1); if (p) len += Math.abs(x - p[0]) + Math.abs(yy - p[1]); corners.push([x, yy, len]); };
    go(x0, ys[0]); ys.forEach((yy, i) => { if (i) go(corners.at(-1)[0], yy); const a = len, last = i === ys.length - 1; go(last ? W / 2 : side(i % 2 === 0), yy); runs.push({ y: yy, a: i ? a : 0, b: len, say: i ? stops[i - 1][1] : HELLO }); });
    total = len; const d = 'M' + corners.map((c) => c[0].toFixed(1) + ' ' + c[1].toFixed(1)).join('L'); svg.setAttribute('viewBox', `0 0 ${W} ${main.offsetHeight}`); for (const p of [way, water, wet, flow]) p.setAttribute('d', d);
    // each stretch takes some scrolling, in the middle of the screen
    const top = box.top + scrollY, max = document.documentElement.scrollHeight - innerHeight, start = Math.min(W * .3, innerWidth <= 680 ? 46 : innerWidth * edge / 100 + 40);
    keys = [[0, start]]; runs.forEach((r, i) => { const c = r.y + top - innerHeight * .58; if (!i) keys.push([Math.max(60, innerHeight * .3), r.b]); else { const s = Math.max(keys.at(-1)[0] + 40, c - innerHeight * .2); keys.push([s, r.a + 34], [s + innerHeight * .42, r.b - 34]); } });
    const over = keys.at(-1)[0]; if (over > max) { const k = keys.length; keys[k - 1][0] = Math.max(1, max); for (let i = k - 2; i > 0; i--) keys[i][0] = Math.min(keys[i][0], keys[i + 1][0] - 30); }
    if (!then) at = target(); if (still) step(0);
  }
  const target = () => { const s = scrollY; let i = 1; while (i < keys.length - 1 && s > keys[i][0]) i++; const [a, p] = keys[i - 1], [b, q] = keys[i]; return p + (q - p) * Math.min(1, Math.max(0, (s - a) / Math.max(1, b - a))); };
  const place = (l) => { let i = 1; while (i < corners.length - 1 && l > corners[i][2]) i++; const a = corners[i - 1], b = corners[i], t = (l - a[2]) / Math.max(1, b[2] - a[2]); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0])]; };
  function step(dt) {
    want = target(); const before = at; at = still || !dt ? want : at + (want - at) * (1 - Math.exp(-dt * 8)); if (Math.abs(want - at) < .3) at = want;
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
  const loop = (ms) => { const dt = Math.min(.1, (ms - then) / 1000); then = ms; if (near) step(dt); requestAnimationFrame(loop); };
  $('button', hero).onclick = () => { if (!jump && !still) vy = 560; };
  addEventListener('patoq:change', speak); addEventListener('resize', measure); new ResizeObserver(measure).observe(main); document.fonts?.ready.then(measure);
  new IntersectionObserver((e) => { near = e[0].isIntersecting; }).observe(main);
  if (still) addEventListener('scroll', () => step(0), { passive: true }); speak(); if (!still) requestAnimationFrame((ms) => { then = ms; at = target(); near = true; requestAnimationFrame(loop); });

});
