cd "$(mktemp -d)"
cat > count.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail                   # stop at an error, at an unknown name, and inside a pipe
file=${1:?give me a FASTQ file}     # the first word after the name of the script
least=${2:-1}                       # the second one, or 1

if [ ! -s "$file" ]; then           # -s: it exists and is not empty
    echo "nothing in $file" >&2     # complaints take the second road
    exit 1
fi
reads=$(( $(wc -l < "$file") / 4 ))
[ "$reads" -ge "$least" ] && echo "$file: $reads reads"
EOF
printf '@r1\nACGT\n+\nIIII\n' > good.fastq
touch empty.fastq

bash count.sh good.fastq
bash count.sh empty.fastq 2>&1 || echo "it stopped with number $?"
bash count.sh 2>&1 || echo "it stopped with number $?"

echo "--- the same mistake with and without care"
bash -c 'cat no_such_file 2>/dev/null | wc -l; echo "goes on, number $?"'
bash -c 'set -euo pipefail; cat no_such_file 2>/dev/null | wc -l; echo "goes on"' || echo "stopped, number $?"
