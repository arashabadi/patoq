# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

echo "oops" > samples.csv           # I broke it
git restore samples.csv             # back to the last commit. The unsaved text is lost
cat samples.csv

rm notes.txt                        # I deleted it
git restore notes.txt
ls
