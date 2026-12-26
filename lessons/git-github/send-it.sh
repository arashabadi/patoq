# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

# A folder plays the part of GitHub, so you can practise without an account
git init -q --bare -b main ../practice-github.git
git remote add origin ../practice-github.git
# In real life: git remote add origin git@github.com:YOUR-NAME/mice.git

git push -u origin main             # the first time
echo "Checked." >> notes.txt
git commit -qam "Note the check"
git push                            # after that, this is enough
git status -sb
