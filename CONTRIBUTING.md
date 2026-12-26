# Helping PATOQ

Thank you. Small corrections are as welcome as new lessons. You can write in English or in Persian.

## The easy way, without code

Use the [suggestion page](https://arashabadi.github.io/patoq/learning-map.html#ask), or open an [issue](https://github.com/arashabadi/patoq/issues). Tell us the page, what is wrong or missing, and a source if you have one.

## The other way, with code

1. Install [Quarto](https://quarto.org/docs/get-started/) 1.7.32 or newer. You need nothing else.
2. Fork the repository and make a branch.
3. Run `quarto preview` and change a page. Each lesson is one `.qmd` file.
4. Run `quarto render` before you send your work. It also builds the Markdown and PDF files.
5. Open a pull request and say what changed for the reader.

To run or change the code of the lessons, read [DEVELOPING.md](DEVELOPING.md).

## Where things are

| You want to change | Open |
| --- | --- |
| The words of a lesson | the `.qmd` file with the same name |
| The code of a lesson | `lessons/<page>/`, then run `python3 scripts/sync-code.py` |
| A moving picture | `assets/figures.js`, `assets/nf-figures.js`, `assets/spatial-figures.js` |
| What Mirza explains when you click | `assets/brief.js`, then run `node scripts/check-brief.cjs` |
| The questions at the end of a lesson | `assets/quiz.js` |
| The games | `assets/games.js` |
| The Nextflow examples | `assets/nf-labs.js` |
| The practice terminal | `assets/shell-labs.js` for the steps, `assets/shell-core.js` for the commands it knows |
| What Mirza says while you read | `assets/jokes.js` |
| The Contents and the order of pages | `assets/book.js` and `_quarto.yml` |
| The Markdown and PDF files | `scripts/downloads.ts` |
| The version | `assets/book-head.html`, and write it in `CHANGELOG.md` |

## How we write

- Short sentences and simple words. One idea at a time.
- Write both languages. The Persian is warm and spoken, without extra marks.
- Give a source for facts. Link it where the reader needs it.
- Do not copy text or pictures unless their licence allows it. Name the source and the licence.
- Do not put personal or patient data in the repository.

The full guide, with examples and the idea behind ASD-STE100, is on the [contributors page](https://arashabadi.github.io/patoq/contributors.html#clear-words).

Be kind. Everybody here is learning.
