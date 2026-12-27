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
