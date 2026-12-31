#!/usr/bin/env python3
"""Makes notebooks/<id>.ipynb from the code of each lesson, for Colab and Jupyter.

    python3 tools/notebooks.py                 write them
    python3 tools/notebooks.py --check         only say what is out of date
    python3 tools/notebooks.py --take terminal the other way: you edited notebooks/terminal.ipynb,
                                               so bring your cells back into the lesson
"""
import json
import pathlib
import re
import sys

import lessons as L

NETWORK_TAG = 'requires-network'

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
# What Colab does not have. The versions come from tools/envs/python.yml, so everybody sees the same numbers
SETUP_OMICS = '''# Setup, once for this notebook. Colab has no NAMES yet: about a minute
import importlib.util

if importlib.util.find_spec("FIRST") is None:
    %pip install -q PACKAGES "pandas<3"
'''
SETUP_R = '''%%script R --no-echo --vanilla
# Setup, once for this notebook: the R packages of this lesson, ready-made for Linux. A few minutes
need <- setdiff(c(PACKAGES), rownames(installed.packages()))
if (length(need)) {
  linux <- if (file.exists("/etc/os-release")) grep("^VERSION_CODENAME=", readLines("/etc/os-release"), value = TRUE)
  shelf <- if (length(linux)) paste0("https://packagemanager.posit.co/cran/__linux__/", sub(".*=", "", linux), "/latest") else "https://cloud.r-project.org"
  options(HTTPUserAgent = sprintf("R/%s R (%s)", getRversion(), paste(getRversion(), R.version$platform, R.version$arch, R.version$os)))
  # igraph, which Seurat needs, looks for this library of the system
  if (length(linux) && !any(grepl("libglpk.so.40", system("ldconfig -p", intern = TRUE), fixed = TRUE)))
    system(paste(if (Sys.info()[["user"]] != "root") "sudo", "sh -c 'apt-get update -qq && apt-get install -y -qq libglpk40' > /dev/null"))
  install.packages(need, repos = c(CRAN = shelf, Bioconductor = "https://bioconductor.org/packages/release/bioc"), quiet = TRUE)
}
for (name in c(PACKAGES)) loadNamespace(name)    # stops here, and not in the middle of the lesson, if one is missing
cat("ready:", c(PACKAGES), "\\n")
'''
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
    why, target = L.not_run(file), saved_as(file)
    if why:
        lang = L.LANG.get(file.suffix, 'bash')
        return [cell('markdown', name, f'This one does not run here, because it needs {why[0]}. Copy it to a computer that has it.\n\n'
                     f'```{lang}\n{code}\n```')]
    if file.suffix == '.py':
        return [cell('code', name, code)]
    if file.suffix == '.R':  # Colab has R beside Python, and this line hands the cell to it
        return [cell('code', name, f'%%script R --no-echo --vanilla\n{code}')]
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


def notebook(p):
    """notebooks/<page>.ipynb: the same files as the page, in the same order. All of it is in English, for both languages of the book"""
    page, v, names, groups = p.id, L.versions(), L.headings(p.text), L.groups_of(p)
    files = [f for g in groups.values() for f in g]
    title = re.search(r'^# \[([^\]]*)\]\{lang=en\} \[([^\]]*)\]\{lang=fa\}', p.text, re.M)
    used = ', '.join(L.tools(files, v)[1])
    out = [cell('markdown', 'top', f'# {title[1]}\n\n'
                f'[![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)]({L.COLAB}/{page}.ipynb)\n\n'
                f'The code of [this lesson of PATOQ]({L.SITE}/{page}.html). Run the cells from top to bottom. We wrote it with {used}.')]
    whole = '\n'.join(f.read_text() for f in files if not L.not_run(f))
    flow = any(f.suffix in ('.nf', '.config', '.test') for f in files)
    if flow or re.search(r'^conda ', whole, re.M):
        setup = SETUP_CONDA + (SETUP_NEXTFLOW + SETUP_FOLDER if flow else '')
        for a, b in (('NEXTFLOW', v['nextflow']), ('NFTEST', v['nf-test']), ('JAVA ', v['openjdk'] + ' '), ('=JAVA', '=' + v['openjdk']), ('PAGE', page)):
            setup = setup.replace(a, b)
        out.append(cell('code', 'setup', setup))
    omics = [w for w in ('scanpy', 'spatialdata', 'mudata', 'anndata') if re.search(rf'^import {w}\b', whole, re.M)]
    if omics:
        rooms = [w + ('[leiden]' if w == 'scanpy' else '') + f'=={v[w]}.*' for w in dict.fromkeys(omics + ['anndata'])]
        out.append(cell('code', 'setup', SETUP_OMICS.replace('NAMES', ', '.join(L.PACKAGES[w][0] for w in omics)).replace('FIRST', omics[0]).replace('PACKAGES', ' '.join(f'"{n}"' for n in rooms))))
    in_r = [w for w in L.R_PACKAGES if f'library({w})' in whole]
    in_r = list(dict.fromkeys([also for w in in_r for also in L.R_ALSO.get(w, [])] + in_r))
    if in_r:
        out.append(cell('code', 'setup-r', SETUP_R.replace('PACKAGES', ', '.join(f'"{w}"' for w in in_r))))
    if any(f.suffix == '.test' for f in files):
        main = (L.page('nextflow-build').folder / 'code' / 'a-channel.nf').read_text()
        out.append(cell('code', 'main-to-test', f'%%writefile main.nf\n// The pipeline that the tests below look at, from "A queue of things"\n{main}'))
    order = {a: i for i, a in enumerate(names)}
    instructions = p.folder / 'code' / 'order.txt'
    network = set(re.findall(r'^network\s+(\S+)[ \t]*$', instructions.read_text(), re.M)) if instructions.exists() else set()
    for anchor, group in sorted(groups.items(), key=lambda q: order.get(q[0], 99)):
        out.append(cell('markdown', 'section-' + anchor, f'## [{names[anchor][0]}]({L.SITE}/{page}.html#{anchor})'))
        for file in group:
            cells = code_cells(file, group)
            for example in cells:
                if file.name in network and example['cell_type'] == 'code':
                    example['metadata']['tags'] = [NETWORK_TAG]
            out += cells
    tries = L.experiments(p)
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


def take(p):
    """Bring the cells of an edited notebook back into the lesson"""
    page, book = p.id, json.loads((L.ROOT / 'notebooks' / f'{p.id}.ipynb').read_text())
    folder, section, changed = p.folder / 'code', None, []
    known = {re.sub(r'[^\w-]+', '-', f.name): f for f in folder.glob('*.*') if f.name != 'order.txt' and f.suffix != '.json'}
    for c in book['cells']:
        name, source = c.get('id') or c['metadata'].get('id', ''), ''.join(c['source']).rstrip('\n')
        head = re.search(rf'{re.escape(page)}\.html#([\w-]+)\)', source) if c['cell_type'] == 'markdown' else None
        if head:
            section = head[1]
        if c['cell_type'] != 'code' or name in ('setup', 'setup-r', 'main-to-test') or not source.strip() \
                or (name.endswith('-run') and name[:-4] in known):
            continue
        code = re.sub(r'^%%(bash|writefile|script)[^\n]*\n', '', source)
        m = re.search(r"<<'EOF'\n(.*?)\nEOF\n", code, re.S)
        file = known.get(name)
        if file and file.suffix in ('.config', '.test') and m:
            code = m[1]
        if not file:  # a new cell takes the name of the section above it
            if not section:
                print('no section above this new cell, so I left it out:', source.splitlines()[0]); continue
            end = '.R' if source.startswith('%%script R') else '.sh' if source.startswith('%%bash') else '.nf' if re.match(r'%%writefile \S+\.nf\b', source) else '.py'
            n = next(n for n in range(1, 99) if not (folder / f'{section}{"-" + str(n) if n > 1 else ""}{end}').exists())
            file = folder / f'{section}{"-" + str(n) if n > 1 else ""}{end}'
        if not file.exists() or file.read_text().rstrip('\n') != code:
            file.write_text(code + '\n'); changed.append(file.name)
    print(f'changed in {p.place}/code:', ', '.join(changed) or 'nothing')


def main():
    if '--take' in sys.argv:
        for name in sys.argv[sys.argv.index('--take') + 1:]:
            take(L.page(pathlib.Path(name).stem))
        print('Now run python3 tools/notebooks.py again')
        return 0
    stale = []
    for p in L.LESSONS:
        file, fresh = L.ROOT / 'notebooks' / f'{p.id}.ipynb', notebook(p)
        if not file.exists() or file.read_text() != fresh:
            stale.append(file.name)
            if '--check' not in sys.argv:
                file.write_text(fresh)
    left = {f.name for f in (L.ROOT / 'notebooks').glob('*.ipynb')} - {f'{p.id}.ipynb' for p in L.LESSONS}
    if left:
        print('without a lesson:', *sorted(left))
    if '--check' in sys.argv:
        print('out of date:', ' '.join(stale) or 'nothing')
        return 1 if stale or left else 0
    print('written:', ' '.join(stale) or 'nothing to change')
    return 0


if __name__ == '__main__':
    sys.exit(main())
