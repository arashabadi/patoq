// The code of a section, explained piece by piece. In the Persian book every piece of code that belongs together stands beside Mirza's
// words for it (above it on a small screen). It is all on the page from the start: nothing moves or loads while you scroll.
// The words are in the explain.json of each lesson and in book/shared/: a line of code, then what it does. tools/check-explain.py checks them.
addEventListener('DOMContentLoaded', () => {
  'use strict';
  const blocks = [...document.querySelectorAll('.code-here .code-with-filename')].filter((e) => e.querySelector('pre > code')); if (!blocks.length) return;
  // A language without colours (Nextflow) comes as one text: give each of its lines an element of its own, like the others have
  for (const box of blocks) { const code = box.querySelector('pre > code'); if (!code.querySelector(':scope > span')) code.replaceChildren(...code.textContent.replace(/\n$/, '').split('\n').flatMap((text, i) => { const e = document.createElement('span'); e.textContent = text; return i ? ['\n', e] : [e]; })); }
  const page = (location.pathname.split('/').pop() || '').replace('.html', ''), fa = () => document.documentElement.lang === 'fa'; let done = false;
  const indent = (s) => s.search(/\S/), closes = (s) => /^\s*([)\]}]|done|fi|EOF|esac|"""|''')/.test(s);
  // A piece ends at an empty line. A long one also ends where a new statement begins
  function pieces(lines) {
    const out = [[]]; for (const e of lines) { const text = e.textContent.replace(/\n$/, ''), now = out.at(-1); if (!text.trim()) { if (now.length) out.push([]); continue; } if (now.length >= 5 && indent(text) === 0 && !closes(text)) out.push([]); out.at(-1).push([e, text]); }
    return out.filter((q) => q.length);
  }
  function explain(box, known) {
    const code = box.querySelector('pre > code'), pre = code.closest('pre'), home = pre.parentElement, talk = document.createElement('div'); talk.className = 'talk';
    const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'copy'; copy.lang = 'fa'; copy.textContent = 'کپی کد'; copy.onclick = async () => { try { await navigator.clipboard.writeText([...code.children].map((e) => e.textContent.replace(/\n$/, '')).join('\n') + '\n'); copy.textContent = 'کپی شد ✓'; } catch { copy.textContent = 'نشد'; } setTimeout(() => { copy.textContent = 'کپی کد'; }, 1600); }; const bar = box.querySelector('.code-with-filename-file') || talk; bar.append(copy);
    for (const piece of pieces([...code.children].filter((e) => e.matches('span')))) {
      const row = document.createElement('div'), p = pre.cloneNode(false), c = code.cloneNode(false), tell = document.createElement('p'); row.className = 'piece'; tell.className = 'tell'; tell.lang = 'fa'; tell.dir = 'rtl'; let last = '';
      piece.forEach(([e, text], i) => {
        const line = e.cloneNode(true); line.removeAttribute('id'); line.querySelectorAll('a').forEach((a) => a.remove()); if (i) c.append('\n'); c.append(line);
        const say = known[text.trim()]; if (say && say !== last) { const s = document.createElement('span'); s.textContent = window.keepLatin(say); tell.append(tell.childNodes.length ? ' ' : '', s); last = say; } const mine = tell.lastElementChild; // a line without words of its own belongs to the sentence before it
        if (mine) { (mine.lines ??= []).push(line); line.say = mine; }
      });
      p.append(c); row.append(tell, p); talk.append(row);
    }
    // Press a line, or a sentence: the two that belong together light up
    talk.addEventListener('click', (e) => { const line = e.target.closest('code > span'), say = line ? line.say : e.target.closest('.tell > span'); talk.querySelectorAll('.lit').forEach((q) => q.classList.remove('lit')); if (!say || String(getSelection())) return; say.classList.add('lit'); say.lines.forEach((q) => q.classList.add('lit')); });
    home.classList.add('explained'); pre.after(talk); pre.classList.add('whole');
  }
  async function build() {
    if (done || !fa()) return; done = true;
    const [ours, shared] = await Promise.all([page, 'shared'].map((n) => fetch(`${window.PATOQ_ROOT || ''}assets/explain/${n}.json`).then((r) => r.ok ? r.json() : {}).catch(() => ({})))), known = { ...shared, ...ours };
    const goal = location.hash && scrollY > 0 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null, y = goal?.getBoundingClientRect().top;
    for (const box of blocks) explain(box, known); if (goal) scrollBy(0, goal.getBoundingClientRect().top - y); // a link to the middle of the page still ends where it should
  }
  build(); addEventListener('patoq:change', build);
});
