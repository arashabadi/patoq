// The map reflects the current reading position. It keeps no record of progress.
addEventListener('DOMContentLoaded', () => {
  const map = document.querySelector('.road-map');
  if (!map) return;
  // The explicit page in the link disambiguates Quarto's other #road. Keep a click on this page in place.
  for (const link of document.querySelectorAll('#home a[href="index.html#road"]')) {
    link.addEventListener('click', (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash === '#road') document.getElementById('road').scrollIntoView();
      else location.hash = '#road';
    });
  }
  const links = [...map.querySelectorAll('a[href^="#"]')];
  const targets = links.map((link) => document.getElementById(link.hash.slice(1)));
  const detour = document.getElementById('spatial-route');
  const spatial = document.getElementById('where-in-tissue');
  const openSpatial = () => {
    if (location.hash === '#where-in-tissue' && spatial) spatial.open = true;
  };
  addEventListener('hashchange', openSpatial);
  openSpatial();

  if (!('IntersectionObserver' in window)) return;
  let observer;
  const visible = new Set();
  function mark(entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    let active = -1;
    targets.forEach((target, index) => {
      if (visible.has(target)) active = index;
    });
    if (active === -1 && visible.has(detour)) active = 1;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
  }
  function watch() {
    observer?.disconnect();
    visible.clear();
    const top = Math.round(innerHeight * .23);
    const bottom = Math.round(innerHeight * .51);
    observer = new IntersectionObserver(mark, { rootMargin: '-' + top + 'px 0px -' + bottom + 'px 0px' });
    for (const target of [...targets, detour]) if (target) observer.observe(target);
  }
  addEventListener('resize', watch, { passive: true });
  watch();
});
