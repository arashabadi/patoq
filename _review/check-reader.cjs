// Run from the worktree after rendering. Serve docs/ on the loopback address.
const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const base = 'http://127.0.0.1:4873/';

async function checkPassages() {
  const waitForLayout = () => new Promise(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const hero = document.querySelector('.trail .mirza');
  const failures = [];
  const topics = document.querySelectorAll('.scene, .bench');
  let passages = 0;
  for (const box of topics) {
    for (const step of box.querySelectorAll('.step')) {
      passages++;
      // Probe independently of the reading engine's own thresholds.
      const line = innerHeight * (innerWidth >= 900 ? .57 : box.matches('.bench') ? .76 : .72);
      for (const end of [false, true]) {
        const edge = end
          ? step.lastElementChild.getBoundingClientRect().bottom + (innerWidth < 900 ? 46 : 100)
          : step.firstElementChild.getBoundingClientRect().top + 20;
        scrollTo(0, scrollY + edge - line);
        await waitForLayout();
        if (!step.matches('.now') || !hero.closest('.narrating') ||
            hero.matches('.at-figure') !== end || !hero.getClientRects().length) {
          failures.push([box.dataset.fig || step.dataset.do, passages, end ? 'figure' : 'text']);
        }
      }
    }
  }
  return { passages, topics: topics.length, failures };
}

async function run() {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const page = await browser.newPage({reducedMotion: 'reduce'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => route.request().url().startsWith(base) ?
      route.continue() : route.abort());
    const files = fs.readdirSync('docs').filter(file => file.endsWith('.html'));
    assert(files.length > 0, 'Render the book first');
    for (const [width, height] of [[390, 844], [1366, 830]]) {
      await page.setViewportSize({width, height});
      for (const lang of ['fa', 'en']) {
        let passages = 0;
        let topics = 0;
        for (const file of files) {
          await page.goto(base + file + '?lang=' + lang);
          await page.evaluate(() => document.fonts.ready);
          assert.equal(await page.locator('html').getAttribute('lang'), lang);
          assert.equal(await page.locator('.trail').count(), 1);
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), file);
          const result = await page.evaluate(checkPassages);
          passages += result.passages;
          topics += result.topics;
          if (result.failures.length) errors.push({width, lang, file, failures: result.failures});
        }
        assert(passages > 0 && topics > 0, 'Expected interactive lessons');
        console.log({width, lang, pages: files.length, topics, passages});
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
