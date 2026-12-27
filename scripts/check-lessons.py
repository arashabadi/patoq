#!/usr/bin/env python3
"""Does every lesson keep the shape that CONTRIBUTING.md describes?

    python3 scripts/check-lessons.py

It reads only text, so it takes a second and needs nothing but Python. It finds
  - a section with a picture or a terminal, but without code behind it (or a reason in NO_CODE),
  - a lesson without an experiment (try.json), and an experiment whose line is not in the code or whose words are missing,
  - code that we can run but that has no saved output,
  - a note of Mirza (assets/simple.js) without its section, or one that is too long,
  - text in only one language, and Persian with vowel marks,
  - a path, a name or a key from somebody's computer.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
code = __import__('sync-code')
# Sections that tell a story or explain a choice. There is nothing to run in them
NO_CODE = {'your-place', 'the-story', 'the-language', 'four-friends', 'a-way-to-work'}
MARKS = re.compile('[\u064b-\u0652\u0654\u0670]')
PRIVATE = re.compile(r'/Users/\w|/home/(?!mirza\b)[a-z]\w+/|C:\\Users|gh[pousr]_\w{20}|sk-[A-Za-z0-9]{20}|AKIA[A-Z0-9]{12}|-----BEGIN [A-Z ]*PRIVATE KEY'
                     r'|(?<![\w.])(?!git@|mirza@example|you@example|name@)[\w.+-]+@[\w-]+\.(?:com|edu|org|net|ir)\b|t\.me/(?!SharifiZarchiCourses)\w+')
NOTE, WORDS = 170, 3  # signs in the plain sentence of a note, and texts of an experiment
faults = []


def fault(where, what):
    faults.append(f'{where}: {what}')


def sections(text):
    """The sections with a picture or a terminal, and how many steps each has"""
    found, box, now, inside = {}, None, None, False
    for line in text.split('\n'):
        inside ^= line.startswith('```')
        if inside:
            continue
        if re.match(r'^:{3,}\s*\{\.(scene|bench)', line):
            box = line.split(' ')[0]
        elif box and line.strip() == box:
            box = now = None
        elif box and re.match(r'^:{3,}\s*\{\.step', line) and now:
            found[now] += 1
        head = re.match(r'^## .*\{#([\w-]+)\}', line)
        if head and box:
            now = head[1]
            found[now] = 0
    return found


notes = {}
for m in re.finditer(r"^  '([\w-]+)': \{\n(.*?)^  \},", (ROOT / 'assets' / 'simple.js').read_text(), re.M | re.S):
    notes[m[1]] = {k: json.loads(v) for k, v in re.findall(r"^    '([\w+-]+)': (\[.*\]),$", m[2], re.M)}

lessons = sorted(p.name for p in (ROOT / 'lessons').iterdir() if p.is_dir())
for page in lessons:
    text, folder = (ROOT / f'{page}.qmd').read_text(), ROOT / 'lessons' / page
    parts, files = sections(text), code.lesson_files(page)
    for name in parts:
        if f'<!-- code of {name}: end -->' not in text and name not in NO_CODE:
            fault(page, f'the section “{name}” has no code. Add lessons/{page}/{name}.py, or its name to NO_CODE')
    for file in files:
        if file.suffix not in ('.config', '.yml') and not code.not_run(file) and not code.shown(page, file) and not any(
                code.shown(page, f) for f in files if f.name.split('.')[0] == file.name.split('.')[0]):
            fault(page, f'{file.name} has no saved output. Run check-notebooks.py --save {page}')
    tries = code.experiments(page)
    if not tries:
        fault(page, 'has no experiment. Write one in try.json')
    for q in tries:
        source = (folder / q['file']).read_text() if (folder / q['file']).exists() else ''
        if source.count(q['swap'][0]) != 1:
            fault(page, f'try.json: the line to change must stand once in {q["file"]}: {q["swap"][0]!r}')
        for lang in ('en', 'fa'):
            if len(q.get(lang, [])) != WORDS or not all(q[lang]):
                fault(page, f'try.json: {q["file"]} needs three texts in {lang}: the change, what you see, why it matters')
    for key, (en, fa) in notes.get(page, {}).items():
        name, step = (key.split('+') + ['0'])[:2]
        if name not in parts and f'{{#{name}}}' not in text or name in parts and int(step) > parts[name]:
            fault(page, f'simple.js: there is no place “{key}”')
        if len(en) != 2 or len(fa) != 2 or max(len(en[0]), len(fa[0])) > NOTE:
            fault(page, f'simple.js: “{key}” needs a sentence of at most {NOTE} signs and an example, in both languages')
    en, fa = len(re.findall(r'\{lang=en\}|lang=en\}', text)), len(re.findall(r'\{lang=fa\}|lang=fa\}', text))
    if en != fa:
        fault(page, f'{en} English texts and {fa} Persian ones')
for page in set(notes) - set(lessons):
    fault('simple.js', f'there is no lesson “{page}”')

for file in [*ROOT.glob('*.qmd'), *ROOT.glob('*.md'), *(ROOT / 'lessons').rglob('*.*'), *(ROOT / 'notebooks').glob('*.ipynb'), *(ROOT / 'assets').rglob('*.js*')]:
    text = file.read_text()
    where = file.relative_to(ROOT)
    if MARKS.search(text):
        fault(where, f'Persian with vowel marks: …{text[max(0, MARKS.search(text).start() - 12):][:24]}…')
    if PRIVATE.search(text):
        fault(where, f'something private: {PRIVATE.search(text)[0]}')

print('\n'.join(faults) if faults else f'{len(lessons)} lessons, no faults')
sys.exit(1 if faults else 0)
