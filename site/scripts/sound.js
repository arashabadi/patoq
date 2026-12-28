// The small sounds of the book. There is no sound file: every sound is a few numbers, and the browser makes it.
// They are off until a reader turns them on, and only then is this file loaded (patoq.sound in book.js).
// A sound answers what the reader does: a press, a pull, his steps while the page moves. When nobody moves for a while and he makes his fire, one may hear it, very quietly. Nothing plays on and on.
(() => {
  'use strict';
  const ctx = new (window.AudioContext || window.webkitAudioContext)(), out = ctx.createGain(); out.gain.value = .5; out.connect(ctx.destination);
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
  const bells = () => [0, .13, .26].forEach((wait) => { for (const n of [4186, 5274, 6272]) tone(n, n, .12, { loud: .018, wait }); });
  const PLAY = {
    note: (pitch, long, type = 'triangle') => tone(pitch, pitch, long, { type, loud: .1 }), // the games play their own notes
    tick: () => tone(1100, 900, .035, { loud: .06 }), page: () => { air(2600, 900, .16, { loud: .13 }); air(1400, 3200, .1, { loud: .06, wait: .07 }); },
    step: (i) => tone(up(i), up(i), .16, { type: 'triangle', loud: .09 }), // one line of code or one symbol further: one note further
    slide: (v) => tone(320 + v * 620, 330 + v * 620, .05, { loud: .045 }), // a picture is pulled: the note goes up with it
    open: () => { tone(420, 640, .07, { loud: .1 }); tone(640, 860, .08, { loud: .07, wait: .06 }); }, shut: () => tone(620, 360, .09, { loud: .07 }),
    glad: () => { tone(660, 660, .09, { type: 'triangle' }); tone(880, 880, .16, { type: 'triangle', wait: .08 }); }, fret: () => tone(210, 150, .18, { type: 'triangle' }),
    hop: () => tone(260, 540, .12, { loud: .1 }), no: () => { tone(300, 230, .09); tone(260, 180, .12, { wait: .1 }); }, land: () => tone(150, 70, .13, { loud: .2 }), lift: () => tone(300, 700, .16, { loud: .07 }),
    sip: () => air(700, 2400, .4, { loud: .07, tight: 5 }), sneeze: () => { air(900, 2600, .3, { loud: .05 }); air(3800, 1500, .2, { loud: .2, wait: .36 }); }, yawn: () => tone(330, 170, .7, { loud: .06 }), copter: () => { for (let i = 0; i < 9; i++) air(420, 260, .07, { loud: .12, wait: i * .085 }); },
    sleep: () => [784, 659, 523, 392].forEach((n, i) => tone(n, n, .3, { loud: .08, wait: i * .15 })), wake: () => [392, 523, 784].forEach((n, i) => tone(n, n, .2, { loud: .08, wait: i * .1 })),
    // What he does on his own is quieter still: the cold wind and his teeth, the match and the fire, his steps in snow, leaves, grass or water
    cold: () => { air(500, 900, .9, { loud: .05, tight: 4 }); for (let i = 0; i < 9; i++) tone(1500, 1300, .02, { type: 'square', loud: .012, wait: .1 + i * .075 }); }, fire: () => { air(5200, 1800, .3, { loud: .09 }); air(320, 260, 1.8, { loud: .05, wait: .25 }); for (let i = 0; i < 16; i++) air(2200 + Math.random() * 2600, 1500, .03, { loud: .04 + Math.random() * .08, wait: .4 + Math.random() * 3.6, tight: 2 }); },
    'step-christmas': () => air(1300, 2600, .07, { loud: .035, tight: 1.500 }), 'step-winter': () => air(1300, 2600, .07, { loud: .035, tight: 1.500 }), 'step-autumn': () => air(4600, 2800, .09, { loud: .035 }), 'step-spring': () => tone(880 + Math.random() * 500, 1500, .05, { loud: .014 }), 'step-nowruz': () => tone(880 + Math.random() * 500, 1500, .05, { loud: .014 }), 'step-summer': () => tone(520 + Math.random() * 300, 1100, .07, { loud: .02 }),
    christmas: bells, winter: () => air(3000, 5200, .35, { loud: .05, tight: 3 }), spring: () => [2200, 2700, 2400].forEach((n, i) => tone(n, n * 1.25, .08, { loud: .045, wait: i * .12 })), nowruz: () => [587, 740, 880, 1175].forEach((n, i) => tone(n, n, .18, { type: 'triangle', loud: .07, wait: i * .1 })), summer: () => air(500, 1500, .8, { loud: .06 }), autumn: () => [0, .12, .2].forEach((wait) => air(4200, 2400, .08, { loud: .07, wait })),
  };
  window.PLAY = (name, ...how) => { if (document.hidden || !PLAY[name] || navigator.userActivation && !navigator.userActivation.hasBeenActive) return; if (ctx.state === 'suspended') ctx.resume(); PLAY[name](...how); };
})();
