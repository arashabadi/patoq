// One file, two languages. Who fills the gap, and when?
process countReads {
    input:
    val sample

    output:
    stdout

    script:
    """
    for part in 1 2; do
        echo "${sample} part \${part}"
    done
    """
}

workflow {
    countReads(channel.of('mouse_1'))
    countReads.out.view { text -> text.trim() }
}
