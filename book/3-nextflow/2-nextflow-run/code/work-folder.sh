nextflow run 1-hello.nf --input 'Hello World!'

# Go to the folder of the newest task and look at everything in it
task=$(ls -td work/*/*/ | head -1)
ls -a "$task"
cat "$task/.command.sh"             # the exact command
cat "$task/.command.err"            # its complaints
cat "$task/.exitcode"               # 0 is fine

# Ask Nextflow for the folder of every task in the last run
nextflow log last -f name,status,exit,workdir
