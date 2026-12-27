// nextflow run main.nf --input 'Salam!'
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
    echo "written in \${PWD}"       # the backslash leaves this one for Bash
    """
}

workflow {
    sayHello(params.input)
    sayHello.out.view { file -> file.text }
}
