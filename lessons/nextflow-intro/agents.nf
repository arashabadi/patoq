// Preview since Nextflow 26.10; the words may change. It needs a model and its key:
//   export OPENAI_API_KEY=...        and in nextflow.config:  agent.runner = 'langchain4j'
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
