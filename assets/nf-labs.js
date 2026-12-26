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
  const config = (q) => ({ procs: ALL, items: THREE, who: ['turkey', 'tux', 'stegosaurus', 'cow'][q.who], slots: q.cpus ? 1 : 2, box: 'docker', noTool: q.docker === 1, say: q.docker === 1 ? ['No box, no cowpy. The last step cannot find its tool.', 'جعبه نیست، پس cowpy هم نیست. قدم آخر ابزارش را پیدا نمی‌کند.'] : q.cpus ? ['Two processors for each task, so fewer tasks fit side by side.', 'هر کار دو پردازنده می‌گیرد، پس کارهای کمتری کنار هم جا می‌شوند.'] : ['Tap the last box in the picture to see who is talking.', 'روی آخرین جعبهٔ تصویر بزن تا ببینی چه کسی حرف می‌زند.'] });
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
 
>workflow.output.mode = '«mode:symlink|copy»'`, sim: (q) => ({ links: q.mode ? 'copy' : 'symlink', say: q.mode ? ['A real copy. Clean up as much as you like.', 'یک نسخهٔ واقعی. هرچقدر خواستی پاک‌سازی کن.'] : ['Only a pointer. Clean the work folder and the file is gone.', 'فقط یک نشانی. پوشهٔ work را که پاک کنی، فایل هم رفته است.'] }) },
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
 }`, sim: (q) => ({ procs: ['sayHello'], items: [['Hello World!', 'Salam!', 'Hola!'][q.say]], sameName: true, say: ['You changed the script, and the result changed with it.', 'متن را عوض کردی، نتیجه هم عوض شد.'] }) },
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
 }`, sim: (q) => ({ procs: ['sayHello'], items: [['Hola mundo!', 'Salam!', 'Hello!'][q.say]], sameName: true, say: ['The process did not change. Only its input did.', 'خودِ پردازه عوض نشد. فقط ورودی‌اش عوض شد.'] }) },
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
 }`, sim: (q) => ({ links: q.mode ? 'symlink' : 'copy', say: q.mode ? ['A pointer saves space, until the work folder is cleaned.', 'نشانی جای کمتری می‌گیرد، تا وقتی پوشهٔ work پاک شود.'] : ['Copy the results you want to keep.', 'نتیجه‌هایی را که می‌خواهی نگه داری، کپی کن.'] }) },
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
 }`, sim: (q) => ({ procs: ['sayHello'], items: q.items ? ['Hello'] : THREE, sameName: !q.name, say: q.items ? ['One thing in the channel, one task.', 'یک چیز در کانال، یک کار.'] : q.name ? ['Three tasks, three files. Nobody writes over anybody.', 'سه کار، سه فایل. هیچ‌کس روی دیگری نمی‌نویسد.'] : ['Three results with one name. In the results folder, only one survives. Tap the file name.', 'سه نتیجه با یک اسم. در پوشهٔ نتیجه‌ها فقط یکی می‌ماند. روی اسم فایل بزن.'] }) },
    flatten: { code: `
 workflow {
     greetings_array = ['Hello', 'Bonjour', 'Hola']
 
>    greeting_ch = channel.of(greetings_array)
>                         «flat:|.flatten()»
     sayHello(greeting_ch)
 }`, sim: (q) => q.flat ? { procs: ['sayHello'], items: THREE, say: ['The packet is open. Three things, three tasks.', 'بسته باز شد. سه چیز، سه کار.'] } : { procs: ['sayHello'], items: [THREE], packet: THREE, say: ['The whole list went in as one packet. Tap the plus to open it.', 'کل فهرست مثل یک بسته وارد شد. روی + بزن تا باز شود.'] } },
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
 // Hola,Spanish,789`, sim: (q) => q.cut ? { procs: ['sayHello'], items: ['greetings.csv'], packet: ['greetings.csv'], errText: 'File `data/greetings.csv-output.txt` is outside the scope\nof the process work directory', say: ['Only the name of the file went in. Nobody opened it.', 'فقط اسم فایل وارد شد. کسی بازش نکرد.'] } : q.map ? { procs: ['sayHello'], items: THREE.map((w, i) => [w, ['English', 'French', 'Spanish'][i], String(123 + i * 333)]), packet: ['Bonjour', 'French', '456'], say: ['Each row is still a packet of three. Take the first column.', 'هر سطر هنوز یک بستهٔ سه‌تایی است. ستون اول را بردار.'] } : { procs: ['sayHello'], items: THREE, say: ['Open the file, cut it into rows, take the first word.', 'فایل را باز کن، سطرسطرش کن، کلمهٔ اول را بردار.'] } },
    /* Build, part 3 */
    chain: { code: `
 workflow {
     greeting_ch = channel.fromPath('data/«file:greetings.csv|greetings-extended.csv»')
                          .splitCsv()
                          .map { line -> line[0] }
 
     sayHello(greeting_ch)
>    convertToUpper(sayHello.out)
 }`, sim: (q) => ({ procs: ['sayHello', 'convertToUpper'], items: q.file ? FIVE : THREE, slots: 2, say: ['Look: the second step starts before the first one has finished everything.', 'ببین: قدم دوم شروع می‌کند، پیش از آنکه قدم اول همه را تمام کرده باشد.'] }) },
    collect: { code: `
 workflow {
     sayHello(greeting_ch)
     convertToUpper(sayHello.out)
>    collectGreetings(convertToUpper.out«col:|.collect()»)
 }`, sim: (q) => ({ procs: ALL.slice(0, 3), items: THREE, splitCollect: !q.col, say: q.col ? ['Now it waits for everyone, then works once.', 'حالا صبر می‌کند تا همه برسند و بعد یک بار کار می‌کند.'] : ['It ran three times, one for each file. We wanted one. Tap the plus.', 'سه بار اجرا شد، برای هر فایل یک بار. ما یکی می‌خواستیم. روی + بزن.'] }) },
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
 }`, sim: () => ({ procs: ALL.slice(0, 3), items: THREE, again: true, say: ['Moved, not changed. With -resume, nothing has to run again.', 'فقط جابه‌جا شد. با -resume لازم نیست چیزی دوباره اجرا شود.'] }) },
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
>docker.enabled = «docker:false|true»`, sim: (q) => ({ procs: ALL, items: THREE, box: 'docker', who: 'turkey', noTool: !q.docker, say: q.docker ? ['The tool came with its box. Tap the last task.', 'ابزار همراه جعبه‌اش آمد. روی آخرین کار بزن.'] : ['127 means: I cannot find this program. Scroll down in the code and turn Docker on.', '۱۲۷ یعنی: این برنامه را پیدا نمی‌کنم. در کد پایین برو و Docker را روشن کن.'] }) },
    /* Build, part 6 */
    executor: { code: `
 process {
>    executor = '«ex:local|slurm»'
     cpus = 1
     memory = 1.GB
 
     withName: 'cowpy' {
         memory = 2.GB
     }
 }`, sim: (q) => ({ procs: ALL, items: FIVE, box: 'docker', who: 'turkey', slots: q.ex ? 99 : 2, cloud: !!q.ex, say: q.ex ? ['A short wait in the queue, then all five run together.', 'کمی در صف ماند، بعد هر پنج‌تا با هم اجرا شد.'] : ['Your laptop takes two at a time here. Tap local.', 'لپ‌تاپت اینجا دوتا دوتا جلو می‌برد. روی local بزن.'] }) },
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
 
>// nextflow run main.nf -profile «p:my_laptop|univ_hpc|test»`, sim: (q) => ({ procs: ALL, items: q.p === 2 ? THREE : FIVE, batch: q.p === 2 ? 'test' : 'batch', who: q.p === 2 ? 'tux' : 'turkey', box: q.p === 1 ? 'conda' : 'docker', build: q.p === 1, slots: q.p === 1 ? 99 : 2, cloud: q.p === 1, say: [['On your own machine, with Docker.', 'روی کامپیوتر خودت، با Docker.'], ['On the cluster, with Conda. The pipeline is the same.', 'روی کلاستر، با Conda. پایپ‌لاین همان است.'], ['A small, quick check before the real run.', 'یک امتحان کوچک و سریع، پیش از اجرای اصلی.']][q.p] }) },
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
>print(pd.read_csv(sys.argv[1]).groupby('«by:cell_type|sample»').size().to_csv())`, sim: (q) => ({ procs: ['countCells'], items: ['mouse_1', 'mouse_2', 'mouse_3'], salt: 'own' + q.by, say: ['The same script, once for every mouse.', 'همان اسکریپت، یک بار برای هر موش.'] }) },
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
 }`, sim: (q) => ({ procs: ['qualityReport', 'reviewSample'], items: ['mouse_1', 'mouse_2', 'mouse_3'], again: !!q.again, say: q.again ? ['The old answers were kept. No new questions, no new cost.', 'جواب‌های قبلی نگه داشته شده بود. نه سؤال تازه، نه هزینهٔ تازه.'] : ['The report is made by a normal step. Only the judgement goes to the model.', 'گزارش را یک قدم معمولی می‌سازد. فقط قضاوت به مدل می‌رسد.'] }) },
  };
})();
