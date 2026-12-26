#!/usr/bin/env python3
"""Puts the code of lessons/<page>/ into the pages of the book, so there is one source.

    python3 scripts/sync-code.py            write the code into the .qmd pages
    python3 scripts/sync-code.py --check    only say whether a page is out of date

Every file in lessons/<page>/ belongs to the section of the same name: the file
lessons/terminal/find-lines.sh goes under the heading that ends with {#find-lines}.
The block between the two markers below is written by this script; do not edit it by hand.
Run scripts/check-code.sh to run the same files.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
START, END = '<!-- code: written by scripts/sync-code.py -->', '<!-- code: end -->'
LANG = {'.py': 'python', '.sh': 'bash', '.nf': 'nextflow', '.config': 'groovy',
        '.yml': 'yaml', '.yaml': 'yaml', '.Dockerfile': 'dockerfile', '.test': 'groovy'}
PACKAGES = {'numpy': ('NumPy', 'numpy'), 'scipy': ('SciPy', 'scipy'), 'pandas': ('pandas', 'pandas'),
            'matplotlib': ('Matplotlib', 'matplotlib-base'), 'sklearn': ('scikit-learn', 'scikit-learn'), 'yaml': ('PyYAML', 'pyyaml')}
# Bash, Git and Conda come from the computer, not from a room. These are the ones the code was last run with.
OWN = {'Bash': '3.2', 'Git': '2.50', 'Conda': '25.11'}


def tools(files, v):
    """Only what the files of this lesson really use: (rooms, names with their versions)"""
    rooms, names = [], []
    text = {f: f.read_text() for f in files}
    python = '\n'.join(t for f, t in text.items() if f.suffix == '.py')
    shell = '\n'.join(t for f, t in text.items() if f.suffix == '.sh')
    if python:
        rooms.append('envs/python.yml')
        names.append(f'Python {v["python"]}')
        names += [f'{name} {v[key]}' for word, (name, key) in PACKAGES.items()
                  if re.search(rf'^\s*(import|from) {word}\b', python, re.M)]
    if shell:
        names.append(f'Bash {OWN["Bash"]}')
        names += [f'{name} {OWN[name]}' for name in ('Git', 'Conda') if re.search(rf'^\s*{name.lower()} ', shell, re.M)]
    if any(f.suffix in ('.nf', '.config', '.test') for f in files):
        rooms.append('envs/nextflow.yml')
        names += [f'Nextflow {v["nextflow"]}', f'Java {v["openjdk"]}']
        if any(f.suffix == '.test' for f in files):
            names.append(f'nf-test {v["nf-test"]}')
    return rooms, names


def not_run(file):
    """Why scripts/check-code.sh skips this file here, in both languages, or None"""
    text = file.read_text()
    order = file.parent / 'order.txt'
    if order.exists() and re.search(rf'^dock\s+{re.escape(file.name)}\s*$', order.read_text(), re.M):
        return 'Docker', 'داکر'
    if file.suffix == '.Dockerfile' or (file.suffix == '.sh' and re.search('docker', text, re.I)):
        return 'Docker', 'داکر'
    if file.suffix == '.sh' and 'sbatch' in text.lower():
        return 'a cluster', 'کلاستر'
    if file.suffix == '.nf' and re.search(r'^agent ', text, re.M):
        return 'a model and its key', 'یه مدل و کلیدش'
    if file.suffix == '.nf' and 'container' in text:
        return 'Docker', 'داکر'
    return None


def versions():
    out = {}
    for file in sorted((ROOT / 'envs').glob('*.yml')):
        for line in file.read_text().splitlines():
            m = re.match(r'\s*-\s*([\w-]+)=([\w.]+)', line)
            if m:
                out[m[1]] = m[2]
    return out


def headings(text):
    """anchor -> (English, Persian)"""
    out = {}
    for m in re.finditer(r'^#{2,3} (.*?)\s*\{#([\w-]+)\}\s*$', text, re.M):
        title, anchor = m[1], m[2]
        en = re.search(r'\[([^\]]*)\]\{lang=en\}', title)
        fa = re.search(r'\[([^\]]*)\]\{lang=fa\}', title)
        out[anchor] = (en[1] if en else title, fa[1] if fa else title)
    return out


def block(page, text, v):
    names = headings(text)
    files = sorted((ROOT / 'lessons' / page).glob('*.*'), key=lambda f: f.name)
    files = [f for f in files if f.name != 'order.txt']
    if not files:
        return None
    order = {a: i for i, a in enumerate(names)}
    groups = {}
    for file in files:
        anchor = re.sub(r'-\d+$', '', file.name.split('.')[0])
        groups.setdefault(anchor, []).append(file)
    rooms, names_used = tools(files, v)
    folder = f'[`lessons/{page}/`](https://github.com/arashabadi/patoq/tree/main/lessons/{page})'
    room_en = f' To make the room for it, use {" and ".join("`" + r + "`" for r in rooms)}.' if rooms else ''
    room_fa = f' محیطش رو با {" و ".join("`" + r + "`" for r in rooms)} بساز.' if rooms else ''
    out = [START, '', '::::: {.plain .code-pack}', '',
           '## [The code of this lesson]{lang=en} [کد این درس]{lang=fa} {#code}', '',
           f'[Complete code for the sections above, ready to copy. We ran it with {", ".join(names_used)}.]{{lang=en}} '
           f'[کد کامل بخش‌های بالا، آماده کپی کردن. با این نسخه‌ها اجراش کردیم: {"، ".join(names_used)}.]{{lang=fa}}', '',
           f'[The files are in {folder}.{room_en}]{{lang=en}} [فایل‌ها توی {folder} هستن.{room_fa}]{{lang=fa}}', '']

    for anchor, group in sorted(groups.items(), key=lambda q: order.get(q[0], 99)):
        en, fa = names.get(anchor, (anchor, anchor))
        out += [f'### [{en}]{{lang=en}} [{fa}]{{lang=fa}}', '',
                f'[Back to this section](#{anchor}){{.back lang=en}} '
                f'[برگرد به همین بخش](#{anchor}){{.back lang=fa}}', '']
        for file in group:
            lang = LANG.get(''.join(file.suffixes[-1:]), 'bash')
            name = file.name if not file.name.endswith('.Dockerfile') else 'Dockerfile'
            why = not_run(file)
            if why:
                out += [f'[We have not run this one: it needs {why[0]}.]{{lang=en}} '
                        f'[این یکی رو خودمون اجرا نکردیم، چون {why[1]} می‌خواد.]{{lang=fa}}', '']
            out += [f'```{{.{lang} filename="lessons/{page}/{name}"}}',
                    file.read_text().rstrip('\n'), '```', '']
    out += [':::::', '', END, '']
    return '\n'.join(out)


def main():
    check = '--check' in sys.argv
    stale = []
    for qmd in sorted(ROOT.glob('*.qmd')):
        page = qmd.stem
        text = qmd.read_text()
        fresh = block(page, text, versions())
        if fresh is None:
            continue
        if START in text:
            new = re.sub(re.escape(START) + r'.*?' + re.escape(END) + r'\n', fresh, text, flags=re.S)
        else:
            # before "Try it yourself", else before the sources, else at the end of the lesson
            for mark in (r'\n::::: \{\.plain\}\n\n## \[Try it yourself\]', r'\n::::: \{\.plain \.papers\}', r'\n:::::::\n'):
                m = re.search(mark, text)
                if m:
                    new = text[:m.start()] + '\n' + fresh + text[m.start():]
                    break
            else:
                continue
        if new != text:
            stale.append(page)
            if not check:
                qmd.write_text(new)
    if check:
        print('out of date:', ' '.join(stale) if stale else 'nothing')
        return 1 if stale else 0
    print(f'{len(stale)} pages written' if stale else 'nothing to change')
    return 0


if __name__ == '__main__':
    sys.exit(main())
