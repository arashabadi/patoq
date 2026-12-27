# The whole project: your script in bin, one module-like step, three small tables
mkdir -p count-cells/bin count-cells/data && cd count-cells
for i in 1 2 3; do
    printf 'cell,cell_type\nc1,T\nc2,B\nc3,T\n' > "data/mouse_$i.csv"
done

cat > bin/count_cells.py <<'EOF'
#!/usr/bin/env python3
import sys

import pandas as pd

table = pd.read_csv(sys.argv[1])
print(table.groupby("cell_type").size().rename("cells").to_csv(), end="")
EOF
chmod +x bin/count_cells.py

cat > main.nf <<'EOF'
params {
    input: String = 'data/*.csv'
}

process countCells {
    conda 'conda-forge::python=3.12 conda-forge::pandas=2.2.3'

    input:
    path table

    output:
    path "${table.baseName}-counts.csv"

    script:
    """
    count_cells.py ${table} > ${table.baseName}-counts.csv
    """
}

workflow {
    main:
    countCells(channel.fromPath(params.input))

    publish:
    counts = countCells.out
}

output {
    counts {
        path 'counts'
        mode 'copy'
    }
}
EOF

nextflow run main.nf -with-conda   # Nextflow builds the room from the conda line
head results/counts/*
