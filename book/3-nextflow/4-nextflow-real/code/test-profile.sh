# 1. The small dataset that comes with the pipeline. Needs Docker
nextflow run nf-core/demo -r 1.2.0 -profile test,docker --outdir demo-results

# 2. The same with your own table
nextflow run nf-core/demo -r 1.2.0 -profile docker \
    --input samplesheet.csv --outdir my-results -resume
