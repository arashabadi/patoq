#!/usr/bin/env python3
"""Does every lesson keep the shape that CONTRIBUTING.md describes?

    python3 tools/check-lessons.py

It reads only text, so it takes a second and needs nothing but Python. It finds
  - a section with a picture or a terminal, but without code behind it (or a reason in NO_CODE),
  - a lesson without an experiment (experiments.json), and an experiment whose line is not in the code or whose words are missing,
  - code that we can run but that has no saved output,
  - a note of Mirza without its section, or one that is too long,
  - a game that trains only a corner of its lesson, a formula with a symbol nobody explains or an example that comes out wrong,
  - a card of the first page without a word for the pointer, a season without words, and Persian in an English sentence of Mirza,
  - lessons that do not count 1, 2, 3 in their part, or two with the same address,
  - text in only one language, Persian with vowel marks, and a TODO that nobody filled in,
  - a path, an address or a key from somebody's computer, and a link to a channel that is not in the list of PRIVACY.md.
"""
import json
import os
import re
import subprocess
import sys

import formulas as F
import knowledge as K
import lessons as L

ROOT = L.ROOT
# Sections that tell a story or explain a choice. There is nothing to run in them
NO_CODE = {'your-place', 'the-story', 'the-language', 'four-friends', 'a-way-to-work'}
NO_QUESTIONS = set()
MARKS = re.compile('[\u064b-\u0652\u0654\u0670]')
PRIVATE = re.compile(r'/Users/\w|/home/(?!mirza\b)[a-z]\w+/|C:\\Users|gh[pousr]_\w{20}|github_pat_\w{20}|sk-[A-Za-z0-9]{20}|AKIA[A-Z0-9]{12}|-----BEGIN [A-Z ]*PRIVATE KEY'
                     r'|(?<![\w.+])(?!git@|mirza@example|you@example|name@|ID\+NAME@)[\w.+-]+@[\w-]+\.(?:com|edu|org|net|ir)\b')
# Links to messengers and social networks: only the ones in the list of PRIVACY.md
SOCIAL = re.compile(r'(?:t\.me|telegram\.me|wa\.me|chat\.whatsapp\.com|discord\.gg|discord\.com/invite|(?:instagram|linkedin|facebook|twitter)\.com|(?<![\w.])x\.com)/[\w./+-]+')
ALLOWED = set(re.findall(r'^- `([^`]+)`$', (ROOT / 'PRIVACY.md').read_text().split('## Links to channels and groups')[1].split('\n## ')[0], re.M))
NOTE, WORDS = 170, 3  # signs in the plain sentence of a note, and texts of an experiment
PLACES, LESSON_IDS = {p.id: p.text for p in L.PAGES}, {p.id for p in L.LESSONS}
faults = []


def fault(where, what):
    faults.append(f'{where}: {what}')


try:
    K.catalog()
except ValueError as error:
    fault('Knowledge metadata', str(error))


def game_faults(game, text):
    """Every lesson has a game of its own, complete in both languages. The kinds are at the top of site/scripts/games.js"""
    if not game:
        return ['is missing: every lesson has one of its own']
    kind, found, list_ = game.get('kind'), [], game.get('items', []) if game.get('kind') == 'sort' else game.get('rounds', [])
    if kind not in ('sort', 'pick', 'order', 'guess', 'higher', 'hunt', 'twins'):
        found.append(f'has an unknown kind: {kind}')
    if kind in ('sort', 'pick', 'order', 'guess') and len(list_) < 3:
        found.append('needs at least three rounds')
    if any(not 0 <= q['in'] < len(game['baskets']) for q in list_ if kind == 'sort') or any(not q['from'] <= q['answer'] <= q['to'] for q in list_ if kind == 'guess'):
        found.append('has an answer that nobody can give')

    def both(value, at='game'):
        if isinstance(value, dict):
            if ('en' in value) != ('fa' in value) or 'en' in value and (type(value['en']) is not type(value['fa']) or isinstance(value['en'], list) and len(value['en']) != len(value['fa']) or bool(value['en']) != bool(value['fa'])):
                found.append(f'needs both languages at {at}')
            for key, item in value.items():
                both(item, key)
        elif isinstance(value, list):
            for item in value:
                both(item, at)
    both(game)
    # The first aim of a game is that the reader understands the whole lesson, not one corner of it
    main = [n for n in sections(text) if n not in ('deeper',)]
    rounds = [q for q in list_ + game.get('more', [])]
    for q in rounds:
        if f'{{#{q.get("at")}' not in text:
            found.append(f'has a round without its section: "at": {q.get("at")}')
    trained = {q.get('at') for q in rounds} | ({'search'} if kind == 'higher' else set())
    if len(rounds) < 4 or len(trained) < min(4, len(main)):
        found.append(f'trains only {len(trained)} of {len(main)} sections. Add rounds to "more"')
    for q in game.get('more', []):
        options = q['options'] if isinstance(q['options'], list) else q['options']['en']
        if len(options) != 3 or len(set(options)) != 3:
            found.append(f'needs three different options at “{q["ask"]["en"][:40]}”')
    return found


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


for page in L.PAGES:
    text, mirza, has_code = page.text, page.mirza, (page.folder / 'code').is_dir()
    where, parts, notes = page.place, sections(text), mirza.get('notes', {})
    if not text.startswith('---\n') or not page.en or not page.fa:
        fault(where, 'text.qmd needs a line  name: ["English", "فارسی"]')
    if has_code:
        lost = L.place(page)[1]
        if lost:
            fault(where, f'code without a section: {", ".join(lost)}')
        for name in parts:
            if name not in L.groups_of(page) and name not in NO_CODE:
                fault(where, f'the section “{name}” has no code. Add code/{name}.py, or its name to NO_CODE in tools/check-lessons.py')
        for file in L.lesson_files(page):
            if file.suffix not in ('.config', '.yml') and not L.not_run(file) and not any(L.shown(page, f) for f in L.lesson_files(page) if f.name.split('.')[0] == file.name.split('.')[0]):
                fault(where, f'{file.name} has no saved result. Run tools/check-notebooks.py --save {page.id}')
        if L.EXPERIMENTS not in text:
            fault(where, f'text.qmd needs the line {L.EXPERIMENTS} where the end of the lesson goes')
        if not L.experiments(page):
            fault(where, 'has no experiment. Write one in experiments.json')
        if len(mirza.get('questions', [])) != 3 and page.id not in NO_QUESTIONS:
            fault(where, f'mirza.json has {len(mirza.get("questions", []))} questions, not 3')
    for q in L.experiments(page):
        file = page.folder / 'code' / q['file']
        if not file.exists() or file.read_text().count(q['swap'][0]) != 1:
            fault(where, f'experiments.json: the line to change must stand once in {q["file"]}: {q["swap"][0]!r}')
        for lang in ('en', 'fa'):
            if len(q.get(lang, [])) != WORDS or not all(q[lang]):
                fault(where, f'experiments.json: {q["file"]} needs three texts in {lang}: the change, what you see, why it matters')
    for key, note in notes.items():
        name, step = (key.split('+') + ['0'])[:2]
        if name not in parts and f'{{#{name}}}' not in text or name in parts and int(step) > parts[name]:
            fault(where, f'mirza.json: there is no place “{key}” for a note')
        if any(len(note[k]) != 2 or len(note[k][0]) > NOTE for k in ('en', 'fa')):
            fault(where, f'mirza.json: the note “{key}” needs a sentence of at most {NOTE} signs and an example, in both languages')
    for text_ in re.findall(r'"((?:[^"\\]|\\.)*)"', json.dumps(mirza, ensure_ascii=False)):
        if re.search(r'\bAI\b|\bagents?\b(?! \w*\()|هوش مصنوعی|ایجنت', text_) and '#' not in text_ and ' ' in text_:
            fault(where, f'mirza.json: Mirza says مخ اعظم / Big Brain for an AI: {text_[:60]}')
    for key, link in mirza.get('links', {}).items():
        if key not in mirza.get('checklist', {}):
            fault(where, f'mirza.json: the link “{key}” has no card')
        if (told := [re.findall(r'\]\(([^)]+)\)', link[k]) for k in ('en', 'fa')])[0] != told[1] or not told[0]:
            fault(where, f'mirza.json: the link “{key}” needs the same address in both languages')
        for to in told[0]:
            other, _, anchor = to.partition('#')
            if not to.startswith('https://') and (other[:-5] not in PLACES or anchor and not re.search(rf'\{{#{anchor}[ }}]', PLACES[other[:-5]])):
                fault(where, f'mirza.json: {to} is not a place in the book')
    if has_code or page.id in LESSON_IDS:
        for problem in game_faults(mirza.get('game'), text):
            fault(where, f'mirza.json: the game {problem}')
    en, fa = len(re.findall(r'lang=en\}', text)), len(re.findall(r'lang=fa\}', text))
    if en != fa:
        fault(where, f'{en} English texts and {fa} Persian ones')
for page in L.PAGES:
    for name, formula in page.formulas.items():
        for problem in F.faults(name, formula):
            fault(page.place, f'formulas.json: {problem}')
        if f'<!-- formula: {name} -->' not in page.text and page.id != 'optimal-transport':
            fault(page.place, f'formulas.json: “{name}” stands nowhere in text.qmd')


def english(value, where):
    """In English he speaks English. Only the button for the other language is written in that language"""
    if isinstance(value, dict):
        if 'en' in value and re.search('[\u0621-\u06cc]', json.dumps(value['en'], ensure_ascii=False)):
            fault(where, f'Persian in an English sentence: {json.dumps(value["en"], ensure_ascii=False)[:70]}')
        for item in value.values():
            english(item, where)
    elif isinstance(value, list):
        for item in value:
            english(item, where)


SHARED = L.load(L.BOOK / 'shared' / 'mirza.json')
for where, words in [('book/shared', SHARED)] + [(p.place, p.mirza) for p in L.PAGES] + [(p.place, p.formulas) for p in L.PAGES]:
    english(words, where)
for name in re.findall(r'^    (\w+): \{ (?:finish|line|act)', (L.SITE_SOURCE / 'scripts' / 'seasons.js').read_text(), re.M):
    if len(SHARED['moments'].get(f'season-{name}', [])) < 2:
        fault('book/shared/mirza.json', f'the season {name} needs at least two sentences: moments, season-{name}')
ends = {}
for page in L.PAGES:  # the last sentence of a page belongs to its subject, and no other page says it
    last = page.mirza.get('jokes', {}).get('end', {})
    if page.id != 'index' and any(len(last.get(k, [])) < 2 or isinstance(last.get(k), str) for k in ('en', 'fa')):
        fault(page.place, 'mirza.json: jokes, end needs two funny sentences about exactly this subject, in both languages')
    for said in [*last.get('en', []), *last.get('fa', [])]:
        if said in ends:
            fault(page.place, f'mirza.json: {ends[said]} already ends with “{said[:40]}”')
        ends[said] = page.id
home = L.page('index')
for to in re.findall(r'href="([\w-]+)\.html(?:#([\w-]+))?"', home.text):
    if not any(name in home.mirza['hover'] for name in to if name):
        fault(home.place, f'mirza.json: no word for the pointer on {to[0]}.html (hover)')
for file in (f for p in L.LESSONS for f in p.folder.rglob('*')):
    if file.is_file() and file.suffix in ('.qmd', '.json', '.py', '.R', '.sh', '.nf') and re.search(r'\bTODO\b', file.read_text()):
        fault(file.relative_to(ROOT), 'a TODO is left')
for part in L.PARTS:
    numbers = [L.number(p.folder) for p in L.PAGES if p.part == part]
    if numbers != list(range(1, len(numbers) + 1)):
        fault(f'book/{part}', f'the lessons have the numbers {numbers}. They must count 1, 2, 3 …')
if len({p.id for p in L.PAGES}) != len(L.PAGES):
    fault('book', 'two pages have the same address')
if '# CHAPTERS' not in (L.SITE_SOURCE / '_quarto.yml').read_text():
    fault('site/_quarto.yml', 'the mark # CHAPTERS is gone')

tracked = subprocess.run(['git', 'ls-files', '--cached', '--others', '--exclude-standard'], cwd=ROOT, capture_output=True, text=True).stdout.split('\n')
for name in tracked:
    file = ROOT / name
    if not name or not file.is_file() or file.suffix.lower() in ('.png', '.jpg', '.ttf', '.woff2'):
        continue
    try:
        text = file.read_text()
    except UnicodeDecodeError:  # not a text
        continue
    where = file.relative_to(ROOT)
    if MARKS.search(text):
        fault(where, f'Persian with vowel marks: …{text[max(0, MARKS.search(text).start() - 12):][:24]}…')
    if PRIVATE.search(text):
        fault(where, f'something private: {PRIVATE.search(text)[0]}')
    for link in SOCIAL.findall(text):
        if link.rstrip('./') not in ALLOWED:
            fault(where, f'{link} is not in the list of PRIVACY.md')

if os.environ.get('GITHUB_ACTIONS'):  # so that the reason stands on the page of the run
    for line in faults[:10]:
        print('::error::' + line)
print('\n'.join(faults) if faults else f'{len(L.LESSONS)} lessons, {len(L.PAGES)} pages, no faults')
sys.exit(1 if faults else 0)
