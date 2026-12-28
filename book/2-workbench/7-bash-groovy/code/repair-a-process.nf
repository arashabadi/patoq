// An agent wrote countGenes. The first version called every output "counts.txt"
process countGenes {
    tag "${meta.id}"                                  // the name you see on the screen

    input:
    tuple val(meta), val(genes)

    output:
    tuple val(meta), path("${meta.id}.counts.txt")    // now each file carries the name of its sample

    script:
    """
    echo "${genes.size()}" > ${meta.id}.counts.txt
    """
}

process oneTable {
    input:
    path files

    output:
    stdout

    script:
    """
    for f in *.counts.txt; do echo "\$f \$(cat \$f)"; done
    """
}

workflow {
    samples = channel.of(
        [[id: 'mouse_1'], ['CD3E', 'LYZ']],
        [[id: 'mouse_2'], ['CD3E', 'LYZ', 'NKG7']]
    )
    countGenes(samples)
    oneTable(countGenes.out.map { meta, file -> file }.collect())
    oneTable.out.view { text -> text.trim() }
}
