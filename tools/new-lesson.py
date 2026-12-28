#!/usr/bin/env python3
"""Makes the folder of a new lesson, with every file it needs and the right number.

    python3 tools/new-lesson.py 4-fields single-cell "Single cells" "سلول به سلول"

The second word is the address on the web, /en/single-cell.html. Choose it well: it never changes.
Every place you must fill in says TODO, and tools/check.sh does not pass while one is left.
"""
import json
import re
import sys

import lessons as L

TEXT = '''---
name: [NAMES]
title: "EN | FA"
toc: false
number-sections: false
page-layout: custom
---

::::::: {#living-book .lesson lang=en dir=ltr}

:::::: {.opener symbol="script"}

# [EN]{lang=en} [FA]{lang=fa}

[TODO one question that a reader really has.]{lang=en} [TODO یه سوال که خواننده واقعا داره.]{lang=fa}

::::::

:::::: {.scene fig="weight"}

::: {.step v="0"}

## [TODO title]{lang=en} [TODO عنوان]{lang=fa} {#first-section}

[TODO the idea, in everyday words. Then a source where a fact needs one.]{lang=en} [TODO ایده به زبون ساده، با منبع جایی که لازمه.]{lang=fa}

:::

::::::

EXPERIMENTS

:::::::

```{=html}
<script src="assets/figures.js" defer></script><script src="assets/tips.js" defer></script><script src="assets/lesson.js" defer></script>
```
'''
CODE = '''# TODO say in one line what this shows
data = [1, 2, 3]

result = sum(data)

assert result > 0
print("sum:", result)
'''


def main():
    if len(sys.argv) != 5:
        raise SystemExit(__doc__)
    part, address, en, fa = sys.argv[1:]
    if part not in L.PARTS or L.PARTS[part]['key'] in ('', 'maps'):
        raise SystemExit('The parts are: ' + ', '.join(p for p, v in L.PARTS.items() if v['key'] not in ('', 'maps')))
    if not re.fullmatch(r'[a-z][a-z0-9]*(-[a-z0-9]+)*', address):
        raise SystemExit('An address has small letters, numbers and single hyphens, for example single-cell')
    if any(p.id == address for p in L.PAGES):
        raise SystemExit(f'There is already a page with the address {address}')
    folder = L.BOOK / part / f'{1 + sum(p.part == part for p in L.PAGES)}-{address}'
    (folder / 'code').mkdir(parents=True)
    (folder / 'text.qmd').write_text(TEXT.replace('[NAMES]', json.dumps([en, fa], ensure_ascii=False)).replace('EN | FA', f'{en} | {fa}')
                                     .replace('[EN]', f'[{en}]').replace('[FA]', f'[{fa}]').replace('EXPERIMENTS', L.EXPERIMENTS))
    (folder / 'code' / 'first-section.py').write_text(CODE)
    both = lambda n: {'en': ['TODO'] * n, 'fa': ['TODO'] * n}
    question = {'section': 'first-section', 'en': ['TODO question', 'the right answer', 'a wrong one', 'a wrong one'], 'fa': ['TODO سوال', 'جواب درست', 'غلط', 'غلط']}
    for name, data in {
        'mirza.json': {'notes': {'first-section': both(2)}, 'checklist': {'first-section': both(3)},
                       'jokes': {'hello': {'en': 'TODO', 'fa': 'TODO'}, 'end': both(2)}, 'questions': [question] * 3,
                       'game': {'kind': 'pick', 'name': {'en': 'TODO', 'fa': 'TODO'}, 'start': {'en': 'TODO', 'fa': 'TODO'}, 'end': {'en': 'TODO', 'fa': 'TODO'},
                                'rounds': [{'at': 'first-section', 'ask': {'en': 'TODO', 'fa': 'TODO'}, 'options': both(3), 'why': {'en': 'TODO', 'fa': 'TODO'}}] * 3,
                                'more': [{'at': 'first-section', 'ask': {'en': 'TODO', 'fa': 'TODO'}, 'options': both(3), 'why': {'en': 'TODO', 'fa': 'TODO'}}] * 3}},
        'explain.json': {},
        'experiments.json': [{'file': 'first-section.py', 'swap': ['[1, 2, 3]', '[1, 2, 4]'], 'expect': 'sum: 7', **both(3)}],
    }.items():
        (folder / name).write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
    place = folder.relative_to(L.ROOT)
    print(f'''{place} is ready. Now
  1. fill in every TODO, and give the section and its file of code a better name
  2. .dev/envs/patoq-python/bin/python tools/check-notebooks.py --save {address}
  3. python3 tools/notebooks.py && python3 tools/check-explain.py --add && python3 tools/read.py --write-map
  4. a card on the home page: book/0-home/1-index/text.qmd, and his word for it in mirza.json beside it (hover)
  5. tools/build.sh && tools/check.sh''')
    return 0


if __name__ == '__main__':
    sys.exit(main())
