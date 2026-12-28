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

  addEventListener('patoq:change', speak); speak();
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
