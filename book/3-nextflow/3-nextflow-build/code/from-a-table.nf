// Make the table first:  mkdir -p data
//   printf 'Hello,English,123\nBonjour,French,456\nHola,Spanish,789\n' > data/greetings.csv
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

workflow {
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()                     // cut the file into rows
        .map { line -> line[0] }        // keep the first column
    sayHello(greeting_ch)
    sayHello.out.view { file -> file.name }
}
