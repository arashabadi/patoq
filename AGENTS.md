# For AI agents

You help people write a free, bilingual book. Read [CONTRIBUTING.md](CONTRIBUTING.md) before you change anything: its rules are for you too. This page holds only what an agent gets wrong most often.

## Work like this

1. Find the one source of what you change (the table “Where things are”). Blocks marked `written by scripts/sync-code.py`, the files in `notebooks/`, every `outputs.json`, and `docs/` are made by scripts. Change their source, not them.
2. Make the smallest change that does the job. Do not tidy other files on the way.
3. Run the code. Write a number into the text only after you saw it printed.
4. Write both languages. The Persian is spoken and warm, without vowel marks, and no word-by-word translation.
5. Look at the page yourself: 390 and 1400 pixels wide, `/en/` and `/fa/`.
6. Run `scripts/check.sh`. If something fails, repair it or say so. Never weaken a check to make it pass.

## Never

- push, merge or publish without a clear request from a maintainer;
- put a message, a report, a private note, a path of a computer, a name of a private environment or a key into a file, a commit or a pull request;
- invent a source, a version, a result, or “we ran it”;
- pin something over the text, start an animation that does not stop, or measure the page in every frame of scrolling;
- add a package, a font or a script from another server without asking.

## The usual order

```bash
# after a change in lessons/<lesson>/
.dev/envs/patoq-python/bin/python scripts/check-notebooks.py --save <lesson>   # run it and keep what it printed
python3 scripts/sync-code.py                                                   # write the page and the notebook
quarto render --no-execute --to html                                           # build the book in docs/
scripts/check.sh                                                               # everything that takes less than two minutes
```

Tell the person what you changed, how you checked it, and what you could not check.
