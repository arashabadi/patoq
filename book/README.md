# The book

**Version 1.7.0**

One folder for each part, one for each lesson, in reading order. The name after the number is the address on the web: `2-workbench/1-terminal` is <https://arashabadi.github.io/patoq/en/terminal.html>. This page is written by `tools/read.py --write-map`.

| In a lesson folder | |
| --- | --- |
| `text.qmd` | the text, in both languages |
| `mirza.json` | what Mirza says: notes, checklist, links, jokes, the three questions, the game |
| `code/` | one file for each section, with the name of the section |
| `explain.json` | what each line of code does, `[English, Persian]` |
| `experiments.json` | what the reader changes at the end |
| `results.json` | what the code printed. A tool writes it |

`shared/` holds the words of Mirza that fit every lesson. `parts.json` holds the names of the parts.

**To read without opening all of this:** `python3 tools/read.py terminal` prints one lesson in one language as plain text, and `python3 tools/read.py terminal find-lines` one section. The size below is what the English text of a lesson costs an AI agent, in thousands of tokens, without the code.

## 0. Home · خونه

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-index`](0-home/1-index/text.qmd) | Home · خونه | 0.0k |  |

## 1. Start here · شروع

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-prerequisites`](1-start-here/1-prerequisites/text.qmd) | Where to begin · از کجا شروع کنیم | 1.3k | first-pattern, pattern-in-dna, your-place |
| [`2-biology_fundamentals`](1-start-here/2-biology_fundamentals/text.qmd) | Biology · زیست‌شناسی | 1.9k | gene-expression, from-letters-to-protein, one-genome-many-cells, try |
| [`3-mathematics_fundamentals`](1-start-here/3-mathematics_fundamentals/text.qmd) | Luck and numbers · شانس و عددها | 2.5k | uncertainty, signal-and-noise, many-tests, pca, try |
| [`4-computer_science_fundamentals`](1-start-here/4-computer_science_fundamentals/text.qmd) | Thinking in steps · فکر کردن قدم‌به‌قدم | 3.2k | algorithm, search, git, try |

## 2. Your workbench · میز کار

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-terminal`](2-workbench/1-terminal/text.qmd) | The terminal · خط فرمان | 2.2k | where-am-i, look-inside, find-lines, join-tools, keep-the-answer, many-files, move-and-remove, packed-files, your-own-command, read-the-error, your-computer, sheet, try |
| [`2-git-github`](2-workbench/2-git-github/text.qmd) | Git and GitHub · گیت و گیت‌هاب | 2.8k | start-a-diary, choose, take-the-photo, see-the-change, go-back, leave-things-out, a-second-road, join-the-roads, two-stories, take-it-back, send-it, get-it-back, pull-requests, your-computer, sheet, try |
| [`3-conda-docker`](2-workbench/3-conda-docker/text.qmd) | Conda and Docker · کاندا و داکر | 2.7k | part-1, make-a-room, walk-in, two-versions, the-right-shelf, write-the-recipe, part-2, first-box, borrow-a-tool, lend-a-folder, what-stays, build-a-box, which-one, your-computer, sheet, try |
| [`4-python`](2-workbench/4-python/text.qmd) | Read Python · پایتون رو بخون | 2.2k | a-name-for-a-value, many-in-a-row, a-word-and-its-meaning, again-and-only-if, a-recipe-with-a-name, the-dot, a-table, read-the-error-from-below, read-what-an-agent-wrote, try |
| [`5-python-omics`](2-workbench/5-python-omics/text.qmd) | Python for omics · پایتون برای اومیکس | 1.9k | rows-and-columns, join-by-name, the-box-called-anndata, the-usual-script, raw-or-not, cells-are-not-patients, ask |
| [`6-r`](2-workbench/6-r/text.qmd) | Read R · R رو بخون | 1.6k | the-arrow-and-the-row, nothing-is-something, a-data-frame, groups-have-an-order, the-formula, genes-in-rows, two-languages |
| [`7-bash-groovy`](2-workbench/7-bash-groovy/text.qmd) | Read Bash and Groovy · بش و گرووی رو بخون | 1.8k | one-word-or-two, a-careful-script, a-loop-over-samples, a-small-recipe-in-braces, two-kinds-of-dollar, repair-a-process, which-language |
| [`8-data-structures`](2-workbench/8-data-structures/text.qmd) | Boxes for single-cell data · جعبه‌های داده تک‌سلولی | 2.6k | ten-drawers, cut-the-box, two-measurements, where-is-the-cell, the-seurat-cupboard, side-by-side, old-lines, which-box, what-changed |

## 3. Nextflow · نکست فلو

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-nextflow-intro`](3-nextflow/1-nextflow-intro/text.qmd) | What it is · نکست فلو چیه؟ | 2.6k | a-channel, the-old-pain, the-story, orchestration, the-language, one-pipeline-many-places, five-words, four-friends, first-lines, a-way-to-work, agents, skills, credit |
| [`2-nextflow-run`](3-nextflow/2-nextflow-run/text.qmd) | Run it · اجراش کن | 1.9k | part-1, hello, work-folder, many-inputs, resume, whole-pipeline, part-2, settings, defaults, profile, another-machine, share-settings, keep-results, part-3, timeline, history, rehearse, clean-up, part-4, from-github, pin-a-version, your-computer, credit |
| [`3-nextflow-build`](3-nextflow/3-nextflow-build/text.qmd) | Build it · خودت بساز | 2.2k | part-1, a-process, an-input, an-output, part-2, a-channel, open-the-packet, from-a-table, part-3, next-step, wait-for-all, two-outputs, part-4, one-file-each, part-5, command-not-found, part-6, where-to-run, profiles, yours, your-script, with-an-agent, try, credit |
| [`4-nextflow-real`](3-nextflow/4-nextflow-real/text.qmd) | Real data · با داده واقعی | 1.8k | part-1, samplesheet, test-profile, results, part-2, memory, cluster, part-3, nf-test, snapshot, part-4, local-model, try, credit |

## 4. Fields · حوزه‌ها

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-omics-data`](4-fields/1-omics-data/text.qmd) | Counting molecules · شمردن مولکول‌ها | 4.2k | transcriptomics, genomics, epigenomics, proteomics, metagenomics, network-and-pathway-analysis, try |
| [`2-spatial-intro`](4-fields/2-spatial-intro/text.qmd) | Spatial biology · زیست‌شناسی فضایی | 2.8k | why-space, resolution, two-families, three-records, picture-to-cells, intensity-scale, tile-borders, design, first-python, road, try, credit |
| [`3-spatial-python`](4-fields/3-spatial-python/text.qmd) | Inside a tissue · توی بافت | 2.7k | near-is-not-contact, lab, spatial-foundation-labs, flat-pictures, mixed-spots, line-up-two-slices, cells-or-animals, a-good-average, try |
| [`4-modeling-simulation`](4-fields/4-modeling-simulation/text.qmd) | Models · مدل‌ها | 3.7k | steady-state, systems-biology, molecular-modeling-and-dynamics, computational-pharmacology-and-drug-design, computational-ecology-evolution-and-phylogenetics, mathematical-modeling-of-biological-systems, try |
| [`5-specialized-topics`](4-fields/5-specialized-topics/text.qmd) | Designing life · طراحی زیستی | 3.7k | synthetic-biology, genetic-engineering, artificial-intelligence, clinical-bioinformatics, personalized-medicine, try |

## 5. Go deeper · عمیق‌تر

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-optimal-transport`](5-deeper/1-optimal-transport/text.qmd) | Optimal transport · انتقال بهینه | 2.1k | ot-start, the-cheapest-plan, cells-on-two-days, how-sure, cells-divide, deeper |
| [`2-integrated-platforms`](5-deeper/2-integrated-platforms/text.qmd) | Work others can repeat · کاری که بشه تکرارش کرد | 4.3k | workflow-management-systems, devops-for-bioinformatics, high-performance-computing-hpc, data-visualization-techniques, try |
| [`3-research-directions`](5-deeper/3-research-directions/text.qmd) | Research with AI · پژوهش با هوش مصنوعی | 4.1k | ai-reads-tablets, the-lazy-guess, habits, check-ai, try |

## 6. Find · پیدا کن

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-learning-map`](6-find/1-learning-map/text.qmd) | Questions · سوال‌ها | 1.5k | ask |
| [`2-atlas`](6-find/2-atlas/text.qmd) | Words · واژه‌ها | 1.2k |  |
| [`3-additional-resources`](6-find/3-additional-resources/text.qmd) | Library · کتابخونه | 5.5k | first-steps, persian-resources, courses, videos, biology-and-drawing, single-cells, genes-and-rna, molecules, python, r-and-statistics, lists, book-papers |
| [`4-suggest`](6-find/4-suggest/text.qmd) | First time on GitHub · اولین بار توی گیت‌هاب | 0.3k | first-time, a-good-issue |
| [`5-contributors`](6-find/5-contributors/text.qmd) | Contributors · مشارکت‌کننده‌ها | 4.8k | join, everyone, ai, clear-words, history |

The whole book in English is about 76k tokens. On the web it is one file, with the code: <https://arashabadi.github.io/patoq/downloads/patoq-en.md>.
