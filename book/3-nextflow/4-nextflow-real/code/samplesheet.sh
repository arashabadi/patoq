# Write the table from the files in a folder, and check it before you run anything
reads=${1:-fastq}                   # a folder with NAME_R1.fastq.gz and NAME_R2.fastq.gz

# No such folder yet? Then make a small example, to see what the table looks like
if [ ! -d "$reads" ]; then
    mkdir -p "$reads"
    touch "$reads"/mouse_1_R1.fastq.gz "$reads"/mouse_1_R2.fastq.gz "$reads"/mouse_2_R1.fastq.gz
fi

echo "sample,fastq_1,fastq_2" > samplesheet.csv
for one in "$reads"/*_R1.fastq.gz; do
    [ -f "$one" ] || { echo "no *_R1.fastq.gz in $reads"; break; }
    two=${one%_R1.fastq.gz}_R2.fastq.gz
    [ -f "$two" ] || { echo "no partner for $one"; two=""; }
    name=$(basename "$one" _R1.fastq.gz)
    echo "$name,$(realpath "$one"),${two:+$(realpath "$two")}" >> samplesheet.csv
done
cat samplesheet.csv

echo "names that come twice (their reads would be joined):"
cut -d, -f1 samplesheet.csv | sort | uniq -d
