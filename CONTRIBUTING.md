# How we build PATOQ

These are the rules of the book, for people and for AI agents. They are short on purpose. The same rules, in English and Persian, are on the [contributors page](https://arashabadi.github.io/patoq/contributors.html#join).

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

1. **The idea**, in everyday words, with an example. Text in both languages.
2. **A picture or a terminal** that the reader can move. It shows the idea, not decoration.
3. **Mirza's note**, only where a reader without the background would stop: one plain sentence from daily life, and an example.
4. **The code** that does exactly this, open and complete, as an engineer would write it.
5. **What it printed** when we ran it.

A lesson ends with its **notebook** and with **experiments**: change this line, guess, run, compare.

On a phone these five stand under each other and nothing is pinned to the screen. On a computer the picture stands beside the text, and Mirza's words beside the code.

## Code

The code of a section is one file, `lessons/<lesson>/<section>.py` (or `.sh`, `.nf`, `.config`). `<section>` is the name in the heading, `{#section}`. From this file we make the page and the notebook. **Never edit code inside a `.qmd` page or a notebook of ours by hand and leave it there**: the next run of `sync-code.py` replaces it.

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
   python3 scripts/sync-code.py --take terminal     # the notebook -> lessons/terminal/ -> the page
   ```

### Experiments

`lessons/<lesson>/try.json` holds what the reader changes at the end. Each one has the file, the old and the new text (`swap`), a piece of the output that must appear (`expect`), and three texts in each language: the change, what you see, and why it matters even when an AI agent writes the code. We run every experiment, so do not guess a result:

```bash
.dev/envs/patoq-python/bin/python scripts/check-notebooks.py --try terminal
```

## Mirza

| His words | Where | Rule |
| --- | --- | --- |
| Notes under hard passages | `assets/simple.js` | one sentence, at most 170 signs, from daily life; then an example |
| What each line of code does (Persian) | `assets/explain/<lesson>.json` | at most 95 signs; `check-explain.py --add` writes the empty lines for you |
| Aim, do, check | `assets/brief.js` | [the rules of a pilot's checklist](https://arashabadi.github.io/patoq/contributors.html#clear-words) |
| Jokes | `assets/jokes.js` | kind, short, never about a person or a group |

He explains. He never replaces the correct text, and he never moves while the reader scrolls.

## Words

- Short sentences, simple words, one idea at a time. Say who does it.
- Both languages. The Persian is warm and spoken, without vowel marks. A technical word comes in Persian and once in English: نرمال‌سازی (normalization). If you know one language, write that one and say so.
- A source for every fact, linked where the reader needs it.
- No copied text or picture, unless its licence allows it. Then name the source and the licence.
- No patient data, phone number or anything private. Everything here is public, for ever.

## Screens

Try every change on a narrow window (390 pixels) and on a wide one, in both languages, and with the text size “Large”. Nothing may cover the text, nothing may be wider than the screen, and nothing may run while the reader only reads. No script may ask the browser for sizes in every frame of scrolling.

## An issue

Use one of [the two forms](https://github.com/arashabadi/patoq/issues/new/choose). One issue, one thing. A good issue has the address of the page, the sentence or the picture, what you expected, and, if it looks broken, your device and browser. For a new idea: what will the reader be able to do afterwards?

## A pull request

Before you open it

- [ ] it does one thing, on a branch of its own, and the title says it as an order: “Explain normalization with baskets”;
- [ ] for a new section or lesson, there is an issue where we agreed on it;
- [ ] `scripts/check.sh` ends with “All good”;
- [ ] you looked at the page on a phone width, in both languages;
- [ ] you read your own diff once, line by line, and nothing private is in it;
- [ ] if an AI helped, you checked every sentence and every number yourself, and you say so.

In the text, answer three questions: what changes for the reader, how you checked it, and what you are not sure about. Add a picture of the page if it looks different.

GitHub then runs the same checks. We read the change, perhaps ask something, and merge it. A maintainer writes the version and the history: `assets/book-head.html`, `CHANGELOG.md` and the end of `contributors.qmd`.

## Where things are

| You want to change | Open |
| --- | --- |
| The words of a lesson | `<lesson>.qmd`, outside the blocks marked `written by scripts/sync-code.py` |
| The code of a lesson | `lessons/<lesson>/`, or its notebook in `notebooks/` |
| What the code printed | nothing by hand: `check-notebooks.py --save <lesson>` writes `outputs.json` |
| The experiments | `lessons/<lesson>/try.json` |
| The versions of the tools | `envs/*.yml` |
| A picture that moves | `assets/figures.js`, `assets/nf-figures.js`, `assets/spatial-figures.js` |
| The practice terminals | `assets/shell-labs.js`, `assets/shell-core.js`, `assets/nf-labs.js` |
| How pictures and code stand on the page | `assets/lesson.js`, `assets/code.js`, `assets/book.css` |
| Mirza | `assets/mirza.js`, and his words in the table above |
| The questions and the games | `assets/quiz.js`, `assets/games.js` |
| The contents, the header, the languages | `assets/book.js` and `_quarto.yml` |
| The Markdown and PDF files, `/en/` and `/fa/` | `scripts/downloads.ts` |

[DEVELOPING.md](DEVELOPING.md) says how to prepare your computer and what each check does.

Be kind. Everybody here is learning.
