# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -q -b main
git config user.name "Mirza"                # only for this folder
git config user.email "mirza@example.com"

git add samples.csv notes.txt
git commit -m "Add sample table"
git log --oneline
