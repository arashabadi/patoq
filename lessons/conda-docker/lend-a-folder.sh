# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# The box cannot see your folder
docker run --rm ubuntu:24.04 ls data || true

# -v lends it: here on the left, inside on the right. -w: start there
docker run --rm -v "$PWD":/work -w /work ubuntu:24.04 ls data

# -u makes the results yours and not root's
docker run --rm -u "$(id -u):$(id -g)" -v "$PWD":/work -w /work \
    quay.io/biocontainers/fastqc:0.12.1--hdfd78af_0 fastqc data/mouse_1.fastq
ls data
