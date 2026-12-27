# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

cat > count.py <<'EOF'
import sys

import pandas as pd

table = pd.read_csv(sys.argv[1])
print(table.groupby("group")["count"].agg(["size", "mean"]))
EOF

cat > Dockerfile <<'EOF'
FROM python:3.12-slim
RUN pip install --no-cache-dir pandas==2.2.3
COPY count.py /app/count.py
ENTRYPOINT ["python", "/app/count.py"]
EOF
printf 'data/\n.git/\n' > .dockerignore      # keep big folders out of the build

docker build -t mice:1.0 .
docker run --rm -v "$PWD":/work -w /work mice:1.0 samples.csv
