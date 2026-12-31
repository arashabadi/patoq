#!/usr/bin/env python3
"""Takes out of Quarto's style sheets what no page can ever use: python3 tools/slim-css.py .build/docs

A page shows nothing until its styles have come, and nine tenths of them are for things this book does not have.
A rule goes only if it asks for a class or an id whose name stands in no page and in no script of the book. So nothing that is seen can change.
tools/build.sh runs it at the end. It never touches book.css or home.css.
"""
import pathlib
import re
import sys

NAME = re.compile(r'[.#]((?:\\.|[\w-])+)')


def pieces(css):
    """the top level of a sheet: (head, body or None)"""
    at, start, depth, head, quote = 0, 0, 0, '', ''
    while at < len(css):
        c = css[at]
        if quote:
            if c == '\\':
                at += 1
            elif c == quote:
                quote = ''
        elif c in '"\'':
            quote = c
        elif css.startswith('/*', at):
            end = css.index('*/', at) + 2
            if not depth and not css[start:at].strip():
                start = end
            at = end
            continue
        elif c == '{':
            if not depth:
                head, start = css[start:at].strip(), at + 1
            depth += 1
        elif c == '}':
            depth -= 1
            if not depth:
                yield head, css[start:at]
                start = at + 1
        elif c == ';' and not depth:
            yield css[start:at].strip(), None
            start = at + 1
        at += 1


def split(selectors):
    out, depth, start = [], 0, 0
    for i, c in enumerate(selectors):
        depth += c in '([' and 1 or c in ')]' and -1 or 0
        if c == ',' and not depth:
            out.append(selectors[start:i])
            start = i + 1
    return out + [selectors[start:]]


def slim(css, words):
    # What stands in :not() may be missing: only what must be there counts
    lives = lambda s: all(re.sub(r'\\(.)', r'\1', n) in words for n in NAME.findall(re.sub(r':not\([^()]*\)|\[[^\]]*\]', '', s)))
    out = []
    for head, body in pieces(css):
        if body is None:
            out.append(head + ';')
        elif re.match(r'@(media|supports|layer|container)', head):
            inner = slim(body, words)
            if inner:
                out.append(f'{head}{{{inner}}}')
        elif head.startswith('@'):
            out.append(f'{head}{{{body}}}')
        else:
            kept = [s for s in split(head) if lives(s)]
            if kept:
                out.append(f'{",".join(kept)}{{{body}}}')
    return ''.join(out)


def main(docs):
    words = set()
    for f in [*docs.rglob('*.html'), *docs.rglob('*.js')]:
        words.update(re.findall(r'[\w-]+', f.read_text(errors='ignore')))
    before = after = 0
    for f in docs.glob('site_libs/bootstrap/bootstrap*.css'):
        if 'icons' in f.name:
            continue
        css = f.read_text()
        new = slim(css, words)
        if new.count('{') != new.count('}'):
            raise SystemExit(f'{f.name}: the braces do not match, so it stays as it was')
        before, after = before + len(css), after + len(new)
        f.write_text(new)
    print(f'styles: {before // 1024} KB, now {after // 1024} KB')


main(pathlib.Path(sys.argv[1]))
