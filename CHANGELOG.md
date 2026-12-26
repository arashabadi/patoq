# Changes in PATOQ

The version is one line in `assets/book-head.html`. The pages, the downloads and `llms.txt` read it from there.

- First number: the book changes its shape. Old links or lessons may move.
- Second number: a new lesson, a new part or a new tool.
- Third number: corrections and small improvements.

Add a few lines here with every new version.

## 1.2.1, 26 December 2026

- “How to help” is in clear groups: choose a way, what we need most now, on your own computer, before you send it, what happens next.
- The code sections name only the versions that each lesson really uses, and they say which blocks we have not run ourselves because they need Docker, a cluster or a model key.
- The answers under the figures call each lesson by its real title.

## 1.2.0, 26 December 2026

- Every section of every lesson now has its complete code in the book, ready to copy: 136 files in `lessons/`, written into the pages by `scripts/sync-code.py`.
- The code says which versions it was run with. The versions come from the new Conda files in `envs/`.
- `scripts/check-code.sh` runs all of that code on your own computer. 122 files run here; the rest need Docker, a cluster or a model key.
- The Nextflow lessons follow Nextflow 26.10.9, checked against the official documentation: typed `params`, the `output` block, records, `nextflow module`, `resourceLimits` and agents.
- [DEVELOPING.md](DEVELOPING.md) for anybody who forks the book.
- One order for the whole book, on the home page, in the contents and in the sidebar: start here, your workbench, Nextflow, fields, go deeper, find. The terminal, Git and Conda now have their own row on the home page instead of hiding inside “a field”.
- The Nextflow bench says what each lab was for and what to do with it next, for all 39 of them.
- Eighteen figures now answer with something to do, not only a picture: your weakest side and the first lesson to read, how deep a pileup must be before you call a variant, how many workers are worth asking for, what a positive test is worth for a rare disease, why shares are not amounts, and so on. The answer follows what you move, and on a phone it sits under the reading instead of squeezing the picture.
- The home page lost its list of people, which belongs on the contributors page, and the photograph no longer opens a window. Mirza's way down the page is shorter.
- Old images and drafts that nothing used are gone.

## 1.1.0, 26 December 2026

- Three new lessons with a practice terminal: the terminal, Git and GitHub, Conda and Docker. Type any command; nothing real runs.
- The text of every lesson is longer and more scientific, with worked numbers beside the pictures.
- The Nextflow lessons explain caching, work folders, settings, retries, modules and records, checked against the official documentation.
- The version stands beside the name of the book. The photo on the home page opens nothing, and the people behind the book are on the contributors page.
- Search the whole book in both languages with the / key. Contents shows the lessons in reading order.
- Mirza stays on the line at the bottom, tells a joke for each section, and gives his briefing when you click.
- The form for questions is on the questions page. The contributors page explains how to help.

## 1.0.0, 26 December 2026

- Every lesson is shorter, simpler and works in English and in Persian.
- Four Nextflow lessons, adapted from the Nextflow community training.
- An introduction to spatial biology.
- Mirza explains each part in three short lines when you click.
- Three questions at the end of a lesson give you a seal. Seals and points stay in your own browser.
- Every lesson, and the whole book, can be downloaded as Markdown and PDF in both languages.
- `llms.txt` helps AI agents find the lessons.
- A guide to writing clearly, for contributors.
