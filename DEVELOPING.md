# Working on PATOQ

Everything you need to build the book, run its code and send a change. Nothing here is needed to *read* the book: that is at <https://arashabadi.github.io/patoq/>.

## What is where

| Folder | What is in it |
| --- | --- |
| `*.qmd` | One file for each lesson. Both languages live in the same file: `[English]{lang=en} [فارسی]{lang=fa}`. |
| `assets/` | The book's own JavaScript and CSS: the header and search (`book.js`), the pictures (`figures.js`), the practice terminal (`shell*.js`), the Nextflow bench (`nextflow.js`, `nf-labs.js`), the code beside its explanation (`code.js`), Mirza (`mirza.js`, and his words in `simple.js`, `jokes.js`, `brief.js`, `explain/`). |
| `lessons/<page>/` | The complete code of every section, one file for each. This is the source. `outputs.json` holds what it printed, `try.json` the experiments at the end of the lesson. |
| `notebooks/<page>.ipynb` | The same code as a notebook, for Colab and Jupyter. `scripts/sync-code.py` makes the notebooks and the code sections of the pages from `lessons/`. |
| `envs/*.yml` | Conda rooms for that code. |
| `scripts/` | `downloads.ts` (Markdown, PDF and search index, run by Quarto), `sync-code.py`, `check-code.sh`, `check-notebooks.py`, `check-explain.py` (Mirza's Persian sentence for each line of code), `check-brief.cjs`, `check-lessons.py` (the shape of every lesson), and `check.sh`, which runs them all. |
| `.github/workflows/` | What GitHub does after a push: `render-book.yml` builds and publishes the site, `notebooks.yml` runs the notebooks and the experiments, `check.yml` checks the rules. |
| `_review/check-book.cjs` | Opens every page in a real browser and looks for faults. |
| `content/`, `images/`, `references.bib` | Texts, pictures and the bibliography. |
| `docs/` | The site as built on your computer. Git ignores it: GitHub Actions builds the public one after every push to `main`. |
| `.dev/` | Your local rooms, downloads and test runs. Git ignores it. |

## Build the book

You need [Quarto](https://quarto.org/docs/get-started/) 1.7 or newer. Nothing else: Deno, Pandoc and Typst come with it.

```bash
quarto preview            # a live copy in your browser
quarto render             # write everything into docs/
```

`quarto render` also runs `scripts/downloads.ts`, which writes `docs/downloads/` (Markdown and PDF for each lesson and for the whole book, in both languages), `docs/find-*.json` for the search box and `docs/llms.txt`. This takes about half a minute.

The version of the book is one line in `assets/book-head.html`. The pages, the downloads and `llms.txt` read it from there, and `CHANGELOG.md` says what changed. The end of `contributors.qmd` shows the same history to readers, in both languages.

## Make the rooms for the code

```bash
conda env create -f envs/python.yml      -p .dev/envs/patoq-python
conda env create -f envs/bio.yml         -p .dev/envs/patoq-bio
conda env create -f envs/nextflow.yml    -p .dev/envs/patoq-nextflow
conda env create -f envs/single-cell.yml -p .dev/envs/patoq-single-cell   # large, only when you need it
```

`-p .dev/envs/...` keeps them inside the repository, where Git ignores them. Everything in `.dev/` can be deleted and made again.

On an Apple computer with an M chip, some tools in `envs/bio.yml` are built for Intel only. Then write `CONDA_SUBDIR=osx-64` before the command.

## Run the code of the lessons

```bash
scripts/check-code.sh                 # every file it can run on this computer
scripts/check-code.sh terminal        # one lesson
KEEP=1 scripts/check-code.sh git-github    # leave the working folders in .dev/run to look at
```

It runs each file in its own folder under `.dev/run/`, and it never touches your own Conda rooms or your `~/.condarc`. What needs Docker, a cluster or a model key is reported as skipped, not as a fault.

### Run the notebooks

```bash
.dev/envs/patoq-python/bin/python scripts/check-notebooks.py             # all of them
.dev/envs/patoq-python/bin/python scripts/check-notebooks.py terminal    # one
```

`--save` runs with an empty home folder and keeps only paths of the lessons, so nothing from your computer gets into the book. `--try` makes the changes of `try.json` first and compares the result. The copies in `.dev/run/notebooks/` keep their results. On GitHub the same script runs on Linux, as Colab does, after every change to the code.

With `CI=1` before the command nothing is prepared: each notebook installs its own tools, as in Colab. Use an empty `HOME` for that, or it finds what you already have.

### Steps that build on each other

A lesson folder may hold an `order.txt`. That lesson's steps build on each other, so they run one after another in one folder, as a reader would type them.

## After you change a lesson

```bash
.dev/envs/patoq-python/bin/python scripts/check-notebooks.py --save terminal   # run it, keep what it printed in outputs.json
python3 scripts/sync-code.py          # code and outputs from lessons/ into the pages and the notebooks
python3 scripts/sync-code.py --take terminal   # or the other way: from an edited notebook into lessons/
python3 scripts/sync-code.py --check  # only say whether a page is out of date
quarto render --no-execute --to html  # build
CHANNEL=chrome scripts/check.sh       # all the checks, also every page in a real browser
```

The browser check needs [Playwright](https://playwright.dev/) with Chrome. It serves `docs/` itself, so nothing has to run first; give it an address to check a copy somewhere else. Set `NODE_PATH` to where your `playwright` lives if Node cannot find it.

## Add or change a lesson

1. Write the text in the page's `.qmd`. Every sentence twice: `[English]{lang=en} [فارسی]{lang=fa}`. No `اعراب`, and a term in Persian first with the English in brackets once.
2. A section gets `{#its-anchor}` at the end of its heading.
3. Put the code of that section in `lessons/<page>/<its-anchor>.py` (or `.sh`, `.nf`, `.config`, `.yml`). It must run from an empty folder and print something a reader can compare with. [CONTRIBUTING.md](CONTRIBUTING.md) has the rules for good code.
4. Write one to three experiments in `lessons/<page>/try.json`, and a note in `assets/simple.js` where the text is hard.
5. Run `check-notebooks.py --save <page>`, then `python3 scripts/sync-code.py`, then `scripts/check.sh`.
6. A new page also goes into `_quarto.yml` and into `PAGES` in `assets/book.js`.

Write what a tool's version is wherever it matters. The code sections say which versions we ran, and they take those numbers from `envs/*.yml`.

## Sending a change

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: a branch, a small commit that does one thing, and a pull request that says what you changed and why. New to GitHub? The book has a page for exactly that: [First time on GitHub](https://arashabadi.github.io/patoq/suggest.html).
