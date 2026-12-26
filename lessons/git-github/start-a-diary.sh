# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -b main        # the diary is a hidden folder called .git
git status --short      # ?? means: Git sees it but does not remember it
