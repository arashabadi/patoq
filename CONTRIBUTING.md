# Helping PATOQ

Thank you. Small corrections are as welcome as new lessons. You can write in English or in Persian. The same guide, in both languages, is on the [contributors page](https://arashabadi.github.io/patoq/contributors.html#join).

## Choose a way

- **Ask or report, no code.** Use the [suggestion page](https://arashabadi.github.io/patoq/learning-map.html#ask) or open an [issue](https://github.com/arashabadi/patoq/issues). Tell us the page, what is wrong or missing, and a source if you have one.
- **Fix a sentence, in the browser.** Press “Edit on GitHub” at the end of the page, change the text, and open a pull request.
- **Add or change code.** Follow the notebook pattern below.
- **Add text or pictures.** See “On your own computer”.

## Code: the notebook pattern

Every lesson has one notebook, `notebooks/<lesson>.ipynb`. It opens in Google Colab, and all code in the book has its shape:

1. A title, then a setup cell, only if the lesson needs a tool that Colab does not have.
2. A heading for each section of the lesson, linked to that section.
3. Under it, the cells of that section.

A good cell

- makes its own small data and runs without the cells before it,
- prints something short that a reader can compare,
- has no path, name or data from your computer,
- is in English, with its comments, for both languages of the book,
- is Python with no first line, a terminal cell that begins with `%%bash -e`, or a Nextflow file that begins with `%%writefile name.nf`.

Code that needs Docker, a cluster or a model key stands in a text cell, with a sentence that says so.

### Send it

1. Fork the repository and open the notebook of the lesson in Colab. Change or add a cell, then run all of it once.
2. Choose File, “Save a copy in GitHub”: your fork, a new branch, the same path.
3. Open a pull request and say what the reader learns from it. GitHub runs all notebooks by itself.
4. On your computer, bring your cells into the lesson and the page. If you cannot, send the notebook alone and we do this step.

   ```bash
   python3 scripts/sync-code.py --take terminal      # notebooks/terminal.ipynb -> lessons/terminal/ -> the page
   ```

   This also removes the saved results from the notebook, because they can hold paths and names from your computer.

### Mirza's sentences

In the Persian book Mirza says what each line of code does. The sentences are in `assets/explain/<lesson>.json`: the line, then one short sentence in everyday Persian. For a new line:

```bash
python3 scripts/check-explain.py --add     # writes the new lines there, with an empty sentence for you to fill
python3 scripts/check-explain.py           # nothing missing, nothing too long
```

If you do not write Persian, leave this step to us.

## On your own computer

1. Install [Quarto](https://quarto.org/docs/get-started/) 1.7.32 or newer.
2. Fork the repository and make a branch.
3. Run `quarto preview` and change a page.
4. Run `quarto render` before you send your work. It also builds the Markdown and PDF files.
5. Open a pull request and say what changed for the reader.

[DEVELOPING.md](DEVELOPING.md) says how to run all the code and all the checks.

## Where things are

| You want to change | Open |
| --- | --- |
| The words of a lesson | the `.qmd` file with the same name |
| The code of a lesson | `notebooks/<lesson>.ipynb`, or the same code as files in `lessons/<lesson>/` |
| The versions of the tools | `envs/*.yml` |
| A moving picture | `assets/figures.js`, `assets/nf-figures.js`, `assets/spatial-figures.js` |
| What Mirza explains when you click | `assets/brief.js`, then run `node scripts/check-brief.cjs` |
| The questions at the end of a lesson | `assets/quiz.js` |
| The games | `assets/games.js` |
| The Nextflow examples | `assets/nf-labs.js` |
| The practice terminal | `assets/shell-labs.js` for the steps, `assets/shell-core.js` for the commands it knows |
| What Mirza says while you read | `assets/jokes.js` |
| The Contents and the order of pages | `assets/book.js` and `_quarto.yml` |
| The Markdown and PDF files | `scripts/downloads.ts` |

## How we write

- Short sentences and simple words. One idea at a time.
- Write both languages. The Persian is warm and spoken, without extra marks.
- Give a source for facts. Link it where the reader needs it.
- Do not copy text or pictures unless their licence allows it. Name the source and the licence.
- Do not put personal or patient data in the repository.

The full guide, with examples and the idea behind ASD-STE100, is on the [contributors page](https://arashabadi.github.io/patoq/contributors.html#clear-words).

Be kind. Everybody here is learning.
