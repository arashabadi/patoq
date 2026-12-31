// A small screen: a phone, a tablet held upright, or a phone on its side. There nothing stays pinned, every picture and terminal stands
// with its own words. book.css has the same line in its @media rules. The scripts of the pages read it from here.
window.FLOW = window.matchMedia?.('(max-width: 899px), (max-height: 560px)') || { matches: false };
// The first page has a strip and a line of its own. The styles ask for this class: a browser from before 2022 does not know :has()
if (typeof location !== 'undefined' && /\/(index\.html)?$/.test(location.pathname)) document.documentElement.classList.add('at-home');
// Formulas and commands keep their left-to-right order inside a Persian sentence.
// Used by the briefings, the quizzes, the transport lesson and the downloads. Loaded first, in site/book-head.html
window.keepLatin = (text) => String(text)
  .replace(/(?<![\w-])--?[a-zA-Z][\w-]*(?: tux)?|(?<!\w)\.[a-z]+(?:\.sh|\(\))?|\w+\(\)/g, '\u2066$&\u2069') // -resume, .collect(), view()
  .replace(/[^\s«»؟،؛\u0600-\u066a\u066c-\u06ef\u06fa-\u06ff\u2066\u2069]*[=≤≈+×^√−][^\s«»؟،؛\u0600-\u066a\u066c-\u06ef\u06fa-\u06ff\u2066\u2069]*(?: ?[a-zA-Z]+\([^\s]*(?: \w+\([^\s]*)*)?/g, (run) => { const [, body, tail] = run.match(/^(.*?)([.:,]*)$/); return body.length > 1 ? `\u2066${body}\u2069${tail}` : run; }); // T#μ=ν, (3+5)/2=4

// Mirza, drawn once for the whole book: on his line (mirza.js), in his notes, and beside the code he explains (lesson.js, code.js)
window.MIRZA_WALKING = `<svg viewBox="0 0 44 50" aria-hidden="true"><g class="body"><g stroke="currentColor" stroke-width="3.6" stroke-linecap="round" fill="none"><path class="leg"/><path class="leg"/></g><path d="M22 12V6" stroke="currentColor" stroke-width="2.2"/><circle cx="22" cy="4.4" r="3" fill="currentColor"/><rect x="7" y="11" width="30" height="26" rx="7" fill="var(--mirza)"/><rect x="11.5" y="14.5" width="21" height="10.5" rx="5.25" fill="#10171c"/><g class="eyes" fill="#f4efe6"><rect x="17.6" y="17.2" width="2.9" height="5.2" rx="1.45"/><rect x="25.5" y="17.2" width="2.9" height="5.2" rx="1.45"/></g><g class="vr"><rect x="8.6" y="13.2" width="26.8" height="12.6" rx="5" fill="#20262b" stroke="#f4efe6" stroke-width="1.8"/><path d="M12.6 17.2h10" stroke="#69d3cb" stroke-width="2" stroke-linecap="round"/></g><path class="lip" d="M22 27.2C18.5 24.6 13.5 26.4 11 29.6 9 32.2 5.4 32.4 3 30.4 4.4 35.6 9.6 37.2 14 35.8 17.4 34.8 20.4 33 22 31 23.6 33 26.6 34.8 30 35.8 34.4 37.2 39.6 35.6 41 30.4 38.6 32.4 35 32.2 33 29.6 30.5 26.4 25.5 24.6 22 27.2Z" fill="#f4efe6" stroke="#10171c" stroke-width=".8"/></g></svg>`;
window.MIRZA_STANDING = window.MIRZA_WALKING.replace(/<path class="leg"\/><path class="leg"\/>/, '<path d="M16.5 34V47.4M27.5 34V47.4"/>');
