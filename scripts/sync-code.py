#!/usr/bin/env python3
"""Puts the code of lessons/<page>/ into the pages and the notebooks, so there is one source.

    python3 scripts/sync-code.py                write the .qmd pages and notebooks/<page>.ipynb
    python3 scripts/sync-code.py --check        only say what is out of date
    python3 scripts/sync-code.py --take PAGE    the other way: you edited notebooks/PAGE.ipynb,
                                                so bring your cells back into lessons/PAGE/

Every file in lessons/<page>/ belongs to the section of the same name: the file
lessons/terminal/find-lines.sh goes under the heading that ends with {#find-lines}.
The code stands right after the picture or the terminal of its section. What it printed comes from outputs.json,
and the experiments at the end of the lesson and of the notebook from try.json, in the same folder.
The blocks between the markers are written by this script; do not edit them by hand.
Run scripts/check-code.sh to run the same files.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://arashabadi.github.io/patoq'
REPO = 'https://github.com/arashabadi/patoq'
COLAB = 'https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks'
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


def lesson_files(page):
    """Every file of a lesson. A shell script comes last, because it uses the others"""
    files = [f for f in (ROOT / 'lessons' / page).glob('*.*') if f.name != 'order.txt' and f.suffix != '.json']
    return sorted(files, key=lambda f: (f.suffix == '.sh', f.name))


def shown(page, file):
    """What the file printed when we ran its notebook: lessons/<page>/outputs.json, written by check-notebooks.py --save"""
    saved = ROOT / 'lessons' / page / 'outputs.json'
    all_ = json.loads(saved.read_text()) if saved.exists() else {}
    name = re.sub(r'[^\w-]+', '-', file.name)
    return all_.get(name + '-run') or all_.get(name) or ''


def section(page, anchor, group):
    """The code of one section, with what it printed. It stands right after the words and the picture of that section"""
    out = [f'<!-- code of {anchor}: written by scripts/sync-code.py -->', '', '::::: {.plain .code-here}', '']
    for file in group:
        lang = LANG.get(''.join(file.suffixes[-1:]), 'bash')
        name = file.name if not file.name.endswith('.Dockerfile') else 'Dockerfile'
        out += [f'```{{.{lang} filename="lessons/{page}/{name}"}}', file.read_text().rstrip('\n'), '```', '']
        why, text = not_run(file), shown(page, file)
        if why:
            out += [f'[We have not run this one: it needs {why[0]}.]{{lang=en}} '
                    f'[این یکی رو خودمون اجرا نکردیم، چون {why[1]} می‌خواد.]{{lang=fa}}', '']
        elif text:
            out += ['[What it printed when we ran it:]{.ran lang=en} [وقتی اجراش کردیم این رو چاپ کرد:]{.ran lang=fa}', '',
                    '```{.default .printed}', text, '```', '']
    out += [f'[Run it in Colab]({COLAB}/{page}.ipynb#scrollTo=section-{anchor}){{.back lang=en}} '
            f'[توی کولب اجراش کن]({COLAB}/{page}.ipynb#scrollTo=section-{anchor}){{.back lang=fa}}', '',
            ':::::', '', f'<!-- code of {anchor}: end -->', '']
    return out


def experiments(page):
    """lessons/<page>/try.json: what to change in the notebook, what you will see, and why it matters. check-notebooks.py --try tests them"""
    file = ROOT / 'lessons' / page / 'try.json'
    return json.loads(file.read_text()) if file.exists() else []


def place(page, text):
    """Puts the code of every section behind the picture or the terminal of that section"""
    text = re.sub(r'\n<!-- code of ([\w-]+): written by scripts/sync-code\.py -->.*?<!-- code of \1: end -->\n\n?', '', text, flags=re.S)
    groups = {}
    for file in lesson_files(page):
        groups.setdefault(re.sub(r'-\d+$', '', file.name.split('.')[0]), []).append(file)
    lines, out, stack, code, waiting = text.split('\n'), [], [], False, None  # stack: the open ::: blocks
    for line in lines:
        if line.startswith('```'):
            code = not code
        head = None if code else re.match(r'^(#{2,3}) .*\{#([\w-]+)\}\s*$', line)
        closing = not code and re.match(r'^:{3,}\s*$', line)
        if waiting and waiting[1] is None and (head or (closing and len(stack) == waiting[2])):  # a section without a picture ends here
            out += [''] + section(page, waiting[0], groups[waiting[0]]); waiting = None
        out.append(line)
        if code:
            continue
        if re.match(r'^:{3,}\s*(\{.*\}|\w+)\s*$', line):
            stack.append(line)
        elif closing and stack:
            stack.pop()
            if waiting and waiting[1] is not None and len(stack) == waiting[1]:
                out += [''] + section(page, waiting[0], groups[waiting[0]]); waiting = None
        if head and head[2] in groups:
            deep = next((i for i, q in enumerate(stack) if re.search(r'\.(scene|bench)', q)), None)
            waiting = (head[2], deep, len(stack))
    return '\n'.join(out), [a for a in groups if f'<!-- code of {a}: end -->' not in '\n'.join(out)]


def block(page, text, v):
    """The end of the lesson: its notebook, and what to change in it"""
    files = lesson_files(page)
    if not files:
        return None
    rooms, names_used = tools(files, v)
    folder = f'[`lessons/{page}/`](https://github.com/arashabadi/patoq/tree/main/lessons/{page})'
    room_en = f' To make the room for it, use {" and ".join("`" + r + "`" for r in rooms)}.' if rooms else ''
    room_fa = f' محیطش رو با {" و ".join("`" + r + "`" for r in rooms)} بساز.' if rooms else ''
    out = [START, '', '::::: {.plain .code-pack}', '',
           '## [Now change it yourself]{lang=en} [حالا خودت دستکاریش کن]{lang=fa} {#code}', '',
           '[All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.]{lang=en} '
           '[همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.]{lang=fa}', '',
           f'[[Open the notebook in Colab]({COLAB}/{page}.ipynb){{.colab}}]{{lang=en}} '
           f'[[نوت‌بوک رو توی کولب باز کن]({COLAB}/{page}.ipynb){{.colab}}]{{lang=fa}}', '']
    tries = experiments(page)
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
    out += [f'[Colab is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/{page}.ipynb) '
            f'also runs in Jupyter. The files are in {folder}.{room_en} We ran them with {", ".join(names_used)}.]{{lang=en}} '
            f'[کولب رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/{page}.ipynb) '
            f'توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی {folder} هستن.{room_fa} با این نسخه‌ها اجراشون کردیم: {"، ".join(names_used)}.]{{lang=fa}}', '',
            ':::::', '', END, '']
    return '\n'.join(out)


# ---------- notebooks ----------
SETUP_CONDA = """# Setup, once for this notebook. Colab has no Conda yet, so this installs Miniforge
import os, shutil, subprocess

def sh(command):
    subprocess.run(command, shell=True, check=True)

forge = os.path.expanduser("~/miniforge3")
if not shutil.which("conda"):
    if not os.path.exists(forge):
        sh('curl -fsSL -o miniforge.sh "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"')
        sh(f"bash miniforge.sh -b -p {forge} > /dev/null && rm miniforge.sh")
    os.environ["PATH"] += f":{forge}/bin"
"""
SETUP_NEXTFLOW = """
# Nextflow NEXTFLOW, nf-test NFTEST and Java JAVA in a room of their own. About two minutes, once
room = os.path.expanduser("~/patoq-nextflow")
if not shutil.which("nextflow"):
    if not os.path.exists(room):
        sh(f"conda create -y -q -p {room} --override-channels -c conda-forge -c bioconda "
           "nextflow=NEXTFLOW nf-test=NFTEST openjdk=JAVA > /dev/null")
    os.environ["JAVA_HOME"] = f"{room}/lib/jvm"
    os.environ["PATH"] = f"{room}/lib/jvm/bin:{room}/bin:" + os.environ["PATH"]
"""
SETUP_FOLDER = """
# A folder for this lesson, with the small table it reads
if os.path.basename(os.getcwd()) != "PAGE":
    os.makedirs("PAGE", exist_ok=True)
    os.chdir("PAGE")
os.makedirs("data", exist_ok=True)
with open("data/greetings.csv", "w") as table:
    table.write("Hello,English,123\\nBonjour,French,456\\nHola,Spanish,789\\n")
"""


def cell(kind, name, source):
    """One notebook cell. Its name stays the same, so an edited notebook finds its way back"""
    lines = source.rstrip('\n').splitlines(keepends=True)
    out = {'cell_type': kind, 'id': name[:64], 'metadata': {'id': name[:64]}, 'source': lines}
    if kind == 'code':
        out.update(execution_count=None, outputs=[])
    return out


def saved_as(file):
    """The name a file has while the lesson runs, from order.txt, or its own name"""
    order = file.parent / 'order.txt'
    if order.exists():
        m = re.search(rf'^file\s+{re.escape(file.name)}\s+(\S+)', order.read_text(), re.M)
        if m and m[1] != 'main.nf':
            return m[1]
    return file.name


def heredoc(target, code, then):
    folder = str(pathlib.PurePosixPath(target).parent)
    return f"%%bash -e\nmkdir -p {folder}\ncat > {target} <<'EOF'\n{code}\nEOF\n{then}"


def code_cells(file, group):
    """The cells that run one lesson file"""
    code, name = file.read_text().rstrip('\n'), re.sub(r'[^\w-]+', '-', file.name)
    why, target = not_run(file), saved_as(file)
    if why:
        lang = LANG.get(file.suffix, 'bash')
        return [cell('markdown', name, f'This one does not run here, because it needs {why[0]}. Copy it to a computer that has it.\n\n'
                     f'```{lang}\n{code}\n```')]
    if file.suffix == '.py':
        return [cell('code', name, code)]
    if file.suffix == '.sh':
        return [cell('code', name, f'%%bash -e\n{code}')]
    if file.suffix == '.nf':
        out = [cell('code', name, f'%%writefile {target}\n{code}')]
        if not any(f.suffix == '.sh' and target in f.read_text() for f in group):
            fails = ' || echo "It stopped, as the lesson says."' if 'on purpose' in code else ''
            out.append(cell('code', name + '-run', f'%%bash -e\nnextflow run {target}{fails}'))
        return out
    if file.suffix == '.config':
        folder = 'settings-' + file.stem
        return [cell('code', name, heredoc(f'{folder}/nextflow.config', code, f'cd {folder} && nextflow config{" -show-profiles" if "profiles {" in code else ""}'))]
    if file.suffix == '.test':
        return [cell('code', name, heredoc(target, code, f'nf-test test {target}'))]
    return [cell('code', name, f'%%writefile {target}\n{code}')]


def notebook(page, text, v):
    """notebooks/<page>.ipynb: the same files as the page, in the same order. All of it is in English, for both languages of the book"""
    names, groups = headings(text), {}
    for file in lesson_files(page):
        groups.setdefault(re.sub(r'-\d+$', '', file.name.split('.')[0]), []).append(file)
    files = [f for g in groups.values() for f in g]
    title = re.search(r'^# \[([^\]]*)\]\{lang=en\} \[([^\]]*)\]\{lang=fa\}', text, re.M)
    used = ', '.join(tools(files, v)[1])
    out = [cell('markdown', 'top', f'# {title[1]}\n\n'
                f'[![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)]({COLAB}/{page}.ipynb)\n\n'
                f'The code of [this lesson of PATOQ]({SITE}/{page}.html). Run the cells from top to bottom. We wrote it with {used}.')]
    whole = '\n'.join(f.read_text() for f in files if not not_run(f))
    flow = any(f.suffix in ('.nf', '.config', '.test') for f in files)
    if flow or re.search(r'^conda ', whole, re.M):
        setup = SETUP_CONDA + (SETUP_NEXTFLOW + SETUP_FOLDER if flow else '')
        for a, b in (('NEXTFLOW', v['nextflow']), ('NFTEST', v['nf-test']), ('JAVA ', v['openjdk'] + ' '), ('=JAVA', '=' + v['openjdk']), ('PAGE', page)):
            setup = setup.replace(a, b)
        out.append(cell('code', 'setup', setup))
    if any(f.suffix == '.test' for f in files):
        main = (ROOT / 'lessons' / 'nextflow-build' / 'a-channel.nf').read_text()
        out.append(cell('code', 'main-to-test', f'%%writefile main.nf\n// The pipeline that the tests below look at, from "A queue of things"\n{main}'))
    order = {a: i for i, a in enumerate(names)}
    for anchor, group in sorted(groups.items(), key=lambda q: order.get(q[0], 99)):
        out.append(cell('markdown', 'section-' + anchor, f'## [{names[anchor][0]}]({SITE}/{page}.html#{anchor})'))
        for file in group:
            out += code_cells(file, group)
    tries = experiments(page)
    if tries:
        out.append(cell('markdown', 'change-it', '## Now change it yourself\n\nFirst guess what will happen. Then make the change in the cell above, run it, and compare. '
                        'A wrong guess teaches the most.\n\n**Why, if an AI agent can write this code?** An agent gives you an answer. You must still see whether the answer can be true. '
                        'These small experiments build that sense.'))
        for i, q in enumerate(tries, 1):
            old, new = q['swap']
            out.append(cell('markdown', f'try-{i}', f'**{i}. {q["en"][0]}**\n\nIn the cell of `{q["file"]}`:\n\n```diff\n' + '\n'.join('- ' + l for l in old.split('\n')) + '\n' + '\n'.join('+ ' + l for l in new.split('\n'))
                            + f'\n```\n\n<details><summary>What you should see</summary>\n\n{q["en"][1]}\n\n{q["en"][2]}\n\n</details>'))
    return json.dumps({'cells': out, 'metadata': {
        'colab': {'name': f'{page}.ipynb', 'provenance': []},
        'kernelspec': {'display_name': 'Python 3', 'language': 'python', 'name': 'python3'},
        'language_info': {'name': 'python'}}, 'nbformat': 4, 'nbformat_minor': 5}, ensure_ascii=False, indent=1) + '\n'


def take(page):
    """Bring the cells of an edited notebook back into lessons/<page>/"""
    book = json.loads((ROOT / 'notebooks' / f'{page}.ipynb').read_text())
    folder, section, changed = ROOT / 'lessons' / page, None, []
    known = {re.sub(r'[^\w-]+', '-', f.name): f for f in folder.glob('*.*') if f.name != 'order.txt' and f.suffix != '.json'}
    for c in book['cells']:
        name, source = c.get('id') or c['metadata'].get('id', ''), ''.join(c['source']).rstrip('\n')
        head = re.search(rf'{re.escape(page)}\.html#([\w-]+)\)', source) if c['cell_type'] == 'markdown' else None
        if head:
            section = head[1]
        if c['cell_type'] != 'code' or name in ('setup', 'main-to-test') or not source.strip() \
                or (name.endswith('-run') and name[:-4] in known):
            continue
        code = re.sub(r'^%%(bash|writefile)[^\n]*\n', '', source)
        m = re.search(r"<<'EOF'\n(.*?)\nEOF\n", code, re.S)
        file = known.get(name)
        if file and file.suffix in ('.config', '.test') and m:
            code = m[1]
        if not file:  # a new cell takes the name of the section above it
            if not section:
                print('no section above this new cell, so I left it out:', source.splitlines()[0]); continue
            end = '.sh' if source.startswith('%%bash') else '.nf' if re.match(r'%%writefile \S+\.nf\b', source) else '.py'
            n = next(n for n in range(1, 99) if not (folder / f'{section}{"-" + str(n) if n > 1 else ""}{end}').exists())
            file = folder / f'{section}{"-" + str(n) if n > 1 else ""}{end}'
        if not file.exists() or file.read_text().rstrip('\n') != code:
            file.write_text(code + '\n'); changed.append(file.name)
    print('changed in lessons/' + page + ':', ', '.join(changed) or 'nothing')


def main():
    if '--take' in sys.argv:
        for page in sys.argv[sys.argv.index('--take') + 1:]:
            take(pathlib.Path(page).stem)
    check = '--check' in sys.argv
    stale = []
    for qmd in sorted(ROOT.glob('*.qmd')):
        page = qmd.stem
        text = qmd.read_text()
        fresh = block(page, text, versions())
        if fresh is None:
            continue
        if START in text:
            # a function, because in a plain replacement re.sub would turn every \n of the code into a new line
            new = re.sub(re.escape(START) + r'.*?' + re.escape(END) + r'\n', lambda _: fresh, text, flags=re.S)
        else:
            # before "Try it yourself", else before the sources, else at the end of the lesson
            for mark in (r'\n::::: \{\.plain\}\n\n## \[Try it yourself\]', r'\n::::: \{\.plain \.papers\}', r'\n:::::::\n'):
                m = re.search(mark, text)
                if m:
                    new = text[:m.start()] + '\n' + fresh + text[m.start():]
                    break
            else:
                continue
        new, lost = place(page, new)
        if lost:
            print(f'{page}: no section for {lost}')
        if new != text:
            stale.append(page)
            if not check:
                qmd.write_text(new)
        book = ROOT / 'notebooks' / f'{page}.ipynb'
        fresh = notebook(page, new, versions())
        if not book.exists() or book.read_text() != fresh:
            stale.append(book.name)
            if not check:
                book.parent.mkdir(exist_ok=True)
                book.write_text(fresh)
    if check:
        print('out of date:', ' '.join(stale) if stale else 'nothing')
        return 1 if stale else 0
    print('written: ' + ' '.join(stale) if stale else 'nothing to change')
    return 0


if __name__ == '__main__':
    sys.exit(main())
