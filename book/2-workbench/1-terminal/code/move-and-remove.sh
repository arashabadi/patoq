# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

mkdir -p results
cp samples.csv results/             # a copy, the old one stays
mv notes.txt results/notes_2026.txt # move and rename
ls results

rm -i results/samples.csv < <(echo y)   # -i asks first. There is no bin
rmdir results 2> /dev/null || echo "the folder is not empty, so it stays"
