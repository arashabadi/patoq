---
title: "Thinking in steps"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/computer_science_fundamentals.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/computer_science_fundamentals.html>

# How do you explain a job to a machine that knows nothing?

In small steps, each so clear that it cannot be misunderstood.

## A wall that tells you how to build it.

Imagine making a mural from glazed bricks like the ones you’d see in an ancient Persian palace. I’ve numbered the pieces, like the bags in a furniture kit. Can you put them in order?

> **Mirza: “Add salt until it is good” is fine for a cook. A machine asks: how many grams, and what is good?**
>
> An algorithm is a recipe for somebody who has never eaten.

Here’s my rule. Read the mark, place the brick, then pick up the next one. You can follow the rule before you know what the whole wall looks like.

Look at what the rule really contains: an input (the pile of bricks), an order, a step that repeats, and a moment to stop. Almost every program is built from these few things: do this, then that; repeat; and *if* something is true, do something else. “If the mark is missing, put the brick aside” is such a choice. Beginners forget it most often, and real data is full of missing marks.

> **Mirza: An algorithm is a recipe for a cook who never guesses.**
>
> “Add some salt” does not work. “Add 5 grams. If there is no salt, stop and tell me” does.

A list of clear steps like this is an algorithm. A program is an algorithm written in a language a computer can follow, such as [Python](https://www.python.org/) or [R](https://www.r-project.org/).

Here is a small one from biology, in words: go through a DNA text letter by letter, count G and C, divide by the length. In Python it is one line: `(seq.count("G") + seq.count("C")) / len(seq)`. For GATTACA that is 2 of 7, about 0.29. Now ask what it should do with an empty text, or with the letter N, which means “unknown”. Answering that is most of the work.

<img src="figures/bricks-en.svg" style="width:62.0%" alt="Marked bricks finding their places" />

``` python
# The wall: read the mark, place the brick, take the next one
pile = [("lion", 3), ("flower", 1), ("archer", 4), ("wing", 2), ("broken", None)]
wall, aside = {}, []

for brick, mark in pile:
    if mark is None:
        aside.append(brick)
    else:
        wall[mark] = brick
print([wall[m] for m in sorted(wall)], "aside:", aside)

# The same idea in biology: the share of G and C in a DNA text
def gc_share(seq):
    known = [letter for letter in seq.upper() if letter in "ACGT"]
    if not known:                   # an empty text, or only N
        return None
    return sum(letter in "GC" for letter in known) / len(known)

for seq in ("GATTACA", "GGNNCC", ""):
    print(repr(seq), gc_share(seq))
```

What it printed when we ran it:

``` default
['flower', 'wing', 'lion', 'archer'] aside: ['broken']
'GATTACA' 0.2857142857142857
'GGNNCC' 1.0
'' None
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb#scrollTo=section-algorithm)

## Find one name among a thousand.

You have a list of 1,024 names in alphabetical order. You could check them one by one. In the worst case that is 1,024 looks.

> **Mirza: You do not read a dictionary from page one to find “tea”. You open it in the middle.**
>
> Too far? Take the left half, and again. Ten openings are enough for a thousand pages.

Or open the list in the middle and ask: before or after? One question removes half of the names.

Each question halves what is left: 1,024, 512, 256 and so on down to 1. The number of halvings is the logarithm to base 2, and 2 multiplied by itself ten times is 1,024. This only works because the list is sorted. Sorting costs time once, and then every search is cheap. The same trade is everywhere: prepare the data well, and later questions become fast.

> **Mirza: You never look for a name in a phone book page by page. You open it in the middle.**
>
> Too far? Take the left half. Not far enough? The right one. Ten times, and a book of a thousand pages is down to one.

Ten questions are enough. For a million names, twenty. A better method often helps more than a faster computer.

Programs that place reads on a genome use the same idea. Nobody compares a read with all three billion places. The genome is first turned into an index, a kind of sorted book of all its endings, and then each read finds its place in a few small steps. A machine twice as fast would halve the time of the slow way. The index makes it millions of times faster.

<img src="figures/halve-en.svg" style="width:62.0%" alt="Finding one name by halving the list" />

``` python
def one_by_one(names, wanted):
    for looks, name in enumerate(names, 1):
        if name == wanted:
            return looks

def halving(names, wanted):
    low, high, looks = 0, len(names) - 1, 0
    while low < high:
        middle = (low + high) // 2
        looks += 1                  # one question: is it after the middle?
        if wanted > names[middle]:
            low = middle + 1
        else:
            high = middle
    return looks if names[low] == wanted else None

for size in (1024, 1_000_000):
    names = [f"gene_{i:07}" for i in range(size)]       # already sorted
    most = max(halving(names, names[0]), halving(names, names[-1]))
    print(f"{size:,} names: up to {one_by_one(names, names[-1]):,} looks, or {most} questions")
```

What it printed when we ran it:

``` default
1,024 names: up to 1,024 looks, or 10 questions
1,000,000 names: up to 1,000,000 looks, or 20 questions
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb#scrollTo=section-search)

## Save every step, not only the last.

I changed a file yesterday and now I want my old version back. [Git](https://git-scm.com/book/en/v2) remembers the versions I committed. Drag the handle to travel back in time.

A commit is a snapshot of all your files at one moment, with a short note, a date and a name. Git gives each one a long code made from its contents, so nobody can quietly change the past. When you publish, you can write that code in the paper, and a reader can fetch exactly the version that made your figure.

> **Mirza: Before you cut your own hair, take a photo.**
>
> Git takes that photo of your files, as often as you like. My moustache has 214 versions.

I try new ideas on a [branch](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell). I can come back to the main version whenever I need it.

If the idea works, join the two roads. If not, leave it. In six months this history will tell you what you did and why.

Joining two roads is called a merge. If both changed the same line, Git stops and asks you to choose. That is not an error, it is good manners. Two habits help: commit small steps that do one thing, and write why, not what. “Remove sample 7, wrong tissue” is worth more than “update”. Keep big data files out of Git; store them elsewhere and keep the link. You can practise all of it in [the Git lesson](https://arashabadi.github.io/patoq/en/git-github.html).

<img src="figures/commits-en.svg" style="width:62.0%" alt="Going back through saved versions" />

``` bash
# A safe place: a new, empty folder
cd "$(mktemp -d)"
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"

echo "threshold = 10" > settings.txt
git add settings.txt
git commit -qm "Start with threshold 10"

# Try an idea on its own road
git switch -qc stricter
echo "threshold = 20" > settings.txt
git commit -qam "Use 20, because 10 keeps empty drops"

# Back to the main road: the file is the old one again
git switch -q main
cat settings.txt

# The idea worked, so join the roads
git merge -q stricter
cat settings.txt

# See every step, and read an old version without changing anything
git log --oneline --graph
git show HEAD~1:settings.txt
```

What it printed when we ran it:

``` default
threshold = 10
threshold = 20
* 8402362 Use 20, because 10 keeps empty drops
* 866c6df Start with threshold 10
threshold = 10
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb#scrollTo=section-git)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Let the unknown letters count too.**

  ``` default
  -  if letter in "ACGT"]
  + ]
  ```

  GGNNCC falls from 1.0 to 0.67. No error, only another number.

  The program did what it was told. Missing data hurts most when nothing complains.

- **Make the list four times longer.**

  ``` default
  - (1024, 1_000_000)
  + (1024, 4_000_000)
  ```

  One by one needs four times more looks. Halving needs only two more questions: 22 instead of 20.

  A good method hardly notices that the data grew. Before you pay for a bigger machine, look at the method.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb) also runs in Jupyter. The files are in [`4-computer_science_fundamentals/code/`](https://github.com/arashabadi/patoq/tree/main/book/1-start-here/4-computer_science_fundamentals/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, Bash 3.2, Git 2.50.

## Try it yourself

Write the steps for making tea so that a person who has never seen a kitchen could follow them. Give the list to a friend and watch where they get stuck.

That is what debugging feels like.

## Read the source

- [Basic local alignment search tool](https://doi.org/10.1016/S0022-2836(05)80360-2)

  Altschul and others. Journal of Molecular Biology, 1990

  BLAST. A clever search that made it possible to compare a sequence with a whole library.

- [Ten Simple Rules for Taking Advantage of Git and GitHub](https://doi.org/10.1371/journal.pcbi.1004947)

  Perez-Riverol and others. PLOS Computational Biology, 2016

  How scientists use Git, step by step.

- [Good enough practices in scientific computing](https://doi.org/10.1371/journal.pcbi.1005510)

  Wilson and others. PLOS Computational Biology, 2017

  Simple habits for people who are just starting to work with data.

- [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2)

  Harris and others. Nature, 2020

  The library under most scientific work in Python.

### Tools, courses and a short Git tutorial

This list is in English.

- *Bioinformatics Data Skills* by Vince Buffalo

### Git basic resources

#### Books

- [head first git](https://i-love-git.com/)

#### Online courses

- [git - the simple guide - no deep shit!](https://rogerdudler.github.io/git-guide/)
- [Git Tutorial - Medium by Jaaeehoonkim](https://medium.com/@jaaeehoonkim/git-tutorial-1-31d0b1db1940)

### Git advanced resources

#### Books

- The best and most reliable: [Free book of Pro Git](https://git-scm.com/book/en/v2)
- [Happy Git and GitHub for the useR](https://happygitwithr.com/)

#### Online courses

- [Introduction to Git and GitHub](https://www.coursera.org/learn/introduction-git-github) on Coursera

### Git in Persian

- [دوره رایگان، جذاب و خیلییی کوتاه گیت جادی تو فرادرس](https://faradars.org/courses/fvgit9609-git-github-gitlab)
- [Milad Bahrami youtube playlist](https://www.youtube.com/playlist?list=PLhpS3tgUDZcpamFNTdjXyRKzFGaBAkcLq)
- [Ashkan Rahmani youtube playlist](https://www.youtube.com/playlist?list=PLG-hncsy5aQ4keIG-pNoGj-zzU7TpFNPR)
- [Git mag youtube playlist](https://www.youtube.com/playlist?list=PL1xdRbCBrpofX93iVIkyujskR4cCy261S)
- [Salar Hagh youtube playlist](https://www.youtube.com/playlist?list=PLprvbQiR3cN9M3g22ui3MiEFkqLpVubAU)
- [neolearn youtube video](https://www.youtube.com/watch?v=TEx_mRpIDkA)
- [Sarvin Style Coding youtube video](https://www.youtube.com/watch?v=xDdal3QSypE)

### Git fast tutorial

<img src="figures/git_finalfinal.jpg" style="width:62.0%" alt="Source: Google Images" />

#### What is Version Control?

Imagine you’re writing a research paper. You make changes, save different versions, and sometimes want to go back to previous versions. Version control is like having a time machine for your files - it helps you track changes, collaborate with others, and maintain a history of your work.

Git was made by Linus Torvalds, the same person who made Linux! It is like a super-powered save system. Instead of saving files with names like `paper_FINAL_final_UPDATED_NEW.docx` or `proj_NEW_LASTEST.R`, Git keeps track of all changes automatically.

#### Basic Git Concepts & Commands

- **Repository (Repo)**: Think of it as a project folder that Git watches. Like a photo album that keeps track of all your project’s versions. **Local repo** is a copy of the remote repo on your computer. **Remote repo** can be the version stored on GitHub or GitLab.

- **Commit**: Like taking a snapshot of your work. Each commit is a saved point you can return to. Like saving a checkpoint in a video game or giving your file a name/version.

<img src="figures/git-medium.png" style="width:62.0%" alt="Git in a nutshell - Source" />

- **Branch**: Like creating a parallel universe for your work. You can experiment without affecting the main project. Like writing a draft of your paper without changing the original. Also can be used to collaborate with others, simultaneously working on the same project! You can **Merge** your changes back to the main branch after you are done. Master/Main branch is the main branch of the repo.

<img src="figures/git-branches-merge.png" style="width:62.0%" alt="Git Branches - Source" />

``` bash
# Start a new project (create a new repository)
git init

# Check the status of your files
git status

# Add files to be saved (staging)
git add filename.txt    # Add specific file
git add .              # Add all files

# Save your changes (commit)
git commit -m "Description of changes"

# See your project history
git log

# Reset your branch to the latest commit. Careful: this deletes every change you have not committed
git reset --hard
```

#### GitHub: Your Project’s Home on the Internet

<img src="figures/github.jpg" style="width:62.0%" alt="GitHub vs Bitbucket vs GitLab" />

GitHub is like a social network for your code. It’s where you can store your projects online, collaborate with others and share your work with the world. GitHub has **Repository Hosting** - a cloud storage specifically for code, **Issue Tracking** - a to-do list for your project and bug reporting, **Pull Requests** - suggesting changes to someone else’s work or requesting changes to your own work, **Code Review** - peer review process for your code, and **CI/CD** features. Common workflows in GitHub: **Fork a Repository**: Like making a copy of someone else’s project. You can modify it without affecting the original. **Push Changes**: Like uploading your changes to GitHub. **Clone a Repository**: Like downloading a project to your computer.

``` bash
# Clone a repository
git clone https://github.com/username/repository.git

# Get updates from remote repository
git pull

# Send your changes to remote repository
git push
```

#### Common Scenarios and Best Practices

When working with Git, follow these key practices: write short & clear commit messages to document changes, create feature branches for new work, keep your local copy updated regularly, and review changes before committing. For beginners, **start with basic commands and simple projects**, you can utilize visual tools like GitHub Desktop or VS Code’s Git integration but I prefer to use the command line (more straightforward), learn from mistakes. Git maintains history so you can always revert!!

What usually happens daily:

1.  **Starting a New Project**

    ``` bash
    git init
    git add .
    git commit -m "Initial commit"
    ```

- **Note**: I prefer to initialize a new repository in GitHub with a README file and LICENSE, and then clone it to my local machine.

2.  **Updating Your Work**

    ``` bash
    git pull
    # Make changes
    git add .
    git commit -m "Description of changes"
    git push
    ```

3.  **Working with Branches**

    ``` bash
    git checkout -b new-branch-name
    # Make changes
    git add .
    git commit -m "Description of changes"
    git push
    git checkout main
    git merge new-branch-name
    ```

<img src="figures/git-bcell-r.png" style="width:62.0%" alt="Git and B Cell Analogy!" />

### R books and courses

- *R for Data Science* by Hadley Wickham
- [R Programming](https://www.coursera.org/learn/r-programming) on Coursera

### Python basic resources

#### Books

- *Python for Biologists* by Martin Jones

### Python advanced resources

#### Online courses

- [Python for Data Science and AI](https://www.coursera.org/learn/python-for-applied-data-science-ai) on Coursera
