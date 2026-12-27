# Do this once on each computer. The last one added is the first one asked
conda config --add channels bioconda
conda config --add channels conda-forge
conda config --set channel_priority strict
conda config --show channels

conda search fastqc                 # is it on the shelf?
conda create -y -n qc fastqc=0.12.1
conda run -n qc fastqc --version
