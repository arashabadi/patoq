# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

head -4 data/mouse_1.fastq        # the first read
tail -4 data/mouse_1.fastq        # the last one

# Four lines are one read
lines=$(wc -l < data/mouse_1.fastq)
echo "$((lines / 4)) reads"

# What does the quality sign I mean? Its place in the ASCII table minus 33
echo "I is Q$(( $(printf '%d' "'I") - 33 ))"
