# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

cat > count.sh <<'EOF'
#!/usr/bin/env bash
# Counts the reads that hold a word.  Usage: ./count.sh file.fastq WORD
set -euo pipefail
file=$1
word=${2:-TATAAA}
found=$(awk -v word="$word" 'NR % 4 == 2 && index($0, word) { n++ } END { print n + 0 }' "$file")
echo "$file,$word,$found"
EOF

chmod +x count.sh                   # now it may run
for f in data/*.fastq; do ./count.sh "$f" TATAAA; done
