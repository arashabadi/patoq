"""What the other tools share: where the lessons are, and how a page is put together.

A lesson is one folder, book/<part>/<number>-<id>/. The number is its place in the part, the id its address on the web.

    text.qmd           the text, in both languages. Its line "name:" is the name in the contents
    mirza.json         what Mirza says: notes, checklist, links, jokes, questions, the game
    code/              one file for each section, with the name of the section
    explain.json       what each line of code does, [English, Persian]
    experiments.json   what the reader changes at the end
    formulas.json      the formulas, with words for every symbol (tools/formulas.py)
    results.json       what the code printed (written by check-notebooks.py --save)

Nothing here writes into book/. assemble.py makes the pages from it, notebooks.py the notebooks.
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
BOOK, SITE_SOURCE, BUILD = ROOT / 'book', ROOT / 'site', ROOT / '.build'
SITE = 'https://arashabadi.github.io/patoq'
REPO = 'https://github.com/arashabadi/patoq'
COLAB = 'https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks'
EXPERIMENTS = '<!-- experiments -->'  # the place in text.qmd where the end of the lesson goes
LANG = {'.py': 'python', '.R': 'r', '.sh': 'bash', '.nf': 'nextflow', '.config': 'groovy',
        '.yml': 'yaml', '.yaml': 'yaml', '.Dockerfile': 'dockerfile', '.test': 'groovy'}
PACKAGES = {'numpy': ('NumPy', 'numpy'), 'scipy': ('SciPy', 'scipy'), 'pandas': ('pandas', 'pandas'),
            'matplotlib': ('Matplotlib', 'matplotlib-base'), 'sklearn': ('scikit-learn', 'scikit-learn'), 'yaml': ('PyYAML', 'pyyaml'),
            'anndata': ('anndata', 'anndata'), 'scanpy': ('Scanpy', 'scanpy'),
            'mudata': ('mudata', 'mudata'), 'spatialdata': ('SpatialData', 'spatialdata')}
# Bash, Git and Conda come from the computer, not from a room. These are the ones the code was last run with.
OWN = {'Bash': '3.2', 'Git': '2.50', 'Conda': '25.11', 'R': '4.5'}
R_PACKAGES = {'SeuratObject': '5.4', 'anndataR': '1.4'}  # the last version of each that the code was run with
R_ALSO = {'anndataR': ['Seurat']}  # anndataR cannot turn a box into the other without it, and does not install it itself


def load(file):
    return json.loads(file.read_text()) if file.exists() else {}


class Page:
    """One page of the book: a lesson, or one of the pages that help to find things"""
    def __init__(self, folder):
        self.folder, self.part = folder, folder.parent.name
        self.id = folder.name.split('-', 1)[1]
        self.key = PARTS[self.part]['key']
        self.source = (folder / 'text.qmd').read_text()
        self.en, self.fa = json.loads(re.search(r'^name: (\[.*\])$', self.source, re.M)[1])
        self.text = re.sub(r'^name: .*\n', '', self.source, count=1, flags=re.M)
        self.place = folder.relative_to(ROOT).as_posix()

    @property
    def mirza(self):
        return load(self.folder / 'mirza.json')

    @property
    def formulas(self):
        return load(self.folder / 'formulas.json')

    def sections(self):
        """anchor -> English title, for the sections a reader sees in the contents of the page"""
        return {a: en for a, (en, fa) in headings(self.text).items()}


def number(path):
    return int(path.name.split('-')[0])


PARTS = load(BOOK / 'parts.json')
PAGES = [Page(d) for part in sorted((BOOK / p for p in PARTS), key=number)
         for d in sorted((d for d in part.iterdir() if d.is_dir()), key=number)]
LESSONS = [p for p in PAGES if (p.folder / 'code').is_dir()]


def page(id_):
    """The page with this address, for example page('terminal')"""
    found = next((p for p in PAGES if p.id == id_), None)
    if not found:
        raise SystemExit(f'There is no page “{id_}”. The pages are: ' + ', '.join(p.id for p in PAGES))
    return found


def tools(files, v):
    """Only what the files of this lesson really use: (rooms, names with their versions)"""
    rooms, names = [], []
    text = {f: f.read_text() for f in files}
    python = '\n'.join(t for f, t in text.items() if f.suffix == '.py')
    shell = '\n'.join(t for f, t in text.items() if f.suffix == '.sh')
    if python:
        rooms.append('tools/envs/python.yml')
        names.append(f'Python {v["python"]}')
        names += [f'{name} {v[key]}' for word, (name, key) in PACKAGES.items()
                  if re.search(rf'^\s*(import|from) {word}\b', python, re.M)]
    if any(f.suffix == '.R' for f in files):
        names.append(f'R {OWN["R"]}')
        whole = '\n'.join(t for f, t in text.items() if f.suffix == '.R')
        names += [f'{name} {n}' for name, n in R_PACKAGES.items() if f'library({name})' in whole]
    if shell:
        names.append(f'Bash {OWN["Bash"]}')
        names += [f'{name} {OWN[name]}' for name in ('Git', 'Conda') if re.search(rf'^\s*{name.lower()} ', shell, re.M)]
    if any(f.suffix in ('.nf', '.config', '.test') for f in files):
        rooms.append('tools/envs/nextflow.yml')
        names += [f'Nextflow {v["nextflow"]}', f'Java {v["openjdk"]}']
        if any(f.suffix == '.test' for f in files):
            names.append(f'nf-test {v["nf-test"]}')
    return rooms, names


def not_run(file):
    """Why tools/check-code.sh skips this file here, in both languages, or None"""
    text = file.read_text()
    order = file.parent / 'order.txt'
    if order.exists() and re.search(rf'^dock\s+{re.escape(file.name)}\s*$', order.read_text(), re.M):
        return 'Docker', 'داکر'
    if file.suffix == '.Dockerfile' or (file.suffix == '.sh' and re.search('docker', text, re.I)):
        return 'Docker', 'داکر'
    if file.suffix == '.sh' and 'sbatch' in text.lower():
        return 'a cluster', 'کلاستر'
    if file.suffix == '.sh' and re.search(r'^ollama ', text, re.M):
        return 'a model on your own computer', 'یه مدل روی کامپیوتر خودت'
    if file.suffix == '.py' and 'google.colab' in text:
        return 'Google Colab and a Drive', 'گوگل کولب و یه درایو'
    if file.suffix == '.nf' and re.search(r'^agent ', text, re.M):
        return 'a model and its key', 'یه مدل و کلیدش'
    if file.suffix == '.nf' and 'container' in text:
        return 'Docker', 'داکر'
    return None


def versions():
    out = {}
    for file in sorted((ROOT / 'tools' / 'envs').glob('*.yml')):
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


def lesson_files(p):
    """Every file of code of a lesson. A shell script comes last, because it uses the others"""
    files = [f for f in (p.folder / 'code').glob('*.*') if f.name != 'order.txt']
    return sorted(files, key=lambda f: (f.suffix == '.sh', f.name))


def groups_of(p):
    """section -> its files. A second file of the same section ends with -2"""
    out = {}
    for file in lesson_files(p):
        out.setdefault(re.sub(r'-\d+$', '', file.name.split('.')[0]), []).append(file)
    return out


def shown(p, file):
    """What the file printed when we ran its notebook"""
    all_, name = load(p.folder / 'results.json'), re.sub(r'[^\w-]+', '-', file.name)
    return all_.get(name + '-run') or all_.get(name) or ''


def experiments(p):
    return load(p.folder / 'experiments.json') or []


def section(p, anchor, group):
    """The code of one section, with what it printed. It stands right after the words and the picture of that section"""
    out = [f'::::: {{.plain .code-here data-of="{anchor}"}}', '']
    for file in group:
        lang = LANG.get(''.join(file.suffixes[-1:]), 'bash')
        name = file.name if not file.name.endswith('.Dockerfile') else 'Dockerfile'
        out += [f'```{{.{lang} filename="{name}"}}', file.read_text().rstrip('\n'), '```', '']
        why, text = not_run(file), shown(p, file)
        if why:
            out += [f'[We have not run this one: it needs {why[0]}.]{{lang=en}} '
                    f'[این یکی رو خودمون اجرا نکردیم، چون {why[1]} می‌خواد.]{{lang=fa}}', '']
        elif text:
            out += ['[What it printed when we ran it:]{.ran lang=en} [وقتی اجراش کردیم این رو چاپ کرد:]{.ran lang=fa}', '',
                    '```{.default .printed}', text, '```', '']
    out += [f'[Run it in Colab]({COLAB}/{p.id}.ipynb#scrollTo=section-{anchor}){{.back lang=en}} '
            f'[توی کولب اجراش کن]({COLAB}/{p.id}.ipynb#scrollTo=section-{anchor}){{.back lang=fa}}', '',
            ':::::', '']
    return out


def place(p):
    """The text, with the code of every section behind the picture or the terminal of that section. Also the files that found no section"""
    text, groups, done = p.text, groups_of(p), set()
    lines, out, stack, code, waiting = text.split('\n'), [], [], False, None  # stack: the open ::: blocks
    formula, moved = re.compile(r'^<!-- formula: [\w-]+ -->$'), set()
    for n, line in enumerate(lines):
        if n in moved:
            continue
        if line.startswith('```'):
            code = not code
        head = None if code else re.match(r'^(#{2,3}) .*\{#([\w-]+)\}\s*$', line)
        closing = not code and re.match(r'^:{3,}\s*$', line)
        if waiting and waiting[1] is None and (head or (closing and len(stack) == waiting[2])):  # a section without a picture ends here
            out += [''] + section(p, waiting[0], groups[waiting[0]]); done.add(waiting[0]); waiting = None
        out.append(line)
        if code:
            continue
        if re.match(r'^:{3,}\s*(\{.*\}|\w+)\s*$', line):
            stack.append(line)
        elif closing and stack:
            stack.pop()
            if waiting and waiting[1] is not None and len(stack) == waiting[1]:
                for k in range(n + 1, len(lines)):  # the formulas of a section stand between its picture and its code
                    if lines[k].strip() and not formula.match(lines[k]):
                        break
                    moved.add(k)
                    out.append(lines[k])
                out += [''] + section(p, waiting[0], groups[waiting[0]]); done.add(waiting[0]); waiting = None
        if head and head[2] in groups:
            deep = next((i for i, q in enumerate(stack) if re.search(r'\.(scene|bench)', q)), None)
            waiting = (head[2], deep, len(stack))
    return '\n'.join(out), [a for a in groups if a not in done]


def ending(p):
    """The end of the lesson: its notebook, and what to change in it"""
    rooms, names_used = tools(lesson_files(p), versions())
    folder = f'[`{p.folder.name}/code/`](https://github.com/arashabadi/patoq/tree/main/{p.place}/code)'
    room_en = f' To make the room for it, use {" and ".join("`" + r + "`" for r in rooms)}.' if rooms else ''
    room_fa = f' محیطش رو با {" و ".join("`" + r + "`" for r in rooms)} بساز.' if rooms else ''
    out = ['::::: {.plain .code-pack}', '',
           '## [Now change it yourself]{lang=en} [حالا خودت دستکاریش کن]{lang=fa} {#code}', '',
           '[All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.]{lang=en} '
           '[همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.]{lang=fa}', '',
           f'[[Open the notebook in Colab]({COLAB}/{p.id}.ipynb){{.colab}}]{{lang=en}} '
           f'[[نوت‌بوک رو توی کولب باز کن]({COLAB}/{p.id}.ipynb){{.colab}}]{{lang=fa}}', '']
    tries = experiments(p)
    if tries:
        out += ['[First guess what will happen. Then run it. A wrong guess teaches the most.]{lang=en} '
                '[اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.]{lang=fa}', '', ':::: {.tries-list}', '']
        for q in tries:
            old, new = q['swap']
            out += [f'- [**{q["en"][0]}**]{{lang=en}} [**{q["fa"][0]}**]{{lang=fa}}', '',
                    f'  ```{{.default filename="{q["file"]}"}}', *('  - ' + l for l in old.split('\n')), *('  + ' + l for l in new.split('\n')), '  ```', '',
                    f'  [{q["en"][1]}]{{lang=en}} [{q["fa"][1]}]{{lang=fa}}', '',
                    f'  [{q["en"][2]}]{{.why lang=en}} [{q["fa"][2]}]{{.why lang=fa}}', '']
        out += ['::::', '']
    know = ('Colab', 'کولب') if p.id == 'colab' else ('[Colab](colab.qmd)', '[کولب](colab.qmd)')
    out += [f'[{know[0]} is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/{p.id}.ipynb) '
            f'also runs in Jupyter. The files are in {folder}.{room_en} We ran them with {", ".join(names_used)}.]{{lang=en}} '
            f'[{know[1]} رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/{p.id}.ipynb) '
            f'توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی {folder} هستن.{room_fa} با این نسخه‌ها اجراشون کردیم: {"، ".join(names_used)}.]{{lang=fa}}', '',
            ':::::']
    return '\n'.join(out)


def assembled(p):
    """The whole page as Quarto reads it"""
    text, lost = place(p)
    text = text.rstrip() + f'\n\n```{{=html}}\n<script src="assets/words/{p.id}.js" defer></script>\n```\n'  # what Mirza says on this page
    if p.formulas:
        import formulas as F
        text = re.sub(r'^<!-- formula: ([\w-]+) -->$', lambda m: f'::::: {{.formula-here formula="{m[1]}"}}\n\n```{{=html}}\n{F.figure(m[1], p.formulas[m[1]])}\n```\n\n:::::', text, flags=re.M)
        if 'assets/formulas.js' not in text:  # a page with a script of its own that needs them says itself where they come
            text = text.rstrip() + f'\n\n```{{=html}}\n<script src="assets/formulas/{p.id}.js" defer></script><script src="assets/formulas.js" defer></script>\n```\n'
    if lost:
        raise SystemExit(f'{p.place}/code: there is no section for {", ".join(lost)}. A file has the name of its section')
    return text.replace(EXPERIMENTS, ending(p)) if (p.folder / 'code').is_dir() else text
