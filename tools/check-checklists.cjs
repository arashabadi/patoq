// node tools/check-checklists.cjs : does every section have a briefing, and does the English keep the main STE100 writing rules?
// It reads the book as tools/assemble.py puts it together in .build. It cannot check the official dictionary, which is not part of this repository.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '.build'); global.window = {}; eval(fs.readFileSync(path.join(root, 'assets/brief.js'), 'utf8'));
const { any, ...pages } = window.BRIEF; let count = 0, faults = 0; const fault = (...a) => { faults++; console.log(...a); };
// words that end in -ing but are nouns, or names such as “coding agent” and the variable “greeting”
const NOT_VERBS = /^(meaning|warning|coding|greeting|during|string|thing|nothing|something|anything|everything|bring|ring|spring|sequencing|following|spelling|staging)$/i;
for (const [page, parts] of [['any', any], ...Object.entries(pages)]) for (const [id, [en, fa]] of Object.entries(parts)) {
  count++; const place = `${page}#${id}:`; if (en.length !== 3 || fa.length !== 3) fault(place, 'needs three lines in each language');
  en.forEach((line, i) => { for (const s of line.split(/(?<=[.?!])\s+(?=[A-Z“-])/)) { const words = s.split(/\s+/).length, limit = i === 1 ? 20 : 25; if (words > limit) fault(place, words, 'words:', s); }
    for (const w of line.match(/[A-Za-z’']+/g) || []) { if (/(n’t|n't|’re|’ll|’ve)$/.test(w)) fault(place, 'contraction:', w); if (/ing$/i.test(w) && !NOT_VERBS.test(w)) fault(place, '-ing form:', w); } });
  if (/[\u064B-\u0652]/.test(fa.join(''))) fault(place, 'vowel marks in Persian');
}
const ALWAYS = new Set(Object.keys(any));
for (const [page, parts] of Object.entries(pages)) { if (parts.page) continue; const text = fs.readFileSync(path.join(root, page + '.qmd'), 'utf8'), ids = [...text.matchAll(/^## .*\{#([\w-]+)[^}]*\}\s*$/gm)].map((m) => m[1]); for (const id of ids) if (!parts[id] && !ALWAYS.has(id)) fault(page, 'has no briefing for', id); for (const id of Object.keys(parts)) if (!ids.includes(id)) fault(page, 'briefing without a section:', id); }
console.log(`${count} briefings, ${faults} faults`); process.exit(faults ? 1 : 0);
