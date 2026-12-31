// The form of the page “Write to us”. It writes nothing and sends nothing: it opens GitHub with a note that is ready to send.
//   write-to-us.html?kind=ask|idea|fix&from=python.html   opens it with the right kind and the right page. Every link of the book uses this.
addEventListener('DOMContentLoaded', () => {
  'use strict';
  const form = document.querySelector('.tell'); if (!form) return;
  const fa = () => document.documentElement.lang === 'fa', $ = (n) => form.querySelector(`[name="${n}"]`), go = form.querySelector('.lb-enter'), asked = new URLSearchParams(location.search);
  const KINDS = { // the word in the title, then what the two fields ask for
    ask: [['Question', 'سوال'], ['What do you want to know?', 'چی می‌خوای بدونی؟'], ['What did you read or try already? You may leave this empty.', 'تا حالا چی خوندی یا امتحان کردی؟ می‌تونی خالی بذاری.'], ['Tried', 'امتحان کردم']],
    idea: [['Idea', 'پیشنهاد'], ['What is your idea?', 'پیشنهادت چیه؟'], ['A link, a paper or an example? You may leave this empty.', 'لینک، مقاله یا نمونه‌ای داری؟ می‌تونی خالی بذاری.'], ['Link or example', 'لینک یا نمونه']],
    fix: [['Correction', 'اصلاح'], ['What did you see, and what did you expect?', 'چی دیدی، و منتظر چی بودی؟'], ['How should it be? You may leave this empty.', 'باید چطور باشه؟ می‌تونی خالی بذاری.'], ['Better', 'بهتر']],
  };
  const type = asked.get('kind');
  if (Object.prototype.hasOwnProperty.call(KINDS, type)) form.querySelector('[name="kind"][value="' + type + '"]').checked = true;
  const section = asked.get('section') || '';
  const from = asked.get('from');
  const kind = () => KINDS[form.querySelector('[name="kind"]:checked').value];
  function names() { const at = $('page').value || asked.get('from') || 'index.html', all = window.patoq.PAGES; $('page').replaceChildren(...all.map((q) => new Option(q[fa() ? 2 : 1], q[0]))); $('page').value = all.some((q) => q[0] === at) ? at : 'index.html'; build(); }
  function build() {
    const L = fa() ? 1 : 0, [word, what_, more_, head] = kind(), page = window.patoq.PAGES.find((q) => q[0] === $('page').value), what = $('what').value.trim(), more = $('more').value.trim();
    form.querySelector('[data-for="what"]').textContent = what_[L]; form.querySelector('[data-for="more"]').textContent = more_[L];
    const anchor = page[0] === from && /^[a-z][a-z0-9-]*$/.test(section) ? '#' + section : '';
    const title = `${word[L]}, ${page[L ? 2 : 1]}: ${(what || '…').split('\n')[0].slice(0, 70)}`, body = `**${L ? 'کجا' : 'Where'}**\nhttps://arashabadi.github.io/patoq/${L ? 'fa' : 'en'}/${page[0]}${anchor}\n\n**${what_[L]}**\n${what || '…'}\n${more ? `\n**${head[L]}**\n${more}\n` : ''}`;
    go.href = `https://github.com/arashabadi/patoq/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }
  form.addEventListener('input', build); form.addEventListener('submit', (e) => e.preventDefault()); addEventListener('patoq:change', names); names();
});
