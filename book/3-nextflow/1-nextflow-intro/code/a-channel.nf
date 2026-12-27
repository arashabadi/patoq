// Look inside the channel at every step: nextflow run main.nf
workflow {
    channel.of(3, 1, 2)
        .view { n -> "enters: ${n}" }
        .map { n -> n * 10 }
        .view { n -> "after map: ${n}" }
}
