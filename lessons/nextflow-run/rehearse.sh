nextflow log                        # choose a run name from this list
keep=$(nextflow log -q | tail -1)   # here: the newest run

nextflow clean -before "$keep" -n   # -n only shows what would go
