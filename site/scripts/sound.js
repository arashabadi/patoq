// The small sounds of the book. There is no sound file: every sound is a few numbers, and the browser makes it.
// They are off until a reader turns them on, and only then is this file loaded (patoq.sound in book.js).
// Few of them, each one says something, and none plays on and on.
(() => {
  'use strict';
  const ctx = new (window.AudioContext || window.webkitAudioContext)(), out = ctx.createGain(); out.gain.value = .9; out.connect(ctx.destination);
  let hiss = null; const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319], up = (i) => SCALE[Math.abs(i) % 14 < 8 ? Math.abs(i) % 14 : 14 - Math.abs(i) % 14]; // five notes that always fit together, up and down again
  function tone(from, to = from, long = .1, { type = 'sine', loud = .12, wait = 0 } = {}) {
    const t = ctx.currentTime + wait, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + long);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + long); o.connect(g).connect(out); o.start(t); o.stop(t + long + .02);
  }
  function air(from, to = from, long = .15, { loud = .1, wait = 0, tight = 1 } = {}) { // paper, breath, snow, small bells: noise through a filter
    if (!hiss) { hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const t = ctx.currentTime + wait, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = hiss; f.type = 'bandpass'; f.Q.value = tight; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + long);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + long * .25); g.gain.exponentialRampToValueAtTime(.0001, t + long); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * .5); s.stop(t + long + .02);
  }
  // His voice: the old man of the coffee house, low and warm, who hums his sentence and says no real word. One note for each syllable, out of five that always fit together, so the same sentence sounds the same every time.
  // He hums only when he feels something (`hum` in mirza-life.js), and the feeling makes the tune: how high, how slow, how short each note, and where the last one goes. A question always goes up at its end. Behind it the small ring of his tin. At most fourteen syllables: he never talks longer than about two seconds.
  // The way of doing it, a saw wave through two mouth filters, comes from bibibobo by hakihakii (github.com/hakihakii/bibibobo, MIT License, Copyright (c) 2026 hakihakii, Lumoswitch)
  const NOTES = [50, 53, 55, 57, 60], MOUTH = [[760, 1140], [380, 2090], [333, 760], [570, 1615], [285, 2470]], hash = (s) => [...s].reduce((h, c) => (h * 31 + c.codePointAt(0)) % 9973, 7);
  const beats = (s) => (s.match(/[\p{L}\p{N}]+/gu) || []).flatMap((w) => { const n = /[a-z]/i.test(w) ? (w.match(/[aeiouy]+/gi) || [1]).length : Math.max(1, Math.round([...w].length / 2.2)); return Array.from({ length: n }, (_, i) => [w + i, i === n - 1]); });
  const MOODS = { warm: [0, 1, .86, -2], joy: [3, .92, .8, 2], laugh: [5, .78, .5, -3], cross: [-2, .84, .62, -5], sad: [-3, 1.35, .9, -4], sleepy: [-5, 1.55, .94, -6] }; // half notes up, how slow, how much of its time a note sounds, how far the last one bends
  let voice = null; const hush = () => { if (!voice) return; const { source, gain } = voice; voice = null; gain.gain.setTargetAtTime(0, ctx.currentTime, .03); source.stop(ctx.currentTime + .2); };
  function say(text, mood, loud = .32) {
    hush(); const [up_, slow, hold, end_] = MOODS[mood] || MOODS.warm; const R = ctx.sampleRate, parts = []; let left = 14; for (const s of text.match(/[^؟?!.،,…]+[؟?!.،,…]*/g) || []) { const q = beats(s).slice(0, left); left -= q.length; if (q.length) parts.push([s, q]); if (left < 1) break; } if (!parts.length) return;
    const out = new Float32Array(Math.ceil((parts.reduce((n, q) => n + q[1].length * .27 + .2, 0) + .5) * R)); let t = .02;
    for (const [s, list] of parts) {
      const ask = /[؟?]/.test(s), step = .15 * slow;
      list.forEach(([w, end], i) => {
        const last = i === list.length - 1, note = NOTES[hash(w) % 5] + up_ + (ask ? i / list.length * 2 : 0), long = step * hold + (last ? .1 : 0), bend = last ? ask ? 5 : end_ : 0, [g1, g2] = MOUTH[hash(w) % 5].map((f) => 2 * Math.sin(Math.PI * f / R)), from = Math.floor(t * R), n = Math.floor(long * R); let ph = 0, l1 = 0, b1 = 0, l2 = 0, b2 = 0;
        for (let j = 0; j < n && from + j < out.length; j++) {
          const x = j / R, d = 440 * 2 ** ((note + bend * x / long + 1.2 * Math.exp(-x * 30) - 69) / 12) * (1 + .012 * Math.sin(37.7 * x)) / R; ph += d; if (ph >= 1) ph -= 1; let y = 2 * ph - 1; if (ph < d) { const k = ph / d; y -= k + k - k * k - 1; } else if (ph > 1 - d) { const k = (ph - 1) / d; y -= k * k + k + k + 1; } // a saw without sharp edges
          b1 += g1 * (y - l1 - b1 / 4); l1 += g1 * b1; b2 += g2 * (y - l2 - b2 / 5); l2 += g2 * b2; out[from + j] += (b1 + .7 * b2) * Math.min(1, x * 200) * Math.min(1, (long - x) * 40) * .16;
        } t += step * (end ? 1.12 : 1);
      }); t += .2;
    }
    const tin = Math.round(.0034 * R); for (let i = tin; i < out.length; i++) out[i] += out[i - tin] * .3; for (let i = 0; i < out.length; i++) out[i] = Math.tanh(out[i] * 1.47);
    const b = ctx.createBuffer(1, out.length, R), source = ctx.createBufferSource(), gain = ctx.createGain(); b.getChannelData(0).set(out); source.buffer = b; gain.gain.value = loud; source.connect(gain).connect(ctx.destination); source.start(); voice = { source, gain };
  }
  addEventListener('patoq:choice', ({ detail: { what, to } }) => { if (what === 'sound' && to === 'off') hush(); });
  const bells = () => [0, .13, .26].forEach((wait) => { for (const n of [4186, 5274, 6272]) tone(n, n, .12, { loud: .018, wait }); });
  // The whole list. It is short on purpose: a new one has to take the place of another (AGENTS.md, “Sounds”)
  const PLAY = {
    // what the reader does, where the sound says something
    page: () => { air(2600, 900, .16, { loud: .13 }); air(1400, 3200, .1, { loud: .06, wait: .07 }); }, slide: (v) => tone(320 + v * 620, 330 + v * 620, .05, { loud: .045 }), // a page turns, a number or a picture is pulled and the note goes with it
    step: (i) => tone(up(i), up(i), .16, { type: 'triangle', loud: .09 }), note: (pitch, long, type = 'triangle') => tone(pitch, pitch, long, { type, loud: .1 }), // one line of code or one symbol further, one note further. The games play their own notes
    glad: () => { tone(660, 660, .09, { type: 'triangle' }); tone(880, 880, .16, { type: 'triangle', wait: .08 }); }, no: () => { tone(300, 230, .09); tone(260, 180, .12, { wait: .1 }); }, // it worked, it did not
    // Mirza: his voice, falling asleep and waking, being lifted and put down
    say, hush, sleep: () => [784, 659, 523, 392].forEach((n, i) => tone(n, n, .3, { loud: .08, wait: i * .15 })), wake: () => [392, 523, 784].forEach((n, i) => tone(n, n, .2, { loud: .08, wait: i * .1 })), lift: () => tone(300, 700, .16, { loud: .07 }), land: () => tone(150, 70, .13, { loud: .2 }),
    // what he does on his own, very quietly and seldom (rare in mirza.js)
    slurp: () => { air(900, 2600, .42, { loud: .16, tight: 6 }); tone(300, 380, .3, { loud: .012, wait: .05 }); }, ahh: () => air(1500, 650, .6, { loud: .1, tight: 2 }), sneeze: () => { air(900, 2600, .3, { loud: .05 }); air(3800, 1500, .2, { loud: .2, wait: .36 }); }, bells,
    cold: () => { for (let i = 0; i < 6; i++) tone(1500, 1300, .02, { type: 'square', loud: .02, wait: i * .075 }); },
    fire: () => { air(5200, 1800, .3, { loud: .07 }); for (let i = 0; i < 10; i++) air(2200 + Math.random() * 2600, 1500, .03, { loud: .03 + Math.random() * .06, wait: .4 + Math.random() * 1.7, tight: 2 }); },
    rain: () => { for (let i = 0; i < 24; i++) air(2600 + Math.random() * 2400, 2000, .025, { loud: .02 + Math.random() * .04, wait: Math.random() * 2, tight: 3 }); },
  };
  window.PLAY = (name, ...how) => { if (document.hidden || !PLAY[name] || navigator.userActivation && !navigator.userActivation.hasBeenActive) return; if (ctx.state === 'suspended') ctx.resume(); PLAY[name](...how); };
})();
