# How we build PATOQ

These are the rules of the book, for people and for AI agents. They are short on purpose. Two more pages belong to them: [AGENTS.md](AGENTS.md) says what the book is for and how we decide, also if you work with an agent, and [PRIVACY.md](PRIVACY.md) says what may be public. The same rules, in English and Persian, are on the page [About](https://arashabadi.github.io/patoq/about.html#join).

A small correction is as welcome as a new lesson. If a rule is hard to follow, send your work anyway and say so. We help.

## Choose a way

| You want to | Do this | Time |
| --- | --- | --- |
| Tell us that something is wrong or hard to understand | [Open an issue](https://github.com/arashabadi/patoq/issues/new/choose) | 2 minutes |
| Correct a sentence | “Edit on GitHub” at the end of the page | 10 minutes |
| Add or change code | [Change the notebook](#code) | an hour |
| Add a section or a lesson | [Open an issue](https://github.com/arashabadi/patoq/issues/new/choose) first, then follow [the shape of a section](#the-shape-of-a-section) | an afternoon |

## The shape of a section

Every section of every lesson has the same order, so a reader never has to go back:

1. **The idea**, in everyday words, with an example from ordinary life (not from the theme of the book). Text in both languages.
2. **A picture or a terminal** that the reader can move. It shows the idea, not decoration.
3. **The code** that does exactly this, open and complete, as an engineer would write it.
4. **What it printed** when we ran it.

Mirza waits at the foot of the page. Press a line of the code, and he explains it there. Press him, and he tells the section in plain words with an example from daily life. Nothing of his stands between the text and the code.

A lesson ends with its **notebook**, with **experiments** (change this line, guess, run, compare) and with **a game of its own**.

All of it lies in one folder, [`book/<part>/<number>-<address>/`](book/):

| File | What it holds |
| --- | --- |
| `text.qmd` | the text. Every sentence twice: `[English]{lang=en} [فارسی]{lang=fa}`. Its line `name:` is the name in the contents |
| `mirza.json` | everything Mirza says: `notes`, `checklist`, `links`, `jokes`, three `questions` (the first answer is the right one) and the `game` of the lesson |
| `code/` | one file for each section |
| `explain.json` | what each line of code does: `[English, Persian]` |
| `experiments.json` | what the reader changes at the end |
| `results.json` | what the code printed. A tool writes it |

A new lesson is a new folder with the next number in its part, and a card on the home page. This makes the folder, with every file it needs and a TODO where you write:

```bash
python3 tools/new-lesson.py 4-fields single-cell "Single cells" "سلول به سلول"
```

 The contents, the search, the downloads and the notebook find it by themselves. The part after the number is the address on the web: choose it well, because it never changes.

On a phone these four stand under each other and nothing is pinned to the screen. On a computer the picture stands beside the text.

## Code

The code of a section is one file, `code/<section>.py` (or `.sh`, `.nf`, `.config`) in the folder of the lesson. `<section>` is the name in the heading, `{#section}`. The page and the notebook are made from it, so there is one source.

A good file

- has four parts in this order, with an empty line between them: **data, work, check, print**;
- makes its own small data and runs alone, in less than ten seconds;
- prints something short that a reader can compare, and the text of the lesson names the same numbers;
- uses one name for one thing, says why in a comment and not what, and stays under about 40 lines;
- fixes the seed when it uses chance: `np.random.default_rng(0)`;
- is in English, with its comments, for both languages of the book;
- holds no path, name, key or data from your computer.

**Make it clear first, then fast.** Use the tools that the lesson already has. Prefer NumPy to a Python loop when the data can grow. Do not add a package to save three lines. If you make code faster, write the time before and after in the pull request.

Code that needs Docker, a cluster or a model key is welcome. The page then says that we did not run it.

### Work in Colab

1. Fork the repository, open `notebooks/<lesson>.ipynb` in Colab, change or add a cell under its heading, and run all of it once. A terminal cell begins with `%%bash -e`, a Nextflow file with `%%writefile name.nf`.
2. File, “Save a copy in GitHub”: your fork, a new branch, the same path.
3. On your computer, or leave this to us:

   ```bash
   python3 tools/notebooks.py --take terminal     # from the notebook into the code of the lesson
   ```

### Experiments

`experiments.json` holds what the reader changes at the end. Each one has the file, the old and the new text (`swap`), a piece of the output that must appear (`expect`), and three texts in each language: the change, what you see, and why it matters even when an AI agent writes the code. We run every experiment, so do not guess a result:

```bash
.dev/envs/patoq-python/bin/python tools/check-notebooks.py --try terminal
```

## Mirza

| His words | Where | Rule |
| --- | --- | --- |
| His card: the plain words | `notes` in `mirza.json` | one sentence, at most 170 signs, from daily life; then an example. `"section+1"` belongs to the second step |
| His card: what it is, try it, how to know it is right | `checklist` in `mirza.json` | three short sentences, [written strictly](https://arashabadi.github.io/patoq/about.html#clear-words) |
| His card: a link | `links` in `mirza.json` | one sentence with `[words](terminal.html#section)` or a good page outside. Only where it helps |
| Jokes | `jokes` in `mirza.json` | kind, short, never about a person or a group. `end` has two last sentences that only this subject can have |
| The game of the lesson | `game` in `mirza.json` | two to three minutes, funny, and over the whole lesson: his own rounds and `more`, each with `at`, the section it trains, and a reason for every answer. The kinds are at the top of `site/scripts/games.js` |
| What he says when something happens | `moments` in `book/shared/mirza.json` | a few funny variants for each. When he says them: `site/scripts/mirza-life.js` |
| What each line of code does | `explain.json` | `[English, Persian]`, each at most 95 signs. Where only the Persian is there, the English page shows the code alone; `tools/check-explain.py --add` writes the empty lines for you |
| The formulas, with words for every symbol | `formulas.json` | LaTeX, `whole`, `parts`, an example in `try` with its `answer`. `<!-- formula: name -->` in `text.qmd` says where. The top of `tools/formulas.py` explains it |

Words that fit every lesson are in `book/shared/`. **He teaches a way of thinking, not only a word.** Begin with a decision from a real project: what do we want to find out, what was measured, which comparison answers it? Let the reader guess, change one thing, and say which result would change our mind.

He explains. He never replaces the correct text, and **he is only ever at the foot of the page**. Who he is, how he jokes and what he may do on his own: [AGENTS.md](AGENTS.md#mirza).

## Words

- Short sentences, simple words, one idea at a time. Say who does it.
- Both languages. The Persian is warm and spoken, without vowel marks. A technical word comes in Persian and once in English: نرمال‌سازی (normalization). If you know one language, write that one and say so.
- A source for every fact, linked where the reader needs it.
- No copied text or picture, unless its licence allows it. Then name the source and the licence.
- Nothing private, about you or anybody else. Everything here is public, for ever: [PRIVACY.md](PRIVACY.md).

## Screens

Try every change on a narrow window (390 pixels) and on a wide one, in both languages, and with the text size “Large”. Nothing may cover the text, nothing may be wider than the screen, and nothing may run while the reader only reads. No script may ask the browser for sizes in every frame of scrolling.

## An issue

Use one of [the two forms](https://github.com/arashabadi/patoq/issues/new/choose). One issue, one thing. A good issue has the address of the page, the sentence or the picture, what you expected, and, if it looks broken, your device and browser. For a new idea: what will the reader be able to do afterwards?

## Stay close to main

The first lines of `README.md` say which version your copy was made from. The book moves quickly, so an old copy grows apart from it in days. Small and fresh work is merged first.

**Before you begin, and again before you open the pull request:** press “Sync fork” on the page of your fork, or

```bash
git remote add upstream https://github.com/arashabadi/patoq.git    # only the first time
git fetch upstream
git switch my-change
git merge upstream/main
python3 tools/notebooks.py && python3 tools/read.py --write-map     # makes the notebooks and the map again
```

- One pull request, one section. Open it early as a draft: then nobody builds the same thing, and we can help.
- A conflict in `notebooks/`, `book/README.md` or a `results.json` needs no thinking. Take the version of `main`, then let the tools write them again.
- Is your copy from before version 1.4.0? The folders were different then. [This table](#where-things-went) says where each thing is now.
- Leave the version, `CHANGELOG.md` and the history alone. Everybody would change the same lines.
- Tick “Allow edits by maintainers”. If only a small thing is missing, we add it ourselves instead of sending you back.
- Is your copy too old to join? Send it anyway and say on which version it stands. We carry the idea over, and your name with it.

### Your name

GitHub lists you among the [contributors](https://github.com/arashabadi/patoq/graphs/contributors) when a commit with an address of your account arrives in `main`. GitHub’s private address counts ([how to set it](PRIVACY.md#your-own-name)). For maintainers: use “Squash and merge”, which keeps the author of the pull request. If you finish or carry over somebody’s work, end the message with their line, with the address they chose themselves:

```text
Co-authored-by: Name <ID+NAME@users.noreply.github.com>
```

## A pull request

Before you open it

- [ ] it does one thing, on a branch of its own, and the title says it as an order: “Explain normalization with baskets”;
- [ ] for a new section or lesson, there is an issue where we agreed on it;
- [ ] `tools/check.sh` ends with “All good”;
- [ ] you looked at the page on a phone width, in both languages;
- [ ] your branch holds the newest `main`;
- [ ] you read your own diff once, line by line, and it keeps [PRIVACY.md](PRIVACY.md);
- [ ] if an AI helped, you checked every sentence and every number yourself, and you say so.

In the text, answer three questions: what changes for the reader, how you checked it, and what you are not sure about. Add a picture of the page if it looks different.

GitHub then runs the same checks. We read the change, perhaps ask something, and merge it. A maintainer writes the version and the history ([how](AGENTS.md#versions)).

## Where things went

Until version 1.3 one lesson was spread over ten places. Now it is one folder.

| Before | Now |
| --- | --- |
| `terminal.qmd` | `book/2-workbench/1-terminal/text.qmd` |
| `lessons/terminal/*` | `code/` in the same folder |
| `lessons/terminal/outputs.json`, `try.json` | `results.json`, `experiments.json` in the same folder |
| `assets/simple.js`, `brief.js`, `jokes.js`, `quiz.js` | `mirza.json` in the same folder |
| `assets/explain/terminal.json` | `explain.json` in the same folder |
| `assets/*.js`, `*.css`, `images/`, `_quarto.yml` | `site/` |
| `scripts/`, `_review/`, `envs/`, `DEVELOPING.md` | `tools/` |

[tools/README.md](tools/README.md) says how to prepare your computer and what each check does. [site/README.md](site/README.md) says which script does what on a page.

Be kind. Everybody here is learning.
