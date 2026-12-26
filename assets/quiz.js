// Three short questions for every lesson. The answer is always in the part that the question names.
// QUIZ['page'] = [[part of the page, 'English question', [right, wrong, wrong], 'سوال فارسی', [درست، غلط، غلط]], …]
// Mirza asks them at the end of a page (one seal for three right answers) and between two levels of his game.
window.QUIZ = {
  prerequisites: [
    ['first-pattern', 'You cannot read a script yet. What do you look for first?', ['A word that comes back', 'The longest line', 'The prettiest sign'], 'هنوز خط رو بلد نیستی. اول دنبال چی می‌گردی؟', ['کلمه‌ای که تکرار می‌شه', 'بلندترین خط', 'قشنگ‌ترین نشونه']],
    ['pattern-in-dna', 'A short DNA word comes back three times. What is that?', ['A clue, not a proof', 'Proof of a gene', 'Always a machine error'], 'یه کلمه کوتاه دی‌ان‌ای سه بار تکرار شده. این یعنی چی؟', ['یه سرنخ، نه اثبات', 'حتما یه ژن اونجاست', 'همیشه خطای دستگاهه']],
    ['your-place', 'Where does one hour of reading help you most?', ['The corner farthest from you', 'The corner you already know', 'It makes no difference'], 'یه ساعت خوندن کجا بیشتر از همه کمکت می‌کنه؟', ['گوشه‌ای که ازت دورتره', 'گوشه‌ای که بلدی', 'فرقی نداره']]],
  terminal: [
    ["look-inside", "A FASTQ file has 400 lines. How many reads is that?", ["100", "400", "200"], "یه فایل FASTQ چهارصد خط داره. چند تا خوانش می‌شه؟", ["۱۰۰", "۴۰۰", "۲۰۰"]],
    ["keep-the-answer", "You type: echo hi > notes.txt. What happens to the old notes?", ["They are gone", "They stay, hi comes after them", "The shell asks you first"], "می‌نویسی echo hi > notes.txt. سر یادداشت‌های قبلی چی میاد؟", ["پاک می‌شن", "می‌مونن و hi بعدشون میاد", "شل اول می‌پرسه"]],
    ["join-tools", "Why does sort stand before uniq -c?", ["uniq only compares neighbours", "sort makes it faster", "uniq cannot read files"], "چرا قبل از uniq -c یه sort می‌ذاریم؟", ["uniq فقط همسایه‌ها رو مقایسه می‌کنه", "sort سریع‌ترش می‌کنه", "uniq فایل نمی‌خونه"]],
  ],
  'git-github': [
    ["go-back", "You wrote for an hour, saved nothing in Git, then typed git restore. Where is the text?", ["Gone for good", "In git log", "On GitHub"], "یه ساعت نوشتی، توی گیت ثبت نکردی، بعد git restore زدی. متن کجاست؟", ["برای همیشه رفت", "توی git log", "توی گیت‌هاب"]],
    ["leave-things-out", "You committed a password, then deleted the file. Is it safe now?", ["No, it is still in the history", "Yes, the file is gone", "Yes, after git push"], "رمز رو ثبت کردی و بعد فایل رو پاک کردی. حالا امنه؟", ["نه، هنوز توی تاریخچه‌ست", "آره، فایل رفته", "آره، بعد از git push"]],
    ["two-stories", "Git reports a conflict. What is your job?", ["Write the correct text and remove the marks", "Delete the repository", "Push with --force"], "گیت می‌گه تداخل داریم. کار تو چیه؟", ["متن درست رو بنویسی و علامت‌ها رو پاک کنی", "مخزن رو پاک کنی", "با --force بفرستی"]],
  ],
  'conda-docker': [
    ["walk-in", "You installed samtools in the room align. The terminal says command not found. Why?", ["The room is not active", "samtools is broken", "You need Docker"], "samtools رو توی اتاق align نصب کردی ولی ترمینال می‌گه پیدا نشد. چرا؟", ["اتاق فعال نیست", "samtools خرابه", "داکر لازمه"]],
    ["first-box", "What is the difference between an image and a container?", ["The image is stored, the container runs", "They are the same", "The container is stored, the image runs"], "فرق ایمیج و کانتینر چیه؟", ["ایمیج انبار شده، کانتینر در حال اجراست", "هیچ فرقی ندارن", "کانتینر انبار شده، ایمیج در حال اجراست"]],
    ["lend-a-folder", "A container cannot find your file. What did you forget?", ["To lend it the folder with -v", "To restart the computer", "To rename the file"], "کانتینر فایلت رو پیدا نمی‌کنه. چی یادت رفته؟", ["پوشه رو با -v بهش قرض بدی", "کامپیوتر رو دوباره روشن کنی", "اسم فایل رو عوض کنی"]],
  ],
  biology_fundamentals: [
    ['gene-expression', 'The cell makes many RNA copies of a gene. What happens to the DNA there?', ['It stays as it was', 'It is used up', 'It turns into protein'], 'سلول از یه ژن کلی نسخه آران‌ای می‌سازه. سر دی‌ان‌ای اونجا چی میاد؟', ['همون‌طور می‌مونه', 'مصرف می‌شه', 'به پروتئین تبدیل می‌شه']],
    ['from-letters-to-protein', 'How many RNA letters choose one block of a protein?', ['Three', 'One', 'Twenty'], 'چند حرف آران‌ای یه بلوک پروتئین رو انتخاب می‌کنن؟', ['سه تا', 'یکی', 'بیست تا']],
    ['one-genome-many-cells', 'Why is a nerve cell not a muscle cell?', ['It uses other genes', 'It has other genes', 'It has no DNA'], 'چرا سلول عصبی با سلول ماهیچه فرق داره؟', ['ژن‌های دیگه‌ای رو به کار می‌گیره', 'ژن‌های دیگه‌ای داره', 'دی‌ان‌ای نداره']]],
  'omics-data': [
    ['genomics', 'One read shows a different letter. How do you find out if it is real?', ['See if other reads show it too', 'Trust it, machines are exact', 'Delete the read'], 'توی یه خوانش، یه حرف فرق داره. از کجا بفهمی واقعیه؟', ['ببین بقیه خوانش‌ها هم نشونش می‌دن یا نه', 'قبولش کن، دستگاه دقیقه', 'اون خوانش رو پاک کن']],
    ['epigenomics', 'A gene sits in tightly packed DNA. What do you expect?', ['Few copies of it', 'Many copies of it', 'The gene is lost'], 'یه ژن توی دی‌ان‌ای فشرده گیر کرده. انتظار چی داری؟', ['نسخه کمی ازش ساخته بشه', 'نسخه زیادی ازش ساخته بشه', 'ژن از بین رفته باشه']],
    ['metagenomics', 'The share of a microbe went down. Did it really shrink?', ['Not always, another one may have grown', 'Yes, always', 'Shares never change'], 'سهم یه میکروب کم شده. واقعا خودش هم کم شده؟', ['نه لزوما، شاید یکی دیگه زیاد شده', 'آره، همیشه', 'سهم‌ها هیچ‌وقت عوض نمی‌شن']]],
  mathematics_fundamentals: [
    ['uncertainty', 'You weigh the same thing more times. What gets better?', ['How well you know the average', 'The scale itself', 'Every single reading'], 'یه چیز رو دفعه‌های بیشتری وزن می‌کنی. چی بهتر می‌شه؟', ['میانگین رو دقیق‌تر می‌دونی', 'خود ترازو', 'تک‌تک عددها']],
    ['signal-and-noise', 'Two averages stay the same, but the dots spread out. What now?', ['The difference is harder to believe', 'The difference is bigger', 'Nothing changes'], 'دو تا میانگین همونن، ولی نقطه‌ها پخش‌تر شدن. حالا چی؟', ['فرقشون رو سخت‌تر می‌شه باور کرد', 'فرقشون بزرگ‌تر شد', 'هیچی عوض نشد']],
    ['many-tests', 'You test 20,000 genes and nothing is really different. What will you see?', ['Many false alarms', 'No hits at all', 'Exactly one hit'], '۲۰ هزار ژن رو آزمون می‌کنی و هیچ فرق واقعی‌ای نیست. چی می‌بینی؟', ['کلی هشدار اشتباه', 'هیچی', 'دقیقا یه مورد']]],
  computer_science_fundamentals: [
    ['search', 'A sorted list has 1,024 names. How many questions find one, if each halves the list?', ['Ten', '512', '1,024'], 'یه فهرست مرتب ۱۰۲۴ اسم داره. اگه هر سوال نصفش کنه، چند سوال لازمه؟', ['ده تا', '۵۱۲ تا', '۱۰۲۴ تا']],
    ['algorithm', 'What makes a good step in an algorithm?', ['It can be read in only one way', 'It is written in English', 'It is as short as possible'], 'یه قدم خوب توی الگوریتم چه ویژگی‌ای داره؟', ['فقط یه جور می‌شه فهمیدش', 'به انگلیسی نوشته شده', 'تا جای ممکن کوتاهه']],
    ['git', 'You want to try a wild idea safely. What do you use in Git?', ['A branch', 'A new computer', 'The delete key'], 'می‌خوای یه ایده عجیب رو بی‌خطر امتحان کنی. توی گیت سراغ چی می‌ری؟', ['یه شاخه', 'یه کامپیوتر دیگه', 'دکمه پاک کردن']]],
  'integrated-platforms': [
    ['devops-for-bioinformatics', 'Same data, same code, two answers. What is the usual suspect?', ['Different versions of the tools', 'A tired computer', 'The colour of the plot'], 'داده همون، کد همون، ولی دو تا جواب. اول به چی شک می‌کنی؟', ['نسخه‌های متفاوت ابزارها', 'خستگی کامپیوتر', 'رنگ نمودار']],
    ['high-performance-computing-hpc', 'Twelve workers did not finish twelve times faster. Why?', ['Some work cannot be split', 'They were lazy', 'Twelve is an unlucky number'], 'دوازده تا کارگر کار رو دوازده برابر سریع‌تر تموم نکردن. چرا؟', ['بعضی کارها رو نمی‌شه تقسیم کرد', 'تنبلی کردن', 'دوازده عدد بدشانسیه']],
    ['data-visualization-techniques', 'Two bars look very different. What do you check first?', ['Where the axis starts', 'The font', 'Who drew it'], 'دو تا ستون خیلی با هم فرق دارن. اول چی رو نگاه می‌کنی؟', ['محور از چند شروع شده', 'قلم نوشته‌ها', 'کی کشیدتش']]],
  'nextflow-intro': [
    ['orchestration', 'Who does the analysis when you use Nextflow?', ['Your own tools', 'Nextflow itself', 'Nobody'], 'وقتی با نکست فلو کار می‌کنی، تحلیل رو کی انجام می‌ده؟', ['ابزارهای خودت', 'خود نکست فلو', 'هیچ‌کس']],
    ['the-old-pain', 'Step nine failed and you fixed it. Which word saves the first eight?', ['-resume', '-restart', '-hurry'], 'قدم نهم خراب شد و درستش کردی. کدوم کلمه هشت قدم اول رو نجات می‌ده؟', ['-resume', '-restart', '-hurry']],
    ['five-words', 'What is a channel?', ['The road between two steps', 'A step', 'A video page'], 'کانال توی نکست فلو یعنی چی؟', ['راه بین دو قدم', 'خود یه قدم', 'یه صفحه ویدیو']]],
  'nextflow-run': [
    ['work-folder', 'A task failed. Where do you look first?', ['In its own work folder', 'In the results folder', 'On the internet'], 'یه کار خراب شده. اول کجا رو نگاه می‌کنی؟', ['پوشه کار خودش', 'پوشه نتیجه‌ها', 'اینترنت']],
    ['resume', 'Three greetings were done, then you added two. With -resume, how many run?', ['Two', 'Five', 'None'], 'سه تا سلام انجام شده بود و دو تا اضافه کردی. با -resume چند تا اجرا می‌شه؟', ['دو تا', 'پنج تا', 'هیچی']],
    ['pin-a-version', 'Why do you write -r v1.3?', ['To get the same code next year', 'To run faster', 'To save disk space'], 'چرا می‌نویسیم -r v1.3؟', ['که سال بعد هم همون کد رو بگیریم', 'که سریع‌تر اجرا بشه', 'که جا کمتر بگیره']]],
  'nextflow-build': [
    ['open-the-packet', 'Your whole list went in as one thing. What opens the packet?', ['flatten', 'collect', 'publish'], 'کل فهرستت یه‌جا رفت تو. چی بسته رو باز می‌کنه؟', ['flatten', 'collect', 'publish']],
    ['wait-for-all', 'A step needs all the results at once. What do you add?', ['collect()', 'flatten()', 'view()'], 'یه قدم همه نتیجه‌ها رو با هم می‌خواد. چی اضافه می‌کنی؟', ['collect()', 'flatten()', 'view()']],
    ['command-not-found', 'Error 127. What does it usually mean?', ['The tool is not there', 'The disk is full', 'It took too long'], 'خطای ۱۲۷ معمولا یعنی چی؟', ['ابزار اونجا نیست', 'دیسک پره', 'زیادی طول کشیده']]],
  'nextflow-real': [
    ['samplesheet', 'Two rows of the samplesheet have the same sample name. What happens?', ['They count as one sample', 'The second row is ignored', 'The names are fixed for you'], 'دو ردیف جدول نمونه‌ها یه اسم دارن. چی می‌شه؟', ['یه نمونه حساب می‌شن', 'ردیف دوم نادیده گرفته می‌شه', 'اسم‌ها خودشون درست می‌شن']],
    ['test-profile', 'Before your own data, what do you run?', ['Their small test data', 'All your samples at once', 'Nothing'], 'قبل از داده خودت چی رو اجرا می‌کنی؟', ['داده کوچیک آزمایشی خودشون', 'همه نمونه‌هات رو یه‌جا', 'هیچی']],
    ['nf-test', 'What is a good question for a test?', ['One whose answer you know', 'The hardest one', 'One nobody has asked'], 'برای یه آزمون، کدوم سوال خوبه؟', ['سوالی که جوابش رو می‌دونی', 'سخت‌ترین سوال', 'سوالی که کسی نپرسیده']]],
  'spatial-intro': [
    ['why-space', 'You pull a tissue apart to count its cells. What is lost?', ['Who sat beside whom', 'How many cells of each kind', 'All of the genes'], 'بافت رو از هم باز می‌کنی تا سلول‌هاش رو بشماری. چی از دست می‌ره؟', ['اینکه کی کنار کی بود', 'تعداد هر نوع سلول', 'همه ژن‌ها']],
    ['two-families', 'You do not know yet which genes matter. Which family do you start with?', ['Read the address, look at almost every gene', 'Photograph a short list of genes', 'Neither works'], 'هنوز نمی‌دونی کدوم ژن‌ها مهمن. با کدوم خانواده شروع می‌کنی؟', ['آدرس رو بخون و تقریبا همه ژن‌ها رو ببین', 'از یه فهرست کوتاه عکس بگیر', 'هیچ‌کدوم']],
    ['tile-borders', 'A cell sits on the border of two tiles. What can go wrong?', ['It is counted twice', 'It changes its type', 'It dies'], 'یه سلول لب مرز دو تا کاشیه. چه مشکلی ممکنه پیش بیاد؟', ['دو بار شمرده بشه', 'نوعش عوض بشه', 'بمیره']]],
  'spatial-python': [
    ['near-is-not-contact', 'Two cells are side by side. What do you know?', ['Only that they are close', 'That they are talking', 'That they are the same type'], 'دو تا سلول کنار همن. چی رو می‌دونی؟', ['فقط اینکه نزدیکن', 'اینکه با هم حرف می‌زنن', 'اینکه از یه نوعن']],
    ['lab', 'When do you choose the distance for a neighbour?', ['Before you look at the result', 'After you find a nice result', 'You never choose it'], 'فاصله همسایگی رو کی انتخاب می‌کنی؟', ['قبل از دیدن نتیجه', 'بعد از پیدا کردن یه نتیجه قشنگ', 'هیچ‌وقت انتخابش نمی‌کنی']],
    ['cells-or-animals', 'Three mice, ten thousand cells from each. How many independent samples?', ['Three', 'Thirty thousand', 'Ten thousand'], 'سه تا موش، از هر کدوم ده هزار سلول. چند نمونه مستقل داری؟', ['سه تا', 'سی هزار تا', 'ده هزار تا']]],
  'modeling-simulation': [
    ['systems-biology', 'A gene slows itself down, but the news arrives late. What can you see?', ['Waves, up and down', 'A flat line at once', 'Nothing at all'], 'یه ژن خودش رو کند می‌کنه، ولی خبر دیر می‌رسه. چی ممکنه ببینی؟', ['موج، بالا و پایین', 'همون اول یه خط صاف', 'هیچی']],
    ['computational-pharmacology-and-drug-design', 'Where does a drug molecule like to stay in the pocket?', ['Where the energy is lowest', 'As deep as it can be pushed', 'Far outside'], 'مولکول دارو کجای جیب پروتئین دوست داره بمونه؟', ['جایی که انرژی از همه کمتره', 'تا جایی که بشه هلش داد تو', 'خیلی دورتر']],
    ['mathematical-modeling-of-biological-systems', 'Each ill person infects fewer than one other. What happens?', ['The disease fades away', 'It grows forever', 'It stays the same'], 'هر بیمار کمتر از یه نفر دیگه رو مبتلا می‌کنه. چی می‌شه؟', ['بیماری کم‌کم تموم می‌شه', 'همیشه بیشتر می‌شه', 'همون‌قدر می‌مونه']]],
  'specialized-topics': [
    ['genetic-engineering', 'The CRISPR guide matches. What else must be there for Cas9 to cut?', ['The letters GG right beside it', 'A second guide', 'A whole new genome'], 'راهنمای کریسپر جور شد. پروتئین Cas9 برای بریدن دیگه چی لازم داره؟', ['حرف‌های GG درست کنارش', 'یه راهنمای دوم', 'یه ژنوم تازه']],
    ['artificial-intelligence', 'A model touches every dot it has seen but fails on new ones. What did it do?', ['It memorised', 'It learned well', 'It asked for help'], 'مدلی همه نقطه‌های دیده‌شده رو درست می‌گه ولی روی نقطه‌های تازه خراب می‌کنه. چی کار کرده؟', ['حفظ کرده', 'خوب یاد گرفته', 'کمک خواسته']],
    ['clinical-bioinformatics', 'A good test, a very rare disease, a positive result. What is likely?', ['It may well be a false alarm', 'You are surely ill', 'The test is useless'], 'آزمایش خوب، بیماری خیلی کمیاب، جواب مثبت. چی محتمله؟', ['شاید هشدار اشتباه باشه', 'حتما بیماری', 'آزمایش به درد نمی‌خوره']]],
  'optimal-transport': [
    ['the-cheapest-plan', 'What does optimal transport look for?', ['The cheapest plan that serves everybody', 'The fastest cell', 'The shortest single road'], 'انتقال بهینه دنبال چیه؟', ['ارزون‌ترین طرحی که به همه برسه', 'سریع‌ترین سلول', 'کوتاه‌ترین راه تکی']],
    ['cells-on-two-days', 'Why can you not follow the same cell from Monday to Friday?', ['Measuring it destroyed it', 'It was too fast', 'Cells do not live on Fridays'], 'چرا نمی‌تونی یه سلول رو از دوشنبه تا جمعه دنبال کنی؟', ['اندازه‌گیری از بین بردش', 'زیادی سریع بود', 'سلول‌ها جمعه‌ها تعطیلن']],
    ['cells-divide', 'One group divided, but you did not tell the plan. What happens?', ['It invents a change', 'It refuses to run', 'It finds the birth itself'], 'یه گروه تقسیم شده، ولی به طرح نگفتی. چی می‌شه؟', ['یه تغییر از خودش می‌سازه', 'اجرا نمی‌شه', 'خودش تولد رو پیدا می‌کنه']]],
  'research-directions': [
    ['check-ai', 'Two donors gave 100 and 900 cells. How many independent donors?', ['Two', '1,000', '900'], 'دو تا اهداکننده ۱۰۰ و ۹۰۰ سلول دادن. چند اهداکننده مستقل داری؟', ['دو تا', 'هزار تا', '۹۰۰ تا']],
    ['the-lazy-guess', 'A clever model scores high. What do you compare it with?', ['A simple, lazy guess', 'Its own old score', 'Its price'], 'یه مدل باهوش نمره بالا گرفته. با چی مقایسه‌اش می‌کنی؟', ['یه حدس ساده و تنبل', 'نمره قبلی خودش', 'قیمتش']],
    ['habits', 'You have an explanation you like. What next?', ['Write down a second one', 'Publish it', 'Stop measuring'], 'یه توضیح پیدا کردی که دوستش داری. بعدش چی؟', ['یه توضیح دوم هم بنویس', 'منتشرش کن', 'دیگه اندازه نگیر']]],
};
