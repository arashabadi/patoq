// The formulas of a lesson. The page holds the formula, Mirza holds its words: press a symbol and he says, down on his line, what it is and what it does.
// “Symbol by symbol” begins with the whole formula in one breath. Under it stands the same formula with numbers, and the reader moves one of them.
// The words and the numbers come from formulas.json of the lesson, through tools/formulas.py. The browser draws the formula itself (MathML).
(() => {
  'use strict';
  const DATA = window.FORMULAS || {}, NS = 'http://www.w3.org/1998/Math/MathML', fa = () => document.documentElement.lang === 'fa', tr = (en, f) => fa() ? f : en;
  const digits = (s) => fa() ? s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]).replace('.', '٫').replace(/,/g, '٬') : s;
  const short = (x, n) => { if (!isFinite(x)) return '∞'; const a = Math.abs(x); return a && (a < 10 ** -n / 2 || a >= 1e7) ? x.toExponential(1).replace('e+', 'e') : String(+x.toFixed(n)).replace(/\B(?=(\d{3})+(?!\d))(?<!\.\d*)/g, ','); };
  // The same small tree as in tools/formulas.py: ["+", a, b], ["sum", "i", a], ["at", "x", "i"]
  function work(e, v, at = {}) {
    if (typeof e === 'number') return e; if (typeof e === 'string') return at[e] ?? v[e]; const [op, ...a] = e;
    if (op === 'sum' || op === 'prod') { const row = JSON.stringify(a[1]).match(new RegExp(`\\["at","((?:[^"\\\\]|\\\\.)+)","${a[0]}"`))[1], all = v[JSON.parse(`"${row}"`)].map((_, i) => work(a[1], v, { ...at, [a[0]]: i })); return all.reduce((p, q) => op === 'sum' ? p + q : p * q); }
    if (op === 'at') return v[a[0]][at[a[1]] ?? a[1] - 1]; const [x, y] = a.map((q) => work(q, v, at));
    return { '+': () => x + y, '-': () => x - y, '*': () => x * y, '/': () => x / y, '^': () => x ** y, neg: () => -x, sqrt: () => Math.sqrt(x), exp: () => Math.exp(x), ln: () => Math.log(x), log: () => y ? Math.log(x) / Math.log(y) : Math.log10(x), min: () => Math.min(x, y), max: () => Math.max(x, y) }[op]();
  }
  const summed = (e) => Array.isArray(e) && (e[0] === 'sum' || e[0] === 'prod' || e.some(summed));

  function live(fig) {
    const id = fig.dataset.formula, d = DATA[id]; if (!d || fig.dataset.live) return; fig.dataset.live = '1'; const eq = fig.querySelector('.eq'), t = d.try, v = t && JSON.parse(JSON.stringify(t.values)); let now = -1, sum = null;
    if (!window.MathMLElement) eq.textContent = d.plain; // a very old browser: one line of text
    const walk = document.createElement('button'); walk.type = 'button'; walk.className = 'copy walk'; fig.querySelector('figcaption').append(walk);
    const pieces = (i) => fig.querySelectorAll(`[data-p="${i - 1}"]`), value = (i) => { const n = t && Object.keys(t.at).find((q) => t.at[q] === i - 1); return n && !Array.isArray(v[n]) ? short(v[n], 4) : ''; };
    const source = { el: fig, all: d.words.length, feel: () => 'read', rect: () => fig.getBoundingClientRect(),
      words: (i) => d.words[i].map((s, k) => { const n = value(i); return n ? `${s} ${k ? `اینجا ${digits(n)} هست.` : `Here it is ${n}.`}` : s; }),
      light(i) { now = i; fig.querySelectorAll('.lit').forEach((e) => e.classList.remove('lit')); fig.classList.toggle('whole', !i); pieces(i).forEach((e) => e.classList.add('lit')); }, off() { now = -1; fig.classList.remove('whole'); fig.querySelectorAll('.lit').forEach((e) => e.classList.remove('lit')); } };
    const ask = (i, keys) => { if (i === now) window.mirza?.hush('read'); else window.mirza?.read(source, i, keys); };
    walk.onclick = (e) => window.mirza?.read(source, 0, !e.detail);
    // A symbol can be very small, so the nearest one counts, and the smallest of those that lie inside each other
    fig.addEventListener('click', (e) => {
      if (!e.target.closest('.eq') || String(getSelection())) return; let best = null; for (const p of e.target.closest('.eq').querySelectorAll('[data-p]')) { const r = p.getBoundingClientRect(), dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom), far = Math.hypot(dx, dy); if (far > 34) continue; const score = far * 1e4 + r.width * r.height; if (!best || score < best[0]) best = [score, p]; }
      if (best) ask(+best[1].dataset.p + 1);
    });

    let draw = () => {};
    if (t) {
      const box = document.createElement('div'); box.className = 'try'; const line = document.createElement('div'); line.className = 'eq now'; line.dir = 'ltr'; const pulls = document.createElement('div'), see = document.createElement('p'); see.className = 'see'; box.append(line, pulls, see); fig.append(box); sum = summed(t.run);
      const answer = () => `${short(work(t.run, v), t.digits)}${t.unit ? ' ' + t.unit : ''}`;
      const inputs = Object.entries(t.move).map(([n, [k, from, to, step]]) => {
        const label = document.createElement('label'), name = document.createElement('span'), input = document.createElement('input'), out = document.createElement('output'), sub_ = k ? String(k).replace(/\d/g, (q) => '₀₁₂₃₄₅₆₇₈₉'[q]) : ''; name.textContent = t.names[n] + sub_; name.dir = 'ltr';
        input.type = 'range'; input.min = from; input.max = to; input.step = step; input.value = k ? v[n][k - 1] : v[n]; input.setAttribute('aria-label', name.textContent); label.append(name, input, out); pulls.append(label); let rang = 0;
        input.addEventListener('input', () => { if (k) v[n][k - 1] = +input.value; else v[n] = +input.value; draw(); if (now >= 0 && value(now)) window.mirza?.read(source, now); const q = Math.round((input.value - from) / (to - from) * 14); if (q !== rang) { rang = q; window.patoq?.sound('slide', q / 14); } }); return () => { out.textContent = digits(short(k ? v[n][k - 1] : v[n], 4)); };
      });
      draw = () => {
        inputs.forEach((q) => q()); for (const [n, row] of Object.entries(t.means)) v[n] = v[row].reduce((p, q) => p + q, 0) / v[row].length;
        if (sum) { const rows = Object.entries(v).filter(([, q]) => Array.isArray(q)).map(([n, q]) => `${t.names[n]}: ${q.map((z) => short(z, 4)).join(', ')}`); line.innerHTML = '<span></span><b></b>'; line.firstChild.textContent = rows.join('   '); line.lastChild.textContent = `${t.left} = ${answer()}`; return; }
        const m = eq.querySelector('math')?.cloneNode(true); if (!m) { line.textContent = `${t.left} = ${answer()}`; return; }
        for (const e of m.querySelectorAll('[data-v]')) { const mn = document.createElementNS(NS, 'mn'), x = v[e.dataset.v]; if (e.dataset.p) mn.dataset.p = e.dataset.p; mn.textContent = short(x, 4); if (e.classList.contains('lit')) mn.classList.add('lit'); e.replaceWith(mn); }
        // k L is a product without a sign. With numbers it needs one: 0.1 × 40
        const sign = (e) => e.localName === 'mo', name = (e) => /^(ln|exp|log)/.test(e.textContent) && !e.querySelector('mfrac, mo');
        for (const row of [m, ...m.querySelectorAll('mrow, msqrt')]) for (const e of [...row.children]) { const b = e.nextElementSibling; if (!b || sign(e) || sign(b) || name(e) || !/\d/.test(e.textContent + b.textContent)) continue; const x = document.createElementNS(NS, 'mo'); x.textContent = '×'; e.after(x); }
        const mo = document.createElementNS(NS, 'mo'), mn = document.createElementNS(NS, 'mn'), mt = document.createElementNS(NS, 'mtext'); mo.textContent = '='; mn.textContent = short(work(t.run, v), t.digits); mn.setAttribute('class', 'answer'); m.append(mo, mn); if (t.unit) { mt.textContent = '\u00a0' + t.unit; m.append(mt); } line.replaceChildren(m);
      };
      fig.tell = () => { see.textContent = d.notice ? d.notice[fa() ? 1 : 0] : ''; see.hidden = !d.notice; draw(); };
    }
    fig.word = () => { walk.textContent = tr('Symbol by symbol', 'نماد به نماد'); eq.title = tr('Press a symbol', 'روی یه نماد بزن'); fig.tell?.(); }; fig.word();
  }
  window.liveFormulas = (root = document) => root.querySelectorAll('.formula').forEach(live); window.liveFormulas();
  addEventListener('patoq:change', () => document.querySelectorAll('.formula[data-live]').forEach((f) => f.word()));
  // For a page that writes itself (ot-deep.js): the formula as text. Call liveFormulas() when it stands in the page
  window.patoqEquation = (id) => { const d = DATA[id]; return d ? `<figure class="formula" id="formula-${id}" data-formula="${id}"><figcaption><span lang="en">${d.name[0]}</span><span lang="fa">${d.name[1]}</span></figcaption><div class="eq" dir="ltr"><math xmlns="${NS}" display="block" alttext="${d.plain}">${d.math}</math></div></figure>` : ''; };
})();
