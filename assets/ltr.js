// A small screen: a phone, a tablet held upright, or a phone on its side. There nothing stays pinned, every picture and terminal stands
// with its own words. book.css has the same line in its @media rules. The scripts of the pages read it from here.
window.FLOW = window.matchMedia?.('(max-width: 899px), (max-height: 560px)') || { matches: false };
// Formulas and commands keep their left-to-right order inside a Persian sentence.
// Used by the briefings, the quizzes, the transport lesson and the downloads. Loaded first, in assets/book-head.html
window.keepLatin = (text) => String(text)
  .replace(/(?<![\w-])--?[a-zA-Z][\w-]*(?: tux)?|(?<!\w)\.[a-z]+(?:\.sh|\(\))?|\w+\(\)/g, '\u2066$&\u2069') // -resume, .collect(), view()
  .replace(/[^\s«»؟،؛\u0600-\u066a\u066c-\u06ef\u06fa-\u06ff\u2066\u2069]*[=≤≈+×^√−][^\s«»؟،؛\u0600-\u066a\u066c-\u06ef\u06fa-\u06ff\u2066\u2069]*(?: ?[a-zA-Z]+\([^\s]*(?: \w+\([^\s]*)*)?/g, (run) => { const [, body, tail] = run.match(/^(.*?)([.:,]*)$/); return body.length > 1 ? `\u2066${body}\u2069${tail}` : run; }); // T#μ=ν, (3+5)/2=4
