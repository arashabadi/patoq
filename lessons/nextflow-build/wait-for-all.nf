params {
    input: Path = 'data/greetings.csv'
}

process sayHello {
    input:
    val greeting

    output:
    path "${greeting}-output.txt"

    script:
    """
    echo '${greeting}' > '${greeting}-output.txt'
    """
}

process convertToUpper {
    input:
    path input_file

    output:
    path "UPPER-${input_file}"

    script:
    """
    cat '${input_file}' | tr '[a-z]' '[A-Z]' > 'UPPER-${input_file}'
    """
}

process collectGreetings {
    input:
    path input_files

    output:
    path 'COLLECTED-output.txt'

    script:
    """
    cat ${input_files} > COLLECTED-output.txt
    """
}

workflow {
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()
        .map { line -> line[0] }
    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
    collectGreetings(convertToUpper.out.collect())      // wait for everyone, then run once
    collectGreetings.out.view { file -> file.text }
}
