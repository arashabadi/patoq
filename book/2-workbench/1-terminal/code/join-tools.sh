# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# How many mice are in each group? Leave out the header, take column 2, sort, count
tail -n +2 samples.csv | cut -d, -f2 | sort | uniq -c

# Without sort, uniq only sees neighbours
tail -n +2 samples.csv | cut -d, -f2 | uniq -c
