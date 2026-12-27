// Preview since Nextflow 26.10, so the words may change. It needs a model and the key
// for it. The Agents page of the Nextflow documentation says how to set those up.
// The model name below is the one the official syntax reference uses in its example.
nextflow.enable.types = true

record Verdict {
    keep: Boolean
    reason: String
}

process qualityReport {
    input:
    sample: String

    output:
    stdout()

    script:
    """
    echo "${sample}: 2 million reads, 91% of the letters above Q30"
    """
}

agent reviewSample {
    model 'openai/gpt-6-luna'
    instruction 'Read the report. If you are not sure, say so.'

    input:
    report: String

    output:
    verdict: Verdict

    prompt:
    "Is this sample good enough to keep? ${report}"
}

workflow {
    reports = qualityReport(channel.of('mouse_1', 'mouse_2', 'mouse_3'))
    reviewSample(reports).view()
}
