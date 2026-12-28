# What changed

The same history, in English and Persian, is at the end of the [contributors page](https://arashabadi.github.io/patoq/contributors.html#history).

## 1.7.0, 27 December 2026

- Mirza welcomes you on the first page and shows what the page can do: go down to the lessons, change the language, make the page light or dark, change the text size. He offers one thing at a time, only once, with the button beside his words. What he has offered is remembered in your own browser and goes nowhere.
- Press Mirza on any page and open “Settings”: language, colours and text size in one place.
- The buttons for colours and text size at the top say their name on a wide screen. Before this, the one for text size showed only two letters.
- On the first page Mirza walks along the line at the bottom while you scroll. The photograph is the same.
- For contributors: his offers and his acts are in `site/scripts/mirza.js`, and site/README.md says when he may move.

## 1.6.1, 27 December 2026

- The notebook of “Boxes for single-cell data” now also installs Seurat. Without it, anndataR stopped in Colab with an error when it turned one box into the other.

## 1.6.0, 27 December 2026

- A new lesson in “Your workbench”: [Boxes for single-cell data](https://arashabadi.github.io/patoq/data-structures.html). Every drawer of AnnData, MuData, SpatialData and Seurat, how they answer to each other, the versions of December 2026, and the old lines that AI agents still write.
- Its pictures are in `site/figures/box-figures.js`.
- The Python of the book is now 3.13, with NumPy 2.4, pandas 2.3, Scanpy 1.13 and anndata 0.14. The numbers in the older lessons stayed the same.
- Notebooks can install R packages. On your own computer they are in `.dev/rlib`; tools/README.md says how.

## 1.5.1, 27 December 2026

- After a reader changes the language with the button, every link on the page opens in that language. Before this, many links kept the language in which the page was opened. The page check now tests it.
- On a phone, one menu button holds every page and setting: Contents, Questions, Library, Contributors, GitHub, colours and text size. The contributors page had no link there.
- The Nextflow lessons explain why Groovy and Bash stand in one file, and link to the lesson on both.
- A rule for examples in AGENTS.md: they come from ordinary life and do not have to fit the theme of the book.

## 1.5.0, 27 December 2026

- Four new lessons in “Your workbench”, for people who never wrote code. After them you can read, check and repair most of the code that AI agents write for omics data: [Read Python](https://arashabadi.github.io/patoq/python.html), [Python for omics](https://arashabadi.github.io/patoq/python-omics.html), [Read R](https://arashabadi.github.io/patoq/r.html) and [Read Bash and Groovy](https://arashabadi.github.io/patoq/bash-groovy.html).
- A new kind of picture runs code line by line and shows what the computer knows at that moment (`site/figures/code-figures.js`).
- Notebooks can hold R code, and the ones that need Scanpy install it.

## 1.4.2, 27 December 2026

- The contributors page explains how to add a lesson, how Mirza thinks, how to name a branch, and which files a tool writes.
- `tools/new-lesson.py` makes the folder of a new lesson with every file it needs. The check finds a TODO that nobody filled in.
- The branch `gh-pages` holds only the site of today.

## 1.4.1, 27 December 2026

- The first lines of README.md say which version a copy was made from, so a fork shows it at once. `tools/version.py` raises the number, and `tools/check.sh` finds a place that says another one.
- The check of the rules also runs on computers that keep Python's cache files.

## 1.4.0, 27 December 2026

For readers

- Mirza’s notes are in the PDF and Markdown files too.
- The history on the contributors page goes back to the first list of links in 2023.
- All addresses are the same as before.

For people who work on the book

- **One lesson is one folder**, `book/<part>/<number>-<address>/`, with its text, code, Mirza’s words, experiments and results. Before this, a lesson was spread over ten places. The table “Where things went” in CONTRIBUTING.md helps with older copies.
- `site/` holds how the book looks, `tools/` what builds and checks it. Each folder has a README. `tools/assemble.py` puts them together, so moving a folder never changes an address.
- Text files hold only text: the code is no longer copied into them.
- `tools/read.py` prints a lesson or a section as plain text in one language. An AI agent reads a lesson with 1,000 to 4,000 tokens instead of opening the repository.
- AGENTS.md is a complete guide for every AI agent: where things are, how we decide, what to do for each kind of work, branches, versions.
- PRIVACY.md holds all privacy rules in one place, with the list of channels that the book links to. The check reads that list.
- CONTRIBUTING.md says how to keep a fork close to `main`, and how your name comes among the contributors.

## 1.3.0, 27 December 2026

- **Phones.** Nothing is pinned over the text any more. Each picture and each terminal stands in the text, beside the words it belongs to. A button shows a picture on the whole screen. The bar at the foot is one line, with Mirza and “Explain”.
- **Code where it is taught.** The complete code of a section stands right after its picture, followed by what it printed when we ran it. In Persian, Mirza explains it piece by piece, beside the code or above it. The end of a lesson no longer repeats the code.
- **Experiments.** The end of each lesson, and of its notebook, says what to change, what you will see, and why it matters even when an AI agent writes the code. There are 38, and `check-notebooks.py --try` runs all of them.
- **Mirza’s notes.** 50 hard passages have a sentence from daily life and an example. Press him for the plain version, a checklist, the words of the section, or a game.
- **Size of the text:** small, medium or large, in the header.
- **Rules.** CONTRIBUTING.md is new, AGENTS.md is for AI agents, issues and pull requests have forms, and `scripts/check.sh` runs all the checks.

## 1.2.4, 26 December 2026

- The address says the language: `/en/` or `/fa/`, on every page. The language button changes the address and keeps your place. An address without a language opens the English page, and old links still work.
- Mirza is calm. In a lesson he stays where he is while you scroll, and walks once when you stop in another part. On the first page he stands in three places, and the winding line is now one straight line under each row.
- The first page at rest took about 30% of a processor core for its moving line. Now it takes about 1%.
- A new icon: an open book with three cells below it. Together they are the letter پ of پاتوق. The icon on phones was cut in the wrong place, and is whole again.

## 1.2.3, 26 December 2026

- In the Persian book Mirza explains the code line by line, in everyday words, while you scroll or when you press a line. The 1,367 sentences are in `assets/explain/`, and `scripts/check-explain.py` finds a line without one.
- There is one set of notebooks, and all of it is in English.
- A PDF or Markdown file from the book shows the version and the day you took it, inside the file and in its name.
- The notebook of the Conda lesson builds its room again from the recipe. Before this it stopped there on a new computer such as Colab.

## 1.2.2, 26 December 2026

- The book shows its own history, at the end of the contributors page. The version at the foot of each page leads there.

## 1.2.1, 26 December 2026

- Every lesson has a notebook, `notebooks/<lesson>.ipynb`, with a button that opens it in Google Colab. GitHub runs all 19 of them after each change.
- Above its title, each lesson shows its part of the book and the other lessons of that part.
- Pages no longer wait for Google Fonts. Where that server is slow or closed, they opened late or stayed empty.
- “How to help” is in clear groups, with the notebook pattern for new code, how to send a pull request, and a map of the repository.
- The code sections name only the versions that each lesson uses, and they say which blocks we have not run ourselves.
- The link can choose the language: `/fa`, `/en`, and for one page `/fa/terminal.html`. Without it the book opens in English.
- Mirza puts on his running headband when you scroll fast, and each frame of the scrolling costs less work.
- The code on the pages is again exactly the code of the files. A fault in our script had turned some `\n` into real new lines.
- Dead links, wrong lesson titles under the figures, a doubled list in the Contents and pictures without a description are repaired.

## 1.2.0, 26 December 2026

PATOQ came out: a free and interactive book in English and Persian, with Mirza, the moustached agent of Arash, as your guide.

## 1.1.0, 26 December 2026

- A practice terminal, with three new lessons: the terminal, Git and GitHub, Conda and Docker.
- Longer and more scientific text in every lesson, and a search in both languages.

## 1.0.0, 26 December 2026

- The book is built again from zero, with Mirza as the guide: shorter lessons in both languages, four on Nextflow, one on spatial biology, checklists, questions, and Markdown and PDF files.

## Before the numbers

- November 2026: English and Persian, day and night, and the first pictures that move.
- May 2025: the list becomes a book on the web, made with Quarto.
- August 2024: a learning roadmap and a puzzle join the list.
- June 2023: a list of good links on GitHub.
