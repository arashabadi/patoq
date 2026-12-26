// Checks the built book in a real browser: node _review/check-book.cjs [address]
//   Before:  quarto render, and have Playwright (npm install playwright). With no address it serves docs/ itself.
//            To use the Chrome you already have: CHANNEL=chrome node _review/check-book.cjs
//   Checks:  every page in both languages, on a desktop and on a phone. No script errors, nothing wider than the screen, no dead inner link,
//            the code on a page equals its file, one Mirza at a time, and the reading rule: plain scrolling reaches the end and never opens a question or a game.
const { chromium } = require('playwright'), fs = require('node:fs'), path = require('node:path');
const docs = path.join(__dirname, '..', 'docs'), pages = fs.readdirSync(docs).filter((f) => f.endsWith('.html')), faults = [];
// Serve docs/ here, unless an address is given. One less thing to set up before the check.
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.pdf': 'application/pdf', '.md': 'text/markdown', '.txt': 'text/plain' };
let server = null, base = process.argv[2] || process.env.BOOK_URL || '';
const serve = () => new Promise((done) => {
  server = require('node:http').createServer((req, res) => {
    const name = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html';
    const file = path.join(docs, name), inside = file.startsWith(docs + path.sep) || file === docs;
    if (!inside || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404).end('no'); return; }
    res.writeHead(200, { 'content-type': TYPE[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
  }).listen(0, '127.0.0.1', () => done(`http://127.0.0.1:${server.address().port}/`));
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function check(browser, lang, width, height) {
  const page = await browser.newPage({ viewport: { width, height } }), at = `${lang} ${width}`, ids = {}, links = []; let now = '';
  page.on('pageerror', (e) => faults.push(`${at} ${now}: ${e.message}`)); await page.addInitScript((l) => localStorage.setItem('patoq-lang', l), lang);
  for (now of pages) {
    await page.goto(base + now); await sleep(200); let y = -1;
    for (let i = 0; i < 200; i++) { const next = await page.evaluate((d) => { scrollBy(0, d); return scrollY; }, height * .9); await sleep(12); if (next === y) break; y = next; }
    await sleep(300); const q = await page.evaluate(() => ({ left: document.documentElement.scrollHeight - innerHeight - scrollY, wide: document.documentElement.scrollWidth - innerWidth, opened: document.querySelectorAll('.mz-say button, .hunt').length, mirzas: [...document.querySelectorAll('.mirza, .mz')].filter((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility({ opacityProperty: true }) && r.width > 8 && r.top < innerHeight && r.bottom > 0; }).length, ids: [...document.querySelectorAll('[id]')].map((e) => e.id), links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')) }));
    ids[now] = new Set(q.ids); links.push(...q.links.map((l) => [now, l])); if (q.left > 2) faults.push(`${at} ${now}: scrolling stopped before the end`); if (q.wide > 1) faults.push(`${at} ${now}: ${q.wide} px too wide`); if (q.opened) faults.push(`${at} ${now}: something opened without a click`); if (q.mirzas > 1) faults.push(`${at} ${now}: ${q.mirzas} Mirzas`);
  }
  for (const [from, link] of links) { if (/^(https?:|mailto:)/.test(link)) continue; const [to, id] = link.replace(/^\.\//, '').split('#'), file = to.split('?')[0] || from; if (!fs.existsSync(path.join(docs, decodeURI(file))) || id && ids[file] && !ids[file].has(decodeURIComponent(id))) faults.push(`${from}: dead link ${link}`); }
  await page.close();
}

// The code a reader copies must be the code of the file, letter by letter
function code() {
  const text = (t) => t.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trimEnd(), root = path.join(docs, '..');
  for (const f of pages) for (const [, name, body] of fs.readFileSync(path.join(docs, f), 'utf8').matchAll(/<strong>(lessons\/[^<]*)<\/strong>[\s\S]*?<pre[^>]*><code[^>]*>([\s\S]*?)<\/code>/g)) {
    const file = path.join(root, name), found = fs.existsSync(file) ? file : path.join(path.dirname(file), fs.readdirSync(path.dirname(file)).find((q) => q.endsWith('.Dockerfile')) || '');
    if (fs.readFileSync(file === found ? file : found, 'utf8').trimEnd() !== text(body)) faults.push(`${f}: the code differs from ${name}`);
  }
}

(async () => {
  code(); if (!base) base = await serve();
  const browser = await chromium.launch({ channel: process.env.CHANNEL }); await Promise.all([check(browser, 'fa', 1400, 860), check(browser, 'en', 390, 800)]); await browser.close(); server?.close();
  console.log(faults.length ? [...new Set(faults)].join('\n') : `${pages.length} pages, no faults`); process.exit(faults.length ? 1 : 0);
})();
