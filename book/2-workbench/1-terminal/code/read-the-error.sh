# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# 1. Is it the tool? Ask where it lives
for tool in grep samtools; do
    command -v "$tool" || echo "$tool: not installed here"
done

# 2. Is it the path? Look before you use it
file=data/mouse_9.fastq
[ -f "$file" ] || { echo "no $file. I have:"; ls data; }

# 3. Every command leaves a number. 0 is fine, 127 is "command not found"
set +e
no_such_tool 2> /dev/null
echo "exit code: $?"
