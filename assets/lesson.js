// The reading engine. Text scrolls, the picture stays and follows it. Dragging the picture is the only control.
// A scene in a page:  ::: {.scene fig="name"}  with steps  :::: {.step v="0.4"}.  The pictures live in figures.js.
(() => {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const FIG = window.FIGURES || {}, fa = () => document.documentElement.lang === 'fa', scenes = []; let running = false, last = 0;
  const digits = (x) => fa() ? String(x).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]).replace(/(?<=[۰-۹])\.(?=[۰-۹])/g, '٫') : String(x);
  window.figureState = (v, st = 9) => ({ v, st, k: st, x: null, t: (en, f) => fa() ? f : en, n: digits });

  // The line under a picture: what to try, or what just happened. It stays in one place
  window.mirzaGuide = (say) => {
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

  for (const box of document.querySelectorAll('.scene')) {
    const fig = FIG[box.dataset.fig]; if (!fig) continue;
    const pic = document.createElement('div'), steps = [...box.querySelectorAll('.step')]; pic.className = 'scene-pic';
    pic.innerHTML = '<svg viewBox="0 0 640 480" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100"></svg>'; box.prepend(pic); const guide = window.mirzaGuide(tip(box.dataset.fig, 0)); pic.append(guide.row);
    // what to do about where you stand: beside the picture on a wide screen, under the reading on a narrow one
    let advice = null;
    if (fig.advice) {
      advice = document.createElement('div'); advice.className = 'advice'; advice.setAttribute('aria-live', 'polite');
      // wide: beside the picture. narrow: at the end of the reading, where the figure's story ends.
      // It stays in one place: a box that moves between the steps pushes the text about while you scroll.
      const narrow = matchMedia('(max-width: 899px)'), place = () => (narrow.matches ? box : pic).append(advice);
      place(); narrow.addEventListener('change', place);
    }
    const svg = pic.firstChild, s = Object.assign(window.figureState(+(steps[0]?.dataset.v ?? .3), 0), { box, svg, fig, steps, guide, advice, vel: 0, goal: null, dirty: true, seen: false, held: false });
    scenes.push(s);
    const point = (e) => { const r = svg.getBoundingClientRect(), z = Math.min(r.width / 640, r.height / 480); return [(e.clientX - r.left - (r.width - 640 * z) / 2) / z, (e.clientY - r.top - (r.height - 480 * z) / 2) / z]; };
    const move = (e) => { const [x, y] = point(e); s.goal = null; s.vel = 0; box.classList.add('touched'); if (fig.grab && y < 415) fig.grab(s, x, y); else s.v = clamp((x - 70) / 500); wake(s); };
    svg.addEventListener('pointerdown', (e) => { if (e.button) return; s.held = true; svg.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') { e.preventDefault(); svg.focus({ preventScroll: true }); } move(e); });
    svg.addEventListener('pointermove', (e) => { if (s.held) move(e); }); for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, () => { s.held = false; });
    svg.addEventListener('keydown', (e) => { const d = { ArrowRight: .05, ArrowUp: .05, ArrowLeft: -.05, ArrowDown: -.05 }[e.key]; if (!d) return; e.preventDefault(); s.goal = null; s.vel = 0; s.v = clamp(s.v + d); s.pos = null; wake(s); });
  }
  function draw(s) {
    s.svg.innerHTML = s.fig.draw(s); s.dirty = false;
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
      const r = s.box.getBoundingClientRect(); s.seen = r.bottom > -200 && r.top < innerHeight + 200; if (!s.seen) continue;
      const i = window.readingStep(s.steps);
      if (i !== s.st || !s.ready) { s.st = i; s.guide.tell(tip(s.box.dataset.fig, i)); s.steps.forEach((e, n) => e.classList.toggle('now', n === i)); const v = s.steps[i]?.dataset.v; if (v !== undefined && !s.held) { s.pos = null; if (still || !s.ready) s.v = +v; else s.goal = +v; } if (still || !s.ready) s.k = i; s.ready = true; wake(s); } else if (s.dirty) wake(s);
    }
  }
  let queued = false; const soon = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; follow(); }); } };
  addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); addEventListener('patoq:change', () => { scenes.forEach((s) => { s.dirty = true; }); soon(); }); follow();
})();
