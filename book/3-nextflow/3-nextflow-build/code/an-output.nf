// nextflow run main.nf   The result is copied to results/hello_world
params {
    input: String = 'Hola mundo!'
}

process sayHello {
    input:
    val greeting

    output:
    path 'output.txt'

    script:
    """
    echo '${greeting}' > output.txt
    """
}

workflow {
    main:
    sayHello(params.input)

    publish:
    first_output = sayHello.out
}

output {
    first_output {
        path 'hello_world'
        mode 'copy'
    }
}
