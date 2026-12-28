#!/usr/bin/env python3
"""Reads the book without its machinery: one language, plain text, with what Mirza adds. For people, and for agents that must save room.

    python3 tools/read.py                     the map: every lesson, its sections and its size
    python3 tools/read.py terminal            one lesson in English, without the code
    python3 tools/read.py terminal find-lines only one section
    python3 tools/read.py terminal --code     with the code and what it printed
    python3 tools/read.py terminal --fa       in Persian
    python3 tools/read.py --all               the whole book, one lesson after the other
    python3 tools/read.py --write-map         writes the map into book/README.md (--check: only compares)
"""
import re
import sys

import lessons as L


def spans(text, lang):
    """Keeps one language of [text]{lang=en} [متن]{lang=fa}. The brackets may hold other brackets"""
    out, open_ = [], []
    i = 0
    while i < len(text):
        c = text[i]
        if c == '\\':
            out.append(text[i:i + 2]); i += 2; continue
        if c == '[':
            open_.append(len(out)); out.append('['); i += 1; continue
        if c == ']' and open_:
            start = open_.pop()
            tag = re.match(r'\]\{([^}]*)\}', text[i:])
            if tag:
                inside, says = ''.join(out[start + 1:]), re.search(r'lang=(\w+)', tag[1])
                out[start:] = [inside if not says or says[1] == lang else '']
                i += len(tag[0]); continue
        out.append(c); i += 1
    return ''.join(out)


def plain(page, lang, code=False):
    text, notes = page.text.split('---\n', 2)[2], page.mirza.get('notes', {})
    groups, out, inside, raw, steps, name = L.groups_of(page), [], False, False, 0, None

    def leave():  # the end of a section: its code
        if code and name in groups:
            for file in groups[name]:
                out.extend(['', f'```{L.LANG.get(file.suffix, "")} {file.name}', file.read_text().rstrip('\n'), '```'])
                if L.shown(page, file):
                    out.extend(['Printed:', '```', L.shown(page, file), '```'])

    def note():
        key = name if not steps else f'{name}+{steps}'
        if key in notes:
            out.extend(['', '> Mirza: ' + ' '.join(notes[key][lang])])

    for line in text.replace(L.EXPERIMENTS, '').split('\n'):
        if line.startswith('```'):
            if not inside:
                raw = '{=html}' in line
            inside = not inside
            if raw:
                continue
        if inside:
            if not raw:
                out.append(line)
            continue
        if re.match(r'^:{3,}', line):
            if '.step' in line and name:
                note(); steps += 1
            continue
        head = re.match(r'^(#+) (.*?)\s*\{#([\w-]+)[^}]*\}\s*$', line)
        if head and len(head[1]) == 2:
            note(); leave()
            name, steps = head[3], 0
            out += ['', f'## {spans(head[2], lang).strip()} (#{name})']
            continue
        line = re.sub(r'<[^>]+>', '', spans(line, lang))
        line = re.sub(r'\]\((?!http)([^)]*?)\.qmd', r'](\1', line)
        line = re.sub(r'^ (?=\S)', '', line)
        if line.strip() or (out and out[-1].strip()):
            out.append(line.rstrip())
    note(); leave()
    if (page.folder / 'deeper').is_dir():
        out += ['', f'(More parts of this lesson are data, in {page.place}/deeper/.)']
    tries = L.experiments(page)
    if tries:
        out += ['', {'en': '## Experiments', 'fa': '## دستکاری‌ها'}[lang]]
        out += [f'- {q["file"]}: {" ".join(q[lang])}' for q in tries]
    return re.sub(r'\n{3,}', '\n\n', '\n'.join(out)).strip() + '\n'


def size(text):
    """A rough number of tokens"""
    persian = len(re.findall('[\u0600-\u06ff]', text))
    return round(((len(text) - persian) / 4 + persian / 2) / 100) / 10


def book_map():
    from version import now
    out = ['# The book', '', f'**Version {now()}**', '', 'One folder for each part, one for each lesson, in reading order. The name after the number is the address on the web: '
           '`2-workbench/1-terminal` is <https://arashabadi.github.io/patoq/en/terminal.html>. This page is written by `tools/read.py --write-map`.', '',
           '| In a lesson folder | |', '| --- | --- |', '| `text.qmd` | the text, in both languages |', '| `mirza.json` | what Mirza says: notes, checklist, links, jokes, the three questions, the game |',
           '| `code/` | one file for each section, with the name of the section |', '| `explain.json` | what each line of code does, `[English, Persian]` |',
           '| `experiments.json` | what the reader changes at the end |', '| `results.json` | what the code printed. A tool writes it |', '',
           '`shared/` holds the words of Mirza that fit every lesson. `parts.json` holds the names of the parts.', '',
           '**To read without opening all of this:** `python3 tools/read.py terminal` prints one lesson in one language as plain text, '
           'and `python3 tools/read.py terminal find-lines` one section. The size below is what the English text of a lesson costs an AI agent, in thousands of tokens, without the code.', '']
    whole = 0
    for part, names in L.PARTS.items():
        out += [f'## {part.split("-")[0]}. {names["en"]} · {names["fa"]}', '', '| Lesson | Name | Size | Sections |', '| --- | --- | --- | --- |']
        for p in (p for p in L.PAGES if p.part == part):
            n = size(plain(p, 'en')); whole += n
            heads = [a for a in re.findall(r'^## .*\{#([\w-]+)', p.text, re.M) if a not in ('papers', 'code')]
            out.append(f'| [`{p.folder.name}`]({p.part}/{p.folder.name}/text.qmd) | {p.en} · {p.fa} | {n:.1f}k | {", ".join(heads)} |')
        out.append('')
    out.append(f'The whole book in English is about {round(whole)}k tokens. On the web it is one file, with the code: <{L.SITE}/downloads/patoq-en.md>.')
    return '\n'.join(out) + '\n'


def main():
    words, flags = [w for w in sys.argv[1:] if not w.startswith('-')], {w for w in sys.argv[1:] if w.startswith('-')}
    lang = 'fa' if '--fa' in flags else 'en'
    if '--write-map' in flags:
        file, fresh = L.BOOK / 'README.md', book_map()
        same = file.exists() and file.read_text() == fresh
        if '--check' not in flags and not same:
            file.write_text(fresh)
        print('book/README.md is', 'up to date' if same else 'out of date' if '--check' in flags else 'written')
        return 0 if same or '--check' not in flags else 1
    if '--all' in flags:
        for p in L.PAGES:
            print(f'# {p.en if lang == "en" else p.fa} ({p.id})\n\n{plain(p, lang, "--code" in flags)}')
        return 0
    if not words:
        print(book_map())
        return 0
    text = plain(L.page(words[0]), lang, '--code' in flags)
    if len(words) > 1:
        part = re.search(rf'^## [^\n]*\(#{re.escape(words[1])}\)\n.*?(?=^## |\Z)', text, re.M | re.S)
        if not part:
            raise SystemExit('The sections are: ' + ', '.join(re.findall(r'^## .*\(#([\w-]+)\)$', text, re.M)))
        text = part[0]
    print(text.strip())
    return 0


if __name__ == '__main__':
    sys.exit(main())
