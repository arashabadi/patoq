// Writes every lesson as Markdown and PDF, in English and in Persian, and the whole book in one file.
//
//   When:    Quarto runs this in .build after a full render (project.post-render in site/_quarto.yml). tools/build.sh does it all
//   Needs:   nothing but Quarto. Deno, Pandoc and Typst come with it.
//   Reads:   the .qmd files, the pictures in assets/*figures.js, the examples in assets/nf-labs.js and assets/shell-labs.js, the texts in content/*.json
//   Writes:  docs/knowledge/ (the public section catalog and manifest),
//            docs/assets/find-<en|fa>.js (what the search box reads: page, section, title, text),
//            docs/offline.json (every file of the living book with its fingerprint, for “Keep it on this device”) and docs/downloads/patoq-offline.zip (the same files, to carry away),
//            docs/en/*.html and docs/fa/*.html (the pages, one folder for each language; docs/*.html only lead to docs/en/),
//            docs/downloads/<page>-<en|fa>.md and .pdf, docs/downloads/patoq-<en|fa>.md and .pdf, docs/downloads/figures/*.svg, docs/llms.txt
//   Version: the one line "patoq-version" in assets/book-head.html
//
// How it works: Pandoc turns a page into a tree. keep() walks the tree once for each language: it throws the other language away,
// replaces an interactive scene with one still picture, and a workbench with its code. Pandoc then writes Markdown and Typst.
// @ts-nocheck
import { writeKnowledge } from './knowledge.ts';

const OUT = Deno.env.get('QUARTO_PROJECT_OUTPUT_DIR') || 'docs', DIR = OUT + '/downloads', SITE = 'https://arashabadi.github.io/patoq/';
if (Deno.env.get('QUARTO_PROJECT_OUTPUT_DIR') && !Deno.env.get('QUARTO_PROJECT_RENDER_ALL')) Deno.exit(0); // preview of one page: nothing to do

const read = (file) => Deno.readTextFileSync(file), LANGS = ['en', 'fa'], today = new Date().toISOString().slice(0, 10);
const VERSION = read('assets/book-head.html').match(/patoq-version" content="([^"]+)"/)[1];

/* ---------- The lessons' own scripts, run without a browser ---------- */
const window = { PRINTED: true, matchMedia: () => ({ matches: true }) }; // PRINTED: figures leave out the slider
const run = (file) => new Function('window', 'document', 'matchMedia', read(file))(window, { documentElement: { lang: 'en' }, querySelector: () => null, querySelectorAll: () => [] }, window.matchMedia);
for (const file of ['ltr', 'figures', 'tips', 'nf-figures', 'spatial-figures', 'code-figures', 'code-traces', 'box-figures', 'cell-figures', 'tissue-figures', 'machine-figures', 'nf-labs', 'shell-labs', 'brief', 'simple']) run(`assets/${file}.js`);
const catalog = JSON.parse(read('content/knowledge.json'));
const EXTRA_IDS = ['about', 'write-to-us', 'first-issue'];
const PAGES = catalog.filter((p) => p.id !== 'index' && !EXTRA_IDS.includes(p.id));

/* ---------- Pictures: the colours of the day theme, without CSS variables ---------- */
const COLORS = {}; for (const block of [...read('assets/book.css').matchAll(/(?::root|html\[data-theme='day'\])\s*\{([^}]*)\}/g)].sort((a, b) => a[0].startsWith('html') - b[0].startsWith('html'))) for (const [, name, value] of block[1].matchAll(/(--[\w-]+):\s*(#[0-9a-f]{3,8})/g)) COLORS[name] = value;
COLORS['--bg'] = '#ffffff'; COLORS['--panel'] = '#ffffff'; COLORS['--raise'] = '#e9e5dc'; COLORS['--soft'] = '#f3f0ea';
const rgb = (hex) => { const h = hex.replace('#', ''), w = h.length < 6 ? [...h].map((q) => q + q).join('') : h; return [0, 2, 4].map((i) => parseInt(w.slice(i, i + 2), 16)); };
const blend = (svg) => { // color-mix(in …, A p%, B), from the inside out
  const one = /color-mix\(in \w+, (#[0-9a-f]{3,6}) ([\d.]+)%, (#[0-9a-f]{3,6})\)/gi; while (one.test(svg)) svg = svg.replace(one, (_, a, p, b) => { const A = rgb(a), B = rgb(b); return '#' + A.map((q, i) => Math.round(q * p / 100 + B[i] * (1 - p / 100)).toString(16).padStart(2, '0')).join(''); }); return svg;
};
function picture(name, v, k, lang) {
  const fa = lang === 'fa', fig = window.FIGURES[name], digits = (n) => fa ? Number(n).toLocaleString('fa-IR', { useGrouping: false }) : String(n);
  let svg = fig.draw({ v, k, st: k, x: null, t: (en, f) => fa ? f : en, n: digits }).replace(/var\((--[\w-]+)\)/g, (_, n) => COLORS[n] || '#888888'); svg = blend(svg);
  // A browser starts Persian text from the right; a picture file does not, so its two ends change places
  if (fa) svg = svg.replace(/<text[^>]*>/g, (tag) => /direction:\s*ltr/.test(tag) ? tag : tag.replace(/(text-anchor[=:]"?)(start|end)/g, (_, a, b) => a + (b === 'start' ? 'end' : 'start')));
  svg = svg.replace(/class="old"/g, 'font-family="Noto Sans OldPersian, Noto Sans Old Persian"');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" width="640" height="480" font-family="${fa ? 'Vazirmatn, Source Sans 3' : 'Source Sans 3, Vazirmatn'}">${svg.replace(/ui-monospace[^;"']*/g, 'DejaVu Sans Mono')}</svg>`;
}

/* ---------- Pandoc and Typst ---------- */
async function tool(args) {
  const { success, stderr } = await new Deno.Command('quarto', { args, stdin: 'null', stdout: 'null', stderr: 'piped' }).output(); if (!success) throw new Error(`quarto ${args.slice(0, 4).join(' ')}\n${new TextDecoder().decode(stderr).slice(0, 1500)}`);
}
// Through files, not pipes: a long answer in a pipe sometimes arrived cut at 64 kB
async function pandoc(input, from, to) {
  const a = Deno.makeTempFileSync(), b = Deno.makeTempFileSync(); try { Deno.writeTextFileSync(a, input); await tool(['pandoc', a, '-f', from, '-t', to, '--wrap=none', '-o', b]); return read(b); } finally { Deno.removeSync(a); Deno.removeSync(b); }
}
const parse = async (text, from) => JSON.parse(await pandoc(text, from, 'json'));
const write = (blocks, to, api) => pandoc(JSON.stringify({ 'pandoc-api-version': api, meta: {}, blocks }), 'json', to);
const pool = async (jobs, size = 3) => { const queue = [...jobs]; await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await queue.shift()(); })); };

/* ---------- One language of one page ---------- */
const attr = (node) => node.t === 'Div' || node.t === 'Span' || node.t === 'CodeBlock' || node.t === 'Code' ? node.c[0] : node.t === 'Header' ? node.c[1] : node.t === 'Link' || node.t === 'Image' ? node.c[0] : null;
const value = (node, key) => attr(node)?.[2].find((q) => q[0] === key)?.[1], has = (node, name) => attr(node)?.[1].includes(name), text = (s) => ({ t: 'Str', c: s });
const code = (source) => { // «name:first|second» marks a word the reader can change; the first choice is the start
  const words = []; const plain = source.replace(/«(\w+):([^»]*)»/g, (_, name, all) => { const [first, ...rest] = all.split('|'); if (rest.length) words.push([first, rest]); return first; }); return { plain, words };
};
function lab(id, lang) {
  const q = window.NF_LABS?.[id]; if (!q) return []; const out = [];
  if (q.code) { const { plain, words } = code(q.code), lines = plain.split('\n').filter((s, i) => i || s.trim()).map((s) => s.replace(/^[ >]/, '')); out.push({ t: 'CodeBlock', c: [['', ['groovy'], []], lines.join('\n').trimEnd()] });
    if (words.length) out.push({ t: 'Para', c: [text(lang === 'fa' ? 'این‌ها رو هم امتحان کن: ' : 'Also try: '), ...words.flatMap(([a, rest], i) => [...(i ? [text('; ')] : []), { t: 'Code', c: [['', [], []], a] }, text(' → '), { t: 'Code', c: [['', [], []], rest.join(' | ')] }])] }); }
  if (q.cmd) out.push({ t: 'CodeBlock', c: [['', ['bash'], []], [q.cmd, ...(q.tries || []).map((z) => z[0])].flat().join('\n')] }); return out;
}
// A formula and its symbols, for a file that nobody can press: the formula, one breath, then a line for each symbol
const FORMULAS = {}; for (const p of PAGES) { try { const box = {}; new Function('window', read(`assets/formulas/${p.id}.js`))(box); FORMULAS[p.id] = box.FORMULAS; } catch { /* a lesson without formulas */ } }
const tex = (s, how) => ({ t: 'Math', c: [{ t: how }, s] });
function formula(d, lang) {
  const k = lang === 'fa' ? 1 : 0; return [{ t: 'Para', c: [{ t: 'Strong', c: [text(d.name[k])] }] }, { t: 'Para', c: [tex(d.tex, 'DisplayMath')] }, { t: 'Para', c: [text(d.words[0][k])] }, { t: 'BulletList', c: d.of.map((q, i) => [{ t: 'Plain', c: [tex(q, 'InlineMath'), text(': ' + d.words[i + 1][k])] }]) }];
}
async function page(p, lang) {
  const tree = p.tree, drawn = []; let open = false;
  const other = (n) => { const l = value(n, 'lang'); return l && l !== lang && attr(n)[0] !== 'living-book' && LANGS.includes(l); };
  const inline = (list) => { const out = []; let hidden = ''; for (const n of list) {
    if (n.t === 'RawInline') { const s = n.c[1], m = s.match(/<span[^>]*lang="(\w+)"/); if (m && m[1] !== lang) hidden = 'span'; else if (/<\/span>/.test(s)) hidden = ''; continue; } if (hidden || other(n)) continue;
    if (n.t === 'Span') { out.push(...inline(n.c[1])); continue; }
    if (n.t === 'Link') { let [url, title] = n.c[2]; url = url.replace(/^(\.\/)?([\w-]+)\.(?:qmd|html)/, `${SITE}${lang}/$2.html`).replace(/^#/, `${SITE}${lang}/${p.id}.html#`); out.push({ t: 'Link', c: [['', [], []], inline(n.c[1]), [url, title]] }); continue; }
    if (n.t === 'Image') { // a picture of ours travels with the file; one from another site becomes a link
      const alt = inline(n.c[1]), url = n.c[2][0].replace(/^\.\//, ''), name = url.split('/').pop(); if (/^https?:/.test(url) || !/\.(png|jpe?g|gif|svg)$/i.test(url)) { out.push({ t: 'Link', c: [['', [], []], alt.length ? alt : [text(url)], [url.startsWith('http') ? url : SITE + url, '']] }); continue; }
      Deno.copyFileSync(url, `${DIR}/figures/${name}`); out.push({ t: 'Image', c: [['', [], [['width', '62%']]], alt, [`figures/${name}`, '']] }); continue;
    }
    if (['Strong', 'Emph', 'Strikeout', 'Superscript', 'Subscript', 'Underline'].includes(n.t)) { out.push({ t: n.t, c: inline(n.c) }); continue; } if (n.t === 'Quoted') { out.push({ t: 'Quoted', c: [n.c[0], inline(n.c[1])] }); continue; } out.push(n);
  }
    const trim = (q) => q && ['Space', 'SoftBreak', 'LineBreak'].includes(q.t); while (trim(out[0])) out.shift(); while (trim(out.at(-1))) out.pop(); return out.filter((q, i) => !(trim(q) && trim(out[i - 1]))); };
  const still = (scene, step) => { const v = +(value(step, 'v') ?? .5), k = scene.steps.indexOf(step), name = value(scene.node, 'fig'), file = `${name}-${lang}.svg`; if (!window.FIGURES[name]) return []; Deno.writeTextFileSync(`${DIR}/figures/${file}`, picture(name, v, k, lang)); drawn.push(name);
    return [{ t: 'Para', c: [{ t: 'Image', c: [['', [], [['width', '62%']]], [text(window.FIGURES[name].name[lang === 'fa' ? 1 : 0])], [`figures/${file}`, '']] }] }]; };
  // What Mirza says under this step, as on the page: 'section' for its first step, 'section+1' for the next one
  const at = { id: '', n: 0 }, mirza = (step) => { const h = step.c[1].find((q) => q.t === 'Header' && q.c[0] === 2); if (h) { at.id = h.c[1][0]; at.n = 0; } else at.n++; const q = window.SIMPLE[p.id]?.[at.n ? `${at.id}+${at.n}` : at.id]?.[lang === 'fa' ? 1 : 0]; return q ? [{ t: 'BlockQuote', c: [{ t: 'Para', c: [{ t: 'Strong', c: [text(T(lang, 'Mirza: ', 'میرزا: ') + q[0])] }] }, { t: 'Para', c: [text(q[1])] }] }] : []; };
  const walk = async (list, scene) => { const out = []; for (const n of list) {
    if (other(n)) continue;
    if (n.t === 'Div') {
      if (has(n, 'formula-here')) { out.push(...formula(FORMULAS[p.id][value(n, 'formula')], lang)); continue; }
      if (has(n, 'scene')) { const s = { node: n, steps: n.c[1].filter((q) => has(q, 'step')) }; out.push(...await walk(n.c[1], s)); continue; }
      if (has(n, 'step')) { out.push(...await walk(n.c[1])); out.push(...mirza(n)); if (scene && n === scene.steps.at(-1)) out.push(...still(scene, n)); const id = value(n, 'do'); if (id) out.push(...lab(id, lang)); continue; } out.push(...await walk(n.c[1], scene)); continue;
    }
    if (n.t === 'RawBlock') { const s = n.c[1]; if (/<summary/.test(s)) open = true; if (/id="ot-course"/.test(s)) out.push(...await transport(lang)); else if (/<(p|article|h3|li|table)\b/.test(s)) out.push(...await walk((await parse(s.replace(/<script[\s\S]*?<\/script>/g, ''), 'html')).blocks)); continue; }
    if (n.t === 'Header') { const c = inline(n.c[2]); if (c.length) out.push({ t: 'Header', c: [n.c[0], [attr(n)[0], [], []], c] }); continue; }
    if (n.t === 'Para' || n.t === 'Plain') { const c = inline(n.c); if (!c.length) continue; out.push(open ? { t: 'Header', c: [3, ['', [], []], c] } : { t: n.t, c }); open = false; continue; }
    if (n.t === 'Figure') { out.push(...await walk(n.c[2])); continue; }
    if (n.t === 'BulletList') { const c = (await Promise.all(n.c.map((q) => walk(q)))).filter((q) => q.length); if (c.length) out.push({ t: n.t, c }); continue; }
    if (n.t === 'OrderedList') { out.push({ t: n.t, c: [n.c[0], (await Promise.all(n.c[1].map((q) => walk(q)))).filter((q) => q.length)] }); continue; }
    if (n.t === 'BlockQuote') { out.push({ t: n.t, c: await walk(n.c) }); continue; } if (n.t === 'CodeBlock') { out.push({ t: n.t, c: [['', attr(n)[1].slice(0, 1), []], n.c[1]] }); continue; }
    if (n.t === 'Table') { for (const part of [n.c[3][1], ...n.c[4].flatMap((b) => [b[2], b[3]]), n.c[5][1]]) for (const row of part) for (const cell of row[1]) cell[4] = await walk(cell[4]); out.push(n); continue; } out.push(n);
  } return out; };
  return walk(structuredClone(tree.blocks));
}
async function transport(lang) { // the deeper part of the transport lesson keeps its text in content/
  const parts = JSON.parse(read('content/hamid-ot-parts.json')), lessons = JSON.parse(read('content/ot-lessons.json')), html = [], ltr = lang === 'fa' ? window.keepLatin : String;
  for (const p of parts) { html.push(`<h3>${p[lang]}</h3>`); for (const t of p.topics) html.push(`<h4>${t[lang]}</h4><p>${ltr(t['body_' + lang])}</p>`); for (const id of p.lessons) { const q = lessons.find((z) => z.id === id)?.[lang]; if (q) html.push(`<h4>${q.title}</h4><p>${ltr(q.body)}</p>`, FORMULAS['optimal-transport'][id] ? `<div class="formula-here" data-formula="${id}"></div>` : ''); } }
  return (await parse(html.join('\n').replace(/&(?!\w+;)/g, '&amp;'), 'html')).blocks.flatMap((b) => b.t === 'Div' && has(b, 'formula-here') ? formula(FORMULAS['optimal-transport'][value(b, 'formula')], lang) : [b]);
}

/* ---------- The printed page ---------- */
const T = (lang, en, fa) => lang === 'fa' ? fa : en, quote = (s) => JSON.stringify(s);
// The day of the export. Typst leaves an empty box here, stamp() writes the date into it, and the browser changes the date on download
const DATE = '#link("patoq:date")[#box(width: 44pt, height: 7pt)]';
const style = (lang, title, whole) => `
#let horizontalrule = line(length: 100%, stroke: .5pt + luma(180))
#set document(title: ${quote(title)}, author: "PATOQ")
#set page(paper: "a4", margin: (x: 2.4cm, top: 2.4cm, bottom: 2.2cm), footer: context { set text(8.5pt, fill: luma(110)); grid(columns: (1fr, auto, 2.4em), ${quote(`PATOQ ${VERSION} · ${title}`)}, [${T(lang, 'Exported', 'تاریخ خروجی:')} ${DATE}], align(end, counter(page).display())) })
#set text(font: (${lang === 'fa' ? '"Vazirmatn", "Source Sans 3", "Noto Sans OldPersian"' : '"Source Sans 3", "Vazirmatn", "Noto Sans OldPersian"'}), size: ${lang === 'fa' ? 10.5 : 11}pt, lang: "${lang}", dir: ${lang === 'fa' ? 'rtl' : 'ltr'}, fill: rgb("#15171a"))
#set par(leading: ${lang === 'fa' ? '1em' : '.72em'}, spacing: 1.25em)
#show heading: set block(above: 1.7em, below: .9em, sticky: true)
#show heading.where(level: 1): set text(${lang === 'fa' ? 21 : 23}pt)
#show heading.where(level: 2): set text(15pt)
#show link: set text(fill: rgb("#7a5410"))
#show raw: set text(font: ("DejaVu Sans Mono", "Vazirmatn"), size: 8.6pt, dir: ltr, lang: "en")
#show raw.where(block: true): it => block(width: 100%, fill: rgb("#f3f0ea"), inset: 10pt, radius: 4pt, align(left, it))
#show image: it => align(center, it)
${whole ? '#show heading.where(level: 1): it => { pagebreak(weak: true); it }' : ''}
`;
const web = (p, lang) => `${SITE}${lang}/${p.id}.html`, head = (p, lang) => T(lang, `PATOQ, version ${VERSION}. The interactive page: ${web(p, lang)}`, `پاتوق، نسخه ${VERSION}. صفحه تعاملی: ${web(p, lang)}`);
const note = (lang, link) => T(lang, `> PATOQ, version ${VERSION}. Exported ${today}. The interactive page: <${link}>`, `> پاتوق، نسخه ${VERSION}. تاریخ خروجی: ${today}. صفحه تعاملی: <${link}>`);
const print = async (body, title, lang, file, whole = '') => { const source = `${DIR}/${file}.typ`; Deno.writeTextFileSync(source, style(lang, title, !!whole) + whole + body); await tool(['typst', 'compile', '--root', DIR, '--font-path', 'assets/fonts', source, `${DIR}/${file}.pdf`]); Deno.removeSync(source); stamp(`${DIR}/${file}.pdf`); };
// Adds the date to a finished PDF as plain bytes at its end (an incremental update), so that assets/book.js can replace the ten signs of the date
function stamp(file) {
  const bytes = Deno.readFileSync(file), old = new TextDecoder('latin1').decode(bytes), size = +old.match(/\/Size (\d+)/g).at(-1).slice(6), back = old.match(/startxref\s+(\d+)/g).at(-1).match(/\d+/)[0], root = old.match(/\/Root \d+ 0 R/g).at(-1), info = old.match(/\/Info \d+ 0 R/g)?.at(-1) || '';
  const draw = `BT /F 8.5 Tf 0.43 g 0 0.6 Td %PATOQ-DATE\n(${today}) Tj ET`, form = size, objects = [[form, `<< /Type /XObject /Subtype /Form /BBox [0 0 44 7] /Resources << /Font << /F << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Length ${draw.length} >>\nstream\n${draw}\nendstream`]];
  for (let at = old.indexOf('(patoq:date)'); at > 0; at = old.indexOf('(patoq:date)', at + 1)) { // the empty box is a link of its own: it becomes a small picture of the date
    const start = old.lastIndexOf(' 0 obj', at), id = +old.slice(start - 12, start).match(/\d+$/)[0], [x, y1, x2, y2] = old.slice(start, at).match(/\/Rect \[([^\]]+)\]/)[1].split(' ').map(Number);
    objects.push([id, `<< /Type /Annot /Subtype /Stamp /Rect [${x} ${Math.min(y1, y2)} ${x2} ${Math.max(y1, y2)}] /F 196 /Contents (Date) /AP << /N ${form} 0 R >> >>`]);
  }
  if (objects.length < 2) throw new Error(`no place for the date in ${file}`);
  let out = '\n', at = {}; for (const [id, body] of objects) { at[id] = bytes.length + out.length; out += `${id} 0 obj\n${body}\nendobj\n`; }
  const table = bytes.length + out.length; out += 'xref\n' + objects.map(([id]) => `${id} 1\n${String(at[id]).padStart(10, '0')} 00000 n \n`).join('') + `trailer\n<< /Size ${size + 1} ${root} ${info} /Prev ${back} >>\nstartxref\n${table}\n%%EOF\n`;
  const all = new Uint8Array(bytes.length + out.length); all.set(bytes); for (let i = 0; i < out.length; i++) all[bytes.length + i] = out.charCodeAt(i); Deno.writeFileSync(file, all);
}
const cover = (lang) => `#align(center + horizon)[#text(54pt, weight: 700)[${T(lang, 'PATOQ', 'پاتوق')}]\\ #v(.6em) #text(15pt)[${T(lang, 'Bioinformatics from zero', 'بیوانفورماتیک از صفر')}]\\ #v(2em) #text(10pt, fill: luma(110))[${T(lang, `Version ${VERSION}`, `نسخه ${VERSION}`)}\\ ${T(lang, 'Exported', 'تاریخ خروجی:')} ${DATE}\\ #link("${SITE}${lang}/")]]\n#pagebreak()\n#outline(depth: 1, title: ${quote(T(lang, 'Contents', 'فهرست'))})\n`;

/* ---------- The index for the search box: one entry for each section ---------- */
const plain = (n) => Array.isArray(n) ? n.map(plain).join('') : !n || typeof n !== 'object' ? '' : n.t === 'Str' ? n.c : ['Space', 'SoftBreak', 'LineBreak'].includes(n.t) ? ' ' : n.t === 'Code' || n.t === 'CodeBlock' || n.t === 'Math' ? n.c[1] : n.t === 'Link' || n.t === 'Span' ? plain(n.c[1]) : n.t === 'Image' || n.t === 'RawInline' || n.t === 'RawBlock' ? '' : n.t === 'Header' ? plain(n.c[2]) : n.t === 'Table' ? n.c[4].map((b) => b[3].map((r) => r[1].map((c) => plain(c[4])).join(' ')).join(' ')).join(' ') : plain(n.c) + (['Para', 'Plain'].includes(n.t) ? ' ' : '');
function sections(p, blocks) {
  const out = [{ p: p.id, id: '', t: '', x: '' }]; for (const b of blocks) if (b.t === 'Header' && b.c[0] <= 2) { const t = plain(b).trim(); if (b.c[0] === 1 && !out[0].t) out[0].t = t; else out.push({ p: p.id, id: b.c[1][0], t, x: '' }); } else out.at(-1).x += plain(b) + ' ';
  return out.map((q) => ({ ...q, x: q.x.replace(/[\u2066\u2069]/g, '').replace(/\s+/g, ' ').trim() })).filter((q) => q.t && q.id !== 'papers');
}

/* ---------- Do it ---------- */
try { Deno.removeSync(DIR, { recursive: true }); } catch { /* first time */ } Deno.mkdirSync(DIR + '/figures', { recursive: true });
await pool(PAGES.map((p) => async () => { p.tree = await parse(read(p.id + '.qmd'), 'markdown'); }));
const whole = { en: [], fa: [] }, find = { en: [], fa: [] }, EXTRA = EXTRA_IDS.map((id) => ({ id }));
await pool(EXTRA.map((p) => async () => { p.tree = await parse(read(p.id + '.qmd'), 'markdown'); }));
await pool(PAGES.flatMap((p, i) => LANGS.map((lang) => async () => {
  const blocks = await page(p, lang); find[lang][i] = sections(p, blocks); const api = p.tree['pandoc-api-version'], [md, typ] = await Promise.all([write(blocks, 'gfm', api), write(blocks, 'typst', api)]), first = md.match(/^# (.*)$/m)?.[1] || p[lang];
  Deno.writeTextFileSync(`${DIR}/${p.id}-${lang}.md`, `---\ntitle: ${quote(p[lang])}\nlang: ${lang}\nversion: ${VERSION}\nexported: ${today}\nsource: ${web(p, lang)}\n---\n\n${note(lang, web(p, lang))}\n\n${md}`); whole[lang][i] = { md, typ, p, first };
  await print(`#text(8.5pt, fill: luma(110))[${head(p, lang).replace(web(p, lang), `#link("${web(p, lang)}")`)}]\n\n${typ}`, p[lang], lang, `${p.id}-${lang}`);
})));
await pool(LANGS.map((lang) => async () => {
  Deno.writeTextFileSync(`${DIR}/patoq-${lang}.md`, `---\ntitle: ${T(lang, 'PATOQ', 'پاتوق')}\nlang: ${lang}\nversion: ${VERSION}\nexported: ${today}\nsource: ${SITE}${lang}/\n---\n\n${note(lang, `${SITE}${lang}/`)}\n\n${whole[lang].map((q) => q.md).join('\n\n')}`);
  // two pages may use the same name for a part, so each page gets its own prefix
  await print(whole[lang].map((q) => q.typ.replace(/^<([\w-]+)>$/gm, `<${q.p.id}-$1>`)).join('\n\n'), T(lang, 'PATOQ', 'پاتوق'), lang, `patoq-${lang}`, cover(lang));
}));
for (const lang of LANGS) {
  const more = await Promise.all(EXTRA.map(async (p) => sections(p, await page(p, lang))));
  find[lang] = [...find[lang], ...more].flat();
}
const search = await writeKnowledge(OUT, SITE, VERSION, catalog, find);
for (const lang of LANGS) {
  Deno.writeTextFileSync(`${OUT}/assets/find-${lang}.js`, `(window.FIND ||= {}).${lang} = ${JSON.stringify(search[lang])};\n`);
}
const list = (lang) => whole[lang].map(({ p, first }) => `- [${p[lang]}](${SITE}downloads/${p.id}-${lang}.md): ${first.replace(/[\[\]]/g, '')}`).join('\n');
// The language is in the address: /en/terminal.html and /fa/terminal.html are the pages. An address without a language opens the English one
// Quarto brings a search, a menu, tooltips, an icon font and a second theme. The book has its own of all this and hides theirs, so a page does not load them
const slim = (html) => html
  .replace(/<script src="site_libs\/[^"]*"[^>]*><\/script>\s*/g, '').replace(/<link href="site_libs\/[^"]*(?:tippy|bootstrap-icons)\.css"[^>]*>\s*/g, '')
  .replace(/<link href="site_libs\/[^"]*"[^>]*data-mode="light"[^>]*>\s*/g, '').replace(/<script id="quarto-search-options"[\s\S]*?<\/script>\s*/, '').replace(/<script id\s?=\s?"quarto-html-after-body"[\s\S]*?<\/script>\s*/, '');
// The row above a lesson (book.js, `around`) stands in the page from the beginning. When a script brought it, the whole text jumped down
const BOOKJS = read('assets/book.js'), GROUPS: Record<string, string[]> = new Function(`return {${BOOKJS.match(/const GROUPS = \{([^]*?)\}, GITHUB/)![1]}}`)(), ALL: string[][] = new Function(`return [${BOOKJS.match(/PAGES = \[([^]*?)\n\s*\]/)![1]}]`)();
const path = (name: string, lang: string) => { const g = ALL.find((p) => p[0] === name)?.[3] || ''; if (!GROUPS[g]) return ''; const n = Object.keys(GROUPS).indexOf(g) + 1, fa = lang === 'fa' ? 1 : 0; return `<nav class="bk-path" lang="${lang}" dir="${fa ? 'rtl' : 'ltr'}"><b>${fa ? `بخش ${n.toLocaleString('fa-IR')}: ` : `Part ${n}. `}${GROUPS[g][fa]}</b>${ALL.filter((p) => p[3] === g).map((p) => `<a href="${p[0]}"${p[0] === name ? ' aria-current="page"' : ''}>${p[1 + fa]}</a>`).join('')}</nav>`; };
const HERE = '<!-- opens in a language -->', pages = [...Deno.readDirSync(OUT)].map((f) => f.name).filter((n) => n.endsWith('.html')), beside = [...Deno.readDirSync(OUT)].map((f) => f.name).filter((n) => !n.endsWith('.html') && !LANGS.includes(n)).map((n) => n.replace(/\./g, '\\.')).join('|');
if (!read(`${OUT}/index.html`).includes(HERE)) { // after a run by hand the pages are in place already
  for (const lang of LANGS) { try { Deno.removeSync(`${OUT}/${lang}`, { recursive: true }); } catch { /* first time */ } Deno.mkdirSync(`${OUT}/${lang}`); }
  for (const name of pages) {
    const html = slim(read(`${OUT}/${name}`)), file = name === 'index.html' ? '' : name;
    for (const lang of LANGS) Deno.writeTextFileSync(`${OUT}/${lang}/${name}`, html
      .replace(/<html([^>]*?) lang="en" xml:lang="en"/, `<html$1 lang="${lang}" xml:lang="${lang}" dir="${T(lang, 'ltr', 'rtl')}"`)
      .replace(/(<div id="living-book"[^>]*) lang="en" dir="ltr"/, `$1 lang="${lang}" dir="${T(lang, 'ltr', 'rtl')}"`) // a Persian page is Persian from its first moment, not only when the scripts have come
      .replace('<div id="home" lang="en" dir="ltr">', `<div id="home" lang="${lang}" dir="${T(lang, 'ltr', 'rtl')}">`)
      .replace(/<section [^>]*class="[^"]*\b(?:opener|plain)\b[^"]*"[^>]*>/, (at) => at + path(name, lang))
      .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<script>window.PATOQ_ROOT = '../'</script>\n<link rel="canonical" href="${SITE}${lang}/${file}">\n${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${l}/${file}">`).join('\n')}\n<link rel="alternate" hreflang="x-default" href="${SITE}en/${file}">`)
      .replace('name="quarto:offset" content="./"', 'name="quarto:offset" content="../"')
      .replace(new RegExp(`\\b(src|srcset|href|poster)="(?:\\./)?((?:${beside})(?=["/?#]))`, 'g'), '$1="../$2'));
    Deno.writeTextFileSync(`${OUT}/${name}`, `<!DOCTYPE html><html lang="en"><meta charset="utf-8">${HERE}<title>PATOQ</title><link rel="canonical" href="${SITE}en/${file}"><meta http-equiv="refresh" content="1; url=en/${file}"><script>{ const q = new URLSearchParams(location.search), l = q.get('lang') === 'fa' ? 'fa' : 'en'; q.delete('lang'); location.replace(l + '/${file}' + (q.size ? '?' + q : '') + location.hash); }</script><a href="en/${file}">English</a> <a href="fa/${file}" lang="fa">فارسی</a></html>`);
  }
}
Deno.writeTextFileSync(`${OUT}/.nojekyll`, ''); // or GitHub Pages turns the .md files into web pages and their addresses break
const pagePaths = [...new Set(['index', ...catalog.map((page) => page.id)])];
const localized = (id, lang) => SITE + lang + '/' + (id === 'index' ? '' : id + '.html');
const sitemap = pagePaths.flatMap((id) => LANGS.map((lang) => {
  const alternatives = LANGS.map((other) => '<xhtml:link rel="alternate" hreflang="' + other
    + '" href="' + localized(id, other) + '"/>').join('');
  return '<url><loc>' + localized(id, lang) + '</loc>' + alternatives + '</url>';
})).join('\n');
Deno.writeTextFileSync(OUT + '/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
  + sitemap + '\n</urlset>\n');
Deno.writeTextFileSync(`${OUT}/llms.txt`, `# PATOQ\n\n> A free, bilingual (English and Persian) and interactive book that teaches bioinformatics from zero. Version ${VERSION}, ${today}.\n\nEvery lesson is also plain Markdown and PDF. For the PDF, change .md to .pdf. The whole book: ${SITE}downloads/patoq-en.md and ${SITE}downloads/patoq-fa.md\n[Section catalog and file checksums](${SITE}knowledge/manifest.json).\nThe four Nextflow lessons are CC BY-NC-SA 4.0. The rest of the book is under the MIT License. Source: https://github.com/arashabadi/patoq\n\n## English\n\n${list('en')}\n\n## فارسی\n\n${list('fa')}\n`);

// An address that is not there: say so kindly, and lead the few that moved to their new place
const MOVED = { contributors: 'about', suggest: 'first-issue' };
Deno.writeTextFileSync(`${OUT}/404.html`, `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>PATOQ · پاتوق</title><script>{ const m = location.pathname.match(/^(.*?\\/)(?:(en|fa)\\/)?([\\w-]+)(?:\\.html)?$/), to = ${JSON.stringify(MOVED)}[m?.[3]]; if (to) location.replace(m[1] + (m[2] || 'en') + '/' + to + '.html' + location.hash); }</script><style>body{background:#0b0b0c;color:#f6f2ea;display:grid;font:1.2rem/1.8 system-ui,sans-serif;margin:0;min-height:100vh;place-content:center;padding:2rem;text-align:center}svg{color:#f6f2ea;height:7rem;margin:auto;--mirza:#ff5a1f}.vr{display:none}a{border:2px solid #dfb25c;border-radius:.8rem;color:#dfb25c;display:inline-block;margin:.4rem;padding:.6rem 1.5rem;text-decoration:none}p{margin:.3rem}</style>${window.MIRZA_STANDING}<p>I looked under the carpet too. This page is not here.</p><p lang="fa" dir="rtl">زیر فرش رو هم گشتم. این صفحه اینجا نیست!</p><p><a href="/patoq/en/">PATOQ</a><a href="/patoq/fa/" lang="fa">پاتوق</a></p></html>`);

/* ---------- The living book without the internet ---------- */
// The same files twice: a list with fingerprints, so that a browser can keep them (assets/offline.js, sw.js), and one ZIP file for a memory stick.
// Only what a page really uses. The ready PDF and Markdown files stay on the web.
try { Deno.removeSync(`${OUT}/search.json`); } catch { /* Quarto's own search list. The book has another one */ }
const under = (dir) => [...Deno.readDirSync(`${OUT}/${dir}`)].flatMap((f) => f.isDirectory ? under(`${dir}/${f.name}`) : [`${dir}/${f.name}`]), book_ = [...under('en'), ...under('fa')], scripts = under('assets').filter((f) => !/\.(ttf|scss|html|ts)$/.test(f));
const used = [...book_.filter((f) => f.startsWith('en/')), ...scripts.filter((f) => /\.(js|css)$/.test(f)), 'styles.css'].map((f) => read(`${OUT}/${f}`)).join('\n'), needed = (f) => used.includes(f.split('/').pop());
const living = [...book_, ...scripts, 'styles.css', ...under('images').filter(needed), ...under('site_libs').filter(needed)].sort(), bytes = (f) => Deno.readFileSync(`${OUT}/${f}`);
const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; }), crc = (d) => { let c = 0xffffffff; for (const b of d) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const pack = async (d) => new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
async function zip(entries) { // [name, bytes]: the plain old format, which every computer opens by itself
  const parts = [], index = []; let at = 0; const le = (list) => { const b = new Uint8Array(list.reduce((n, [, s]) => n + s, 0)), v = new DataView(b.buffer); let i = 0; for (const [x, s] of list) { s === 2 ? v.setUint16(i, x, true) : v.setUint32(i, x, true); i += s; } return b; };
  const day = new Date(), date = ((day.getFullYear() - 1980) << 9) | ((day.getMonth() + 1) << 5) | day.getDate();
  for (const [name, data] of entries) { const small = await pack(data), z = small.length < data.length, body = z ? small : data, n = new TextEncoder().encode(name), same = [[20, 2], [0x800, 2], [z ? 8 : 0, 2], [0, 2], [date, 2], [crc(data), 4], [body.length, 4], [data.length, 4], [n.length, 2], [0, 2]]; parts.push(le([[0x04034b50, 4], ...same]), n, body); index.push(le([[0x02014b50, 4], [20, 2], ...same, [0, 2], [0, 2], [0, 2], [0, 4], [at, 4]]), n); at += 30 + n.length + body.length; }
  const size = index.reduce((n, b) => n + b.length, 0); return new Blob([...parts, ...index, le([[0x06054b50, 4], [0, 2], [0, 2], [entries.length, 2], [entries.length, 2], [size, 4], [at, 4], [0, 2]])]);
}
const START = `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PATOQ · پاتوق</title><link rel="icon" href="images/icon.svg"><style>body{background:#0b0b0c;color:#f6f2ea;display:grid;font:1.2rem/1.8 system-ui,sans-serif;gap:2rem;margin:0;min-height:100vh;place-content:center;padding:2rem;text-align:center}a{border:2px solid #dfb25c;border-radius:.8rem;color:#dfb25c;display:inline-block;margin:.4rem;padding:.7rem 1.6rem;text-decoration:none}p{color:#b3aea4;margin:0 auto;max-width:34rem}</style><main><h1>PATOQ · پاتوق</h1><div><a href="en/index.html">English</a><a href="fa/index.html" lang="fa">فارسی</a></div></main><p>Version ${VERSION}, ${today}. Everything in this folder works without the internet. Keep the folder together. Links to papers, films and Colab need a connection.</p><p lang="fa" dir="rtl">نسخه ${VERSION}. هر چی توی این پوشه‌ست بدون اینترنت کار می‌کنه. پوشه رو کامل نگه دار. لینک مقاله‌ها، فیلم‌ها و کولب اینترنت می‌خوان.</p></html>`;
const box = await zip([['START-HERE.html', new TextEncoder().encode(START)], ...living.map((f) => [f, bytes(f)])].map(([n, d]) => [`patoq/${n}`, d])); Deno.writeFileSync(`${DIR}/patoq-offline.zip`, new Uint8Array(await box.arrayBuffer()));
const mark = async (d) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', d))].slice(0, 6).map((b) => b.toString(16).padStart(2, '0')).join(''), files = {}; for (const f of [...living, 'index.html', 'site.webmanifest']) { const d = bytes(f); files[f] = [await mark(d), d.length]; }
Deno.writeTextFileSync(`${OUT}/offline.json`, JSON.stringify({ version: VERSION, mb: Math.round(box.size / 1e5) / 10, files }));
console.log(`Offline: ${living.length} files, ${(box.size / 1e6).toFixed(1)} MB`);
console.log(`Downloads: ${PAGES.length} pages, 2 languages, version ${VERSION}`);
