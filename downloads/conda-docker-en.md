---
title: "Conda and Docker"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/conda-docker.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/conda-docker.html>

# Why does it run on your computer and not on mine?

Because your tools are different. Conda gives each project its own room with its own tools. Docker packs the whole room into a box you can send. Learn the first this week and the second when you need it.

## Part 1. Conda, a room for each project

Install tools without fear, keep two versions side by side, and write down what you used.

## Make a room.

`conda create -n align` makes an environment called align. After it come the tools. `-c` names the shelves, called channels, where Conda looks. Biology tools live on [Bioconda](https://bioconda.github.io/).

Conda brings ready programs, not source code, for Python, R, C and everything else. It also brings what those programs need. Before it installs anything, a solver searches for one set of versions in which everybody agrees. Give it all your tools in one command; it then finds a better answer than if you add them one by one.

> **Mirza: Tell the shop everything at once: tent, stove, pots. Then the parts fit each other.**
>
> Buy them one by one, and the third pot does not fit the first stove. The solver feels the same.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-make-a-room)

## Walk in, walk out.

A tool answers only while you are in its room. `conda activate align` takes you in and `conda deactivate` takes you out.

There is no magic in it. Activating puts the folder of this room at the front of `PATH`, the list from [the lesson on the terminal](https://arashabadi.github.io/patoq/en/terminal.html#read-the-error), so its tools are found first. `which samtools` proves it. Leave the first room, `base`, empty: when `base` breaks, Conda itself breaks.

> **Mirza: You look for the hammer in the living room. It hangs in the workshop.**
>
> activate takes you through that door. which tells you in which room the hammer really hangs.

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

What it printed when we ran it:

``` default
~/miniforge3/envs/align/bin/samtools
samtools 1.21
samtools 1.21
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-walk-in)

## Two versions, two rooms.

An old script wants pandas 1.5.3. That version was never built for Python 3.12. Read the message: it says who asks for what.

When the solver says no, loosen one demand: drop an exact version, or give the quarrelling tool its own room. Do not mix `pip` and `conda` freely. If something exists only on PyPI, install all Conda packages first, then use `pip` inside the activated room, and do not go back to `conda install` afterwards.

> **Mirza: Two guests cannot stand each other. Do not put them at one table. Give each a table.**
>
> An old script and a new one are such guests. Two rooms cost you a minute. Making them friends costs you a week.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-two-versions)

## “Package not found.”

The tool exists, Conda looked on the wrong shelf. Set the shelves once, in this order, and you can forget `-c`.

The [official advice of Bioconda](https://bioconda.github.io/): conda-forge first, bioconda second, and strict priority, so that parts from different shelves are not mixed. The channel you add last stands first in line. Bioconda builds for Linux and macOS, not for plain Windows; there you work inside WSL.

> **Mirza: You ask for saffron at the tyre shop. It exists, just not here.**
>
> Bioconda is the spice shop of biology. Tell Conda its address once.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-the-right-shelf)

## Write the recipe down.

`conda export` writes the room into `environment.yml`. Put that file in [Git](https://arashabadi.github.io/patoq/en/git-github.html) beside your code. Then tear the room down and build it again. That is the test.

There are two kinds of recipe. A short one, with `--from-history`, lists only what you asked for; it travels well between Mac and Linux, but may give newer helpers next year. A full one lists every package with its exact build; it gives the same room again, but only on the same system. Keep the short one for people and the full one for the paper. A room is cheap: when it feels dirty, delete it and build it from the file.

> **Mirza: The cake was perfect. “What did you put in?” “Something white.”**
>
> export writes down what was really in it. Bake it once more from the paper, and you know that it is true.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-write-the-recipe)

## Part 2. Docker, a room in a box

Run a tool without installing it, lend it your folder, and build a box of your own.

## The first box.

Two words to keep apart. An **image** is the packed box on the shelf; it never changes. A **container** is one running copy of it. You can start many containers from one image.

How is it different from Conda? Conda brings tools and uses the rest of your system. A container also brings its own small Linux: libraries, folders, everything except the kernel, the heart of the system, which it borrows from your machine. That is why it starts in a second and a virtual machine does not. When the command inside ends, the container stops.

> **Mirza: One cake tin, many cakes. You eat the cake, the tin stays as it was.**
>
> The image is the tin, the container is a cake. --rm washes up after you.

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

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-first-box)

## Borrow a tool.

The words after the image name are the command that runs inside. Nearly every Bioconda tool also exists as a ready box, made automatically by [BioContainers](https://biocontainers.pro/).

Read the name from left to right: `quay.io` is the shop, `biocontainers/samtools` the product, `1.21` the version and `h50ea8bc_0` the build. Without a tag you get `latest`, and that is only a word: tomorrow it may point to something else. For full certainty use the digest, `@sha256:…`, a fingerprint of the content. A box from a stranger can hold anything, so prefer known makers.

> **Mirza: You need a drill for one hole. You do not buy it, you ask next door.**
>
> But say which drill. “The latest one” is a different drill every month.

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

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-borrow-a-tool)

## The box cannot see your files.

A container has its own file system. To let it work on your data you open a window: `-v $PWD:/work` shows this folder inside as `/work`, and `-w /work` starts there.

Left of the colon is your side, right of it is the side of the box. So the command must use the path inside, never `/Users/…`. “No such file or directory” from a container almost always means this. Such a window is called a [bind mount](https://docs.docker.com/engine/storage/bind-mounts/), and by default the box may also write and delete there.

> **Mirza: The box is a house without windows. -v cuts one, so that it can see your table.**
>
> You call the table “my desk”, the people inside call it “/work”. Inside the house, use the name they use.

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

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-lend-a-folder)

## What stays in the box is lost.

A container that writes only inside itself takes the result with it when it is removed. Write into the lent folder, and it stays with you.

This is a gift, not a fault. Every run starts from the same clean box, so nothing old can disturb it. For raw data add `:ro`, read only. On Linux the new files may belong to the user root; `-u $(id -u):$(id -g)` makes them yours.

> **Mirza: You write a beautiful letter on the hotel notepad and leave it in the room.**
>
> The room is cleaned after you, always. Put the letter in your suitcase: the lent folder.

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

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-what-stays)

## Build your own box.

A `Dockerfile` is a recipe in plain text. `FROM` names the box to start with, `RUN` does something while building, and `COPY` puts your file inside.

Each line makes a layer, and layers are remembered. If a line and everything above it are unchanged, the old layer is used. So put slow things that rarely change at the top, and your script, which changes daily, at the bottom. Name exact versions. Never copy passwords or patient data into an image: a later line that deletes them does not remove them from the earlier layer.

> **Mirza: You boil the beans in the morning and add the salad at the end.**
>
> If only the salad changes, nobody boils the beans again. Docker calls this the cache.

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

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-build-a-box)

## Which one do I need?

**Conda** when you explore, write notebooks and install a tool this afternoon. **Docker** when the work must run on other machines, or again in three years, exactly the same. Often both: a Dockerfile that builds the Conda room.

**On a university cluster** Docker is usually forbidden, because whoever controls it controls the machine. There you use [Apptainer](https://apptainer.org/), which was called Singularity. It opens the same images as a normal user: `apptainer exec docker://quay.io/biocontainers/samtools:1.21--h50ea8bc_0 samtools --version`. The box becomes one file ending in `.sif`.

**In Nextflow** you hardly type any of this. A step says `container '…'` or `conda '…'`, the settings switch one of them on, and Nextflow fetches the box, opens the window to your files and closes it again. [See it happen](https://arashabadi.github.io/patoq/en/nextflow-build.html#command-not-found).

## On your own computer

**Conda.** Install [Miniforge](https://github.com/conda-forge/miniforge). It is small, free, and uses conda-forge from the start. The big Anaconda installer takes its packages from another channel whose terms ask larger organisations to pay, so read them before you use it at work.

``` bash
curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

Open a new terminal, then set the shelves once:

``` bash
conda config --add channels bioconda
conda config --add channels conda-forge
conda config --set channel_priority strict
```

**Docker.** On Mac and Windows install [Docker Desktop](https://docs.docker.com/get-started/get-docker/), start it, and wait until it says it is running. It is free for personal use, teaching and small companies; larger ones need a licence. On Linux install Docker Engine. Then `docker run hello-world` tells you whether all is well.

**A Mac with an Apple chip.** Many older boxes were built for Intel only. Add `--platform linux/amd64` and Docker imitates the other chip. It works, slowly.

## Keep this sheet

- `conda create -n NAME tool=1.2`

  A new room with this tool.

- `conda activate NAME`

  Go in. Out with conda deactivate.

- `conda env list · conda list`

  Which rooms, and what is in this one.

- `conda export --from-history > environment.yml`

  Write the short recipe.

- `conda env create -f environment.yml`

  Build the room from the recipe.

- `docker run --rm -v $PWD:/work -w /work IMAGE command`

  One tool, your folder, no rubbish left.

- `docker run -it IMAGE bash`

  Go inside and look around. Leave with exit.

- `docker ps -a · docker images`

  What is running or stopped, what is stored.

- `docker system prune`

  Free the disk: stopped containers and loose layers go.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **After you leave the room, ask for the tool again.**

  ``` default
  - conda deactivate
  - 
  + conda deactivate
  + which samtools || echo "no samtools out here"
  + 
  ```

  It answers “no samtools out here”. The tool lives only in its room.

  Most “it works on my computer” stories begin here. Know which room you stand in before you repair anything.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb) also runs in Jupyter. The files are in [`3-conda-docker/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/3-conda-docker/code). We ran them with Bash 3.2, Conda 25.11.

## Try it yourself

Make a room with FastQC, run it on one small FASTQ file, and open the report. Then run the same version from its box, with your folder lent to it. Are the two reports the same?

Now send `environment.yml` to a friend. If they get the same report without calling you, you have learned it.

## Read the source

- [Managing environments](https://docs.conda.io/projects/conda/en/latest/user-guide/tasks/manage-environments.html)

  Conda documentation

  Create, export, clone and lock, with every option.

- [Bioconda: sustainable and comprehensive software distribution for the life sciences](https://doi.org/10.1038/s41592-018-0046-7)

  Grüning and others. Nature Methods, 2018

  How thousands of biology tools became one command away.

- [BioContainers: an open-source and community-driven framework for software standardization](https://doi.org/10.1093/bioinformatics/btx192)

  da Veiga Leprevost and others. Bioinformatics, 2017

  The idea behind the ready boxes.

- [Building best practices](https://docs.docker.com/build/building/best-practices/)

  Docker documentation

  Layers, cache, tags and digests, explained by the makers.

- [Singularity: Scientific containers for mobility of compute](https://doi.org/10.1371/journal.pone.0177459)

  Kurtzer, Sochat, Bauer. PLOS ONE, 2017

  Why clusters needed another kind of box.
