// The code of a section, explained by Mirza one line at a time. Press a line: that line lights up, and he stands beside it and says what it does.
// On a small screen his words open right under the line. “Back” and “Next” walk through the lines in order.
// The words are in the explain.json of each lesson and in book/shared/: a line of code, then [English, Persian], or only Persian where the
// English is not written yet. There the English page shows the code alone. tools/check-explain.py checks them.
addEventListener('DOMContentLoaded', () => {
  'use strict';
  const blocks = [...document.querySelectorAll('.code-here .code-with-filename')].filter((e) => e.querySelector('pre > code')); if (!blocks.length) return;
  // A language without colours (Nextflow) comes as one text: give each of its lines an element of its own, like the others have
  for (const box of blocks) { const code = box.querySelector('pre > code'); if (!code.querySelector(':scope > span')) code.replaceChildren(...code.textContent.replace(/\n$/, '').split('\n').flatMap((text, i) => { const e = document.createElement('span'); e.textContent = text; return i ? ['\n', e] : [e]; })); }
  const page = (location.pathname.split('/').pop() || '').replace('.html', ''), fa = () => document.documentElement.lang === 'fa', tr = (en, f) => fa() ? f : en, WIDE = matchMedia('(min-width: 1100px) and (min-height: 561px)');
  const indent = (s) => s.search(/\S/);

  function explain(box, known) {
    const code = box.querySelector('pre > code'), pre = code.parentElement, talk = document.createElement('div'), copyOf = pre.cloneNode(false), inner = code.cloneNode(false), bar = box.querySelector('.code-with-filename-file');
    talk.className = 'talk'; talk.dataset.mirza = ''; copyOf.append(inner);
    // One element for each line. A line without words of its own, like a closing bracket, belongs to the statement that opened it
    const lines = [...code.children].filter((e) => e.matches('span')).map((e) => { const text = e.textContent.replace(/\n$/, ''), line = document.createElement('span'); line.className = 'ln'; line.append(...e.cloneNode(true).childNodes); line.querySelectorAll('a').forEach((a) => a.remove()); inner.append(line); return { line, text, say: known[text.trim()] }; });
    const told = lines.filter((q) => q.say); if (!told.length) return;
    lines.forEach((q, i) => { if (q.say || !q.text.trim()) return; let j = i - 1; while (j > 0 && !(lines[j].say && indent(lines[j].text) <= indent(q.text))) j--; if (lines[j]?.say) q.of = lines[j]; });
    const both = told.every((q) => Array.isArray(q.say)), words = (q) => Array.isArray(q.say) ? q.say : ['', q.say];
    let now = 0; const card = window.mirzaCard((d) => show(now + d, d));
    function show(i, d = 0) {
      if (i < 0 || i >= told.length) return; const hold = d ? card.nav : told[i].line, y = WIDE.matches ? 0 : hold.getBoundingClientRect().top; now = i; const q = told[i];
      for (const z of lines) z.line.classList.toggle('lit', z === q || z.of === q);
      card.tell(words(q), i, told.length); settle(); if (!WIDE.matches && y) scrollBy({ top: hold.getBoundingClientRect().top - y, behavior: 'instant' }); // what you pressed stays under your finger
    }
    function settle() { // beside the line on a wide screen, under it on a small one
      const { line } = told[now]; if (!WIDE.matches) { let last = line; for (const z of lines) if (z.of === told[now] && z.line === last.nextSibling) last = z.line; if (last.nextSibling !== card.box) last.after(card.box); card.box.style.transform = ''; if (card.nav.parentElement !== card.box) card.box.append(card.nav); return; }
      if (card.box.parentElement !== talk) talk.append(card.box); if (bar && card.nav.parentElement !== bar) bar.append(card.nav);
      const most = Math.max(0, talk.clientHeight - card.box.offsetHeight), mid = line.offsetTop + Math.min(line.offsetHeight, 28) / 2, top = Math.min(most, Math.max(0, mid - 40)); card.box.style.transform = `translateY(${top.toFixed(1)}px)`; card.box.style.setProperty('--at', `${(mid - top).toFixed(1)}px`);
    }
    inner.addEventListener('click', (e) => { const line = e.target.closest('.ln'); if (!line || String(getSelection())) return; const q = lines.find((z) => z.line === line), i = told.indexOf(q.say ? q : q.of); if (i >= 0) show(i); });
    const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'copy'; const label = (en, f) => { copy.lang = tr('en', 'fa'); copy.textContent = tr(en, f); };
    copy.onclick = async () => { try { await navigator.clipboard.writeText(lines.map((q) => q.text).join('\n') + '\n'); label('Copied ✓', 'کپی شد ✓'); } catch { label('It did not work', 'نشد'); } setTimeout(() => label('Copy the code', 'کپی کد'), 1600); };
    label('Copy the code', 'کپی کد'); (bar || talk).append(copy);
    talk.prepend(copyOf); pre.after(talk); pre.classList.add('whole'); box.classList.add('explained'); box.classList.toggle('both', both);
    show(0, 1); WIDE.addEventListener('change', settle); new ResizeObserver(() => { if (WIDE.matches && talk.offsetHeight) settle(); }).observe(talk); document.fonts?.ready.then(settle); addEventListener('patoq:change', () => { label('Copy the code', 'کپی کد'); show(now, 1); });
  }
  (async () => {
    const [ours, shared] = await Promise.all([page, 'shared'].map((n) => fetch(`${window.PATOQ_ROOT || ''}assets/explain/${n}.json`).then((r) => r.ok ? r.json() : {}).catch(() => ({})))), known = { ...shared, ...ours };
    const goal = location.hash && scrollY > 0 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null, y = goal?.getBoundingClientRect().top;
    for (const box of blocks) explain(box, known); if (goal) scrollBy(0, goal.getBoundingClientRect().top - y); // a link to the middle of the page still ends where it should
    dispatchEvent(new Event('mirza:cards'));
  })();
});
