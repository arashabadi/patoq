// Save as main.nf, then: nextflow run main.nf
// The big sample "is killed" on the first try, to show what a second try does
process sortReads {
    tag "${name}"
    memory { 1.GB * task.attempt }
    errorStrategy { task.exitStatus in 137..140 ? 'retry' : 'finish' }
    maxRetries 2

    input:
    val name

    output:
    path "sorted_${name}.txt"

    script:
    """
    if [ "${name}" = "HUGE" ] && [ ${task.attempt} -lt 2 ]; then
        exit 137
    fi
    echo "${name} was sorted with ${task.memory}, try ${task.attempt}" > sorted_${name}.txt
    """
}

workflow {
    sortReads(channel.of('small', 'medium', 'HUGE'))
    sortReads.out.view { file -> file.text.trim() }
}
