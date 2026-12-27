# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

grep treated samples.csv > treated.csv      # one arrow: a new file, the old text is lost
echo "checked" >> treated.csv               # two arrows: add at the end
cat treated.csv

# Errors take another road. 2> sends them to their own file
ls no_such_file.txt > list.txt 2> errors.txt || true
cat errors.txt
