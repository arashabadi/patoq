cd "$(mktemp -d)"
sample="mouse 1"                    # no space around the = sign
touch "$sample.txt"                 # one file, with a space in its name

echo "with quotes:    $(ls "$sample.txt" | wc -l | tr -d ' ') file"
echo "without quotes: $(ls $sample.txt 2>&1 | grep -c 'No such file') files that nobody made"

echo '$sample' "$sample"            # single quotes: letter by letter. Double quotes: the value
name=mouse_1_R1.fastq.gz
echo "${name%_R1.fastq.gz}"         # cut this ending off
echo "${name/_R1/_R2}"              # change one part for another
echo "$(date +%Y | wc -c | tr -d ' ') signs"     # $( ) runs a command and takes its answer
