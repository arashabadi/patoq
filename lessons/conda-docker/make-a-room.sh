# Needs Conda with internet. Makes a new environment and changes nothing else
conda create -y -n align -c conda-forge -c bioconda samtools=1.21 bwa=0.7.18
conda env list
