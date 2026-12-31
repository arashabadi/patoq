# Building, running and checking the book

Nothing here is needed to *read* the book: that is at <https://arashabadi.github.io/patoq/>.

## Build it

You need [Quarto](https://quarto.org/docs/get-started/) 1.7.32 or newer and Python 3. Deno, Pandoc and Typst come with Quarto.

```bash
tools/preview.sh     # a live copy in your browser, it follows your changes
tools/build.sh       # the whole book, with Markdown and PDF, into .build/docs: about half a minute
```

`assemble.py` puts the folders of `book/` and `site/` together in `.build/` with one `.qmd` for each page. Quarto renders it. Then `downloads.ts` writes the bilingual pages, Markdown, PDF and the offline package. It also passes the localized section text to `knowledge.ts`, which builds the section catalogue and supplies the optional questions to the browser index. See the [architecture](../ARCHITECTURE.md) for where the inputs live.

GitHub does the same after every push to `main` and publishes the result.

## Every tool

| Tool | What it does |
| --- | --- |
| `read.py` | prints a lesson, a section or the map as plain text, in one language |
| `build.sh`, `preview.sh` | see above |
| `check.sh` | all the checks. `--quick` runs only those that need a few seconds |
| `notebooks.py` | makes `notebooks/` from the code. `--take terminal` brings an edited notebook back into its lesson |
| `check-notebooks.py` | runs the notebooks. `--core` skips examples marked `network` in `code/order.txt`. `--network` checks the notebooks with those examples. `--save` keeps what they print, `--try` runs the experiments |
| `new-lesson.py` | makes the folder of a new lesson, with every file it needs |
| `version.py` | shows, raises or checks the version of the book |
| `check-code.sh` | runs the files of code one by one, without notebooks |
| `check-lessons.py` | does every lesson have its parts, and is nothing private in the repository? |
| `formulas.py` | turns the LaTeX of `formulas.json` into the formulas of the page, checks that every symbol has words, and works out every example |
| `check-explain.py` | does Mirza have a sentence for every line? `--add` writes the empty lines for you |
| `check-checklists.cjs` | do the checklists keep the rules of ASD-STE100? |
| `slim-css.py` | takes out of Quarto's styles what no page can use. `build.sh` runs it at the end |
| `bake-mirza.cjs` | makes the paper of the large Mirza once, as pictures. Run it after a change of `paper.js` or of the pieces in `puppet.js`; `--check` says whether that was forgotten |
| `check-pages.cjs` | opens every page in a real browser, on a phone and a desktop size |
| `check-knowledge.py` | checks the generated catalogue, section links, checksums and offline search data after a full build |
| `knowledge.py`, `knowledge.ts` | validate lesson metadata and build the public section catalogue |
| `lessons.py`, `assemble.py`, `downloads.ts` | the machinery. `lessons.py` is the one place that knows how a lesson folder looks |

## Prepare your computer to run the code

```bash
conda env create -f tools/envs/python.yml      -p .dev/envs/patoq-python     # enough for most lessons and for all checks
conda env create -f tools/envs/nextflow.yml    -p .dev/envs/patoq-nextflow
conda env create -f tools/envs/bio.yml         -p .dev/envs/patoq-bio
conda env create -f tools/envs/single-cell.yml -p .dev/envs/patoq-single-cell   # large, only when you need it
```

`-p .dev/envs/...` keeps them inside the repository, where Git ignores them. Everything in `.dev/` can be deleted and made again. The R packages of the lessons belong in `.dev/rlib`: `mkdir -p .dev/rlib && R_LIBS=.dev/rlib Rscript -e 'install.packages(c("Seurat", "SeuratObject", "anndataR"), repos = c("https://cloud.r-project.org", "https://bioconductor.org/packages/release/bioc"))'`. On an Apple computer with an M chip some tools in `bio.yml` are built for Intel only: write `CONDA_SUBDIR=osx-64` before the command.

## After you change the code of a lesson

```bash
.dev/envs/patoq-python/bin/python tools/check-notebooks.py --save terminal   # run it, keep what it printed in results.json
python3 tools/notebooks.py                                                   # its notebook
python3 tools/check-explain.py --add                                         # new lines wait for a sentence
python3 tools/read.py --write-map                                            # the map, if a section is new
tools/build.sh && tools/check.sh
```

- `--save` runs with an empty home folder and keeps only the paths of the lessons, so nothing from your computer gets into the book.
- `CI=1` before `check-notebooks.py` prepares nothing: each notebook installs its own tools, as in Colab. GitHub runs it like this, on Linux.
- What needs Docker, a cluster or a model key is reported as skipped, not as a fault.
- `code/order.txt` is for lessons whose steps build on each other: they then run one after another in one folder.
- The page check needs [Playwright](https://playwright.dev/) with Chrome: `CHANNEL=chrome tools/check.sh`. Set `NODE_PATH` if Node cannot find it.

## What GitHub does

| Workflow | When | What |
| --- | --- | --- |
| `check.yml` | every push and pull request | the quick checks |
| `notebooks.yml` | when code or experiments changed | runs the core and network notebook checks separately on Linux |
| `render-book.yml` | every push and pull request | builds the book, and publishes it from `main` into the branch `gh-pages`. That branch holds only the site of today, so nobody works in it |
