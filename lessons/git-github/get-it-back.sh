# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git init -q --bare -b main ../practice-github.git
git remote add origin ../practice-github.git
git push -qu origin main

cd ..                               # a new laptop
git clone -q practice-github.git mice-again
cd mice-again
# In real life: git clone git@github.com:YOUR-NAME/mice.git
git log --oneline                   # the whole diary came back
git pull                            # ask for news before you start work
