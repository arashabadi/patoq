# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

grep treated samples.csv            # every line with this word
grep -c treated samples.csv         # how many
grep -v treated samples.csv         # all the others
grep -n late notes.txt              # with the line number

printf '>gene_1\nATGGCC\n>gene_2\nATGTTT\n' > genes.fasta
grep -c '^>' genes.fasta            # sequences in a FASTA file. Keep the quotes!
