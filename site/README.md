# The site

How the book looks and moves. The words are not here: they are in [`book/`](../book/). `tools/assemble.py` puts both together.

| Folder | What is in it |
| --- | --- |
| `scripts/` | what every page needs |
| `figures/` | the pictures that move, and the line under each (`tips.js`) |
| `terminals/` | the practice terminals: `shell-core.js` is the small computer, `shell-labs.js` and `nf-labs.js` say what each step shows |
| `styles/` | `book.css` for every page, `home.css` for the first one |
| `pictures/`, `fonts/` | files as they are. No font comes from another server |
| `book-head.html`, `book-top.html`, `book-end.html` | what stands in the head, at the top and at the end of every page. **The version of the book is in the first one** |
| `_quarto.yml` | the settings of Quarto. The list of chapters comes from the folders of `book/` |

| Script | What it does |
| --- | --- |
| `book.js` | the header, the contents, search, language, day and night, size of the text, the way to the next page |
| `lesson.js` | puts a picture beside the text on a wide screen, and into the text on a small one |
| `code.js` | the code of a section. Press a line: only that line lights up, and Mirza says at the foot of the page what it does |
| `mirza.js` | Mirza: how he moves, his faces, and his one bubble. Whoever needs him calls `window.mirza`: `read` (line by line), `card`, `talk`, `feel`, `act`. Nobody else draws him |
| `paper.js` | paper: it makes a sheet out of a shape, and dresses small drawings in it. No picture, no library |
| `puppet.js` | the paper puppet on the stage of the first page: his body, his face, and what he can do (`ACTS`). `home.js` says when. Loaded only there |
| `puppet-paper.js` | where each sheet of his paper lies in `pictures/mirza-*.webp`. Made by `tools/bake-mirza.cjs`: never edit it |
| `film.js` | the film beside the photograph, on the page About |
| `mirza-life.js` | when he does what: his greeting, his offers, his memory, what he notices, how often he may speak |
| `seasons.js` | what he wears, what stands at the end of his line and what falls on it, by the month |
| `note.js` | the small window “Write about this part”: the passage, its address and its source go into a note for GitHub, into the editor of GitHub, or on the clipboard. Loaded only when somebody asks (`write` in `book.js`) |
| `sound.js`, `settings.js` | the small sounds and the window with every choice. Loaded only when somebody asks (`patoq.sound`, `patoq.settings` in `book.js`) |
| `words/<page>.js` | made by `tools/assemble.py`: what Mirza says on this page. A page never loads the words of another one |
| `download.js`, `offline.js`, `sw.js` | the window behind the download sign, and the copy of the book for a device without the internet. `sw.js` is installed only when a reader presses “Keep it”, and hands out only what `offline.js` put on its shelf |
| `formulas.js` | a formula: press a symbol, move a number. The words come from `formulas.json` of the lesson through `tools/formulas.py` |
| `games.js` | the three questions, and the game of each lesson |
| `home.js` | the first page: the field, where he sits, his day, and how he answers. What he plays for a question: `book/0-home/1-index/reactions.json` |
| `write-to-us.js`, `first-issue.js` | the form, and the two pictures of the page about the first note |
| `ltr.js` | small helpers that must load first: Mirza’s drawing, Latin words in Persian text, and what a small screen is (`FLOW`) |
| `ot-*.js` | the deeper part of the lesson on optimal transport |

Rules that are easy to break:

- Nothing is pinned over the text on a small screen. `FLOW` in `ltr.js` and the same query in `book.css` must stay equal.
- Never ask the browser for sizes in every frame of scrolling. Measure once, and again when the size changes.
- The line at the foot is moved with four transforms and nothing else (`fill` in `mirza.js`). Do not measure or draw in it.
- No animation without an end. Respect `prefers-reduced-motion`. Only Mirza is always alive: short acts with rests between them, seldom beside a text, and nothing runs in the rests.
- One Mirza, one bubble, always at the foot of the page. A picture or a code block never makes a bubble of its own.
- Mirza offers a thing once. What he remembers is kept in the reader's own browser and goes nowhere, and one press makes him forget it.
- Sizes are in `rem`, so that the reader’s choice of size reaches everything. Only the header has its own.
- Links between pages are relative. Files are reached with `window.PATOQ_ROOT`, because the pages live in `/en/` and `/fa/`.
