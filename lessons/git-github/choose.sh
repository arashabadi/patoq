# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -q -b main

git add samples.csv notes.txt
git status --short                  # A: ready for the next picture

git rm -q --cached notes.txt        # before the first commit, this takes it out again
git status --short                  # later you can use: git restore --staged notes.txt
