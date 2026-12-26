# The table that the pipeline reads
mkdir -p data
printf 'Hello,English,123\nBonjour,French,456\nHola,Spanish,789\n' > data/greetings.csv

nextflow run 2-inputs.nf --input data/greetings.csv
ls results/2-inputs
