#!/usr/bin/env python3
"""Runs the notebooks from the first cell to the last, as a reader would in Colab.

    .dev/envs/patoq-python/bin/python tools/check-notebooks.py              all of them
    .dev/envs/patoq-python/bin/python tools/check-notebooks.py terminal     only this one
    ... check-notebooks.py --save     also write what they print to results.json of the lesson
    ... check-notebooks.py --try      make the changes of experiments.json first, and see that they do what we say
    ... check-notebooks.py --core     skip examples that use external services
    ... check-notebooks.py --network  run notebooks with those examples, including the steps they need

They run in .dev/run/notebooks, which Git ignores. The copies there keep their results, so you can read them.
"""
import argparse
import asyncio
import concurrent.futures
import json
import os
import pathlib
import re
import shutil
import sys
import time

import nbformat
from nbclient import NotebookClient
from nbclient.exceptions import CellExecutionError

import lessons as L
from notebooks import NETWORK_TAG

ROOT = pathlib.Path(__file__).resolve().parent.parent
BARE = bool(os.environ.get('CI'))  # with CI=1 nothing is prepared: every notebook installs what it needs, as in Colab
RUN, ENVS = ROOT / '.dev' / 'run' / 'notebooks', ROOT / '.dev' / 'envs'


def surroundings(args):
    """The rooms in .dev, if you have them. Without them each notebook installs what it needs, as in Colab"""
    room = ENVS / 'patoq-nextflow'
    if not BARE and (room / 'bin' / 'nextflow').exists():
        os.environ['JAVA_HOME'] = f'{room}/lib/jvm'
        os.environ['PATH'] = f'{room}/lib/jvm/bin:{room}/bin:' + os.environ['PATH']
        os.environ['NXF_HOME'] = f'{ROOT}/.dev/nextflow'
    for name in [n for n in os.environ if n.startswith('CONDA_') and n != 'CONDA_EXE'] + ['CLAUDECODE']:
        os.environ.pop(name, None)  # start clean, not inside a room that happens to be open here
    conda = shutil.which('conda') or os.environ.get('CONDA_EXE')
    if conda and not BARE:  # never touch your own rooms and settings
        os.environ['PATH'] += ':' + str(pathlib.Path(conda).parent)
        settings = RUN / 'condarc'
        settings.write_text('channels:\n  - conda-forge\ndefault_channels: []\n')
        os.environ.update(CONDARC=str(settings), CONDA_ENVS_DIRS=f'{ROOT}/.dev/lesson-envs')
    if args.save or args.experiment:  # plain lines instead of a screen that redraws itself, and no local time
        (RUN / 'home').mkdir(exist_ok=True)
        os.environ.update(NXF_ANSI_LOG='false', TZ='UTC', HOME=str(RUN / 'home'))  # an empty home: nothing of yours can be printed
    if not BARE and (ROOT / '.dev' / 'rlib').is_dir():
        os.environ['R_LIBS'] = f'{ROOT}/.dev/rlib'
    os.environ['PATH'] = str(pathlib.Path(sys.executable).parent) + ':' + os.environ['PATH']


def arguments():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('lessons', nargs='*')
    parser.add_argument('--save', action='store_true')
    parser.add_argument('--try', dest='experiment', action='store_true')
    suite = parser.add_mutually_exclusive_group()
    suite.add_argument('--core', action='store_true')
    suite.add_argument('--network', action='store_true')
    args = parser.parse_intermixed_args()
    if args.save and (args.core or args.network):
        parser.error('--save needs the full notebook run')
    return args


def needs_network(cell):
    return NETWORK_TAG in cell.metadata.get('tags', [])


class NotebookWithNetworkRetry(NotebookClient):
    async def async_execute_cell(self, cell, cell_index, *args, **kwargs):
        for delay in (5, 15, 0):
            try:
                return await super().async_execute_cell(cell, cell_index, *args, **kwargs)
            except CellExecutionError as error:
                output = str(error).lower()
                failed_download = 'pulling nextflow-io/hello' in output and any(
                    message in output for message in
                    ('api rate limit exceeded', 'connection timed out', 'connection reset', 'http 502', 'http 503', 'http 504')
                )
                if not (delay and needs_network(cell) and failed_download):
                    raise
                print(f'Retrying the GitHub download in {delay} s ({cell.id})', flush=True)
                await asyncio.sleep(delay)


HOME = os.path.expanduser('~')


def printed(cell):
    """The text a cell printed, without anything that belongs to this computer"""
    text = ''.join(o.get('text', '') if o.output_type == 'stream' else o.get('data', {}).get('text/plain', '') for o in cell.outputs)
    text = re.sub(r'\x1b\]8;;.*?(?:\x1b\\|\x07)|\x1b\[[0-9;?]*[A-Za-z]', '', text)  # colours and links of the terminal
    text = re.sub(r'(?:[ \b]*[-\\|/](?=[ \b]))+[ \b]*(done|failed)', r' \1', text)  # the turning sign of Conda
    text = '\n'.join(line.split('\r')[-1].rstrip() for line in text.split('\n'))
    for place, name in ((str(RUN / 'home'), '~'), (str(RUN), '~'), (str(ROOT), '~/patoq'), (HOME, '~'), ('~/patoq/.dev/lesson-envs', '~/miniforge3/envs'), ('~/patoq/.dev', '~')):
        text = text.replace('/private' + place, name).replace(place, name)
    text = re.sub(r'(/private)?(/var/folders|/tmp)/[\w./+-]*?(tmp\.?\w+)', r'/tmp/\3', text).replace(os.path.basename(HOME), 'mirza')
    text = re.sub(r'Warning message:\npackage .*? was built under R version [\d.]+ ?\n?', '', text)  # says only how old the R of this computer is
    text = re.sub(r'.*autonotebook import tqdm.*\n?', '', text)  # a progress bar that a plain notebook has no use for
    text = re.sub(r'\n*==> WARNING: A newer version of conda exists.*?conda-forge conda\n', '', text, flags=re.S)
    # Nothing private may enter the book: a line passes only if every path in it belongs to a lesson
    ours = {p.id for p in L.LESSONS} | {'miniforge3'}
    text = '\n'.join(l for l in text.split('\n') if all(w in ours for w in re.findall(r'~/([^/\s]+)', l)))
    lines = re.sub(r'\n{3,}', '\n\n', text).strip('\n').split('\n')
    return '\n'.join(lines if len(lines) <= 34 else lines[:26] + ['…'] + lines[-6:])


def run(book, args):
    folder, start = RUN / book.stem, time.time()
    shutil.rmtree(folder, ignore_errors=True)
    folder.mkdir(parents=True)
    nb = nbformat.read(book, as_version=4)
    nbformat.validate(nb)
    problem, tries = '', []
    if args.experiment:
        file = L.page(book.stem).folder / 'experiments.json'
        tries = json.loads(file.read_text()) if file.exists() else []
        checked = []
        for q in tries:
            cell = next(c for c in nb.cells if c['id'] == re.sub(r'[^\w-]+', '-', q['file']))
            read_id = re.sub(r'[^\w-]+', '-', q.get('read', q['file']))
            if args.core and any(needs_network(c) for c in nb.cells if c.id in (cell.id, read_id, read_id + '-run')):
                continue
            if cell.source.count(q['swap'][0]) != 1:
                return book.stem, f'the line to change stands {cell.source.count(q["swap"][0])} times in {q["file"]}: {q["swap"][0]}'
            cell.source = cell.source.replace(*q['swap'])
            checked.append(q)
        tries = checked
    try:
        client = NotebookWithNetworkRetry if args.network else NotebookClient
        options = {'skip_cells_with_tag': NETWORK_TAG} if args.core else {}
        client(nb, timeout=900, kernel_name='python3', resources={'metadata': {'path': str(folder)}}, **options).execute()
    except CellExecutionError as error:
        problem = str(error)
    nbformat.write(nb, folder.with_suffix('.ipynb'))
    texts = {c['id']: printed(c) for c in nb.cells if c.cell_type == 'code'}
    for q in tries:
        name = re.sub(r'[^\w-]+', '-', q.get('read', q['file']))  # "read": the file whose output shows the change, "gone": what must have left
        got = texts.get(name + '-run', '') + texts[name]
        if not problem and (q['expect'] not in got or q.get('gone', '\0') in got):
            problem = f'{q["file"]}: after the change I expected “{q["expect"]}”, but it printed:\n{got}'
    if args.save and not problem and not args.experiment:
        # a cell that only writes a file, or prints a settings file back, says nothing new
        texts = {k: v for k, v in texts.items() if not v.startswith('Writing ') and not k.endswith('-config') and k not in ('setup', 'setup-r', 'main-to-test')}
        (L.page(book.stem).folder / 'results.json').write_text(json.dumps({k: v for k, v in texts.items() if v}, ensure_ascii=False, indent=1) + '\n')
    cells = sum(c.cell_type == 'code' and not (args.core and needs_network(c)) for c in nb.cells)
    print(f"{'FAIL' if problem else 'ok  '}  {book.stem}  ({cells} cells, {time.time() - start:.0f} s)", flush=True)
    return book.stem, problem


def main():
    args = arguments()
    RUN.mkdir(parents=True, exist_ok=True)
    surroundings(args)
    wanted = [pathlib.Path(w).stem for w in args.lessons]
    books = [b for b in sorted((ROOT / 'notebooks').glob('*.ipynb')) if not wanted or b.stem in wanted]
    if args.network:
        books = [b for b in books if any(needs_network(c) for c in nbformat.read(b, as_version=4).cells)]
    # Notebooks that install their own tools go one after the other: they share one Miniforge
    alone = [b for b in books if BARE and '"id": "setup"' in b.read_text()]
    with concurrent.futures.ThreadPoolExecutor(3) as pool:
        results = list(pool.map(lambda book: run(book, args), [b for b in books if b not in alone]))
    results.extend(run(b, args) for b in alone)
    failed = [(name, text) for name, text in results if text]
    for name, text in failed:
        print(f'\n===== {name}\n{text[-2500:]}')
        if os.environ.get('GITHUB_ACTIONS'):  # so that the reason stands on the page of the run
            print(f'::error title={name}::' + text[-1500:].replace('%', '%25').replace('\r', '').replace('\n', '%0A'))
    print(f'\n{len(books)} notebooks, {len(failed)} failed')
    return 1 if failed or not books else 0


if __name__ == '__main__':
    sys.exit(main())
