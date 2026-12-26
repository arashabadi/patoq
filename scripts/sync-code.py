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
# What each kind of file needs, in both languages
ROOM = {
    'python': ('envs/python.yml',
               'Python {python}, NumPy {numpy}, SciPy {scipy}, pandas {pandas}, Matplotlib {matplotlib-base}, scikit-learn {scikit-learn}',
               'پایتون {python}، NumPy {numpy}، SciPy {scipy}، pandas {pandas}، Matplotlib {matplotlib-base}، scikit-learn {scikit-learn}'),
    'bash': ('envs/bio.yml',
             'Bash 5, Git {git}, and the tools samtools {samtools}, bcftools {bcftools}, seqtk {seqtk}, FastQC {fastqc}, bwa {bwa}',
             'بش ۵، گیت {git} و ابزارهای samtools {samtools}، bcftools {bcftools}، seqtk {seqtk}، FastQC {fastqc}، bwa {bwa}'),
    'nextflow': ('envs/nextflow.yml',
                 'Nextflow {nextflow}, nf-test {nf-test}, Java {openjdk}',
                 'نکست فلو {nextflow}، nf-test {nf-test}، جاوا {openjdk}'),
}
ROOM['groovy'] = ROOM['nextflow']
ROOM['yaml'] = ROOM['dockerfile'] = ROOM['bash']
SAY = {
    'python': ('Python', 'پایتون'), 'bash': ('the terminal', 'خط فرمان'),
    'nextflow': ('Nextflow', 'نکست فلو'), 'groovy': ('Nextflow', 'نکست فلو'),
    'yaml': ('the terminal', 'خط فرمان'), 'dockerfile': ('the terminal', 'خط فرمان'),
}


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
    kinds = {LANG.get(''.join(f.suffixes[-1:]), 'bash') for g in groups.values() for f in g}
    rooms = sorted({ROOM[k][0] for k in kinds if k in ROOM})
    tools = ' · '.join(sorted({ROOM[k][1].format(**v) for k in kinds if k in ROOM}))
    tools_fa = ' · '.join(sorted({ROOM[k][2].format(**v) for k in kinds if k in ROOM}))
    what_en = ', '.join(sorted({SAY[k][0] for k in kinds if k in SAY}))
    what_fa = '، '.join(sorted({SAY[k][1] for k in kinds if k in SAY}))

    out = [START, '', '::::: {.plain .code-pack}', '',
           '## [The code of this lesson]{lang=en} [کد این درس]{lang=fa} {#code}', '',
           f'[Every section above has its code here, ready to copy. It is written for {what_en}, '
           f'and we ran it with: {tools}.]{{lang=en}} '
           f'[کد هر بخش این درس همین‌جاست، آماده کپی کردن. برای {what_fa} نوشته شده و '
           f'ما با این نسخه‌ها اجراش کردیم: {tools_fa}.]{{lang=fa}}', '',
           f'[The same files live in [`lessons/{page}/`](https://github.com/arashabadi/patoq/tree/main/lessons/{page}) '
           f'in the book\'s repository. To build the room for them, use '
           f'{" and ".join("`" + r + "`" for r in rooms)}, and `scripts/check-code.sh` runs them all.]{{lang=en}} '
           f'[همین فایل‌ها توی [`lessons/{page}/`](https://github.com/arashabadi/patoq/tree/main/lessons/{page}) '
           f'هم هستن. برای ساختن محیطشون از {" و ".join("`" + r + "`" for r in rooms)} استفاده کن؛ '
           f'`scripts/check-code.sh` هم همه‌شون رو اجرا می‌کنه.]{{lang=fa}}', '']

    for anchor, group in sorted(groups.items(), key=lambda q: order.get(q[0], 99)):
        en, fa = names.get(anchor, (anchor, anchor))
        out += [f'### [{en}]{{lang=en}} [{fa}]{{lang=fa}}', '',
                f'[Back to this section](#{anchor}){{.back lang=en}} '
                f'[برگرد به همین بخش](#{anchor}){{.back lang=fa}}', '']
        for file in group:
            lang = LANG.get(''.join(file.suffixes[-1:]), 'bash')
            name = file.name if not file.name.endswith('.Dockerfile') else 'Dockerfile'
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
