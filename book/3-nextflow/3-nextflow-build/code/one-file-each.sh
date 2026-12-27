# This writes the whole project: three modules, main.nf and the table
mkdir -p hello-modules/modules hello-modules/data && cd hello-modules
printf 'Hello,English,123\nBonjour,French,456\nHola,Spanish,789\n' > data/greetings.csv

cat > modules/sayHello.nf <<'EOF'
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
EOF

cat > modules/convertToUpper.nf <<'EOF'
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
EOF

cat > modules/collectGreetings.nf <<'EOF'
process collectGreetings {
    input:
    path input_files
    val batch_name

    output:
    path "COLLECTED-${batch_name}-output.txt", emit: outfile
    path "${batch_name}-report.txt", emit: report

    script:
    """
    cat ${input_files} > 'COLLECTED-${batch_name}-output.txt'
    echo "\$(cat ${input_files} | wc -l) greetings in this batch" > '${batch_name}-report.txt'
    """
}
EOF

cat > main.nf <<'EOF'
include { sayHello } from './modules/sayHello.nf'
include { convertToUpper } from './modules/convertToUpper.nf'
include { collectGreetings } from './modules/collectGreetings.nf'

params {
    input: Path = 'data/greetings.csv'
    batch: String = 'monday'
}

workflow {
    main:
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()
        .map { line -> line[0] }
    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
    collectGreetings(convertToUpper.out.collect(), params.batch)

    publish:
    collected = collectGreetings.out.outfile
}

output {
    collected {
        path 'hello'
        mode 'copy'
    }
}
EOF

nextflow run main.nf
