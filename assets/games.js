// Mirza's games. Every lesson has one of its own, at its end or behind a press on him. A reader who only wants to read never meets them.
//   The words of a game are in the mirza.json of its lesson, under "game". Its "kind" says how it is played:
//     sort    one thing at a time: which basket?          { baskets, items: [{ show, in, why }] }
//     pick    one question, one right answer, the first   { rounds: [{ ask, show, options, why }] }, "code": true for lines of code
//     order   press the pieces in the right order         { rounds: [{ ask, steps, why }] }
//     guess   pull to your guess, then see the answer     { rounds: [{ ask, from, to, answer, near, unit, why }] }
//     higher  Mirza thinks of a number and you ask        { most, tries }
//     hunt, twins: the two old games, catching letters (biology) and finding the odd strand (the first lesson)
//   "more": questions like those of pick, over the rest of the lesson. Every round says with "at" which section it trains.
//   A round that went wrong comes back at the end, so nobody leaves with a gap. Mirza walks to the flag, one step for each answer, and the end shows the whole lesson as a map.
//   After hunt and twins, which train only the eye, the questions come first and the old game is the reward.
//   PROGRESS         seals, points and records of this reader. Saved in this browser only, never sent anywhere.
//   patoqGames(api)  returns { finished, question, sealed, game, gameName }. mirza.js hands over his body, his speech bubble and a few helpers.
// Reading helps playing: three right answers at the end of a lesson earn its seal, and four seals add a life.
(() => {
  'use strict';
  const KEY = 'patoq-play', QUIZ = window.QUIZ || {}, LESSONS = window.LESSONS || Object.keys(QUIZ);

  /* ---------- What this reader has collected ---------- */
  const blank = { points: 0, seals: [], read: [], best: {} };
  const load = () => { try { return { ...blank, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { ...blank }; } };
  const change = (edit) => { const p = load(); edit(p); try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* private window: play without a memory */ } return p; };
  const add = (list, item) => { if (!list.includes(item)) list.push(item); };
  window.PROGRESS = {
    get: load, total: LESSONS.length,
    lives: () => 3 + Math.min(3, Math.floor(load().seals.length / 4)),
    beat: (game, score) => { const old = load().best[game] || 0; if (score > old) change((p) => { p.best[game] = score; }); return { top: Math.max(old, score), fresh: score > old }; },
  };

  // The rosette of the stairs of Persepolis: twelve petals. It is the seal of a finished lesson.
  window.SEAL = `<svg class="seal" viewBox="-20 -20 40 40" aria-hidden="true"><circle r="18.5" fill="none" stroke="currentColor" stroke-width="2"/>${Array.from({ length: 12 }, (_, i) => `<ellipse cy="-10" rx="2.5" ry="5.6" transform="rotate(${i * 30})" fill="currentColor"/>`).join('')}<circle r="3" fill="currentColor"/></svg>`;

  window.patoqGames = (api) => {
    const { me, hero, say, words, picks, tr, fa, num, any, clamp, mix, spin, still } = api, here = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
    const GAME = window.GAMES?.[here], L = (q) => typeof q === 'string' ? q : q?.[fa() ? 'fa' : 'en'] ?? '', gameName = () => L(GAME.name), mix_ = (list) => list.map((q) => [Math.random(), q]).sort((a, b) => a[0] - b[0]).map((q) => q[1]), cheer = (name) => { const list = window.MOMENTS?.[name] || [['', '']]; return any(list)[fa() ? 1 : 0]; };
    const pageName = (page) => { const p = window.patoq.PAGES.find((q) => q[0] === page + '.html'); return p ? p[fa() ? 2 : 1] : page; };
    const ask = (q) => { const k = fa() ? 1 : 0, all = k ? q[4] : q[2]; return { text: window.keepLatin(k ? q[3] : q[1]), right: all[0], options: [...all].sort(() => Math.random() - .5) }; };
    const button = (text, run) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = (e) => { e.stopPropagation(); run(b); }; return b; };
    // the next lesson without a seal, looking forward from this page first
    const nextLesson = () => { const p = load(), i = LESSONS.indexOf(here); return [...LESSONS.slice(i + 1), ...LESSONS.slice(0, Math.max(0, i))].find((q) => !p.seals.includes(q)) || null; };

    const P = window.patoq, note = (pitch, long = .09, kind = 'triangle') => P.sound('note', pitch, long, kind); // sound.js

    /* ---------- The seal of a lesson: three questions, no way to lose ---------- */
    let at = 0, clean = true;
    const sealed = () => load().seals.includes(here);
    const finished = () => { if (QUIZ[here]) change((p) => add(p.read, here)); }; // the reader reached the end of the page
    // The way in is a quiet line at the end of the page. Nothing opens until the reader clicks it
    function door() {
      const next = document.querySelector('.bk-next'); if (!QUIZ[here] || !next) return; next.querySelector('.bk-seal')?.remove(); const line = document.createElement('p'); line.className = 'bk-seal';
      if (sealed()) line.innerHTML = `${window.SEAL} ${tr('You have the seal of this lesson', 'مهر این درس رو داری')}`; else line.append(button(tr('Three questions for the seal of this lesson', 'سه تا سوال برای مهر این درس'), question));
      if (GAME) line.append(button(tr('A game: ', 'بازی: ') + gameName(), game)); next.insertBefore(line, next.querySelector('p'));
    }
    addEventListener('patoq:change', door); door();
    function question() {
      const q = QUIZ[here][at], { text, right, options } = ask(q); clean = true; api.tell(`${num(at + 1)}. ${text}`); api.feel('think');
      for (const option of options) picks.append(button(option, (b) => {
        if (option !== right) { clean = false; b.disabled = true; note(170, .16); api.feel('fret', 2500); api.act('no'); words.replaceChildren(tr('Not that one. ', 'این نبود. ')); const a = document.createElement('a'); a.href = '#' + q[0]; a.textContent = tr('It is in this part.', 'جوابش توی این بخشه.'); words.append(a); api.place(); return; }
        note(660); note(880, .2); api.act('hop'); change((p) => { p.points += clean ? 10 : 4; }); at++; at < 3 ? question() : stamp();
      })); api.place();
    }
    function stamp() {
      const p = change((q) => { add(q.seals, here); q.points += 50; }), more = 4 - p.seals.length % 4, next = nextLesson(); at = 0; [523, 659, 784].forEach((n, i) => setTimeout(() => note(n, .25), i * 90));
      api.tell(more === 4 ? tr('Stamped! And one more life in the game.', 'مهر شد! یه جون هم توی بازی گرفتی.') : tr(`Stamped! ${more} more and you get a life in the game.`, `مهر شد! ${num(more)} تا دیگه بگیری، یه جون توی بازی داری.`)); api.feel('glad', 6000); api.act('dance');
      const mark = document.createElement('div'); mark.className = 'stamp'; mark.innerHTML = window.SEAL; document.body.append(mark); (still ? mark.animate([{ opacity: 1 }, { opacity: 0 }], 1600) : mark.animate([{ transform: 'scale(4) rotate(-30deg)', opacity: 0 }, { transform: 'scale(1) rotate(-8deg)', opacity: 1, offset: .22 }, { transform: 'scale(1) rotate(-8deg)', opacity: 1, offset: .75 }, { transform: 'scale(.9) rotate(-8deg)', opacity: 0 }], 1900)).onfinish = () => mark.remove();
      if (next) picks.append(button(tr(`Next: ${pageName(next)}`, `بعدی: ${pageName(next)}`), () => { location.href = next + '.html'; })); if (GAME) picks.append(button(gameName(), game)); api.place(); door(); dispatchEvent(new Event('patoq:progress'));
    }

    /* ---------- Small game: one of three strands is different, and they grow longer ---------- */
    let streak = 0;
    function odd(from) {
      const long = Math.min(11, 6 + Math.floor(streak / 3)), word = Array.from({ length: long }, () => any([...'ACGT'])), i = Math.floor(Math.random() * long), k = Math.floor(Math.random() * 3), other = [...word]; other[i] = any([...'ACGT'].filter((q) => q !== word[i]));
      api.tell(streak ? tr(`${streak} in a row. Tap the odd one.`, `${num(streak)} تا پشت سر هم. اون یکی کدومه؟`) : tr('Two are twins. Tap the third.', 'دوتاشون دوقلوان. بزن روی اون یکی.'), 0, from);
      for (let n = 0; n < 3; n++) {
        const mine = n === k ? other : word, b = button(mine.join(''), () => {
          if (n !== k) { streak = 0; b.disabled = true; note(170, .16); words.textContent = tr('Not that one. Go letter by letter.', 'این نبود. حرف به حرف نگاه کن.'); return; }
          streak++; note(500 + streak * 30); const { top, fresh } = window.PROGRESS.beat('twins', streak); b.innerHTML = mine.map((q, z) => z === i ? `<mark>${q}</mark>` : q).join('');
          words.textContent = streak < 3 ? tr('Good eye! That is a mutation.', 'چه چشمی داری! به این می‌گن جهش.') : fresh ? tr(`Record: ${streak} in a row!`, `رکورد: ${num(streak)} تا پشت سر هم!`) : tr(`Your record is ${top}.`, `رکوردت ${num(top)} تاست.`); setTimeout(() => { if (b.isConnected) odd(from); }, 1100);
        }); b.className = 'strand'; picks.append(b);
      } const shut = button('×', () => api.calm()); shut.className = 'shut'; shut.setAttribute('aria-label', tr('Close', 'بستن')); picks.append(shut); api.place();
    }

    /* ---------- Big game: catch the right letter, level after level ----------
       partner: what to catch for the letter over Mirza's head. sun: UV light falls too. codon: write a word of three letters. */
    const DNA = { A: 'T', T: 'A', G: 'C', C: 'G' }, RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };
    const LEVELS = [
      { partner: DNA, name: ['Copy the DNA', 'دی‌ان‌ای رو کپی کن'], rule: ['Catch the partner: A with T, G with C.', 'جفتش رو بگیر: A با T و G با C.'] },
      { partner: RNA, name: ['Now make RNA', 'حالا آران‌ای بساز'], rule: ['In RNA there is no T. A pairs with U.', 'آران‌ای T نداره. A با U جفت می‌شه.'] },
      { partner: DNA, sun: true, name: ['Sunlight', 'زیر آفتاب'], rule: ['UV light breaks DNA. Keep away from the suns.', 'نور UV دی‌ان‌ای رو می‌شکنه. به خورشیدها نخور.'] },
      { codon: true, sun: true, name: ['Write the protein', 'پروتئین رو بنویس'], rule: ['Three letters call one block. Catch them in order.', 'سه حرف یه بلوک رو صدا می‌زنن. به ترتیب بگیرشون.'] },
    ];
    const CODONS = [['AUG', 'Met'], ['GUG', 'Val'], ['CAU', 'His'], ['CUG', 'Leu'], ['ACU', 'Thr'], ['CCU', 'Pro'], ['GAG', 'Glu'], ['UUU', 'Phe'], ['UGG', 'Trp']], NEED = 9, BASES = { dna: [...'ACGT'], rna: [...'ACGU'] };

    function hunt() {
      P.load('quiz').catch(() => { /* no net: he asks about this lesson only */ }); // between two levels he asks from every lesson. A page itself knows only its own questions
      api.calm(); const box = document.createElement('div'), html = document.documentElement, keys = {}; box.className = 'hunt'; box.dir = fa() ? 'rtl' : 'ltr'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', tr('Catch the letters', 'شکار حرف‌ها'));
      box.innerHTML = '<p class="rule" role="status"></p><div class="hud"><b class="score"></b><span class="combo" dir="ltr"></span><span class="hearts"></span></div><div class="tools"><button type="button" class="sound"></button><button type="button" class="out"></button></div><div class="ladder" dir="ltr"></div>'; document.body.append(box); html.classList.add('hunting');
      const $ = (q) => box.querySelector(q), rule = $('.rule'), ladder = $('.ladder'); let run = true, pause = true, was = performance.now(), score = 0, shown = 0, lives = window.PROGRESS.lives(), level = 0, caught = 0, chain = 0, frenzy = 0, next = .3, want = 'A', word = null, letter = 0, aim = 0, hurt = 0; const drops = [], asked = new Set(), toRead = new Set();
      const L = () => LEVELS[level % LEVELS.length], times = () => (1 + Math.min(4, Math.floor(chain / 4))) * (frenzy > 0 ? 2 : 1), goal = () => word ? word[0][letter] : L().partner[want];
      const { W, size } = api.room(); me.game = true; me.fall = null; me.x = clamp(me.x || W / 2, size, W - size); me.y = api.room().floor; aim = me.x; hero.hidden = false; hero.classList.add('playing'); api.hide();
      const sign = () => { $('.sound').textContent = P.choice('sound') === 'on' ? tr('Sound: on', 'صدا: روشن') : tr('Sound: off', 'صدا: خاموش'); }; sign(); $('.out').textContent = tr('Close', 'بستن');
      const pick = () => { if (L().codon) { if (!word || letter > 2) { word = any(CODONS); letter = 0; } hero.dataset.base = word[0][letter]; rule.innerHTML = `<b dir="ltr">${[...word[0]].map((q, i) => i < letter ? `<s>${q}</s>` : q).join(' ')}</b> ${word[1]}`; } else { word = null; want = any(BASES.dna); hero.dataset.base = want; } };
      const hud = () => { $('.score').textContent = num(score); $('.combo').textContent = times() > 1 ? `×${num(times())}` : ''; $('.hearts').textContent = '●'.repeat(lives); box.classList.toggle('frenzy', frenzy > 0); };
      const float = (text, x, y, kind = '') => { const e = document.createElement('em'); e.className = kind; e.textContent = text; e.style.left = clamp(x, 40, api.room().W - 40) + 'px'; e.style.top = y + 'px'; box.append(e); e.animate(still ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: 'translate(-50%,0) scale(.7)', opacity: 1 }, { transform: 'translate(-50%,-70px) scale(1.15)', opacity: 0 }], { duration: 850, easing: 'ease-out' }).onfinish = () => e.remove(); };
      const burst = (x, y, color) => { if (still) return; for (let i = 0; i < 8; i++) { const e = document.createElement('u'), a = i * .785 + Math.random(); e.style.cssText = `left:${x}px;top:${y}px;background:${color}`; box.append(e); e.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * 58}px,${Math.sin(a) * 58}px) scale(.2)`, opacity: 0 }], { duration: 480, easing: 'ease-out' }).onfinish = () => e.remove(); } };
      const clear = () => { drops.forEach((d) => d.el.remove()); drops.length = 0; };
      const panel = (title, text, buttons) => { pause = true; clear(); $('.plate')?.remove(); const card = document.createElement('div'), h = document.createElement('h2'), t = document.createElement('p'), row = document.createElement('div'); card.className = 'plate'; h.textContent = title; t.append(...[text].flat()); row.append(...buttons); card.append(h, t, row); box.append(card); buttons[0]?.focus(); return card; };
      const start = () => { $('.plate')?.remove(); caught = 0; next = .35; word = null; rule.textContent = L().rule[fa() ? 1 : 0]; pick(); if (L().codon) float(L().rule[fa() ? 1 : 0], api.room().W / 2, api.room().H * .45, 'long'); hud(); pause = false; was = performance.now(); };
      const announce = () => panel(tr(`Level ${level + 1}: ${L().name[0]}`, `مرحله ${num(level + 1)}: ${L().name[1]}`), L().rule[fa() ? 1 : 0], [button(tr('Go!', 'بزن بریم!'), start)]);
      const out = () => { run = false; box.remove(); html.classList.remove('hunting'); hero.classList.remove('playing'); delete hero.dataset.base; me.game = false; removeEventListener('keydown', down, true); removeEventListener('keyup', up, true); api.wake(); };

      /* Between two levels: one question from a lesson, best from one already read */
      function gate() {
        const p = load(), all = Object.keys(window.QUIZ).flatMap((page) => window.QUIZ[page].map((q) => ({ page, q }))).filter((z) => !asked.has(z.q)), known = all.filter((z) => z.page === here || p.read.includes(z.page)), z = any(known.length ? known : all); level++; if (!z) return announce();
        asked.add(z.q); const { text, right, options } = ask(z.q), card = panel(tr('One question for a life', 'یه سوال، یه جون'), text, options.map((option) => button(option, (b) => {
          const ok = option === right; for (const e of card.querySelectorAll('button')) { e.disabled = true; if (e.textContent === right) e.classList.add('right'); } if (ok) { lives = Math.min(6, lives + 1); score += 100 * level; change((q) => { q.points += 5; }); note(660); note(990, .25); } else { b.classList.add('wrong'); toRead.add(z.page + '.html#' + z.q[0]); note(170, .2); }
          hud(); card.querySelector('p').textContent = ok ? tr('Right! One more life.', 'درسته! یه جون گرفتی.') : tr(`The answer is in “${pageName(z.page)}”. I will keep the link for you.`, `جوابش توی درس «${pageName(z.page)}» هست. لینکش رو برات نگه می‌دارم.`); const go = button(tr('Next level', 'مرحله بعد'), announce); go.className = 'main'; card.append(go); go.focus();
        }))); card.classList.add('ask');
      }
      function end() {
        const { top, fresh } = window.PROGRESS.beat('hunt', score); change((p) => { p.points += Math.floor(score / 100); }); dispatchEvent(new Event('patoq:progress')); hero.dataset.base = '?';
        const link = (href, text) => { const a = document.createElement('a'); a.href = href; a.textContent = text; return a; }, lesson = nextLesson(), lines = [fresh ? tr('Your best so far!', 'بهترین رکوردت تا حالا!') : tr(`Your record is ${top}.`, `رکوردت ${num(top)} تاست.`)];
        if (toRead.size) { const to = [...toRead].pop(); lines.push(' ', link(to, tr('Find the answer you missed', 'جوابی رو که نگفتی پیدا کن'))); } else if (lesson) lines.push(' ', link(lesson + '.html', tr(`Read “${pageName(lesson)}” and win its seal`, `«${pageName(lesson)}» رو بخون و مهرش رو بگیر`))); lines.push(document.createElement('br'), tr('Every four seals give you a life.', 'هر چهار تا مهر یه جون بهت می‌ده.'));
        panel(tr(`${score} points, level ${level + 1}`, `${num(score)} امتیاز، مرحله ${num(level + 1)}`), lines, [button(tr('Once more', 'یه بار دیگه'), () => { out(); hunt(); })]); [392, 330, 262].forEach((n, i) => setTimeout(() => note(n, .2), i * 110));
      }

      function hit(d) {
        const { floor } = api.room();
        if (d.kind === 'repair') { lives = Math.min(6, lives + 1); float(tr('Repaired!', 'ترمیم شد!'), d.x, floor - 90); burst(d.x, d.y, 'var(--gold)'); note(880, .2); hud(); return; }
        if (d.kind === 'sun' || (frenzy <= 0 && d.ch !== goal())) { lives--; chain = 0; frenzy = 0; hurt = 1; float(d.kind === 'sun' ? tr('Broken!', 'شکست!') : tr('Mutation!', 'جهش!'), d.x, floor - 90, 'bad'); note(150, .22, 'sawtooth'); spin(hero.firstChild, [{ transform: 'none' }, { transform: 'rotate(-15deg)' }, { transform: 'rotate(15deg)' }, { transform: 'none' }], 300); if (!still) box.animate([{ translate: '0' }, { translate: '-7px 3px' }, { translate: '6px -3px' }, { translate: '0' }], 180); if (lives < 1) end(); hud(); return; }
        chain++; caught++; const won = 10 * times(); score += won; float('+' + num(won), d.x, floor - 90); burst(d.x, d.y, getComputedStyle(d.el).backgroundColor); note(420 + Math.min(chain, 20) * 32); spin(hero.firstChild, [{ transform: 'none' }, { transform: 'translateY(-16px)' }, { transform: 'none' }], 220);
        const left = word ? d.ch : want; ladder.insertAdjacentHTML('beforeend', `<span><b data-b="${left}">${left}</b>${word ? '' : `<b data-b="${d.ch}">${d.ch}</b>`}</span>`); if (ladder.children.length > (api.room().W < 700 ? 9 : 18)) ladder.firstChild.remove();
        if (chain % 12 === 0) { frenzy = 6; float(tr('Turbo! Catch everything!', 'توربو! همه رو بگیر!'), api.room().W / 2, api.room().H * .4, 'long'); note(1047, .3); }
        if (word) letter++; if (caught >= NEED) { hud(); return gate(); } pick(); hud();
      }
      const spawn = () => {
        const { W } = api.room(), luck = Math.random(), kind = luck < .02 && lives < 6 ? 'repair' : L().sun && luck < .2 && frenzy <= 0 ? 'sun' : '', el = document.createElement('i'), pool = word || L().partner === RNA ? BASES.rna : BASES.dna, ch = kind ? '' : Math.random() < .45 ? goal() : any(pool);
        el.textContent = kind === 'sun' ? 'UV' : kind ? '+' : ch; el.dataset.b = kind || ch; box.append(el); drops.push({ el, ch, kind, x: mix(34, W - 34, Math.random()), y: 70, v: 150 + level * 26 + caught * 7 + Math.random() * 60 });
      };
      const go = (now) => {
        if (!run) return; const dt = Math.min(.05, (now - was) / 1000), { W, floor, size } = api.room(); was = now; me.y = floor;
        if (keys.ArrowLeft) aim = Math.min(aim, me.x) - 660 * dt; if (keys.ArrowRight) aim = Math.max(aim, me.x) + 660 * dt; aim = clamp(aim, size / 2, W - size / 2); const x0 = me.x; me.x += (aim - me.x) * (1 - Math.exp(-dt * 14)); const dx = me.x - x0; if (Math.abs(dx) > .4) me.face = Math.sign(dx); me.step += Math.abs(dx) * .075; api.pose(Math.abs(dx) > .3, false);
        if (!pause) {
          if (frenzy > 0) { frenzy -= dt; if (frenzy <= 0) hud(); } next -= dt; if (next < 0) { next = Math.max(.24, (.9 - level * .07 - caught * .02) * (frenzy > 0 ? .4 : 1)); spawn(); }
          for (const d of [...drops]) { if (pause) break; d.y += d.v * dt; d.el.style.transform = `translate(${(d.x - 21).toFixed(1)}px,${(d.y - 21).toFixed(1)}px)`; const near = d.y > floor - size * 1.15 && d.y < floor - 8 && Math.abs(d.x - me.x) < size * .78; if (!near && d.y < floor - 18) continue; d.el.remove(); drops.splice(drops.indexOf(d), 1); if (near) hit(d); }
        } requestAnimationFrame(go);
      };
      const down = (e) => { if (e.key === 'Escape') { e.preventDefault(); out(); } else if (/^Arrow(Left|Right)$/.test(e.key) && !pause) { keys[e.key] = 1; e.preventDefault(); } }, up = (e) => { delete keys[e.key]; };
      addEventListener('keydown', down, true); addEventListener('keyup', up, true); for (const n of ['pointermove', 'pointerdown']) box.addEventListener(n, (e) => { aim = e.clientX; });
      $('.out').onclick = out; $('.sound').onclick = () => { P.choose('sound', P.choice('sound') === 'on' ? 'off' : 'on'); sign(); }; hud(); announce(); requestAnimationFrame(go);
    }

    /* ---------- The game of this lesson ---------- */
    const play_ = () => { api.calm(); if (GAME.kind === 'hunt') hunt(); else { streak = 0; odd(); } }, eye = GAME && ['hunt', 'twins'].includes(GAME.kind);
    function game() { api.calm(); if (eye && !GAME.more) play_(); else board(); }
    // One table for all of them. The question stands on it, Mirza stands on his line below and answers what you do
    function board() {
      const html = document.documentElement, box = document.createElement('div'), old = document.activeElement; box.className = 'game'; box.dir = fa() ? 'rtl' : 'ltr'; box.lang = window.patoq.lang; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', gameName());
      box.innerHTML = '<div class="g-top"><b></b><span class="g-count"></span><button type="button" class="g-out">×</button></div><div class="g-table"><p class="g-ask"></p><div class="g-play"></div></div>'; const $ = (q) => box.querySelector(q), ask_ = $('.g-ask'), play = $('.g-play'); $('.g-top b').textContent = gameName(); $('.g-out').setAttribute('aria-label', tr('Close', 'بستن'));
      document.body.append(box); html.classList.add('hunting'); hero.classList.add('playing'); me.game = true; me.fall = null; const say_ = (text, ms = 0) => api.tell(text, ms);
      const out = () => { box.remove(); html.classList.remove('hunting'); hero.classList.remove('playing'); me.game = false; removeEventListener('keydown', esc, true); api.feel(''); api.calm(); api.wake(); old?.focus?.({ preventScroll: true }); }, esc = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); out(); } }; addEventListener('keydown', esc, true); $('.g-out').onclick = out;
      // His own rounds and the questions over the rest of the lesson take turns
      const deck = () => { const own = eye ? [] : GAME.kind === 'sort' ? mix_(GAME.items) : [...GAME.rounds || [{ at: 'search', kind: GAME.kind }]], more = mix_(GAME.more || []).map((q) => ({ ...q, kind: 'pick', code: Array.isArray(q.options) })), out = []; while (own.length || more.length) out.push(...own.splice(0, own.length > more.length ? 2 : 1), ...more.splice(0, more.length > own.length ? 2 : 1)); return out; };
      let all = deck(), parts = all.length, late = [], i = 0, right = 0, run = 0, first = true; const now = () => all[i], codey = () => now()?.code ?? (GAME.code && now()?.kind !== 'pick' || false);
      const words_ = (text) => codey() ? [text] : api.rich(text), put = (text, run, cls = '') => { const b = button('', run); b.className = cls; b.append(...words_(text)); return b; }, count = () => { $('.g-count').textContent = (parts < 2 ? '' : i < parts ? tr(`${i + 1} of ${parts}`, `${num(i + 1)} از ${num(parts)}`) : tr(`Once more: ${all.length - i}`, `یه بار دیگه: ${num(all.length - i)}`)) + (run > 1 ? `  ×${num(run)}` : ''); };
      const good = (why) => {
        if (first) { if (i < parts) right++; now().state ??= 'yes'; run++; } note(620 + Math.min(run, 9) * 40); note(860 + Math.min(run, 9) * 50, .2); api.feel('glad', 2600); const hot = first && run && run % 3 === 0; api.act(hot ? 'dance' : first ? 'cheer' : 'hop'); if (hot) api.flurry(); api.walk((i + 1) / all.length); count();
        say_([cheer(hot ? 'streak' : 'right'), L(why)].filter(Boolean).join(' '));
      }, bad = (hint) => { // the first wrong answer sends the round to the end once more, and says where the answer lives
        if (first && i < parts * 2) late.push(now()); first = false; run = 0; now().state = 'late'; count(); note(170, .16); api.feel('think', 3200); api.act('no'); say_(hint || (now().at ? cheer('hint').replace('{at}', now().at) : cheer('wrong'))); words.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', out));
      };
      const next = () => { const b = put(i + 1 < all.length || late.length ? tr('Next', 'بعدی') : tr('Finish', 'تمام'), () => { i++; if (i >= all.length && late.length) { all.push(...late); late = []; say_(cheer('again')); deal(true); return; } i < all.length ? deal() : end(); }, 'g-next'); play.append(b); b.focus({ preventScroll: true }); };
      const KINDS = {
        sort(q) { ask_.textContent = L(GAME.ask); const thing = document.createElement('p'); thing.className = 'g-thing' + (codey() ? ' code' : ''); thing.textContent = L(q.show); const row = document.createElement('div'); row.className = 'g-baskets'; GAME.baskets.forEach((name, k) => row.append(put(L(name), (b) => { if (k !== q.in) { b.disabled = true; bad(); return; } for (const e of row.children) e.disabled = true; b.classList.add('yes'); good(q.why); next(); }))); play.append(thing, row); },
        pick(q) { ask_.textContent = L(q.ask); if (q.show) { const thing = document.createElement('p'); thing.className = 'g-thing code'; thing.textContent = q.show; play.append(thing); } const row = document.createElement('div'), list = Array.isArray(q.options) ? q.options : q.options[fa() ? 'fa' : 'en'], yes = list[0]; row.className = 'g-options' + (codey() ? ' code' : ''); for (const text of q.fixed ? [...list].sort() : mix_(list)) row.append(put(text, (b) => { if (text !== yes) { b.disabled = true; bad(); return; } for (const e of row.children) e.disabled = true; b.classList.add('yes'); good(q.why); next(); })); play.append(row); },
        order(q) { ask_.textContent = L(q.ask); const line = document.createElement('ol'), row = document.createElement('div'), list = Array.isArray(q.steps) ? q.steps : q.steps[fa() ? 'fa' : 'en']; line.className = 'g-line' + (codey() ? ' code' : ''); row.className = 'g-options' + (codey() ? ' code' : ''); let at_ = 0; let deck = mix_(list); if (deck.join() === list.join()) deck.reverse(); for (const text of deck) row.append(put(text, (b) => { if (text !== list[at_]) { bad(first ? '' : cheer('wrong')); if (!still) b.animate([{ transform: 'none' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 220); return; } note(420 + at_ * 60); at_++; const li = document.createElement('li'); li.append(...words_(text)); line.append(li); b.remove(); api.act('hop'); if (at_ === list.length) { good(q.why); next(); } })); play.append(line, row); },
        guess(q) { ask_.textContent = L(q.ask); const row = document.createElement('div'), pull = document.createElement('input'), out_ = document.createElement('output'), unit = L(q.unit); row.className = 'g-guess'; pull.type = 'range'; pull.min = q.from; pull.max = q.to; pull.step = q.step || 1; pull.value = Math.round((+q.from + +q.to) / 2); pull.setAttribute('aria-label', L(q.ask)); const show = () => { out_.textContent = `${num(+pull.value)} ${unit}`; }; pull.oninput = show; show(); const go = put(tr('This is my guess', 'حدسم اینه'), () => { const off = Math.abs(pull.value - q.answer); pull.disabled = true; go.remove(); const truth = document.createElement('p'); truth.className = 'g-truth'; truth.textContent = tr(`It is ${q.answer} ${unit}`, `جوابش: ${num(q.answer)} ${unit}`); row.append(truth); if (off > q.near) { bad(cheer('far') + ' ' + L(q.why)); } else good(q.why); next(); }, 'g-next'); row.append(out_, pull, go); play.append(row); },
        higher() { const secret = 1 + Math.floor(Math.random() * GAME.most), form = document.createElement('form'), field = document.createElement('input'), log = document.createElement('p'); let low = 1, high = GAME.most, used = 0; ask_.textContent = L(GAME.ask); form.className = 'g-guess'; field.type = 'number'; field.inputMode = 'numeric'; field.min = 1; field.max = GAME.most; field.setAttribute('aria-label', L(GAME.ask)); log.className = 'g-thing'; const range = () => { log.textContent = tr(`between ${low} and ${high}`, `بین ${num(low)} و ${num(high)}`); $('.g-count').textContent = tr(`${GAME.tries - used} questions left`, `${num(GAME.tries - used)} سوال مونده`); }; range(); const go = document.createElement('button'); go.className = 'g-next'; go.textContent = tr('Ask', 'بپرس'); form.append(log, field, go); play.append(form); field.focus({ preventScroll: true });
          form.onsubmit = (e) => { e.preventDefault(); const v = Math.round(+field.value); if (!v || v < 1 || v > GAME.most) return; used++; field.value = ''; if (v === secret) { go.remove(); field.remove(); log.textContent = num(secret); if (used > GAME.tries) first = false; good(GAME.why); next(); return; } if (v < secret) low = Math.max(low, v + 1); else high = Math.min(high, v - 1); range(); const wild = v < low - 1 || v > high + 1; if (used >= GAME.tries) { go.remove(); field.remove(); log.textContent = num(secret); first = false; run = 0; now().state = 'late'; api.feel('fret', 3000); say_(L(GAME.lost)); next(); return; } note(300); api.act('hop'); say_(wild ? tr('We knew that already!', 'این رو که می‌دونستیم!') : v < secret ? tr('Higher!', 'بیشتر!') : tr('Lower!', 'کمتر!')); field.focus({ preventScroll: true }); }; },
      };
      function deal(quiet) { first = true; count(); play.replaceChildren(); KINDS[now().kind || GAME.kind](now()); if (!i) { api.walk(0); say_(L(GAME.start)); } else if (quiet !== true) api.calm(); }
      // The end is a map of the lesson: what you knew at once, and what you know since a minute
      function end() {
        window.PROGRESS.beat('own-' + here, right); change((p) => { p.points += right * 2; }); dispatchEvent(new Event('patoq:progress')); $('.g-count').textContent = ''; api.walk(1); ask_.textContent = tr(`${right} of ${parts} at the first try. This is what you trained:`, `${num(right)} تا از ${num(parts)} تا، بار اول درست. این‌ها رو تمرین کردی:`); play.replaceChildren();
        const map = document.createElement('ul'), row = document.createElement('div'), to = nextLesson(), seen = {}; map.className = 'g-map'; row.className = 'g-options'; for (const q of all) if (q.at) seen[q.at] = seen[q.at] === 'late' || q.state === 'late' ? 'late' : 'yes';
        const spots = Object.keys(seen).map((id) => [id, document.getElementById(id)]).filter(([, e]) => e).sort((a, b) => a[1].compareDocumentPosition(b[1]) & 4 ? -1 : 1);
        for (const [id, e] of spots) { const li = document.createElement('li'), a = document.createElement('a'); a.href = '#' + id; a.textContent = (e.matches('h2') ? e : e.querySelector('h2'))?.innerText.trim() || id; a.onclick = out; li.className = seen[id]; li.append(a); if (seen[id] === 'late') { const s = document.createElement('small'); s.textContent = tr('read it once more', 'یه بار دیگه بخونش'); li.append(s); } map.append(li); }
        if (eye) row.append(put(tr('Your prize: ', 'جایزه‌ات: ') + gameName(), () => { out(); play_(); }, 'g-next'));
        row.append(put(tr('Once more', 'یه بار دیگه'), () => { all = deck(); parts = all.length; late = []; i = right = run = 0; deal(); })); if (!sealed() && QUIZ[here]) row.append(put(tr('Three questions for the seal', 'سه تا سوال برای مهر'), () => { out(); question(); })); if (to) row.append(put(tr(`Next: ${pageName(to)}`, `بعدی: ${pageName(to)}`), () => { location.href = to + '.html'; })); play.append(map, row); row.firstChild.focus({ preventScroll: true });
        api.feel('glad', 6000); api.act('dance'); api.flurry(); say_(right === parts ? cheer('won') : L(GAME.end) || cheer('won'));
      }
      requestAnimationFrame(deal);
    }
    return { finished, question, sealed, game: GAME ? game : null, gameName };
  };
})();
