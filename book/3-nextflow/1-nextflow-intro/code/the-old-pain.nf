// Save as main.nf and run it: step two fails on purpose.
// Then run: nextflow run main.nf --fixed -resume      Step one is not repeated
params {
    fixed: Boolean = false
}

process stepOne {
    output:
    path 'one.txt'

    script:
    """
    sleep 5
    echo 'nine hours of work' > one.txt
    """
}

process stepTwo {
    input:
    path one
    val fixed

    output:
    path 'two.txt'

    script:
    """
    ${fixed ? 'true' : 'exit 1'}
    cat ${one} > two.txt
    echo 'and the rest' >> two.txt
    """
}

workflow {
    stepOne()
    stepTwo(stepOne.out, params.fixed)
    stepTwo.out.view { file -> file.text }
}
