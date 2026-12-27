keep=$(nextflow log -q | tail -1)

du -sh work                         # how much is there now?
nextflow clean -before "$keep" -n   # look first
nextflow clean -before "$keep" -f   # then delete. Those runs cannot be resumed
du -sh work
