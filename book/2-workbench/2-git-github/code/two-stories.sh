# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git switch -qc lab
echo "Mouse 2 is fine." > notes.txt
git commit -qam "Mouse 2 is fine"

git switch -q main
echo "Mouse 2 is ill." > notes.txt
git commit -qam "Mouse 2 is ill"

git merge lab || true               # the same line, two stories. Git stops
cat notes.txt                       # yours is above =======, theirs is below
# Changed your mind? git merge --abort

echo "Mouse 2 recovered." > notes.txt   # write the true text, without the marks
git add notes.txt
git commit -qm "Settle mouse 2"
git log --oneline --graph
