// The code of a section. The page holds the code, and Mirza holds its explanation: press a line and he says, down on his line, what it does.
// “Line by line” begins at the first one. The words are in the explain.json of each lesson and in book/shared/: a line of code, then [English, Persian].
// tools/check-explain.py checks them.
addEventListener('DOMContentLoaded', () => {
  'use strict';
  const blocks = [...document.querySelectorAll('.code-here .code-with-filename')].filter((e) => e.querySelector('pre > code')); if (!blocks.length) return;
  const page = (location.pathname.split('/').pop() || '').replace('.html', ''), fa = () => document.documentElement.lang === 'fa', tr = (en, f) => fa() ? f : en, indent = (s) => s.search(/\S/);
  const RISK = /\brm\b|--force|\braise\b|\bexcept\b|\bexit 1\b|\bstop\(|reset --hard/; // he raises an eyebrow here
  // Every line gets an element of its own, with its line break inside, so that the text of the code stays the text of the file
  const cut = (code) => {
    if (!code.querySelector(':scope > span')) code.replaceChildren(...code.textContent.replace(/\n$/, '').split('\n').map((text) => { const e = document.createElement('span'); e.textContent = text; return e; }));
    const lines = [...code.children].filter((e) => e.matches('span')); for (const e of lines) { e.querySelectorAll('a').forEach((a) => a.remove()); e.classList.add('ln'); if (!e.textContent.endsWith('\n')) e.append('\n'); } code.replaceChildren(...lines); return lines;
  };
  function explain(box, known) {
    const code = box.querySelector('pre > code'), bar = box.querySelector('.code-with-filename-file'), lines = cut(code).map((e) => { const text = e.textContent.replace(/\n$/, ''); return { line: e, text, say: known[text.trim()] }; }); box.classList.add('explained');
    const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'copy'; const label = (en, f) => { copy.textContent = tr(en, f); };
    copy.onclick = async () => { try { await navigator.clipboard.writeText(lines.map((q) => q.text).join('\n') + '\n'); label('Copied ✓', 'کپی شد ✓'); dispatchEvent(new Event('mirza:copied')); } catch { label('It did not work', 'نشد'); } setTimeout(() => label('Copy', 'کپی'), 1600); };
    const told = lines.filter((q) => q.say), walk = document.createElement('button'); walk.type = 'button'; walk.className = 'copy walk'; if (told.length) bar?.append(walk); bar?.append(copy);
    // A line without words of its own, like a closing bracket, belongs to the statement that opened it
    lines.forEach((q, i) => { if (q.say || !q.text.trim()) return; let j = i - 1; while (j > 0 && !(lines[j].say && indent(lines[j].text) <= indent(q.text))) j--; if (lines[j]?.say) q.of = lines[j]; });
    const ready = () => fa() || told.every((q) => Array.isArray(q.say)); let now = -1; // an English page waits until the lesson has its English words
    const source = { el: box, all: told.length, words: (i) => Array.isArray(told[i].say) ? told[i].say : ['', told[i].say], feel: (i) => RISK.test(told[i].text) ? 'fret' : 'read', rect: (i) => told[i].line.getBoundingClientRect(),
      light(i) { now = i; for (const z of lines) z.line.classList.toggle('lit', z === told[i] || z.of === told[i]); }, off() { now = -1; for (const z of lines) z.line.classList.remove('lit'); } };
    code.addEventListener('click', (e) => { const line = e.target.closest('.ln'); if (!line || !ready() || String(getSelection())) return; const q = lines.find((z) => z.line === line), i = told.indexOf(q.say ? q : q.of); if (i < 0) return; if (i === now) window.mirza?.hush('read'); else window.mirza?.read(source, i); });
    walk.onclick = (e) => { window.mirza?.read(source, 0, !e.detail); };
    const change = () => { label('Copy', 'کپی'); walk.textContent = tr('Line by line', 'خط به خط'); walk.hidden = !ready(); box.classList.toggle('told', ready() && told.length > 0); }; change(); addEventListener('patoq:change', change);
  }
  (async () => {
    const [ours, shared] = await Promise.all([page, 'shared'].map((n) => fetch(`${window.PATOQ_ROOT || ''}assets/explain/${n}.json`).then((r) => r.ok ? r.json() : {}).catch(() => ({})))), known = { ...shared, ...ours };
    for (const box of blocks) explain(box, known);
  })();
});
