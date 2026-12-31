// Paper. A shape becomes a sheet of paper: a torn edge, crumpled facets, fibres, and light from the upper left. No picture and no library, the page makes it itself.
//   PAPER.sheet(width, height, draw, { col, ... })   one sheet, for the puppet of the first page (puppet.js)
//   PAPER.dress(element)    turns every shape of a small drawing into paper. The groups, their names and their movements stay as they are,
//                           so what mirza.js, seasons.js and book.css do with them goes on working
//   PAPER.redo(element)     the same again, after day and night have changed
//   PAPER.tile(svg, w, h)   a drawing that repeats, for the line at the foot of the page
window.PAPER = (() => {
  'use strict';
  const PAD = 14, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, sm = (t) => t * t * (3 - 2 * t);
  const hash = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j); return mix(mix(hash(i, j, s), hash(i + 1, j, s), u), mix(hash(i, j + 1, s), hash(i + 1, j + 1, s), u), v) - .5; };
  function blur(a, w, h, r) { r = Math.max(1, Math.round(r)); let src = a, out = new Float32Array(w * h); const n = 2 * r + 1; for (let k = 0; k < 2; k++) {
    for (let y = 0; y < h; y++) { let sum = 0; for (let x = -r; x <= r; x++) sum += x >= 0 && x < w ? src[y * w + x] : 0; for (let x = 0; x < w; x++) { out[y * w + x] = sum / n; sum += (x + r + 1 < w ? src[y * w + x + r + 1] : 0) - (x - r >= 0 ? src[y * w + x - r] : 0); } }
    const o2 = new Float32Array(w * h); for (let x = 0; x < w; x++) { let sum = 0; for (let y = -r; y <= r; y++) sum += y >= 0 && y < h ? out[y * w + x] : 0; for (let y = 0; y < h; y++) { o2[y * w + x] = sum / n; sum += (y + r + 1 < h ? out[(y + r + 1) * w + x] : 0) - (y - r >= 0 ? out[(y - r) * w + x] : 0); } } src = o2; } return src; }
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }; let seeds = 7;
  function sheet(uw, uh, draw, { col, puff = 1, round = 6, crumple = 1, cell = 26, rough = 2, torn = .45, grain = 1, alpha = 1, q: Q = 2 }) {
    const s = seeds++, w = Math.ceil((uw + 2 * PAD) * Q), h = Math.ceil((uh + 2 * PAD) * Q), m = canvas(w, h), g = m.getContext('2d', { willReadFrequently: true }); g.translate(w / 2, h / 2); g.scale(Q, Q); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; draw(g);
    const raw = g.getImageData(0, 0, w, h).data, A = new Float32Array(w * h), at = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? 0 : raw[(y * w + x) * 4 + 3] / 255;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = x / Q, b = y / Q, dx = (noise(a * .11, b * .11, s) * 2 + noise(a * .4, b * .4, s + 1) * .45) * rough * Q * .8, dy = (noise(a * .11, b * .11, s + 2) * 2 + noise(a * .4, b * .4, s + 3) * .45) * rough * Q * .8, X = x + dx, Y = y + dy, i = Math.floor(X), j = Math.floor(Y), u = X - i, v = Y - j; A[y * w + x] = mix(mix(at(i, j), at(i + 1, j), u), mix(at(i, j + 1), at(i + 1, j + 1), u), v); }
    const H = blur(A, w, h, round * Q * .5), E = blur(A, w, h, 1.3 * Q), S = blur(A, w, h, 6 * Q), C = cell * Q, [R, G, B] = col.match(/\w\w/g).map((v) => parseInt(v, 16)), px = g.createImageData(w, h), D = px.data;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const k = y * w + x, a = A[k]; if (a < .02) continue;
      const ci = Math.floor(x / C), cj = Math.floor(y / C); let d1 = 9, d2 = 9, fx = 0, fy = 0; for (let j = cj - 1; j <= cj + 1; j++) for (let i = ci - 1; i <= ci + 1; i++) { const X = i + hash(i, j, s + 9) - x / C, Y = j + hash(i, j, s + 10) - y / C, d = Math.sqrt(X * X + Y * Y); if (d < d1) { d2 = d1; d1 = d; fx = hash(i, j, s + 11) - .5; fy = hash(i, j, s + 12) - .5; } else if (d < d2) d2 = d; }
      const crease = clamp(1 - (d2 - d1) * 9), uX = x / Q, uY = y / Q, fib = noise(uX * .09 + uY * .06, uY * .75 - uX * .2, s + 4) + noise(uX * .5, uY * .5, s + 5) * .8, dust = hash(x, y, s + 6) - .5;
      const nx = (H[k - 1] - H[k + 1]) * 7 * puff * round / 6 * Q * .5 + fx * .8 * crumple + noise(uX * .07, uY * .07, s + 7) * .35 * crumple, ny = (H[k - w] - H[k + w]) * 7 * puff * round / 6 * Q * .5 + fy * .8 * crumple + noise(uX * .07, uY * .07, s + 8) * .35 * crumple, n = 1 / Math.sqrt(nx * nx + ny * ny + 1), lit = (-nx * .52 - ny * .66 + .62) * n;
      let sh = .5 + .7 * Math.max(0, lit) + fib * .07 * grain + dust * .06 * grain - crease * .055 * crumple; const edge = clamp((1 - E[k]) * 2.1 - .12) * torn, tone = noise(uX * .025, uY * .025, s + 13) * .12, o = k * 4, warm = (sh - .9) * 14;
      D[o] = mix(R * (1 + tone), Math.min(255, R * .45 + 150), edge) * sh + warm; D[o + 1] = mix(G * (1 + tone), Math.min(255, G * .45 + 138), edge) * sh + warm * .6; D[o + 2] = mix(B * (1 + tone), Math.min(255, B * .45 + 118), edge) * sh; D[o + 3] = 255 * a * alpha; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.putImageData(px, 0, 0);
    const sc = canvas(Math.ceil(w / 4), Math.ceil(h / 4)), sg = sc.getContext('2d'), si = sg.createImageData(sc.width, sc.height); for (let y = 0; y < sc.height; y++) for (let x = 0; x < sc.width; x++) si.data[(y * sc.width + x) * 4 + 3] = 255 * S[Math.min(h - 1, y * 4) * w + Math.min(w - 1, x * 4)]; sg.putImageData(si, 0, 0);
    const half = canvas(Math.ceil(w / 5), Math.ceil(h / 5)), hg = half.getContext('2d'); hg.imageSmoothingQuality = 'high'; hg.drawImage(m, 0, 0, half.width, half.height); return { c: m, s: sc, half, w: w / Q, h: h / Q };
  }

  /* ---------- A small drawing in paper ---------- */
  // One number of the drawing is 7.67 numbers of the puppet, so both are made of the same paper
  const U = 7.67, NS = 'http://www.w3.org/2000/svg', K = Math.min(4.4, Math.max(3, (window.devicePixelRatio || 1) * 1.7)), made = new Map(), SHAPES = 'path, rect, circle, ellipse, line';
  const ruler = document.createElementNS(NS, 'svg'); ruler.setAttribute('aria-hidden', 'true'); ruler.style.cssText = 'height:0;left:0;opacity:0;pointer-events:none;position:absolute;top:0;width:0'; const ready = () => { if (!ruler.isConnected) document.body.append(ruler); };
  const num = (e, n) => parseFloat(e.getAttribute(n)) || 0;
  function outline(e) { // the shape as a path of the canvas
    const p = new Path2D(), t = e.tagName; if (t === 'path') return new Path2D(e.getAttribute('d') || '');
    if (t === 'line') { p.moveTo(num(e, 'x1'), num(e, 'y1')); p.lineTo(num(e, 'x2'), num(e, 'y2')); return p; }
    if (t === 'rect') { const x = num(e, 'x'), y = num(e, 'y'), w = num(e, 'width'), h = num(e, 'height'), r = Math.min(num(e, 'rx'), w / 2, h / 2); p.moveTo(x + r, y); p.arcTo(x + w, y, x + w, y + h, r); p.arcTo(x + w, y + h, x, y + h, r); p.arcTo(x, y + h, x, y, r); p.arcTo(x, y, x + w, y, r); p.closePath(); return p; }
    const rx = num(e, 'r') || num(e, 'rx'), ry = num(e, 'r') || num(e, 'ry'); p.ellipse(num(e, 'cx'), num(e, 'cy'), rx, ry, 0, 0, Math.PI * 2); return p;
  }
  const colour = (c) => { const v = (c || '').match(/[\d.]+/g); if (!v || v.length < 3 || v[3] === '0') return null; return [v.slice(0, 3).map((n) => Math.round(+n).toString(16).padStart(2, '0')).join(''), v[3] === undefined ? 1 : +v[3]]; };
  function bake(e, repeat = 0) { // one shape, with its own shadow under it
    const css = getComputedStyle(e), fill = css.fill === 'none' ? null : colour(css.fill), line = css.stroke === 'none' ? null : colour(css.stroke), wide = parseFloat(css.strokeWidth) || 0; if (!fill && !(line && wide)) return null;
    const key = [e.tagName, ...[...e.attributes].filter((a) => !['class', 'style', 'transform', 'opacity', 'fill', 'stroke'].includes(a.name)).map((a) => a.value), fill, line, wide, repeat].join('|'); if (made.has(key)) return made.get(key);
    ready(); const copy = e.cloneNode(false); for (const a of ['class', 'style', 'transform']) copy.removeAttribute(a); ruler.append(copy); const b = copy.getBBox(); copy.remove(); const path = outline(e), s = line ? wide / 2 : 0, x = repeat ? -8 : b.x - s, w = repeat ? repeat + 16 : b.width + 2 * s, y = b.y - s, h = b.height + 2 * s; if (!(w > 0 && h > 0)) return null;
    const layer = (what, [col, a], thick) => sheet(w * U, h * U, (g) => { g.scale(U, U); g.translate(-x - w / 2, -y - h / 2); g.lineCap = css.strokeLinecap === 'butt' && !repeat ? 'butt' : 'round'; for (const dx of repeat ? [-repeat, 0, repeat] : [0]) { g.save(); g.translate(dx, 0); if (what === 'fill') { g.fill(path); } else { g.lineWidth = wide; g.stroke(path); } g.restore(); } }, { col, alpha: a, q: K / U, round: Math.max(3, Math.min(13, thick * 2.6)), puff: 1.25, crumple: thick > 5 ? .85 : .4, cell: thick > 14 ? 40 : 22, rough: thick > 4 ? 2.2 : 1.1, torn: thick > 3 ? .38 : .12, grain: .5 });
    const both = [fill && layer('fill', fill, Math.min(b.width, b.height)), line && wide && layer('line', line, wide)].filter(Boolean), one = both[0], out = canvas(one.c.width, one.c.height), g = out.getContext('2d'); g.globalAlpha = .4; g.drawImage(one.s, .45 * K, .8 * K, out.width, out.height); g.globalAlpha = 1; for (const q of both) g.drawImage(q.c, 0, 0);
    const pad = PAD / U, got = { canvas: out, x: x - pad, y: y - pad, w: out.width / K, h: out.height / K }; made.set(key, got); return got;
  }
  // soft: shape after shape, with a breath between them, so that the page never stands still. For what is only looked at
  const queue = []; let busy = 0; function work() { const t0 = performance.now(); while (queue.length && performance.now() - t0 < 9) queue.shift()(); busy = queue.length ? setTimeout(work, 12) : 0; }
  const soon = (run) => { queue.push(run); busy ||= setTimeout(work, 30); };
  function dress(root, not = '.leg, .flat', soft = false) {
    if (soft) { for (const e of root.querySelectorAll(SHAPES)) queue.push(() => { if (e.isConnected) dress({ querySelectorAll: () => [e] }, not); }); busy ||= setTimeout(work, 30); return; }
    for (const e of [...root.querySelectorAll(SHAPES)]) {
      if (e.closest('.paper') || e.matches(not)) continue; const got = bake(e); if (!got) continue; got.url ??= got.canvas.toDataURL();
      const g = document.createElementNS(NS, 'g'), i = document.createElementNS(NS, 'image'); for (const a of ['class', 'style', 'transform', 'opacity']) if (e.hasAttribute(a)) g.setAttribute(a, e.getAttribute(a)); g.classList.add('paper'); g.was = e; for (const [n, v] of Object.entries({ x: got.x, y: got.y, width: got.w, height: got.h, href: got.url })) i.setAttribute(n, typeof v === 'number' ? v.toFixed(2) : v); i.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', got.url); g.append(i); e.replaceWith(g);
    }
  }
  function redo(root) { for (const g of [...root.querySelectorAll('.paper')]) if (g.was) { const e = g.was; if (g.hasAttribute('style')) e.setAttribute('style', g.getAttribute('style')); g.replaceWith(e); } dress(root); }
  function pieces(markup) { // the same shapes as sheets for the puppet, each with its place. The middle of his head is 22, 24
    ready(); const s = document.createElementNS(NS, 'svg'); s.innerHTML = markup; ruler.append(s); const out = []; for (const e of s.querySelectorAll(SHAPES)) { const css = getComputedStyle(e), b = e.getBBox(), path = outline(e), wide = parseFloat(css.strokeWidth) || 0;
      for (const [c, line] of [[css.fill, 0], [css.stroke, wide]]) { const col = c === 'none' ? null : colour(c); if (!col || c === css.stroke && !line) continue; const w = b.width + line, h = b.height + line; out.push({ x: (b.x + b.width / 2 - 22) * U, y: (b.y + b.height / 2 - 24) * U, p: sheet(w * U, h * U, (g) => { g.scale(U, U); g.translate(-b.x - b.width / 2, -b.y - b.height / 2); if (line) { g.lineWidth = line; g.stroke(path); } else g.fill(path); }, { col: col[0], alpha: col[1], q: 1.6, round: line ? 5 : 9, puff: 1.2, crumple: .8, cell: 28, rough: 1.6 }) }); } }
    s.remove(); return out;
  }
  function tile(markup, w, h) {
    ready(); const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.setAttribute('width', w); s.setAttribute('height', h); s.innerHTML = markup; ruler.append(s); const out = canvas(Math.round(w * K), Math.round(h * K)), g = out.getContext('2d'), base = s.getScreenCTM().inverse();
    for (const e of s.querySelectorAll(SHAPES)) { const b = e.getBBox(), got = bake(e, b.width >= w - 2 ? w : 0), m = base.multiply(e.getScreenCTM()); if (got) { g.setTransform(K * m.a, K * m.b, K * m.c, K * m.d, K * m.e, K * m.f); g.drawImage(got.canvas, got.x, got.y, got.w, got.h); } }
    s.remove(); return `url("${out.toDataURL()}")`;
  }

  /* ---------- Mirza on his line, 44 wide and 50 high ---------- */
  const DRAWING = `<svg viewBox="0 0 44 50" aria-hidden="true"><g class="body"><g stroke="currentColor" stroke-width="3.6" stroke-linecap="round" fill="none"><path class="leg"/><path class="leg"/></g><path d="M22 12.500V6" stroke="#7a6a5c" stroke-width="1.700" stroke-linecap="round"/><circle cx="22" cy="4.300" r="3.100" fill="currentColor"/><rect x="8.300" y="11.700" width="30" height="26" rx="7" fill="#9c3c1a"/><rect x="7" y="11" width="30" height="26" rx="7" fill="#ea5f26"/><rect x="11" y="14.200" width="22" height="11.200" rx="5.600" fill="#141d26"/><rect x="10.800" y="14" width="22.400" height="11.600" rx="5.800" fill="none" stroke="#c44d1e" stroke-width="1.700"/><circle cx="9.800" cy="13.700" r=".9" fill="#e0b45e"/><circle cx="34.200" cy="13.700" r=".9" fill="#e0b45e"/><g class="eyes" fill="#f8efdd"><rect x="17.600" y="17.200" width="2.900" height="5.200" rx="1.450"/><rect x="25.500" y="17.200" width="2.900" height="5.200" rx="1.450"/></g><g class="vr"><rect x="8.600" y="13.200" width="26.800" height="12.600" rx="5" fill="#20262b" stroke="#f4efe6" stroke-width="1.800"/><path d="M12.600 17.200h10" stroke="#69d3cb" stroke-width="2" stroke-linecap="round"/></g><g class="lip"><path d="M22 27.200C18.500 24.600 13.500 26.400 11 29.600 9 32.200 5.400 32.400 3 30.400 4.400 35.600 9.600 37.200 14 35.800 17.400 34.800 20.400 33 22 31Z" fill="#c9922c"/><path d="M22 27.200C25.500 24.600 30.500 26.400 33 29.600 35 32.200 38.600 32.400 41 30.400 39.600 35.600 34.400 37.200 30 35.800 26.600 34.800 23.600 33 22 31Z" fill="#c9922c"/><path d="M22 29C18.500 27.800 14.300 29.700 11.300 32 8.700 33.900 5.400 33.600 3 30.400 4.400 35.600 9.600 37.200 14 35.800 17.400 34.800 20.400 33.200 22 31.800Z" fill="#fad065"/><path d="M22 29C25.500 27.800 29.700 29.700 32.700 32 35.300 33.900 38.600 33.600 41 30.400 39.600 35.600 34.400 37.200 30 35.800 26.600 34.800 23.600 33.200 22 31.800Z" fill="#fad065"/><ellipse cx="22" cy="29.700" rx="2" ry="1.900" fill="#fbd976"/></g></g></svg>`;
  // An arm of paper hangs from the shoulder, with a mitten at its end. side: 0 on the left, 1 on the right. mirza.js turns it with `rotate`, the acts with `transform`
  function arm(body, side) {
    const a = document.createElementNS(NS, 'g'), x = side ? 35.6 : 8.4, d = side ? 1 : -1; a.setAttribute('class', side ? 'arm right' : 'arm'); a.style.transformOrigin = `${x}px 27.500px`; a.innerHTML = `<path d="M${x} 27.500Q${x + d * 4.6} 30 ${x + d * 4.4} 35" fill="none" stroke="currentColor" stroke-width="3.300" stroke-linecap="round"/><path d="M${x + d * 4.4} 34.200c2.300 0 3.100 1.500 2.900 3.200-.2 1.900-1.500 2.800-3 2.800s-2.800-1-2.900-2.800c-.1-1.800.9-3.200 3-3.200Z" fill="currentColor"/>`;
    body.querySelector('.lip').before(a); dress(a, undefined, true); return a;
  }
  function leg(l) { // a leg of paper hangs from the hip, and a shoe stands at its end. mirza.js moves both with every step
    const up = document.createElementNS(NS, 'g'), shoe = document.createElementNS(NS, 'g'); up.innerHTML = '<path d="M0 0V12.200"/>'; shoe.innerHTML = '<path d="M-2.300 -2.400C-.6 -3 .8 -2.200 1.600 -1.200 3.200 -1 4 -.2 3.900 1.300H-2.300Z" fill="#74402f" stroke="none"/>'; l.after(up, shoe); l.style.display = 'none'; dress(up, undefined, true); dress(shoe, undefined, true);
    return (x, y, X, Y, tilt = 0) => { up.setAttribute('transform', `translate(${x} ${y}) rotate(${(Math.atan2(Y - y, X - x) * 57.296 - 90).toFixed(1)}) scale(1 ${(Math.hypot(X - x, Y - y) / 13.400).toFixed(3)})`); shoe.setAttribute('transform', `translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${tilt})`); };
  }
  return { sheet, dress, soon, redo, tile, pieces, leg, arm, DRAWING, tools: { clamp, mix, sm, hash, noise, canvas } };
})();
