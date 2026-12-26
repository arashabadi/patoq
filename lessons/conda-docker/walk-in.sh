# In a script, conda activate needs this line first. In your terminal, conda init did it
eval "$(conda shell.bash hook)"

conda activate align
which samtools
samtools --version | head -1
conda deactivate

# Or run one command in the room without walking in
conda run -n align samtools --version | head -1
