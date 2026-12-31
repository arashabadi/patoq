// The Nextflow workbench: a small, honest copy of what Nextflow shows, running in the page.
// Nothing is executed. The example (sayHello, convertToUpper, collectGreetings, cowpy) comes from the official training,
// "Nextflow Run" and "Hello Nextflow" 3.8.2, by the Nextflow community, CC BY-NC-SA 4.0. This adaptation has the same licence.
(() => {
  'use strict';
  const benches = [...document.querySelectorAll('.bench')]; if (!benches.length || !window.DRAW) return;
  const { W, M, T, G, O, B, P, D, clamp, mix, seg, f, c, r, l, line, x, op } = window.DRAW, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fa = () => document.documentElement.lang === 'fa', esc = (s) => String(s).replace(/[&<>]/g, (q) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[q]));
  const hash = (s) => { let a = 2166136261, b = 5381; for (const ch of s) { a = Math.imul(a ^ ch.codePointAt(0), 16777619) >>> 0; b = (Math.imul(b, 33) ^ ch.codePointAt(0)) >>> 0; } return (a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0')).replace(/^(..)/, '$1/'); };
  const NAMES = ['determined_ramanujan', 'prickly_cuvier', 'elegant_panini', 'deadly_lamport', 'curious_khayyam', 'calm_mirzakhani', 'jolly_avicenna', 'happy_curie'];

  /* ---------- The example ---------- */
  const FILES = { 'data/greetings.csv': ['Hello', 'Bonjour', 'Hola'], 'data/greetings-extended.csv': ['Hello', 'Bonjour', 'Hola', 'Ciao', 'Ola'] };
  const PIPES = { '1-hello.nf': ['sayHello'], '2-inputs.nf': ['sayHello'], 'main.nf': ['sayHello', 'convertToUpper', 'collectGreetings', 'cowpy'] };
  const LABEL = { sayHello: ['say', 'Hello'], convertToUpper: ['convert', 'ToUpper'], collectGreetings: ['collect', 'Greetings'], cowpy: ['cowpy', ''], countCells: ['count', 'Cells'], qualityReport: ['quality', 'Report'], reviewSample: ['review', 'Sample'], FASTQC: ['FASTQC', ''], SEQTK_TRIM: ['SEQTK', '_TRIM'], MULTIQC: ['MULTIQC', ''], sortReads: ['sort', 'Reads'], nftest: ['nf-test', ''] }, TIME = { sayHello: .9, convertToUpper: .9, collectGreetings: .8, cowpy: 1.1, countCells: 1.2, qualityReport: 1, reviewSample: 1.3, FASTQC: 1.1, SEQTK_TRIM: .9, MULTIQC: .9, sortReads: 1.6, nftest: 1 };
  const ANIMAL = {
    turkey: ['   \\    .-"""-.', '    \\  / | | | \\', '  (o>  \\ | | | /', '   \\\\___)\\___/', "      ''  ''"], tux: ['   \\     .--.', '    \\   |o_o |', '        |:_/ |', '       //   \\ \\', '       \\_\\___/_/'],
    stegosaurus: ['   \\      /\\ /\\ /\\', '    \\   _/  V  V  \\__', '  (o )_/             \\__', '   \\__   _    _   __--"', '      |_| |__| |_|'], cow: ['   \\   ^__^', '    \\  (oo)_______', '       (__)       )\\', '           ||---w |', '           ||    ||'],
  };
  const art = (words, who) => { const w = Math.max(...words.map((q) => q.length)); return [' ' + '_'.repeat(w + 2), ...words.map((q, i) => (words.length < 2 ? '< ' : i === 0 ? '/ ' : i === words.length - 1 ? '\\ ' : '| ') + q.padEnd(w) + (words.length < 2 ? ' >' : i === 0 ? ' \\' : i === words.length - 1 ? ' /' : ' |')), ' ' + '-'.repeat(w + 2), ...(ANIMAL[who] || ANIMAL.cow)].join('\n'); };

  /* ---------- One run, planned before it is shown ----------
     o: procs, items, slots, cache (Set or null), box, who, batch, splitCollect, sameName, packet, noTool, cloud,
     join (a step that waits for everyone), fail ({ proc, row, code, text }: one task breaks), scripts ({ proc: 'what .command.sh holds' }) */
  const joins = (o, proc) => proc === o.join || (proc === 'collectGreetings' && !o.splitCollect);
  function plan(o) {
    const tasks = [], done = {}, slots = Array(o.slots || 3).fill(0); const t0 = .5;
    const add = (proc, words, ready, row, extra = '') => {
      const box = proc === 'cowpy' ? (o.box || '') : '', key = [proc, words.join('+'), extra, box].join('|'), cached = !!o.cache?.has(key), i = slots.indexOf(Math.min(...slots)), wait = o.cloud ? .45 : 0;
      const start = cached ? ready + .05 : Math.max(ready, slots[i]) + wait + (proc === 'cowpy' && o.build ? 1.2 : 0), end = start + (cached ? .25 : TIME[proc] * (o.fast ? .7 : 1)); if (!cached) slots[i] = end;
      const k = { proc, words, row, start, end, cached, key, dir: hash(key + (cached ? '' : o.salt || '')), extra }; if (cached && o.dirs?.[key]) k.dir = o.dirs[key]; tasks.push(k); return k;
    };
    let live = o.items.map((q, i) => ({ words: Array.isArray(q) ? q : [q], end: t0, row: i })), error = null;
    for (const proc of o.procs) {
      if (error) break;
      if (joins(o, proc)) { const end = Math.max(...live.map((q) => q.end)), words = live.flatMap((q) => q.words), k = add(proc, words, end, -1, o.join ? 'all' : o.batch || 'batch'); live = [{ words, end: k.end, row: -1 }]; }
      else live = live.map((q) => { const k = add(proc, q.words, q.end, q.row, proc === 'cowpy' ? o.who || '' : proc === 'collectGreetings' ? o.batch || 'batch' : ''); return { words: proc === 'convertToUpper' ? q.words.map((w) => w.toUpperCase()) : q.words, end: k.end, row: q.row }; });
      if (o.packet && proc === 'sayHello') error = { proc, text: o.errText || "Missing output file(s) `[" + o.packet.join(', ') + "]-output.txt`\nexpected by process `sayHello (1)`" };
      if (o.fail?.proc === proc) error = o.fail;
      if (o.noTool && proc === 'cowpy') error = { proc, text: '.command.sh: line 2: cowpy: command not found\nCommand exit status: 127' };
    }
    if (error) for (const k of tasks) if (k.proc === error.proc && (error.row === undefined || error.row === k.row)) k.bad = true;
    return { o, tasks, error, end: Math.max(...tasks.map((k) => k.end)) + .35, rows: o.items.length };
  }
  const out = (o) => { // the published files, as Nextflow lists them
    const b = o.dir || (o.procs.length > 1 ? (o.batch || 'batch') : o.file?.replace('.nf', '') || 'hello'), one = o.items.map((q) => q + '-output.txt'); if (o.procs.length === 1) return (o.sameName ? ['output.txt'] : one).map((q) => b + '/' + q);
    const a = [...one.map((q) => `${b}/intermediates/${q}`)]; if (o.procs.includes('convertToUpper')) a.push(...one.map((q) => `${b}/intermediates/UPPER-${q}`)); if (o.procs.includes('collectGreetings')) a.push(`${b}/${o.batch || 'batch'}-report.txt`); if (o.procs.includes('cowpy')) a.push(`${b}/cowpy-COLLECTED-${o.batch || 'batch'}-output.txt`); return a;
  };

  /* ---------- What a command does ---------- */
  const world = () => ({ cache: new Set(), dirs: {}, runs: [], pulled: [] });
  const split = (s) => (s.match(/'[^']*'|"[^"]*"|\S+/g) || []).map((q) => q.replace(/^['"]|['"]$/g, ''));
  const oops = (text, say) => ({ text: [['bad', text]], say });
  function command(w, raw) {
    const a = split(raw.trim().replace(/^\$\s*/, '')); if (!a.length) return { text: [] };
    if (a[0] === 'clear') return { clear: true, text: [] };
    if (a[0] === 'ls' || a[0] === 'cat') { const k = w.last?.tasks[0]; if (!k) return oops('Nothing here yet.', ['Run a pipeline first.', 'اول یه گردش کار رو اجرا کن.']); return { text: [['', `work/${k.dir}`], ['', '.command.sh   .command.out   .command.err'], ['', `.command.log  .exitcode      ${k.words[0]}-output.txt`]], peek: k, view: 'keep', say: ['Every task has its own folder. Nothing gets mixed.', 'هر کار پوشه خودش رو داره. چیزی قاطی نمی‌شه.'] }; }
    if (a[0] !== 'nextflow') return oops(`command not found: ${a[0]}`, ['This small copy only knows Nextflow commands.', 'این نمونه کوچیک فقط فرمان‌های نکست فلو رو بلده.']);
    if (/^-?-?v(ersion)?$/.test(a[1] || '')) return { text: [['', 'nextflow version 26.10.9']] };
    if (a[1] === 'log') return w.runs.length ? { text: [['dim', 'RUN NAME              STATUS  COMMAND'], ...w.runs.map((q) => ['', `${q.name.padEnd(21)} ${q.ok ? 'OK    ' : 'ERR   '}  ${q.cmd}`])], view: 'work', say: ['Every run has a funny name. You need it to talk about that run.', 'هر اجرا یه اسم بامزه داره. با همون اسم پیداش می‌کنی.'] } : oops('No runs yet.');
    if (a[1] === 'list') return { text: (w.pulled.length ? w.pulled : ['(nothing downloaded yet)']).map((q) => ['', q]) };
    if (a[1] === 'info') return { text: [['', ' project name: nextflow-io/hello'], ['', ' main script : main.nf'], ['', ' revisions   : master (default), v1.1, v1.2, v1.3']], view: 'remote' };
    if (a[1] === 'clean') {
      const n = w.runs.findIndex((q) => q.name === a[a.indexOf('-before') + 1]), old = n > 0 ? w.runs.slice(0, n).filter((q) => !q.gone) : [], dirs = old.flatMap((q) => q.dirs); if (!a.includes('-before') || n < 0) return oops('Tell me which run to keep: nextflow clean -before <run name> -n');
      if (a.includes('-f')) { old.forEach((q) => { q.gone = true; q.fade = true; }); dirs.forEach((d) => { for (const k in w.dirs) if (w.dirs[k] === d) { delete w.dirs[k]; w.cache.delete(k); } }); return { text: dirs.length ? dirs.map((d) => ['dim', 'Removed work/' + d]) : [['', 'Nothing to remove.']], view: 'work', say: ['Gone for good. Those runs cannot be resumed any more.', 'برای همیشه رفت. اون اجراها رو دیگه نمی‌شه ادامه داد.'] }; }
      if (a.includes('-n')) { w.mark = old.map((q) => q.name); return { text: dirs.map((d) => ['', 'Would remove work/' + d]), view: 'work', say: ['Only a rehearsal. Nothing was deleted.', 'فقط تمرین بود. چیزی پاک نشد.'] }; }
      return oops('Add -n to rehearse, or -f to really delete.');
    }
    if (a[1] !== 'run') return oops(`Unknown command: ${a[1] || ''}`, ['Try nextflow run, nextflow log or nextflow clean.', 'nextflow run یا nextflow log یا nextflow clean رو امتحان کن.']);
    const file = a[2], get = (n) => { const i = a.indexOf(n); return i < 0 ? undefined : a[i + 1]; };
    if (file === 'nextflow-io/hello') {
      const rev = get('-r') || 'master'; if (!['master', 'v1.1', 'v1.2', 'v1.3'].includes(rev)) return oops(`Cannot find revision ${rev}`, ['Pick v1.1, v1.2 or v1.3.', 'یکی از v1.1 یا v1.2 یا v1.3 رو انتخاب کن.']);
      const first = !w.pulled.includes(rev); w.pulled.push(rev); w.rev = rev; return { text: [['head', 'N E X T F L O W  ~  version 26.10.9'], ...(first ? [['dim', `Pulling nextflow-io/hello${rev === 'master' ? '' : ':' + rev} ...`], ['dim', ' downloaded from https://github.com/nextflow-io/hello.git']] : []), ['', 'Ciao world!'], ['', 'Hello world!'], ['', 'Bonjour world!'], ['', 'Hola world!']], view: 'remote', slow: true, say: rev === 'master' ? ['Today’s version. Tomorrow it may be different.', 'نسخه امروز. فردا شاید فرق کنه.'] : [`Always ${rev}, for you and for everybody.`, `همیشه ${rev}، برای تو و برای همه.`] };
    }
    if (!PIPES[file]) return oops(`Cannot find script file: ${file || ''}`, ['Files here: 1-hello.nf, 2-inputs.nf, main.nf', 'فایل‌های اینجا: 1-hello.nf و 2-inputs.nf و main.nf']);
    const profile = (get('-profile') || '').split(','), conf = get('-c'), yaml = get('-params-file'), bad = profile.find((q) => q && !['test', 'conda'].includes(q)); if (bad) return oops(`Unknown configuration profile: '${bad}'`, ['Profiles here: test and conda.', 'پروفایل‌های اینجا: test و conda.']);
    if (conf && conf !== 'custom.config') return oops(`No such file: ${conf}`); if (yaml && !/^test-params\.(yaml|json)$/.test(yaml)) return oops(`No such file: ${yaml}`);
    const set = { input: file === 'main.nf' ? 'data/greetings.csv' : undefined, batch: 'batch', character: 'turkey' }; if (profile.includes('test')) Object.assign(set, { batch: 'test', character: 'tux' }); if (yaml) Object.assign(set, { batch: 'yaml', character: 'stegosaurus' }); for (const n of ['input', 'batch', 'character']) if (get('--' + n)) set[n] = get('--' + n);
    if (!set.input) return oops('Missing required parameter: --input', ['It needs something to say. Add --input.', 'چیزی برای گفتن لازم داره. --input رو اضافه کن.']);
    if (file !== '1-hello.nf' && !FILES[set.input]) return oops(`No such file or directory: ${set.input}`, ['Files here: data/greetings.csv and data/greetings-extended.csv', 'فایل‌های اینجا: data/greetings.csv و data/greetings-extended.csv']);
    if (!ANIMAL[set.character]) return oops(`This small copy cannot draw: ${set.character}`, ['Try turkey, tux, stegosaurus or cow.', 'turkey یا tux یا stegosaurus یا cow رو امتحان کن.']);
    const conda = profile.includes('conda') || conf === 'custom.config', resume = a.includes('-resume'), n = w.runs.length;
    const run = plan({ file, procs: PIPES[file], items: file === '1-hello.nf' ? [set.input] : FILES[set.input], batch: set.batch, who: set.character, box: conda ? 'conda' : 'docker', build: conda && file === 'main.nf' && !w.conda, cache: resume ? w.cache : null, dirs: w.dirs, salt: String(n), dir: undefined }); if (conda && file === 'main.nf') w.conda = true;
    run.root = get('-output-dir') || get('-o') || 'results'; run.name = NAMES[n % NAMES.length] + (n >= NAMES.length ? n : ''); run.flat = a.includes('false') && a.includes('-ansi-log'); run.report = a.includes('-with-timeline') ? 'timeline' : a.includes('-with-report') ? 'report' : '';
    for (const k of run.tasks) { w.cache.add(k.key); w.dirs[k.key] = k.dir; } w.runs.push({ name: run.name, ok: true, cmd: a.join(' '), dirs: run.tasks.filter((k) => !k.cached).map((k) => k.dir) }); w.last = run;
    const saved = run.tasks.filter((k) => k.cached).length, extra = []; if (run.o.build) extra.push(['dim', 'Creating env using conda: conda-forge::cowpy==1.1.5']);
    return { run, extra, view: run.report ? 'time' : 'flow', say: resume && saved ? [`${saved} ${saved === 1 ? 'task was' : 'tasks were'} already done, so nobody repeated ${saved === 1 ? 'it' : 'them'}.`, `${saved} کار قبلا انجام شده بود. کسی تکرارشون نکرد.`] : run.report ? ['Each bar is one task. Bars side by side ran together.', 'هر نوار یه کاره. نوارهای کنار هم همزمان اجرا شدن.'] : ['Tap any task to open its folder.', 'روی هر کار بزن تا پوشه‌اش باز بشه.'] };
  }

  /* ---------- Pictures ---------- */
  const H = 300, mono = 'style="font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr"';
  function flow(run, t) {
    const n = run.o.procs.length, X = (i) => n === 1 ? 330 : 176 + i * (n === 2 ? 220 : n === 3 ? 150 : 122), rows = run.rows, Y = (i) => i < 0 ? 172 : rows === 1 ? 172 : mix(rows > 3 ? 106 : 108, rows > 3 ? 264 : 236, i / (rows - 1)); let s = '';
    const small = rows > 3 ? 34 : 38, wide = 104, at = (proc) => run.o.procs.indexOf(proc), wait = run.o.procs.findIndex((q) => joins(run.o, q)), fan = wait < 0 ? 99 : wait;
    for (let i = 0; i < rows; i++) { const y = Y(i); s += line(`M44 ${f(y)}H${f(X(Math.min(n - 1, fan - 1)))}` + (fan < n ? `C${f(X(fan) - 40)} ${f(y)} ${f(X(fan) - 70)} 172 ${f(X(fan))} 172` : 'H600'), P, 13) + line(`M44 ${f(y)}H${f(X(Math.min(n - 1, fan - 1)))}` + (fan < n ? `C${f(X(fan) - 40)} ${f(y)} ${f(X(fan) - 70)} 172 ${f(X(fan))} 172` : 'H600'), T, 3, `stroke-dasharray="2 13" stroke-dashoffset="${f(-t * 26)}" opacity="${t < run.end ? .9 : .35}"`); }
    if (fan < n) s += line(`M${X(fan)} 172H612`, P, 13) + line(`M${X(fan)} 172H612`, T, 3, `stroke-dasharray="2 13" stroke-dashoffset="${f(-t * 26)}" opacity="${t < run.end ? .9 : .35}"`);
    run.o.procs.forEach((q, i) => { const mine = run.tasks.filter((k) => k.proc === q), n1 = mine.filter((k) => t >= k.end).length, w = 112, bad = mine.some((k) => k.bad && t > k.end); s += r(X(i) - w / 2, 58, w, 226, P, 16, `opacity=".62" ${bad ? `stroke="${O}" stroke-width="3"` : ''}`) + x(X(i), LABEL[q][1] ? 22 : 34, LABEL[q][0], 21, W, 'middle', mono) + x(X(i), 44, LABEL[q][1], 21, W, 'middle', mono); if (mine.length && bad) s += x(X(i), 78, '✕', 22, O); else if (mine.length && n1 === mine.length) s += x(X(i), 80, '✓', 21, T, 'middle', 'font-weight="700"'); else if (mine.length) s += x(X(i), 80, `${n1}/${mine.length}`, 18, M, 'middle', mono); });
    const pill = (a, b, word, col, prog, k, cached) => { const fs = Math.min(18, 156 / word.length); return `<g class="task" ${k === undefined ? '' : `data-task="${k}"`}>` + r(a - wide / 2 + 2, b - small / 2, wide - 4, small, col === 'wait' ? D : prog < 1 ? 'var(--panel)' : col, 11, `stroke="${cached ? G : prog < 1 ? T : 'none'}" stroke-width="${cached ? 4 : 2.5}"`) + (prog < 1 && col !== 'wait' ? r(a - wide / 2 + 4, b - small / 2 + 2, (wide - 8) * prog, small - 4, col, 9, 'opacity=".6"') : '') + x(a, b + 6, esc(word), fs, prog < 1 ? W : 'var(--on-color)', 'middle', mono + ' font-weight="600"') + '</g>'; };
    // each task sits in its station; between stations its result travels
    run.tasks.forEach((k, j) => {
      const i = at(k.proc), y = Y(k.row), prog = clamp((t - k.start) / (k.end - k.start)); if (t < k.start) return; const many = k.words.length > 1, word = joins(run.o, k.proc) || k.proc === 'collectGreetings' ? (many ? `${k.words.length} ${fa() ? 'با هم' : 'together'}` : k.words[0]) : k.proc === 'cowpy' ? (run.o.who || 'cow') : many ? '[ … ]' : k.proc === 'convertToUpper' ? (prog < 1 ? k.words[0] : k.words[0].toUpperCase()) : k.words[0];
      s += pill(X(i), y, word.length > 12 ? word.slice(0, 11) + '…' : word, k.bad && prog >= 1 ? O : k.proc === 'cowpy' ? G : T, prog, j, k.cached);
    });
    for (let i = 0; i < rows; i++) { const y = Y(i), go = clamp((t - .05) / .45), e = go * go * (3 - 2 * go); if (e < 1) s += c(mix(44, X(0) - 60, e), y, 9, G); }
    for (const k of run.tasks) { const i = at(k.proc), next = run.tasks.find((q) => q.proc === run.o.procs[i + 1] && (q.row === k.row || q.row < 0)); if (!next || k.bad) continue; const a = k.end, b = Math.max(a + .25, next.start), z = clamp((t - a) / (b - a)); if (z <= 0 || z >= 1) continue; const e = z * z * (3 - 2 * z); s += c(mix(X(i) + 56, X(i + 1) - 56, e), mix(Y(k.row), Y(next.row), e), 9, k.proc === 'convertToUpper' ? W : T); }
    return s;
  }
  function times(run, t) { // the timeline Nextflow draws
    const e = run.end - .35, n = run.tasks.length, h = Math.min(30, 236 / n), X = (q) => 176 + q / e * 430; let s = l(176, 270, 606, 270, 'var(--line)', 2) + x(176, 293, fa() ? 'شروع' : 'start', 18, M, 'start', fa() ? 'direction="rtl" style="text-anchor:end"' : '') + x(606, 293, fa() ? 'پایان' : 'end', 18, M, 'end', fa() ? 'direction="rtl" style="text-anchor:start"' : '');
    run.tasks.forEach((k, i) => { const y = 22 + i * h, w = clamp((t - k.start) / (k.end - k.start)); s += x(166, y + h * .62, k.proc, 16, M, 'end', mono) + (w > 0 ? `<g class="task" data-task="${i}">` + r(X(k.start), y, (X(k.end) - X(k.start)) * w, h - 6, k.proc === 'cowpy' ? G : k.proc === 'collectGreetings' ? B : T, 6) + '</g>' : ''); }); return s;
  }
  function folders(w, t) { // the work directory, one row of folders for each run
    let s = ''; w.runs.slice(-4).forEach((q, j) => { const y = 46 + j * 66, mark = w.mark?.includes(q.name) && !q.gone, fade = q.gone ? (q.fade ? 1 - clamp(t / .8) : 0) : 1; s += x(20, y + 8, q.name, 18, q.gone ? M : W, 'start', mono); if (!q.dirs.length) s += x(270, y + 8, fa() ? 'چیز تازه‌ای نساخت' : 'nothing new to store', 18, M, 'start', fa() ? 'direction="rtl" style="text-anchor:end"' : ''); q.dirs.forEach((_, i) => { const a = 270 + i * 43; s += r(a, y - 14, 36, 28, 'none', 5, `stroke="var(--line)" stroke-width="2"`) + op(fade, line(`M${a} ${y - 14}h13l5 5h18v23h-36z`, mark ? O : G, mark ? 3 : 1) + `<path d="M${a} ${y - 14}h13l5 5h18v23h-36z" fill="${mark ? O : G}" opacity="${mark ? .95 : .85}"/>`); }); }); return s;
  }
  function remote(w, t) {
    const z = clamp(t / 1.2), e = z * z * (3 - 2 * z), tags = ['v1.1', 'v1.2', 'v1.3', 'master']; let s = r(24, 30, 210, 236, P, 16) + x(129, 62, 'GitHub', 22) + x(129, 88, 'nextflow-io/hello', 17, M, 'middle', mono) + r(406, 30, 210, 236, P, 16) + x(511, 62, fa() ? 'کامپیوتر تو' : 'your computer', 22);
    tags.forEach((q, i) => { const y = 108 + i * 38, on = q === (w.rev || 'master'); s += r(54, y, 150, 30, on ? G : D, 8) + x(129, y + 21, q, 18, on ? 'var(--on-gold)' : M, 'middle', mono); }); const y = 123 + tags.indexOf(w.rev || 'master') * 38; s += line(`M234 ${y}C310 ${y} 330 150 406 150`, P, 13) + line(`M234 ${y}C310 ${y} 330 150 406 150`, T, 3, `stroke-dasharray="2 13" stroke-dashoffset="${f(-t * 26)}"`);
    if (w.rev) { const a = mix(234, 440, e), b = mix(y, 150, e); s += r(a - 4, b - 17, 142, 34, G, 9) + x(a + 67, b + 7, w.rev, 18, 'var(--on-gold)', 'middle', mono + ' font-weight="700"'); ['Ciao', 'Hello', 'Bonjour', 'Hola'].forEach((q, i) => { if (t > 1.3 + i * .15) s += x(462 + (i % 2) * 98, 206 + Math.floor(i / 2) * 32, q, 19, T, 'middle', mono); }); } return s;
  }
  function links(kind, t) { // a copy, or only a pointer
    const gone = clamp((t - 1.6) / .8), real = kind === 'copy'; let s = r(24, 40, 250, 220, P, 16) + x(149, 74, 'work/', 22, W, 'middle', mono) + r(366, 40, 250, 220, P, 16) + x(491, 74, 'results/', 22, W, 'middle', mono), file = (a, b, col, o, dash) => op(o, `<path d="M${a} ${b}h52l20 20v66h-72z" fill="${dash ? 'none' : col}" stroke="${col}" stroke-width="3.5" ${dash ? 'stroke-dasharray="7 7"' : ''}/>` + x(a + 36, b + 58, 'Hello', 19, dash ? W : 'var(--on-color)', 'middle', mono));
    s += file(113, 112, T, 1 - gone) + (gone > .5 ? x(149, 240, fa() ? 'پاک شد' : 'cleaned', 20, O) : '') + file(455, 112, real ? T : gone > .6 ? O : G, 1, !real) + (real ? '' : line('M446 156H194', gone > .6 ? O : G, 4, 'stroke-dasharray="3 11"')) + x(491, 240, gone > .6 ? (real ? (fa() ? 'هنوز اینجاست' : 'still here') : (fa() ? 'به جایی نمی‌رسه' : 'points to nothing')) : (real ? (fa() ? 'یه نسخه واقعی' : 'a real copy') : (fa() ? 'فقط یه آدرس' : 'only a pointer')), 20, gone > .6 && !real ? O : W); return s;
  }

  /* ---------- Live code: words you can tap ---------- */
  // «name:one|two» in a listing is a word with choices. Lines that begin with > are the ones being explained.
  function code(b, src) {
    b.tok = {}; const rows = src.replace(/^\n/, '').split('\n'); let html = '';
    for (let q of rows) {
      const hot = q[0] === '>'; if (hot) q = ' ' + q.slice(1); const parts = q.slice(1).split(/(«[^»]*»)/); let s = '';
      for (const a of parts) { const m = a.match(/^«(\w+):([^»]*)»$/); if (m) { const list = m[2].split('|'), i = b.pick[b.id + m[1]] ?? 0; b.tok[m[1]] = i; s += `<button type="button" class="tok" data-tok="${m[1]}" data-n="${list.length}">${esc(list[i]) || '<i>+</i>'}</button>`; } else s += esc(a).replace(/(\/\/.*$)|(&quot;|"""|"[^"]*"|'[^']*')|\b(process|workflow|input|output|script|params|include|from|val|path|channel|main|publish|agent|profiles|container|conda|prompt|tools|model|record|test)\b/g, (z, c1, c2, c3) => c1 ? `<i>${c1}</i>` : c2 ? `<em>${c2}</em>` : `<b>${c3}</b>`); }
      html += `<span class="row${hot ? ' hot' : ''}">${s || ' '}</span>`;
    }
    b.code.innerHTML = html; const h = b.code.querySelector('.hot'); if (h) b.code.scrollTop = Math.max(0, h.offsetTop - b.code.clientHeight * .28); else b.code.scrollTop = 0;
  }

  /* ---------- The bench ---------- */
  const LABS = window.NF_LABS || {};
  // One bench beside all the steps, or on a small screen (FLOW) one for each step, right under its words
  let live = null; const build = () => { live?.abort(); live = new AbortController(); for (const box of benches) { box.querySelectorAll('.bench-view').forEach((e) => e.remove()); const steps = [...box.querySelectorAll('.step')]; if (window.FLOW.matches) steps.forEach((e) => { if (LABS[e.dataset.do]) bench(e, [e], true, live.signal); }); else bench(box, steps, false, live.signal); } };
  function bench(box, steps, inText, signal) {
    const view = document.createElement('div'); view.className = 'bench-view';
    view.innerHTML = `<svg viewBox="0 0 640 ${H}" role="img"></svg><div class="peek" hidden></div><div class="screen" dir="ltr"><pre class="code" tabindex="0" hidden></pre><div class="term"><div class="lines" tabindex="0" role="log" aria-live="off"></div><form><label><span>$</span><input type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="Command"></label><button type="submit" aria-label="Run">↵</button></form></div></div>`; box[inText ? 'append' : 'prepend'](view);
    const guide = window.caption(null), b = { svg: view.querySelector('svg'), peek: view.querySelector('.peek'), code: view.querySelector('.code'), term: view.querySelector('.term'), lines: view.querySelector('.lines'), input: view.querySelector('input'), form: view.querySelector('form'), pick: {}, tok: {}, w: world(), t: 0, end: 0, on: false, typed: '', st: -1 }; (inText ? view.lastChild : b.svg).after(guide.row);
    // what to take away from this lab, and the next step: beside the bench, or under the reading on a narrow screen
    const advice = document.createElement('div'); advice.className = 'advice'; advice.setAttribute('aria-live', 'polite');
    view.append(advice);
    const takeaway = (id) => { const q = window.NF_NEXT?.[id]; advice.innerHTML = q ? `<p lang="en">${q[0]}</p><p lang="fa">${q[1]}</p>` : ''; };
    let frame = 0, last = 0, type = null, seen = false;
    const draw = () => { b.svg.innerHTML = b.view === 'work' ? folders(b.w, b.t) : b.view === 'remote' ? remote(b.w, b.t) : b.view === 'links' ? links(b.kind, b.t) : b.run ? (b.view === 'time' ? times : flow)(b.run, b.res && !b.res.run ? 99 : b.t) : ''; };
    const print = () => {
      if (!b.res) return; const rows = [], add = (k, q) => rows.push(`<div class="${k}">${q === '' ? '&nbsp;' : esc(q)}</div>`); if (b.cmd) rows.push(`<div class="cmd">$ ${esc(b.cmd)}</div>`);
      if (b.res.run) { const run = b.res.run, t = b.t; add('head', 'N E X T F L O W  ~  version 26.10.9'); add('dim', `Launching \`${run.o.file}\` [${run.name}]`); if (t > .4) (b.res.extra || []).forEach((q) => add(...q));
        if (run.flat) run.tasks.forEach((k) => { if (t >= k.start) add('', `[${k.dir.slice(0, 9)}] ${k.cached ? 'Cached process ' : 'Submitted process'} > ${k.proc}${k.row >= 0 && run.rows > 1 ? ` (${k.row + 1})` : ''}`); });
        else run.o.procs.forEach((q) => { const all = run.tasks.filter((k) => k.proc === q), n = all.filter((k) => t >= k.end).length, cur = all.filter((k) => t >= k.start).pop(), cached = all.filter((k) => k.cached && t >= k.end).length; if (!all.length) return; add(n === all.length ? 'ok' : '', `[${cur ? cur.dir.slice(0, 9) : '-        '}] ${q.padEnd(16)} | ${n} of ${all.length}${cached ? `, cached: ${cached}` : ''}${n === all.length ? ' ✔' : ''}`); });
        if (t >= run.end - .3) { if (run.error) { add('bad', 'ERROR ~ Error executing process > ' + run.error.proc); run.error.text.split('\n').forEach((q) => add('bad', q)); } else { add('dim', `Outputs: ${run.root}/`); out(run.o).filter((q) => !/intermediates/.test(q) || run.o.procs.length < 4).forEach((q) => add('file', '  ' + q)); if (run.o.procs.length > 3) add('file', `  ${run.o.batch}/intermediates/ (${run.o.items.length * 2} files)`); if (run.report) add('file', `  ${run.report}-20261225.html`); } } }
      else b.res.text.forEach((q, i) => { if (!b.res.slow || b.t > i * .22) add(...q); });
      const html = rows.join(''); if (html !== b.html) { b.html = html; b.lines.innerHTML = html; b.lines.scrollTop = b.lines.scrollHeight; }
    };
    const tick = (now) => { frame = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; b.t = Math.min(b.end, b.t + dt); draw(); print(); if (b.t < b.end && seen) frame = requestAnimationFrame(tick); else if (b.t >= b.end && b.after) { b.after(); b.after = null; } };
    const play = (end) => { b.end = end; b.t = still ? end : 0; last = performance.now(); if (still) { draw(); print(); b.after?.(); b.after = null; } else if (!frame) frame = requestAnimationFrame(tick); };
    const shut = () => { b.peek.hidden = true; };
    const open = (k) => { if (!k) return; const w = k.words, script = { sayHello: `echo '${w[0]}' > '${w[0]}-output.txt'`, convertToUpper: `cat ${w[0]}-output.txt |\n  tr '[a-z]' '[A-Z]' > UPPER-${w[0]}-output.txt`, collectGreetings: `cat ${w.map((q) => `UPPER-${q}-output.txt`.replace(/UPPER-(.*?)-/, (z, q1) => `UPPER-${q1[0] + q1.slice(1).toLowerCase()}-`)).join(' ')} \\\n  > COLLECTED-${k.extra}-output.txt`, cowpy: `cat COLLECTED-output.txt |\n  cowpy -c "${k.extra}"`, countCells: `count_cells.py ${w[0]}.csv > ${w[0]}-counts.csv` }[k.proc] || b.run.o.scripts?.[k.proc]?.replaceAll('NAME', w[0]) || '…', result = k.bad ? '(nothing)' : k.proc === 'cowpy' ? art(w.map((q) => q.toUpperCase()), k.extra) : k.proc === 'collectGreetings' ? w.map((q) => q.toUpperCase()).join('\n') : k.proc === 'convertToUpper' ? w[0].toUpperCase() : w.join(', ');
      b.peek.innerHTML = `<button type="button" aria-label="${fa() ? 'بستن' : 'Close'}">×</button><p>work/${esc(k.dir)}</p><dl><dt>.command.sh</dt><dd>${esc(script)}</dd><dt>${fa() ? 'نتیجه' : 'result'}</dt><dd class="${k.proc === 'cowpy' ? 'art' : ''}">${esc(result)}</dd><dt>.exitcode</dt><dd>${k.bad ? (b.run.error?.code ?? (b.run.o.noTool ? 127 : 0)) : 0}</dd></dl>`; b.peek.hidden = false; };
    b.peek.addEventListener('click', shut); b.svg.addEventListener('click', (e) => { const g = e.target.closest('[data-task]'); if (g && b.run && b.t > .2) open(b.run.tasks[+g.dataset.task]); else shut(); });
    // own: the reader ran or changed it, so Mirza hears at the end how it went
    const told = () => dispatchEvent(new CustomEvent('mirza:feel', { detail: (b.res ? b.res.run?.error || b.res.text?.some((q) => q[0] === 'bad') : b.run?.error) ? 'fret' : 'glad' }));
    const enter = (raw, own) => { shut(); const res = command(b.w, raw); b.res = res; b.cmd = raw; b.html = null; if (res.run) b.run = res.run; if (res.view && res.view !== 'keep') b.view = res.view; b.say = res.say || null; guide.tell(null); b.after = () => { if (own) told(); guide.tell(b.say); if (res.peek) open(res.peek); }; play(res.run ? res.run.end : res.view === 'remote' ? 2.4 : res.slow ? 1.6 : .9); };
    b.form.addEventListener('submit', (e) => { e.preventDefault(); clearInterval(type); enter(b.input.value, true); if (matchMedia('(pointer: coarse)').matches) b.input.blur(); });
    const reload = (own) => { const o = b.lab.sim ? b.lab.sim(b.tok) : null; if (!o) return; b.say = o.say; shut(); guide.tell(null); if (o.links) { b.view = 'links'; b.kind = o.links; b.after = () => { if (own) told(); guide.tell(b.say); }; play(2.8); return; } b.view = 'flow'; if (o.again) { const was = plan({ salt: b.id, ...o }); o.cache = new Set(was.tasks.map((k) => k.key)); o.dirs = Object.fromEntries(was.tasks.map((k) => [k.key, k.dir])); } b.run = plan({ salt: b.id, ...o }); b.after = () => { if (own) told(); guide.tell(b.say); }; play(b.run.end); };
    b.code.addEventListener('click', (e) => { const q = e.target.closest('.tok'); if (!q) return; const k = b.id + q.dataset.tok; b.pick[k] = ((b.pick[k] ?? 0) + 1) % +q.dataset.n; const top = b.code.scrollTop; code(b, b.lab.code); b.code.scrollTop = top; b.code.querySelector(`[data-tok="${q.dataset.tok}"]`)?.focus({ preventScroll: true }); reload(true); });
    const show = (i) => {
      const lab = LABS[steps[i]?.dataset.do]; if (!lab) return; clearInterval(type); b.id = steps[i].dataset.do; b.lab = lab; takeaway(b.id); shut(); const isCode = !!lab.code; b.code.hidden = !isCode; b.term.hidden = isCode; guide.tell(null); b.res = null; b.run = null; b.html = null;
      if (isCode) { code(b, lab.code); reload(); return; }
      b.w = world(); for (const q of lab.seed || []) command(b.w, q); b.view = lab.view || 'flow'; b.run = b.w.last || null; b.t = b.end = b.run ? b.run.end : 0; if (lab.view === 'work') b.t = 9; b.lines.innerHTML = ''; b.w.mark = null; for (const q of lab.seed || []) if (/-n$/.test(q)) command(b.w, q); draw();
      if (still) { b.input.value = lab.cmd; enter(lab.cmd); return; } let n = 0; b.input.value = ''; type = setInterval(() => { n += 2; b.input.value = lab.cmd.slice(0, n); b.input.scrollLeft = 9999; if (n >= lab.cmd.length) { clearInterval(type); setTimeout(() => { if (b.lab === lab && b.input.value === lab.cmd) enter(lab.cmd); }, 260); } }, 22);
    };
    let queued = false; const follow = () => { queued = false; const q = (inText ? view : box).getBoundingClientRect(), was = seen; seen = q.bottom > 0 && q.top < innerHeight * (inText ? .7 : 1); if (!seen) return; if (!was && !frame && b.t < b.end) { last = performance.now(); frame = requestAnimationFrame(tick); } const i = window.readingStep(steps); if (i !== b.st) { b.st = i; steps.forEach((e, n) => e.classList.toggle('now', n === i)); show(i); } };
    const soon = () => { if (!queued) { queued = true; requestAnimationFrame(follow); } }; addEventListener('scroll', soon, { passive: true, signal }); addEventListener('resize', soon, { signal }); addEventListener('patoq:change', () => { soon(); if (b.st >= 0) { draw(); if (b.t >= b.end) guide.tell(b.say); shut(); } }, { signal }); follow();
  }
  build(); window.FLOW.addEventListener('change', build);
})();
