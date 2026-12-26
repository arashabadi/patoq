// Checks the built book in a real browser: node _review/check-book.cjs [address]
//   Before:  quarto render, serve docs/ on a local address, and have Playwright (npm install playwright)
//            To use the Chrome you already have: CHANNEL=chrome node _review/check-book.cjs
//   Checks:  every page in both languages, on a desktop and on a phone. No script errors, nothing wider than the screen, no dead inner link,
//            one Mirza at a time, and the reading rule: plain scrolling reaches the end and never opens a question or a game.
const { chromium } = require('playwright'), fs = require('node:fs'), path = require('node:path');
const base = process.argv[2] || 'http://127.0.0.1:4873/', docs = path.join(__dirname, '..', 'docs'), pages = fs.readdirSync(docs).filter((f) => f.endsWith('.html')), faults = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function check(browser, lang, width, height) {
  const page = await browser.newPage({ viewport: { width, height } }), at = `${lang} ${width}`, ids = {}, links = []; let now = '';
  page.on('pageerror', (e) => faults.push(`${at} ${now}: ${e.message}`)); await page.addInitScript((l) => localStorage.setItem('patoq-language', l), lang);
  for (now of pages) {
    await page.goto(base + now); await sleep(200); let y = -1;
    for (let i = 0; i < 200; i++) { const next = await page.evaluate((d) => { scrollBy(0, d); return scrollY; }, height * .9); await sleep(12); if (next === y) break; y = next; }
    await sleep(300); const q = await page.evaluate(() => ({ left: document.documentElement.scrollHeight - innerHeight - scrollY, wide: document.documentElement.scrollWidth - innerWidth, opened: document.querySelectorAll('.mz-say button, .hunt').length, mirzas: [...document.querySelectorAll('.mirza, .mz')].filter((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility({ opacityProperty: true }) && r.width > 8 && r.top < innerHeight && r.bottom > 0; }).length, ids: [...document.querySelectorAll('[id]')].map((e) => e.id), links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')) }));
    ids[now] = new Set(q.ids); links.push(...q.links.map((l) => [now, l])); if (q.left > 2) faults.push(`${at} ${now}: scrolling stopped before the end`); if (q.wide > 1) faults.push(`${at} ${now}: ${q.wide} px too wide`); if (q.opened) faults.push(`${at} ${now}: something opened without a click`); if (q.mirzas > 1) faults.push(`${at} ${now}: ${q.mirzas} Mirzas`);
  }
  for (const [from, link] of links) { if (/^(https?:|mailto:)/.test(link)) continue; const [to, id] = link.replace(/^\.\//, '').split('#'), file = to.split('?')[0] || from; if (!fs.existsSync(path.join(docs, decodeURI(file))) || id && ids[file] && !ids[file].has(decodeURIComponent(id))) faults.push(`${from}: dead link ${link}`); }
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ channel: process.env.CHANNEL }); await Promise.all([check(browser, 'fa', 1400, 860), check(browser, 'en', 390, 800)]); await browser.close();
  console.log(faults.length ? [...new Set(faults)].join('\n') : `${pages.length} pages, no faults`); process.exit(faults.length ? 1 : 0);
})();
