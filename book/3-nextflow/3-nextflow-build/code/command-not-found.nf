// Save as main.nf. Start Docker, then: nextflow run main.nf -with-docker
process cowpy {
    container 'community.wave.seqera.io/library/cowpy:1.1.5--3db457ae1977a273'

    input:
    path input_file
    val character

    output:
    path "cowpy-${input_file}"

    script:
    """
    cat ${input_file} | cowpy -c "${character}" > cowpy-${input_file}
    """
}

workflow {
    words = channel.of('Hello from a box!').collectFile(name: 'words.txt', newLine: true)
    cowpy(words, 'turkey')
    cowpy.out.view { file -> file.text }
}
