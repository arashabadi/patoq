# A safe place: a new, empty folder
cd "$(mktemp -d)"
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"

echo "threshold = 10" > settings.txt
git add settings.txt
git commit -qm "Start with threshold 10"

# Try an idea on its own road
git switch -qc stricter
echo "threshold = 20" > settings.txt
git commit -qam "Use 20, because 10 keeps empty drops"

# Back to the main road: the file is the old one again
git switch -q main
cat settings.txt

# The idea worked, so join the roads
git merge -q stricter
cat settings.txt

# See every step, and read an old version without changing anything
git log --oneline --graph
git show HEAD~1:settings.txt
