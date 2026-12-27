nextflow run nextflow-io/hello -r v1.3

# For a paper: write the version of the pipeline and of Nextflow itself
export NXF_VER=26.10.9               # Nextflow fetches and uses exactly this version
nextflow -version
nextflow run nextflow-io/hello -r v1.3
