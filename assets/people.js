// The contributors as GitHub lists them. Names written in the page stay if GitHub does not answer; new people are added after them.
(() => {
  const list = document.querySelector('.makers, .people'); if (!list) return; const full = list.classList.contains('people');
  fetch('https://api.github.com/repos/arashabadi/patoq/contributors?per_page=50').then((r) => r.ok ? r.json() : []).then((all) => {
    for (const p of all) {
      if (p.type !== 'User' || !/^[\w-]+$/.test(p.login) || document.getElementById(p.login)) continue;
      const box = document.createElement(full ? 'section' : 'li'), name = document.createElement(full ? 'h2' : 'b'), a = document.createElement('a'); box.id = p.login; name.textContent = p.login; a.href = 'https://github.com/' + p.login;
      if (full) { const line = document.createElement('p'); a.textContent = 'github.com/' + p.login; line.append(a); box.className = 'person'; box.append(name, line); } else { a.href = 'contributors.html#' + p.login; a.append(name); box.append(a); }
      list.append(box);
    }
    dispatchEvent(new Event('resize'));
  }).catch(() => {});
})();
