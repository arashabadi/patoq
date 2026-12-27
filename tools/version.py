#!/usr/bin/env python3
"""The version of the book. It is one line in site/book-head.html, and it is also shown at the top of README.md,
so that everybody sees on the first page of a fork which version it was made from.

    python3 tools/version.py            what it is
    python3 tools/version.py 1.4.1      raise it, in both places
    python3 tools/version.py --check    do README.md, CHANGELOG.md and the history of the book say the same?

What a number means, and what else belongs to a release: “Versions” in AGENTS.md.
"""
import datetime
import re
import sys

import lessons as L

HEAD, README = L.SITE_SOURCE / 'book-head.html', L.ROOT / 'README.md'
IN_HEAD = re.compile(r'(patoq-version" content=")([\d.]+)(")')
IN_README = re.compile(r'(\*\*Version )([\d.]+)(\*\*, )([^\n·]+?)( ·)')


def now():
    return IN_HEAD.search(HEAD.read_text())[2]


def day():
    d = datetime.date.today()
    return f'{d.day} {d:%B %Y}'


def faults():
    v, found = now(), []
    line = IN_README.search(README.read_text())
    if not line or line[2] != v:
        found.append(f'README.md says {line[2] if line else "no version"}, the book is {v}. Run tools/version.py {v}')
    top = re.search(r'^## ([\d.]+), (.+)$', (L.ROOT / 'CHANGELOG.md').read_text(), re.M)
    if not top or top[1] != v:
        found.append(f'CHANGELOG.md begins with {top[1] if top else "nothing"}, the book is {v}')
    elif line and top[2] != line[4]:
        found.append(f'README.md says {line[4]}, CHANGELOG.md says {top[2]}')
    history = re.search(r'\[\*\*version ([\d.]+)\*\*\]\{lang=en\}[^\n]*\(HEAD, main\)', L.page('contributors').text)
    if not history or history[1] != v:
        found.append(f'the history on the contributors page has (HEAD, main) at {history[1] if history else "nothing"}, the book is {v}')
    return found


def main():
    word = sys.argv[1] if len(sys.argv) > 1 else ''
    if word == '--check':
        print('\n'.join(faults()) or f'version {now()} everywhere')
        return 1 if faults() else 0
    if not word:
        print(now())
        return 0
    if not re.fullmatch(r'\d+\.\d+\.\d+', word):
        raise SystemExit('A version has three numbers, for example 1.4.1')
    HEAD.write_text(IN_HEAD.sub(rf'\g<1>{word}\g<3>', HEAD.read_text()))
    README.write_text(IN_README.sub(rf'\g<1>{word}\g<3>{day()}\g<5>', README.read_text()))
    print(f'version {word}. Still to write by hand:', *faults(), sep='\n  ')
    return 0


if __name__ == '__main__':
    sys.exit(main())
