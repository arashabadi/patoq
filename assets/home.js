// First page: the gathering, Mirza, and the short readings that open from it.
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
    const last = window.patoq.last, a = $('.again'); a.hidden = !last; if (last) { a.href = last[0]; a.textContent = lang === 'fa' ? 'ادامه: ' + last[2] : 'Continue: ' + last[1]; }
    talk();
  }

  /* Mirza stands in three places: under the photo, at the workbench and beside the last row. He does not follow the scrolling.
     When his place has left the screen and another one is on it, he is there. Nothing runs in between, and nothing is measured */
  const HELLO = ['I am Mirza! Come, I know the way.', 'من میرزا هستم! بیا، راه رو بلدم.'], INVITE = ['Scroll down with me!', 'با من بیا، اسکرول کن!'], SAYS = [
    ['Not sure where to go? Start with a question.', 'نمی‌دونی از کجا شروع کنی؟ یه سوال انتخاب کن.'],
    ['Three tools, and the rest becomes easy.', 'سه تا ابزار، بعدش بقیه‌اش راحته.'],
  ];
  const hero = $('.walker'), speech = $('.speech'), places = [$('.calm'), ...$$('.run')], seen = new Set(); let now = places[0], met = false; // has he said his name?
  function talk() { speech.textContent = (now === places[0] ? met ? INVITE : HELLO : SAYS[now.dataset.say])[lang === 'fa' ? 1 : 0]; }
  function stand(place) { now = place; place.append(hero, speech); talk(); }
  const eye = new IntersectionObserver((list) => { for (const e of list) seen[e.isIntersecting ? 'add' : 'delete'](e.target); if (!seen.has(now)) { const next = places.find((p) => seen.has(p)); if (next) stand(next); } }); places.forEach((p) => eye.observe(p));
  addEventListener('patoq:change', speak); speak(); stand(now);
  setTimeout(() => { met = true; if (now === places[0]) talk(); }, 6000); // first his name, then the invitation
});

addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('#home');
  if (!root) return;
  const dialog = root.querySelector('.media-view');
  const story = root.querySelector('.story');
  const film = dialog.querySelector('.film');
  // The photograph itself opens nothing. Only this button opens the film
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
  root.querySelector('.about').onclick = () => story.showModal();
  dialog.onclose = () => film.replaceChildren();
  for (const modal of [dialog, story]) {
    modal.onclick = event => { if (event.target === modal) modal.close(); };
  }
});
