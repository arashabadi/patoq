---
title: "کاندا و داکر"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/conda-docker.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/conda-docker.html>

# چرا روی کامپیوتر تو اجرا می‌شه، روی مال من نه؟

چون ابزارهاتون فرق داره. کاندا (Conda) به هر پروژه یه اتاق با ابزارهای خودش می‌ده. داکر (Docker) کل اتاق رو توی یه جعبه می‌ذاره که می‌شه فرستادش. اولی رو همین هفته یاد بگیر و دومی رو وقتی لازمت شد.

## بخش ۱. کاندا، یه اتاق برای هر پروژه

ابزار رو بدون ترس نصب کن، دو نسخه رو کنار هم نگه دار و بنویس چی استفاده کردی.

## یه اتاق بساز.

`conda create -n align` یه محیط (environment) به اسم align می‌سازه. بعدش اسم ابزارها میاد. `-c` می‌گه کاندا کدوم قفسه‌ها، یعنی کانال‌ها (channel)، رو بگرده. ابزارهای زیستی توی [بایوکاندا (Bioconda)](https://bioconda.github.io/) هستن.

کاندا برنامه آماده میاره، نه کد خام، برای پایتون، آر، سی و هر چیز دیگه. هر چی هم اون برنامه‌ها لازم داشته باشن با خودش میاره. قبل از نصب، یه حل‌کننده دنبال مجموعه‌ای از نسخه‌ها می‌گرده که همه با هم بسازن. همه ابزارها رو توی یه فرمان بگو؛ جواب بهتری پیدا می‌کنه تا اینکه یکی‌یکی اضافه کنی.

> **میرزا: به فروشنده همه رو یه‌جا بگو: چادر، اجاق، قابلمه. اون‌وقت به هم می‌خورن.**
>
> یکی یکی بخری، قابلمه سوم به اجاق اول نمی‌خوره. solver هم همین حس رو داره.

``` bash
conda create -n align -c conda-forge -c bioconda samtools=1.21 bwa
samtools --version
conda env list
```

``` bash
# Needs Conda with internet. Makes a new environment and changes nothing else
conda create -y -n align -c conda-forge -c bioconda samtools=1.21 bwa=0.7.18
conda env list
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
Retrieving notices: done
Channels:
 - conda-forge
 - bioconda
 - defaults
Platform: osx-arm64
Collecting package metadata (repodata.json): done
Solving environment: done

## Package Plan ##

  environment location: ~/miniforge3/envs/align

  added / updated specs:
    - bwa=0.7.18
    - samtools=1.21

The following NEW packages will be INSTALLED:

  bwa                bioconda/osx-arm64::bwa-0.7.18-hba9b596_2
  bzip2              conda-forge/osx-arm64::bzip2-1.0.8-h4e30115_10
  c-ares             conda-forge/osx-arm64::c-ares-1.34.9-h74c22ad_0
  ca-certificates    conda-forge/noarch::ca-certificates-2026.11.20-hbd8a1cb_0
  htslib             bioconda/osx-arm64::htslib-1.21-hfcd771d_1
  icu                conda-forge/osx-arm64::icu-79.1-py311h7f96da7_0
  krb5               conda-forge/osx-arm64::krb5-1.22.5-h773d808_2
…
# * -> active
# + -> frozen
align                    ~/miniforge3/envs/align
new                      ~/miniforge3/envs/new
old                      ~/miniforge3/envs/old
qc                       ~/miniforge3/envs/qc
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-make-a-room)

## برو تو، بیا بیرون.

ابزار فقط وقتی جواب می‌ده که توی اتاقش باشی. `conda activate align` می‌بردت تو و `conda deactivate` میاردت بیرون.

جادویی در کار نیست. فعال کردن فقط پوشه این اتاق رو می‌ذاره اول `PATH`، همون فهرست [درس خط فرمان](https://arashabadi.github.io/patoq/fa/terminal.html#read-the-error)، پس ابزارهاش زودتر پیدا می‌شن. `which samtools` ثابتش می‌کنه. اتاق اول، یعنی `base`، رو خالی بذار: وقتی `base` خراب بشه، خود کاندا هم خراب می‌شه.

> **میرزا: دنبال چکش توی پذیرایی می‌گردی. چکش توی کارگاهه!**
>
> activate می‌بردت اون‌ور در. which هم می‌گه چکش واقعا کدوم اتاقه.

``` bash
conda activate align
samtools --version
which samtools
conda deactivate
```

``` bash
# In a script, conda activate needs this line first. In your terminal, conda init did it
eval "$(conda shell.bash hook)"

conda activate align
which samtools
samtools --version | head -1
conda deactivate

# Or run one command in the room without walking in
conda run -n align samtools --version | head -1
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
~/miniforge3/envs/align/bin/samtools
samtools 1.21
samtools 1.21
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-walk-in)

## دو نسخه، دو اتاق.

یه اسکریپت قدیمی pandas نسخه 1.5.3 رو می‌خواد. این نسخه هیچ‌وقت برای پایتون 3.12 ساخته نشده. پیام رو بخون: می‌گه کی چی می‌خواد.

وقتی حل‌کننده می‌گه نه، یکی از خواسته‌ها رو شل کن: نسخه دقیق رو بردار، یا به ابزاری که دعوا داره اتاق خودش رو بده. `pip` و `conda` رو همین‌جوری قاطی نکن. اگه چیزی فقط توی PyPI هست، اول همه بسته‌های کاندا رو نصب کن، بعد توی همون اتاق فعال از `pip` استفاده کن و دیگه برنگرد سراغ `conda install`.

> **میرزا: دو تا مهمون چشم دیدن همدیگه رو ندارن. سر یه میز ننشونشون، به هرکدوم یه میز بده.**
>
> اسکریپت قدیمی و تازه همون دو تا مهمونن. دو تا اتاق یه دقیقه کار داره. آشتی دادنشون یه هفته.

``` bash
conda create -n old python=3.12 pandas=1.5.3
conda create -n old python=3.11 pandas=1.5.3
conda create -n new python=3.12 pandas
conda env list
```

``` bash
# pandas 1.5.3 was never built for Python 3.12, so this fails. Read the message
conda create -y -n old -c conda-forge python=3.12 pandas=1.5.3 || echo "they cannot live together"

# Two versions, two rooms
conda create -y -n old -c conda-forge python=3.11 pandas=1.5.3
conda create -y -n new -c conda-forge python=3.12 pandas=2.2.3

for room in old new; do
    conda run -n "$room" python -c "import sys, pandas; print(sys.version.split()[0], pandas.__version__)"
done
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
Channels:
 - conda-forge
 - defaults
Platform: osx-arm64
Collecting package metadata (repodata.json): done
Solving environment: failed

LibMambaUnsatisfiableError: Encountered problems while solving:
  - package pandas-1.5.3-py38h61dac83_0 requires python_abi 3.8.* *_cp38, but none of the providers can be installed

Could not solve for environment specs
The following packages are incompatible
├─ pandas =1.5.3 * is installable with the potential options
│  ├─ pandas 1.5.3 would require
│  │  └─ python_abi =3.8 *_cp38, which can be installed;
│  ├─ pandas 1.5.3 would require
│  │  └─ python_abi =3.10 *_cp310, which can be installed;
│  ├─ pandas 1.5.3 would require
│  │  └─ python_abi =3.11 *_cp311, which can be installed;
│  └─ pandas 1.5.3 would require
│     └─ python_abi =3.9 *_cp39, which can be installed;
└─ python =3.12 * is not installable because it requires
   └─ python_abi =3.12 *_cp312, which conflicts with any installable versions previously reported.

they cannot live together
Channels:
…
#
#     $ conda deactivate

3.11.18 1.5.3

3.12.16 2.2.3
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-two-versions)

## «بسته پیدا نشد.»

ابزار وجود داره، کاندا قفسه اشتباهی رو گشته. یه بار قفسه‌ها رو با همین ترتیب تنظیم کن و دیگه `-c` لازم نیست.

[توصیه رسمی بایوکاندا](https://bioconda.github.io/): اول conda-forge، دوم bioconda، و اولویت سخت (strict) تا تکه‌های قفسه‌های مختلف قاطی نشن. کانالی که آخر اضافه می‌کنی اول صف وایمیسته. بایوکاندا برای لینوکس و مک ساخته می‌شه، نه برای خود ویندوز؛ اونجا باید توی WSL کار کنی.

> **میرزا: توی آپاراتی زعفرون می‌خوای. زعفرون هست، ولی اینجا نه!**
>
> Bioconda عطاری زیست‌شناسیه. یه بار آدرسش رو به Conda بده.

``` bash
conda create -n qc fastqc
conda config --add channels bioconda
conda config --add channels conda-forge
conda config --set channel_priority strict
conda create -n qc fastqc
```

``` bash
# Do this once on each computer. The last one added is the first one asked
conda config --add channels bioconda
conda config --add channels conda-forge
conda config --set channel_priority strict
conda config --show channels

conda search fastqc                 # is it on the shelf?
conda create -y -n qc fastqc=0.12.1
conda run -n qc fastqc --version
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
channels:
  - conda-forge
  - bioconda
  - defaults
Loading channels: done
# Name                       Version           Build  Channel
fastqc                        0.11.2               1  bioconda
fastqc                        0.11.5               4  bioconda
fastqc                        0.11.5      hdfd78af_5  bioconda
fastqc                        0.11.7               6  bioconda
fastqc                        0.11.7      hdfd78af_7  bioconda
fastqc                        0.11.8               2  bioconda
fastqc                        0.11.9               0  bioconda
fastqc                        0.11.9      hdfd78af_1  bioconda
fastqc                        0.12.1      hdfd78af_0  bioconda
fastqc                        0.13.0      hdfd78af_0  bioconda
Channels:
 - conda-forge
 - bioconda
 - defaults
Platform: osx-arm64
Collecting package metadata (repodata.json): done
Solving environment: done

## Package Plan ##

…
#
# To deactivate an active environment, use
#
#     $ conda deactivate

FastQC v0.12.1
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-the-right-shelf)

## دستور پختش رو بنویس.

`conda export` اتاق رو توی `environment.yml` می‌نویسه. اون فایل رو کنار کدت بذار توی [گیت](https://arashabadi.github.io/patoq/fa/git-github.html). بعد اتاق رو خراب کن و دوباره بساز. امتحانش همینه.

دو جور دستور داریم. کوتاهش با `--from-history` فقط چیزهایی رو می‌نویسه که خودت خواستی؛ بین مک و لینوکس راحت جابه‌جا می‌شه، ولی شاید سال بعد وسایل جانبی تازه‌تری بیاره. کاملش هر بسته رو با ساخت دقیقش می‌نویسه؛ همون اتاق رو دوباره می‌ده، ولی فقط روی همون سیستم. کوتاهه برای آدم‌ها و کامله برای مقاله. اتاق ارزونه: وقتی به هم ریخت، پاکش کن و از روی فایل دوباره بساز.

> **میرزا: کیک عالی شده بود. «چی توش ریختی؟» «یه چیز سفید!»**
>
> export می‌نویسه واقعا چی توش بوده. یه بار از روی کاغذ دوباره بپز تا مطمئن شی.

``` bash
conda export > environment.yml
cat environment.yml
conda deactivate
conda remove -n align --all
conda env create -f environment.yml
```

``` yaml
# Save as environment.yml, and keep it in Git
name: align
channels:
  - conda-forge
  - bioconda
  - nodefaults
dependencies:
  - samtools=1.21
  - bwa=0.7.18
```

``` bash
# Tear the old room down, then build it from the recipe. That is the test
conda env remove -y -n align || true
conda env create -f environment.yml

# Changed the recipe? Bring the room up to date
conda env update -f environment.yml --prune

# The other way: write the recipe of a room you already have
conda env export -n align --from-history > environment-short.yml    # only what you asked for
conda list -n align --explicit > align-exact.txt                    # every package, for this system only
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
Remove all packages in environment ~/miniforge3/envs/align:

## Package Plan ##

  environment location: ~/miniforge3/envs/align

The following packages will be REMOVED:

  bwa-0.7.18-hba9b596_2
  bzip2-1.0.8-h4e30115_10
  c-ares-1.34.9-h74c22ad_0
  ca-certificates-2026.11.20-hbd8a1cb_0
  htslib-1.21-hfcd771d_1
  icu-79.1-py311h7f96da7_0
  krb5-1.22.5-h773d808_2
  libcurl-8.24.0-h287a035_0
  libcxx-23.1.7-hc645fd0_0
  libdeflate-1.22-hd74edd7_0
  libedit-3.1.20260512-pl5321h26f1114_0
  libev-4.33-h1a92334_3
  liblzma-5.8.5-hd9a3630_0
  libnghttp2-1.72.0-h94f6461_0
  libpsl-0.23.3-h697dbc8_0
  libssh2-1.11.1-h71ff832_3
  libzlib-1.3.2-hd9a3630_4
  ncurses-6.6-he64c551_1
…
#
#     $ conda activate align
#
# To deactivate an active environment, use
#
#     $ conda deactivate
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-write-the-recipe)

## بخش ۲. داکر، اتاقی توی جعبه

ابزار رو بدون نصب اجرا کن، پوشه‌ات رو بهش قرض بده و جعبه خودت رو بساز.

## اولین جعبه.

دو تا کلمه رو قاطی نکن. **ایمیج (image)** جعبه بسته‌بندی‌شده روی قفسه‌ست و هیچ‌وقت عوض نمی‌شه. **کانتینر (container)** یه نسخه در حال اجرا از همونه. از یه ایمیج می‌تونی کلی کانتینر راه بندازی.

با کاندا چه فرقی داره؟ کاندا ابزار رو میاره و از بقیه سیستم خودت استفاده می‌کنه. کانتینر لینوکس کوچیک خودش رو هم میاره: کتابخونه‌ها، پوشه‌ها، همه‌چیز جز هسته (kernel)، یعنی قلب سیستم، که از کامپیوتر تو قرض می‌گیره. برای همین توی یه ثانیه شروع می‌شه و ماشین مجازی نه. وقتی فرمان داخلش تموم بشه، کانتینر هم وایمیسته.

> **میرزا: یه قالب کیک، کلی کیک. کیک رو می‌خوری، قالب همون‌جوری می‌مونه.**
>
> image قالبه و container کیک. --rm هم ظرف‌ها رو برات می‌شوره.

``` bash
docker run hello-world
docker images
docker ps -a
docker run --rm hello-world
```

``` bash
# Needs Docker running, and internet
docker run --rm hello-world         # --rm removes the container when it is done
docker images                       # the image stays for the next time
docker ps -a                        # containers, also the finished ones
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-first-box)

## یه ابزار قرض بگیر.

کلمه‌های بعد از اسم ایمیج، فرمانیه که داخلش اجرا می‌شه. تقریبا هر ابزار بایوکاندا یه جعبه آماده هم داره که [بایوکانتینرز (BioContainers)](https://biocontainers.pro/) خودکار می‌سازه.

اسم رو از چپ به راست بخون: `quay.io` مغازه‌ست، `biocontainers/samtools` جنس، `1.21` نسخه و `h50ea8bc_0` شماره ساخت. اگه برچسب ندی، `latest` رو می‌گیری که فقط یه کلمه‌ست: فردا شاید به چیز دیگه‌ای اشاره کنه. برای اطمینان کامل از digest استفاده کن، `@sha256:…`، که اثر انگشت محتواست. توی جعبه یه غریبه هر چیزی می‌تونه باشه، پس سراغ سازنده‌های شناخته‌شده برو.

> **میرزا: برای یه سوراخ دریل می‌خوای. نمی‌خریش، از همسایه می‌گیری.**
>
> ولی بگو کدوم دریل. «آخرین مدل» هر ماه یه دریل دیگه‌ست!

``` bash
docker run --rm quay.io/biocontainers/samtools:1.21--h50ea8bc_0 samtools --version
samtools --version
docker images
```

``` bash
IMAGE=quay.io/biocontainers/samtools:1.21--h50ea8bc_0
docker run --rm "$IMAGE" samtools --version | head -2

# The digest names exactly this image for ever. Write it in your methods
docker image inspect --format '{{index .RepoDigests 0}}' "$IMAGE"
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-borrow-a-tool)

## جعبه فایل‌هات رو نمی‌بینه.

کانتینر سیستم فایل خودش رو داره. برای کار روی داده تو باید یه پنجره باز کنی: `-v $PWD:/work` همین پوشه رو اون تو با اسم `/work` نشون می‌ده و `-w /work` از همون‌جا شروع می‌کنه.

چپ دونقطه طرف توئه و راستش طرف جعبه. پس توی فرمان باید آدرس داخل رو بنویسی، نه `/Users/…`. پیام «No such file or directory» از یه کانتینر تقریبا همیشه یعنی همین. به این پنجره می‌گن [bind mount](https://docs.docker.com/engine/storage/bind-mounts/) و اگه چیزی نگی، جعبه می‌تونه اونجا بنویسه و پاک هم بکنه.

> **میرزا: جعبه یه خونه بدون پنجره‌ست. -v یه پنجره باز می‌کنه تا میز تو رو ببینه.**
>
> تو بهش می‌گی «میز من»، اونایی که داخلن بهش می‌گن «/work». وقتی داخلی، اسم خودشون رو بگو.

``` bash
docker run --rm ubuntu:24.04 ls data
docker run --rm -v $PWD:/work -w /work ubuntu:24.04 ls data
docker run --rm -v $PWD:/work -w /work quay.io/biocontainers/fastqc:0.12.1--hdfd78af_0 fastqc data/mouse_1.fastq
ls data
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# The box cannot see your folder
docker run --rm ubuntu:24.04 ls data || true

# -v lends it: here on the left, inside on the right. -w: start there
docker run --rm -v "$PWD":/work -w /work ubuntu:24.04 ls data

# -u makes the results yours and not root's
docker run --rm -u "$(id -u):$(id -g)" -v "$PWD":/work -w /work \
    quay.io/biocontainers/fastqc:0.12.1--hdfd78af_0 fastqc data/mouse_1.fastq
ls data
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-lend-a-folder)

## چیزی که توی جعبه بمونه می‌ره.

کانتینری که فقط توی خودش می‌نویسه، وقتی پاک بشه نتیجه رو هم با خودش می‌بره. توی پوشه قرضی بنویس تا پیش خودت بمونه.

این هدیه‌ست، نه ایراد. هر اجرا از همون جعبه تمیز شروع می‌شه، پس هیچ چیز قدیمی مزاحمش نیست. برای داده خام `:ro` رو اضافه کن، یعنی فقط خوندن. روی لینوکس شاید فایل‌های تازه مال کاربر root بشن؛ `-u $(id -u):$(id -g)` اون‌ها رو مال خودت می‌کنه.

> **میرزا: روی دفترچه هتل یه نامه قشنگ می‌نویسی و توی اتاق جا می‌ذاریش.**
>
> اتاق بعد از تو همیشه تمیز می‌شه. نامه رو بذار توی چمدونت: همون پوشه قرضی.

``` bash
docker run --rm ubuntu:24.04 bash -c 'echo result > /tmp/answer.txt'
ls
docker run --rm -v $PWD:/work -w /work ubuntu:24.04 bash -c 'echo result > answer.txt'
cat answer.txt
docker run --rm -v $PWD:/work:ro -w /work ubuntu:24.04 touch new.txt
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# Written inside the box, lost with the box
docker run --rm ubuntu:24.04 bash -c 'echo result > /tmp/answer.txt'
ls

# Written through the window, it stays
docker run --rm -v "$PWD":/work -w /work ubuntu:24.04 bash -c 'echo result > answer.txt'
cat answer.txt

# :ro lets the box look at your raw data but not change it
docker run --rm -v "$PWD/data":/data:ro ubuntu:24.04 touch /data/new.txt || echo "read only, good"
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-what-stays)

## جعبه خودت رو بساز.

`Dockerfile` یه دستور پخت متنیه. `FROM` می‌گه از کدوم جعبه شروع کن، `RUN` موقع ساختن یه کاری انجام می‌ده و `COPY` فایل تو رو می‌ذاره توش.

هر خط یه لایه می‌سازه و لایه‌ها یادش می‌مونن. اگه یه خط و همه خط‌های بالاش عوض نشده باشن، از لایه قبلی استفاده می‌کنه. پس کارهای کند و کم‌تغییر رو بالا بذار و اسکریپتت رو که هر روز عوض می‌شه پایین. نسخه دقیق بنویس. هیچ‌وقت رمز یا داده بیمار رو توی ایمیج کپی نکن: خطی که بعدا پاکش می‌کنه، از لایه قبلی حذفش نمی‌کنه.

> **میرزا: لوبیا رو صبح می‌پزی و سالاد رو آخر کار اضافه می‌کنی.**
>
> اگه فقط سالاد عوض بشه، کسی لوبیا رو از نو نمی‌پزه. داکر به این می‌گه cache.

``` bash
docker build -t mice:1.0 .
cat Dockerfile
docker run --rm -v $PWD:/work -w /work mice:1.0 python /app/count.py samples.csv
echo 'import pandas as pd' > count.py
docker build -t mice:1.0 .
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

cat > count.py <<'EOF'
import sys

import pandas as pd

table = pd.read_csv(sys.argv[1])
print(table.groupby("group")["count"].agg(["size", "mean"]))
EOF

cat > Dockerfile <<'EOF'
FROM python:3.12-slim
RUN pip install --no-cache-dir pandas==2.2.3
COPY count.py /app/count.py
ENTRYPOINT ["python", "/app/count.py"]
EOF
printf 'data/\n.git/\n' > .dockerignore      # keep big folders out of the build

docker build -t mice:1.0 .
docker run --rm -v "$PWD":/work -w /work mice:1.0 samples.csv
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-build-a-box)

## کدوم رو لازم دارم؟

**کاندا** وقتی داری می‌گردی، نوت‌بوک می‌نویسی و همین بعدازظهر یه ابزار لازم داری. **داکر** وقتی کار باید روی کامپیوترهای دیگه، یا سه سال بعد، دقیقا همون‌جوری اجرا بشه. خیلی وقت‌ها هر دو: Dockerfile ای که اتاق کاندا رو می‌سازه.

**روی کلاستر دانشگاه** معمولا داکر ممنوعه، چون هر کی کنترلش رو داشته باشه کنترل کل کامپیوتر رو داره. اونجا از [اپتینر (Apptainer)](https://apptainer.org/) استفاده می‌کنی که قبلا اسمش سینگولاریتی بود. همون ایمیج‌ها رو با کاربر معمولی باز می‌کنه: `apptainer exec docker://quay.io/biocontainers/samtools:1.21--h50ea8bc_0 samtools --version`. جعبه می‌شه یه فایل با پسوند `.sif`.

**توی نکست فلو** تقریبا هیچ‌کدوم از این‌ها رو تایپ نمی‌کنی. هر قدم می‌گه `container '…'` یا `conda '…'`، تنظیمات یکیشون رو روشن می‌کنه و نکست فلو خودش جعبه رو میاره، پنجره رو به فایل‌هات باز می‌کنه و بعد می‌بندتش. [اینجا ببینش](https://arashabadi.github.io/patoq/fa/nextflow-build.html#command-not-found).

## روی کامپیوتر خودت

**کاندا.** [مینی‌فورج (Miniforge)](https://github.com/conda-forge/miniforge) رو نصب کن. کوچیکه، رایگانه و از اول از conda-forge استفاده می‌کنه. نصب‌کننده بزرگ آناکوندا بسته‌هاش رو از کانال دیگه‌ای میاره که شرایطش از سازمان‌های بزرگ پول می‌خواد، پس قبل از استفاده توی محل کار بخونشون.

``` bash
curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

یه ترمینال تازه باز کن و یه بار قفسه‌ها رو تنظیم کن:

``` bash
conda config --add channels bioconda
conda config --add channels conda-forge
conda config --set channel_priority strict
```

**داکر.** روی مک و ویندوز [Docker Desktop](https://docs.docker.com/get-started/get-docker/) رو نصب کن، بازش کن و صبر کن تا بگه در حال اجراست. برای استفاده شخصی، آموزش و شرکت‌های کوچیک رایگانه؛ بزرگ‌ترها مجوز لازم دارن. روی لینوکس Docker Engine رو نصب کن. بعد `docker run hello-world` بهت می‌گه همه‌چیز خوبه یا نه.

**مک با چیپ اپل.** خیلی از جعبه‌های قدیمی فقط برای اینتل ساخته شدن. `--platform linux/amd64` رو اضافه کن تا داکر ادای اون یکی چیپ رو دربیاره. کار می‌کنه، ولی کند.

## این برگه رو نگه دار

- `conda create -n NAME tool=1.2`

  یه اتاق تازه با این ابزار.

- `conda activate NAME`

  برو تو. بیرون با conda deactivate.

- `conda env list · conda list`

  کدوم اتاق‌ها، و توی این یکی چی هست.

- `conda export --from-history > environment.yml`

  دستور کوتاه رو بنویس.

- `conda env create -f environment.yml`

  اتاق رو از روی دستور بساز.

- `docker run --rm -v $PWD:/work -w /work IMAGE command`

  یه ابزار، پوشه تو، بدون آشغال.

- `docker run -it IMAGE bash`

  برو توش و نگاه کن. با exit بیا بیرون.

- `docker ps -a · docker images`

  چی در حال اجرا یا خاموشه، چی انبار شده.

- `docker system prune`

  دیسک رو خالی کن: کانتینرهای خاموش و لایه‌های بی‌صاحب می‌رن.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **بعد از بیرون اومدن از اتاق، دوباره سراغ ابزار رو بگیر.**

  ``` default
  - conda deactivate
  - 
  + conda deactivate
  + which samtools || echo "no samtools out here"
  + 
  ```

  می‌گه «no samtools out here». ابزار فقط توی اتاق خودشه.

  بیشتر داستان‌های «روی کامپیوتر من کار می‌کنه» از همین‌جا شروع می‌شن. قبل از تعمیر، ببین توی کدوم اتاقی.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`3-conda-docker/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/3-conda-docker/code) هستن. با این نسخه‌ها اجراشون کردیم: Bash 3.2، Conda 25.11.

## خودت امتحان کن

یه اتاق با FastQC بساز، روی یه فایل FASTQ کوچیک اجراش کن و گزارش رو باز کن. بعد همون نسخه رو از جعبه‌اش اجرا کن و پوشه‌ات رو بهش قرض بده. دو گزارش یکی‌ان؟

حالا `environment.yml` رو برای یه دوست بفرست. اگه بدون زنگ زدن به تو به همون گزارش رسید، یاد گرفتی.

## منبع رو بخون

- [Managing environments](https://docs.conda.io/projects/conda/en/latest/user-guide/tasks/manage-environments.html)

  Conda documentation

  ساختن، نوشتن، کپی و قفل کردن محیط، با همه گزینه‌ها.

- [Bioconda: sustainable and comprehensive software distribution for the life sciences](https://doi.org/10.1038/s41592-018-0046-7)

  Grüning and others. Nature Methods, 2018

  چطور هزاران ابزار زیستی با یه فرمان در دسترس شدن.

- [BioContainers: an open-source and community-driven framework for software standardization](https://doi.org/10.1093/bioinformatics/btx192)

  da Veiga Leprevost and others. Bioinformatics, 2017

  ایده پشت جعبه‌های آماده.

- [Building best practices](https://docs.docker.com/build/building/best-practices/)

  Docker documentation

  لایه‌ها، حافظه، برچسب و digest، از زبون سازنده‌ها.

- [Singularity: Scientific containers for mobility of compute](https://doi.org/10.1371/journal.pone.0177459)

  Kurtzer, Sochat, Bauer. PLOS ONE, 2017

  چرا کلاسترها یه جور جعبه دیگه لازم داشتن.
