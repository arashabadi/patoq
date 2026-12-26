nextflow run main.nf -with-timeline timeline.html -with-report report.html -with-trace trace.txt

# The slowest tasks, without opening a browser
column -t -s "$(printf '\t')" trace.txt | head
