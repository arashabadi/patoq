#!/usr/bin/env python3
"""Runs the notebooks from the first cell to the last, as a reader would in Colab.

    .dev/envs/patoq-python/bin/python scripts/check-notebooks.py              all of them
    .dev/envs/patoq-python/bin/python scripts/check-notebooks.py terminal     only this one

They run in .dev/run/notebooks, which Git ignores. The copies there keep their results, so you can read them.
"""
import concurrent.futures
import os
import pathlib
import shutil
import sys
import time

import nbformat
from nbclient import NotebookClient
from nbclient.exceptions import CellExecutionError

ROOT = pathlib.Path(__file__).resolve().parent.parent
BARE = bool(os.environ.get('CI'))  # with CI=1 nothing is prepared: every notebook installs what it needs, as in Colab
RUN, ENVS = ROOT / '.dev' / 'run' / 'notebooks', ROOT / '.dev' / 'envs'


def surroundings():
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
    os.environ['PATH'] = str(pathlib.Path(sys.executable).parent) + ':' + os.environ['PATH']


def run(book):
    folder, start = RUN / book.stem, time.time()
    shutil.rmtree(folder, ignore_errors=True)
    folder.mkdir(parents=True)
    nb = nbformat.read(book, as_version=4)
    nbformat.validate(nb)
    problem = ''
    try:
        NotebookClient(nb, timeout=900, kernel_name='python3', resources={'metadata': {'path': str(folder)}}).execute()
    except CellExecutionError as error:
        problem = str(error)
    nbformat.write(nb, folder.with_suffix('.ipynb'))
    cells = sum(c.cell_type == 'code' for c in nb.cells)
    print(f"{'FAIL' if problem else 'ok  '}  {book.stem}  ({cells} cells, {time.time() - start:.0f} s)", flush=True)
    return book.stem, problem


def main():
    RUN.mkdir(parents=True, exist_ok=True)
    surroundings()
    wanted = [pathlib.Path(w).stem for w in sys.argv[1:]]
    books = [b for b in sorted((ROOT / 'notebooks').glob('*.ipynb')) if not wanted or b.stem in wanted]
    # Notebooks that install their own tools go one after the other: they share one Miniforge
    alone = [b for b in books if BARE and '"id": "setup"' in b.read_text()]
    with concurrent.futures.ThreadPoolExecutor(3) as pool:
        results = list(pool.map(run, [b for b in books if b not in alone])) + [run(b) for b in alone]
    failed = [(name, text) for name, text in results if text]
    for name, text in failed:
        print(f'\n===== {name}\n{text[-2500:]}')
        if os.environ.get('GITHUB_ACTIONS'):  # so that the reason stands on the page of the run
            print(f'::error title={name}::' + text[-1500:].replace('%', '%25').replace('\r', '').replace('\n', '%0A'))
    print(f'\n{len(books)} notebooks, {len(failed)} failed')
    return 1 if failed or not books else 0


if __name__ == '__main__':
    sys.exit(main())
