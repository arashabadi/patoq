#!/usr/bin/env python3
"""Does Mirza have a Persian sentence for every line of code?

    python3 tools/check-explain.py            what is missing, too long or no longer used
    python3 tools/check-explain.py --add      writes the missing lines into the explain.json of the lesson, with an empty sentence

A sentence belongs to the text of a line, so it stays when the line moves. Lines that several lessons share are in book/shared/explain.json.
Lines with only a bracket or the end of a block need none: Mirza then keeps the sentence before it.
"""
import json
import re
import sys

import lessons as L

PLAIN = re.compile(r'''^(?:[\[\](){},;:]+|"""|EOF|done|fi|else:?|\'\'\')*$''')
LONGEST = 95  # more does not fit on his strip on a phone


def read(folder):
    return L.load(folder / 'explain.json')


faults, used, shared = 0, set(), read(L.BOOK / 'shared')
for page in L.LESSONS:
    words, missing = read(page.folder), []
    here = {line.strip() for f in L.lesson_files(page) for line in f.read_text().splitlines()}
    for line in sorted(here):
        if line and not PLAIN.match(line) and not (words.get(line) or shared.get(line)):
            missing.append(line)
            print(f'{page.id}: no sentence for  {line}')
    for line, text in words.items():
        if line not in here:
            print(f'{page.id}: no longer in the code  {line}')
            faults += 1
        if len(text) > LONGEST or re.search('[\u064b-\u0652]', text):
            print(f'{page.id}: too long, or with vowel marks  {text}')
            faults += 1
    used |= here
    faults += len(missing)
    if missing and '--add' in sys.argv:
        words.update((line, '') for line in missing if line not in words)
        (page.folder / 'explain.json').write_text(json.dumps(words, ensure_ascii=False, indent=1) + '\n')
for line in shared:
    if line not in used:
        print('shared: no longer in the code ', line)
        faults += 1
print(f'{len(shared) + sum(len(read(p.folder)) for p in L.LESSONS)} sentences, {faults} faults')
sys.exit(1 if faults else 0)
