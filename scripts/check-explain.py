#!/usr/bin/env python3
"""Does Mirza have a Persian sentence for every line of code?

    python3 scripts/check-explain.py            what is missing, too long or no longer used
    python3 scripts/check-explain.py --add      writes the missing lines into assets/explain/<page>.json, with an empty sentence

A sentence belongs to the text of a line, so it stays when the line moves. Lines that several lessons share are in shared.json.
Lines with only a bracket or the end of a block need none: Mirza then keeps the sentence before it.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
WORDS = ROOT / 'assets' / 'explain'
PLAIN = re.compile(r'''^(?:[\[\](){},;:]+|"""|EOF|done|fi|else:?|\'\'\')*$''')
LONGEST = 95  # more does not fit on his strip on a phone


def read(name):
    file = WORDS / f'{name}.json'
    return json.loads(file.read_text()) if file.exists() else {}


faults, used, shared = 0, set(), read('shared')
for folder in sorted((ROOT / 'lessons').iterdir()):
    words, missing = read(folder.name), []
    here = {line.strip() for f in folder.glob('*.*') if f.name != 'order.txt' and f.suffix != '.json' for line in f.read_text().splitlines()}
    for line in sorted(here):
        if line and not PLAIN.match(line) and not (words.get(line) or shared.get(line)):
            missing.append(line)
            print(f'{folder.name}: no sentence for  {line}')
    for line, text in words.items():
        if line not in here:
            print(f'{folder.name}: no longer in the code  {line}')
            faults += 1
        if len(text) > LONGEST or re.search('[\u064b-\u0652]', text):
            print(f'{folder.name}: too long, or with vowel marks  {text}')
            faults += 1
    used |= here
    faults += len(missing)
    if missing and '--add' in sys.argv:
        words.update((line, '') for line in missing if line not in words)
        (WORDS / f'{folder.name}.json').write_text(json.dumps(words, ensure_ascii=False, indent=1) + '\n')
for line in shared:
    if line not in used:
        print('shared: no longer in the code ', line)
        faults += 1
print(f'{sum(len(read(f.stem)) for f in WORDS.glob("*.json"))} sentences, {faults} faults')
sys.exit(1 if faults else 0)
