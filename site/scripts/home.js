// First page: its words, the old addresses and the film. Mirza is in mirza.js
addEventListener('DOMContentLoaded', () => { // the shared script runs first
  'use strict';
  const root = document.querySelector('#home'); if (!root) return;
  const $ = (q, e = root) => e.querySelector(q), $$ = (q, e = root) => [...e.querySelectorAll(q)];
  let lang = window.patoq.lang;
  // Old addresses of the short readings
  const OLD = { life: 'biology_fundamentals.html', reason: 'mathematics_fundamentals.html', make: 'computer_science_fundamentals.html', genomes: 'omics-data.html#genomics', regulation: 'omics-data.html#epigenomics', molecules: 'omics-data.html#proteomics', cells: 'omics-data.html#transcriptomics', structure: 'modeling-simulation.html#molecular-modeling-and-dynamics', systems: 'modeling-simulation.html#systems-biology', evolution: 'modeling-simulation.html#computational-ecology-evolution-and-phylogenetics', engineering: 'specialized-topics.html#genetic-engineering' };
  const moved = () => { const to = OLD[location.hash.replace('#chapter/', '')]; if (to && location.hash.startsWith('#chapter/')) location.replace(to); }; moved(); addEventListener('hashchange', moved);

  /* One object for each chapter, standing on the line */
  for (const e of $$('.thing')) e.innerHTML = window.SYMBOLS?.[e.dataset.symbol] || '';

  function speak() {
    lang = window.patoq.lang; root.lang = lang; root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    // One way in: a new reader starts, and somebody who was here goes on. The beginning stands beside it only when it is another page
    const last = window.patoq.last, go = $('.lb-enter'); go.href = last ? last[0] : 'prerequisites.html'; go.textContent = last ? (lang === 'fa' ? 'ادامه: ' + last[2] : 'Continue: ' + last[1]) : lang === 'fa' ? 'از صفر شروع کن' : 'Start from scratch'; go.classList.toggle('on', !!last); $('.again').hidden = !last || last[0] === 'prerequisites.html';
  }

  /* The field: the questions of the book, and the whole book behind them. The questions load when somebody comes near */
  const fa = () => lang === 'fa', tr = (en, per) => fa() ? per : en, box = $('.seek'), field = $('input', box), list = $('.seek-list', box); let on = -1, asked = '';
  const plain = (s) => s.toLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[\u064b-\u0652]/g, '').replace(/[\u200c؟?!،,.:()«»“”~-]/g, ' ').replace(/\s+/g, ' ').trim();
  const EMPTY = new Set('the and for with what how why does did can are is do my of to in on یه یک از به با رو را که چی چه چرا چطور چجوری آیا این اون توی در برای هر من می یا هم و است هست'.split(' ')), FIRST = ['omics-data.html', 'spatial-python.html#cells-or-animals', 'mathematics_fundamentals.html#signal-and-noise', 'research-directions.html#check-ai'];
  // Words people write that the question itself does not contain
  const ALSO = { 'mathematics_fundamentals.html#many-tests': 'p value pvalue fdr پی ولیو معنی دار', 'mathematics_fundamentals.html#signal-and-noise': 'significant معنی دار تفاوت', 'omics-data.html#transcriptomics': 'bulk rnaseq rna seq deseq2 count بالک', 'single-cell.html#two-days': 'batch effect harmony integration بچ', 'single-cell.html#two-in-one-drop': 'doublet دابلت', 'spatial-intro.html': 'visium xenium merfish cancer tumor سرطان تومور', 'omics-data.html#genomics': 'variant snp cancer واریانت سرطان', 'research-directions.html': 'chatgpt claude gemini چت جی پی تی', 'python-omics.html': 'chatgpt claude', 'spatial-python.html#cells-or-animals': 'replicate sample size تکرار', 'single-cell.html#will-my-laptop-do': 'ram memory laptop لپ تاپ حافظه', 'omics-data.html#metagenomics': 'microbiome میکروبیوم باکتری', 'biology_fundamentals.html': 'start beginner شروع مبتدی', 'terminal.html': 'linux لینوکس' };
  function best(text) {
    const all = plain(text).split(' ').filter(Boolean), some = all.filter((w) => !EMPTY.has(w)), words = some.length ? some : all, Q = window.QUESTIONS.map((q) => [q, plain(q[1] + ' ' + q[2]).split(' '), (ALSO[q[0]] || '').split(' '), plain((window.patoq.PAGES.find((p) => p[0] === q[0].split('#')[0]) || []).slice(1, 3).join(' ')).split(' ')]);
    const has = (l, w) => l.some((x) => x.startsWith(w)), rare = (w) => Math.log(1 + Q.length / (1 + Q.filter((q) => has(q[1], w)).length));
    const hits = Q.map(([q, own, also, page]) => [words.reduce((n, w) => n + rare(w) * (own.includes(w) ? 1.2 : has(own, w) ? 1 : w.length > 1 && has(also, w) ? .9 : has(page, w) ? .5 : 0), 0), q]).filter((h) => h[0] > 0).sort((a, b) => b[0] - a[0]);
    return hits.filter((h) => h[0] >= hits[0][0] * .55).slice(0, 4).map((h) => h[1]);
  }
  const whole = () => { shut(); document.querySelector('.bk-head [data-find]').click(); const i = document.querySelector('.bk-find input'), w = plain(field.value).split(' ').filter((x) => !EMPTY.has(x)).join(' '); i.value = w || field.value; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); };
  function shut() { list.hidden = true; on = -1; }
  async function look() {
    const now = field.value; asked = now; await window.patoq.load('questions').catch(() => 0); if (asked !== field.value || document.activeElement !== field || !window.QUESTIONS) return;
    const real = !!plain(now), hits = real ? best(now) : FIRST.map((a) => window.QUESTIONS.find((q) => q[0] === a)).filter(Boolean); on = -1;
    list.innerHTML = hits.map((q) => `<a href="${q[0]}">${q[fa() ? 2 : 1]}</a>`).join('') + (real ? `<button type="button" class="all">${tr('Search the whole book', 'توی کل کتاب بگرد')}</button>` : `<a class="all" href="learning-map.html">${tr('All the questions', 'همه سوال‌ها')}</a>`); list.hidden = false; const b = $('button', list); if (b) b.onclick = whole;
  }
  const rows = () => [...list.children], go = (i) => { rows()[on]?.classList.remove('on'); on = i; rows()[on]?.classList.add('on'); };
  field.addEventListener('focus', look); field.addEventListener('click', () => { if (list.hidden) look(); }); field.addEventListener('input', look);
  field.addEventListener('keydown', (e) => { if (e.isComposing) return; const n = rows().length; if (e.key === 'Escape') { shut(); e.preventDefault(); } else if (n && !list.hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); go(e.key === 'ArrowDown' ? (on + 1) % n : (on <= 0 ? n : on) - 1); } });
  box.addEventListener('submit', (e) => { e.preventDefault(); if (on >= 0) rows()[on].click(); else if (!plain(field.value)) field.focus(); else if (list.querySelector('a:not(.all)')) list.querySelector('a').click(); else whole(); });
  box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) setTimeout(() => { if (!box.contains(document.activeElement)) shut(); }, 150); });
  function name() { field.placeholder = tr('What do you want to know?', 'دوست داری چی بدونی؟'); field.setAttribute('aria-label', field.placeholder); $('button', box).setAttribute('aria-label', tr('Search', 'جستجو')); shut(); }

  /* The road: the gold goes down with the reader, and a lesson that is done wears its seal */
  const way = $('.road-way'), stops = $$('.road-stop'), html = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches; let due = 0;
  const gone = () => { due = 0; const r = way.getBoundingClientRect(), at = innerHeight * .62; html.classList.toggle('home-top', box.getBoundingClientRect().bottom > 70); way.style.setProperty('--gone', still ? 1 : Math.min(1, Math.max(0, (at - r.top - 40) / (r.height - 40)))); stops.forEach((s) => s.classList.toggle('gone', still || s.getBoundingClientRect().top < at)); };
  for (const e of ['scroll', 'resize']) addEventListener(e, () => { due ||= requestAnimationFrame(gone); }, { passive: true }); gone();
  const seals = window.PROGRESS?.get().seals || []; for (const a of $$('.leg .rest a')) if (seals.includes(a.getAttribute('href').split('/').pop().replace('.html', ''))) $$('b > span', a).forEach((b) => b.insertAdjacentHTML('beforeend', window.SEAL));

  addEventListener('patoq:change', () => { speak(); name(); }); speak(); name();
});

addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('#home');
  if (!root) return;
  const dialog = root.querySelector('.media-view');
  const film = dialog.querySelector('.film');
  // The picture itself opens nothing. Only this button opens the film
  root.querySelector('.watch').onclick = () => {
    const frame = document.createElement('iframe');
    frame.title = root.lang === 'fa' ? 'تخت جمشید' : 'Persepolis';
    dialog.setAttribute('aria-label', frame.title);
    frame.src = 'https://www.youtube-nocookie.com/embed/DYM3PSwpELw?autoplay=1';
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    film.replaceChildren(frame);
    dialog.showModal();
    dialog.querySelector('form button').focus();
  };
  dialog.onclose = () => film.replaceChildren();
  dialog.onclick = (event) => { if (event.target === dialog) dialog.close(); };
});
