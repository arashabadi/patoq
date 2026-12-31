// Checks the built book in a real browser: node tools/check-pages.cjs [address]
//   Before:  tools/build.sh, and have Playwright (npm install playwright). With no address it serves docs/ itself.
//            To use the Chrome you already have: CHANNEL=chrome node tools/check-pages.cjs
//   Checks:  every page in both languages, on a desktop and on a phone. No script errors, nothing wider than the screen, no dead inner link,
//            the code on a page equals its file, one Mirza at the foot of the page, silent and asleep when the reader wants it, every formula, and the reading rule: plain scrolling reaches the end and never opens a question or a game.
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
    ids[now] = new Set(q.ids); links.push(...q.links.map((l) => [now, l])); if (q.left > 2) faults.push(`${at} ${now}: scrolling stopped before the end`); if (q.wide > 1) faults.push(`${at} ${now}: ${q.wide} px too wide`); if (q.opened) faults.push(`${at} ${now}: something opened without a click`); if (q.mirzas > 1) faults.push(`${at} ${now}: ${q.mirzas} Mirzas`); if (now !== 'index.html' && await page.evaluate(() => document.querySelectorAll('.mz .arm').length) !== 2) faults.push(`${at} ${now}: Mirza has not two arms`);
  }
  for (let [from, link] of links) { link = link.replace(base + lang + '/', ''); if (/^(https?:|mailto:)/.test(link)) continue; const [to, id] = link.replace(/^\.\//, '').split('#'), file = to.split('?')[0] || from; if (!fs.existsSync(path.join(docs, lang, decodeURI(file))) || id && ids[file] && !ids[file].has(decodeURIComponent(id))) faults.push(`${from}: dead link ${link}`); }
  await page.close();
}

// The address says the language: without one it opens in English, and the button changes the address and keeps the place
async function address(browser) {
  const page = await browser.newPage(), where = async (to) => { await page.goto(base + to); await page.waitForFunction(() => document.documentElement.lang && document.querySelector('.bk-head')); return page.evaluate(() => [location.pathname.split('/').slice(-2).join('/') + location.search + location.hash, document.documentElement.lang, document.documentElement.dir].join(' ')); }, want = (what, got, right) => { if (got !== right) faults.push(`address, ${what}: ${got}, not ${right}`); };
  want('nothing', await where(''), 'en/ en ltr'); want('a page', await where('terminal.html#find-lines'), 'en/terminal.html#find-lines en ltr'); want('an old link', await where('terminal.html?lang=fa#find-lines'), 'fa/terminal.html#find-lines fa rtl');
  await page.click('[data-language]'); want('the button', await page.evaluate(() => location.pathname.split('/').slice(-2).join('/') + location.hash + ' ' + document.documentElement.lang), 'en/terminal.html#find-lines en'); await page.click('[data-language]'); await page.reload(); want('the button and a new load', await page.evaluate(() => location.pathname.split('/').slice(-2).join('/') + ' ' + document.documentElement.lang), 'fa/terminal.html fa');
  for (const from of ['en', 'fa']) for (const file of ['index.html', 'terminal.html', 'learning-map.html']) { await where(`${from}/${file}`); await sleep(500); await page.click('[data-language]'); await sleep(200); want(`links of ${from}/${file} after the button`, await page.evaluate(() => [...document.links].filter((a) => a.origin === location.origin && /\/(en|fa)\//.test(a.pathname) && !a.pathname.includes(`/${document.documentElement.lang}/`)).length), 0); }
  // On a phone every page of the line at the top must be in its menu, and a click beside it closes it
  await page.setViewportSize({ width: 360, height: 740 }); await where('en/index.html'); await page.click('[data-contents]'); await page.waitForSelector('#bk-contents[open]'); want('the window with everything', await page.evaluate(() => { const box = document.querySelector('#bk-contents'), shown = (q) => { const e = box.querySelector(q), z = e?.getBoundingClientRect(); return z && z.height > 30 && z.bottom <= innerHeight; }; return ['a[href="index.html#road"]', 'a[href="learning-map.html"]', 'a[href="additional-resources.html"]', '[data-download]', 'a[href="write-to-us.html"]', 'a[href="about.html"]', '[data-theme-switch]', '[data-sound]', '[data-settings]'].filter((q) => !shown(q)).join(' '); }), ''); await page.click('#bk-contents .bk-close');
  for (const width of [360, 390, 900, 1440]) { await page.setViewportSize({ width, height: 800 }); await where('fa/terminal.html'); want(`GitHub at the top at ${width}`, await page.evaluate(() => { const g = document.querySelector('.bk-head [data-github]'), r = g?.getBoundingClientRect(), n = document.querySelector('.bk-brand').getBoundingClientRect(), t = document.querySelector('.bk-tools').getBoundingClientRect(); return !r?.width ? 'missing' : r.left < 0 || r.right > innerWidth ? 'outside' : t.right > n.left && t.left < n.right ? 'the buttons lie on the name' : g.href; }), 'https://github.com/arashabadi/patoq'); }
  for (const [width, height] of [[390, 844], [1280, 720], [1440, 900]]) { await page.setViewportSize({ width, height }); await page.click('[data-contents]'); want(`the window has to be scrolled at ${width}`, await page.evaluate(() => { const b = document.querySelector('#bk-contents'); return b.scrollHeight <= b.clientHeight + 1; }), true); await page.click('#bk-contents .bk-close'); }
  await where('en/terminal.html'); want('a sign at the top without words of Mirza', await page.evaluate(() => [...document.querySelectorAll('.bk-head [data-tip]')].map((e) => e.dataset.tip).filter((n) => !window.MOMENTS['tip-' + n]).join(' ')), ''); want('the line at the top is too long', await page.evaluate(() => document.querySelector('.bk-head').scrollWidth <= innerWidth), true);
  for (const l of ['fa', 'en']) for (const [width, height] of [[360, 740], [900, 900], [1400, 860], [2000, 1130]]) { await page.setViewportSize({ width, height }); await where(`${l}/about.html`); want(`the photograph of ${l}/about at ${width}`, await page.evaluate(() => { const r = document.querySelector('.gather img').getBoundingClientRect(), w = document.querySelector('.gather .watch').getBoundingClientRect(); return r.left > 1 || r.right < innerWidth - 1 ? `from ${Math.round(r.left)} to ${Math.round(r.right)}` : w.right > innerWidth ? 'its button is cut off' : ''; }), ''); } await page.setViewportSize({ width: 1280, height: 720 });
  for (const l of ['fa', 'en']) { await where(`${l}/terminal.html`); want(`the orange word of ${l}`, await page.evaluate(() => { const c = (q) => getComputedStyle(document.querySelector(q)).color, o = c('.bk-brand b'), e = c('.bk-brand span'); return o === e ? 'both' : (document.documentElement.lang === 'fa' ? o : e) === 'rgb(255, 90, 31)' ? 'its own' : 'the other'; }), 'its own'); }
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
  // The line is always under his feet, whatever the page, the season and the size of the screen, and his strip lies over no text
  for (const to of ['fa/learning-map.html', 'en/terminal.html', 'fa/atlas.html']) for (const season of ['winter', 'summer', 'none']) { await page.goto(base + to); await page.waitForFunction(() => window.mirza); await page.evaluate((s) => { window.patoq.choose('season', s); scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * .5); }, season); await sleep(1500); const gap = await page.evaluate(() => { const him = document.querySelector('.mz').getBoundingClientRect(), line = document.querySelector('.soil').getBoundingClientRect(), strip = document.querySelector('.ground').getBoundingClientRect(); return { feet: Math.round(him.bottom - line.top), hat: Math.round(him.top - strip.top), tip: Math.round(him.left + him.width / 2 - (document.documentElement.lang === 'fa' ? innerWidth * .5 : innerWidth * .5)) }; }); if (Math.abs(gap.feet) > 5 || gap.hat < 0 || Math.abs(gap.tip) > 12) faults.push(`${at}, ${to} in ${season}: he does not stand at the end of his line: ${JSON.stringify(gap)}`); }
  await page.close();
}

// On the first page he has no strip at the foot. He plays on his stage beside the words, never on them, and shows what each step of the road is about
// The switches stand in the one window behind “Contents”
const tool = async (page, name) => { await page.click('.bk-head [data-contents]'); await page.click(`#bk-contents [data-${name}]`); if (name === 'sound') await page.click('#bk-contents .bk-close'); };
async function homeWays(browser) {
  for (const lang of ['fa', 'en']) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const home = base + lang + '/index.html', keys = page.locator('.mz-say.on .mz-way');
    const [first, resume, road] = lang === 'fa' ? ['از صفر شروع کنیم', 'ادامه بدیم', 'راه رو نشونم بده'] : ['Start from zero', 'Continue', 'Show me the road'];
    const checkWays = async (label) => {
      await keys.first().waitFor({ timeout: 8000 });
      const labels = await keys.allTextContents();
      if (labels.length !== 2 || labels[0] !== label || labels[1] !== road) throw Error('unexpected choices: ' + labels.join(', '));
    };
    try {
      await page.goto(home);
      await checkWays(first);
      await keys.first().click();
      await page.waitForURL('**/prerequisites.html', { timeout: 8000 });
      await page.evaluate(() => localStorage.setItem('patoq-mirza', JSON.stringify({ at: { page: 'terminal', id: 'find-lines' } })));
      await page.goto(home);
      await checkWays(resume);
      await keys.first().click();
      await page.waitForURL('**/terminal.html#find-lines', { timeout: 8000 });
      await page.goto(home);
      await checkWays(resume);
      await keys.last().click();
      await page.waitForFunction(() => scrollY > 0 && document.querySelector('#road').getBoundingClientRect().top < innerHeight, null, { timeout: 8000 });
      await page.evaluate(() => {
        localStorage.removeItem('patoq-last');
        localStorage.setItem('patoq-mirza', JSON.stringify({ at: { page: 'about', id: 'history' } }));
      });
      await page.goto(home);
      await checkWays(first);
    } catch (e) { faults.push('home choices ' + lang + ': ' + e.message); }
    finally { await page.close(); }
  }
}

async function theatre(browser, lang, width, height) {
  const page = await browser.newPage({ viewport: { width, height } }), at = `the stage ${lang} ${width}`, want = (what, good) => { if (!good) faults.push(`${at}: ${what}`); }; page.on('pageerror', (e) => faults.push(`${at}: ${e.message}`));
  await page.addInitScript(() => addEventListener('patoq:stage', ({ detail: him }) => { window.__him = him; window.__seen = []; const c = document.querySelector('.stage canvas'), see = () => { const k = c.width / 620, d = c.getContext('2d').getImageData(290 * k, (498 - 138) * k, 40 * k, 10 * k).data; let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] > 100; window.__seen.push(n > d.length / 8); if (window.__seen.length < 40) setTimeout(see, 40); }; see(); }));
  await page.goto(`${base}${lang}/index.html`); await page.waitForFunction(() => window.mirza && document.querySelector('.stage canvas')?.dataset.act); await sleep(1500);
  // From his first picture on his body is there, and nowhere else
  want('his body is missing in the first seconds', await page.evaluate(() => window.__seen?.length > 5 && window.__seen.every((n) => n)));
  const look = () => page.evaluate(() => { const b = (q) => document.querySelector(q).getBoundingClientRect(), him = b('.mz'), box = b('.seek-box'); return { one: document.querySelectorAll('.mz').length, strip: document.querySelector('.ground').getClientRects().length, wide: document.documentElement.scrollWidth <= innerWidth, seen: him.top > 0 && him.bottom <= innerHeight + 2 && him.left >= -2 && him.right <= innerWidth + 2, free: Math.abs(him.bottom - box.top) < 14 && him.left > box.left - 60 && him.right < box.right + 60, act: document.querySelector('.stage canvas').dataset.act }; });
  const first = await look(); want('not one Mirza', first.one === 1); want('the strip is still there', !first.strip); want('wider than the screen', first.wide); want('he is not in the picture', first.seen); want('he does not stand on the field', first.free);
  // Lifted and let go, he comes back to his place. What he offers leads somewhere
  const at0 = await page.evaluate(() => { const r = document.querySelector('.mz').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await page.mouse.move(...at0); await page.mouse.down(); for (let i = 1; i < 7; i++) await page.mouse.move(at0[0] + i * 9, at0[1] - i * 14); await sleep(200); want('he cannot be lifted', (await look()).act === 'hang'); await page.mouse.up(); await sleep(2600); want('he does not come back to the field', (await look()).free);
  await page.evaluate(() => { document.activeElement?.blur(); }); // Who we are is written beside him, and he never sits on it. Pressed for the first time he offers the way
  // What the book is and how to begin stand in one bubble, his own. It is inside the screen, lies on nothing, says every word, and is there again after he said something else
  const bubble = () => page.evaluate(() => { const s = document.querySelector('.mz-say.on.popup[data-kind="offer"]'); if (!s) return 'is missing'; const r = s.getBoundingClientRect(), m = document.querySelector('.mz').getBoundingClientRect(), f = document.querySelector('.seek-box').getBoundingClientRect(), head = document.querySelector('.bk-head').getBoundingClientRect().bottom, w = [...s.querySelectorAll('.mz-way')].map((e) => e.getBoundingClientRect()), b = s.querySelector('b'); if (r.top < head - 8 || r.left < 0 || r.right > innerWidth) return 'is outside the screen'; if (r.bottom > f.top) return 'lies on the field'; if (r.bottom > m.top + 14 && r.right > m.left + 14 && r.left < m.right - 14) return 'lies on him'; if (b.classList.contains('unsaid') || b.textContent.trim() !== document.querySelector(`.who h1 [lang="${document.documentElement.lang}"]`).textContent.trim()) return 'does not say what the book is'; if (w.length !== 2) return 'does not have exactly two ways to begin'; if (w.some((a, i) => a.height < 40 || w.some((c, n) => i !== n && a.right > c.left + 1 && c.right > a.left + 1 && a.bottom > c.top + 1 && c.bottom > a.top + 1))) return 'has buttons that lie on each other'; return ''; });
  await page.evaluate(() => { document.activeElement?.blur(); window.mirza.hush(); }); await sleep(900); { const wrong = await bubble(); want(`his bubble ${wrong}`, !wrong); }
  // With the telephone in his hand he is caught when somebody goes past him
  await page.evaluate(() => { document.activeElement?.blur(); }); await page.mouse.move(5, 5); await page.waitForFunction(() => window.__him.act === 'insta' && window.__him.time > 1.5 && window.__him.time < 9, null, { timeout: 40000, polling: 40 }).catch(() => want('he never looks at his telephone', false)); const [hx, hy] = await page.evaluate(() => { const r = document.querySelector('.mz').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await page.mouse.move(hx - 3, hy); await page.mouse.move(hx, hy); await sleep(60); want('nobody catches him with his telephone', await page.evaluate(() => window.__him.act !== 'insta' || window.__him.time > 9 || window.__him.time < 0)); await page.mouse.move(5, 5); await page.waitForFunction(() => window.__him.act === 'sit', null, { timeout: 12000 }).catch(() => want('he does not go back to his book', false));
  // His legs hang over the field, and the words in it begin behind them
  want('his legs hang over the words of the field', await page.evaluate(() => { const i = document.querySelector('.seek input'), r = i.getBoundingClientRect(), s = document.querySelector('.stage').place, p = parseFloat(getComputedStyle(i).paddingInlineStart), c = document.createElement('canvas').getContext('2d'); c.font = getComputedStyle(i).font; const fa = document.documentElement.lang === 'fa', mid = s.left + s.width / 2, reach = s.width * 126 / 620, start = fa ? r.right - p : r.left + p; return (fa ? start <= mid - reach : start >= mid + reach) && c.measureText(i.placeholder).width < r.width - p; }));
  // Pressed, he answers, and afterwards his bubble is there again
  await page.evaluate(() => window.mirza.hush()); await page.evaluate(() => document.querySelector('.mz').click()); await sleep(300); want('pressed, he says nothing', await page.evaluate(() => window.mirza.voice === 'card')); await page.evaluate(() => window.mirza.hush()); await sleep(900); { const wrong = await bubble(); want(`after a press his bubble ${wrong}`, !wrong); }
  // He listens to a question, and plays what it is about
  await page.fill('.seek input', lang === 'fa' ? 'پی ولیو' : 'p value'); await page.waitForFunction(() => ['listen', 'dice', 'wonder'].includes(document.querySelector('.stage canvas').dataset.act), null, { timeout: 3000 }).catch(() => want('he does not listen', false)); await page.waitForFunction(() => document.querySelector('.stage canvas').dataset.act === 'dice', null, { timeout: 5000 }).catch(() => want('he plays nothing for a question about luck', false)); await page.fill('.seek input', ''); await page.evaluate(() => document.activeElement.blur()); await sleep(2200);
  want('the line that says what is further down is missing', await page.evaluate(() => { const d = document.querySelector('.down.on'), z = d?.getBoundingClientRect(); return !d || z.bottom <= innerHeight && z.width > 40; }));
  for (const [id, act] of Object.entries({ cells: 'cell', counting: 'count', analysis: 'data', building: 'build' })) { await page.evaluate((i) => document.getElementById(i).scrollIntoView({ block: innerWidth > 930 ? 'center' : 'start', behavior: 'instant' }), id); await sleep(260); await page.waitForFunction(() => document.querySelector('.stage canvas').dataset.act !== 'ride', null, { timeout: 3000 }).catch(() => want('he glides without an end', false)); const now = await page.evaluate((i) => { const s = document.querySelector('.stage').place, side = innerWidth > 930; return { act: document.querySelector('.stage canvas').dataset.act, under: [...document.querySelectorAll(`#${i} :is(h2, .lead, .rest a)`)].some((e) => { const r = e.getBoundingClientRect(); return side && r.width && r.right > s.left + s.width * .06 && r.left < s.left + s.width * .94; }) }; }, id); want(`at ${id} he plays ${now.act}`, now.act === act); want(`the words of ${id} lie under him`, !now.under); want(`at ${id} he has left the field`, (await look()).free); }
  await page.evaluate(() => { document.querySelector('.down').classList.add('on'); scrollTo(0, innerHeight * .25); }); await sleep(900); want('the line about scrolling stays when somebody scrolls', await page.evaluate(() => +getComputedStyle(document.querySelector('.down')).opacity < .05));
  // Beside the 120 cells of two people he says his one sentence on the road. Nothing that scrolls by lies on the field
  await page.evaluate(() => window.mirza.hush()); await page.evaluate(() => { scrollTo(0, 0); }); await sleep(900); await page.evaluate(() => document.getElementById('counting').scrollIntoView({ block: innerWidth > 930 ? 'center' : 'start', behavior: 'instant' })); await sleep(2600); want('something lies on the field on the road', await page.evaluate(() => { const r = document.querySelector('.seek-box').getBoundingClientRect(); return [.2, .5, .8].every((q) => document.elementFromPoint(r.left + r.width * q, r.top + r.height / 2)?.closest('.seek')); }));
  // The field and he glide on one way: never up first and down later, and never apart
  await page.evaluate(() => scrollTo(0, 0)); await sleep(1300); const way = await page.evaluate(async () => { const s = document.querySelector('.stage'), f = document.querySelector('.seek-box'), log = []; let on = true; const rec = () => { log.push([s.place.bottom - 62 * s.place.width / 620, f.getBoundingClientRect().top]); if (on) requestAnimationFrame(rec); }; rec(); scrollTo(0, innerHeight * .7); await new Promise((r) => setTimeout(r, 1400)); on = false; return log; }); let turns = 0, was = 0; for (let i = 1; i < way.length; i++) { const d = Math.sign(Math.round(way[i][0] - way[i - 1][0])); if (d && was && d !== was) turns++; if (d) was = d; } want(`he turns back ${turns} times on his way down`, turns === 0); want('he and the field come apart', way.every(([a, b]) => Math.abs(a - b) < 8));
  want('the opening invitation links to the home roadmap', await page.locator('.down').evaluate((a) => new URL(a.href).pathname.endsWith('/index.html') && new URL(a.href).hash === '#road'));
  await page.evaluate(() => { location.hash = 'road'; });
  want('the map has four stops', await page.locator('.road-map a').count() === 4);
  await page.locator('.road-map [href="#cells"]').click();
  want('the answer waits for the reader', !await page.locator('#cells details').evaluate((d) => d.open));
  await page.locator('#cells summary').click();
  want('three possible histories', await page.locator('#cells details[open] .road-histories > li').count() === 3);
  await page.locator('a[href="#where-in-tissue"]').click();
  await page.waitForSelector('#where-in-tissue[open]');
  await page.locator('#where-in-tissue a[href="#analysis"]').click();
  want('detour returns to the route', await page.evaluate(() => location.hash === '#analysis'));
  const lessonCount = await page.evaluate(() => window.patoq.PAGES.filter((p) => p[3] && p[3] !== 'maps').length);
  want('every lesson has a topic', await page.locator('#all-paths li > a').count() === lessonCount);
  await page.close();
}

// Silent and light for everybody who did not ask for more. Asleep he starts nothing. The settings and every formula work, and fit a small screen
async function senses(browser, lang, width, height) {
  const context = await browser.newContext({ viewport: { width, height } }), page = await context.newPage(), at = `senses ${lang} ${width}`, files = []; page.on('pageerror', (e) => faults.push(`${at}: ${e.message}`)); page.on('request', (r) => files.push(r.url())); const want = (what, good) => { if (!good) faults.push(`${at}: ${what}`); };
  await page.goto(`${base}${lang}/mathematics_fundamentals.html`); await page.waitForFunction(() => window.mirza && document.querySelector('.formula[data-live]')); await sleep(300);
  want('the settings or the sounds came although nobody asked', !files.some((f) => /assets\/(sound|settings)\.js/.test(f)));
  await page.evaluate(() => document.querySelector('.formula').scrollIntoView({ block: 'center' })); await sleep(300); await page.locator('.formula .walk').first().click(); await sleep(300); want('he does not explain a formula', await page.evaluate(() => window.mirza.voice === 'read' && !!document.querySelector('.formula.whole'))); await page.locator('.mz-say .step').nth(1).click(); await sleep(300); want('no symbol is lit', await page.evaluate(() => !!document.querySelector('.formula .lit'))); await page.keyboard.press('Escape');
  want('a formula is wider than its place: ' + await page.evaluate(() => [...document.querySelectorAll('.formula .eq')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.closest('.formula').dataset.formula).join()), !await page.evaluate(() => [...document.querySelectorAll('.formula .eq')].some((e) => e.scrollWidth > e.clientWidth + 1)));
  await page.evaluate(() => window.patoq.settings()); await page.waitForSelector('#bk-settings[open]'); await page.click('#bk-settings [data-choose="size"][value="large"]'); want('the settings are wider than the screen', await page.evaluate(() => { const b = document.querySelector('#bk-settings'); return b.scrollWidth <= b.clientWidth + 1; })); await page.click('#bk-settings [data-choose="sleep"][value="asleep"]'); await page.click('#bk-settings .bk-close');
  want('asleep he talks on his own', await page.evaluate(() => !['news', 'joke', 'offer', 'hover'].some((kind) => window.mirza.talk(kind, 'x')))); want('asleep he does not answer', await page.evaluate(() => window.mirza.asked(() => window.mirza.card()))); await context.close();
}

// With the sounds on, what is pulled or goes wrong answers, and an ordinary press does not. With the sounds off nothing does
async function sounds(browser) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await context.newPage(); page.on('pageerror', (e) => faults.push(`sounds: ${e.message}`));
  await page.addInitScript(() => { window.rung = []; let real; Object.defineProperty(window, 'PLAY', { get: () => real && ((...a) => { window.rung.push(a[0]); real(...a); }), set: (f) => { real = f; } }); });
  const open = async (to, on) => { await page.goto(base + to); await page.waitForFunction(() => window.mirza); await page.evaluate((v) => window.patoq.choose('sound', v), on ? 'on' : 'off'); await sleep(300); };
  const rings = async (what, go, names) => { await page.evaluate(() => { window.rung.length = 0; }); await go(); await sleep(450); const got = await page.evaluate(() => window.rung); if (names ? !names.some((n) => got.includes(n)) : got.length) faults.push(`sounds: ${what} rings ${got.join() || 'nothing'}, not ${names || 'nothing'}`); };
  const middle = async (q) => { await page.locator(q).first().evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await sleep(900); };
  const pull = async (q) => { const r = await page.locator(q).first().boundingBox(); await page.mouse.move(r.x + r.width * .3, r.y + r.height * .5); await page.mouse.down(); await page.mouse.move(r.x + r.width * .7, r.y + r.height * .5, { steps: 6 }); await page.mouse.up(); };
  const PICTURE = '.scene-pic:not(.steps) svg';
  await open('en/mathematics_fundamentals.html', true); await middle(PICTURE); await rings('a picture that is pulled', () => pull(PICTURE), ['slide']); await middle('.formula input[type="range"]'); await rings('a number of a formula', () => pull('.formula input[type="range"]'), ['slide']);
  await rings('a window', () => tool(page, 'settings')); await rings('an ordinary choice', () => page.click('#bk-settings [data-choose="size"][value="large"]')); await rings('a window that closes', () => page.click('#bk-settings .bk-close')); await rings('scrolling', () => page.mouse.wheel(0, 900));
  await open('en/terminal.html', true); await middle('.bench-view form input'); await page.fill('.bench-view form input', 'nonsense'); await rings('a wrong command', () => page.press('.bench-view form input', 'Enter'), ['no']);
  await open('en/nextflow-run.html', true); await middle('.bench-view form input'); await page.fill('.bench-view form input', 'nextflow nonsense'); await rings('a wrong Nextflow command', async () => { await page.press('.bench-view form input', 'Enter'); await sleep(1500); }, ['no']);
  await open('en/optimal-transport.html', true); await page.evaluate(() => { for (let d = document.querySelector('.deep-range'); d; d = d.parentElement?.closest('details')) d.open = true; }); await middle('.deep-range input'); await rings('a number in the deep part', () => pull('.deep-range input'), ['slide']);
  await open('en/mathematics_fundamentals.html', false); await rings('the sign for the sounds at the top', () => tool(page, 'sound'), ['say']); await rings('a joke of Mirza', () => page.evaluate(() => window.mirza.talk('card', 'Hihi! That tickles.', { hum: 'laugh' })), ['say']); await rings('a joke that is closed', () => page.evaluate(() => window.mirza.hush()), ['hush']);
  if (await page.evaluate(() => { window.rung.length = 0; window.mirza.talk('news', 'Only a sentence.'); return window.rung.includes('say'); })) faults.push('sounds: he hums a sentence without a feeling'); await page.evaluate(() => window.mirza.hush()); await tool(page, 'sound');
  if (await page.evaluate(() => window.patoq.choice('sound')) !== 'off') faults.push('sounds: the sign at the top does not turn them off'); await rings('Mirza who is pressed without sounds', () => page.evaluate(() => document.querySelector('.mz').click())); await page.evaluate(() => window.mirza.hush()); await middle(PICTURE); await rings('a silent picture', () => pull(PICTURE)); await rings('a silent window', () => tool(page, 'settings')); await context.close();
}

// “Keep it on this device”: nothing is installed before somebody presses it, then every page opens without the internet, and one press takes it away
async function offline(browser) {
  const context = await browser.newContext(), page = await context.newPage(), want = (what, good) => { if (!good) faults.push(`offline: ${what}`); }; await page.goto(`${base}fa/index.html`); await page.waitForFunction(() => window.mirza); want('something was installed although nobody asked', await page.evaluate(async () => !(await navigator.serviceWorker.getRegistrations()).length));
  await tool(page, 'download'); await page.click('#bk-download [data-do="keep"]'); await page.waitForSelector('#bk-download [data-do="remove"]', { timeout: 60000 }); await context.setOffline(true);
  for (const to of pages.flatMap((f, i) => i % 3 ? [`fa/${f}`] : [`en/${f}`, `fa/${f}`])) try { await page.goto(base + to, { timeout: 8000 }); await page.waitForFunction(() => window.mirza, null, { timeout: 8000 }); } catch { faults.push(`offline: ${to} does not open without the internet`); }
  // A newer version: nothing comes by itself, the sign lights up, and only “Update” brings it
  await context.setOffline(false); await page.goto(`${base}fa/index.html`); const older = () => page.evaluate(async () => { const shelf = await caches.open('patoq-book'), key = (await shelf.keys()).find((r) => r.url.endsWith('kept.json')), list = await (await shelf.match(key)).json(); { list.version = '1.0.0'; list.files['styles.css'][0] = 'old'; await shelf.put(key, new Response(JSON.stringify(list))); localStorage.setItem('patoq-offline', '1.0.0'); sessionStorage.removeItem('patoq-news'); } });
  const version = () => page.evaluate(async () => (await (await (await caches.open('patoq-book')).match([...await (await caches.open('patoq-book')).keys()].find((r) => r.url.endsWith('kept.json')))).json()).version);
  want('the sign is lit although nothing is new', await page.evaluate(() => !document.documentElement.hasAttribute('data-news'))); await older(); await page.reload(); try { await page.waitForSelector('html[data-news]', { timeout: 15000 }); } catch { faults.push('offline: a newer version, and the sign stays dark'); } want('a newer version came unasked', await version() === '1.0.0');
  await tool(page, 'download'); await page.click('#bk-download .main[data-do="keep"]'); await page.waitForSelector('#bk-download [data-do="open"]', { timeout: 30000 }); want('“Update” brought nothing', await version() !== '1.0.0'); want('the sign stays lit after the update', await page.evaluate(() => !document.documentElement.hasAttribute('data-news'))); await page.click('#bk-download [data-do="open"]'); await page.waitForFunction(() => window.mirza && !document.querySelector('dialog[open]'));
  await tool(page, 'download'); await page.click('#bk-download [data-do="look"]'); await sleep(1200); want('looking for a newer one says nothing', await page.evaluate(() => /newest|تازه‌ترینه/.test(document.querySelector('#bk-download [role="status"]')?.textContent)));
  await page.evaluate(() => window.patoq.load('offline').then(() => window.OFFLINE.remove())); want('it stays after “Remove it”', await page.evaluate(async () => !(await caches.keys()).length)); await context.close();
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

// No page may stand still. On a processor six times slower, like a cheap phone, nothing keeps the page busy for longer than this, and Mirza is there soon
async function quick(browser) {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 } }), page = await context.newPage(), slow = await context.newCDPSession(page); await page.addInitScript(() => { window.__long = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true }); addEventListener('patoq:stage', () => { window.__on = Math.round(performance.now()); }); });
  await slow.send('Emulation.setCPUThrottlingRate', { rate: 6 }); for (const file of ['fa/index.html', 'fa/terminal.html', 'en/single-cell.html']) { await page.goto(base + file); await sleep(file.includes('index') ? 5000 : 2500); const [longest, on] = await page.evaluate(() => [Math.max(0, ...window.__long), window.__on]); if (longest > 1200) faults.push(`${file}: on a slow phone the page stands still for ${longest} ms`); if (file.includes('index') && !(on < 4500)) faults.push(`${file}: on a slow phone Mirza comes after ${on} ms`); }
  await context.close();
}
// The first screen is complete before a single script of the book has come: his words, the ways as links, he himself, the field, all where they stay
async function early(browser) {
  for (const [lang, width, height] of [['fa', 1280, 800], ['en', 390, 800]]) {
    const page = await browser.newPage({ viewport: { width, height } }), place = () => page.evaluate(() => ['.seek-box', '.poster'].map((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left, r.top, r.width].map(Math.round); })), want = (what, good) => { if (!good) faults.push(`before the scripts, ${lang} ${width}: ${what}`); };
    await page.route(/assets\/(?!ltr|fonts|book\.css|home\.css).*\.js/, (r) => r.abort()); await page.goto(`${base}${lang}/index.html`); await sleep(1700); const a = await place(); want('something is missing', await page.evaluate(() => { const seen = (e) => { const r = e?.getBoundingClientRect(); return r && r.width > 30 && r.top >= 0 && r.bottom <= innerHeight && +getComputedStyle(e).opacity > .9; }; return seen(document.querySelector('.who')) && seen(document.querySelector('.poster')) && seen(document.querySelector('.seek-box')) && [...document.querySelectorAll('.who-ways a')].every((e) => seen(e) && e.href) && seen(document.querySelector('.bk-head .bk-brand')); }));
    for (const file of ['terminal.html', 'about.html']) { await page.goto(`${base}${lang}/${file}`); want(`${file} is not in its language`, await page.evaluate(() => { const h = [...document.querySelectorAll('#living-book h1 [lang]')].filter((e) => e.getClientRects().length); return h.length > 0 && h.every((e) => e.lang === document.documentElement.lang); })); }
    await page.unroute(/assets\/(?!ltr|fonts|book\.css|home\.css).*\.js/); await page.goto(`${base}${lang}/index.html`); await page.waitForSelector('.stage.on'); await sleep(300); const b = await place(); want(`it jumps when they come: ${JSON.stringify(a)} ${JSON.stringify(b)}`, a.every((q, i) => q.every((v, n) => Math.abs(v - b[i][n]) <= 8))); await page.close();
  }
}
// The other language comes to the same place: what lies under the eyes stays there, and the page is not loaded again
async function samePlace(browser, width, height, names) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
  for (const name of names) {
    await page.goto(base + 'fa/' + name + '.html'); await sleep(700); await page.evaluate(() => { window.__same = true; });
    for (const part of [.15, .4, .65, .85]) {
      const wrong = await page.evaluate(async (part) => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms)), change = () => document.querySelector('[data-language]').click(), eye = innerHeight * .36, root = document.querySelector('main') || document.querySelector('#living-book');
        dispatchEvent(new Event('wheel')); scrollTo({ top: document.documentElement.scrollHeight * part, behavior: 'instant' }); await wait(350); let near = null;
        for (const e of root.querySelectorAll('p, li, h2, h3, td, pre, figure')) { if (!e.getClientRects().length || e.closest('.bk-head, .mz-say, dialog, .ground, .stage')) continue; const has = (l) => e.querySelector(`[lang="${l}"]`); if (!(has('fa') && has('en')) && !e.matches('pre, figure')) continue; const r = e.getBoundingClientRect(), d = r.top <= eye && r.bottom >= eye ? 0 : Math.min(Math.abs(r.top - eye), Math.abs(r.bottom - eye)); if (!near || d < near.d) near = { e, d, top: r.top }; }
        if (!near) return 'has nothing to read'; const was = document.documentElement.lang; change(); await wait(1200); const r = near.e.getBoundingClientRect(), moved = Math.round(r.top - near.top), good = Math.abs(moved) <= 80 || (r.top <= eye + 30 && r.bottom >= eye - 30);
        const out = !window.__same ? 'is loaded again' : document.documentElement.lang === was ? 'does not change its language' : good ? '' : `loses the place by ${moved} pixels`; dispatchEvent(new Event('wheel')); change(); await wait(60); return out;
      }, part).catch((e) => e.message.split('\n')[0]);
      if (wrong) faults.push(`the other language, ${name} ${width} at ${part}: ${wrong}`);
    }
  }
  await page.close();
}
// The triangle of his bubble sits on its edge and points at him: for one word and for many, on every size, on the first page, along the road and in a lesson, and also while the bubble fades
async function tails(browser, sizes) {
  const WORDS = ['?', 'کل کتاب توی گیت‌هاب بازه، حتی خودم.', 'The whole book is open on GitHub, even I am. Come and look at my screws, one by one, and tell me which of them is loose. '.repeat(2)];
  for (const [width, height] of sizes) { const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    const seen = () => page.evaluate(() => {
      const s = document.querySelector('.mz-say'), c = getComputedStyle(s, '::after'), r = s.getBoundingClientRect(), him = document.querySelector('.mz').getBoundingClientRect(), n = (k) => parseFloat(c[k]), side = s.dataset.tail, home = document.documentElement.classList.contains('at-home');
      if (c.display === 'none') return side === 'none' || !home && innerWidth <= 930 ? '' : `is missing (${side})`; if (c.transform !== 'none' || !c.clipPath.startsWith('polygon')) return 'is not a triangle';
      const x = n('left') + n('marginLeft'), y = n('top') + n('marginTop'), w = n('width'), h = n('height'), W = r.width, H = r.height, mx = him.left + him.width / 2, near = (a, b) => Math.abs(a - b) < 1.6;
      if (side === 'down') return !near(y, H - 2) ? `hangs ${Math.round(y - H)} px off the lower edge` : x < 8 || x + w > W - 8 ? 'stands on a corner' : him.top + him.height / 2 < r.bottom ? 'points away from him' : '';
      if (!near(side === 'left' ? x + w : x, side === 'left' ? 2 : W - 2)) return 'is not on the edge'; if (y < Math.min(6, H / 2 - h / 2 - 1) || y + h > Math.max(H - 6, H / 2 + h / 2 + 1)) return `leaves the edge (${Math.round(y)} of ${Math.round(H)} px)`; return (side === 'left') === (mx < r.left + W / 2) ? '' : 'points away from him';
    });
    for (const [to, places] of [['fa/', [0, 1.2, 2.6]], ['en/', [0, 1.2]], ['fa/terminal.html', [1.5, 6]], ['en/terminal.html', [3]]]) {
      await page.goto(base + to); await page.waitForFunction(() => window.mirza && document.querySelector('.mz')); await sleep(to.length < 4 ? 1500 : 500);
      for (const at of places) { await page.evaluate((y) => scrollTo({ top: y * innerHeight, behavior: 'instant' }), at); await sleep(350);
        for (const [i, w] of WORDS.entries()) { const say = `the triangle of his bubble, ${to} ${width} at ${at}, words ${i + 1}`; await page.evaluate((w) => { window.mirza.hush(); window.mirza.talk('joke', w, { stay: 9000 }); }, w); await sleep(140); let wrong = await seen(); if (wrong) faults.push(`${say}: ${wrong}`); await page.evaluate(() => window.mirza.hush()); await sleep(30); wrong = await seen(); if (wrong) faults.push(`${say}, while it fades: ${wrong}`); } }
    }
    await page.close(); }
}
// Opened from a folder, without a server, each language is a file of its own: the place travels along
async function sameFile(browser) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  for (const [part, eye] of [['h2', .34], ['h2', .47], ['.code', .3]]) { const top = () => page.evaluate((q) => document.querySelector(q === 'h2' ? '#find-lines h2' : '.code-here[data-of="find-lines"] pre.sourceCode').getBoundingClientRect().top, part);
  await page.goto(require('url').pathToFileURL(require('path').resolve(__dirname, '../.build/docs/fa/terminal.html')).href); await sleep(900);
  const from = await top(); await page.evaluate(([y, eye]) => scrollTo({ top: y + scrollY - innerHeight * eye, behavior: 'instant' }), [from, eye]); await sleep(400); const before = await top();
  await page.evaluate(() => document.querySelector('[data-language]').click()); await page.waitForURL('**/en/terminal.html*', { timeout: 8000 }).catch(() => faults.push('from a folder: the language does not change')); await sleep(2000); const moved = Math.round(await top() - before); if (Math.abs(moved) > 80) faults.push(`from a folder: the other language loses the place by ${moved} pixels (${part} ${eye})`); }
  await page.close();
}
// Every part of a page can be written about from where the reader stands, with its address, its passage and its source
async function writing(browser, lang, width, height) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' }), page = await context.newPage(), want = (what, good) => { if (!good) faults.push(`write from here ${lang} ${width}: ${what}`); }; page.on('pageerror', (e) => want(e.message, false));
  for (const name of ['terminal', 'about', 'additional-resources', 'learning-map', 'atlas']) { await page.goto(`${base}${lang}/${name}.html`); await page.locator('.bk-note').first().waitFor({ timeout: 8000 }).catch(() => {}); want(`${name} has a part without a way to write`, await page.evaluate(() => [...document.querySelectorAll('#living-book section.level2:not(.code-pack)')].filter((s) => s.querySelector('p, li, pre, table')).every((s) => s.querySelector(':scope > .bk-note')) && !!document.querySelector('.bk-note'))); }
  await page.goto(`${base}${lang}/terminal.html`); await page.locator('#find-lines > .bk-note').click(); await page.locator('#bk-note[open]').waitFor({ timeout: 8000 }).catch(() => want('the window does not open', false));
  await page.locator('#bk-note .main').click(); want('an empty note is sent', context.pages().length === 1); await page.fill('#bk-note textarea', 'a small test & more'); await page.selectOption('#bk-note select', '0');
  const [send, edit, box] = await page.evaluate(() => { const r = document.querySelector('#bk-note').getBoundingClientRect(); return [document.querySelector('#bk-note .main').href, document.querySelector('#bk-note [data-edit]').href, r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight]; }), body = new URL(send).searchParams.get('body');
  want('the note has no address, passage or text', body.includes(`/${lang}/terminal.html#find-lines`) && /\n> .{15}/.test(body) && body.includes('a small test & more')); want('the edit goes to a wrong file', edit.includes('/edit/main/book/2-workbench/1-terminal/text.qmd')); want('the window is outside the screen', box);
  await page.keyboard.press('Escape'); want('the reader is not brought back', await page.evaluate(() => document.activeElement.matches('#find-lines > .bk-note')));
  await page.evaluate(() => { const e = document.querySelector('#find-lines p'), r = document.createRange(); r.selectNodeContents(e); getSelection().removeAllRanges(); getSelection().addRange(r); }); await page.locator('.bk-pick').click({ timeout: 4000 }).catch(() => want('marked words have no sign', false)); want('marked words do not come along', await page.evaluate(() => document.querySelector('#bk-note[open] select')?.value === 'marked')); await page.keyboard.press('Escape'); await page.locator('.code-here[data-of="find-lines"] > .bk-note').click(); await sleep(300); want('the code is not opened as code', await page.evaluate(() => document.querySelector('#bk-note[open] [data-edit]')?.href.endsWith('/code/find-lines.sh') && decodeURIComponent(document.querySelector('#bk-note .main').href).includes('grep'))); await context.close();
}
(async () => {
  code(); if (!base) base = await serve();
  const browser = await chromium.launch({ channel: process.env.CHANNEL }); await Promise.all([check(browser, 'fa', 1400, 860), check(browser, 'en', 390, 800), address(browser), homeWays(browser), mirza(browser, 1400, 860), mirza(browser, 390, 800), senses(browser, 'fa', 1280, 800), senses(browser, 'en', 360, 740), sounds(browser), offline(browser), quick(browser), early(browser), tails(browser, [[1920, 1080], [1440, 900], [1280, 640]]), tails(browser, [[1024, 768], [931, 700], [844, 390]]), tails(browser, [[768, 1024], [390, 844], [360, 640]]), sameFile(browser), samePlace(browser, 1280, 800, ['terminal', 'single-cell', 'about']), samePlace(browser, 390, 844, ['optimal-transport', 'additional-resources', 'index']), writing(browser, 'fa', 1280, 800), writing(browser, 'en', 390, 844), theatre(browser, 'fa', 1400, 860), theatre(browser, 'en', 390, 800)]); await browser.close(); server?.close();
  console.log(faults.length ? [...new Set(faults)].join('\n') : `${pages.length} pages, no faults`); process.exit(faults.length ? 1 : 0);
})();
