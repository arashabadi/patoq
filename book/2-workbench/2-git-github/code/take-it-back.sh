# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

echo "mouse_1,treated,12" > samples.csv
git commit -qam "Tidy table"        # a mistake, and already committed

git revert --no-edit HEAD           # a new commit that undoes the last one
cat samples.csv
git log --oneline                   # nothing was rubbed out
