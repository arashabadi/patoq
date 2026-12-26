# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

echo "mouse_4,control,9" >> samples.csv
git diff                            # changed, not yet chosen

git add samples.csv
git diff --staged                   # what the next commit will hold
git commit -qm "Add mouse 4"
git show --stat
