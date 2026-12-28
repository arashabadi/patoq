#!/usr/bin/env python3
"""Turns the formulas of a lesson into pages, so that Mirza can explain them one symbol at a time.

    python3 tools/formulas.py            checks every formulas.json and works out every example
    python3 tools/formulas.py omics-data shows how each formula of a lesson is read, with its example

A lesson keeps its formulas in formulas.json. In text.qmd the line <!-- formula: name --> says where one stands.

    "standard-error": {
      "name":   {"en": "How far the mean may be off", "fa": "..."},
      "tex":    "SE = \\\\frac{s}{\\\\sqrt{n}}",                    ordinary LaTeX, as in a paper
      "whole":  {"en": "...", "fa": "..."},                     the formula in one breath
      "parts":  [{"of": "s", "en": "...", "fa": "..."}, ...],   a piece of the LaTeX, and what it is. In the order a reader should meet them
      "try":    {"s": 6, "n": [4, 1, 64]},                      a number, or [start, from, to] (and the step) for one the reader moves
                                                                a row of measurements is a list in a list: {"x": [[98, 104, 97], 3, 80, 120]} lets the reader move the third
      "answer": 3, "unit": "g",                                 what comes out at the start. The check works it out again
      "notice": {"en": "...", "fa": "..."}                      what to see when the number moves
    }

Which LaTeX: letters, numbers, \\\\frac \\\\sqrt \\\\sum ^ _ \\\\bar \\\\hat \\\\text \\\\log \\\\ln \\\\exp \\\\min, Greek letters, the usual signs, and a small matrix.
The page gets MathML, which every browser of today draws itself: no library, nothing from another server.
"""
import html
import json
import math
import re
import sys

GREEK = dict(zip('alpha beta gamma delta epsilon varepsilon theta lambda mu nu pi rho sigma tau phi chi psi omega Delta Sigma Omega'.split(), 'αβγδεεθλμνπρστφχψωΔΣΩ'))
SIGNS = {'times': '×', 'cdot': '·', 'le': '≤', 'leq': '≤', 'ge': '≥', 'geq': '≥', 'approx': '≈', 'pm': '±', 'neq': '≠', 'to': '→', 'mid': '|', 'div': '÷', 'infty': '∞', 'ldots': '…', 'in': '∈'}
NAMES = {'log', 'ln', 'exp', 'min', 'max'}
BIG = {'sum': '∑', 'prod': '∏'}


def tokens(tex):
    found = re.findall(r'\\[A-Za-z]+|\\[\\{}|,;! ]|[A-Za-z]|\d+(?:\.\d+)?|[^\sA-Za-z\d]', tex)
    return [t for t in found if t not in ('\\,', '\\;', '\\!', '\\ ', '\\left', '\\right')]


class Reader:
    """LaTeX to a tree. Every node knows the tokens it was made from, so that a part can be found again"""
    def __init__(self, tex):
        self.t, self.i, self.tex = tokens(tex), 0, tex

    def peek(self):
        return self.t[self.i] if self.i < len(self.t) else None

    def next(self):
        if self.i >= len(self.t):
            raise ValueError(f'the formula ends too early: {self.tex}')
        self.i += 1
        return self.t[self.i - 1]

    def group(self):
        """What stands in { }, or the one sign that follows"""
        if self.peek() != '{':
            return self.atom()
        self.next()
        row = self.row({'}'})
        self.next()
        return row

    def raw(self):
        """The words in \\text{...}: read from the source, because spaces count"""
        self.next()
        n = sum(1 for t in self.t[:self.i] if t == '{')
        spot = [m.end() for m in re.finditer(r'\{', self.tex)][n - 1]
        words = self.tex[spot:self.tex.index('}', spot)]
        while self.next() != '}':
            pass
        return words

    def row(self, ends=()):
        start, out = self.i, []
        while self.peek() is not None and self.peek() not in ends:
            out.append(self.scripts(self.atom()))
        return {'k': 'row', 'c': out, 't': self.t[start:self.i]}

    def scripts(self, base):
        start, sub, sup = self.i - len(base['t']), None, None
        while self.peek() in ('_', '^'):
            if self.next() == '_':
                sub = self.group()
            else:
                sup = self.group()
        if not sub and not sup:
            return base
        return {'k': 'script', 'base': base, 'sub': sub, 'sup': sup, 't': self.t[start:self.i]}

    def atom(self):
        start, t = self.i, self.next()
        name = t[1:] if t[0] == '\\' else ''
        node = None
        if t == '{':
            self.i -= 1
            node = self.group()
        elif t == '(':
            inside = self.row({')'})
            self.next()
            node = {'k': 'paren', 'c': inside}
        elif name == 'frac':
            node = {'k': 'frac', 'a': self.group(), 'b': self.group()}
        elif name == 'sqrt':
            node = {'k': 'sqrt', 'a': self.group()}
        elif name in ('bar', 'hat'):
            node = {'k': 'over', 'a': self.group(), 'sign': '¯' if name == 'bar' else '^'}
        elif name == 'text':
            node = {'k': 'text', 's': self.raw()}
        elif name == 'begin':  # \begin{matrix} a & b \\ c & d \end{matrix}
            self.group()
            rows = [[]]
            while self.peek() != '\\end':
                rows[-1].append(self.row({'&', '\\\\', '\\end'}))
                if self.peek() == '&':
                    self.next()
                elif self.peek() == '\\\\':
                    self.next()
                    rows.append([])
            self.next()
            self.group()
            node = {'k': 'matrix', 'rows': rows}
        elif name in BIG:
            node = {'k': 'big', 's': BIG[name]}
        elif name in NAMES:
            node = {'k': 'name', 's': name}
        elif name in GREEK:
            node = {'k': 'id', 's': GREEK[name]}
        elif name in SIGNS:
            node = {'k': 'op', 's': SIGNS[name]}
        elif t == '\\|':
            node = {'k': 'op', 's': '‖'}
        elif t in ('\\{', '\\}'):
            node = {'k': 'op', 's': t[1]}
        elif name:
            raise ValueError(f'this LaTeX is not known here: {t}')
        elif t[0].isdigit():
            node = {'k': 'num', 's': t}
        elif t.isalpha():
            while self.peek() and re.fullmatch('[A-Z]', self.peek()) and re.fullmatch('[A-Z]', t[-1]):  # SE, TP: capitals in a row are one name
                t += self.next()
            node = {'k': 'id', 's': t}
        else:
            node = {'k': 'op', 's': '−' if t == '-' else t}
        node['t'] = self.t[start:self.i]
        return node


def read(tex):
    r = Reader(tex)
    tree = r.row()
    return tree


# ---------- The page: MathML, with a number on every piece that has words ----------
def mathml(node, parts, used, known=()):
    """known: the names that have a number in the example. They get a mark too, so that the page can put the number there"""
    mark = ''
    for i, p in enumerate(parts):
        if p == node['t']:
            used.add(i)
            mark = f' data-p="{i}"'
            break
    if ''.join(node['t']) in known:
        mark += f' data-v="{html.escape("".join(node["t"]), quote=True)}"'
    go = lambda n: mathml(n, parts, used, known)
    tight = lambda n: f'<mrow>{go(n)}</mrow>' if n['k'] == 'row' and len(n['c']) != 1 else go(n)
    k = node['k']
    if k == 'row':
        kids, out, i = node['c'], [], 0
        while i < len(kids):  # a run of pieces, like 1 − w, may be one part
            hit = None
            for size in range(len(kids) - i, 1, -1):
                run = [t for c in kids[i:i + size] for t in c['t']]
                if run in parts and not (size == len(kids) and run == node['t']):
                    hit = (size, parts.index(run))
                    break
            if hit:
                used.add(hit[1])
                out.append(f'<mrow data-p="{hit[1]}">{"".join(go(c) for c in kids[i:i + hit[0]])}</mrow>')
                i += hit[0]
            else:
                out.append(go(kids[i]))
                i += 1
        inside = ''.join(out)
        return f'<mrow{mark}>{inside}</mrow>' if mark else inside
    esc = html.escape(node.get('s', ''))
    if k == 'num':
        return f'<mn{mark}>{esc}</mn>'
    if k == 'id':
        return f'<mi{mark}{" mathvariant=\"normal\"" if len(esc) > 1 else ""}>{esc}</mi>'
    if k in ('name', 'text'):
        return f'<{"mi" if k == "name" else "mtext"}{mark}>{esc}</{"mi" if k == "name" else "mtext"}>'
    if k in ('op', 'big'):
        return f'<mo{mark}>{esc}</mo>'
    if k == 'paren':
        return f'<mrow{mark}><mo>(</mo>{go(node["c"])}<mo>)</mo></mrow>'
    if k == 'frac':
        return f'<mfrac{mark}><mrow>{go(node["a"])}</mrow><mrow>{go(node["b"])}</mrow></mfrac>'
    if k == 'sqrt':
        return f'<msqrt{mark}>{go(node["a"])}</msqrt>'
    if k == 'over':
        return f'<mover{mark} accent="true">{tight(node["a"])}<mo stretchy="false">{node["sign"]}</mo></mover>'
    if k == 'matrix':
        rows = ''.join('<mtr>' + ''.join(f'<mtd>{go(c)}</mtd>' for c in r) + '</mtr>' for r in node['rows'])
        return f'<mrow{mark}><mo>[</mo><mtable>{rows}</mtable><mo>]</mo></mrow>'
    if k == 'script':
        big = node['base']['k'] == 'big' or node['base'].get('s') in ('min', 'max')
        tag = {(1, 0): 'munder' if big else 'msub', (0, 1): 'mover' if big else 'msup', (1, 1): 'munderover' if big else 'msubsup'}[(bool(node['sub']), bool(node['sup']))]
        return f'<{tag}{mark}>{tight(node["base"])}{tight(node["sub"]) if node["sub"] else ""}{tight(node["sup"]) if node["sup"] else ""}</{tag}>'
    raise ValueError(k)


# ---------- The example: the right side of the formula, worked out ----------
# A small tree that the browser works out in the same way (site/scripts/formulas.js): ["+", a, b], ["sum", "i", a], ["at", "x", "i"], "n", 1.96
def name_of(node):
    return ''.join(node['t'])


def compiled(node, names):
    """names: what "try" knows, by its tokens"""
    if node['k'] == 'row':
        kids = [c for c in node['c']]
        return summed(kids, names)
    if name_of(node) in names:
        return name_of(node)
    k = node['k']
    if k == 'num':
        return float(node['s']) if '.' in node['s'] else int(node['s'])
    if k == 'paren':
        return compiled(node['c'], names)
    if k == 'frac':
        return ['/', compiled(node['a'], names), compiled(node['b'], names)]
    if k == 'sqrt':
        return ['sqrt', compiled(node['a'], names)]
    if k == 'script' and node['sup'] and not node['sub']:
        return ['^', compiled(node['base'], names), compiled(node['sup'], names)]
    if k == 'script' and node['sup'] and node['sub']:
        base = {'k': 'script', 'base': node['base'], 'sub': node['sub'], 'sup': None, 't': node['base']['t'] + ['_'] + (node['sub']['t'] if len(node['sub']['t']) == 1 else ['{', *node['sub']['t'], '}'])}
        return ['^', compiled(base, names), compiled(node['sup'], names)]
    if k == 'script' and node['sub'] and name_of(node['base']) in names:
        return ['at', name_of(node['base']), name_of(node['sub'])]
    raise ValueError(f'the example does not know {name_of(node)}. Give it a value in "try"')


def summed(kids, names):
    out, sign, now = None, '+', []
    for c in [*kids, None]:
        if c is None or c['k'] == 'op' and c['s'] in '+−':
            if now:
                value = product(now, names)
                out = value if out is None and sign == '+' else ['neg', value] if out is None else [sign, out, value]
            now = []
            sign = '-' if c and c['s'] == '−' else '+'
        else:
            now.append(c)
    return out


def product(kids, names):
    out, i, how = None, 0, '*'
    join = lambda a, b: b if a is None else [how, a, b]
    while i < len(kids):
        c = kids[i]
        base = c['base'] if c['k'] == 'script' else c
        if c['k'] == 'op' and c['s'] in '×·÷/':
            how = '*' if c['s'] in '×·' else '/'
            i += 1
            continue
        if base['k'] == 'big':
            index = name_of(c['sub']).split('=')[0].split(',')[0]
            return join(out, [{'∑': 'sum', '∏': 'prod'}[base['s']], index, product(kids[i + 1:], names)])
        if base['k'] == 'name':
            rest = compiled(kids[i + 1], names)
            call = ['log', rest, compiled(c['sub'], names)] if c['k'] == 'script' and c['sub'] else [base['s'], rest]
            out, how, i = join(out, call), '*', i + 2
            continue
        out, how, i = join(out, compiled(c, names)), '*', i + 1
    return out


def work(e, v, at=None):
    at = at or {}
    if isinstance(e, (int, float)):
        return e
    if isinstance(e, str):
        return at.get(e, v.get(e))
    op, *a = e
    if op in ('sum', 'prod'):
        names = [json.loads(f'"{n}"') for n in re.findall(r'\["at", "([^"]+)", "' + re.escape(a[0]) + '"', json.dumps(a[1]))]
        terms = [work(a[1], v, {**at, a[0]: i}) for i in range(len(v[names[0]]))]
        return sum(terms) if op == 'sum' else math.prod(terms)
    if op == 'at':
        where = at.get(a[1])
        return v[a[0]][where if where is not None else int(a[1]) - 1]
    x = [work(q, v, at) for q in a]
    return {'+': lambda: x[0] + x[1], '-': lambda: x[0] - x[1], '*': lambda: x[0] * x[1], '/': lambda: x[0] / x[1], '^': lambda: x[0] ** x[1], 'neg': lambda: -x[0], 'sqrt': lambda: math.sqrt(x[0]),
            'exp': lambda: math.exp(x[0]), 'ln': lambda: math.log(x[0]), 'log': lambda: math.log(x[0], x[1]) if len(x) > 1 else math.log10(x[0]), 'min': lambda: min(x), 'max': lambda: max(x)}[op]()


def key(tex):
    return ''.join(tokens(tex))


def made(f):
    """What the page needs of one formula: its MathML, its words, and its example"""
    tree, parts, used = read(f['tex']), [tokens(p['of']) for p in f['parts']], set()
    sides = [i for i, c in enumerate(tree['c']) if c['k'] == 'op' and c['s'] in '=≤≈']
    cut = sides[-1] + 1 if sides else 0
    half = lambda kids: {'k': 'row', 'c': kids, 't': [t for c in kids for t in c['t']]}
    known = {key(k) for k in f.get('try', {})}
    drawn = mathml(half(tree['c'][:cut]), parts, used) + mathml(half(tree['c'][cut:]), parts, used, known)
    lost = [f['parts'][i]['of'] for i in range(len(parts)) if i not in used]
    if lost:
        raise ValueError(f'the formula has no piece {", ".join(lost)}')
    out = {'tex': f['tex'], 'of': [p['of'] for p in f['parts']], 'math': drawn, 'plain': plain(tree), 'name': [f['name']['en'], f['name']['fa']], 'words': [[f['whole']['en'], f['whole']['fa']], *([p['en'], p['fa']] for p in f['parts'])]}
    if 'try' in f:
        right = {'k': 'row', 'c': tree['c'][sides[-1] + 1:], 't': []}
        start = {key(k): v[0] if isinstance(v, list) else v for k, v in f['try'].items()}
        move = {key(k): [0, v[1], v[2], *(v[3:] or [1])] for k, v in f['try'].items() if isinstance(v, list) and not isinstance(v[0], list)}
        move.update({key(k): v[1:4] + [*(v[4:] or [1])] for k, v in f['try'].items() if isinstance(v, list) and isinstance(v[0], list) and len(v) > 1})
        means = {key(k): key(v['mean']) for k, v in f['try'].items() if isinstance(v, dict)}  # {"mean": "x"}: follows a row that the reader moves
        start.update({k: sum(start[r]) / len(start[r]) for k, r in means.items()})
        run = compiled(right, set(start))
        where = {i: key(p['of']) for i, p in enumerate(f['parts'])}
        out['try'] = {'run': run, 'values': start, 'move': move, 'means': means,
                      'at': {n: i for i, n in where.items() if n in start}, 'names': {key(k): plain(read(k)) for k in f['try']}, 'left': f.get('left') or plain({'k': 'row', 'c': tree['c'][:sides[-1]], 't': []}), 'unit': f.get('unit', ''), 'digits': f.get('digits', 2)}
        out['try']['answer'] = work(run, start)
    if 'notice' in f:
        out['notice'] = [f['notice']['en'], f['notice']['fa']]
    return out


def plain(node):
    """The formula in one line of text, for a screen reader, a very old browser and the search"""
    k = node['k']
    if k == 'row':
        return ' '.join(plain(c) for c in node['c'])
    if k == 'paren':
        return f'({plain(node["c"])})'
    if k == 'frac':
        side = lambda n: plain(n) if len(n['c'] if n['k'] == 'row' else [1]) == 1 else f'({plain(n)})'
        return f'{side(node["a"])} / {side(node["b"])}'
    if k == 'sqrt':
        return f'√({plain(node["a"])})'
    if k == 'over':
        return plain(node['a']) + ('\u0304' if node['sign'] == '¯' else '\u0302')
    if k == 'matrix':
        return '[' + '; '.join(', '.join(plain(c) for c in r) for r in node['rows']) + ']'
    if k == 'script':
        sup, under = (plain(node[q]).replace(' ', '') if node[q] else '' for q in ('sup', 'sub'))
        if node['base']['k'] == 'big':
            return f'{node["base"]["s"]}({under}{"…" + sup if sup else ""})'
        return plain(node['base']) + (f'_{under}' if under else '') + ('²' if sup == '2' else f'^{sup if len(sup) < 2 else "(" + sup + ")"}' if sup else '')
    return node['s']


def figure(name, f):
    """The place of a formula on the page. formulas.js makes it live"""
    text = html.escape(plain(read(f['tex'])), quote=True)
    return (f'<figure class="formula" id="formula-{name}" data-formula="{name}"><figcaption><span lang="en">{html.escape(f["name"]["en"])}</span><span lang="fa">{html.escape(f["name"]["fa"])}</span></figcaption>'
            f'<div class="eq" dir="ltr"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block" alttext="{text}">{made(f)["math"]}</math></div></figure>')


def faults(name, f):
    out = []
    try:
        ready = made(f)
    except (ValueError, KeyError, IndexError, TypeError, ZeroDivisionError) as e:
        return [f'the formula “{name}”: {e}']
    for what, pair in [('name', f['name']), ('whole', f['whole']), *((p['of'], p) for p in f['parts']), *([('notice', f['notice'])] if 'notice' in f else [])]:
        for lang in ('en', 'fa'):
            if not pair.get(lang) or len(pair[lang]) > 190:
                out.append(f'the formula “{name}”, {what}: needs {lang}, at most 190 signs')
    said = [t for p in f['parts'] for t in tokens(p['of'])]
    for t in tokens(f['tex']):  # no letter without words: the reader who does not know it is the one we write for
        letter = t[1:] in GREEK if t[0] == '\\' else t.isalpha()
        if letter and t not in said and not re.search(r'\\text\{[^}]*' + re.escape(t), f['tex']) and not re.search(r'\\(begin|end)\{', f['tex']):
            out.append(f'the formula “{name}”: nobody says what {t} is')
    if 'try' in ready:
        if abs(ready['try']['answer'] - f['answer']) > 10 ** -ready['try']['digits'] * .51:
            out.append(f'the formula “{name}”: the example gives {ready["try"]["answer"]:.4g}, not {f["answer"]}')
    return out


if __name__ == '__main__':
    import lessons as L
    bad = 0
    count = parts = 0
    for p in L.PAGES:
        for name, f in p.formulas.items():
            count += 1
            parts += len(f['parts'])
            found = faults(name, f)
            if f'<!-- formula: {name} -->' not in p.text and p.id != 'optimal-transport':
                found.append(f'“{name}” has no place in text.qmd')
            for line in found:
                bad += 1
                print(f'{p.place}: {line}')
            if p.id in sys.argv[1:] and not found:
                print(f'{name}: {plain(read(f["tex"]))}', f'   {made(f)["try"]["answer"]:.4g}' if 'try' in f else '')
    print(f'{count} formulas, {parts} symbols, {bad} faults')
    sys.exit(1 if bad else 0)
