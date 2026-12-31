---
title: "گیت و گیت‌هاب"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/git-github.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/git-github.html>

# کدومش واقعا نسخه نهاییه؟

گیت (Git) یه دفتر خاطرات برای پوشه‌ات نگه می‌داره، روی کامپیوتر خودت. گیت‌هاب (GitHub) یه سایته که یه نسخه از این دفتر رو نگه می‌داره تا بقیه هم بخونن و کمک کنن. اولی رو بدون دومی هم می‌تونی استفاده کنی.

## یه دفتر باز کن.

`git init` پوشه رو به یه مخزن (repository) تبدیل می‌کنه. خود دفتر توی یه پوشه پنهون به اسم `.git` زندگی می‌کنه. اگه اون رو پاک کنی، تاریخچه می‌ره ولی فایل‌هات می‌مونن.

هر پروژه یه مخزن. روز اول شروعش کن که سه تا فایل داری، نه روز آخر که سیصد تاست. هیچ‌وقت هم توی پوشه خونه‌ات شروعش نکن، وگرنه گیت سراغ عکس‌های مسافرتت رو هم می‌گیره!

> **میرزا: آلبوم عکس رو قبل از راه افتادن بچه می‌خرن، نه بعدش!**
>
> روز اول یه git init بزن، اون‌وقت همه قدم‌های اول توش هست.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
Initialized empty Git repository in /tmp/tmp.oNsVPihSdx/mice/.git/
?? notes.txt
?? samples.csv
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-start-a-diary)

## انتخاب کن چی توی عکس بیاد.

`git add` یه تغییر رو می‌بره ستون وسط، یعنی جای آماده‌سازی (staging area). هنوز چیزی ثبت نشده. مثل اینه که قبل از عکس بگی این چند نفر کنار هم وایسن.

این قدم اضافه برای چیه؟ چون خیلی وقت‌ها دو تا کار رو با هم کردی: یه اشتباه رو درست کردی و یه رنگ تازه رو هم امتحان کردی. اول اصلاح رو آماده و ثبت کن، بعد رنگ رو. بعدا می‌شه یکی رو پس گرفت بدون اینکه اون یکی از دست بره. تا `git status` رو نخوندی، `git add .` نزن.

> **میرزا: قبل از عکس خانوادگی می‌گی بیاین وایستین. فقط اونایی که جلوی دوربینن توی عکس میفتن.**
>
> git add صداشون می‌کنه جلو. git commit دکمه رو می‌زنه. اونی که هنوز توی آشپزخونه‌ست توی عکس نیست.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
A  notes.txt
A  samples.csv
A  samples.csv
?? notes.txt
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-choose)

## چیک! یه ثبت.

هر کامیت (commit) یه عکس از همه فایل‌های زیر نظر گیت توی یه لحظه‌ست، با اسم تو، زمان و یه پیام. کدش، مثلا `ef86f39`، از روی محتوا حساب می‌شه، پس دو حالت متفاوت کد یکسان ندارن.

پیام رو برای کسی بنویس که ساعت دو نصفه‌شب عصبانیه، یعنی احتمالا خودت! خط اول: این ثبت چی کار می‌کنه، زیر حدود ۵۰ حرف و دستوری: «موش ۷ رو حذف کن، بافتش اشتباه بود». اگه دلیلش طولانیه، یه خط خالی بذار و توضیح بده. «به‌روزرسانی» و «درست شد» به درد هیچ‌کس نمی‌خوره.

> **میرزا: پشت عکس خوب نوشته کجاست و چرا همه می‌خندن.**
>
> «Update» عکسیه که پشتش هیچی ننوشته. سال بعد هیچ‌کس نمی‌دونه اون عمو کیه!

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
[main (root-commit) aef9a41] Add sample table
 2 files changed, 5 insertions(+)
 create mode 100644 notes.txt
 create mode 100644 samples.csv
aef9a41 Add sample table
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-take-the-photo)

## چی رو عوض کردم؟

`git diff` تغییر رو خط به خط نشون می‌ده: `+` یعنی اضافه شده و `-` یعنی رفته. قبل از هر ثبت بخونش. ده ثانیه وقت می‌بره و اون خط آزمایشی رو که یادت رفته پیدا می‌کنه.

گیت متن رو خط به خط مقایسه می‌کنه. این برای کد، جدول و یادداشت عالیه و برای فایل ورد، عکس و اکسل بی‌فایده، چون فقط می‌تونه بگه «یه چیزی فرق کرده». پس چیزی رو که می‌خوای دنبال کنی به شکل متن نگه دار: `.csv`، `.md`، `.py`، `.R`. نوت‌بوک ژوپیتر هم متنه، ولی خروجی‌هاش diff رو پر می‌کنن؛ قبل از ثبت پاکشون کن.

> **میرزا: قبل از پول دادن یه نگاه به فاکتور می‌ندازی. گاهی یه هندونه توشه که نخریدی!**
>
> git diff همون فاکتوره. سبز اومده، قرمز رفته. هندونه نداره؟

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-see-the-change)

## خرابش کردم. کمک!

`git restore file` فایل رو به شکل آخرین ثبت برمی‌گردونه، یا همون‌جوری که آماده‌اش کرده بودی. متن ثبت‌نشده از بین می‌ره و گیت هم نمی‌تونه برش گردونه، چون هیچ‌وقت ندیده بودش.

قانون اصلی همینه: چیزی که ثبت شده سخت گم می‌شه و چیزی که ثبت نشده راحت. پس زیاد ثبت کن، حتی وقتی کارت زشته. توی متن‌های قدیمی‌تر برای همین کار `git checkout -- file` رو می‌بینی. `git reset --hard` هر چی ثبت نشده رو دور می‌ریزه؛ از اینترنت کپیش نکن.

> **میرزا: دیوار رو سبز کردی و ازش بدت میاد. عکس آخر، همون سفید قبلی رو نشون می‌ده.**
>
> git restore دوباره سفیدش می‌کنه. ولی سبزه برای همیشه می‌ره، پس مطمئن شو ازش بدت میاد.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
sample,group,count
mouse_1,treated,12
mouse_2,control,7
mouse_3,treated,15
notes.txt
samples.csv
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-go-back)

## همه‌چیز توی دفتر جا نداره.

یه فایل متنی به اسم `.gitignore` می‌گه گیت چی رو نبینه. خطی مثل `data/` یعنی کل یه پوشه و `*.bam` یعنی همه فایل‌هایی با این پسوند.

این‌ها رو بیرون بذار: داده خام، نتیجه‌هایی که دوباره می‌شه ساخت، پوشه `work/` نکست فلو، و از همه مهم‌تر رمز، کلید و داده بیمار. رازی که یه بار ثبت شد، حتی بعد از پاک کردن فایل توی تاریخچه می‌مونه؛ پس لو رفته حسابش کن و عوضش کن. گیت‌هاب برای فایل بالای ۵۰ مگابایت هشدار می‌ده و [بالای ۱۰۰ مگابایت رو قبول نمی‌کنه](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github). جای داده توالی‌یابی توی آرشیوهایی مثل GEO یا SRA هست و آدرسش توی README تو.

> **میرزا: از خونه برای مهمون‌ها عکس می‌گیری، ولی نه از کلید زیر گلدون!**
>
> کلیدی که توی یه عکس بوده دیگه لو رفته. عکس رو قایم نکن، قفل رو عوض کن.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
A  .gitignore
A  notes.txt
A  samples.csv
.gitignore:2:data/  data/mouse_1.fastq
.gitignore:5:.env   .env
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-leave-things-out)

## یه ایده رو بدون ترس امتحان کن.

شاخه (branch) یه راه دومه. `git switch -c try-filter` اون رو می‌سازه و می‌بردت روش. ثبت‌هات اونجا می‌رن و `main` همون‌جوری می‌مونه.

شاخه خرجی نداره. کپی پوشه نیست، فقط یه برچسب کوچیکه که به یه ثبت اشاره می‌کنه و با تو جلو می‌ره. وقتی جابه‌جا می‌شی، گیت فایل‌های پوشه رو عوض می‌کنه تا با اون راه جور باشن. بار اول همه تعجب می‌کنن: فایل گم نشده، روی اون یکی راهه.

> **میرزا: ادویه تازه رو توی یه ماهیتابه کوچیک امتحان می‌کنی، نه توی قابلمه بیست تا مهمون.**
>
> شاخه همون ماهیتابه‌ست. بد شد؟ فقط خودت می‌دونی.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
Switched to a new branch 'try-filter'
Switched to branch 'main'
Mouse 2 came late.
* 44e48a7 Leave out mouse 2
* aef9a41 Add sample table
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-a-second-road)

## ایده رو بیار خونه.

روی راهی وایسا که باید کار رو بگیره، معمولا `main`، و بگو `git merge try-filter`. اگه هر دو راه جلو رفته باشن، گیت یه ثبت با دو والد می‌سازه.

از کجا می‌فهمه؟ آخرین ثبت مشترک دو راه رو پیدا می‌کنه و هر طرف رو با اون مقایسه می‌کنه. خطی که فقط یه طرف عوضش کرده، از همون طرف برداشته می‌شه. اگه `main` اصلا تکون نخورده باشه، چیزی برای وصل کردن نیست؛ گیت فقط برچسب رو جلو می‌بره. به این می‌گن fast-forward.

> **میرزا: دو نفر یه لیست خرید رو کامل می‌کنن. یکی شیر اضافه می‌کنه، یکی نون. با هم: هر دو.**
>
> فقط وقتی هر دو یه خط رو عوض کنن، چایی یا قهوه، یکی باید تصمیم بگیره.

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-join-the-roads)

## دو نفر، یه خط.

هر دو طرف یه خط رو عوض کردن. گیت وایمیسته و هر دو نسخه رو بین چند تا علامت توی فایل می‌نویسه. قاضی تویی.

فایل رو باز کن، متن درست رو بنویس، خط‌های `<<<<<<<` و `=======` و `>>>>>>>` رو پاک کن، بعد `git add` و `git commit`. اگه هول شدی، `git merge --abort` همه‌چیز رو برمی‌گردونه. ثبت‌های کوچیک و ادغام هر چند روز یه بار، تداخل رو کم و کوتاه می‌کنه. بعدش آزمایشت رو اجرا کن: گیت خط‌ها رو وصل می‌کنه، نمی‌دونه نتیجه معنی می‌ده یا نه.

> **میرزا: دو نفر یه جمله از یه نامه رو اصلاح کردن. گیت حدس نمی‌زنه حق با کیه. از تو می‌پرسه.**
>
> این خطا نیست. هر دو جمله رو کنار هم می‌ذاره و صبر می‌کنه. یکی رو نگه دار، یا سومی رو بنویس.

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-two-stories)

## یه قدم قدیمی رو پس بگیر.

`git revert` یه ثبت تازه می‌سازه که برعکس ثبت قبلی رو انجام می‌ده. هم اشتباه توی دفتر می‌مونه هم اصلاحش.

وقتی بقیه ثبت‌هات رو گرفتن، دیگه بازنویسیشون نکن؛ دفتر اون‌ها با مال تو جور درنمیاد. `revert` راه مودبانه‌ست. تا وقتی ثبت فقط روی کامپیوتر خودته می‌تونی درستش کنی: `git commit --amend` آخری رو عوض می‌کنه، مثلا برای درست کردن پیامش.

> **میرزا: به همه گفتی مهمونی جمعه‌ست. نمی‌تونی از یادشون ببری.**
>
> یه پیام دوم می‌دی: «جمعه نه، شنبه.» revert همینه: مودبانه، و همه می‌فهمن چی شد.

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-take-it-back)

## یه نسخه، دور از لیوان چاییت.

`git push` ثبت‌هات رو می‌فرسته به گیت‌هاب. آدرسش با اسم کوتاه `origin` ذخیره شده. بار اول `-u origin main` رو هم می‌نویسی و بعدش `git push` کافیه.

فقط ثبت‌ها سفر می‌کنن. چیزی رو که ثبت نکردی، گیت‌هاب خبر نداره. اگه یکی دیگه قبل از تو فرستاده باشه، گیت قبول نمی‌کنه و می‌گه اول `git pull`: کارشون رو بگیر، با کار خودت وصل کن و دوباره بفرست. با `--force` جواب نده. یعنی «کار اون‌ها رو پاک کن».

> **میرزا: یه کلید توی جیبته، یکی هم پیش مامانت. روزی که لازمش بشه دعا می‌کنی به جونش.**
>
> تا push نکردی، همه کلیدهات توی یه جیبه. همون که سوراخه!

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
To ../practice-github.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
To ../practice-github.git
   aa72fff..ce0c2aa  main -> main
## main...origin/main
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-send-it)

## لپ‌تاپ تازه، دفتر قدیمی.

`git clone` کل مخزن رو با همه ثبت‌هاش میاره روی یه کامپیوتر دیگه. کد بقیه رو هم همین‌جوری می‌گیری.

یه ریتم خوب برای کار گروهی: وقتی می‌شینی `git pull`، وسط کار ثبت‌های کوچیک، و قبل از رفتن `git push`. فایل‌هایی که نادیده گرفتی اونجا نیستن، پس README باید بگه داده از کجا میاد. اگه همکارت بتونه clone کنه، README رو دنبال کنه و به شکل تو برسه، کارت رو درست انجام دادی.

> **میرزا: گوشی نو می‌گیری، وارد حسابت می‌شی و همه عکس‌ها برمی‌گردن.**
>
> git clone هم فایل‌ها رو میاره، هم کل آلبوم رو: همه نسخه‌ها، با نوشته پشتشون.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
aa72fff Add sample table
Already up to date.
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-get-it-back)

## کار گروهی توی گیت‌هاب

توی مخزن بقیه اجازه نوشتن نداری و توی یه تیم خوب، مستقیم توی `main` هم نمی‌نویسی. می‌پرسی. اسم این سوال پول ریکوئست (pull request) هست و این‌جوری پیش می‌ره:

1.  اگه مخزن مال تو نیست **Fork** کن. یه نسخه از خودت توی گیت‌هاب می‌سازه. بعد clone کن.
2.  **شاخه بساز.** `git switch -c fix-legend`. هر ایده یه شاخه.
3.  شاخه رو **ثبت کن و بفرست**. گیت‌هاب یه دکمه نشون می‌ده: Compare and pull request.
4.  **توضیح بده** چی عوض می‌شه و چرا. به issue لینک بده: اگه بنویسی Closes \#12، آخرش خودش بسته می‌شه.
5.  **بازبینی.** بقیه روی تک‌تک خط‌ها نظر می‌دن. آزمایش‌ها خودشون اجرا می‌شن. تو ثبت‌های تازه می‌فرستی و به همون پول ریکوئست اضافه می‌شن.
6.  **ادغام کن** و بعد شاخه رو پاک کن. تاریخچه می‌مونه.

پول ریکوئست حتی وقتی تنهایی هم به درد می‌خوره: همون لحظه‌ایه که کارت رو یه بار با چشم تازه می‌خونی. می‌تونی با همین کتاب تمرین کنی. ته هر صفحه لینک «ویرایش توی گیت‌هاب» هست و [اینجا گفتیم چطوری](https://arashabadi.github.io/patoq/fa/about.html#join). فقط می‌خوای یه یادداشت بذاری، بدون کد؟ [اولین یادداشتت توی گیت‌هاب](https://arashabadi.github.io/patoq/fa/first-issue.html).

## بار اول روی کامپیوترت

گیت رو از [git-scm.com](https://git-scm.com/downloads) نصب کن و توی ویندوز، داخل WSL با `sudo apt install git`. بعد خودت رو معرفی کن. این اسم و ایمیل توی همه ثبت‌هات نوشته می‌شه و همه می‌تونن بخوننش. گیت‌هاب می‌تونه برای این کار یه [ایمیل خصوصی](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address) بهت بده.

``` bash
git config --global user.name "Your Name"
git config --global user.email "you@example.org"
git config --global init.defaultBranch main
```

**ورود.** گیت‌هاب توی ترمینال رمز عبورت رو قبول نمی‌کنه. راه آسون [ابزار خط فرمان گیت‌هاب](https://cli.github.com/) هست: `gh auth login` مرورگر رو باز می‌کنه و بقیه‌ش رو انجام می‌ده. راه کلاسیک [کلید SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) هست: `ssh-keygen -t ed25519` یه جفت می‌سازه، نصفه‌ای رو که آخرش `.pub` داره به گیت‌هاب می‌دی و نصفه دیگه هیچ‌وقت از کامپیوترت بیرون نمی‌ره.

**امروز حوصله ترمینال نداری؟** [GitHub Desktop](https://desktop.github.com/) و پنل Source Control توی VS Code همین کارها رو با دکمه انجام می‌دن. کلمه‌ها همونه: stage، commit، branch، push.

## وقتی … چی کار کنم؟

- `git status`

  گم شدم. خودش فرمان بعدی رو هم می‌گه.

- `git restore file`

  آخرین نسخه ثبت‌شده این فایل رو می‌خوام.

- `git restore --staged file`

  اشتباهی آماده‌اش کردم.

- `git commit --amend`

  پیام آخر غلطه و هنوز نفرستادم.

- `git revert abc1234`

  یه ثبت قدیمی اشتباه بود و بقیه هم دارنش.

- `git merge --abort`

  از تداخل ترسیدم. بذار برم بیرون!

- `git switch -c rescue abc1234`

  می‌خوام یه حالت قدیمی رو توی شاخه خودش ببینم.

- `git reflog`

  فکر کنم یه ثبت گم شد. احتمالا همین‌جاست.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **به‌جای revert از reset استفاده کن.**

  ``` default
  - git revert --no-edit HEAD 
  + git reset -q --hard HEAD~1 
  ```

  جدول برگشته، ولی دفتر خاطرات فقط یه خط داره. اشتباه و تعمیرش هر دو پاک شدن.

  دو فرمان، یه فایل، دو تاریخچه متفاوت. هوش مصنوعی ممکنه هرکدوم رو پیشنهاد بده و فقط تو می‌دونی بقیه کامیت‌هات رو دارن یا نه.

- **خط .env رو از فهرست پاک کن.**

  ``` default
  - *.fastq.gz
  - .env
  - 
  + *.fastq.gz
  + 
  ```

  گیت حالا آماده‌ست فایل رمز رو ذخیره کنه: «A .env».

  یه خط جاافتاده می‌تونه رمزت رو منتشر کنه. قبل از هر کامیت git status رو بخون، مخصوصا وقتی هوش مصنوعی کار رو کرده.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/git-github.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`2-git-github/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/2-git-github/code) هستن. با این نسخه‌ها اجراشون کردیم: Bash 3.2، Git 2.50.

## خودت امتحان کن

یه پوشه رو که واقعا توش کار می‌کنی بردار، یا یکی با سه تا یادداشت بساز. مخزن رو شروع کن، یه `.gitignore` بنویس و توی سه روز سه تا ثبت بزن. روز چهارم `git log` رو بخون. پیام‌ها می‌گن چی شده بود؟

بعد یه فایل رو از عمد پاک کن و برش گردون. یه بار وقتی آرومی انجامش بده. بعدا از خودت ممنون می‌شی.

## منبع رو بخون

- [Pro Git](https://git-scm.com/book/en/v2)

  Chacon, Straub

  کل کتاب رایگانه و بخشی از اون فارسی هم هست. فصل ۱ تا ۳ کافیه.

- [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)

  GitHub Docs

  توضیح رسمی همون شش قدم بالا.

- [Version Control with Git](https://swcarpentry.github.io/git-novice/)

  Software Carpentry

  یه دوره نصف‌روزه برای پژوهشگرها.

- [A Quick Introduction to Version Control with Git and GitHub](https://doi.org/10.1371/journal.pcbi.1004668)

  Blischak and others. PLOS Computational Biology, 2016

  برای زیست‌شناس‌ها نوشته شده، همراه با مثال.

- [Excuse me, do you have a moment to talk about version control?](https://doi.org/10.1080/00031305.2017.1399928)

  Bryan. The American Statistician, 2018

  چرا برای کسی که داده تحلیل می‌کنه ارزشش رو داره.
