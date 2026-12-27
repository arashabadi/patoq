// The exercises of the Nextflow workbench. cmd: a command typed for the reader. code: a listing with words to tap («name:one|two»); sim: what happens then.
// Example pipeline and lesson order: "Nextflow Run" and "Hello Nextflow" 3.8.2, training.nextflow.io, CC BY-NC-SA 4.0. Shortened, reworded and made interactive for PATOQ, same licence.
(() => {
  const THREE = ['Hello', 'Bonjour', 'Hola'], FIVE = [...THREE, 'Ciao', 'Ola'], ALL = ['sayHello', 'convertToUpper', 'collectGreetings', 'cowpy'];
  const RUNS = ['nextflow run main.nf --input data/greetings.csv --character turkey', 'nextflow run main.nf --input data/greetings.csv --character tux', 'nextflow run main.nf --input data/greetings.csv --character stegosaurus', 'nextflow run main.nf --input data/greetings.csv --character stegosaurus -resume'];
  const CONFIG = (hot) => `
${hot === 1 ? '>' : ' '}docker.enabled = «docker:true|false»
 
${hot === 1 ? '>' : ' '}process {
${hot === 1 ? '>' : ' '}    cpus = «cpus:1|2»
${hot === 1 ? '>' : ' '}    memory = 1.GB
${hot === 1 ? '>' : ' '}}
 
${hot === 2 ? '>' : ' '}params {
${hot === 2 ? '>' : ' '}    input = 'data/greetings.csv'
${hot === 2 ? '>' : ' '}    batch = 'batch'
${hot === 2 ? '>' : ' '}    character = '«who:turkey|tux|stegosaurus|cow»'
${hot === 2 ? '>' : ' '}}`;
  const config = (q) => ({ procs: ALL, items: THREE, who: ['turkey', 'tux', 'stegosaurus', 'cow'][q.who], slots: q.cpus ? 1 : 2, box: 'docker', noTool: q.docker === 1, say: q.docker === 1 ? ['No box, no cowpy. The last step cannot find its tool.', 'جعبه نیست، پس cowpy هم نیست. قدم آخر ابزارش رو پیدا نمی‌کنه.'] : q.cpus ? ['Two processors for each task, so fewer tasks fit side by side.', 'هر کار دو پردازنده می‌گیره، پس کارهای کمتری کنار هم جا می‌شن.'] : ['Tap the last box in the picture to see who is talking.', 'روی آخرین جعبه تصویر بزن تا ببینی کی حرف می‌زنه.'] });
  // nf-core/demo 1.2.0: check the reads, trim them, one report for everything
  const MICE = ['mouse_1', 'mouse_2', 'mouse_3'], DEMO = { procs: ['FASTQC', 'SEQTK_TRIM', 'MULTIQC'], join: 'MULTIQC', scripts: { FASTQC: 'fastqc NAME_R1.fastq.gz NAME_R2.fastq.gz', SEQTK_TRIM: 'seqtk trimfq NAME_R1.fastq.gz | gzip > NAME_R1.trim.fastq.gz', MULTIQC: 'multiqc .' } };
  window.NF_LABS = {
    /* Run, part 1 */
    hello: { cmd: "nextflow run 1-hello.nf --input 'Hello World!'" },
    workdir: { seed: ["nextflow run 1-hello.nf --input 'Hello World!'"], cmd: 'ls -a work' },
    inputs: { cmd: 'nextflow run 2-inputs.nf --input data/greetings.csv' },
    resume: { seed: ['nextflow run 2-inputs.nf --input data/greetings.csv'], cmd: 'nextflow run 2-inputs.nf --input data/greetings-extended.csv -resume' },
    main: { cmd: 'nextflow run main.nf --input data/greetings.csv' },
    /* Run, part 2 */
    config: { code: CONFIG(1), sim: config }, params: { code: CONFIG(2), sim: config },
    profile: { cmd: 'nextflow run main.nf -profile test' }, custom: { cmd: 'nextflow run main.nf -c custom.config' }, yaml: { cmd: 'nextflow run main.nf -params-file test-params.yaml' },
    publish: { code: `
 params {
     input = 'data/greetings.csv'
 }
 
>workflow.output.mode = '«mode:symlink|copy»'`, sim: (q) => ({ links: q.mode ? 'copy' : 'symlink', say: q.mode ? ['A real copy. Clean up as much as you like.', 'یه نسخه واقعی. هرچقدر خواستی پاک‌سازی کن.'] : ['Only a pointer. Clean the work folder and the file is gone.', 'فقط یه آدرس. پوشه کار (`work`) رو که پاک کنی، فایل هم رفته.'] }) },
    /* Run, part 3 */
    timeline: { cmd: 'nextflow run main.nf --input data/greetings.csv -with-timeline' },
    log: { seed: RUNS, view: 'work', cmd: 'nextflow log' }, dry: { seed: RUNS, view: 'work', cmd: 'nextflow clean -before elegant_panini -n' }, clean: { seed: [...RUNS, 'nextflow clean -before elegant_panini -n'], view: 'work', cmd: 'nextflow clean -before elegant_panini -f' },
    /* Run, part 4 */
    remote: { view: 'remote', cmd: 'nextflow run nextflow-io/hello' }, pin: { seed: ['nextflow run nextflow-io/hello'], view: 'remote', cmd: 'nextflow run nextflow-io/hello -r v1.3' },

    /* Build, part 1 */
    process: { code: `
>process sayHello {
 
     output:
>    path 'output.txt'
 
     script:
     """
>    echo '«say:Hello World!|Salam!|Hola!»' > output.txt
     """
 }
 
 workflow {
>    sayHello()
 }`, sim: (q) => ({ procs: ['sayHello'], items: [['Hello World!', 'Salam!', 'Hola!'][q.say]], sameName: true, say: ['You changed the script, and the result changed with it.', 'متن رو عوض کردی، نتیجه هم عوض شد.'] }) },
    input: { code: `
 params {
>    input: String = '«say:Hola mundo!|Salam!|Hello!»'
 }
 
 process sayHello {
     input:
>    val greeting
 
     output:
     path 'output.txt'
 
     script:
     """
>    echo '\${greeting}' > output.txt
     """
 }
 
 workflow {
>    sayHello(params.input)
 }`, sim: (q) => ({ procs: ['sayHello'], items: [['Hola mundo!', 'Salam!', 'Hello!'][q.say]], sameName: true, say: ['The process did not change. Only its input did.', 'خود پردازه عوض نشد. فقط ورودی‌اش عوض شد.'] }) },
    output: { code: `
 workflow {
     main:
     sayHello(params.input)
 
     publish:
>    first_output = sayHello.out
 }
 
 output {
     first_output {
>        path 'hello_world'
>        mode '«mode:copy|symlink»'
     }
 }`, sim: (q) => ({ links: q.mode ? 'symlink' : 'copy', say: q.mode ? ['A pointer saves space, until the work folder is cleaned.', 'آدرس جای کمتری می‌گیره، تا وقتی پوشه کار (`work`) پاک بشه.'] : ['Copy the results you want to keep.', 'نتیجه‌هایی رو که می‌خوای نگه داری، کپی کن.'] }) },
    /* Build, part 2 */
    channel: { code: `
 process sayHello {
     input:
     val greeting
 
     output:
>    path «name:'output.txt'|"\${greeting}-output.txt"»
     // ...
 }
 
 workflow {
>    greeting_ch = channel.of(«items:'Hello', 'Bonjour', 'Hola'|'Hello'»)
>    sayHello(greeting_ch)
 }`, sim: (q) => ({ procs: ['sayHello'], items: q.items ? ['Hello'] : THREE, sameName: !q.name, say: q.items ? ['One thing in the channel, one task.', 'یه چیز توی کانال، یه کار.'] : q.name ? ['Three tasks, three files. Nobody writes over anybody.', 'سه کار، سه فایل. هیچ‌کس روی اون یکی نمی‌نویسه.'] : ['Three results with one name. In the results folder, only one survives. Tap the file name.', 'سه نتیجه با یه اسم. توی پوشه نتیجه‌ها فقط یکی می‌مونه. روی اسم فایل بزن.'] }) },
    flatten: { code: `
 workflow {
     greetings_array = ['Hello', 'Bonjour', 'Hola']
 
>    greeting_ch = channel.of(greetings_array)
>                         «flat:|.flatten()»
     sayHello(greeting_ch)
 }`, sim: (q) => q.flat ? { procs: ['sayHello'], items: THREE, say: ['The packet is open. Three things, three tasks.', 'بسته باز شد. سه چیز، سه کار.'] } : { procs: ['sayHello'], items: [THREE], packet: THREE, say: ['The whole list went in as one packet. Tap the plus to open it.', 'کل فهرست مثل یه بسته وارد شد. روی + بزن تا باز بشه.'] } },
    csv: { code: `
 workflow {
     greeting_ch = channel.fromPath('data/greetings.csv')
>                         «cut:.splitCsv()|// .splitCsv()»
>                         «map:.map { line -> line[0] }|// .map { line -> line[0] }»
     sayHello(greeting_ch)
 }
 
 // data/greetings.csv
 // Hello,English,123
 // Bonjour,French,456
 // Hola,Spanish,789`, sim: (q) => q.cut ? { procs: ['sayHello'], items: ['greetings.csv'], packet: ['greetings.csv'], errText: 'File `data/greetings.csv-output.txt` is outside the scope\nof the process work directory', say: ['Only the name of the file went in. Nobody opened it.', 'فقط اسم فایل وارد شد. کسی بازش نکرد.'] } : q.map ? { procs: ['sayHello'], items: THREE.map((w, i) => [w, ['English', 'French', 'Spanish'][i], String(123 + i * 333)]), packet: ['Bonjour', 'French', '456'], say: ['Each row is still a packet of three. Take the first column.', 'هر سطر هنوز یه بسته سه‌تاییه. ستون اول رو بردار.'] } : { procs: ['sayHello'], items: THREE, say: ['Open the file, cut it into rows, take the first word.', 'فایل رو باز کن، سطرسطرش کن، کلمه اول رو بردار.'] } },
    /* Build, part 3 */
    chain: { code: `
 workflow {
     greeting_ch = channel.fromPath('data/«file:greetings.csv|greetings-extended.csv»')
                          .splitCsv()
                          .map { line -> line[0] }
 
     sayHello(greeting_ch)
>    convertToUpper(sayHello.out)
 }`, sim: (q) => ({ procs: ['sayHello', 'convertToUpper'], items: q.file ? FIVE : THREE, slots: 2, say: ['Look: the second step starts before the first one has finished everything.', 'ببین: قدم دوم شروع می‌کنه، قبل از اینکه قدم اول همه رو تموم کرده باشه.'] }) },
    collect: { code: `
 workflow {
     sayHello(greeting_ch)
     convertToUpper(sayHello.out)
>    collectGreetings(convertToUpper.out«col:|.collect()»)
 }`, sim: (q) => ({ procs: ALL.slice(0, 3), items: THREE, splitCollect: !q.col, say: q.col ? ['Now it waits for everyone, then works once.', 'حالا صبر می‌کنه تا همه برسن و بعد یه بار کار می‌کنه.'] : ['It ran three times, one for each file. We wanted one. Tap the plus.', 'سه بار اجرا شد، برای هر فایل یه بار. ما یکی می‌خواستیم. روی + بزن.'] }) },
    emit: { code: `
 process collectGreetings {
     input:
     path input_files
>    val batch_name
 
     output:
>    path "COLLECTED-\${batch_name}-output.txt", emit: outfile
>    path "\${batch_name}-report.txt", emit: report
     // ...
 }
 
 workflow {
     // ...
>    collectGreetings(convertToUpper.out.collect(), '«batch:monday|tuesday»')
 }`, sim: (q) => ({ procs: ALL.slice(0, 3), items: THREE, batch: q.batch ? 'tuesday' : 'monday', say: ['Two inputs in, two named outputs out. Tap the last box.', 'دو ورودی، دو خروجی با اسم. روی آخرین جعبه بزن.'] }) },
    /* Build, part 4 */
    module: { code: `
 // main.nf
>include { sayHello } from './modules/sayHello.nf'
>include { convertToUpper } from './modules/convertToUpper.nf'
>include { collectGreetings } from './modules/collectGreetings.nf'
 
 workflow {
     // the same as before
 }
 
 // modules/sayHello.nf
>process sayHello {
     input:
     val greeting
     // ...
 }`, sim: () => ({ procs: ALL.slice(0, 3), items: THREE, again: true, say: ['Moved, not changed. With -resume, nothing has to run again.', 'فقط جابه‌جا شد. با -resume لازم نیست چیزی دوباره اجرا بشه.'] }) },
    /* Build, part 5 */
    container: { code: `
 // modules/cowpy.nf
 process cowpy {
>    container 'community.wave.seqera.io/library/cowpy:1.1.5--3db457ae1977a273'
 
     input:
     path input_file
     val character
 
     output:
     path "cowpy-\${input_file}"
 
     script:
     """
     cat \${input_file} | cowpy -c "\${character}" > cowpy-\${input_file}
     """
 }
 
 // nextflow.config
>docker.enabled = «docker:false|true»`, sim: (q) => ({ procs: ALL, items: THREE, box: 'docker', who: 'turkey', noTool: !q.docker, say: q.docker ? ['The tool came with its box. Tap the last task.', 'ابزار همراه جعبه‌اش اومد. روی آخرین کار بزن.'] : ['127 means: I cannot find this program. Scroll down in the code and turn Docker on.', '۱۲۷ یعنی: این برنامه رو پیدا نمی‌کنم. توی کد پایین برو و Docker رو روشن کن.'] }) },
    /* Build, part 6 */
    executor: { code: `
 process {
>    executor = '«ex:local|slurm»'
     cpus = 1
     memory = 1.GB
 
     withName: 'cowpy' {
         memory = 2.GB
     }
 }`, sim: (q) => ({ procs: ALL, items: FIVE, box: 'docker', who: 'turkey', slots: q.ex ? 99 : 2, cloud: !!q.ex, say: q.ex ? ['A short wait in the queue, then all five run together.', 'یه‌کم توی صف موند، بعد هر پنج‌تا با هم اجرا شد.'] : ['Your laptop takes two at a time here. Tap local.', 'لپ‌تاپت اینجا دوتا دوتا جلو می‌بره. روی local بزن.'] }) },
    profiles: { code: `
 profiles {
     my_laptop {
         process.executor = 'local'
         docker.enabled = true
     }
     univ_hpc {
         process.executor = 'slurm'
         conda.enabled = true
         process.resourceLimits = [ memory: 750.GB, cpus: 200, time: 30.d ]
     }
     test {
         params.batch = 'test'
         params.character = 'tux'
     }
 }
 
>// nextflow run main.nf -profile «p:my_laptop|univ_hpc|test»`, sim: (q) => ({ procs: ALL, items: q.p === 2 ? THREE : FIVE, batch: q.p === 2 ? 'test' : 'batch', who: q.p === 2 ? 'tux' : 'turkey', box: q.p === 1 ? 'conda' : 'docker', build: q.p === 1, slots: q.p === 1 ? 99 : 2, cloud: q.p === 1, say: [['On your own machine, with Docker.', 'روی کامپیوتر خودت، با Docker.'], ['On the cluster, with Conda. The pipeline is the same.', 'روی کلاستر، با Conda. گردش کار همونه.'], ['A small, quick check before the real run.', 'یه امتحان کوچیک و سریع، قبل از اجرای اصلی.']][q.p] }) },
    own: { code: `
 // modules/countCells.nf
 process countCells {
>    conda 'conda-forge::pandas=2.2'
 
     input:
     path table
 
     output:
     path "\${table.baseName}-counts.csv"
 
     script:
     """
>    count_cells.py \${table} > \${table.baseName}-counts.csv
     """
 }
 
 // bin/count_cells.py  (your own script)
 #!/usr/bin/env python3
 import sys, pandas as pd
>print(pd.read_csv(sys.argv[1]).groupby('«by:cell_type|sample»').size().to_csv())`, sim: (q) => ({ procs: ['countCells'], items: ['mouse_1', 'mouse_2', 'mouse_3'], salt: 'own' + q.by, say: ['The same script, once for every mouse.', 'همون اسکریپت، یه بار برای هر موش.'] }) },
    /* Real data, part 1 */
    sheet: { code: `
 // samplesheet.csv
 sample,fastq_1,fastq_2
 mouse_1,m1_R1.fastq.gz,m1_R2.fastq.gz
 mouse_2,m2_R1.fastq.gz,m2_R2.fastq.gz
>«who:mouse_3|mouse_1»,m3_R1.fastq.gz,m3_R2.fastq.gz`, sim: (q) => ({ ...DEMO, items: q.who ? ['mouse_1', 'mouse_2'] : MICE, say: q.who ? ['Same name, same sample. The two sets of reads are joined into one.', 'اسم یکی، نمونه هم یکی. خوانش‌های هر دو ردیف به هم وصل می‌شن.'] : ['Three names, three samples. Tap mouse_3 and give it an old name.', 'سه اسم، سه نمونه. روی mouse_3 بزن و یه اسم تکراری بهش بده.'] }) },
    demo: { code: `
 nextflow run nf-core/demo \\
>    -r 1.2.0 \\
>    -profile «p:test,docker|docker» \\
     --outdir demo-results`, sim: (q) => ({ ...DEMO, items: q.p ? ['?'] : ['sample_1', 'sample_2', 'sample_3'], fail: q.p ? { proc: 'FASTQC', code: 1, text: 'Missing --input' } : null, say: q.p ? ['Without test it waits for your own table: --input samplesheet.csv', 'بدون test جدول خودت رو می‌خواد: --input samplesheet.csv'] : ['A tiny public dataset came with it. Tap a box to see its command.', 'یه داده کوچیک عمومی همراهش اومد. روی یه جعبه بزن تا فرمانش رو ببینی.'] }) },
    /* Real data, part 2 */
    memory: { code: `
 process sortReads {
>    memory «mem:2.GB|{ 2.GB * task.attempt }»
>    errorStrategy '«es:terminate|retry»'
     maxRetries 2
 
     input:
     path reads
 
     output:
     path "sorted_\${reads}"
 
     script:
     """
     sort_reads \${reads} > sorted_\${reads}
     """
 }`, sim: (q) => ({ procs: ['sortReads'], items: ['small', 'medium', 'HUGE'], salt: 'mem' + q.mem + q.es, scripts: { sortReads: 'sort_reads NAME > sorted_NAME' }, fail: q.mem && q.es ? null : { proc: 'sortReads', row: 2, code: 137, text: 'Exit 137' }, say: q.mem && q.es ? ['First try 2 GB, second try 4 GB. The huge one fits now.', 'بار اول ۲ گیگ، بار دوم ۴ گیگ. حالا فایل بزرگه هم جا شد.'] : q.es ? ['It tried again with the same 2 GB. What else has to change?', 'دوباره امتحان کرد، ولی باز با همون ۲ گیگ. دیگه چی باید عوض بشه؟'] : q.mem ? ['More memory on a second try. But who asks for a second try?', 'بار دوم حافظه بیشتر می‌شه. ولی کی گفته بار دومی هم باشه؟'] : ['137 often means: out of memory. Two words here can save the run.', '۱۳۷ خیلی وقت‌ها یعنی حافظه کم اومد. دو تا کلمه اینجا می‌تونه نجاتش بده.'] }) },
    deadline: { code: `
 // nextflow.config
 process {
     executor = 'slurm'
>    queue = '«queue:short|long»'
     cpus = 4
     memory = 16.GB
>    time = 20.h
     resourceLimits = [ cpus: 32, memory: 128.GB, time: 48.h ]
 }
 
 // On this imaginary cluster, "short" allows 2 hours`, sim: (q) => ({ procs: ['sortReads'], items: MICE, slots: 99, cloud: true, salt: 'q' + q.queue, scripts: { sortReads: 'sort_reads NAME > sorted_NAME' }, fail: q.queue ? null : { proc: 'sortReads', code: 1, text: 'time limit' }, say: q.queue ? ['It fits. Every cluster has its own queue names, so ask yours.', 'جا شد. اسم صف‌ها توی هر کلاستر فرق داره، از مال خودت بپرس.'] : ['You asked for 20 hours in a 2-hour queue. The cluster said no.', 'توی صف دو ساعته، ۲۰ ساعت وقت خواستی. کلاستر قبول نکرد.'] }) },
    /* Real data, part 3 */
    nftest: { code: `
 // tests/main.sayhello.nf.test
 nextflow_process {
     name "Test Process sayHello"
     script "main.nf"
     process "sayHello"
 
     test("Writes my word into a file") {
         when {
             process {
                 """
                 input[0] = "«word:hello|goodbye»"
                 """
             }
         }
         then {
             assert process.success
>            assert path(process.out[0][0]).readLines().contains('hello')
         }
     }
 }`, sim: (q) => ({ procs: ['sayHello', 'nftest'], items: [q.word ? 'goodbye' : 'hello'], salt: 'nt' + q.word, scripts: { nftest: 'nf-test test tests/main.sayhello.nf.test' }, fail: q.word ? { proc: 'nftest', code: 1, text: 'Assertion failed' } : null, say: q.word ? ['Good, it caught it. A test that can never fail is worth nothing.', 'آفرین، مچش رو گرفت. آزمونی که هیچ‌وقت رد نشه به درد نمی‌خوره.'] : ['It passed. Now break it on purpose: tap hello.', 'قبول شد. حالا عمدا خرابش کن: روی hello بزن.'] }) },
    snapshot: { code: `
 script:
 """
>echo '\${greeting}' «up:|| tr a-z A-Z» > '\${greeting}-output.txt'
 """
 
 // and in the test:
>assert snapshot(process.out).match()`, sim: (q) => ({ procs: ['sayHello', 'nftest'], items: [q.up ? 'HELLO' : 'hello'], salt: 'sn' + q.up, scripts: { nftest: 'nf-test test tests/main.sayhello.nf.test' }, fail: q.up ? { proc: 'nftest', code: 1, text: 'Snapshot differs' } : null, say: q.up ? ['The output changed. Did you mean it? Then --update-snapshot. If not, fix the code.', 'خروجی عوض شد. عمدی بود؟ با --update-snapshot قبولش کن. نبود؟ کد رو درست کن.'] : ['Same as last time. Tap the + to change the output a little.', 'مثل دفعه قبله. روی + بزن تا خروجی یه‌کم عوض بشه.'] }) },
    /* Real data, part 4 */
    local: { code: `
 // nextflow.config
 agent {
     runner = 'langchain4j'
>    baseUrl = '«where:https://api.example.com/v1|http://localhost:8000/v1»'
     requestTimeout = 120.s
 }`, sim: (q) => ({ procs: ['qualityReport', 'reviewSample'], items: MICE, slots: q.where ? 1 : 3, cloud: !q.where, salt: 'lo' + q.where, say: q.where ? ['The model sits on your computer. Slower here, but the reports stay home.', 'مدل روی کامپیوتر خودته. اینجا کندتره، ولی گزارش‌ها از خونه بیرون نمی‌رن.'] : ['The reports travel to someone else’s computer. Is your data allowed to?', 'گزارش‌ها می‌رن روی کامپیوتر یکی دیگه. داده‌ات همچین اجازه‌ای داره؟'] }) },
    /* Intro: an agent as one step */
    agent: { code: `
>// nextflow run main.nf «again:|-resume»
 
 record Verdict {
>    keep: Boolean
>    reason: String
 }
 
 agent reviewSample {
     model 'openai/gpt-6-luna'
>    instruction 'Read the report. If you are not sure, say so.'
>    tools 'fs:read'
 
     input:
     report: Path
 
     output:
     verdict: Verdict
 
     prompt:
     "Is this sample good enough to keep? \${report}"
 }`, sim: (q) => ({ procs: ['qualityReport', 'reviewSample'], items: ['mouse_1', 'mouse_2', 'mouse_3'], again: !!q.again, say: q.again ? ['The old answers were kept. No new questions, no new cost.', 'جواب‌های قبلی نگه داشته شده بود. نه سوال تازه، نه هزینه تازه.'] : ['The report is made by a normal step. Only the judgement goes to the model.', 'گزارش رو یه قدم معمولی می‌سازه. فقط قضاوت به مدل می‌رسه.'] }) },
  };

  /* ---------- What to take away: one thing it means, and the next step ---------- */
  window.NF_NEXT = {
    hello: ['Every run writes into a new folder under <code>work/</code> and gets a name of its own. Nothing is lost and nothing is overwritten. Run it twice and watch the name change.',
      'هر اجرا توی یه پوشه تازه زیر <code>work/</code> می‌نویسه و اسم خودش رو می‌گیره. هیچی گم نمی‌شه و هیچی روی هم نمی‌افته. دو بار اجراش کن و اسم رو ببین.'],
    workdir: ['This folder is where you debug. Open a task and read <code>.command.sh</code>: that is the command after Nextflow filled every gap.',
      'عیب‌یابی همین‌جاست. یه کار رو باز کن و <code>.command.sh</code> رو بخون: همون فرمانیه که نکست فلو جاهای خالیش رو پر کرده.'],
    inputs: ['One process, one task for every line of the file. To add a sample you change the file, not the code.',
      'یه پردازه، برای هر سطر فایل یه کار. برای اضافه کردن یه نمونه، فایل رو عوض می‌کنی، نه کد رو.'],
    resume: ['Only the new line ran. Nextflow compares the inputs, the script and the settings, so after a failure fix one step and start again with <code>-resume</code>.',
      'فقط سطر جدید اجرا شد. نکست فلو ورودی و اسکریپت و تنظیمات رو مقایسه می‌کنه، پس بعد از خطا یه قدم رو درست کن و با <code>-resume</code> دوباره اجرا کن.'],
    main: ['Four steps, joined by channels, not by you. Look at the outputs folder: that is what you keep, and <code>work/</code> is only scratch.',
      'چهار قدم که کانال‌ها به هم وصلشون کردن، نه تو. پوشه خروجی رو ببین: همونه که نگه می‌داری؛ <code>work/</code> فقط فضای کاره.'],
    config: ['Settings live outside the code, so the same pipeline runs anywhere. Before a real run, <code>nextflow config</code> prints exactly what will be used.',
      'تنظیمات بیرون از کدن، برای همین یه گردش کار همه‌جا اجرا می‌شه. قبل از اجرای واقعی، <code>nextflow config</code> دقیقا می‌گه چی قراره استفاده بشه.'],
    params: ['A value on the command line wins over the file. Keep the real parameters of a run in a file, so you can repeat it later.',
      'مقداری که توی خط فرمان می‌دی، بر فایل می‌چربه. پارامترهای واقعی یه اجرا رو توی یه فایل نگه دار تا بعدا بشه تکرارش کرد.'],
    profile: ['A profile is a named set of settings. Run <code>-profile test</code> once before your real data: it finds most mistakes in a minute.',
      'پروفایل یعنی یه دسته تنظیمات با اسم. قبل از داده واقعی یه بار <code>-profile test</code> رو اجرا کن: بیشتر اشتباه‌ها رو توی یه دقیقه پیدا می‌کنه.'],
    custom: ['Never edit the shared config of a pipeline. Put your own on top with <code>-c</code>, and keep it in your project folder.',
      'هیچ‌وقت کانفیگ مشترک یه گردش کار رو دست نزن. مال خودت رو با <code>-c</code> روش بذار و توی پوشه پروژه‌ات نگهش دار.'],
    yaml: ['Parameters in a file can go into Git beside the results. That one file is often the difference between a repeatable run and a story.',
      'پارامترها توی یه فایل، کنار نتیجه‌ها توی گیت می‌رن. همین یه فایل، فرق بین یه اجرای تکرارپذیر و یه خاطره‌ست.'],
    publish: ['Decide early what leaves <code>work/</code>. A pointer is cheap but breaks when you clean up; a copy is safe and costs disk.',
      'زود تصمیم بگیر چی از <code>work/</code> بیرون میاد. اشاره‌گر ارزونه ولی با پاک‌سازی می‌شکنه؛ کپی امنه و دیسک می‌خواد.'],
    timeline: ['Now you can see where the time went. Look at the timeline before you ask for more cores: usually one step holds everything up.',
      'حالا می‌بینی وقت کجا رفته. قبل از اینکه هسته بیشتر بخوای، تایم‌لاین رو ببین: معمولا یه قدم همه رو نگه داشته.'],
    log: ['Every run is kept with its name and its tasks. Use it to find the folder of a task that failed, days later.',
      'هر اجرا با اسم و کارهاش ذخیره می‌شه. ازش استفاده کن تا پوشه کاری که خراب شده رو حتی چند روز بعد پیدا کنی.'],
    dry: ['Always look first with <code>-n</code>. It lists what would go, and deletes nothing.',
      'همیشه اول با <code>-n</code> نگاه کن. فهرست می‌کنه چی قراره بره، و چیزی رو پاک نمی‌کنه.'],
    clean: ['Cleaning the work folder frees the disk but ends <code>-resume</code> for those runs. Clean after you publish what you keep, not before.',
      'پاک کردن پوشه کار، دیسک آزاد می‌کنه ولی <code>-resume</code> اون اجراها رو می‌بنده. بعد از اینکه چیزهای ماندنی رو منتشر کردی پاک کن، نه قبلش.'],
    remote: ['A pipeline on GitHub runs without a download step. That is how you give a colleague one line instead of a folder.',
      'یه گردش کار روی گیت‌هاب، بدون دانلود اجرا می‌شه. این‌طوری به همکارت یه خط می‌دی، نه یه پوشه.'],
    pin: ['Without a revision you get whatever the default branch holds today. Pin a version in every run you will report.',
      'بدون مشخص کردن نسخه، هرچی امروز روی شاخه اصلیه رو می‌گیری. توی هر اجرایی که قراره گزارش بشه، نسخه رو پین کن.'],
    process: ['A process is a script with its inputs and outputs named. Write one for a tool you already use by hand.',
      'یه پردازه، یه اسکریپته که ورودی و خروجیش اسم دارن. برای ابزاری که الان دستی اجرا می‌کنی یکی بنویس.'],
    input: ['The process did not change; only what came in did. That is why one process can serve a thousand samples.',
      'خود پردازه عوض نشد؛ فقط چیزی که اومد تو فرق کرد. برای همینه که یه پردازه به هزار نمونه سرویس می‌ده.'],
    output: ['A step only passes on what it declares. If the next step cannot see a file, look at the output block first.',
      'یه قدم فقط چیزی رو رد می‌کنه که اعلام کرده. اگه قدم بعدی فایلی رو نمی‌بینه، اول بلوک خروجی رو ببین.'],
    channel: ['A channel is the queue between steps. Put <code>.view()</code> after it whenever a run surprises you.',
      'کانال، صفیه بین قدم‌ها. هر وقت اجرا غافلگیرت کرد، بعدش <code>.view()</code> بذار.'],
    flatten: ['One packet or many items is the difference between one task and many. The operator decides it, not the process.',
      'یه بسته یا چندتا چیز، فرق بین یه کار و چند کاره. عملگر تصمیم می‌گیره، نه پردازه.'],
    csv: ['A sample sheet is the honest way in: one row for each sample, read by the pipeline, not by you.',
      'برگه نمونه، راه درست ورودیه: برای هر نمونه یه سطر، که گردش کار می‌خوندش، نه تو.'],
    chain: ['Steps start as soon as their own input is ready. You never write the order; the inputs write it.',
      'هر قدم به‌محض آماده شدن ورودی خودش شروع می‌شه. ترتیب رو تو نمی‌نویسی؛ ورودی‌ها می‌نویسنش.'],
    collect: ['Use <code>collect()</code> when a step needs everybody, like a report. Everything before it stays parallel.',
      'وقتی یه قدم همه رو با هم لازم داره، مثل گزارش، از <code>collect()</code> استفاده کن. هرچی قبلشه موازی می‌مونه.'],
    emit: ['Named outputs keep a workflow readable. Name them now; in six months the names are all you have.',
      'خروجی‌های اسم‌دار، گردش کار رو خوانا نگه می‌دارن. همین حالا اسم بذار؛ شش ماه بعد فقط همین اسم‌ها رو داری.'],
    module: ['One process, one file, used by any pipeline. Move your processes out of <code>main.nf</code> as soon as there are more than three.',
      'یه پردازه، یه فایل، قابل استفاده توی هر گردش کاری. تا تعدادشون از سه گذشت، از <code>main.nf</code> بیرونشون بیار.'],
    container: ['The container is part of the method, like the version of the tool. Write it in the process, not in your memory.',
      'کانتینر هم بخشی از روش کاره، مثل نسخه ابزار. توی خود پردازه بنویسش، نه توی حافظه‌ات.'],
    executor: ['The same pipeline, a different machine: only the settings change. Start on your laptop with a small profile, then move.',
      'همون گردش کار، یه دستگاه دیگه: فقط تنظیمات عوض می‌شه. با یه پروفایل کوچیک روی لپ‌تاپ شروع کن، بعد جابه‌جا شو.'],
    profiles: ['Keep one profile for a quick test and one for the real run. Then the real run is never the first run.',
      'یه پروفایل برای تست سریع نگه دار و یکی برای اجرای واقعی. اون‌وقت اجرای واقعی هیچ‌وقت اولین اجرا نیست.'],
    own: ['This is the whole skeleton of a pipeline of your own. Copy it, put your tool in the script, and run it on two samples.',
      'این کل اسکلت یه گردش کار مال خودته. کپیش کن، ابزارت رو توی اسکریپت بذار و روی دو نمونه اجراش کن.'],
    sheet: ['The small card that travels with the files is how a name never gets lost. Build it from your sample sheet once.',
      'همون کارت کوچیکی که همراه فایل‌ها سفر می‌کنه، باعث می‌شه اسم‌ها گم نشن. یه بار از برگه نمونه‌ات بسازش.'],
    demo: ['A real pipeline, with real steps. Run it on its own test profile first, then give it your sample sheet.',
      'یه گردش کار واقعی با قدم‌های واقعی. اول با پروفایل تست خودش اجراش کن، بعد برگه نمونه خودت رو بهش بده.'],
    memory: ['Ask for what a step needs, not what the biggest step needs. A retry with more memory costs less than a run that dies at the end.',
      'برای هر قدم همون چیزی رو بخواه که لازم داره، نه چیزی که بزرگ‌ترین قدم لازم داره. تلاش دوباره با حافظه بیشتر، ارزون‌تر از اجراییه که ته راه می‌میره.'],
    deadline: ['Decide what a failed task should do before it fails: stop everything, or let the rest finish. Write it in the config.',
      'قبل از خراب شدن یه کار تصمیم بگیر چی بشه: همه‌چیز وایسه، یا بقیه تموم بشن. توی کانفیگ بنویسش.'],
    nftest: ['A test is how you change a pipeline without fear. Write the first one for the step you change most.',
      'آزمون، همون چیزیه که بهت اجازه می‌ده بدون ترس گردش کار رو عوض کنی. اولیش رو برای قدمی بنویس که بیشتر از همه عوضش می‌کنی.'],
    snapshot: ['A snapshot remembers the shape of the output. When it changes, you decide: a bug, or a better result.',
      'اسنپ‌شات، شکل خروجی رو یادش می‌مونه. وقتی عوض شد، تو تصمیم می‌گیری: ایراده یا نتیجه بهتر.'],
    local: ['A pipeline that runs on your laptop will run on a cluster. Test it small and often, before you ask for a queue.',
      'گردش کاری که روی لپ‌تاپ اجرا بشه، روی کلاستر هم اجرا می‌شه. قبل از اینکه صف بخوای، کوچیک و مرتب تستش کن.'],
    agent: ['Agents are a preview, so treat them as a draft step. Keep a human check on anything an agent decides.',
      'عامل‌ها هنوز پیش‌نمایشن، پس مثل یه قدم پیش‌نویس باهاشون رفتار کن. روی هر تصمیمی که یه عامل می‌گیره، یه نگاه انسانی نگه دار.'],
  };

})();
