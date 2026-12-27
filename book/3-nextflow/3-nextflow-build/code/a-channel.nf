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
    greeting_ch = channel.of('Hello', 'Bonjour', 'Hola')
    sayHello(greeting_ch)
    sayHello.out.view { file -> file.name }     // the order can change from run to run
}
