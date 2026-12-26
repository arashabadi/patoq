// One reader position for the chapter, independent of each experiment's controls.
addEventListener('DOMContentLoaded', () => {
  const book = document.querySelector('#living-book');
  if (!book || !window.MIRZA) return;
  const cover = book.querySelector('.open');
  const tr = (en, fa) => window.patoq.lang === 'fa' ? fa : en;
  const bar = document.createElement('aside');
  bar.className = 'trail';
  bar.innerHTML = `
    <div class="walkway">
      <progress max="100" value="0"></progress>
      <button type="button" class="mirza" aria-expanded="false" aria-controls="mirza-play">${window.MIRZA}</button>
    </div>
    <output aria-live="off"></output>
    <section id="mirza-play" hidden>
      <button type="button" class="dismiss">×</button>
      <p role="status"></p>
      <div class="tricks"><button type="button" data-act="jump"></button>
      <button type="button" data-act="roll"></button>
      <button type="button" data-act="quiz"></button></div>
      <div class="answers"></div>
    </section>`;
  document.body.append(bar);
  const select = selector => bar.querySelector(selector);
  const hero = select('.mirza');
  const game = select('section');
  const value = select('output');
  const track = select('progress');
  const line = select('p');
  const answers = select('.answers');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let fraction = 0;
  let lastStop = -1;
  let idle;
  let silence;
  let frame;

  // A reading pass starts at the first line and ends at the graphic.
  // Use the actual text height so translated or wrapped lines get their full turn.
  const walker = book.querySelector('.walker button');
  const topics = [...book.querySelectorAll('.scene, .bench')].map(box => ({
    steps: [...box.querySelectorAll('.step')],
    view: box.querySelector('.scene-pic, .bench-view'),
    box
  })).filter(topic => topic.view).reverse();
  const header = document.querySelector('.bk-head');
  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (start, end, amount) => start + (end - start) * amount;
  let lastStep;
  let interacting = null;
  function followText() {
    const small = innerWidth < 900;
    const rtl = document.documentElement.dir === 'rtl';
    const bottom = bar.getBoundingClientRect().top;
    const top = header.getBoundingClientRect().bottom;
    for (const {box, view, steps} of topics) {
      const bounds = box.getBoundingClientRect();
      if (bounds.top > bottom || bounds.bottom < top) continue;
      const step = steps[window.readingStep(steps)];
      if (!step) continue;
      const text = step.getBoundingClientRect();
      const picture = view.getBoundingClientRect();
      const ceiling = small ? Math.max(top, picture.bottom) : top;
      if (step.firstElementChild.getBoundingClientRect().top > window.readingLine() || bounds.bottom < ceiling + 15 || picture.bottom < top + 60) continue;
      if (step !== lastStep) interacting = null;
      lastStep = step;
      const start = step.firstElementChild.getBoundingClientRect().top;
      const end = step.lastElementChild.getBoundingClientRect().bottom;
      const line = mix(ceiling, bottom, small ? .48 : .56);
      const read = clamp((line - start) / Math.max(1, end - start));
      const move = interacting === box ? 1 : clamp((line - end + 12) / (small ? 48 : 90));
      const textX = rtl ? text.right - 43 : text.left;
      const textY = Math.max(ceiling + 3, Math.min(bottom - 46, mix(start, end - 42, read)));
      const tip = view.querySelector('.guide').getBoundingClientRect();
      const targetX = rtl ? tip.right - 44 : tip.left;
      const targetY = Math.max(top, Math.min(bottom - 45, tip.top));
      return {x: mix(textX, targetX, move), y: mix(textY, targetY, move), move};
    }
    return null;
  }

  function positionMirza(progress) {
    const target = game.hidden ? followText() : null;
    const rail = track.getBoundingClientRect();
    const rtl = document.documentElement.dir === 'rtl';
    const x = target ? target.x : rail.left + (rail.width - 44) * (rtl ? 1 - progress : progress);
    const y = target ? target.y : rail.top - 44;
    hero.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)';
    bar.classList.toggle('narrating', !!target);
    hero.classList.toggle('at-figure', target?.move === 1);
  }
  for (const {box, view} of topics) {
    const approach = () => { interacting = box; schedule(); };
    view.addEventListener('pointerdown', approach);
    view.addEventListener('focusin', approach);
  }

  function hint(stop) {
    const prompts = [
      tr('Ready? Tap me to play.', 'بزن روی من تا بازی کنیم!'),
      tr('What would you expect to see next?', 'حدست چیه؟ بعدش چی می‌بینی؟'),
      tr('Halfway! Can you think of your own example?', 'نصفش رفت! یه مثال از خودت داری؟'),
      tr('How would you check that answer?', 'چطور می‌فهمی این جواب درسته؟'),
      tr('Can you explain it to a friend?', 'حالا می‌تونی برای یه دوست تعریفش کنی؟')
    ];
    return prompts[stop];
  }
  function close() {
    game.hidden = true;
    hero.setAttribute('aria-expanded', 'false');
    bar.classList.remove('playing');
    schedule();
    if (walker) walker.setAttribute('aria-expanded', 'false');
  }
  function render() {
    frame = 0;
    const distance = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / distance));
    const remaining = Math.ceil((1 - progress) * 100 - .00001);
    if (progress !== fraction) {
      hero.classList.add('walk');
      clearTimeout(idle);
      idle = setTimeout(() => hero.classList.remove('walk'), 180);
    }
    fraction = progress;

    track.value = 100 - remaining;
    value.textContent = tr(remaining + '% left', remaining.toLocaleString('fa-IR') + '٪ مونده');
    const hidden = cover && cover.getBoundingClientRect().bottom > header.offsetHeight;
    bar.hidden = !!hidden && game.hidden;
    if (walker) {
      const rect = walker.getBoundingClientRect();
      hero.hidden = rect.top > header.offsetHeight && rect.bottom < innerHeight;
      if (!hero.hidden) bar.hidden = false;
    }
    if (!bar.hidden) positionMirza(progress);
    const stop = progress >= .99 ? 4 : Math.floor(progress * 4);
    bar.classList.toggle('near-end', progress > .5);
    if (stop !== lastStop) {
      lastStop = stop;
      hero.dataset.hint = hint(stop);
      bar.classList.toggle('talk', !hidden && !motion.matches);
      clearTimeout(silence);
      silence = setTimeout(() => bar.classList.remove('talk'), 3200);
    }
  }
  function sync() {
    close();
    lastStop = -1;
    hero.dataset.speaker = tr('Mirza', 'میرزا');
    track.setAttribute('aria-label', tr('Reading progress', 'پیشرفت مطالعه'));
    hero.setAttribute('aria-label', tr('Play with Mirza', 'بازی با میرزا'));
    select('.dismiss').setAttribute('aria-label', tr('Close', 'بستن'));
    select('[data-act=jump]').textContent = tr('Jump', 'بپر');
    select('[data-act=roll]').textContent = tr('Spin', 'بچرخ');
    select('[data-act=quiz]').textContent = tr('Spot the difference', 'فرقش رو پیدا کن');
    render();
  }
  function quiz() {
    answers.replaceChildren();
    const letters = ['A','C','G','T'];
    const choose = () => Math.floor(Math.random() * 4);
    const word = Array.from({length: 4}, () => letters[choose()]);
    const changed = choose();
    const odd = [...word];
    odd[changed] = letters[(letters.indexOf(word[changed]) + 1 + Math.floor(Math.random() * 3)) % 4];
    const target = Math.floor(Math.random() * 3);
    line.textContent = tr('Two match. Tap the odd one out.', 'دو تا مثل همن. روی اون یکی بزن.');
    for (let i = 0; i < 3; i++) {
      const option = document.createElement('button');
      option.type = 'button';
      option.textContent = (i === target ? odd : word).join('');
      option.onclick = () => {
        if (i === target) {
          option.classList.add('correct');
          line.textContent = tr('Yes! Try another round?', 'آفرین! یه دور دیگه بازی کنیم؟');
          answers.querySelectorAll('button').forEach(button => button.disabled = true);
          select('[data-act=quiz]').focus({preventScroll: true});
        } else {
          option.disabled = true;
          line.textContent = tr('Try comparing one letter at a time.', 'حرف‌ها رو یکی یکی مقایسه کن.');
        }
      };
      answers.append(option);
    }
  }
  hero.onclick = () => {
    if (!game.hidden) return close();
    bar.hidden = false;
    bar.classList.add('playing');
    game.hidden = false;
    hero.setAttribute('aria-expanded', 'true');
    if (walker) walker.setAttribute('aria-expanded', 'true');
    answers.replaceChildren();
    line.textContent = hint(lastStop);
    schedule();
    select('[data-act=jump]').focus({preventScroll: true});
  };
  game.onclick = event => {
    const action = event.target.dataset.act;
    if (!action) return;
    if (action === 'quiz') return quiz();
    answers.replaceChildren();
    const jump = action === 'jump';
    line.textContent = jump ? tr('I nearly touched the stars!', 'یه کم دیگه می‌رسیدم به ستاره‌ها!') : tr('Is my moustache straight?', 'سبیلم صافه؟');
    if (!motion.matches) (hero.hidden ? walker : hero.firstElementChild).animate(
      jump ? [{transform: 'none'}, {transform: 'translateY(-52px)'}, {transform: 'none'}]
           : [{transform: 'rotate(0)'}, {transform: 'rotate(360deg)'}],
      {duration: 660, easing: 'ease-in-out'});
  };
  if (walker) {
    walker.addEventListener('click', () => hero.onclick());
    walker.setAttribute('aria-controls', game.id);
  }
  function dismiss() {
    close();
    (hero.hidden ? walker : hero).focus({preventScroll: true});
    schedule();
  }
  select('.dismiss').onclick = dismiss;
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !game.hidden) dismiss(); });
  document.addEventListener('click', e => { if (!bar.contains(e.target) && !walker?.contains(e.target) && !game.hidden) { close(); schedule(); } });
  const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', schedule);
  addEventListener('patoq:change', sync);
  book.addEventListener('mirza:hop', () => {
    if (!motion.matches) hero.firstElementChild.animate(
      [{translate: '0 0'}, {translate: '0 -20px'}, {translate: '0 0'}], 400);
  });
  new ResizeObserver(schedule).observe(book);
  sync();
});
