---
title: "فکر کردن قدم‌به‌قدم"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/computer_science_fundamentals.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/computer_science_fundamentals.html>

# به ماشینی که هیچ‌چیز نمی‌دونه، چطور کاری رو توضیح می‌دی؟

با قدم‌های کوچیک. هر قدم اون‌قدر روشن که نشه اشتباه فهمید.

## دیواری که می‌گه چطور ساخته بشه.

فرض کن می‌خوای با آجرهای لعاب‌دار یه نقش ایرانی بسازی. من توی این مثال روی هر آجر یه نشونه گذاشتم، مثل شماره تکه‌های یه پازل. می‌تونی مرتبشون کنی؟

> **میرزا: «نمک بزن تا خوب بشه» برای آشپز کافیه. ماشین می‌پرسه: چند گرم، و خوب یعنی چی؟**
>
> الگوریتم، دستور پخت برای کسیه که تا حالا غذا نخورده!

من این کار رو تکرار می‌کنم. نشونه رو می‌خونم، آجر رو می‌چینم و بعدی رو برمی‌دارم. حتی اگه شکل آخر رو ندونم، می‌تونم کار رو شروع کنم.

ببین این قانون واقعا چی داره: یه ورودی (کپه آجرها)، یه ترتیب، قدمی که تکرار می‌شه و لحظه‌ای که باید وایسی. تقریبا همه برنامه‌ها از همین چند چیز ساخته می‌شن: این کار رو بکن، بعد اون یکی؛ تکرار کن؛ و «اگه» چیزی درست بود، کار دیگه‌ای بکن. «اگه نشونه‌اش نبود، آجر رو بذار کنار» یکی از همین تصمیم‌هاست. تازه‌کارها بیشتر از همه این رو یادشون می‌ره و داده واقعی پر از نشونه‌های گم‌شده‌ست.

> **میرزا: الگوریتم دستور پخته، برای آشپزی که هیچ‌وقت حدس نمی‌زنه.**
>
> «کمی نمک بریز» به کارش نمیاد. «۵ گرم بریز؛ اگه نمک نبود، بایست و بهم بگو» به کارش میاد.

به همچین فهرستی از قدم‌های روشن، الگوریتم می‌گن. برنامه همون الگوریتمه که به زبانی مثل [پایتون](https://www.python.org/) یا [آر (R)](https://www.r-project.org/) نوشته شده تا کامپیوتر اجراش کنه.

یه الگوریتم کوچیک از زیست‌شناسی، به زبون آدم: متن دی‌ان‌ای رو حرف به حرف برو جلو، G و C رو بشمر و بر طول تقسیم کن. توی پایتون یه خطه: `(seq.count("G") + seq.count("C")) / len(seq)`. برای GATTACA می‌شه ۲ از ۷، حدود ۰٫۲۹. حالا بپرس با یه متن خالی، یا با حرف N که یعنی «معلوم نیست»، چی کار کنه. بیشتر کار، جواب دادن به همین سوال‌هاست.

<img src="figures/bricks-fa.svg" style="width:62.0%" alt="آجرهای نشون‌دار که سر جایشون می‌رن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
['flower', 'wing', 'lion', 'archer'] aside: ['broken']
'GATTACA' 0.2857142857142857
'GGNNCC' 1.0
'' None
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb#scrollTo=section-algorithm)

## یه اسم رو بین هزار اسم پیدا کن.

فهرستی از ۱٬۰۲۴ اسم به ترتیب الفبا داری. می‌تونی یکی‌یکی نگاه کنی. توی بدترین حالت، ۱٬۰۲۴ بار.

> **میرزا: برای پیدا کردن «چای» که لغت‌نامه رو از صفحه یک نمی‌خونی. از وسط بازش می‌کنی.**
>
> رد شدی؟ نصف اول رو بردار، باز از وسط. برای هزار صفحه ده بار باز کردن بسه.

یا فهرست رو از وسط باز کن و بپرس: قبل از این یا بعد از این؟ یه سوال، نصف اسم‌ها رو کنار می‌ذاره.

هر سوال چیزی رو که مونده نصف می‌کنه: ۱۰۲۴، ۵۱۲، ۲۵۶ و همین‌طور تا ۱. به تعداد این نصف کردن‌ها لگاریتم در مبنای ۲ می‌گن و اگه ۲ رو ده بار در خودش ضرب کنی می‌شه ۱۰۲۴. این روش فقط چون فهرست مرتبه جواب می‌ده. مرتب کردن یه بار وقت می‌بره و بعدش هر جستجو ارزونه. همه‌جا همین معامله رو می‌بینی: داده رو خوب آماده کن تا سوال‌های بعدی سریع بشن.

> **میرزا: دنبال یه اسم توی دفتر تلفن، صفحه‌به‌صفحه نمی‌گردی. از وسط بازش می‌کنی.**
>
> رد شدی؟ نصفه قبلی رو بردار. نرسیدی؟ نصفه بعدی. ده بار که این کار رو بکنی، کتاب هزار صفحه‌ای شده یه صفحه.

ده سوال کافیه. برای یه میلیون اسم، بیست سوال. روش بهتر اغلب بیشتر از کامپیوتر سریع‌تر کمک می‌کنه.

برنامه‌هایی که جای خوانش‌ها رو روی ژنوم پیدا می‌کنن از همین فکر استفاده می‌کنن. هیچ‌کس یه خوانش رو با هر سه میلیارد جا مقایسه نمی‌کنه. اول از ژنوم یه نمایه (index) می‌سازن، چیزی شبیه کتابی مرتب از همه دنباله‌هاش، بعد هر خوانش توی چند قدم کوچیک جاش رو پیدا می‌کنه. کامپیوتری که دو برابر سریع‌تره، وقت روش کند رو نصف می‌کنه. نمایه اون رو میلیون‌ها بار سریع‌تر می‌کنه.

<img src="figures/halve-fa.svg" style="width:62.0%" alt="پیدا کردن یه اسم با نصف کردن فهرست" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
1,024 names: up to 1,024 looks, or 10 questions
1,000,000 names: up to 1,000,000 looks, or 20 questions
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb#scrollTo=section-search)

## همه قدم‌ها رو ذخیره کن، نه فقط آخری رو.

دیروز یه فایل رو عوض کردم و حالا نسخه قبلیش رو می‌خوام. [گیت (Git)](https://git-scm.com/book/en/v2) نسخه‌هایی رو که ثبت کردم نگه می‌داره. دسته رو بکش تا برگردیم عقب.

هر کامیت (commit) یه عکس از همه فایل‌هات توی یه لحظه‌ست، با یه یادداشت کوتاه، تاریخ و اسم. گیت به هر کدوم یه کد بلند می‌ده که از روی محتواش ساخته می‌شه، پس کسی نمی‌تونه یواشکی گذشته رو عوض کنه. وقتی مقاله چاپ می‌کنی، می‌تونی همون کد رو توش بنویسی تا خواننده دقیقا همون نسخه‌ای رو بگیره که شکلت رو ساخته.

> **میرزا: قبل از اینکه موهات رو خودت کوتاه کنی، یه عکس بگیر.**
>
> گیت از فایل‌هات همین عکس رو می‌گیره، هر چند بار که بخوای. سبیل من ۲۱۴ تا نسخه داره!

من ایده‌های تازه رو روی یه [شاخه (Branch)](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell) امتحان می‌کنم. هر وقت لازم باشه می‌تونم به نسخه اصلی برگردم.

اگه فکرت جواب داد، دو راه رو یکی کن. اگه نه، ولش کن. شش ماه بعد، همین تاریخچه بهت می‌گه چه کردی و چرا.

به وصل کردن دو راه می‌گن ادغام (merge). اگه هر دو یه خط رو عوض کرده باشن، گیت وایمیسته و از تو می‌پرسه کدوم. این خطا نیست، ادبه! دو تا عادت کمک می‌کنه: کامیت‌های کوچیک که هر کدوم یه کار می‌کنن، و نوشتن چرا، نه چی. «حذف نمونه ۷، بافتش اشتباه بود» از «به‌روزرسانی» خیلی باارزش‌تره. فایل‌های داده بزرگ رو توی گیت نذار؛ جای دیگه نگهشون دار و لینکشون رو بذار. همه این‌ها رو توی [درس گیت](https://arashabadi.github.io/patoq/fa/git-github.html) تمرین می‌کنی.

<img src="figures/commits-fa.svg" style="width:62.0%" alt="برگشتن بین نسخه‌های ذخیره‌شده" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
threshold = 10
threshold = 20
* 8402362 Use 20, because 10 keeps empty drops
* 866c6df Start with threshold 10
threshold = 10
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb#scrollTo=section-git)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **بذار حرف‌های نامعلوم هم شمرده بشن.**

  ``` default
  -  if letter in "ACGT"]
  + ]
  ```

  GGNNCC از ۱ می‌افته به ۰٫۶۷. خطایی نیست، فقط عدد دیگه‌ایه.

  برنامه همون کاری رو کرد که بهش گفتن. داده گم‌شده وقتی بیشتر ضرر می‌زنه که هیچ‌کس غر نزنه.

- **فهرست رو چهار برابر بلندتر کن.**

  ``` default
  - (1024, 1_000_000)
  + (1024, 4_000_000)
  ```

  یکی‌یکی گشتن چهار برابر کار می‌بره. نصف کردن فقط دو سوال بیشتر: ۲۲ به‌جای ۲۰.

  روش خوب بزرگ شدن داده رو تقریبا حس نمی‌کنه. قبل از خریدن دستگاه بزرگ‌تر، به روش نگاه کن.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`4-computer_science_fundamentals/code/`](https://github.com/arashabadi/patoq/tree/main/book/1-start-here/4-computer_science_fundamentals/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، Bash 3.2، Git 2.50.

## خودت امتحان کن

قدم‌های دم‌کردن چای رو طوری بنویس که کسی که هیچ‌وقت آشپزخونه ندیده هم بتونه انجامش بده. فهرست رو به دوستت بده و ببین کجا گیر می‌کنه.

رفع اشکال برنامه همین حس رو داره.

## منبع رو بخون

- [Basic local alignment search tool](https://doi.org/10.1016/S0022-2836(05)80360-2)

  Altschul and others. Journal of Molecular Biology, 1990

  BLAST. جست‌وجوی هوشمندانه‌ای که مقایسه یه توالی با یه کتابخونه کامل رو ممکن کرد.

- [Ten Simple Rules for Taking Advantage of Git and GitHub](https://doi.org/10.1371/journal.pcbi.1004947)

  Perez-Riverol and others. PLOS Computational Biology, 2016

  دانشمندان چطور از گیت استفاده می‌کنن، قدم‌به‌قدم.

- [Good enough practices in scientific computing](https://doi.org/10.1371/journal.pcbi.1005510)

  Wilson and others. PLOS Computational Biology, 2017

  عادت‌های ساده برای کسی که تازه کار با داده رو شروع کرده.

- [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2)

  Harris and others. Nature, 2020

  کتابخونه‌ای که زیر بیشتر کارهای علمی توی پایتونه.

### ابزارها، دوره‌ها و آموزش کوتاه گیت

این فهرست به انگلیسیه.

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
