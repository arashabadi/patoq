# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -q -b main
git config user.name "Mirza"                # only for this folder
git config user.email "mirza@example.com"
mkdir data && echo "raw reads" > data/mouse_1.fastq
echo "secret=123" > .env

cat > .gitignore <<'EOF'
# Big or private files stay out of Git
data/
*.bam
*.fastq.gz
.env
work/
.nextflow*
EOF

git add .
git status --short                  # no data, no .env
git commit -qm "Add table and the list of files to leave out"
git check-ignore -v data/mouse_1.fastq .env     # which rule keeps each one out?
