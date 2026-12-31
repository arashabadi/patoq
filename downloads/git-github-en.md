---
title: "Git and GitHub"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/git-github.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/git-github.html>

# Which one is the real final version?

Git keeps a diary of your folder, on your own computer. GitHub is a website that holds a copy of the diary, so that other people can read it and help. You can use the first without the second.

## Start a diary.

`git init` turns a folder into a repository. The diary lives in a hidden folder called `.git`. Delete that one, and the history is gone while your files stay.

One project, one repository. Start it on the first day, when there are three files, and not on the last day, when there are three hundred. And never start one in your home folder, or Git will want to know about your holiday photos.

> **Mirza: You buy the photo album before the baby walks, not after.**
>
> One git init on the first day, and every first step is in it.

``` bash
git init
git status
```

``` bash
# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -b main        # the diary is a hidden folder called .git
git status --short      # ?? means: Git sees it but does not remember it
```

What it printed when we ran it:

``` default
Initialized empty Git repository in /tmp/tmp.oNsVPihSdx/mice/.git/
?? notes.txt
?? samples.csv
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-start-a-diary)

## Choose what goes into the picture.

`git add` moves a change to the middle column, the staging area. Nothing is saved yet. It is like asking people to stand together before the photograph.

Why this extra step? Because you often did two things at once: repaired a mistake and tried a new colour. Stage the repair, commit it, then stage the colour. Later somebody can take back one without losing the other. Avoid `git add .` until you have read `git status`.

> **Mirza: Before the family photo you tell people to stand together. Only those in front of the camera will be in it.**
>
> git add calls them to the front. git commit presses the button. Whoever is still in the kitchen is not in the picture.

``` bash
git add samples.csv notes.txt
git status
git restore --staged notes.txt
```

``` bash
# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -q -b main

git add samples.csv notes.txt
git status --short                  # A: ready for the next picture

git rm -q --cached notes.txt        # before the first commit, this takes it out again
git status --short                  # later you can use: git restore --staged notes.txt
```

What it printed when we ran it:

``` default
A  notes.txt
A  samples.csv
A  samples.csv
?? notes.txt
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-choose)

## Click. A commit.

A commit is a photograph of all tracked files at one moment, with your name, the time and a message. Its code, such as `ef86f39`, is computed from the content, so two different states never share one.

Write the message for the person who is angry at two in the morning, probably you. First line: what this commit does, in under about 50 letters, as an order: “Remove mouse 7, wrong tissue”. If the reason is long, leave an empty line and explain. “Update” and “fix” help nobody.

> **Mirza: On the back of a good photo somebody wrote where it was and why everybody laughs.**
>
> “Update” is a photo with nothing on the back. In a year nobody knows who that uncle is.

``` bash
git commit -m "Add sample table"
git log --oneline
git commit -m "Again"
```

``` bash
# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -q -b main
git config user.name "Mirza"                # only for this folder
git config user.email "mirza@example.com"

git add samples.csv notes.txt
git commit -m "Add sample table"
git log --oneline
```

What it printed when we ran it:

``` default
[main (root-commit) aef9a41] Add sample table
 2 files changed, 5 insertions(+)
 create mode 100644 notes.txt
 create mode 100644 samples.csv
aef9a41 Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-take-the-photo)

## What did I change?

`git diff` shows the change line by line: `+` is new, `-` is gone. Read it before every commit. It takes ten seconds and catches the test line you forgot.

Git compares text by lines. That is perfect for code, tables and notes, and useless for Word files, pictures and Excel sheets, where it can only say “something is different”. So keep what you want to follow as text: `.csv`, `.md`, `.py`, `.R`. A Jupyter notebook is text too, but its outputs fill the diff; clear them before you commit.

> **Mirza: Before you pay, you look over the receipt. Sometimes there is a melon you never bought.**
>
> git diff is the receipt. Green came in, red went out. Is there a melon?

``` bash
git diff
git add samples.csv
git diff --staged
git commit -m "Add mouse 4"
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

echo "mouse_4,control,9" >> samples.csv
git diff                            # changed, not yet chosen

git add samples.csv
git diff --staged                   # what the next commit will hold
git commit -qm "Add mouse 4"
git show --stat
```

What it printed when we ran it:

``` default
diff --git a/samples.csv b/samples.csv
index fb34b98..b738d49 100644
--- a/samples.csv
+++ b/samples.csv
@@ -2,3 +2,4 @@ sample,group,count
 mouse_1,treated,12
 mouse_2,control,7
 mouse_3,treated,15
+mouse_4,control,9
diff --git a/samples.csv b/samples.csv
index fb34b98..b738d49 100644
--- a/samples.csv
+++ b/samples.csv
@@ -2,3 +2,4 @@ sample,group,count
 mouse_1,treated,12
 mouse_2,control,7
 mouse_3,treated,15
+mouse_4,control,9
commit 87132b012509594eebaab255d053e3f0cabe8551
Author: Mirza <mirza@example.com>
Date:   Sun Dec 27 19:15:12 2026 +0000

    Add mouse 4

 samples.csv | 1 +
 1 file changed, 1 insertion(+)
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-see-the-change)

## I broke it. Help!

`git restore file` brings the file back as it was in the last commit, or as you staged it. The unsaved text is gone, and Git cannot bring it back, because it never saw it.

This is the main rule of safety: what is committed is very hard to lose, what is not committed is easy to lose. So commit often, also when the work is ugly. In older texts you find `git checkout -- file` for the same job. `git reset --hard` throws away everything that is not committed; do not copy it from the internet.

> **Mirza: You painted the wall green and hate it. The last photo shows the old white.**
>
> git restore paints it white again. But the green is gone for good, so be sure that you hate it.

``` bash
git restore samples.csv
cat samples.csv
rm notes.txt
git restore notes.txt
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

echo "oops" > samples.csv           # I broke it
git restore samples.csv             # back to the last commit. The unsaved text is lost
cat samples.csv

rm notes.txt                        # I deleted it
git restore notes.txt
ls
```

What it printed when we ran it:

``` default
sample,group,count
mouse_1,treated,12
mouse_2,control,7
mouse_3,treated,15
notes.txt
samples.csv
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-go-back)

## Not everything belongs in the diary.

A text file called `.gitignore` lists what Git should not see. A line like `data/` means a whole folder, `*.bam` means every file with this ending.

Leave out: raw data, results you can make again, the `work/` folder of Nextflow, and above all passwords, keys and patient data. A secret that was committed once stays in the history even after you delete the file, so treat it as public and change it. GitHub warns above 50 MiB for one file and [refuses above 100 MiB](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github). Sequencing data belongs in an archive such as GEO or SRA, with the address in your README.

> **Mirza: You take photos of the house for the visitors, but not of the key under the flowerpot.**
>
> A key that was on one photo is known. Do not hide the photo, change the lock.

``` bash
echo 'data/' > .gitignore
git status
git add .gitignore
git commit -m "Ignore raw data"
```

``` bash
# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -q -b main
git config user.name "Mirza"                # only for this folder
git config user.email "mirza@example.com"
mkdir data && echo "raw reads" > data/mouse_1.fastq
echo "secret=123" > .env

cat > .gitignore <<'EOF'
# Big or private files stay out of Git
data/
*.bam
*.fastq.gz
.env
work/
.nextflow*
EOF

git add .
git status --short                  # no data, no .env
git commit -qm "Add table and the list of files to leave out"
git check-ignore -v data/mouse_1.fastq .env     # which rule keeps each one out?
```

What it printed when we ran it:

``` default
A  .gitignore
A  notes.txt
A  samples.csv
.gitignore:2:data/  data/mouse_1.fastq
.gitignore:5:.env   .env
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-leave-things-out)

## Try an idea without fear.

A branch is a second road. `git switch -c try-filter` makes it and walks onto it. Your commits go there, and `main` stays as it was.

A branch costs nothing. It is not a copy of the folder, only a small name tag that points to a commit and moves forward with you. When you switch, Git changes the files in your folder to match. This surprises everybody the first time: the file is not lost, it lives on the other road.

> **Mirza: You try the new spice in a small pan, not in the pot for twenty guests.**
>
> A branch is the small pan. If it tastes bad, only you know.

``` bash
git switch -c try-filter
echo 'Leave out mouse 2.' >> notes.txt
git commit -am "Leave out mouse 2"
git switch main
cat notes.txt
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git switch -c try-filter            # make a branch and walk on it
echo "Leave out mouse 2." >> notes.txt
git commit -qam "Leave out mouse 2"

git switch main                     # the folder itself changes
cat notes.txt                       # without the new line
git log --oneline --graph --all
```

What it printed when we ran it:

``` default
Switched to a new branch 'try-filter'
Switched to branch 'main'
Mouse 2 came late.
* 44e48a7 Leave out mouse 2
* aef9a41 Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-a-second-road)

## Bring the idea home.

Stand on the road that should receive the work, usually `main`, and say `git merge try-filter`. If both roads have moved, Git makes a commit with two parents.

How does it know? It looks for the last commit both roads share, and compares each side with it. A line changed on one side only is taken from that side. If `main` has not moved at all, there is nothing to join; Git just slides the name tag forward. That is called a fast-forward.

> **Mirza: Two people write one shopping list. One adds milk, the other adds bread. Put together: both.**
>
> Only when both change the same line, tea or coffee, somebody has to decide.

``` bash
git merge try-filter
git log --oneline
git branch -d try-filter
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git switch -qc try-filter
echo "Leave out mouse 2." >> notes.txt
git commit -qam "Leave out mouse 2"

git switch -q main
echo "mouse_4,control,9" >> samples.csv
git commit -qam "Add mouse 4"

git merge --no-edit try-filter      # two files on two roads: Git joins them alone
git branch -d try-filter
git log --oneline --graph
```

What it printed when we ran it:

``` default
Merge made by the 'ort' strategy.
 notes.txt | 1 +
 1 file changed, 1 insertion(+)
Deleted branch try-filter (was daed8c0).
*   b5dcef5 Merge branch 'try-filter'
|\
| * daed8c0 Leave out mouse 2
* | a986b1b Add mouse 4
|/
* aa72fff Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-join-the-roads)

## Two people, one line.

Both sides changed the same line. Git stops and writes both versions into the file, between marks. You are the judge.

Open the file, write how it should be, delete the lines with `<<<<<<<`, `=======` and `>>>>>>>`, then `git add` and `git commit`. If you panic, `git merge --abort` puts everything back as it was. Small commits and merging every few days make conflicts rare and short. Then run your test: Git joins lines, it does not know whether the result makes sense.

> **Mirza: Two people corrected the same sentence in the same letter. Git will not guess who is right. It asks you.**
>
> It is not a fault. It puts both sentences side by side and waits. Keep one, or write a third.

``` bash
git merge lab
cat notes.txt
echo 'Mouse 2 recovered.' > notes.txt
git add notes.txt
git commit -m "Settle mouse 2"
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git switch -qc lab
echo "Mouse 2 is fine." > notes.txt
git commit -qam "Mouse 2 is fine"

git switch -q main
echo "Mouse 2 is ill." > notes.txt
git commit -qam "Mouse 2 is ill"

git merge lab || true               # the same line, two stories. Git stops
cat notes.txt                       # yours is above =======, theirs is below
# Changed your mind? git merge --abort

echo "Mouse 2 recovered." > notes.txt   # write the true text, without the marks
git add notes.txt
git commit -qm "Settle mouse 2"
git log --oneline --graph
```

What it printed when we ran it:

``` default
Auto-merging notes.txt
CONFLICT (content): Merge conflict in notes.txt
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
Mouse 2 is ill.
=======
Mouse 2 is fine.
>>>>>>> lab
*   d7acd97 Settle mouse 2
|\
| * a65a8a2 Mouse 2 is fine
* | 208306f Mouse 2 is ill
|/
* aa72fff Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-two-stories)

## Take back an old step.

`git revert` makes a new commit that does the opposite of an old one. The mistake and its repair both stay in the diary.

Once other people have your commits, never rewrite them; their diaries would no longer fit yours. `revert` is the polite way. While a commit is still only on your computer you may repair it: `git commit --amend` replaces the last one, for example to correct its message.

> **Mirza: You already told everybody the party is on Friday. You cannot make them forget it.**
>
> You send a second message: “Not Friday, Saturday.” That is a revert: polite, and everybody can follow.

``` bash
git revert HEAD
cat samples.csv
git log --oneline
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

echo "mouse_1,treated,12" > samples.csv
git commit -qam "Tidy table"        # a mistake, and already committed

git revert --no-edit HEAD           # a new commit that undoes the last one
cat samples.csv
git log --oneline                   # nothing was rubbed out
```

What it printed when we ran it:

``` default
[main 9d7bbbd] Revert "Tidy table"
 Date: Sun Dec 27 19:15:13 2026 +0000
 1 file changed, 3 insertions(+)
sample,group,count
mouse_1,treated,12
mouse_2,control,7
mouse_3,treated,15
9d7bbbd Revert "Tidy table"
be50471 Tidy table
aa72fff Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-take-it-back)

## A copy far from your coffee cup.

`git push` sends your commits to GitHub. The address is saved under the short name `origin`. The first time you add `-u origin main`; later `git push` is enough.

Only commits travel. What you did not commit, GitHub does not know. If somebody else pushed before you, Git refuses and asks you to `git pull` first: fetch their work, join it with yours, and push again. Do not answer with `--force`. It means “delete what they did”.

> **Mirza: One key in your pocket and one at your mother’s. You are glad on the day you need it.**
>
> Until you push, all your keys are in the same pocket. The one with the hole.

``` bash
git push -u origin main
echo 'Checked.' >> notes.txt
git commit -am "Checked"
git push
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

# A folder plays the part of GitHub, so you can practise without an account
git init -q --bare -b main ../practice-github.git
git remote add origin ../practice-github.git
# In real life: git remote add origin git@github.com:YOUR-NAME/mice.git

git push -u origin main             # the first time
echo "Checked." >> notes.txt
git commit -qam "Note the check"
git push                            # after that, this is enough
git status -sb
```

What it printed when we ran it:

``` default
To ../practice-github.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
To ../practice-github.git
   aa72fff..ce0c2aa  main -> main
## main...origin/main
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-send-it)

## New laptop, old diary.

`git clone` brings the whole repository, with every commit, to another computer. This is also how you get somebody else’s code.

A good rhythm for a shared project: `git pull` when you sit down, small commits while you work, `git push` before you leave. The files you ignored are not there, so your README must say where the data comes from. If a colleague can clone, follow the README and get your figure, you have done it right.

> **Mirza: A new phone, you sign in, and all the photos come home.**
>
> git clone brings the files and the whole album: every version, every note on the back.

``` bash
git clone https://github.com/mirza/mice.git
cd mice
git log --oneline
ls
git pull
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git init -q --bare -b main ../practice-github.git
git remote add origin ../practice-github.git
git push -qu origin main

cd ..                               # a new laptop
git clone -q practice-github.git mice-again
cd mice-again
# In real life: git clone git@github.com:YOUR-NAME/mice.git
git log --oneline                   # the whole diary came back
git pull                            # ask for news before you start work
```

What it printed when we ran it:

``` default
aa72fff Add sample table
Already up to date.
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-get-it-back)

## Working together on GitHub

You may not write into somebody else’s repository, and in a good team you do not write straight into `main` either. You ask. The question is called a pull request, and it goes like this:

1.  **Fork** the repository if it is not yours. That makes your own copy on GitHub. Then clone it.
2.  **Branch.** `git switch -c fix-legend`. One branch for one idea.
3.  **Commit and push** the branch. GitHub then shows a button, “Compare and pull request”.
4.  **Explain** what changes and why. Link the issue: “Closes \#12” closes it by itself at the end.
5.  **Review.** People comment on single lines. Tests run by themselves. You push more commits, and the pull request grows with them.
6.  **Merge,** then delete the branch. The history stays.

A pull request is also useful when you work alone: it is the moment when you read your own work once with fresh eyes. You can practise with this book. Every page has the link “Edit on GitHub” at its end, and [here is how](https://arashabadi.github.io/patoq/en/about.html#join). Only a note, without any code? [Your first note on GitHub](https://arashabadi.github.io/patoq/en/first-issue.html).

## The first time on your computer

Install Git from [git-scm.com](https://git-scm.com/downloads), and on Windows inside WSL with `sudo apt install git`. Tell it who you are. This name and address are written into every commit, and everybody can read them. GitHub can give you a [private address](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address) for this.

``` bash
git config --global user.name "Your Name"
git config --global user.email "you@example.org"
git config --global init.defaultBranch main
```

**Signing in.** GitHub does not accept your password in the terminal. The easy way is the [GitHub CLI](https://cli.github.com/): `gh auth login` opens the browser and does the rest. The classic way is an [SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh): `ssh-keygen -t ed25519` makes a pair, you give GitHub the half that ends in `.pub`, and the other half never leaves your computer.

**No terminal today?** [GitHub Desktop](https://desktop.github.com/) and the Source Control panel of VS Code do the same things with buttons. The words are the same: stage, commit, branch, push.

## What to do when…

- `git status`

  I am lost. It also tells you the next command.

- `git restore file`

  I want the last saved version of this file.

- `git restore --staged file`

  I staged it by mistake.

- `git commit --amend`

  The last message is wrong, and I have not pushed.

- `git revert abc1234`

  An old commit was a mistake, and others have it.

- `git merge --abort`

  The conflict scares me. Let me out.

- `git switch -c rescue abc1234`

  I want to look at an old state, on its own branch.

- `git reflog`

  I think I lost a commit. It is probably here.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Use reset instead of revert.**

  ``` default
  - git revert --no-edit HEAD 
  + git reset -q --hard HEAD~1 
  ```

  The table is back, but the diary has only one line. The mistake and its repair are both gone.

  Two commands, the same file, a different history. AI may suggest either one, and only you know whether others already have your commits.

- **Delete the line .env from the list.**

  ``` default
  - *.fastq.gz
  - .env
  - 
  + *.fastq.gz
  + 
  ```

  Git is now ready to save the secret file: “A .env”.

  One missing line can publish a password. Read git status before every commit, above all when AI did the work.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/git-github.ipynb) also runs in Jupyter. The files are in [`2-git-github/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/2-git-github/code). We ran them with Bash 3.2, Git 2.50.

## Try it yourself

Take a folder you really work in, or make one with three notes. Start a repository, write a `.gitignore`, and make three commits on three days. On the fourth day read `git log`. Do the messages tell you what happened?

Then delete a file on purpose and bring it back. Do it once while you are calm. You will be glad later.

## Read the source

- [Pro Git](https://git-scm.com/book/en/v2)

  Chacon, Straub

  The whole book is free, and also exists in Persian in part. Chapters 1 to 3 are enough.

- [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)

  GitHub Docs

  The official description of the six steps above.

- [Version Control with Git](https://swcarpentry.github.io/git-novice/)

  Software Carpentry

  A half-day course made for scientists.

- [A Quick Introduction to Version Control with Git and GitHub](https://doi.org/10.1371/journal.pcbi.1004668)

  Blischak and others. PLOS Computational Biology, 2016

  Written for biologists, with an example.

- [Excuse me, do you have a moment to talk about version control?](https://doi.org/10.1080/00031305.2017.1399928)

  Bryan. The American Statistician, 2018

  Why it is worth it for people who analyse data.
