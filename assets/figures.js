// The pictures of the book. Each one is a small, honest calculation drawn from two numbers:
// s.v (0 to 1, dragged by the reader or moved by the text) and s.k (the step being read).
// To add one: FIGURES.name = { name: ['English label', 'برچسب فارسی'], draw(s) { return 'svg markup'; } }
(() => {
  'use strict';
  const F = window.FIGURES = {}, W = 'var(--text)', M = 'var(--muted)', T = 'var(--water)', G = 'var(--gold)', O = 'var(--mirza)', B = 'var(--blue)', S1 = 'var(--stone-1)', S2 = 'var(--stone-2)', S3 = 'var(--stone-3)', P = 'var(--raise)', D = 'var(--bg)', CLAY = 'var(--clay)', CLAY2 = 'var(--clay-2)';
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, seg = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }, f = (x) => (+x).toFixed(1);
  const rand = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }, bell = (r) => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(6.2832 * r());
  const c = (x, y, r, fill, more = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${more}/>`, r = (x, y, w, h, fill, rx = 0, more = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" rx="${rx}" fill="${fill}" ${more}/>`;
  const l = (x, y, a, b, col = M, w = 2.5, more = '') => `<path d="M${f(x)} ${f(y)}L${f(a)} ${f(b)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none" ${more}/>`, p = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`, line = (d, col = W, w = 3, more = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
  const x = (a, b, text, size = 24, fill = W, anchor = 'middle', more = '') => `<text x="${f(a)}" y="${f(b)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${more}${/style=|class=|[\u0621-\u06cc]/.test(more + text) ? '' : ' style="direction:ltr"'}>${text}</text>`, op = (o, s) => o < .01 ? '' : `<g opacity="${f(o * 100) / 100}">${s}</g>`, at = (a, b, s, more = '') => `<g transform="translate(${f(a)} ${f(b)}) ${more}">${s}</g>`;
  const poly = (pts) => 'M' + pts.map((q) => f(q[0]) + ' ' + f(q[1])).join('L');
  // The handle: the one thing the reader moves
  const knob = (a, b, col = G) => c(a, b, 17, col, 'class="knob"') + `<path d="M${f(a - 5)} ${f(b - 5)}l-5 5 5 5M${f(a + 5)} ${f(b - 5)}l5 5-5 5" fill="none" stroke="var(--on-gold)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const track = (v, y = 444) => window.PRINTED ? '' : l(70, y, 570, y, 'var(--line)', 6) + l(70, y, 70 + 500 * v, y, G, 6) + knob(70 + 500 * v, y);
  const letters = { A: T, C: B, G: G, T: O, U: O }, base = (a, b, ch, w = 30, on = 1) => r(a, b, w - 3, w + 6, on ? letters[ch] || P : P, 5) + x(a + (w - 3) / 2, b + w * .82, ch, w * .74, on ? 'var(--on-color)' : W, 'middle', 'font-weight="700"');
  const cell = (a, b, R, col, o = 1) => c(a, b, R, col, `opacity="${o}"`) + c(a - R * .12, b + R * .05, R * .38, D, 'opacity=".45"');

  window.DRAW = { W, M, T, G, O, B, S1, S2, S3, P, D, clamp, mix, seg, f, rand, c, r, l, p, line, x, op, at, poly, knob, track };

  /* ---------- Begin ---------- */
  const DPA = ['𐎭𐎠𐎼𐎹𐎺𐎢𐏁', '𐎧𐏁𐎠𐎹𐎰𐎡𐎹', '𐎺𐏀𐎼𐎣', '𐎧𐏁𐎠𐎹𐎰𐎡𐎹', '𐎧𐏁𐎠𐎹𐎰𐎡𐎹𐎠𐎴𐎠𐎶', '𐎧𐏁𐎠𐎹𐎰𐎡𐎹', '𐎭𐏃𐎹𐎢𐎴𐎠𐎶', '𐎻𐎡𐏁𐎫𐎠𐎿𐎱𐏃𐎹𐎠', '𐎱𐎢𐏂'], DPW = [['Darius', 'داریوش'], ['king', 'شاه'], ['great', 'بزرگ'], ['king', 'شاه'], ['of kings', 'شاهان'], ['king', 'شاه'], ['of countries', 'کشورها'], ['of Hystaspes', 'ویشتاسپ'], ['son', 'پسر']];
  F.script = { name: ['An inscription of Darius with one word repeated', 'کتیبه داریوش با یه واژه تکراری'], draw(s) {
    const rows = [[0, 1], [2, 3], [4], [5, 6], [7, 8]], lens = 60 + 370 * s.v; let out = p('M58 22L590 14 604 418 44 424Z', S3) + p('M50 28L584 22 596 412 38 416Z', S2);
    rows.forEach((row, i) => { const y = 84 + i * 76; let a = 66; for (const n of row) { const len = [...DPA[n]].length * 34.6, king = [1, 3, 4, 5].includes(n), lit = king && Math.abs(y - lens) < 60 || king && s.k > .6; if (lit) out += r(a - 7, y - 36, king && n === 4 ? 7 * 34.6 + 8 : len + 8, 50, G, 6, `opacity="${king && s.k > .6 ? 1 : .8}"`); out += x(a, y, DPA[n], 29, lit ? '#17130a' : '#efe7d6', 'start', 'class="old" direction="ltr"'); out += x(a + len / 2 - 8, y + 31, s.t(...DPW[n]), 21, lit ? 'var(--script-hi)' : '#efe7d6', 'middle', 'font-weight="600"'); a += len + 22; } });
    return out + (s.k < .7 ? op(1 - s.k * 1.4, `<rect x="44" y="${f(lens - 50)}" width="548" height="70" rx="12" fill="none" stroke="${G}" stroke-width="4"/>`) : '') + track(s.v, 452); } };
  const DNA = 'GCGTATAAAGGCTACCTGATTATAAACGGATCCGTATAAACC';
  F.motif = { name: ['A repeated word in DNA', 'یه واژه تکراری توی DNA'], draw(s) {
    const win = Math.round(s.v * (DNA.length - 8)), hits = [3, 20, 34].filter((h) => h <= win || s.k > 1.5); let out = '';
    [...DNA].forEach((ch, i) => { const a = 47 + (i % 14) * 39, b = 60 + Math.floor(i / 14) * 92, on = hits.some((h) => i >= h && i < h + 6); out += base(a, b, ch, 36, on); });
    for (let i = win; i < win + 6; i++) { const a = 47 + (i % 14) * 39, b = 60 + Math.floor(i / 14) * 92; out += `<rect x="${a - 3}" y="${b - 5}" width="39" height="52" fill="none" stroke="${W}" stroke-width="2.5" rx="6"/>`; }
    return out + x(320, 376, s.t(`TATAAA found ${s.n(hits.length)} times`, `این کلمه ${s.n(hits.length)} بار پیدا شد`), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  const COR = [[320, 74], [104, 372], [536, 372]];
  F.triangle = { name: ['Your place between biology, mathematics and computing', 'جای تو بین زیست‌شناسی، ریاضی و محاسبات'], grab(s, a, b) { s.pos = [clamp(a, 104, 536), clamp(b, 74, 372)]; }, draw(s) {
    const q = s.pos || [320 + 150 * Math.cos(6.283 * s.v - 1.57), 262 + 92 * Math.sin(6.283 * s.v - 1.57)], d = COR.map((k) => 1 / (Math.hypot(q[0] - k[0], q[1] - k[1]) + 26)), sum = d[0] + d[1] + d[2], w = d.map((z) => z / sum), low = w.indexOf(Math.min(...w)), names = [s.t('Biology', 'زیست‌شناسی'), s.t('Mathematics', 'ریاضی'), s.t('Computing', 'محاسبات')], col = [T, G, B], even = Math.max(...w) - Math.min(...w) < .1;
    const say = even ? s.t('A good mix. Follow a question you like.', 'ترکیب خوبیه. دنبال سوالی برو که دوست داری.') : s.t(`Start with a little ${['biology', 'mathematics', 'computing'][low]}.`, `با یه‌کم ${names[low]} شروع کن.`);
    return p(poly(COR) + 'Z', P) + COR.map((k, i) => l(k[0], k[1], q[0], q[1], col[i], 2 + 12 * w[i]) + c(k[0], k[1], 16 + 30 * w[i], col[i])).join('') + x(320, 28, names[0]) + x(104, 432, names[1]) + x(536, 432, names[2]) + c(q[0], q[1], 20, O, 'class="knob"') + c(q[0] - 6, q[1] - 2, 3.4, '#fff') + c(q[0] + 6, q[1] - 2, 3.4, '#fff') + x(320, 466, say, 24, W, 'middle', 'font-weight="600"'); },
    // What to do about it: the first lesson to read, and the one after it
    advice(s) {
      const q = s.pos || [320 + 150 * Math.cos(6.283 * s.v - 1.57), 262 + 92 * Math.sin(6.283 * s.v - 1.57)];
      const d = COR.map((k) => 1 / (Math.hypot(q[0] - k[0], q[1] - k[1]) + 26)), sum = d[0] + d[1] + d[2], w = d.map((z) => z / sum);
      const order = [0, 1, 2].sort((m, n) => w[m] - w[n]), even = Math.max(...w) - Math.min(...w) < .06;
      const PLAN = [
        { en: ['Biology', 'biology_fundamentals.html#gene-expression', 'One seal, many copies', 'omics-data.html#transcriptomics', 'A palace that counted everything'],
          fa: ['زیست‌شناسی', 'biology_fundamentals.html#gene-expression', 'یه مهر، نسخه‌های زیاد', 'omics-data.html#transcriptomics', 'کاخی که همه‌چیز رو می‌شمرد'] },
        { en: ['Mathematics', 'mathematics_fundamentals.html#uncertainty', 'Weigh it again', 'mathematics_fundamentals.html#signal-and-noise', 'A real difference, or luck?'],
          fa: ['ریاضی', 'mathematics_fundamentals.html#uncertainty', 'دوباره وزنش کن', 'mathematics_fundamentals.html#signal-and-noise', 'تفاوت واقعی، یا شانس؟'] },
        { en: ['Computing', 'computer_science_fundamentals.html#algorithm', 'A wall that tells you how to build it', 'terminal.html#where-am-i', 'Where am I?'],
          fa: ['محاسبات', 'computer_science_fundamentals.html#algorithm', 'دیواری که می‌گه چطور ساخته بشه', 'terminal.html#where-am-i', 'من کجام؟'] },
      ];
      const pc = (i) => s.n(Math.round(w[i] * 100));
      const share = (k) => `${s.t('Biology', 'زیست‌شناسی')} ${pc(0)}٪ · ${s.t('Mathematics', 'ریاضی')} ${pc(1)}٪ · ${s.t('Computing', 'محاسبات')} ${pc(2)}٪`.replace(/٪/g, k);
      const say = (k) => { const g = PLAN[order[0]][k], h = PLAN[order[1]][k], weak = k === 'en' ? 'Your weakest corner' : 'ضعیف‌ترین گوشه‌ات';
        if (even) return k === 'en'
          ? `<b>Your three sides are even (${share('%')}).</b> Then start with the work itself: read <a href="omics-data.html#transcriptomics">A palace that counted everything</a>, and after it choose a field from the <a href="atlas.html">atlas</a>.`
          : `<b>سه ضلعت تقریبا برابرن (${share('٪')}).</b> پس از خود کار شروع کن: <a href="omics-data.html#transcriptomics">کاخی که همه‌چیز رو می‌شمرد</a> رو بخون و بعدش از <a href="atlas.html">نقشه</a> یه حوزه انتخاب کن.`;
        return k === 'en'
          ? `<b>${weak}: ${g[0]} (${share('%')}).</b> Start here: <a href="${g[1]}">${g[2]}</a>, about ten minutes. After it, read <a href="${g[3]}">${g[4]}</a>. Your next weakest side is ${h[0]}: keep it for the week after.`
          : `<b>${weak}: ${g[0]} (${share('٪')}).</b> از اینجا شروع کن: <a href="${g[1]}">${g[2]}</a>، حدود ده دقیقه. بعدش <a href="${g[3]}">${g[4]}</a> رو بخون. ضعیف بعدیت ${h[0]}ه؛ بذارش برای هفته بعد.`;
      };
      return `<p lang="en">${say('en')}</p><p lang="fa">${say('fa')}</p>`;
    } };

  /* ---------- Biology ---------- */
  const rosette = (a, b, R, col) => Array.from({ length: 12 }, (_, i) => `<ellipse cx="${a}" cy="${b - R * .66}" rx="${R * .15}" ry="${R * .33}" fill="${col}" transform="rotate(${i * 30} ${a} ${b})"/>`).join('') + c(a, b, R * .2, col), cypress = (a, b, h, w, col) => p(`M${a} ${b - h}C${a + w} ${b - h * .6} ${a + w} ${b - h * .16} ${a + w * .3} ${b - 8}V${b}H${a - w * .3}V${b - 8}C${a - w} ${b - h * .16} ${a - w} ${b - h * .6} ${a} ${b - h}Z`, col);
  const ibex = (a, b, z, col) => at(a, b, p('M0 0V-26Q-1 -40 12 -42H46Q56 -44 58 -58L60 -68Q64 -76 74 -72L84 -64 76 -60 70 -58Q68 -40 62 -32L60 0H54L52 -24H18L8 -22 6 0Z', col) + line('M66 -72Q52 -98 24 -92Q14 -88 12 -78', col, 5), `scale(${z})`), motif = (a, b, col) => cypress(a + 18, b, 104, 15, col) + ibex(a + 42, b, 1, col) + rosette(a + 78, b - 116, 15, col);
  F.seal = { name: ['A seal rolled over clay', 'مهری که روی گل قل می‌خوره'], draw(s) {
    const e = 70 + 500 * s.v; let marks = ''; for (let i = 0; i < 4; i++) marks += motif(66 + i * 132, 356, CLAY2);
    return p('M34 214Q320 196 610 214L620 392Q320 410 24 392Z', CLAY) + `<clipPath id="roll"><rect x="0" y="190" width="${f(e)}" height="220"/></clipPath><g clip-path="url(#roll)">${marks}</g>` + (s.k > 1.5 ? op(clamp(s.k - 1.4), [0, 1, 2, 3].map((i) => 132 * (i + 1) + 40 < e ? x(132 + i * 132, 432, 'RNA', 24, T, 'middle', 'font-weight="700"') : '').join('')) : '') + r(e - 38, 60, 76, 330, S1, 14) + r(e - 38, 60, 22, 330, S2, 10) + r(e + 24, 60, 14, 330, S3, 7) + `<svg x="${f(e - 36)}" y="180" width="72" height="190" viewBox="${f((500 * s.v) % 132)} 210 72 190">${motif(0, 356, S3)}${motif(132, 356, S3)}</svg>` + x(e, 42, s.k > 1.5 ? 'DNA' : s.t('seal', 'مهر'), 26, W, 'middle', 'font-weight="700"') + knob(e, 128); } };
  F.codon = { name: ['A ribosome reading RNA three letters at a time', 'ریبوزوم که RNA رو سه‌حرفی می‌خونه'], draw(s) {
    const good = 'GUGCAUCUGACUCCUGAGGAG', sick = 'GUGCAUCUGACUCCUGUGGAG', change = s.k > 1.5, seq = change ? sick : good, aa = change ? ['Val', 'His', 'Leu', 'Thr', 'Pro', 'Val', 'Glu'] : ['Val', 'His', 'Leu', 'Thr', 'Pro', 'Glu', 'Glu'], pos = clamp(s.v * 7, 0, 6.99), n = Math.floor(pos + .35), cx = 67 + pos * 79; let out = p(`M${f(cx - 58)} 312Q${f(cx - 74)} 176 ${f(cx)} 172Q${f(cx + 74)} 176 ${f(cx + 58)} 312Z`, P);
    [...seq].forEach((ch, i) => { out += base(30 + i * 28 - (i % 3) * 1.6, 268, ch, 28, Math.floor(i / 3) <= n); });
    if (change) out += `<rect x="456" y="258" width="33" height="54" rx="8" fill="none" stroke="${W}" stroke-width="4"/>`;
    for (let i = 0; i < Math.min(7, n + (s.v > .98 ? 1 : 0)); i++) { const a = 72 + i * 82, b = 100 + Math.sin(i * 1.2) * 22, hot = change && i === 5; if (i) out += l(a - 82, 100 + Math.sin((i - 1) * 1.2) * 22, a, b, M, 6); }
    for (let i = 0; i < Math.min(7, n + (s.v > .98 ? 1 : 0)); i++) { const a = 72 + i * 82, b = 100 + Math.sin(i * 1.2) * 22, hot = change && i === 5; out += c(a, b, 33, hot ? O : [T, G, B][i % 3]) + x(a, b + 8, aa[i], 23, 'var(--on-color)', 'middle', 'font-weight="700"'); }
    return out + x(320, 366, s.t('RNA below, protein above', 'پایین RNA، بالا پروتئین'), 24, M) + track(s.v); } };
  F.pages = { name: ['One book, different pages open in two cells', 'یه کتاب که توی دو سلول صفحه‌های متفاوتش بازه'], draw(s) {
    const g = [1, .1, .8, 0, .2, .9, .1, .6], h = [.1, .9, .7, .8, 0, .1, 1, .6]; let out = '';
    const m = s.v, body = (a) => line(poly([[a, 128]]), T, 0), neuron = `<g stroke="${T}" stroke-width="${f(15 - 5 * m)}" stroke-linecap="round" fill="none">${[[-140, -70], [-150, 20], [-90, 84], [130, -82], [160, 30], [100, 88]].map(([a, b]) => `<path d="M320 122Q${320 + a * .5} ${122 + b * .9} ${f(320 + a * (1 - m * .6))} ${f(122 + b * (1 - m * .8))}"/>`).join('')}</g>`;
    out += op(1 - m, neuron) + `<ellipse cx="320" cy="122" rx="${f(mix(56, 214, m))}" ry="${f(mix(52, 48, m))}" fill="${m > .5 ? O : T}" opacity=".92"/>` + op(seg(m, .55, .95), Array.from({ length: 13 }, (_, i) => l(146 + i * 29, 88, 146 + i * 29, 156, D, 3, 'opacity=".4"')).join('')) + c(320, 122, 22, D, 'opacity=".55"');
    out += x(320, 226, m < .5 ? s.t('nerve cell', 'سلول عصبی') : s.t('muscle cell', 'سلول ماهیچه'), 28, W, 'middle', 'font-weight="600"');
    g.forEach((a, i) => { const on = mix(a, h[i], m), b = 58 + i * 67; out += r(b, 262, 54, 96, P, 6) + r(b, 358 - 96 * on, 54, 96 * on, i === 2 || i === 7 ? M : a > h[i] ? T : O, 6); }); return out + x(320, 396, s.t('the same eight genes, used more or less', 'همون هشت ژن، پرکار یا کم‌کار'), 24, M) + track(m); } };

  /* ---------- Mathematics ---------- */
  const weigh = (() => { const g = rand(7); return Array.from({ length: 200 }, () => 100 + 6 * bell(g)); })();
  F.weight = {
    name: ['Repeated measurements of a 100 g weight', 'چند بار وزن کردن یه وزنه صد گرمی'],
    draw(s) {
      const n = Math.round(200 ** s.v);
      const sample = weigh.slice(0, n);
      const mean = sample.reduce((sum, value) => sum + value, 0) / n;
      const margin = 1.96 * 6 / Math.sqrt(n);
      const position = grams => 320 + (grams - 100) * 10;
      const bins = new Map();
      for (const value of sample) {
        const gram = Math.round(value);
        bins.set(gram, (bins.get(gram) || 0) + 1);
      }
      let out = x(320, 43, s.t('Weighings', 'دفعات اندازه‌گیری') + '  ' + s.n(n), 27, W);
      out += x(165, 94, s.t('True weight', 'وزن واقعی') + '  ' + s.n(100), 24, W);
      out += x(468, 94, s.t('Mean', 'میانگین') + '  ' + s.n(mean.toFixed(1)), 24, O);
      out += l(70, 299, 570, 299, M, 2);
      for (let gram = 80; gram <= 120; gram += 10) {
        const at = position(gram);
        out += l(at, 299, at, 307, M, 2) + x(at, 334, s.n(gram), 22, W);
      }
      out += l(position(100), 120, position(100), 299, W, 2, 'stroke-dasharray="6 6"');
      const pitch = Math.min(10, 160 / Math.max(...bins.values()));
      for (const [gram, count] of bins) {
        for (let i = 0; i < count; i++) {
          out += c(position(gram), 291 - i * pitch, Math.min(4.6, pitch / 2), T);
        }
      }
      out += l(position(mean), 120, position(mean), 299, O, 2);
      out += l(position(mean - margin), 357, position(mean + margin), 357, O, 9);
      out += c(position(mean), 357, 5, W);
      const range = s.n((mean - margin).toFixed(1)) + ' – ' + s.n((mean + margin).toFixed(1));
      out += x(320, 400, s.t('95% interval (g)', 'بازه ۹۵ درصدی (گرم)') + '  ' + s.t(range, s.n((mean - margin).toFixed(1)) + ' تا ' + s.n((mean + margin).toFixed(1))), 23, W);
      return out + track(s.v);
    }
  };
  const noise = (() => { const g = rand(11); return [0, 1].map(() => Array.from({ length: 14 }, () => bell(g))); })();
  F.groups = { name: ['Two groups with more or less noise', 'دو گروه با پراکندگی کم یا زیاد'], draw(s) {
    const sd = mix(4, 84, s.v), cz = noise.map((a) => { const m = a.reduce((p, q) => p + q, 0) / 14; return a.map((q) => q - m); }), Y = (g, z) => clamp((g ? 184 : 214) - z * sd, 34, 370); let out = '';
    const spread = Math.sqrt(cz.flat().reduce((a, q) => a + q * q, 0) / 26) * sd, z = 30 / (spread * Math.sqrt(2 / 14)), erf = (q) => { const t = 1 / (1 + .3275911 * q); return 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-q * q); }, pr = 1 - erf(z / Math.SQRT2), hun = pr * 100;
    cz.forEach((a, g) => { const X = 200 + g * 240; a.forEach((q, i) => { out += c(X + ((i * 37) % 90) - 45, Y(g, q), 11, g ? O : T, 'opacity=".85"'); }); out += l(X - 66, g ? 184 : 214, X + 66, g ? 184 : 214, W, 5); });
    return out + x(320, 408, s.t(`by luck alone: ${hun < 1 ? 'less than ' + s.n(1) : 'about ' + s.n(Math.round(hun))} in 100`, `فقط از روی شانس: ${hun < 1 ? 'کمتر از ' + s.n(1) : 'حدود ' + s.n(Math.round(hun))} توی ${s.n(100)}`), 27, W, 'middle', 'font-weight="600"') + track(s.v); } };
  const cloud = (() => { const g = rand(5); return Array.from({ length: 66 }, (_, i) => { const k = i % 3; return [[-1, 0, 1][k] * 1.15 + bell(g) * .24, bell(g) * .42, bell(g) * .2, k]; }); })();
  F.pca = { name: ['A cloud of cells seen from different sides', 'ابری از سلول‌ها از زاویه‌های مختلف'], draw(s) {
    const a = (1 - s.v) * 1.5708, pts = cloud.map((q) => [q[0] * Math.cos(a) + q[2] * Math.sin(a), q[1], q[2] * Math.cos(a) - q[0] * Math.sin(a), q[3]]).sort((u, v) => u[2] - v[2]), mean = pts.reduce((u, q) => u + q[0], 0) / 66, spread = pts.reduce((u, q) => u + (q[0] - mean) ** 2, 0) / 66;
    return pts.map((q) => c(320 + q[0] * 150, 176 + q[1] * 110, 10 + q[2] * 2, [T, G, O][q[3]], 'opacity=".9"')).join('') + x(320, 352, s.t('how spread out they look', 'چقدر پخش دیده می‌شن'), 24, M) + r(120, 368, 400, 18, P, 9) + r(120, 368, 400 * clamp(spread / 1.0), 18, G, 9) + track(s.v); } };
  const luck = (() => { const g = rand(23); return Array.from({ length: 400 }, () => g()); })();
  F.many = { name: ['False alarms when many genes are tested', 'هشدارهای اشتباه وقتی ژن‌های زیادی آزموده می‌شن'], draw(s) {
    const n = Math.round(mix(20, 400, s.v)), hits = luck.slice(0, n).filter((q) => q < .05).length; let out = ''; for (let i = 0; i < n; i++) out += c(61 + (i % 25) * 21.6, 40 + Math.floor(i / 25) * 20.5, luck[i] < .05 ? 9 : 5, luck[i] < .05 ? O : M, luck[i] < .05 ? '' : 'opacity=".55"');
    return out + x(320, 398, s.t(`${s.n(n)} genes, nothing real, ${s.n(hits)} false alarm${hits === 1 ? '' : 's'}`, `${s.n(n)} ژن، هیچ اثر واقعی، ${s.n(hits)} هشدار اشتباه`), 27, W, 'middle', 'font-weight="600"') + track(s.v); } };

  /* ---------- Computing ---------- */
  const MARK = [(a, b) => l(a - 6, b - 7, a - 6, b + 7, 'var(--on-color)', 3), (a, b) => l(a - 9, b - 7, a - 9, b + 7, 'var(--on-color)', 3) + l(a, b - 7, a, b + 7, 'var(--on-color)', 3), (a, b) => l(a - 8, b - 7, a + 8, b + 7, 'var(--on-color)', 3) + l(a + 8, b - 7, a - 8, b + 7, 'var(--on-color)', 3), (a, b) => c(a, b, 6, 'none', 'stroke="var(--on-color)" stroke-width="3"')];
  F.bricks = { name: ['Marked bricks finding their places', 'آجرهای نشون‌دار که سر جایشون می‌رن'], draw(s) {
    const g = rand(9), pic = ['0011100', '0122210', '1223221', '0122210', '0011100'], col = [B, G, W, O]; let out = r(92, 60, 456, 284, S3, 4), n = 0; const order = Array.from({ length: 35 }, (_, i) => i);
    order.forEach((i) => { const row = 4 - Math.floor(i / 7), k = i % 7, tx = 98 + k * 64, ty = 66 + row * 55, sx = 40 + g() * 500, sy = 350 + g() * 14, go = seg(s.v * 37 - i * 1.0, 0, 2), a = mix(sx, tx, go), b = mix(sy, ty, go) - Math.sin(go * 3.14) * 40, rot = (1 - go) * (g() * 90 - 45); const lit = s.k < 1.5 || go < 1; if (go >= 1) n++; out += `<g transform="rotate(${f(rot)} ${f(a + 30)} ${f(b + 25)})">${r(a, b, 60, 51, col[+pic[row][k]], 3)}${lit ? MARK[(row + k) % 4](a + 30, b + 25) : ''}</g>`; });
    return out + track(s.v); } };
  F.halve = { name: ['Finding one name by halving the list', 'پیدا کردن یه اسم با نصف کردن فهرست'], draw(s) {
    let lo = 0, hi = 1024, target = 700, out = ''; const steps = Math.round(s.v * 10); for (let i = 0; i <= 10; i++) { const y = 30 + i * 30; if (i <= steps) { out += r(60, y, 520, 20, P, 4) + r(60 + lo / 1024 * 520, y, Math.max(3, (hi - lo) / 1024 * 520), 20, i === steps ? G : T, 3); } const mid = (lo + hi) / 2; if (i < steps) { if (target < mid) hi = mid; else lo = mid; } }
    return out + x(320, 398, s.t(`${s.n(steps)} questions, ${s.n(Math.round(hi - lo))} name${hi - lo > 1 ? 's' : ''} left`, `${s.n(steps)} سوال، ${s.n(Math.round(hi - lo))} اسم مونده`), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.commits = { name: ['Going back through saved versions', 'برگشتن بین نسخه‌های ذخیره‌شده'], draw(s) {
    const t = [['Start', 'شروع'], ['Add the data', 'افزودن داده'], ['Fix a mistake', 'اصلاح یه اشتباه'], ['Try a new idea', 'امتحان یه فکر تازه'], ['Join both', 'یکی کردن هر دو']], i = Math.round(s.v * 4), X = (n) => 90 + n * 115; let out = line('M90 300H550', M, 6) + line('M320 300C360 300 366 236 435 236S510 300 550 300', T, 6); t.forEach((_, n) => { const y = n === 3 ? 236 : 300; out += c(X(n), y, n === i ? 20 : 13, n === i ? O : n === 3 ? T : W); });
    out += r(170, 26, 300, 168, P, 10); [0, 1, 2, 3, 4].slice(0, i + 1).forEach((n) => { out += r(196, 48 + n * 28, [150, 236, 190, 212, 170][n], 13, n === i ? O : n === 3 ? T : M, 6); }); return out + x(320, 368, s.t(...t[i]), 30, W, 'middle', 'font-weight="600"') + track(s.v); } };

  /* ---------- Omics ---------- */
  const tab = [[8, 1, 0, 3], [7, 2, 1, 2], [0, 9, 1, 3], [1, 8, 0, 4], [1, 1, 9, 2]], CO = (q) => `color-mix(in oklab, ${G} ${Math.round(q * 100)}%, ${P})`;
  F.ledger = { name: ['Clay tablets becoming a table of counts', 'گل‌نوشته‌هایی که جدول شمارش می‌شن'], draw(s) {
    const g = rand(3), sort = seg(s.v, 0, .75), bio = clamp(s.k - 1.4), cols = bio > .5 ? [s.t('gene A', 'ژن A'), s.t('gene B', 'ژن B'), s.t('gene C', 'ژن C'), s.t('gene D', 'ژن D')] : [s.t('barley', 'جو'), s.t('beer', 'آبجو'), s.t('wine', 'شراب'), s.t('fruit', 'میوه')]; let out = '';
    cols.forEach((q, i) => { out += op(sort, x(232 + i * 104, 44, q, 23, W)); });
    tab.forEach((row, a) => { out += op(sort, x(158, 98 + a * 64, bio > .5 ? s.t('cell ', 'سلول ') + s.n(a + 1) : s.t('group ', 'گروه ') + s.n(a + 1), 23, W, 'end', s.t('', 'direction="rtl" style="text-anchor:start"'))); row.forEach((q, b) => { const tx = 184 + b * 104, ty = 62 + a * 64, X = mix(30 + g() * 480, tx, sort), Y = mix(30 + g() * 330, ty, sort), rot = (1 - sort) * (g() * 70 - 35); out += `<g transform="rotate(${f(rot)} ${f(X + 47)} ${f(Y + 27)})">${p(`M${f(X + 12)} ${f(Y)}H${f(X + 84)}Q${f(X + 98)} ${f(Y + 27)} ${f(X + 84)} ${f(Y + 54)}H${f(X + 12)}Q${f(X - 3)} ${f(Y + 27)} ${f(X + 12)} ${f(Y)}Z`, bio > .5 ? CO(q / 9) : CLAY)}${x(X + 48, Y + 37, s.n(q), 28, bio > .5 && q < 5 ? W : '#2a1a0c', 'middle', 'font-weight="700"')}</g>`; }); });
    return out + track(s.v); } };
  const reads = (() => { const g = rand(31); return Array.from({ length: 34 }, (_, i) => ({ a: i < 34 ? Math.floor(g() * 11) + (i % 2) : 0, alt: g() < .5, err: g() < .16 ? Math.floor(g() * 9) : -1 })); })();
  F.pileup = { name: ['Short reads stacked over a reference', 'خوانش‌های کوتاه روی توالی مرجع'], draw(s) {
    const ref = 'ACGGTCATTGCA', site = 6, n = Math.max(1, Math.round(1 + s.v * 13)); let out = '', alt = 0, tot = 0; [...ref].forEach((ch, i) => { out += base(86 + i * 40, 26, ch, 37); }); out += `<rect x="${86 + site * 40 - 5}" y="18" width="44" height="368" rx="8" fill="none" stroke="${W}" stroke-width="3"/>`;
    for (let i = 0; i < n; i++) { const q = reads[i], a = clamp(q.a % 7, 0, 5), y = 86 + i * 21; if (true) { const isAlt = [1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0][i]; out += r(86 + a * 40 - 3, y, 7 * 40, 15, P, 5); tot++; if (isAlt) { alt++; out += r(86 + site * 40, y, 34, 15, O, 4); } else out += r(86 + site * 40, y, 34, 15, letters.A, 4); const er = [-1, 2, -1, -1, 8, -1, -1, 3, -1, -1, -1, 9, -1, -1][i]; if (er >= a && er < a + 7 && er !== site) out += r(86 + er * 40, y, 34, 15, M, 4); } }
    return out + x(320, 418, s.t(`${s.n(tot)} read${tot > 1 ? 's' : ''}, ${s.n(alt)} with a different letter`, `${s.n(tot)} خوانش، ${s.n(alt)} تا با حرف متفاوت`), 26, W, 'middle', 'font-weight="600"') + track(s.v, 454); } };
  F.chromatin = { name: ['Packed DNA opening', 'DNA فشرده که باز می‌شه'], draw(s) {
    const n = 7, gap = [0, 0, .2, 1, .2, 0, 0], ext = 150 * s.v; let X = 104, out = '', d = '', beads = ''; const total = 6 * 62; let start = 320 - (total + ext) / 2; X = start; for (let i = 0; i < n; i++) { const y = 176 + (i % 2 ? 26 : -26) * (1 - s.v * .7); beads += c(X, y, 34, T) + c(X, y, 34, 'none', `stroke="${D}" stroke-width="2"`) + line(`M${f(X - 33)} ${f(y - 9)}Q${f(X)} ${f(y - 25)} ${f(X + 33)} ${f(y - 5)}M${f(X - 33)} ${f(y + 10)}Q${f(X)} ${f(y - 6)} ${f(X + 33)} ${f(y + 13)}`, W, 4); d += (i ? 'L' : 'M') + f(X) + ' ' + f(y); X += 62 + (i === 3 ? ext : 0); }
    const a = start + 3 * 62 + 34, w = 62 + ext - 68; out += line('M20 176H' + f(start), W, 5) + line('M' + f(X - 62) + ' 176H620', W, 5) + line(d, W, 5) + beads; if (s.v > .35) out += op(seg(s.v, .35, .6), r(a + 6, 160, Math.max(0, w - 12), 32, G, 6) + x(a + w / 2, 184, s.t('gene', 'ژن'), 24, '#17130a', 'middle', 'font-weight="700"'));
    const k = Math.round(seg(s.v, .5, 1) * 6); for (let i = 0; i < k; i++) out += line(`M${f(a + 14 + i * 20)} ${236 + (i % 3) * 20}q12 -10 24 0t24 0`, O, 5); return out + x(320, 366, s.v < .5 ? s.t('closed: the gene is silent', 'بسته: ژن ساکته') : s.t('open: the gene can be read', 'باز: ژن خونده می‌شه'), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.spectrum = { name: ['A peptide read by weighing its pieces', 'پپتیدی که با وزن تکه‌هاش خونده می‌شه'], draw(s) {
    const aa = [['S', 87.03], ['A', 71.04], ['V', 99.07], ['E', 129.04]], n = Math.round(s.v * 4), cols = [T, G, B, O]; let m = 0, out = l(70, 340, 580, 340, M, 3), X = (q) => 70 + q * 1.27; aa.forEach((q, i) => { const gone = i >= n; out += c(200 + i * 80, 78, 36, gone ? P : cols[i]) + x(200 + i * 80, 88, q[0], 32, gone ? W : 'var(--on-color)', 'middle', 'font-weight="700"'); });
    aa.forEach((q, i) => { const a = m; m += q[1]; if (i < n) out += l(X(m), 340, X(m), 210 - (i % 2) * 26, cols[i], 9) + line(`M${f(X(a) + 6)} 372H${f(X(m) - 6)}`, cols[i], 4) + x((X(a) + X(m)) / 2, 402, s.n(q[1].toFixed(0)), 25, W); }); return out + track(s.v); } };
  F.microbes = { name: ['Shares and real amounts of four microbes', 'سهم و مقدار واقعی چهار میکروب'], draw(s) {
    const a = [30, 30, 25, mix(15, 215, s.v)], sum = a.reduce((p, q) => p + q, 0), cols = [T, G, B, O]; let y = 330, z = 330, out = ''; a.forEach((q, i) => { const h = q / sum * 270, k = q * .9; y -= h; z -= k; out += r(130, y, 130, h - 2, cols[i]) + r(380, z, 130, k - 2, cols[i]); if (h > 24) out += x(195, y + h / 2 + 8, s.n(Math.round(q / sum * 100)) + s.t('%', '٪'), 23, 'var(--on-color)', 'middle', 'font-weight="700"'); });
    return out + x(195, 372, s.t('share', 'سهم'), 26, W, 'middle', 'font-weight="600"') + x(445, 372, s.t('real amount', 'مقدار واقعی'), 26, W, 'middle', 'font-weight="600"') + track(s.v); } };
  const net = (() => { const g = rand(17), n = [[320, 190]]; for (let i = 0; i < 9; i++) n.push([320 + Math.cos(i * .698) * 112, 190 + Math.sin(i * .698) * 96]); for (let i = 0; i < 11; i++) n.push([320 + Math.cos(i * .571 + .2) * 236, 190 + Math.sin(i * .571 + .2) * 160]); const e = []; for (let i = 1; i < 10; i++) e.push([0, i]); for (let i = 10; i < 21; i++) e.push([1 + Math.floor((i - 10) * 9 / 11), i]); return { n, e }; })();
  F.network = { name: ['A network losing its busiest member', 'شبکه‌ای که پرارتباط‌ترین عضوش حذف می‌شه'], draw(s) {
    const go = seg(s.v, .25, .95); const drop = (i) => { const [a, b] = net.n[i]; return i ? [a + (a - 320) * .22 * go, b + (b - 190) * .1 * go] : [a, b]; };
    return net.e.map(([a, b]) => { const u = drop(a), v = drop(b); return a ? l(...u, ...v, M, 4) : op(1 - go, l(...u, ...v, G, 5)); }).join('') + net.n.map((_, i) => { const q = drop(i); return i ? c(...q, i < 10 ? 16 : 11, go > .6 ? B : T) : op(1 - go * .9, c(...q, 34, O)); }).join('') + x(320, 406, go < .5 ? s.t('one connected network', 'یه شبکه یکپارچه') : s.t('nine separate pieces', 'نه تکه جدا'), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };

  /* ---------- Models ---------- */
  F.basin = { name: ['Water entering and leaving a garden basin', 'آبی که وارد حوض باغ می‌شه و بیرون می‌ره'], draw(s) {
    const out0 = mix(.35, 1.6, s.v), level = clamp(.62 / out0, .1, 1.0), h = 210 * level / 1.0 * .92, bio = s.k > 1.5, y = 340 - h; const cur = Array.from({ length: 41 }, (_, i) => { const t = i / 40 * 5; return [430 + i * 4.4, 330 - 250 * level * .92 * (1 - Math.exp(-out0 * t))]; });
    return r(56, 96, 124, 22, S2) + r(56, 90, 124, 9, T) + p(`M180 90h10V${f(y)}h-10Z`, T) + r(120, 130, 220, 230, S2, 4) + r(136, 130, 188, 214, D) + r(136, y, 188, 344 - y, T) + (bio ? Array.from({ length: Math.round(level * 16) }, (_, i) => line(`M${152 + (i % 4) * 42} ${f(330 - Math.floor(i / 4) * 40)}q8 -9 16 0t16 0`, W, 4)).join('') : '') + r(324, 326, 86, 16, S2) + r(324, 334 - 10 * out0, 86, 4 + 10 * out0, T) + line(poly(cur), G, 5) + l(430, 340, 610, 340, M, 3) + l(430, 100, 430, 340, M, 3) + x(520, 372, s.t('time', 'زمان'), 24, M) + x(118, 72, bio ? s.t('made', 'ساخت') : s.t('in', 'ورود'), 26) + x(386, 368, bio ? s.t('removed', 'حذف') : s.t('out', 'خروج'), 26) + x(230, 400, bio ? s.t('RNA in the cell', 'RNA توی سلول') : s.t('water level', 'سطح آب'), 26, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.feedback = { name: ['Delay turning a steady level into waves', 'تاخیری که سطح ثابت رو موج‌دار می‌کنه'], draw(s) {
    const tau = s.v * 4, dt = .05, xs = [.1]; for (let i = 1; i < 760; i++) { const old = xs[Math.max(0, i - 1 - Math.round(tau / dt))]; xs.push(xs[i - 1] + dt * (2.4 / (1 + (old / .8) ** 5) - xs[i - 1])); }
    const pts = xs.filter((_, i) => i % 4 === 0).map((q, i) => [60 + i * 2.76, 350 - q * 125]), end = xs.slice(-320), wave = Math.max(...end) - Math.min(...end); return l(60, 356, 590, 356, M, 3) + l(60, 40, 60, 356, M, 3) + line(poly(pts), wave > .15 ? O : T, 5) + x(326, 398, wave > .15 ? s.t('late news: it swings', 'خبر دیر می‌رسه: نوسان می‌کنه') : s.t('quick news: it settles', 'خبر زود می‌رسه: آروم می‌شه'), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.tree = { name: ['Copies of a word growing apart', 'نسخه‌های یه واژه که از هم دور می‌شن'], draw(s) {
    const g = s.v, w0 = 'GATTACA', tips = [['GATTACA', 0], ['GATCACA', 1], ['GCTTAGA', 2], ['GCTTAGT', 3]], X = (t) => 70 + 340 * Math.min(g, t), out = []; const br = (t0, y0, y1) => g > t0 ? line(`M${f(X(t0))} ${y0}V${y1}H${f(X(1))}`, M, 5) : '';
    let o = line(`M40 200H${f(X(.2))}`, M, 5); o += g > .2 ? line(`M${X(.2)} 200V110H${f(X(.55))}M${X(.2)} 200V290H${f(X(.7))}`, M, 5) : ''; o += br(.55, 110, 66) + br(.55, 110, 154) + br(.7, 290, 246) + br(.7, 290, 334);
    const mark = (t, y, ch) => g > t ? c(X(t), y, 9, O) + x(X(t), y - 18, ch, 22, O) : ''; o += mark(.42, 290, 'A→C') + mark(.6, 290, '') + mark(.8, 154, 'T→C') + mark(.88, 334, 'A→T'); if (g > .9) [66, 154, 246, 334].forEach((y, i) => { o += op(seg(g, .9, 1), [...tips[i][0]].map((ch, k) => `<tspan fill="${ch === w0[k] ? 'var(--text)' : 'var(--mirza)'}">${ch}</tspan>`).join('').replace(/^/, `<text x="424" y="${y + 9}" font-size="29" font-weight="600" letter-spacing="2" style="direction:ltr">`) + '</text>'); }); return o + track(g); } };
  F.fold = { name: ['A chain folding with oily beads inside', 'زنجیری که تا می‌خوره و مهره‌های چرب رو داخل می‌بره'], draw(s) {
    const H = [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0], grid = [[0, 0], [1, 0], [1, -1], [2, -1], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [-1, 1], [-1, 0]], t = seg(s.v, 0, 1); const pts = H.map((_, i) => [mix(50 + i * 36, 260 + grid[i][0] * 58, t), mix(190 + Math.sin(i * 1.7) * 60, 132 + grid[i][1] * 58, t)]);
    let near = 0; for (let i = 0; i < 16; i++) for (let j = i + 2; j < 16; j++) if (H[i] && H[j] && Math.hypot(grid[i][0] - grid[j][0], grid[i][1] - grid[j][1]) < 1.5 && Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) < 92) near++;
    return line(poly(pts), M, 8) + pts.map((q, i) => c(...q, 21, H[i] ? O : T)).join('') + x(320, 402, s.t(`oily beads touching: ${s.n(near)}`, `تماس مهره‌های چرب: ${s.n(near)}`), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.dock = { name: ['A small molecule approaching its pocket', 'مولکول کوچیکی که به جایگاهش نزدیک می‌شه'], grab(s, a) { s.v = clamp((600 - a) / 380); }, draw(s) {
    const d = mix(2.6, .9, s.v), E = 4 * (d ** -12 - d ** -6), a = 600 - 380 * s.v, X = (q) => 90 + (q - .85) / 1.8 * 470, Y = (e) => 318 + clamp(e, -1.2, 1.1) * 52, pts = []; for (let q = .93; q < 2.65; q += .02) pts.push([X(q), Y(-4 * (q ** -12 - q ** -6) * -1)]);
    const YE = (e) => 318 - clamp(e, -1.2, 1.1) * 52, cur = []; for (let q = .955; q < 2.62; q += .02) cur.push([X(q), YE(4 * (q ** -12 - q ** -6))]);
    return p('M30 26H210Q232 60 196 82 160 112 204 142 236 164 210 206H30Z', T) + p(`M${f(a - 48)} 112Q${f(a - 28)} 72 ${f(a + 12)} 82 ${f(a + 52)} 92 ${f(a + 42)} 122 ${f(a + 22)} 152 ${f(a - 18)} 144Z`, O) + l(80, 318, 580, 318, M, 2.5, 'stroke-dasharray="4 8"') + line(poly(cur), W, 4) + c(X(d), YE(E), 13, G) + x(320, 432, E > .15 ? s.t('too close: it pushes back', 'زیادی نزدیک: پس می‌زنه') : E < -.7 ? s.t('a good fit: lowest energy', 'جای مناسب: کمترین انرژی') : s.t('far away: hardly a pull', 'دوره: کششی نیست'), 28, W, 'middle', 'font-weight="600"') + x(320, 466, s.t('drag the orange molecule', 'مولکول نارنجی رو بکش'), 22, M); } };
  F.epidemic = { name: ['An outbreak with more or fewer contacts', 'همه‌گیری با تماس کمتر یا بیشتر'], draw(s) {
    const R0 = mix(.7, 4, s.v), g = .1; let S = .995, I = .005, pts = [], peak = 0; for (let t = 0; t <= 200; t++) { pts.push([60 + t * 2.6, 340 - I * 460]); peak = Math.max(peak, I); const n = R0 * g * S * I; S -= n; I += n - g * I; } const total = Math.round((1 - S) * 100);
    return p(poly(pts) + 'L580 340L60 340Z', O, 'opacity=".3"') + line(poly(pts), O, 5) + l(60, 340, 590, 340, M, 3) + x(320, 58, s.t(`each person infects ${s.n(R0.toFixed(1))}`, `هر نفر ${s.n(R0.toFixed(1))} نفر رو مبتلا می‌کنه`), 28, W, 'middle', 'font-weight="600"') + x(320, 394, s.t(`infected in the end: ${s.n(total)}%`, `در پایان مبتلا شده: ${s.n(total)}٪`), 26, W) + track(s.v); } };

  /* ---------- Platforms ---------- */
  const horse = (a, b, z, col) => at(a, b, p('M-34 -22Q-30 -36 -12 -34H16Q24 -46 34 -54L40 -60 42 -53 54 -42 50 -37 40 -40Q36 -26 28 -18L44 -6 38 6 33 4 36 -4 18 -14H-14L-30 -2 -44 6 -48 1 -36 -8Z', col) + line('M-34 -26Q-48 -26 -54 -14', col, 5) + p('M-8 -33Q-14 -58 0 -64 14 -62 16 -48L30 -44 29 -39 14 -40 12 -33Z', O) + p('M-1 -64Q-6 -78 6 -80 15 -78 14 -71L17 -68 14 -66Q12 -60 4 -61Z', CLAY) + p('M8 -69Q16 -67 14 -58 6 -54 4 -62Z', S3) + p('M-5 -74Q-6 -88 6 -88 16 -86 15 -76Z', S1), `scale(${z})`);
  F.road = { name: ['A message passing from station to station', 'پیامی که از ایستگاهی به ایستگاه دیگه می‌ره'], draw(s) {
    const pipe = s.k > 1.5, X = (i) => 74 + i * 123, Y = (q) => 250 + Math.sin(q * 7) * 34, names = pipe ? [['read', 'خوندن'], ['check', 'بررسی'], ['align', 'هم‌ترازی'], ['count', 'شمارش'], ['report', 'گزارش']] : [['Sardis', 'سارد'], ['station', 'ایستگاه'], ['station', 'ایستگاه'], ['station', 'ایستگاه'], ['Susa', 'شوش']], a = 74 + 492 * s.v, pts = Array.from({ length: 60 }, (_, i) => [74 + i * 8.34, Y(i / 59)]); let out = p('M0 178L88 116 168 170 270 84 372 172 470 108 640 182V230H0Z', P) + line(poly(pts), S3, 15) + line(poly(pts.filter((q) => q[0] <= a + 1).concat([[a, Y(s.v)]])), G, 6);
    names.forEach((q, i) => { const y = Y(i / 4), done = a >= X(i) - 2; out += r(X(i) - 27, y - 46, 54, 46, done ? S1 : S3, 3) + p(`M${X(i) - 33} ${f(y - 46)}h66l-6 -9h-54Z`, S2) + p(`M${X(i) - 9} ${f(y)}v-22a9 9 0 0 1 18 0v22Z`, done ? G : D) + x(X(i), y + 44, s.t(...q), 23, done ? W : M, 'middle', done ? 'font-weight="600"' : ''); });
    return out + horse(a, Y(s.v) - 2, .92, W) + (pipe ? x(320, 396, s.t(`${s.n(Math.floor(s.v * 4 + .01) + 1)} of ${s.n(5)} results saved`, `${s.n(Math.floor(s.v * 4 + .01) + 1)} از ${s.n(5)} نتیجه ذخیره شد`), 27, W, 'middle', 'font-weight="600"') : '') + track(s.v); } };
  F.box = { name: ['Tools packed with the analysis', 'ابزارهایی که همراه تحلیل بسته‌بندی می‌شن'], draw(s) {
    const t = seg(s.v, 0, 1), scr = (a, ver, res, col) => r(a, 48, 230, 152, P, 12) + r(a - 14, 204, 258, 13, S3, 6) + x(a + 115, 84, ver, 23, M) + x(a + 115, 154, res, 54, col, 'middle', 'font-weight="700"'); let out = scr(54, s.t('your computer', 'کامپیوتر تو'), s.n(128), T) + scr(356, s.t('my computer', 'کامپیوتر من'), t > .6 ? s.n(128) : s.n(131), t > .6 ? T : O);
    [[169, 0], [471, 1]].forEach(([a, k]) => { out += r(a - 66, 268, 132, 84, S2, 5) + ['v2', 'v5', 'v1'].map((q, i) => { const lift = (1 - t) * (i % 2 ? 24 : 12); const ver = k && t < .6 ? ['v3', 'v5', 'v2'][i] : q; return r(a - 56 + i * 39, 244 - lift + t * 38, 33, 44, [T, G, B][i], 5) + x(a - 39 + i * 39, 274 - lift + t * 38, ver, 20, 'var(--on-color)', 'middle', 'font-weight="700"'); }).join('') + p(`M${a - 70} ${f(268 - 44 * (1 - t) - 6)}h140v14h-140Z`, S1, `transform="rotate(${f(-(1 - t) * 24)} ${a - 70} 268)"`); });
    return out + x(320, 398, t > .6 ? s.t('same tools, same answer', 'ابزار یکسان، جواب یکسان') : s.t('different versions, different answers', 'نسخه‌های متفاوت، جواب‌های متفاوت'), 27, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.workers = { name: ['Many workers sharing one job', 'کارگرهای زیاد روی یه کار'], draw(s) {
    const n = Math.max(1, Math.round(1 + s.v * 11)), jobs = 24, unit = 17, h = Math.min(30, 290 / n), per = Array(n).fill(0); let out = ''; for (let i = 0; i < jobs; i++) { const w = i % n, k = per[w]++; out += r(150 + k * unit, 52 + w * (290 / n) + (290 / n - h) / 2, unit - 2, h - 4, [T, G, B][w % 3], 3); } const end = Math.ceil(jobs / n); out += r(74, 52, 68, 290, S2, 4) + x(108, 34, s.t('start', 'شروع'), 21, M) + r(150 + end * unit + 6, 52, 34, 290, S2, 4) + x(167 + end * unit + 6, 34, s.t('join', 'جمع'), 21, M);
    return out + x(320, 396, s.t(`${s.n(n)} worker${n > 1 ? 's' : ''}: ${s.n(end + 6)} hours`, `${s.n(n)} کارگر: ${s.n(end + 6)} ساعت`), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.axis = { name: ['The same two numbers on a stretched axis', 'همون دو عدد روی محوری که کشیده می‌شه'], draw(s) {
    const lo = 95 * s.v, Y = (q) => 340 - (q - lo) / (100 - lo) * 280; return l(130, 340, 540, 340, M, 3) + l(130, 50, 130, 340, M, 3) + x(116, 348, s.n(Math.round(lo)), 25, lo > 1 ? O : W, 'end', 'font-weight="700"') + x(116, 68, s.n(100), 25, M, 'end') + [[96, T, 190], [98, G, 370]].map(([q, col, a]) => r(a, Y(q), 116, 340 - Y(q), col, 3) + x(a + 58, 376, s.n(q), 28, W, 'middle', 'font-weight="600"')).join('') + x(320, 414, s.t(`the right bar looks ${s.n(((98 - lo) / (96 - lo)).toFixed(1))} times taller`, `ستون راست ${s.n(((98 - lo) / (96 - lo)).toFixed(1))} برابر دیده می‌شه`), 25, W) + track(s.v, 454); } };

  /* ---------- Special topics ---------- */
  F.griffin = { name: ['A griffin put together from an eagle and a lion', 'شیردالی که از عقاب و شیر ساخته می‌شه'], draw(s) {
    const t = seg(s.v, 0, .9), u = 1 - t, bio = s.k > 1.5; const body = p('M214 346V300Q206 262 224 236 250 210 306 214H404Q450 214 460 250 470 282 456 302L462 346H434L426 304Q410 290 392 292L300 290Q276 290 266 304L262 346H242L240 316 238 346H214Z', G) + line('M456 240Q506 230 500 184 496 158 520 152', G, 10) + c(522, 150, 10, G), head = p('M222 246Q212 196 236 164 250 142 280 140 306 142 312 166 314 188 298 206 290 224 296 240 262 262 222 246Z', W) + p('M240 156Q214 154 196 172 188 184 198 196 204 184 222 184Z', O) + c(256, 166, 5, D) + p('M282 142L296 112 304 148Z', W), wing = p('M306 224Q300 140 372 82 368 114 400 96 388 126 424 116 404 146 436 144 410 170 432 178 392 206 344 236Z', T) + line('M326 214Q340 160 378 122M348 216Q366 176 398 152', D, 4);
    return at(70 * u, 26 * u, body) + at(-70 * u, -34 * u, head) + at(94 * u, -44 * u, wing) + [[136 - 40 * u, 178 - 40 * u, bio ? s.t('sensor', 'حسگر') : s.t('eagle', 'عقاب')], [500 + 40 * u, 96 - 30 * u, bio ? s.t('switch', 'کلید') : s.t('wings', 'بال')], [350 + 70 * u, 388, bio ? s.t('output', 'خروجی') : s.t('lion', 'شیر')]].map((q) => x(q[0], q[1], q[2], 26, W, 'middle', 'font-weight="600"')).join('') + track(s.v); } };
  const fitData = (() => { const g = rand(41), y = (a) => Math.sin(a * 4.2) * .62, a = Array.from({ length: 13 }, (_, i) => { const q = -1 + i / 6; return [q, y(q * .5) + bell(g) * .2]; }), b = Array.from({ length: 12 }, (_, i) => { const q = -.92 + i * .167; return [q, y(q * .5) + bell(g) * .2]; }); return { a, b }; })();
  const cheb = (d, q) => { const o = [1, q]; for (let i = 2; i <= d; i++) o.push(2 * q * o[i - 1] - o[i - 2]); return o.slice(0, d + 1); };
  const fitPoly = (d) => { const n = d + 1, A = Array.from({ length: n }, () => Array(n + 1).fill(0)); for (const [q, y] of fitData.a) { const b = cheb(d, q); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += b[i] * b[j]; A[i][n] += b[i] * y; } } for (let i = 0; i < n; i++) { let m = i; for (let j = i; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[m][i])) m = j; [A[i], A[m]] = [A[m], A[i]]; for (let j = 0; j < n; j++) if (j !== i) { const k = A[j][i] / A[i][i]; for (let z = i; z <= n; z++) A[j][z] -= k * A[i][z]; } } const w = A.map((row, i) => row[n] / row[i]); return (q) => cheb(d, q).reduce((t, b, i) => t + b * w[i], 0); };
  F.overfit = { name: ['A curve that learns the points by heart', 'منحنی‌ای که نقطه‌ها رو حفظ می‌کنه'], draw(s) {
    const d = Math.max(1, Math.round(1 + s.v * 10)), h = fitPoly(d), X = (q) => 320 + q * 240, Y = (q) => 176 - q * 120, e = (z) => Math.sqrt(z.reduce((t, q) => t + (h(q[0]) - q[1]) ** 2, 0) / z.length), ea = e(fitData.a), eb = e(fitData.b), pts = Array.from({ length: 160 }, (_, i) => { const q = -1 + i / 79.5; return [X(q), clamp(Y(h(q)), 6, 330)]; });
    return line(poly(pts), G, 5) + fitData.a.map((q) => c(X(q[0]), Y(q[1]), 9, T)).join('') + (s.k > .5 ? op(clamp(s.k - .4), fitData.b.map((q) => c(X(q[0]), Y(q[1]), 8, 'none', `stroke="${O}" stroke-width="4"`)).join('')) : '') + x(222, 362, s.t('error on seen', 'خطا توی دیده‌ها'), 22, T, 'end', s.t('', 'direction="rtl" style="text-anchor:start"')) + r(234, 346, ea * 520, 18, T, 5) + x(222, 398, s.t('error on new', 'خطا توی تازه‌ها'), 22, O, 'end', s.t('', 'direction="rtl" style="text-anchor:start"')) + r(234, 382, Math.min(340, eb * 520), 18, O, 5) + track(s.v); } };
  F.rare = { name: ['A good test used for a rare disease', 'آزمایشی خوب برای یه بیماری کم‌یاب'], draw(s) {
    const sick = Math.round(mix(5, 300, s.v ** 1.6)), tp = Math.round(sick * .9), fp = Math.round((1000 - sick) * .05); let out = ''; for (let i = 0; i < 1000; i++) { const a = 52 + (i % 40) * 13.8, b = 24 + Math.floor(i / 40) * 13.2; const S = i < sick, pos = S ? i < tp : i >= 1000 - fp; out += c(a, b, pos ? 6 : 3.4, S ? O : pos ? G : M, pos || S ? '' : 'opacity=".45"'); }
    return out + x(320, 382, s.t(`${s.n(tp + fp)} positive tests, ${s.n(tp)} truly ill`, `${s.n(tp + fp)} آزمایش مثبت، ${s.n(tp)} نفر واقعا بیمار`), 26, W, 'middle', 'font-weight="600"') + x(320, 414, s.t(`so a positive is right ${s.n(Math.round(tp / (tp + fp) * 100))}% of the time`, `یعنی جواب مثبت توی ${s.n(Math.round(tp / (tp + fp) * 100))}٪ موارد درسته`), 25, G) + track(s.v, 456); } };
  F.guide = { name: ['A guide searching DNA for its match', 'راهنمایی که توی DNA دنبال جفتش می‌گرده'], draw(s) {
    const seq = 'TTACGATCCATGACTGAAGGTC', guide = 'CCATGACTGA', site = 7, pos = Math.round(s.v * (22 - 13)), Z = 27.4, X = (i) => 20 + i * Z, hit = pos === site; let same = 0; let out = p(`M${f(X(pos) - 16)} 296Q${f(X(pos) - 34)} 90 ${f(X(pos + 6))} 84T${f(X(pos + 13) + 14)} 296Q${f(X(pos + 6))} 326 ${f(X(pos) - 16)} 296Z`, P, `stroke="${hit ? G : 'none'}" stroke-width="5"`);
    [...guide].forEach((ch, i) => { const ok = seq[pos + i] === ch; if (ok) same++; out += base(X(pos + i), 150, ch, Z, ok) + (ok ? l(X(pos + i) + 12, 188, X(pos + i) + 12, 208, W, 4) : ''); }); [...seq].forEach((ch, i) => { const pam = i >= site + 11 && i <= site + 12; out += base(X(i), 214, ch, Z, i >= pos && i < pos + 10 || pam); }); if (hit) out += l(X(pos + 7), 200, X(pos + 7), 262, O, 6) + x(X(pos + 11.6), 284, 'GG', 22, G, 'middle', 'font-weight="700"');
    return out + x(320, 384, hit ? s.t('full match next to GG: it cuts here', 'جفت کامل کنار GG: همین‌جا می‌بره') : s.t(`${s.n(same)} of ${s.n(10)} letters match`, `${s.n(same)} از ${s.n(10)} حرف جوره`), 27, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.dose = { name: ['The same dose in slow and fast bodies', 'یه دوز توی بدن کند و بدن تند'], draw(s) {
    const k = mix(.035, .32, s.v), pts = []; let a = 0; for (let t = 0; t <= 96; t += .5) { if (t % 12 === 0) a += 1; pts.push([60 + t * 5.4, 340 - a * 104]); a *= Math.exp(-k * .5); } const last = pts.slice(-24).map((q) => (340 - q[1]) / 104), hi = Math.max(...last), avg = last.reduce((q, z) => q + z, 0) / 24, bad = avg > 1.65 ? 2 : avg < .5 ? 1 : 0;
    return r(60, 340 - 1.65 * 104, 530, 1.15 * 104, T, 0, 'opacity=".25"') + x(580, 340 - 1.65 * 104 + 26, s.t('helpful range', 'بازه مفید'), 22, T, 'end', s.t('', 'direction="rtl" style="text-anchor:start"')) + line(poly(pts.map((q) => [q[0], Math.max(12, q[1])])), bad ? O : G, 5) + l(60, 340, 590, 340, M, 3) + x(320, 394, [s.t('this dose suits this body', 'این دوز به این بدن می‌خوره'), s.t('cleared too fast: no effect', 'زود پاک می‌شه: اثر نمی‌کنه'), s.t('cleared too slowly: it builds up', 'دیر پاک می‌شه: روی هم جمع می‌شه')][bad], 28, W, 'middle', 'font-weight="600"') + track(s.v); } };

  /* ---------- Tissue ---------- */
  const persian = (a, turn, hold) => at(a, 344, p('M-32 0Q-38 -96 -27 -170 -18 -196 4 -196 27 -194 31 -166 36 -96 34 0Z', S1) + line('M-20 -4Q-10 -70 -22 -116M-4 -2Q4 -62 -8 -112M14 -2Q16 -60 8 -110', S3, 4) + p('M-27 -168Q-44 -120 -30 -92 6 -84 34 -104 40 -140 31 -166Z', S2) + p('M-13 -196Q-18 -232 4 -238 24 -238 25 -214L31 -206 24 -202Q22 -188 8 -186Z', S1) + p('M12 -204Q24 -200 22 -178 10 -164 2 -186Z', S3) + p('M-19 -224L-17 -268H25L23 -224Z', S2) + line('M-9 -228V-264M2 -228V-264M13 -228V-264', S3, 3), turn < 0 ? 'scale(-1 1)' : ''), mede = (a, turn) => at(a, 344, p('M-26 -78Q-34 -140 -24 -176 -14 -196 4 -196 26 -194 29 -168 34 -120 27 -78Z', S1) + p('M-22 -78H-2L-4 0H-24ZM3 -78H24L22 0H2Z', S2) + l(-28, -118, 30, -118, S3, 6) + p('M-24 0h30l-8 -10h-20ZM2 0h32l-8 -10h-20Z', S3) + p('M-13 -196Q-18 -232 4 -238 24 -238 25 -214L31 -206 24 -202Q22 -188 8 -186Z', S1) + p('M12 -204Q24 -200 22 -178 10 -164 2 -186Z', S3) + p('M-19 -218Q-24 -262 4 -264 28 -262 26 -224Z', S2), turn < 0 ? 'scale(-1 1)' : '');
  F.relief = { name: ['Two men hand in hand beside others who only stand near', 'دو نفر دست در دست، کنار کسانی که فقط نزدیک ایستادن'], draw(s) {
    const X = [84, 202, 320, 438, 556], i = Math.min(3, Math.floor(s.v * 3.999)), touch = i === 1, mid = (X[i] + X[i + 1]) / 2; return r(14, 48, 612, 312, S3, 3) + `<ellipse cx="${mid}" cy="206" rx="126" ry="148" fill="${touch ? G : B}" opacity=".34"/>` + persian(X[0], 1) + persian(X[1], 1) + mede(X[2], 1) + persian(X[3], 1) + mede(X[4], 1) + line(`M${X[1] + 26} 208Q${X[1] + 46} 240 ${(X[1] + X[2]) / 2} 240T${X[2] - 24} 206`, S1, 14) + c((X[1] + X[2]) / 2, 240, 10, S2) + r(14, 344, 612, 16, S2) + x(320, 404, touch ? s.t('near, and touching', 'نزدیک، و دست در دست') : s.t('near, but no contact', 'نزدیک، ولی بدون تماس'), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  const tissue = (() => { const g = rand(77), a = []; let k = 0; while (a.length < 118 && k++ < 9000) { const q = [28 + g() * 584, 22 + g() * 320]; if (a.every((z) => Math.hypot(z[0] - q[0], z[1] - q[1]) > 36)) { const d = Math.hypot(q[0] - 330, q[1] - 180); a.push([...q, d < 70 ? (g() < .85 ? 1 : 0) : d < 140 ? (g() < .55 ? 2 : 0) : (g() < .12 ? 2 : 0)]); } } return a; })();
  F.radius = { name: ['Choosing how far a neighbour can be', 'انتخاب اینکه همسایه تا کجاست'], grab(s, a, b) { s.v = clamp((Math.hypot(a - 330, b - 180) - 34) / 130); }, draw(s) {
    const R = 34 + s.v * 130, n = [0, 0, 0], cols = [T, O, G]; let out = ''; tissue.forEach(([a, b, k]) => { const inn = Math.hypot(a - 330, b - 180) <= R; if (inn) n[k]++; out += cell(a, b, 17, cols[k], inn ? 1 : .32); }); const sum = n[0] + n[1] + n[2] || 1; let z = 90; out += `<circle cx="330" cy="180" r="${f(R)}" fill="none" stroke="${W}" stroke-width="4"/>` + knob(330 + R, 180); n.forEach((q, i) => { out += r(z, 372, q / sum * 460, 30, cols[i]); z += q / sum * 460; }); return out + x(320, 440, s.t(`${s.n(sum)} neighbours, mostly ${['blue-green', 'orange', 'gold'][n.indexOf(Math.max(...n))]}`, `${s.n(sum)} همسایه، بیشترشون ${['سبزآبی', 'نارنجی', 'طلایی'][n.indexOf(Math.max(...n))]}`), 26, W, 'middle', 'font-weight="600"'); } };
  F.depth = { name: ['Two cells seen from above and from the side', 'دو سلول از بالا و از پهلو'], draw(s) {
    const a = s.v * 1.45, slab = 84 * Math.sin(a), pt = (q, y, z) => [320 + q, 196 + y * Math.cos(a) - z * Math.sin(a)], bg = [[-190, -60, 40], [-130, 70, -50], [150, -80, -60], [200, 50, 50], [60, 96, 20], [-60, -96, -30]]; const u = pt(0, 0, 92), v = pt(16, 6, -92), top = 104 * Math.cos(a) + 26, T1 = (z) => { const m = pt(0, 0, z)[1]; return `<ellipse cx="320" cy="${f(m)}" rx="262" ry="${f(top)}" fill="${P}" opacity=".5"/>`; };
    return T1(-118) + bg.map((q) => { const z = pt(...q); return cell(z[0], z[1], 22, M, .5); }).join('') + l(u[0], u[1], v[0], v[1], W, 3, `stroke-dasharray="3 9" opacity="${f(s.v)}"`) + cell(v[0], v[1], 34, G) + cell(u[0], u[1], 34, O) + x(320, 400, s.v < .3 ? s.t('from above: they touch', 'از بالا: به هم چسبیدن') : s.t('from the side: far apart', 'از پهلو: از هم دورن'), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  const dots = (() => { const g = rand(13), a = []; while (a.length < 120) { const L = a.length < 60, q = [(L ? 210 : 430) + (g() - .5) * 230, 190 + (g() - .5) * 250]; if (Math.hypot((q[0] - (L ? 210 : 430)) / 122, (q[1] - 190) / 134) < 1) a.push([...q, L ? 0 : 1]); } return a; })();
  F.border = { name: ['Moving the wall between two cells', 'جابه‌جا کردن دیوار میان دو سلول'], grab(s, a) { s.v = clamp((a - 150) / 340); }, draw(s) {
    const X = 150 + 340 * s.v; let L = [0, 0]; dots.forEach((q) => { if (q[0] < X) L[q[2]]++; }); const right = [60 - L[0], 60 - L[1]], bar = (a, n) => { const t = n[0] + n[1] || 1; return r(a, 366, 200, 26, P) + r(a, 366, 200 * n[0] / t, 26, T) + r(a + 200 * n[0] / t, 366, 200 * n[1] / t, 26, O); };
    return `<clipPath id="bdl"><rect x="0" y="0" width="${f(X)}" height="350"/></clipPath><clipPath id="bdr"><rect x="${f(X)}" y="0" width="640" height="350"/></clipPath>` + ['bdl', 'bdr'].map((id, i) => `<g clip-path="url(#${id})"><rect x="70" y="44" width="500" height="292" rx="120" fill="${i ? O : T}" opacity=".2"/></g>`).join('') + dots.map((q) => c(q[0], q[1], 6.5, q[2] ? O : T)).join('') + l(X, 30, X, 346, W, 5) + knob(X, 190) + bar(70, L) + bar(370, right) + x(170, 426, s.t('left cell', 'سلول چپ'), 25) + x(470, 426, s.t('right cell', 'سلول راست'), 25); } };
  F.spot = { name: ['One measuring spot covering several cells', 'یه نقطه اندازه‌گیری روی چند سلول'], grab(s, a, b) { s.v = clamp((a - 90) / 460); }, draw(s) {
    const X = 90 + 460 * s.v, Y = 180, R = 74, n = [0, 0, 0], cols = [T, O, G]; let out = ''; tissue.forEach(([a, b, k]) => { const inn = Math.hypot(a - X, b - Y) <= R; if (inn) n[k]++; out += cell(a, b, 17, cols[k], inn ? 1 : .3); }); const sum = n[0] + n[1] + n[2] || 1, mixd = n.map((q) => q / sum); let col = `color-mix(in oklab, ${T} ${Math.round(100 * mixd[0] / ((mixd[0] + mixd[1]) || 1))}%, ${O})`; col = `color-mix(in oklab, ${G} ${Math.round(100 * mixd[2])}%, ${col})`;
    return out + `<circle cx="${f(X)}" cy="${Y}" r="${R}" fill="none" stroke="${W}" stroke-width="5"/>` + knob(X, Y + R) + c(320, 398, 34, col) + x(270, 406, s.t(`${s.n(sum)} cells`, `${s.n(sum)} سلول`), 26, W, 'end', s.t('', 'direction="rtl" style="text-anchor:start"')) + x(370, 406, s.t('one mixed answer', 'یه جواب مخلوط'), 26, W, 'start', s.t('', 'direction="rtl" style="text-anchor:end"')); } };
  const mouse = (a, b, z, col) => at(a, b, `<ellipse cx="0" cy="-15" rx="25" ry="15" fill="${col}"/>` + p('M16 -24Q32 -28 43 -9 34 -3 18 -4Z', col) + c(21, -27, 8, col) + c(33, -14, 2.2, D) + line('M-24 -10Q-42 -4 -46 -20', col, 4), `scale(${z})`);
  F.animals = { name: ['More cells or more animals', 'سلول بیشتر یا حیوون بیشتر'], draw(s) {
    const n = Math.round(10 ** (1 + 3 * s.v)), wide = (m) => 2 * Math.sqrt(1 / m + 9 / (m * n)) * 145; const row = (m, y, col) => { const w = wide(m); let o = ''; for (let i = 0; i < m; i++) o += mouse(m === 3 ? 90 + i * 74 : 76 + (i % 6) * 40, m === 3 ? y + 12 : y - 12 + Math.floor(i / 6) * 34, m === 3 ? .9 : .5, col); return o + r(450 - w / 2, y - 16, w, 26, col, 13) + l(450, y - 34, 450, y + 28, W, 4); };
    return row(3, 110, O) + row(12, 250, T) + x(450, 44, s.t('how unsure we are', 'چقدر تردید داریم'), 24, M) + x(320, 352, s.t(`${s.n(n)} cells from every mouse`, `${s.n(n)} سلول از هر موش`), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.align = { name: ['Laying one tissue slice over another', 'روی هم گذاشتن دو برش بافت'], draw(s) {
    const a = (s.v - .7) * 1.6, dx = (s.v - .7) * 150, g = rand(19), pts = Array.from({ length: 34 }, () => { const t = g() * 6.283, q = Math.sqrt(g()); return [Math.cos(t) * q * 165, Math.sin(t) * q * 104 + Math.cos(t) * 22]; }), out = 'M-190 -20Q-180 -128 -60 -120 40 -150 130 -96 214 -44 186 48 150 140 20 126 -60 156 -140 100 -204 60 -190 -20Z', rot = (q) => [q[0] * Math.cos(a) - q[1] * Math.sin(a) + dx, q[0] * Math.sin(a) + q[1] * Math.cos(a)], err = Math.sqrt(pts.reduce((t, q) => { const z = rot(q); return t + (z[0] - q[0]) ** 2 + (z[1] - q[1]) ** 2; }, 0) / 34);
    return at(320, 190, p(out, T, 'opacity=".28"') + pts.map((q) => c(...q, 8, T)).join('')) + at(320, 190, `<g transform="translate(${f(dx)} 0) rotate(${f(a * 57.3)})">${p(out, O, 'opacity=".22"')}${pts.map((q) => c(...q, 8, 'none', `stroke="${O}" stroke-width="3.5"`)).join('')}</g>`) + x(320, 398, err < 6 ? s.t('the cells meet', 'سلول‌ها روی هم افتادن') : s.t(`average miss: ${s.n(Math.round(err / 2))} µm`, `فاصله میانگین: ${s.n(Math.round(err / 2))} میکرون`), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.average = { name: ['A good average hiding one failure', 'میانگین خوبی که یه شکست رو پنهان می‌کنه'], draw(s) {
    const q = [.94, .91, .96, .93, .9, .95, .92, .12, .94, .93], t = seg(s.v, .1, .9), m = q.reduce((a, b) => a + b, 0) / 10; return q.map((z, i) => { const h = mix(m, z, t) * 270; return r(80 + i * 49, 330 - h, 41, h, t > .3 && z < .5 ? O : T, 4); }).join('') + l(66, 330 - m * 270, 580, 330 - m * 270, G, 4) + l(66, 330, 580, 330, M, 3) + x(320, 34, s.t(`average score ${s.n(m.toFixed(2))}`, `نمره میانگین ${s.n(m.toFixed(2))}`), 27, G, 'middle', 'font-weight="600"') + x(320, 388, t < .5 ? s.t('it looks fine', 'خوب به نظر می‌رسه') : s.t('one gene was completely wrong', 'یه ژن کاملا اشتباه بود'), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };

  /* ---------- Transport ---------- */
  const PLACES = [[28, 38.5, 'gold', 'طلا', G], [35.9, 34, 'cedar', 'سدر', T], [31.2, 29.8, 'ebony', 'آبنوس', S1], [32, 19.5, 'ivory', 'عاج', W], [60.6, 42, 'turquoise', 'فیروزه', T], [67, 39.6, 'lapis', 'لاجورد', B], [66.9, 35.6, 'gold', 'طلا', G], [71.5, 30, 'ivory', 'عاج', W]];
  F.charter = { name: ['Materials travelling to the palace at Susa', 'مصالحی که به کاخ شوش می‌رسن'], draw(s) {
    const X = (q) => 46 + (q - 26) * 11.6, Y = (q) => 340 - (q - 18) * 12.4, H = [X(48.2), Y(32.2)]; let out = p('M0 0H640V400H0Z', 'none'); PLACES.forEach(([a, b, en, fa, col], i) => { const u = [X(a), Y(b)], t = seg(s.v, i * .06, .5 + i * .07), mx = (u[0] + H[0]) / 2, my = (u[1] + H[1]) / 2 - 34, q = [(1 - t) ** 2 * u[0] + 2 * t * (1 - t) * mx + t * t * H[0], (1 - t) ** 2 * u[1] + 2 * t * (1 - t) * my + t * t * H[1]]; out += line(`M${f(u[0])} ${f(u[1])}Q${f(mx)} ${f(my)} ${H[0]} ${f(H[1])}`, col, 3, 'opacity=".45" stroke-dasharray="2 8"') + c(...u, 7, col) + (t < 1 ? c(...q, 13, col) : '') + x(u[0], u[1] + (b > 37 ? -18 : 32), s.t(en, fa), 23, W); });
    const n = seg(s.v, .3, 1), w = [26, 26, 26, 26].map((h, i) => r(H[0] - 40, H[1] + 16 - (i + 1) * 17, 80 - i * 6, 14, i / 4 < n ? S1 : P, 2)).join(''); return out + w + x(H[0], H[1] + 48, s.t('Susa', 'شوش'), 28, G, 'middle', 'font-weight="700"') + track(s.v); } };
  F.plan = { name: ['Two plans for the same delivery', 'دو نقشه برای یه حمل‌ونقل'], draw(s) {
    const A = [80, 196, 312], bad = [[0, 0, 3], [0, 4, 0], [3, 0, 0]], best = [[3, 0, 0], [0, 4, 0], [0, 0, 3]], t = s.v, km = [[2, 5, 9], [5, 2, 5], [9, 5, 2]]; let cost = 0, out = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const q = mix(bad[i][j], best[i][j], t); cost += q * km[i][j]; if (q > .03) out += line(`M118 ${A[i]}C290 ${A[i]} 350 ${A[j]} 522 ${A[j]}`, [T, G, O][i], q * 9, 'opacity=".75"'); } [3, 4, 3].forEach((n, i) => { out += c(92, A[i], 36, [T, G, O][i]) + x(92, A[i] + 10, s.n(n), 30, 'var(--on-color)', 'middle', 'font-weight="700"') + r(514, A[i] - 34, 68, 68, S2, 5) + x(548, A[i] + 10, s.n(n), 30, W, 'middle', 'font-weight="700"'); });
    return out + x(320, 398, s.t(`total distance ${s.n(Math.round(cost))}`, `مسافت کل ${s.n(Math.round(cost))}`), 29, W, 'middle', 'font-weight="600"') + track(s.v); } };
  const day = (() => { const g = rand(29); return { a: Array.from({ length: 12 }, () => [150 + bell(g) * 34, 190 + bell(g) * 44]), b: Array.from({ length: 12 }, (_, i) => [482 + bell(g) * 30, (i < 6 ? 96 : 284) + bell(g) * 24]) }; })();
  const sink = (C, eps, a, b, lam = 1) => { const lowest = C.map((z) => Math.min(...z)), K = C.map((z, i) => z.map((q) => Math.exp(-(q - lowest[i]) / eps))), u = a.map(() => 1), v = b.map(() => 1); for (let k = 0; k < (eps < .05 ? 1500 : 200); k++) { for (let i = 0; i < u.length; i++) { let t = 0; for (let j = 0; j < v.length; j++) t += K[i][j] * v[j]; u[i] = (a[i] / (t || 1e-300)) ** lam; } for (let j = 0; j < v.length; j++) { let t = 0; for (let i = 0; i < u.length; i++) t += K[i][j] * u[i]; v[j] = (b[j] / (t || 1e-300)) ** lam; } } return K.map((z, i) => z.map((q, j) => q * u[i] * v[j])); };
  const dayC = day.a.map((q) => day.b.map((z) => ((q[0] - z[0]) ** 2 + (q[1] - z[1]) ** 2) / 100000)); let sinkMemo = {};
  const daySink = (v) => { const k = Math.round(v * 40); return sinkMemo[k] ||= sink(dayC, .002 * 300 ** (k / 40), Array(12).fill(1 / 12), Array(12).fill(1 / 12)); };
  F.blur = { name: ['From one sure match to many possible ones', 'از یه جفت قطعی تا چند جفت ممکن'], draw(s) {
    const Q = daySink(s.v); let out = '', eff = 0; Q.forEach((z, i) => { let h = 0; z.forEach((q, j) => { const w = q * 12; if (w > 1e-9) h -= w * Math.log(w); if (w > .03) out += line(`M${day.a[i].map(f).join(' ')}L${day.b[j].map(f).join(' ')}`, G, 1 + w * 5, `opacity="${f(.12 + w * .8)}"`); }); eff += Math.exp(h) / 12; }); return out + day.a.map((q) => cell(...q, 14, T)).join('') + day.b.map((q) => cell(...q, 14, O)).join('') + x(150, 34, s.t('Monday', 'دوشنبه'), 25) + x(400, 34, s.t('Friday', 'جمعه'), 25) + x(320, 396, s.t(`about ${s.n(eff.toFixed(1))} likely matches each`, `هر سلول حدود ${s.n(eff.toFixed(1))} جفت محتمل`), 27, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.days = { name: ['Cells measured on two different days', 'سلول‌هایی که توی دو روز متفاوت اندازه‌گیری شدن'], draw(s) {
    const Q = daySink(.05), t = s.v; let out = day.a.map((q) => cell(...q, 14, T, .4)).join('') + day.b.map((q) => cell(...q, 14, O, .4)).join(''); Q.forEach((z, i) => { const j = z.indexOf(Math.max(...z)), u = day.a[i], v = day.b[j]; out += op(t, l(...u, ...v, G, 2)) + cell(mix(u[0], v[0], t), mix(u[1], v[1], t), 14, t < .5 ? T : O); }); return out + x(150, 34, s.t('Monday', 'دوشنبه'), 25) + x(400, 34, s.t('Friday', 'جمعه'), 25) + x(320, 396, t < .1 || t > .9 ? s.t('two photographs, different cells', 'دو عکس، سلول‌های متفاوت') : s.t('the road between them is a guess', 'راه بین اون‌ها حدسه'), 27, W, 'middle', 'font-weight="600"') + track(s.v); } };
  F.growth = { name: ['A group of cells that divides', 'گروهی از سلول‌ها که تقسیم می‌شن'], draw(s) {
    const grow = mix(1, 3, s.v), need = 3, one = 1, total = grow + one; const end = [.75, .25], start = [grow / total, one / total], wrong = Math.max(0, end[0] - start[0]), n = 6; let out = ''; const Y = [110, 270]; for (let i = 0; i < n; i++) { out += cell(80 + (i % 3) * 34, 92 + Math.floor(i / 3) * 36, 14, T) + cell(80 + (i % 3) * 34, 252 + Math.floor(i / 3) * 36, 14, O); } for (let i = 0; i < 18; i++) out += cell(474 + (i % 6) * 26, 74 + Math.floor(i / 6) * 36, 12, T); for (let i = 0; i < n; i++) out += cell(498 + (i % 3) * 34, 252 + Math.floor(i / 3) * 36, 14, O);
    out += line('M176 110H452', T, 10 + 14 * (start[0])) + line('M176 270H476', O, 10 + 14 * start[1]) + (wrong > .015 ? line('M176 262C300 250 330 130 452 124', 'var(--text)', wrong * 60, 'opacity=".75" stroke-dasharray="1 0"') : ''); return out + x(320, 356, s.t(`allowed growth: ${s.n(grow.toFixed(1))} times`, `رشد مجاز: ${s.n(grow.toFixed(1))} برابر`), 25, M) + x(320, 396, wrong > .015 ? s.t(`${s.n(Math.round(wrong * 100))}% must change type, falsely`, `${s.n(Math.round(wrong * 100))}٪ باید به‌اشتباه نوع عوض کنن`) : s.t('growth explains it all', 'رشد همه‌چیز رو توضیح می‌ده'), 27, W, 'middle', 'font-weight="600"') + track(s.v); } };

  /* ---------- AI and research ---------- */
  const signs = (() => { const g = rand(53), S = [...'𐎠𐎡𐎢𐎣𐎤𐎥𐎧𐎨𐎩𐎫𐎭𐎯𐎰𐎱𐎲𐎴𐎶𐎹𐎺𐎼𐎿𐏀𐏁𐏃']; return Array.from({ length: 24 }, (_, i) => { const q = .35 + .64 * g(); return { ch: S[i], q, ok: g() < q ** .7 }; }); })();
  const SOUND = ['a', 'i', 'u', 'ka', 'ku', 'ga', 'kha', 'cha', 'ja', 'ta', 'da', 'du', 'tha', 'pa', 'ba', 'na', 'ma', 'ya', 'va', 'ra', 'sa', 'za', 'sha', 'ha'];
  F.reader = { name: ['A machine reading signs with more or less certainty', 'ماشینی که نشونه‌ها رو با اطمینان کم یا زیاد می‌خونه'], draw(s) {
    const cut = mix(.35, .98, s.v), take = signs.filter((q) => q.q >= cut), bad = take.filter((q) => !q.ok).length; let out = p('M66 32Q320 8 574 32 604 190 574 336 320 360 66 336 36 190 66 32Z', CLAY); signs.forEach((q, i) => { const a = 118 + (i % 6) * 81, b = 88 + Math.floor(i / 6) * 74, on = q.q >= cut; if (on) out += r(a - 34, b - 40, 68, 60, q.ok ? 'var(--water)' : 'var(--mirza)', 9, 'opacity=".92"'); out += x(a, b - 6, q.ch, 34, on ? 'var(--on-color)' : '#4a2f18', 'middle', `class="old" opacity="${on ? 1 : .55}"`); if (on) out += x(a, b + 15, q.ok ? SOUND[i] : SOUND[(i + 7) % 24], 18, 'var(--on-color)', 'middle', 'font-weight="600" style="direction:ltr"'); });
    return out + x(320, 398, s.t(`${s.n(take.length)} read, ${s.n(bad)} wrong, ${s.n(24 - take.length)} left for a person`, `${s.n(take.length)} خونده، ${s.n(bad)} اشتباه، ${s.n(24 - take.length)} برای انسان`), 26, W, 'middle', 'font-weight="600"') + track(s.v); } };
  const pert = (() => { const g = rand(61); return { S: Array.from({ length: 60 }, () => bell(g)), P: Array.from({ length: 12 }, () => Array.from({ length: 60 }, () => bell(g))), N: Array.from({ length: 12 }, () => Array.from({ length: 60 }, () => bell(g))) }; })(), cor = (a, b) => { const n = a.length, ma = a.reduce((p, q) => p + q) / n, mb = b.reduce((p, q) => p + q) / n; let u = 0, v = 0, w = 0; a.forEach((q, i) => { u += (q - ma) * (b[i] - mb); v += (q - ma) ** 2; w += (b[i] - mb) ** 2; }); return u / Math.sqrt(v * w); };
  F.baseline = { name: ['A clever model beside a lazy guess', 'مدلی باهوش کنار یه حدس تنبل'], draw(s) {
    const w = mix(.15, 2.4, s.v), truth = pert.P.map((z) => z.map((q, i) => q * .8 + w * pert.S[i])), mean = pert.S.map((_, i) => truth.reduce((t, z) => t + z[i], 0) / 12), model = truth.map((z, k) => z.map((q, i) => q + pert.N[k][i] * .95)), A = truth.reduce((t, z, k) => t + cor(z, model[k]), 0) / 12, Bz = truth.reduce((t, z) => t + cor(z, mean), 0) / 12, bar = (y, q, col, tx) => x(70, y - 14, tx, 25, W, 'start', s.t('', 'direction="rtl" style="text-anchor:end"')) + r(70, y, 500, 42, P, 5) + r(70, y, 500 * clamp(q), 42, col, 5) + x(532, y + 30, s.n(q.toFixed(2)), 25, q > .9 ? 'var(--on-color)' : W, 'middle', 'font-weight="700" style="direction:ltr"');
    return bar(80, A, T, s.t('clever model', 'مدل باهوش')) + bar(200, Bz, O, s.t('always answers with the average', 'همیشه میانگین رو جواب می‌ده')) + x(320, 316, s.t('how much every experiment shares', 'همه آزمایش‌ها چقدر به هم شبیهن'), 24, M) + x(320, 372, Bz > .85 ? s.t('the lazy guess looks clever too', 'حدس تنبل هم باهوش به نظر می‌رسه') : s.t('the score can tell them apart', 'نمره می‌تونه جدایشون کنه'), 28, W, 'middle', 'font-weight="600"') + track(s.v); } };

  /* ---------- One object for each chapter. It stands on the line, once ---------- */
  const O_ = (vb, s) => `<svg viewBox="${vb}" aria-hidden="true">${s}</svg>`, word = '𐎧𐏁𐎠𐎹𐎰𐎡𐎹';
  const clayT = (a, b, z, marks) => at(a, b, p('M-58 0Q-70 -48 -56 -96 0 -108 56 -96 70 -48 58 0 0 8 -58 0Z', CLAY) + p('M56 -96Q70 -48 58 0L46 2Q58 -48 44 -98Z', CLAY2) + marks, `scale(${z})`), wedge = (a, b, k = 1) => p(`M${a} ${b}l${12 * k} -3 -${12 * k} -3z`, '#4a2f18') ;
  const rows4 = [-78, -58, -38, -18].map((y, i) => [-44, -24, -4, 16].map((q, j) => (i + j) % 3 === 2 ? wedge(q, y + 4) + wedge(q, y - 3) : wedge(q, y)).join('')).join('') + [-68, -48, -28].map((y) => l(-48, y, 40, y, CLAY2, 2)).join('');
  window.SYMBOLS = {
    script: O_('0 0 220 160', p('M20 160L28 18 198 10 204 160Z', S1) + p('M190 11L198 10 204 160H192Z', S3) + [54, 92, 130].map((y, i) => x(108, y, [word, '𐎺𐏀𐎼𐎣', word][i], 18, i === 1 ? '#2b261d' : '#17130a', 'middle', 'class="old"')).join('') + r(26, 108, 164, 32, 'none', 5, `stroke="${G}" stroke-width="4"`)),
    seal: O_('0 0 220 160', p('M4 146Q110 136 216 146V160H4Z', CLAY) + at(-34, 26, motif(40, 122, CLAY2)) + r(132, 26, 62, 126, S1, 12) + r(132, 26, 16, 126, S2, 8) + r(184, 26, 10, 126, S3, 5) + `<g transform="translate(126 8) scale(.62)">${cypress(28, 214, 96, 14, S3)}${ibex(48, 214, .8, S3)}</g>`),
    weight: O_('0 0 220 160', p('M42 160Q34 44 110 40T178 160Z', S1) + p('M136 44Q188 60 178 160H150Q168 76 136 44Z', S3) + p('M84 44Q110 24 136 44Q110 54 84 44Z', S2) + [96, 124].map((y, i) => x(102, y, ['𐎣𐎼𐏁𐎠', '𐎭𐎠𐎼'][i], 19, '#17130a', 'middle', 'class="old"')).join('')),
    bricks: O_('0 0 220 160', [0, 1, 2, 3].map((q) => [0, 1, 2, 3].map((k) => q === 0 && k > 1 ? '' : r(18 + k * 46 + (q === 0 && k === 1 ? 8 : 0), 160 - (4 - q) * 36, 44, 34, [B, S1, B, B][(q + k) % 4], 2, q === 0 && k === 1 ? 'transform="rotate(9 86 34)"' : '')).join('')).join('') + rosette(109, 107, 42, G) + c(109, 107, 9, W)),
    tablet: O_('0 0 220 160', clayT(110, 154, 1.38, rows4)),
    basin: O_('0 0 220 160', r(0, 124, 62, 36, S2) + r(158, 124, 62, 36, S2) + r(0, 118, 62, 9, T) + r(158, 118, 62, 9, T) + r(52, 92, 116, 68, S1, 3) + p('M66 104H154V150H66Z', D) + p('M66 112H154V150H66Z', T) + line('M78 122q8 -5 16 0t16 0M108 134q8 -5 16 0t16 0', W, 3) + cypress(28, 118, 100, 14, 'var(--tree-1)') + cypress(192, 118, 84, 13, 'var(--tree-1)')),
    road: O_('0 0 220 160', horse(108, 150, 1.62, W)),
    griffin: O_('120 60 400 290', p('M214 346V300Q206 262 224 236 250 210 306 214H404Q450 214 460 250 470 282 456 302L462 346H434L426 304Q410 290 392 292L300 290Q276 290 266 304L262 346H242L240 316 238 346H214Z', G) + line('M456 240Q506 230 500 184 496 158 510 152', G, 10) + p('M222 246Q212 196 236 164 250 142 280 140 306 142 312 166 314 188 298 206 290 224 296 240 262 262 222 246Z', W) + p('M240 156Q214 154 196 172 188 184 198 196 204 184 222 184Z', O) + c(256, 166, 5, D) + p('M282 142L296 112 304 148Z', W) + p('M306 224Q300 140 372 82 368 114 400 96 388 126 424 116 404 146 436 144 410 170 432 178 392 206 344 236Z', T)),
    relief: O_('128 64 240 284', persian(202, 1) + mede(300, 1) + line('M228 208Q242 240 252 240T278 206', S1, 14) + c(252, 240, 10, S2)),
    charter: O_('0 0 220 160', [[40, 142], [76, 142], [112, 142], [58, 111], [94, 111], [76, 80]].map(([a, b]) => c(a, b, 17, 'var(--tree-2)') + c(a, b, 11, CLAY) + c(a, b, 5, CLAY2)).join('') + p('M140 160L148 134H206L214 160Z', G) + p('M148 132L156 108H198L206 132Z', G, 'opacity=".85"') + p('M160 106L166 84 184 78 196 90 194 106Z', B)),
    reader: O_('0 0 220 160', p('M34 158Q22 108 40 62L92 50 108 66 142 48 178 66Q196 110 184 158Z', CLAY) + [84, 106, 128].map((y, i) => [58, 82, 106, 130].map((q, j) => wedge(q, y) + ((i + j) % 2 ? wedge(q, y + 8) : '')).join('')).join('') + r(76, 72, 48, 30, 'none', 4, `stroke="${T}" stroke-width="4"`) + r(100, 114, 48, 26, 'none', 4, `stroke="${O}" stroke-width="4"`) + p('M88 6h44l10 22H78Z', S1) + p('M80 30h60l24 26H56Z', G, 'opacity=".28"')),
  };
  window.SYMBOL_NOTES = { script: ['The word in the gold frame means king.', 'واژه داخل قاب طلایی یعنی شاه.'], weight: ['The signs say karsha, an old unit of weight.', 'روی سنگ نوشته کرشه، یه واحد وزن قدیمی.'] };
  window.MIRZA = '<svg viewBox="0 0 44 50" aria-hidden="true"><g class="body"><g class="legs" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" fill="none"><path d="M16.5 34V47.4"/><path d="M27.5 34V47.4"/></g><path d="M22 12V6" stroke="currentColor" stroke-width="2.2"/><circle cx="22" cy="4.4" r="3" fill="currentColor"/><rect x="7" y="11" width="30" height="26" rx="7" fill="var(--mirza)"/><rect x="11.5" y="14.5" width="21" height="10.5" rx="5.25" fill="#10171c"/><g fill="#f4efe6"><rect x="17.6" y="17.2" width="2.9" height="5.2" rx="1.45"/><rect x="25.5" y="17.2" width="2.9" height="5.2" rx="1.45"/></g><path d="M22 27.2C18.5 24.6 13.5 26.4 11 29.6 9 32.2 5.4 32.4 3 30.4 4.4 35.6 9.6 37.2 14 35.8 17.4 34.8 20.4 33 22 31 23.6 33 26.6 34.8 30 35.8 34.4 37.2 39.6 35.6 41 30.4 38.6 32.4 35 32.2 33 29.6 30.5 26.4 25.5 24.6 22 27.2Z" fill="#f4efe6" stroke="#10171c" stroke-width=".8"/></g></svg>';

  /* ---------- What to do about it ---------- */
  // Every figure here answers the reader: what the picture says now, and the next step.
  const A = (en, fa) => `<p lang="en">${en}</p><p lang="fa">${fa}</p>`, F_ = window.FIGURES;

  F_.groups.advice = (s) => { // two groups: is the gap real?
    const sd = mix(4, 84, s.v), cz = noise.map((a) => { const m = a.reduce((p, q) => p + q, 0) / 14; return a.map((q) => q - m); });
    const spread = Math.sqrt(cz.flat().reduce((a, q) => a + q * q, 0) / 26) * sd, z = 30 / (spread * Math.sqrt(2 / 14));
    const erf = (q) => { const t = 1 / (1 + .3275911 * q); return 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-q * q); };
    const hun = (1 - erf(z / Math.SQRT2)) * 100, low = hun < 5;
    return A(low
      ? `<b>Luck alone gives this gap about ${Math.round(hun) || 1} in 100.</b> You may report it, but write the number of donors beside it. If you ask the same question of many genes, read <a href="mathematics_fundamentals.html#many-tests">Ask 400 questions and luck answers some</a> first.`
      : `<b>With this much scatter the gap means little: luck gives it about ${Math.round(hun)} in 100.</b> More measurements of the same two people will not help. Add donors, and see <a href="spatial-python.html#cells-or-animals">More cells, or more animals?</a> for how many.`,
      low
      ? `<b>فقط شانس، این فاصله رو حدود ${s.n(Math.round(hun) || 1)} بار در ${s.n(100)} می‌سازه.</b> می‌تونی گزارشش کنی، ولی تعداد نمونه‌ها رو هم کنارش بنویس. اگه همین سوال رو از کلی ژن بپرسی، اول <a href="mathematics_fundamentals.html#many-tests">۴۰۰ سوال بپرس، شانس به چندتا جواب می‌ده</a> رو بخون.`
      : `<b>با این پراکندگی، فاصله هنوز چیزی رو ثابت نمی‌کنه: شانس حدود ${s.n(Math.round(hun))} بار در ${s.n(100)} همینو می‌ده.</b> اندازه‌گیری بیشتر از همین دو نفر کمکی نمی‌کنه؛ باید نمونه اضافه کنی. برای تعدادش <a href="spatial-python.html#cells-or-animals">سلول بیشتر، یا حیوون بیشتر؟</a> رو ببین.`);
  };

  F_.many.advice = (s) => { // many tests, false alarms
    const n = Math.round(mix(20, 400, s.v)), hits = luck.slice(0, n).filter((q) => q < .05).length;
    return A(`<b>${n} genes, nothing real in them, and ${hits} still look significant.</b> Before you believe a list, correct for the number of tests: control the false discovery rate, and say which method you used. Run it yourself from <a href="mathematics_fundamentals.html#code">The code of this lesson</a>.`,
      `<b>${s.n(n)} ژن، هیچ اثر واقعی، و باز ${s.n(hits)} تاشون معنادار به نظر می‌رسن.</b> قبل از باور کردن یه فهرست، برای تعداد آزمون تصحیح کن (نرخ کشف غلط) و بنویس از چه روشی استفاده کردی. خودت از <a href="mathematics_fundamentals.html#code">کد این درس</a> اجراش کن.`);
  };

  F_.pca.advice = (s) => { // the widest view
    const wide = s.v > .72;
    return A(wide
      ? `<b>This is close to the widest view: the first component.</b> Keep two or three of them, then give each one a name from the genes that make it. A picture you cannot name is not a result. The code is in <a href="mathematics_fundamentals.html#code">The code of this lesson</a>.`
      : `<b>From this side the cells look flatter than they are.</b> Turn until the cloud is widest; that view is what a PCA finds for you. Then name the first two components before you trust any group you see.`,
      wide
      ? `<b>این نزدیک پهن‌ترین نماست: همون مولفه اول.</b> دو سه تاشون رو نگه دار و بعد از روی ژن‌هایی که می‌سازنشون اسم‌گذاری کن. شکلی که نتونی اسمش رو بگی، نتیجه نیست. کدش توی <a href="mathematics_fundamentals.html#code">کد این درس</a> هست.`
      : `<b>از این زاویه سلول‌ها تخت‌تر از چیزی که هستن دیده می‌شن.</b> بچرخون تا ابر پهن‌ترین حالتش بشه؛ همون کاری که PCA برات می‌کنه. بعد دو مولفه اول رو اسم بذار، بعد به گروه‌هایی که می‌بینی اعتماد کن.`);
  };

  F_.halve.advice = (s) => { // binary search
    const steps = Math.round(s.v * 10), left = Math.max(1, Math.round(1024 / 2 ** steps));
    return A(`<b>${steps} question${steps === 1 ? '' : 's'}, ${left} name${left === 1 ? '' : 's'} left of 1,024.</b> Ten questions are enough here, and twenty for a million. If your own search feels slow, your list is probably not sorted: sort it once, then search it often. See <a href="terminal.html#find-lines">Find the lines that matter</a>.`,
      `<b>${s.n(steps)} سوال، ${s.n(left)} اسم از ${s.n(1024)} تا مونده.</b> اینجا ده سوال بسه و برای یه میلیون، بیست تا. اگه جستجوی خودت کند بود، احتمالا فهرستت مرتب نیست: یه بار مرتبش کن، بعد هزار بار بگرد. <a href="terminal.html#find-lines">خط‌های مهم رو پیدا کن</a> رو ببین.`);
  };

  F_.pileup.advice = (s) => { // how deep is deep enough
    const n = Math.max(1, Math.round(1 + s.v * 13)), ok = n >= 10;
    return A(ok
      ? `<b>${n} reads over the site.</b> Now a different letter in a few of them is hard to explain by a reading error. For a variant you will act on, ask for 20 to 30 reads, and look at the reads yourself before you believe the caller.`
      : `<b>Only ${n} read${n === 1 ? '' : 's'} over the site.</b> One wrong letter in a read looks exactly like a real variant here. Do not call anything yet: get more reads, or mark the site as unknown. <a href="omics-data.html#code">The code of this lesson</a> counts them for you.`,
      ok
      ? `<b>${s.n(n)} خوانش روی این نقطه.</b> حالا حرف متفاوت توی چندتاشون رو نمی‌شه راحت به خطای خوندن نسبت داد. برای واریانتی که قراره روش تصمیم بگیری، ۲۰ تا ۳۰ خوانش بخواه و خودت خوانش‌ها رو نگاه کن.`
      : `<b>فقط ${s.n(n)} خوانش روی این نقطه هست.</b> یه حرف اشتباه توی یه خوانش، دقیقا شبیه یه واریانت واقعی می‌شه. فعلا چیزی اعلام نکن: خوانش بیشتر بگیر یا این نقطه رو نامعلوم علامت بزن. <a href="omics-data.html#code">کد این درس</a> براشون می‌شمره.`);
  };

  F_.microbes.advice = () => A(
    `<b>Only the shares moved; the real amounts of the first three never changed.</b> So never say “this microbe went down” from shares alone. Add a known amount to every sample (a spike-in), or compare ratios between microbes. More in <a href="omics-data.html#metagenomics">One grew. Did the others shrink?</a>`,
    `<b>فقط سهم‌ها جابه‌جا شدن؛ مقدار واقعی سه تای اول اصلا عوض نشده.</b> پس هیچ‌وقت از روی سهم نگو «این میکروب کم شد». به هر نمونه یه مقدار معلوم اضافه کن (spike-in) یا نسبت میکروب‌ها رو با هم مقایسه کن. بیشترش توی <a href="omics-data.html#metagenomics">یکی زیاد شد. بقیه کم شدن؟</a>`);

  F_.workers.advice = (s) => { // how many cores to ask for
    const n = Math.max(1, Math.round(1 + s.v * 11)), hours = Math.ceil(24 / n) + 6;
    return A(`<b>${n} worker${n === 1 ? '' : 's'}: about ${hours} hours.</b> The six hours of start and join never go away, so past about eight workers you pay for cores that wait. Ask for the number where the line stops falling, and write it in your job file. See <a href="integrated-platforms.html#high-performance-computing-hpc">Do twelve workers finish twelve times faster?</a>.`,
      `<b>${s.n(n)} کارگر: حدود ${s.n(hours)} ساعت.</b> اون شش ساعت شروع و جمع‌کردن هیچ‌وقت نمی‌ره، پس بعد از حدود هشت کارگر داری برای هسته‌هایی پول می‌دی که منتظر می‌مونن. همون عددی رو بخواه که نمودار صاف می‌شه و توی فایل کارت بنویسش. <a href="integrated-platforms.html#high-performance-computing-hpc">دوازده کارگر دوازده برابر زودتر تموم می‌کنن؟</a> رو ببین.`);
  };

  F_.epidemic.advice = (s) => { // R0
    const R0 = mix(.7, 4, s.v), out = R0 < 1;
    return A(out
      ? `<b>Each person infects ${R0.toFixed(1)}, which is under one, so the outbreak dies out by itself.</b> That number, not the shape of the curve, is what a measure has to change. Try the same model with your own numbers in <a href="modeling-simulation.html#code">The code of this lesson</a>.`
      : `<b>Each person infects ${R0.toFixed(1)}.</b> Above one the curve always rises; cutting contacts moves the peak down and later, which is what hospitals need. Below one it stops on its own. Change the contacts in <a href="modeling-simulation.html#code">The code of this lesson</a> and watch the peak.`,
      out
      ? `<b>هر نفر ${s.n(R0.toFixed(1))} نفر رو مبتلا می‌کنه، یعنی زیر یک، پس همه‌گیری خودش می‌خوابه.</b> همین عدده که باید عوض بشه، نه شکل منحنی. با عددهای خودت توی <a href="modeling-simulation.html#code">کد این درس</a> امتحانش کن.`
      : `<b>هر نفر ${s.n(R0.toFixed(1))} نفر رو مبتلا می‌کنه.</b> بالای یک، منحنی همیشه بالا می‌ره؛ کم کردن تماس‌ها قله رو پایین‌تر و دیرتر می‌کنه، همون چیزی که بیمارستان لازم داره. زیر یک، خودش متوقف می‌شه. توی <a href="modeling-simulation.html#code">کد این درس</a> تماس‌ها رو عوض کن و قله رو ببین.`);
  };

  F_.overfit.advice = (s) => {
    const d = Math.max(1, Math.round(1 + s.v * 10)), hard = d > 4;
    return A(hard
      ? `<b>Degree ${d}: the error on the points it saw keeps falling, and the error on new points rises.</b> The model is learning the noise. Keep points the model never sees, choose the degree by that error, and report it. <a href="research-directions.html#the-lazy-guess">Compare it with a lazy guess</a> as well.`
      : `<b>Degree ${d}: both errors are still close.</b> This is the useful region. Always keep a set of points the model never sees, and pick the simplest shape that fits them, not the one that fits the picture best.`,
      hard
      ? `<b>درجه ${s.n(d)}: خطا روی نقطه‌های دیده‌شده پایین می‌ره و روی نقطه‌های تازه بالا.</b> مدل داره نویز رو حفظ می‌کنه. نقطه‌هایی رو کنار بذار که مدل هرگز نمی‌بینه، درجه رو با همون خطا انتخاب کن و گزارشش کن. <a href="research-directions.html#the-lazy-guess">با یه حدس تنبل مقایسه‌اش کن</a>.`
      : `<b>درجه ${s.n(d)}: هر دو خطا هنوز نزدیکن.</b> همین‌جا ناحیه مفیده. همیشه یه دسته نقطه نگه دار که مدل نمی‌بینتشون و ساده‌ترین شکلی رو انتخاب کن که به اون‌ها می‌خوره، نه شکلی که روی تصویر قشنگ‌تره.`);
  };

  F_.rare.advice = (s) => {
    const sick = Math.round(mix(5, 300, s.v ** 1.6)), tp = Math.round(sick * .9), fp = Math.round((1000 - sick) * .05), right = Math.round(tp / (tp + fp) * 100);
    return A(`<b>${sick} ill in 1,000, and a positive result is right ${right}% of the time.</b> The test did not change; only who you tested did. So screen a group that is already at risk, or confirm every positive with a second, different test, and give the patient this number, not the accuracy. More in <a href="specialized-topics.html#clinical-bioinformatics">Your test is positive. Are you ill?</a>.`,
      `<b>${s.n(sick)} بیمار در ${s.n(1000)} نفر، و جواب مثبت ${s.n(right)}٪ مواقع درسته.</b> خود آزمایش عوض نشده؛ فقط آدم‌هایی که ازشون آزمایش گرفتی فرق کردن. پس یا از گروهی آزمایش بگیر که از قبل در معرض خطره، یا هر مثبت رو با یه آزمایش دوم و متفاوت تایید کن؛ و به بیمار همین عدد رو بگو، نه دقت آزمایش. بیشترش توی <a href="specialized-topics.html#clinical-bioinformatics">جواب آزمایشت مثبته. بیماری؟</a>.`);
  };

  F_.radius.advice = (s) => {
    const R = Math.round(34 + s.v * 130), wide = s.v > .55;
    return A(wide
      ? `<b>A radius of ${R} picture points takes in most of the tissue, so almost every cell becomes everybody's neighbour.</b> Then “neighbour” says nothing. Choose the radius from the biology: how far does the signal you study reach? Write that number in your methods.`
      : `<b>A radius of ${R} picture points keeps the neighbours close.</b> This is the useful range, but the answer still moves with the number you pick, so try two or three radii and show that your result does not depend on one of them. <a href="spatial-python.html#code">The code of this lesson</a> does it for you.`,
      wide
      ? `<b>شعاع ${s.n(R)} نقطه تقریبا کل بافت رو می‌گیره، پس هر سلولی همسایه همه می‌شه.</b> اون‌وقت «همسایه» دیگه معنی نداره. شعاع رو از زیست‌شناسی بردار: سیگنالی که مطالعه می‌کنی تا کجا می‌رسه؟ همون عدد رو توی روش کارت بنویس.`
      : `<b>شعاع ${s.n(R)} نقطه، همسایه‌ها رو نزدیک نگه می‌داره.</b> همین محدوده مفیده، ولی جواب هنوز با عددی که انتخاب می‌کنی جابه‌جا می‌شه؛ پس دو سه تا شعاع رو امتحان کن و نشون بده نتیجه‌ات به یکیشون وابسته نیست. <a href="spatial-python.html#code">کد این درس</a> همین کار رو می‌کنه.`);
  };

  F_.spot.advice = (s) => A(
    `<b>One spot gives one answer for everything under it.</b> So a “cell type” from a spot is a mixture, not a cell. Either report mixtures, or take the mixture apart with single cells of the same tissue as a reference. See <a href="spatial-intro.html#resolution">How small is one measurement?</a>`,
    `<b>یه نقطه، برای هرچی زیرش هست یه جواب می‌ده.</b> پس «نوع سلول» از یه نقطه، یه مخلوطه نه یه سلول. یا مخلوط بودنش رو گزارش کن، یا با سلول‌های تکی همون بافت به‌عنوان مرجع، مخلوط رو باز کن. <a href="spatial-intro.html#resolution">هر اندازه‌گیری چقدر کوچیکه؟</a> رو ببین.`);

  F_.animals.advice = (s) => {
    const n = Math.round(10 ** (1 + 3 * s.v));
    return A(`<b>${n.toLocaleString('en')} cells from every mouse, and the bar for three mice stays wide.</b> Cells from one animal are not independent donors. If you compare animals, plan for more animals; a thousand more cells from the same three will not make the answer surer. <a href="mathematics_fundamentals.html#uncertainty">Weigh it again</a> says why.`,
      `<b>${s.n(n)} سلول از هر موش، و بازه سه موش هنوز پهنه.</b> سلول‌های یه حیوون، نمونه مستقل نیستن. اگه داری حیوون‌ها رو مقایسه می‌کنی، برای حیوون بیشتر برنامه بریز؛ هزار سلول بیشتر از همون سه تا، جواب رو مطمئن‌تر نمی‌کنه. <a href="mathematics_fundamentals.html#uncertainty">دوباره وزنش کن</a> می‌گه چرا.`);
  };

  F_.baseline.advice = (s) => {
    const w = mix(.15, 2.4, s.v), lazy = w > 1.1;
    return A(lazy
      ? `<b>Here the lazy guess scores almost as high as the model.</b> That is the sign that the experiments share so much that a mean answers them. Report the lazy guess beside your model, always, or the number means nothing.`
      : `<b>Here the model is clearly above the lazy guess.</b> That gap, not the model's own score, is the result. Keep the comparison in the paper, and say which data the model never saw.`,
      lazy
      ? `<b>اینجا حدس تنبل تقریبا هم‌پای مدل امتیاز می‌گیره.</b> یعنی آزمایش‌ها اون‌قدر به هم شبیهن که یه میانگین هم جوابشونه. همیشه حدس تنبل رو کنار مدلت گزارش کن، وگرنه عدد مدل معنی نداره.`
      : `<b>اینجا مدل به‌روشنی بالاتر از حدس تنبله.</b> همین فاصله نتیجه‌ست، نه امتیاز خود مدل. این مقایسه رو توی مقاله نگه دار و بگو مدل چه داده‌ای رو اصلا ندیده.`);
  };

})();
