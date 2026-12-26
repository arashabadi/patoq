# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git switch -qc try-filter
echo "Leave out mouse 2." >> notes.txt
git commit -qam "Leave out mouse 2"

git switch -q main
echo "mouse_4,control,9" >> samples.csv
git commit -qam "Add mouse 4"

git merge --no-edit try-filter      # two files on two roads: Git joins them alone
git branch -d try-filter
git log --oneline --graph
