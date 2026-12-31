// The reading engine. On a wide screen the text scrolls and the picture stays beside it. On a small one each picture stands in the text.
// A scene in a page:  ::: {.scene fig="name"}  with steps  :::: {.step v="0.4"}.  The pictures live in figures.js.
(() => {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const FIG = window.FIGURES || {}, fa = () => document.documentElement.lang === 'fa', scenes = []; let running = false, last = 0;
  const digits = (x) => fa() ? String(x).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]).replace(/(?<=[۰-۹])\.(?=[۰-۹])/g, '٫') : String(x);
  window.figureState = (v, st = 9) => ({ v, st, k: st, x: null, t: (en, f) => fa() ? f : en, n: digits });

  // The caption under a picture or a terminal: what to try, or what just happened. It belongs to the picture. Mirza himself is only on his line (mirza.js)
  window.caption = (say) => {
    const row = document.createElement('div'); row.className = 'guide'; row.setAttribute('aria-live', 'polite');
    const tell = (pair) => { row.replaceChildren(...(pair || []).slice(0, 2).map((text, i) => { const e = document.createElement('span'); e.lang = i ? 'fa' : 'en'; e.textContent = i && window.keepLatin ? window.keepLatin(text) : text; return e; })); };
    tell(say); return { row, tell };
  };
  // One question for a figure, or one for each step
  const tip = (name, i) => { const q = window.TIPS?.[name]; return !q ? null : typeof q[0] === 'string' ? q : q[Math.min(i, q.length - 1)]; };

  // The opening: the chapter object stands on the line
  for (const box of document.querySelectorAll('.opener')) {
    const stand = document.createElement('div'), note = window.SYMBOL_NOTES?.[box.dataset.symbol]; stand.className = 'stand';
    stand.innerHTML = `<div class="object">${window.SYMBOLS?.[box.dataset.symbol] || ''}${note ? `<p><span lang="en">${note[0]}</span><span lang="fa">${note[1]}</span></p>` : ''}</div>`; box.append(stand);
  }
  for (const e of document.querySelectorAll('.portrait')) e.innerHTML = window.SYMBOLS?.[e.dataset.symbol] || '';
  // A link to something inside a closed reading opens it
  const reveal = () => { let e = null; try { e = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; } if (!e) return; let d = e.closest('details'), was = false; while (d) { if (!d.open) { d.open = true; was = true; } d = d.parentElement.closest('details'); } if (was) e.scrollIntoView(); };
  addEventListener('hashchange', reveal); reveal();
  // A long history: the last three versions, two more that fade away, and a button for the rest. Without this script, on paper and in a search inside the page, everything is there
  for (const log of document.querySelectorAll('.gitlog')) {
    const old = [...log.children].slice(3), more = document.createElement('button'); if (old.length < 4) continue; more.type = 'button'; more.className = 'gitlog-more';
    more.innerHTML = `<span lang="en">Show ${old.length} older versions</span><span lang="fa">${String(old.length).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])} نسخه قدیمی‌تر رو نشون بده</span>`; log.classList.add('folded'); log.after(more);
    const open = () => { log.classList.remove('folded'); for (const e of old) e.removeAttribute('hidden'); more.remove(); }; for (const e of old.slice(2)) { e.setAttribute('hidden', 'until-found'); e.addEventListener('beforematch', open); } addEventListener('beforeprint', open);
    more.onclick = () => { open(); old[0].tabIndex = -1; old[0].focus({ preventScroll: true }); };
  }
  // Lists that become shorter while you type
  for (const box of document.querySelectorAll('.findable')) {
    const input = document.createElement('input'), none = document.createElement('p'), fold = (q) => q.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, ' ').trim(); input.type = 'search'; input.className = 'find'; none.className = 'none'; none.hidden = true; none.setAttribute('role', 'status'); box.prepend(input, none);
    const label = () => { input.placeholder = fa() ? 'دنبال چی می‌گردی؟' : 'Type what you need'; input.setAttribute('aria-label', input.placeholder); none.textContent = fa() ? 'چیزی پیدا نشد.' : 'Nothing found.'; }; label(); addEventListener('patoq:change', label);
    const items = [...box.querySelectorAll('li, .word')], packs = [...box.querySelectorAll('section.level2')], tabs = document.createElement('div'); tabs.className = 'tabs';
    // One subject at a time. A search looks through all of them, and a link from another page opens the right one
    const show = (i) => { box.classList.add('tabbed'); packs.forEach((e, n) => { e.hidden = n !== i; tabs.children[n]?.setAttribute('aria-pressed', n === i); }); tabs.now = i; };
    const linked = () => { let e = null; try { e = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; } const i = packs.findIndex((q) => q === e || q.contains(e)); if (i >= 0) { show(i); box.scrollIntoView(); } };
    if (packs.length > 2) { for (const [i, e] of packs.entries()) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = e.querySelector('h2').innerHTML; b.querySelectorAll('.anchorjs-link').forEach((q) => q.remove()); b.onclick = () => show(i); tabs.append(b); } input.after(tabs); show(0); linked(); addEventListener('hashchange', linked); }
    input.addEventListener('input', () => { const q = fold(input.value); let n = 0; for (const e of items) { const text = fold(e.textContent + ' ' + (e.closest('section')?.querySelector('h2, h3')?.textContent || '')), on = q.split(' ').every((word) => text.includes(word)); e.hidden = !on; n += on; } for (const e of box.querySelectorAll('section, ul')) e.hidden = !!q && !e.querySelector('li:not([hidden]), .word:not([hidden])'); for (const e of box.querySelectorAll('p:not(.none, .word p, li p)')) e.hidden = !!q; none.hidden = n > 0; tabs.hidden = !!q; box.classList.toggle('tabbed', !q && packs.length > 2); if (!q && packs.length > 2) show(tabs.now); });
  }

  // Use the first visible line of each step rather than its empty top padding.
  window.readingLine = () => innerHeight * (innerWidth < 900 ? .8 : .7);
  window.readingStep = steps => {
    const line = window.readingLine();
    let current = 0;
    for (let i = 0; i < steps.length; i++) { if (steps[i].firstElementChild.getBoundingClientRect().top >= line) break; current = i; } // the steps stand in order
    return current;
  };

  // On a wide screen one picture stays beside the whole passage and follows it.
  // On a small screen (FLOW) nothing is pinned: every step that changes the picture has its own, in the text, right where it is explained.
  const FLOW = window.FLOW;
  function build() {
    scenes.length = 0; document.querySelectorAll('.scene > .scene-pic, .step > .scene-pic, .scene > .advice').forEach((e) => e.remove());
    for (const box of document.querySelectorAll('.scene')) {
      const fig = FIG[box.dataset.fig], steps = [...box.querySelectorAll('.step')]; if (!fig) continue; if (!FLOW.matches) { view(box, fig, steps, 0, true); continue; }
      const v = (i) => +(steps[i].dataset.v ?? .3), look = (i) => fig.draw(window.figureState(v(i), i)), starts = fig.stops ? [0] : steps.map((_, i) => i).filter((i) => !i || look(i) !== look(i - 1));
      starts.forEach((i, n) => view(box, fig, steps, i, n === starts.length - 1));
    }
  }
  function view(box, fig, steps, first, end) {
    const pic = document.createElement('div'), flow = FLOW.matches, v = (i) => +(steps[i]?.dataset.v ?? .3), q = window.TIPS?.[box.dataset.fig]; pic.className = 'scene-pic';
    pic.innerHTML = '<svg viewBox="0 0 640 480" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100"></svg>'; const h = flow && steps[first].querySelector(':scope > h2'); if (h) h.after(pic); else (flow ? steps[first] : box).prepend(pic);
    const guide = window.caption(!flow || !first || typeof q?.[0] !== 'string' ? tip(box.dataset.fig, first) : null); pic.append(guide.row);
    let advice = null; // what to do about where you stand: under the picture, after its last step
    if (fig.advice && end) { advice = document.createElement('div'); advice.className = 'advice'; advice.setAttribute('aria-live', 'polite'); (flow ? box : pic).append(advice); }
    // in the text a picture begins as the one before it looked, and changes in front of the reader
    const svg = pic.firstChild, s = Object.assign(window.figureState(v(flow ? Math.max(0, first - 1) : first), flow ? Math.max(0, first - 1) : 0), { box, pic, svg, fig, steps, first, flow, guide, advice, vel: 0, goal: null, dirty: true, seen: false, held: false });
    scenes.push(s);
    const point = (e) => { const r = svg.getBoundingClientRect(), turned = pic.classList.contains('big') && innerHeight > innerWidth, w = turned ? r.height : r.width, t = turned ? r.width : r.height, tall = fig.stops ? 430 : 480, a = turned ? e.clientY - r.top : e.clientX - r.left, b = turned ? r.right - e.clientX : e.clientY - r.top, z = Math.min(w / 640, t / tall); return [(a - (w - 640 * z) / 2) / z, (b - (t - tall * z) / 2) / z]; };
    if (fig.stops) walk(s, fig, point); else {
    const move = (e) => { const [x, y] = point(e); s.goal = null; s.vel = 0; s.ready = true; box.classList.add('touched'); if (fig.grab && y < 415) fig.grab(s, x, y); else s.v = clamp((x - 70) / 500); wake(s); window.patoq?.slide(svg, clamp((x - 70) / 500)); };
    // A finger that only scrolls past must not move the picture: it counts after a clear pull to the side, or as a tap
    let from = null;
    svg.addEventListener('pointerdown', (e) => { if (e.button) return; if (e.pointerType === 'touch' && !pic.classList.contains('big')) { from = [e.clientX, e.clientY]; return; } s.held = true; svg.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') { e.preventDefault(); svg.focus({ preventScroll: true }); } move(e); });
    svg.addEventListener('pointermove', (e) => { if (from && Math.abs(e.clientX - from[0]) > 7) { from = null; s.held = true; svg.setPointerCapture(e.pointerId); } if (s.held) move(e); });
    svg.addEventListener('pointerup', (e) => { if (from) move(e); from = null; s.held = false; }); svg.addEventListener('pointercancel', () => { from = null; s.held = false; });
    svg.addEventListener('keydown', (e) => { const d = { ArrowRight: .05, ArrowUp: .05, ArrowLeft: -.05, ArrowDown: -.05 }[e.key]; if (!d) return; e.preventDefault(); s.goal = null; s.vel = 0; s.v = clamp(s.v + d); s.pos = null; wake(s); window.patoq?.slide(svg, s.v); });
    }
    if (!flow || fig.stops) return;
    // The whole screen for one picture. Held upright, the picture lies on its side, so it is about twice as large
    const large = document.createElement('button'); large.type = 'button'; large.className = 'larger'; let hole = null;
    const label = () => { const on = !!hole; large.textContent = on ? '×' : '⤢'; large.setAttribute('aria-label', on ? (fa() ? 'بستن' : 'Close') : (fa() ? 'بزرگ کردن عکس' : 'Make the picture larger')); }; label(); const foot = document.createElement('div'); foot.className = 'pic-foot'; foot.append(guide.row, large); pic.append(foot); large.addEventListener('focus', label);
    const shut = () => { if (!hole) return; hole.remove(); hole = null; pic.classList.remove('big'); document.documentElement.classList.remove('zoomed'); label(); };
    large.onclick = () => { if (hole) { shut(); return; } hole = document.createElement('div'); hole.style.height = pic.offsetHeight + 'px'; pic.before(hole); pic.classList.add('big'); document.documentElement.classList.add('zoomed'); label(); };
    pic.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
  }
  // A picture of code has steps and no handle. Press a line: it lights up, and Mirza says from his line below what happens there. “Next” is beside his words
  function walk(s, fig, point) {
    const { pic, svg } = s, last = fig.stops - 1, ask = document.createElement('div'); ask.className = 'guide walk'; s.guide.row.replaceWith(ask); s.guide.row = ask; pic.classList.add('steps');
    svg.setAttribute('viewBox', '0 0 640 430'); svg.setAttribute('role', 'button'); for (const a of ['aria-valuemin', 'aria-valuemax']) svg.removeAttribute(a); s.v = 0; s.goal = null; s.idle = true; let now = -1, was = '';
    const source = { el: pic, all: fig.stops, words: (i) => fig.says?.[i] || fig.tip, feel: (i) => fig.worry?.includes(i) ? 'fret' : 'read', rect: () => svg.getBoundingClientRect(), light(i) { now = i; s.idle = false; s.v = i / last; wake(s); }, off() { now = -1; s.idle = true; s.v = 0; wake(s); } };
    s.said = () => { const l = fa() ? 1 : 0; if (was === l) return; was = l; const q = [['Press a line of the code.', 'روی یه خط کد بزن.'][l], fig.tip[l]].join(' '); ask.textContent = window.keepLatin ? window.keepLatin(q) : q; };
    svg.addEventListener('mousedown', (e) => e.preventDefault()); // a mouse needs no ring around the picture
    svg.addEventListener('click', (e) => { const j = fig.line(point(e)[1]), i = j === null ? -1 : fig.find(j, now); if (i >= 0) window.mirza?.read(source, i); });
    svg.addEventListener('keydown', (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); window.mirza?.read(source, 0, true); }); s.said();
  }
  function draw(s) {
    s.svg.innerHTML = s.fig.draw(s); s.dirty = false; s.said?.(); if (s.said) { s.svg.setAttribute('aria-label', s.fig.name[fa() ? 1 : 0] + '. ' + (fa() ? 'خط به خط' : 'Line by line')); return; }
    s.svg.setAttribute('aria-label', s.fig.name[fa() ? 1 : 0]); s.svg.setAttribute('aria-valuenow', Math.round(s.v * 100));
    if (s.advice) { const html = s.fig.advice(s); if (html !== s.advised) { s.advice.innerHTML = html; s.advised = html; } }
  }
  function loop(now) {
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; let busy = false;
    for (const s of scenes) {
      if (!s.seen) continue;
      if (s.goal !== null) { s.vel += ((s.goal - s.v) * 34 - s.vel * 8.6) * dt; s.v = clamp(s.v + s.vel * dt); if (Math.abs(s.goal - s.v) < .002 && Math.abs(s.vel) < .02) { s.v = s.goal; s.vel = 0; s.goal = null; } s.dirty = true; }
      if (Math.abs(s.k - s.st) > .003) { s.k += (s.st - s.k) * (1 - Math.exp(-dt * 6)); s.dirty = true; } else if (s.k !== s.st) { s.k = s.st; s.dirty = true; }
      if (s.dirty) { draw(s); busy = true; }
    }
    if (busy) requestAnimationFrame(loop); else running = false;
  }
  function wake(s) { s.dirty = true; if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); } }
  function follow() {
    for (const s of scenes) {
      const r = (s.flow ? s.pic : s.box).getBoundingClientRect(); s.seen = r.bottom > -200 && r.top < innerHeight + 200; if (!s.seen) continue;
      if (s.flow) { if (!s.ready && (still || r.top + r.height * .6 < innerHeight)) { s.ready = true; s.st = s.first; const v = +(s.steps[s.first].dataset.v ?? .3); if (s.said) wake(s); else { if (still) { s.v = v; s.k = s.st; } else s.goal = v; wake(s); } } else if (s.dirty) wake(s); continue; }
      const i = window.readingStep(s.steps);
      if (i !== s.st || !s.ready) { s.st = i; if (!s.said) s.guide.tell(tip(s.box.dataset.fig, i)); s.steps.forEach((e, n) => e.classList.toggle('now', n === i)); const v = s.steps[i]?.dataset.v; if (v !== undefined && !s.held && !s.said) { s.pos = null; if (still || !s.ready) s.v = +v; else s.goal = +v; } if (still || !s.ready) s.k = i; s.ready = true; wake(s); } else if (s.dirty) wake(s);
    }
  }
  let queued = false; const soon = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; follow(); }); } };
  addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); addEventListener('patoq:change', () => { scenes.forEach((s) => { s.dirty = true; }); soon(); }); build(); follow(); FLOW.addEventListener('change', () => { build(); follow(); });
})();
