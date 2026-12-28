#!/usr/bin/env bash
# Runs the code of the lessons in .dev/run, which Git ignores.
#
#   tools/check-code.sh                  everything that can run on this computer
#   tools/check-code.sh terminal         one lesson folder
#   KEEP=1 tools/check-code.sh           leave the working folders behind to look at
#
# The rooms come from tools/envs/*.yml; see tools/README.md. What is missing is skipped, not failed.
# A lesson folder may hold order.txt: those steps build on each other and run in one folder.
set -uo pipefail
cd "$(dirname "$0")/.."
root=$PWD
envs=$root/.dev/envs
run=$root/.dev/run
rlib=$root/.dev/rlib   # R packages for the lessons: see tools/README.md
only=${1:-}
mkdir -p "$run"

py=$envs/patoq-python/bin/python
nf_env=$envs/patoq-nextflow
bio=$envs/patoq-bio/bin
export JAVA_HOME=$nf_env/lib/jvm NXF_HOME=$root/.dev/nextflow
nf_path=$nf_env/lib/jvm/bin:$nf_env/bin
have_nf() { [ -x "$nf_env/bin/nextflow" ]; }
have_docker() { command -v docker > /dev/null && docker info > /dev/null 2>&1; }
# The Conda lesson really makes its rooms, but inside .dev and with its own .condarc
conda_sh=${CONDA_SH:-$HOME/miniconda3/etc/profile.d/conda.sh}
have_conda() { [ -r "$conda_sh" ]; }
conda_bin=$(dirname "$(dirname "$(dirname "$conda_sh")")")/bin
# A .condarc of its own: the shelves this book uses, and nothing from the old default ones
own_condarc() { printf 'channels:\n  - conda-forge\n  - bioconda\ndefault_channels: []\nauto_activate_base: false\n' > "$1/.condarc"; }

pass=0 fail=0 skip=0 failed=()
ok()   { pass=$((pass + 1)); printf '  ok    %s\n' "$1"; }
no()   { skip=$((skip + 1)); printf '  skip  %s  (%s)\n' "$1" "$2"; }
bad()  { fail=$((fail + 1)); failed+=("$1"); printf '  FAIL  %s\n%s\n' "$1" "$(echo "$2" | tail -12)"; }
fresh() { rm -rf "$1"; mkdir -p "$1/data"
    printf 'Hello,English,123\nBonjour,French,456\nHola,Spanish,789\n' > "$1/data/greetings.csv"; }
needs() { grep -qi -- "$2" "$1"; }

# ---------- one file on its own ----------
single() { # file, name
    local file=$1 name=$2 work=$run/${2//\//_} out code=0
    fresh "$work"
    case $file in
    *.py)
        [ -x "$py" ] || { no "$name" "no patoq-python room"; return; }
        out=$(cd "$work" && nice -n 15 "$py" "$root/$file" 2>&1); code=$? ;;
    *.R)
        command -v R > /dev/null || { no "$name" "no R on this computer"; return; }
        needs "$file" "library(anndataR)\|library(SeuratObject)" && [ ! -d "$rlib" ] && { no "$name" "no R packages in .dev/rlib"; return; }
        out=$(cd "$work" && R_LIBS=$rlib nice -n 15 R --no-echo --vanilla < "$root/$file" 2>&1); code=$? ;;
    *.sh)
        needs "$file" docker && { no "$name" "needs Docker"; return; }
        needs "$file" "sbatch\|SBATCH" && { no "$name" "needs a cluster"; return; }
        if needs "$file" "conda "; then
            have_conda || { no "$name" "no Conda on this computer"; return; }
            conda_run=1
            export PATH=$conda_bin:$PATH
            own_condarc "$work"
        fi
        if needs "$file" nextflow; then
            have_nf || { no "$name" "no patoq-nextflow room"; return; }
            export PATH=$nf_path:$PATH
        fi
        [ -x "$bio/samtools" ] && export PATH=$bio:$PATH
        if [ -n "${conda_run:-}" ]; then
            unset conda_run
            out=$(cd "$work" && HOME=$work TMPDIR=$work CONDARC=$work/.condarc PATH=$conda_bin:$PATH \
                  CONDA_ENVS_DIRS=$root/.dev/lesson-envs CONDA_PKGS_DIRS=$HOME/miniconda3/pkgs \
                  nice -n 15 bash -e -c ". '$conda_sh'; exec bash -e '$root/$file'" 2>&1); code=$?
        else
            out=$(cd "$work" && HOME=$work TMPDIR=$work GIT_CONFIG_GLOBAL=/dev/null \
                  nice -n 15 bash -e "$root/$file" 2>&1); code=$?
        fi ;;
    *.nf)
        have_nf || { no "$name" "no patoq-nextflow room"; return; }
        if needs "$file" "container\|conda \|^agent \|executor ="; then
            no "$name" "needs a container, a cluster or a model"; return
        fi
        cp "$root/$file" "$work/main.nf"
        out=$(cd "$work" && HOME=$work PATH=$nf_path:$PATH nice -n 15 nextflow -q run main.nf 2>&1); code=$?
        # a lesson that shows a failure has to fail
        needs "$file" "on purpose" && { [ $code -ne 0 ] && code=0 || code=1; } ;;
    *.config)
        have_nf || { no "$name" "no patoq-nextflow room"; return; }
        cp "$root/$file" "$work/nextflow.config"
        out=$(cd "$work" && HOME=$work PATH=$nf_path:$PATH nice -n 15 nextflow config 2>&1); code=$? ;;
    *.yml|*.yaml)
        [ -x "$py" ] || { no "$name" "no patoq-python room"; return; }
        out=$("$py" -c 'import sys, yaml; yaml.safe_load(open(sys.argv[1]))' "$root/$file" 2>&1); code=$? ;;
    *) no "$name" "nothing to run here"; return ;;
    esac
    [ $code -eq 0 ] && ok "$name" || bad "$name" "$out"
    [ -n "${KEEP:-}" ] || rm -rf "$work"
}

# ---------- a lesson whose steps build on each other ----------
page_order() { # page
    local page=$1 code=$root/$2 work=$run/$1 kind source name out status
    fresh "$work"
    while read -r kind source name; do
        case $kind in
        ''|'#'*) continue ;;
        file)
            mkdir -p "$work/$(dirname "$name")"
            case $source in *:*) from=$(echo "$root"/book/*/*-"${source%%:*}"/code/"${source#*:}") ;; *) from=$code/$source ;; esac  # nextflow-build:a-channel.nf is a file of another lesson
            cp "$from" "$work/$name" ;;
        run|dock)
            if [ "$kind" = dock ] && ! have_docker; then
                no "$page/$source" "needs Docker"; continue
            fi
            if needs "$code/$source" "conda "; then
                have_conda || { no "$page/$source" "no Conda on this computer"; continue; }
                own_condarc "$work"
                out=$(cd "$work" && HOME=$work TMPDIR=$work CONDARC=$work/.condarc PATH=$conda_bin:$PATH \
                      CONDA_ENVS_DIRS=$root/.dev/lesson-envs CONDA_PKGS_DIRS=$HOME/miniconda3/pkgs \
                      nice -n 15 bash -e -c ". '$conda_sh'; exec bash -e '$code/$source'" 2>&1); status=$?
            else
                have_nf || { no "$page/$source" "no patoq-nextflow room"; continue; }
                out=$(cd "$work" && HOME=$work PATH=$nf_path:$PATH \
                      nice -n 15 bash -e "$code/$source" 2>&1); status=$?
            fi
            [ $status -eq 0 ] && ok "$page/$source" || bad "$page/$source" "$out" ;;
        test)
            have_nf || { no "$page/$source" "no patoq-nextflow room"; continue; }
            out=$(cd "$work" && HOME=$work PATH=$nf_path:$PATH \
                  nice -n 15 nf-test test "$source" 2>&1); status=$?
            [ $status -eq 0 ] && ok "$page/$source" || bad "$page/$source" "$out" ;;
        esac
    done < "$code/order.txt"
    [ -n "${KEEP:-}" ] || rm -rf "$work"
}

for dir in book/[0-9]*/[0-9]*-${only:-*}/code/; do
    [ -d "$dir" ] || continue
    page=$(basename "$(dirname "$dir")"); page=${page#*-}
    printf '\n%s\n' "$page"
    inside=''
    if [ -f "$dir/order.txt" ]; then
        inside=$(awk '$1 == "run" || $1 == "dock" || $1 == "test" { print $2 }' "$dir/order.txt")
        page_order "$page" "$dir"
    fi
    for file in "$dir"*.*; do
        base=$(basename "$file")
        [ "$base" = order.txt ] && continue
        grep -qx -- "$base" <<< "$(basename -a $inside 2> /dev/null)" && continue
        single "$file" "$page/$base"
    done
done

printf '\n%d ran, %d failed, %d skipped\n' "$pass" "$fail" "$skip"
[ ${#failed[@]} -eq 0 ] || printf 'failed: %s\n' "${failed[*]}"
[ "$fail" -eq 0 ]
