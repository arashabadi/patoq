# Two more greetings. The first three lines are the same
cp data/greetings.csv data/greetings-extended.csv
printf 'Ciao,Italian,234\nOla,Portuguese,567\n' >> data/greetings-extended.csv

nextflow run 2-inputs.nf --input data/greetings.csv
nextflow run 2-inputs.nf --input data/greetings-extended.csv -resume    # cached: 3

# Something ran again and you do not know why? Compare the fingerprints of two runs
nextflow -log one.log run 2-inputs.nf -resume -dump-hashes
nextflow -log two.log run 2-inputs.nf -resume -dump-hashes
hashes() { grep -o 'cache hash: [0-9a-f]*' "$1" | sort; }
diff <(hashes one.log) <(hashes two.log) && echo "the same fingerprints, so nothing runs again"
