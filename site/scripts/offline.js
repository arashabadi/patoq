// The copy of the book on this device: fill the shelf, keep it fresh, take it away. sw.js hands it out when there is no internet.
// The list of files, with a fingerprint for each, is offline.json. tools/downloads.ts writes it. news() only looks whether there is a newer version. fill() brings it, only when the reader asks: only what changed, and it goes on the shelf only when all of it has arrived.
(() => {
  'use strict';
  const KEY = 'patoq-offline', SHELF = 'patoq-book', HOME = new URL(window.PATOQ_ROOT || './', location.href).href, LIST = HOME + 'kept.json', can = 'serviceWorker' in navigator && 'caches' in window && location.protocol !== 'file:';
  const kept = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const look = async () => { // the list of today, the shelf, its own list, and what is different
    const now = await fetch(HOME + 'offline.json?fresh', { cache: 'no-store' }).then((r) => { if (!r.ok) throw 0; return r.json(); }), shelf = await caches.open(SHELF), old = await shelf.match(LIST).then((r) => r ? r.json() : { files: {} });
    return { now, shelf, old, want: Object.entries(now.files).filter(([name, [mark]]) => old.files[name]?.[0] !== mark) };
  };
  // null: nothing is kept, or it is the newest. Otherwise the new version and how much there is to bring
  async function news() {
    const { now, old, want } = await look(); if (!old.version) return null; if (!kept()) try { localStorage.setItem(KEY, old.version); } catch { /* storage is off */ }
    return now.version === old.version ? null : { version: now.version, mb: Math.max(.1, Math.round(want.reduce((n, [, [, size]]) => n + size, 0) / 1e5) / 10) };
  }
  async function fill(tell = () => {}) {
    const { now, shelf, old, want } = await look(), total = want.reduce((n, [, [, size]]) => n + size, 0), got = []; let done = 0;
    const next = async () => { while (want.length) { const [name, [mark, size]] = want.shift(), r = await fetch(`${HOME}${name}?fresh=${mark}`); // past the shelf, to the real book
      if (!r.ok) throw 0; got.push([name, new Response(await r.blob(), { headers: { 'content-type': r.headers.get('content-type') || '' } })]); done += size; tell(done / total); } };
    await Promise.all([next(), next(), next(), next()]); for (const [name, r] of got) await shelf.put(HOME + name, r); for (const name of Object.keys(old.files)) if (!now.files[name]) await shelf.delete(HOME + name);
    await shelf.put(LIST, new Response(JSON.stringify(now))); await navigator.serviceWorker.register(HOME + 'sw.js'); try { localStorage.setItem(KEY, now.version); navigator.storage?.persist?.(); } catch { /* storage is off */ } return got.length;
  }
  async function remove() { try { localStorage.removeItem(KEY); } catch { /* storage is off */ } if (!can) return; await caches.delete(SHELF); for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === HOME) await r.unregister(); }
  window.OFFLINE = { can, kept, news, fill, remove };
})();
