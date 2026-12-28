# Privacy

Everything in this repository is public, and it stays public: a file that is deleted today is still in the history, in forks and in copies. So the question is never “can I remove it later?” but “may everybody read this, for ever?”

These rules hold for everybody who works on the book, for maintainers, contributors and AI agents alike, and for every place: files, pictures, notebooks, commit messages, issues, pull requests and the built site.

## The short version

1. Publish only what the book needs, and only what its owner has agreed to.
2. If you are not sure, leave it out and ask. Ask without showing it.
3. `tools/check.sh` finds many slips. It does not replace your own eyes: read your whole diff once before you send it.

## What belongs in the book

- Text, code and pictures made for the book, with invented or openly licensed data.
- Published sources: papers, courses, official documentation, each with its link.
- For the people who make the book: a first name, and one public page that they chose themselves.

## What never does

| | Not even as an example, a screenshot or a hidden part of a file |
| --- | --- |
| **People** | phone numbers, private email or home addresses, ages, documents, grades and test scores, health, money, plans and opinions that somebody told in private |
| **Conversations** | messages, voices, photos, member lists and exports of any chat or group; also what a person asked an AI, and the reports it wrote back |
| **Groups** | the address, the name or the members of a private or invitation-only group; that somebody belongs to it |
| **Work** | unpublished results, drafts and reviews, sample names, names of projects, and the inner systems of an employer or a university: servers, queues, accounts, rules |
| **Patients and donors** | any record about a real person, also without the name. Use invented data |
| **Computers** | paths with a user name, names of machines, lists of your own files, environments or processes |
| **Secrets** | passwords, keys, tokens, `.env` files, addresses that open something by themselves |

A picture can say more than it shows. Remove the place, the device and the date from a photo before you add it (`exiftool -all= photo.jpg`), and look at what stands in the background. A person in a photo must have agreed to this use.

## Links to channels and groups

A link to a messenger, a chat server or a social network appears only if it is public, teaches something, and stands in this list. The check reads the list from here.

- `t.me/SharifiZarchiCourses`

To add one, open an issue with the reason. For a group or a personal page, its owner must agree first. Video courses on YouTube need no entry.

## Your own name

A commit carries a name and an email address, and everybody can read both. Decide once, before your first commit:

- **GitHub’s private address** keeps your real one hidden and still links the work to your account, so you appear among the contributors. In GitHub open Settings, Emails, and tick “Keep my email addresses private” and “Block command line pushes that expose my email”. Then, in your copy of the book:

  ```bash
  git config user.email "ID+NAME@users.noreply.github.com"    # GitHub shows you yours on that page
  ```

- **Another address or another name** is fine too. If GitHub does not know the address, the work is in the book, but not on your profile.

Do not write anybody else’s address into a commit without asking. You can ask us at any time to change or remove your name on a page.

## What the site remembers

The site has no accounts, no cookies and no tracking. A few things are kept in the reader's own browser (local storage): the language, what somebody chose in the settings (colours, size of the text, typeface, sounds, sleep, season), the last page and section, the points of the games, and what Mirza has already told. Nothing of it is sent anywhere. Mirza says so on the first visit, with “Forget it” beside it. That clears what he remembers and the last page, and stops him from remembering more. The settings stay, because they are the reader's own choices. Somebody who presses “Keep it” in the download window also keeps a copy of the book itself there. Nothing of this kind is installed without that press. A kept book looks at most once in an hour whether this site has a newer version. It asks only for the public list of files, sends nothing about the reader, and brings nothing before the reader presses “Update”. The settings window shows what is kept, and one button there deletes everything.

Never add a name, an answer or a text that somebody typed to it, and never send any of it.

## Results of code

A program can print more than you expect: `conda env list` shows every room on a computer, an error shows its folders. Never paste an output by hand. `check-notebooks.py --save` runs the code with an empty home folder and lets only the paths of the lessons through. Notebooks are saved without outputs.

## Working with an AI agent

- What you type to an agent may leave your computer. Do not give it what you would not give to its maker. For private material use a model that runs on your own machine.
- An agent must not carry anything from a conversation, a private note or another project into this repository, not even “as context” in a commit message.
- Keep instructions that are only for you in `AGENTS.local.md`. Git ignores every `*.local.md`. An agent may read this file and follow it, and must never quote it or name what is in it.

## If something slipped through

1. Do not repeat it in public. Open an issue with the title “Privacy”, the page or the file, and nothing else.
2. A password or a key is burnt from that moment. Change it first, then clean up.
3. A maintainer removes it from the current version at once, and decides whether the history must be written again.
