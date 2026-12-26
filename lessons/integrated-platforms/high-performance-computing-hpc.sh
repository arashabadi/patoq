#!/usr/bin/env bash
# Save as count.sbatch and send it with: sbatch count.sbatch
# This one only runs on a cluster, so our own check skips it
# It needs a cluster with Slurm. Ask yours for the names of its queues
#SBATCH --job-name=count
#SBATCH --array=1-24
#SBATCH --cpus-per-task=1
#SBATCH --mem=2G
#SBATCH --time=01:15:00
#SBATCH --output=logs/%x-%A-%a.out
set -euo pipefail

# samples.txt has one FASTQ file on each line, 24 lines. Make the folder logs first
file=$(sed -n "${SLURM_ARRAY_TASK_ID}p" samples.txt)
mkdir -p counts
echo "$file,$(( $(gzip -dc "$file" | wc -l) / 4 ))" > "counts/${SLURM_ARRAY_TASK_ID}.csv"
