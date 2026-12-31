#!/usr/bin/env python3
"""Puts the book together in .build/, a flat copy that Quarto reads. Git ignores it, and you never edit it.

    python3 tools/assemble.py            once
    python3 tools/assemble.py --watch    again after every change, for tools/preview.sh

The folders of book/ are made for people. The addresses on the web are made for readers. This file stands between them:
a lesson may move to another part or get another number, and its address stays the same, because only the id counts.
Only files that changed are written, so a preview loads only those pages again.
"""
import json
import re
import sys
import time

import formulas as F
import knowledge as K
import lessons as L
import roadmap as R

# site/<folder> -> where the pages look for it
NAMES = {'GAMES': 'own-games'}  # games.js is the script that plays them
FLAT = {'scripts': 'assets', 'figures': 'assets', 'terminals': 'assets', 'fonts': 'assets/fonts', 'pictures': 'images'}
ROOTS = {'styles.css', 'theme-dark.scss', 'theme-light.scss', '_quarto.yml', 'site.webmanifest', 'references.bib'}
KEEP = {'.build/docs', '.build/.quarto'}  # what Quarto writes


def js(data):
    return json.dumps(data, ensure_ascii=False, separators=(',', ':'))


def words():
    """What Mirza says, from every mirza.json, in the shape that the scripts of the site read"""
    shared, both = L.load(L.BOOK / 'shared' / 'mirza.json'), lambda d: {k: [v['en'], v['fa']] for k, v in d.items()}
    every = [('any', shared)] + [(p.id, p.mirza) for p in L.PAGES]
    out = {name: {i: both(m[part]) for i, m in every if part in m} for name, part in (('BRIEF', 'checklist'), ('JOKES', 'jokes'), ('SIMPLE', 'notes'), ('LINKS', 'links'))}
    out['GAMES'] = {i: m['game'] for i, m in every if 'game' in m}
    out['MOMENTS'] = {k: [[q['en'], q['fa']] for q in v] for k, v in shared['moments'].items()}
    out['HOVER'] = {i: {k: [[q['en'], q['fa']] for q in v] for k, v in m['hover'].items()} for i, m in every if 'hover' in m}
    out['QUIZ'] = {i: [[q['section'], q['en'][0], q['en'][1:], q['fa'][0], q['fa'][1:]] for q in m['questions']] for i, m in every if 'questions' in m}
    return out


def questions():
    """The questions of learning-map, for the field on the first page: [address, English, Persian]"""
    found = re.findall(r'^- \[\[(.+?)\]\{lang=en\} \[(.+?)\]\{lang=fa\}\]\(([\w-]+)\.qmd(#[\w-]+)?\)$', L.page('learning-map').text, re.M)
    if not found:
        raise SystemExit('learning-map: no questions found for the first page')
    return [[f'{to}.html{at}', en, fa] for en, fa, to, at in found]


def reactions():
    """What Mirza plays for each of these questions, and nothing he cannot do"""
    at = {k: v for k, v in L.load(L.page('index').folder / 'reactions.json').items() if k != 'how'}
    can = set(re.findall(r"^  (\w+): \[", (L.SITE_SOURCE / 'scripts' / 'puppet.js').read_text(), re.M))
    lost = [q[0] for q in questions() if q[0].replace('.html', '') not in at and q[0].split('.html')[0] not in at] + [f'{k}: {v}' for k, v in at.items() if v not in can]
    if lost:
        raise SystemExit(f'reactions.json: {", ".join(lost)}')
    return at


def source(p):
    """Where the text of a page stands, so that a reader can correct this very part (note.js): the file, the line of every section, and each file of code by the name above it"""
    lines = {}
    for n, line in enumerate((p.folder / 'text.qmd').read_text().split('\n'), 1):
        found = re.search(r'^#+ .*\{[^{}]*#([A-Za-z][\w-]*)[^{}]*\}\s*$', line) or re.search(r'<(?:section|aside)[^>]* id="([\w-]+)"', line)
        if found:
            lines.setdefault(found[1], n)
    code = {f.name if not f.name.endswith('.Dockerfile') else 'Dockerfile': f.relative_to(L.ROOT).as_posix() for f in L.lesson_files(p)} if p in L.LESSONS else {}
    return {'file': f'{p.place}/text.qmd', 'lines': lines, 'code': code}


def contents():
    """The list of pages for the header, and the chapters for Quarto"""
    q = lambda s: "'" + s.replace("'", "\\'") + "'"
    pages = ''.join(f"\n    [{q(p.id + '.html')}, {q(p.en)}, {q(p.fa)}, {q(p.key)}, {q(p.place)}]," for p in L.PAGES)
    parts = ', '.join(f"{v['key']}: [{q(v['en'])}, {q(v['fa'])}]" for v in L.PARTS.values() if v['key'] not in ('', 'maps'))
    chapters = []
    for part, names in L.PARTS.items():
        mine = [p.id for p in L.PAGES if p.part == part]
        if names['key']:
            chapters += [f'    - part: "{names["en"]}"', '      chapters:'] + [f'        - {i}.qmd' for i in mine]
        else:
            chapters += [f'    - {i}.qmd' for i in mine]
    return pages, parts, '\n'.join(chapters)


def wanted():
    """path in .build -> its text, or the file to copy"""
    out = {f'{p.id}.qmd': L.assembled(p) for p in L.PAGES}
    if out['index.qmd'].count(R.MARKER) != 1:
        raise SystemExit('The roadmap marker must stand once on the home page')
    out['index.qmd'] = out['index.qmd'].replace(R.MARKER, R.render(), 1)
    out['content/knowledge.json'] = js(K.catalog()) + '\n'
    for name, data in words().items():
        out[f'assets/{NAMES.get(name, name.lower())}.js'] = f'window.{name} = {js(data)};\n'
    # A page loads only its own words, and what every page shares. The whole collections above stay here for the downloads and the checks
    all_ = words()
    for p in L.PAGES:
        mine = {name: {k: all_[name][k] for k in ('any', p.id) if k in all_[name]} for name in ('BRIEF', 'SIMPLE', 'LINKS', 'JOKES', 'GAMES', 'HOVER', 'QUIZ')}
        out[f'assets/words/{p.id}.js'] = ''.join(f'window.{n} = {js(d)};\n' for n, d in mine.items()) + f'window.LESSONS = {js(list(all_["QUIZ"]))};\n' + f'window.SOURCE = {js(source(p))};\n'
    out['assets/questions.js'] = f'window.QUESTIONS = {js(questions())};\nwindow.REACTIONS = {js(reactions())};\n'
    shared = L.load(L.BOOK / 'shared' / 'explain.json')
    for p in L.LESSONS:  # scripts, not data files: they also open from a folder, without a server
        lines = {line.strip() for f in L.lesson_files(p) for line in f.read_text().split('\n')}
        out[f'assets/explain/{p.id}.js'] = f"window.EXPLAIN = {js({**{k: v for k, v in shared.items() if k in lines}, **L.load(p.folder / 'explain.json')})};\n"
    course = {file.name: json.loads(file.read_text()) for file in L.BOOK.glob('*/*/deeper/*.json')}
    out['assets/ot-course.js'] = f"window.OT_COURSE = {js([course['hamid-ot-parts.json'], course['ot-lessons.json']])};\n"
    for p in L.PAGES:
        if p.formulas:
            out[f'assets/formulas/{p.id}.js'] = f'window.FORMULAS = {js({n: F.made(f) for n, f in p.formulas.items()})};\n'
    for file in (L.BOOK.glob('*/*/deeper/*.json')):
        out[f'content/{file.name}'] = file
    for file in L.SITE_SOURCE.rglob('*'):
        if not file.is_file() or file.name in ('README.md', '.DS_Store'):
            continue
        inside = file.relative_to(L.SITE_SOURCE)
        if file.name in ROOTS or file.name == 'sw.js':
            place = file.name
        elif inside.parts[0] in FLAT:
            place = '/'.join((FLAT[inside.parts[0]], *inside.parts[1:]))
        else:  # styles/*.css and the two pieces of html
            place = f'assets/{file.name}'
        out[place] = file
    pages, parts, chapters = contents()
    for place, mark, text in (('assets/book.js', '/* PAGES */', pages), ('assets/book.js', '/* PARTS */', parts), ('_quarto.yml', '    # CHAPTERS', chapters)):
        now = out[place] if isinstance(out[place], str) else out[place].read_text()
        if now.count(mark) != 1:
            raise SystemExit(f'{place}: the mark {mark} must stand there once')
        out[place] = now.replace(mark, text)
    out['scripts/downloads.ts'] = L.ROOT / 'tools' / 'downloads.ts'
    out['scripts/knowledge.ts'] = L.ROOT / 'tools' / 'knowledge.ts'
    return out


def write():
    want, changed = wanted(), 0
    for place, what in want.items():
        file = L.BUILD / place
        new = what.encode() if isinstance(what, str) else what.read_bytes()
        if not file.exists() or file.read_bytes() != new:
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_bytes(new)
            changed += 1
    for file in list(L.BUILD.rglob('*')):  # what has no source any more goes
        place = file.relative_to(L.ROOT).as_posix()
        if file.is_file() and not any(place.startswith(k) for k in KEEP) and file.relative_to(L.BUILD).as_posix() not in want:
            file.unlink()
            changed += 1
    return len(want), changed


def main():
    total, changed = write()
    print(f'{len(L.PAGES)} pages, {total} files in .build, {changed} changed')
    seen = None
    while '--watch' in sys.argv:
        now = {f: f.stat().st_mtime for d in (L.BOOK, L.SITE_SOURCE, L.ROOT / 'tools') for f in d.rglob('*') if f.is_file()}
        if seen is not None and now != seen:
            import subprocess  # a new process, so that a new lesson is found too
            subprocess.run([sys.executable, __file__])
        seen = now
        time.sleep(1)


if __name__ == '__main__':
    main()
