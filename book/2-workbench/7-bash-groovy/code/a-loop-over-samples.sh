cd "$(mktemp -d)"
touch mouse_1_R1.fastq.gz mouse_1_R2.fastq.gz mouse_2_R1.fastq.gz

for r1 in *_R1.fastq.gz; do
    sample=${r1%_R1.fastq.gz}
    r2=${sample}_R2.fastq.gz
    if [ ! -f "$r2" ]; then
        echo "$sample: no partner, left out" >&2
        continue                                    # go on with the next one
    fi
    # echo first: it shows the command and does not run it
    echo bwa mem -t 4 genome.fa "$r1" "$r2" "|" samtools sort -o "$sample.bam" -
done
