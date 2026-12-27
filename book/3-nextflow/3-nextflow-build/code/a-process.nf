// Save as main.nf, then: nextflow run main.nf
process sayHello {
    output:
    path 'output.txt'

    script:
    """
    echo 'Hello World!' > output.txt
    """
}

workflow {
    sayHello()
    sayHello.out.view { file -> "written: ${file}" }
}
