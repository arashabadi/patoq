// The photograph of the four readers, on the page About. The picture itself opens nothing. Only its button opens the film
addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.gather'); if (!root) return; const dialog = document.querySelector('.media-view'), film = dialog.querySelector('.film');
  root.querySelector('.watch').onclick = () => {
    const frame = document.createElement('iframe'); frame.title = window.patoq.lang === 'fa' ? 'تخت جمشید' : 'Persepolis'; dialog.setAttribute('aria-label', frame.title);
    frame.src = 'https://www.youtube-nocookie.com/embed/DYM3PSwpELw?autoplay=1'; frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; frame.referrerPolicy = 'strict-origin-when-cross-origin';
    film.replaceChildren(frame); dialog.showModal(); dialog.querySelector('form button').focus();
  };
  dialog.onclose = () => film.replaceChildren(); dialog.onclick = (event) => { if (event.target === dialog) dialog.close(); };
});
