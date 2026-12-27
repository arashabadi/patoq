# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# First a rehearsal: echo prints the command and does nothing
for f in data/*.fastq; do
    echo gzip "$f"
done

# Then for real: one line for each file
for f in data/*.fastq; do
    name=$(basename "$f" .fastq)
    reads=$(( $(wc -l < "$f") / 4 ))
    echo "$name,$reads"
done > reads.csv
cat reads.csv
