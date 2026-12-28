// Checks the built book in a real browser: node tools/check-pages.cjs [address]
//   Before:  tools/build.sh, and have Playwright (npm install playwright). With no address it serves docs/ itself.
//            To use the Chrome you already have: CHANNEL=chrome node tools/check-pages.cjs
//   Checks:  every page in both languages, on a desktop and on a phone. No script errors, nothing wider than the screen, no dead inner link,
//            the code on a page equals its file, one Mirza at the foot of the page, and the reading rule: plain scrolling reaches the end and never opens a question or a game.
const { chromium } = require('playwright'), fs = require('node:fs'), path = require('node:path');
const docs = path.join(__dirname, '..', '.build', 'docs'), pages = fs.readdirSync(path.join(docs, 'en')).filter((f) => f.endsWith('.html')), faults = [];
// Serve docs/ here, unless an address is given. One less thing to set up before the check.
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.pdf': 'application/pdf', '.md': 'text/markdown', '.txt': 'text/plain' };
let server = null, base = process.argv[2] || process.env.BOOK_URL || '';
const serve = () => new Promise((done) => {
  server = require('node:http').createServer((req, res) => {
    const name = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '').replace(/^$|\/$/, '$&index.html');
    const file = path.join(docs, name), inside = file.startsWith(docs + path.sep) || file === docs;
    if (!inside || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404).end('no'); return; }
    res.writeHead(200, { 'content-type': TYPE[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
  }).listen(0, '127.0.0.1', () => done(`http://127.0.0.1:${server.address().port}/`));
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function check(browser, lang, width, height) {
  const page = await browser.newPage({ viewport: { width, height } }), at = `${lang} ${width}`, ids = {}, links = []; let now = '';
  page.on('pageerror', (e) => faults.push(`${at} ${now}: ${e.message}`)); page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(base)) faults.push(`${at} ${now}: ${r.status()} ${r.url().slice(base.length)}`); });
  for (now of pages) {
    await page.goto(`${base}${lang}/${now}`); await sleep(200); let y = -1;
    for (let i = 0; i < 200; i++) { const next = await page.evaluate((d) => { scrollBy(0, d); return scrollY; }, height * .9); await sleep(12); if (next === y) break; y = next; }
    await sleep(300); const q = await page.evaluate(() => ({ left: document.documentElement.scrollHeight - innerHeight - scrollY, wide: document.documentElement.scrollWidth - innerWidth, opened: document.querySelectorAll('.mz-say button, .hunt').length, mirzas: [...document.querySelectorAll('.mirza, .mz')].filter((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility({ opacityProperty: true }) && r.width > 8 && r.top < innerHeight && r.bottom > 0; }).length, ids: [...document.querySelectorAll('[id]')].map((e) => e.id), links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')) }));
    ids[now] = new Set(q.ids); links.push(...q.links.map((l) => [now, l])); if (q.left > 2) faults.push(`${at} ${now}: scrolling stopped before the end`); if (q.wide > 1) faults.push(`${at} ${now}: ${q.wide} px too wide`); if (q.opened) faults.push(`${at} ${now}: something opened without a click`); if (q.mirzas > 1) faults.push(`${at} ${now}: ${q.mirzas} Mirzas`);
  }
  for (const [from, link] of links) { if (/^(https?:|mailto:)/.test(link)) continue; const [to, id] = link.replace(/^\.\//, '').split('#'), file = to.split('?')[0] || from; if (!fs.existsSync(path.join(docs, lang, decodeURI(file))) || id && ids[file] && !ids[file].has(decodeURIComponent(id))) faults.push(`${from}: dead link ${link}`); }
  await page.close();
}

// The address says the language: without one it opens in English, and the button changes the address and keeps the place
async function address(browser) {
  const page = await browser.newPage(), where = async (to) => { await page.goto(base + to); await page.waitForFunction(() => document.documentElement.lang && document.querySelector('.bk-head')); return page.evaluate(() => [location.pathname.split('/').slice(-2).join('/') + location.search + location.hash, document.documentElement.lang, document.documentElement.dir].join(' ')); }, want = (what, got, right) => { if (got !== right) faults.push(`address, ${what}: ${got}, not ${right}`); };
  want('nothing', await where(''), 'en/ en ltr'); want('a page', await where('terminal.html#find-lines'), 'en/terminal.html#find-lines en ltr'); want('an old link', await where('terminal.html?lang=fa#find-lines'), 'fa/terminal.html#find-lines fa rtl');
  await page.click('[data-language]'); want('the button', await page.evaluate(() => location.pathname.split('/').slice(-2).join('/') + location.hash + ' ' + document.documentElement.lang), 'en/terminal.html#find-lines en'); await page.click('[data-language]'); await page.reload(); want('the button and a new load', await page.evaluate(() => location.pathname.split('/').slice(-2).join('/') + ' ' + document.documentElement.lang), 'fa/terminal.html fa');
  for (const from of ['en', 'fa']) for (const file of ['index.html', 'terminal.html', 'learning-map.html']) { await where(`${from}/${file}`); await sleep(500); await page.click('[data-language]'); await sleep(200); want(`links of ${from}/${file} after the button`, await page.evaluate(() => [...document.links].filter((a) => a.origin === location.origin && /\/(en|fa)\//.test(a.pathname) && !a.pathname.includes(`/${document.documentElement.lang}/`)).length), 0); }
  // On a phone every page of the line at the top must be in its menu, and a click beside it closes it
  await page.setViewportSize({ width: 360, height: 740 }); await where('en/index.html'); await page.click('[data-menu]'); want('the phone menu', await page.evaluate(() => [...document.querySelectorAll('.bk-links a')].filter((a) => ![...document.querySelectorAll('.bk-menu a')].some((m) => m.href === a.href && m.checkVisibility())).length), 0); await page.mouse.click(180, 725); want('the phone menu after a click beside it', await page.isVisible('.bk-menu'), false);
  want('still nothing', await where(''), 'en/ en ltr'); await page.close();
}

// One Mirza, one place: whatever is pressed, his only bubble opens at the foot of the page, and only one line is lit
async function mirza(browser, width, height) {
  const page = await browser.newPage({ viewport: { width, height } }), at = `Mirza ${width}`, look = () => page.evaluate(() => { const all = [...document.querySelectorAll('.mz-say')], on = all.filter((e) => e.checkVisibility({ visibilityProperty: true })), r = on[0]?.getBoundingClientRect(); return { all: all.length, on: on.length, kind: on[0]?.dataset.kind, foot: r ? innerHeight - r.bottom : 0, top: r ? r.top : 0, him: document.querySelectorAll('.mz').length, lit: document.querySelectorAll('.lit').length }; });
  page.on('pageerror', (e) => faults.push(`${at}: ${e.message}`));
  const good = async (what, kind) => { await sleep(500); const q = await look(); if (q.all !== 1 || q.him !== 1 || q.on !== 1 || q.kind !== kind) faults.push(`${at}, ${what}: ${JSON.stringify(q)}`); if (q.foot < 0 || q.foot > 110 || q.top < 0) faults.push(`${at}, ${what}: his words are not at the foot of the page (${Math.round(q.foot)} px)`); if (q.lit > 3) faults.push(`${at}, ${what}: ${q.lit} lines are lit`); };
  for (const to of ['fa/python.html', 'en/python.html']) {
    await page.goto(base + to); await page.waitForSelector('.told .ln'); await page.evaluate(() => document.querySelector('.told').scrollIntoView({ block: 'start', behavior: 'instant' })); await sleep(300);
    await page.locator('.told .ln').first().click(); await good(`${to}, a line`, 'read'); await page.locator('.mz-say .step').nth(1).click(); await good(`${to}, the next line`, 'read');
    await page.locator('.mz-say .shut').click(); await sleep(300); if ((await look()).lit) faults.push(`${at}, ${to}: a line stays lit after ×`); await page.evaluate(() => { const b = document.querySelector('.mz-ask'); (b?.checkVisibility() ? b : document.querySelector('.mz')).click(); }); await good(`${to}, pressed`, 'card');
  }
  await page.close();
}

// The code a reader copies must be the code of the file, letter by letter
function code() {
  const text = (t) => t.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trimEnd(), book = path.join(__dirname, '..', 'book'); let n = 0;
  for (const part of fs.readdirSync(book)) if (/^\d/.test(part)) for (const lesson of fs.readdirSync(path.join(book, part))) {
    const from = path.join(book, part, lesson, 'code'), id = lesson.replace(/^\d+-/, ''); if (!fs.existsSync(from)) continue;
    const page = fs.readFileSync(path.join(docs, 'en', id + '.html'), 'utf8'), shown = [...page.slice(0, page.indexOf('code-pack')).matchAll(/<strong>([^<]*)<\/strong>[\s\S]*?<pre[^>]*><code[^>]*>([\s\S]*?)<\/code>/g)].map((m) => text(m[2]));
    for (const file of fs.readdirSync(from)) if (file !== 'order.txt') { n++; if (!shown.includes(fs.readFileSync(path.join(from, file), 'utf8').trimEnd())) faults.push(`${id}: the page does not show ${file} as it is`); }
  }
  return n;
}

(async () => {
  code(); if (!base) base = await serve();
  const browser = await chromium.launch({ channel: process.env.CHANNEL }); await Promise.all([check(browser, 'fa', 1400, 860), check(browser, 'en', 390, 800), address(browser), mirza(browser, 1400, 860), mirza(browser, 390, 800)]); await browser.close(); server?.close();
  console.log(faults.length ? [...new Set(faults)].join('\n') : `${pages.length} pages, no faults`); process.exit(faults.length ? 1 : 0);
})();
