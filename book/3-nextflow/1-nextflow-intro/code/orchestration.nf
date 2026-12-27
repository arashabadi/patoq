// Ten samples, each waits one second. How long does the whole thing take?
process work {
    input:
    val sample

    output:
    stdout

    script:
    """
    sleep 1
    echo "sample ${sample} is done"
    """
}

workflow {
    work(channel.of(1..10))
    work.out.view { line -> line.trim() }     // not in order: they run side by side
}
