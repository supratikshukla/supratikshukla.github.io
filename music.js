/* The party tune: a few oscillators, no sound files. It only ever plays after the red button is pressed.
   Exposes makeMusic(), which returns { fuse, boom, play, stop }. */
const TUNE = {
  bpm: 128,
  /* one entry per bar: bass note, chord, melody in eighth notes (0 is a rest). Numbers are MIDI notes */
  bars: [
    [45, [57, 60, 64], [76, 0, 79, 76, 81, 0, 79, 76]], [41, [53, 57, 60], [77, 0, 76, 72, 74, 0, 72, 69]],
    [48, [55, 60, 64], [72, 74, 76, 0, 79, 0, 76, 74]], [43, [55, 59, 62], [74, 0, 71, 74, 79, 0, 74, 71]],
    [45, [57, 60, 64], [81, 0, 84, 81, 79, 0, 76, 79]], [41, [53, 57, 60], [81, 79, 77, 0, 76, 0, 77, 72]],
    [48, [55, 60, 64], [76, 0, 79, 84, 83, 0, 79, 76]], [43, [55, 59, 62], [79, 78, 79, 0, 83, 0, 86, 0]]
  ]
};
/* writes secs seconds of the tune, starting at t0, into any audio context */
function score(ctx, out, t0, secs) {
  const beat = 60 / TUNE.bpm, hz = m => 440 * 2 ** ((m - 69) / 12);
  const hiss = ctx.createBuffer(1, ctx.sampleRate * .2, ctx.sampleRate), d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const note = (type, m, t, len, vol) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = hz(m); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02); };
  const tick = (t, len, vol, high) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = hiss; f.type = 'highpass'; f.frequency.value = high; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + len + .02); };
  const kick = t => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .13); g.gain.setValueAtTime(.62, t); g.gain.exponentialRampToValueAtTime(.001, t + .26); o.connect(g).connect(out); o.start(t); o.stop(t + .28); };
  for (let b = 0; b * beat < secs; b++) {
    const t = t0 + b * beat, [bass, chord, lead] = TUNE.bars[Math.floor(b / 4) % TUNE.bars.length], q = b % 4;
    kick(t); tick(t + beat / 2, .07, .12, 7000); if (q % 2) tick(t, .16, .26, 1800);
    [0, .5].forEach(h => note('triangle', bass + (h ? 12 : 0), t + h * beat, beat * .46, .34));
    for (let i = 0; i < 4; i++) note('square', chord[(i + q) % 3] + (i > 1 ? 12 : 0), t + i * beat / 4, beat * .22, .045);
    [0, 1].forEach(h => { const m = lead[q * 2 + h]; if (m) { note('square', m, t + h * beat / 2, beat * .52, .085); note('sawtooth', m - 12, t + h * beat / 2, beat * .4, .03); } });
  }
}
/* the movie's score: a music box, then a band, then a dragon, then silence, then everything */
function filmScore(ctx, out, t0, F) {
  const hz = m => 440 * 2 ** ((m - 69) / 12), Q = .25, on = s => t0 + s;
  const hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const echo = ctx.createDelay(1), wet = ctx.createGain(); echo.delayTime.value = .375; wet.gain.value = .34; echo.connect(wet).connect(echo); wet.connect(out);
  const note = (type, m, t, len, vol, to = out, slide = 0) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(hz(m), on(t)); if (slide) o.frequency.exponentialRampToValueAtTime(hz(m + slide), on(t + len)); g.gain.setValueAtTime(0, on(t)); g.gain.linearRampToValueAtTime(vol, on(t + Math.min(.02, len * .2))); g.gain.exponentialRampToValueAtTime(.0008, on(t + len)); o.connect(g); g.connect(out); if (to !== out) g.connect(to); o.start(on(t)); o.stop(on(t + len) + .02); };
  const box = (m, t, vol = .16) => { note('sine', m, t, 1.3, vol, echo); note('triangle', m + 12, t, .5, vol * .35, echo); };
  const pad = (ms, t, len, vol) => ms.forEach(m => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = hz(m); o.detune.value = (m % 5) * 2 - 4; g.gain.setValueAtTime(0, on(t)); g.gain.linearRampToValueAtTime(vol, on(t + len * .3)); g.gain.linearRampToValueAtTime(0, on(t + len * 1.15)); o.connect(g).connect(out); o.start(on(t)); o.stop(on(t + len * 1.16)); });
  const wash = (t, len, vol, from, to, type = 'bandpass', rise = .5) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = hiss; s.loop = true; f.type = type; f.Q.value = type === 'bandpass' ? .9 : .5; f.frequency.setValueAtTime(from, on(t)); f.frequency.exponentialRampToValueAtTime(to, on(t + len)); g.gain.setValueAtTime(.0008, on(t)); g.gain.exponentialRampToValueAtTime(vol, on(t + len * rise)); g.gain.exponentialRampToValueAtTime(.0008, on(t + len)); s.connect(f).connect(g).connect(out); s.start(on(t)); s.stop(on(t + len) + .02); };
  const kick = (t, vol = .6) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, on(t)); o.frequency.exponentialRampToValueAtTime(44, on(t + .13)); g.gain.setValueAtTime(vol, on(t)); g.gain.exponentialRampToValueAtTime(.001, on(t + .28)); o.connect(g).connect(out); o.start(on(t)); o.stop(on(t + .3)); };
  const CHORDS = [[48, 60, 64, 67], [45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62]];
  const THEME = [[76, 0, 79, 0, 84, 0, 83, 79], [81, 0, 79, 76, 72, 0, 74, 0], [76, 0, 79, 0, 88, 0, 86, 84], [83, 0, 79, 83, 86, 0, 0, 0]];
  const HIGH = [[79, 0, 84, 0, 88, 86, 84, 79], [81, 0, 84, 81, 88, 0, 84, 81], [81, 84, 88, 0, 89, 88, 86, 84], [86, 0, 83, 86, 91, 0, 0, 0]];
  /* one bar is two seconds. how: 0 music box alone, 1 adds bass and a soft beat, 2 is the whole band */
  const bar = (n, t, how) => {
    const [bass, ...ch] = CHORDS[n % 4], tune = (how === 2 && n % 8 > 3 ? HIGH : THEME)[n % 4];
    tune.forEach((m, i) => { if (!m) return; box(m, t + i * Q, how === 2 ? .13 : .15); if (how === 2) note('square', m, t + i * Q, .3, .05); });
    pad(ch, t, 2, how === 2 ? .055 : .04);
    if (!how) return;
    for (let i = 0; i < 8; i++) { note('triangle', bass + (i % 4 === 3 ? 12 : i % 2 ? 7 : 0), t + i * Q, .22, how === 2 ? .27 : .17); note('square', ch[i % 3] + 12, t + i * Q, .1, how === 2 ? .03 : .018); wash(t + i * Q, .06, i % 2 ? .10 : .05, 8000, 7000, 'highpass', .1); }
    [0, 1, ...(how === 2 ? [.5, 1.5] : [])].forEach(b => kick(t + b, how === 2 ? .5 : .32)); [.5, 1.5].forEach(b => wash(t + b, .18, how === 2 ? .26 : .12, 2600, 1700, 'highpass', .05));
  };
  /* title: an empty morning */
  pad([60, 64, 67, 72], .2, 3.6, .05); [72, 76, 79, 84, 88].forEach((m, i) => box(m, 1.1 + i * .16, .12)); wash(0, 4, .03, 500, 900);
  F.drops.forEach((t, i) => { kick(t, .5); note('square', 60 + [0, 4, 7, 12, 16, 19][i], t, .16, .09, echo); });
  [4, 6, 8].forEach((t, i) => bar(i, t, 0));
  for (let i = 0, t = 10; t < 40; i++, t += 2) bar(i, t, t < 18 ? 1 : 2);
  [10.4, 16, 22, 27.2, 31, 34.8].forEach(t => wash(t, 1.9, .10, 300, 3200));
  /* the dragon */
  for (let t = 40; t < 44; t += 1) { kick(t, .5); kick(t + .22, .3); } for (let t = 44; t < 45.8; t += .25) kick(t, .5);
  [[33, 40, 5.9], [34, 42, 3.9], [40, 43, 2.9]].forEach(([m, t, l]) => note('sawtooth', m, t, l, .10)); for (let i = 0; i < 14; i++) note('sawtooth', 57 + i, 44 + i * .13, .14, .045);
  F.roar.forEach(t => { wash(t, 1.5, .5, 700, 130, 'bandpass', .15); note('sawtooth', 45, t, 1.4, .20, out, -14); note('sawtooth', 46.3, t, 1.4, .16, out, -15); });
  wash(F.bang, 2.8, .95, 1500, 60, 'lowpass', .02); note('sine', 40, F.bang, 1.6, .7, out, -22);
  /* quiet: wind, and the tune picked out slowly */
  wash(46.8, 4.6, .035, 420, 620); [76, 79, 84].forEach((m, i) => box(m, 48.6 + i * .7, .15)); note('sine', 72, 50.6, .55, .08, echo, 12);
  wash(F.slam, .9, .5, 900, 90, 'lowpass', .03); kick(F.slam, .7); note('triangle', 48, F.slam, 1.2, .3); [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => box(m, F.slam + .1 + i * .1, .13)); wash(F.slam + .1, 1.9, .14, 300, 5200, 'bandpass', .9);
  /* everything */
  for (let i = 0, t = 53.2; i < 8; i++, t += 2) bar(i, t, 2);
  const fin = 69.2; pad([48, 60, 64, 67, 72], fin, 2.4, .06); kick(fin, .5); [72, 76, 79, 84, 88, 91].forEach((m, i) => box(m, fin + i * .09, .14));
}
function makeMusic() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  let ctx = null, main = null, from = null;
  const open = () => { if (!ctx) { ctx = new AC(); } ctx.resume(); const c = ctx.createDynamicsCompressor(); main = ctx.createGain(); main.gain.value = .32; main.connect(c).connect(ctx.destination); };
  const blast = (t, len) => {
    const b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2.4;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.setValueAtTime(1400, t); f.frequency.exponentialRampToValueAtTime(90, t + len); g.gain.value = .9; s.connect(f).connect(g).connect(main); s.start(t);
  };
  return {
    /* a hiss that speeds up */
    fuse(len) { open(); const t = ctx.currentTime; for (let i = 0; i < 9; i++) { const o = ctx.createOscillator(), g = ctx.createGain(), at = t + len * (1 - (1 - i / 9) ** 1.6); o.type = 'square'; o.frequency.value = 520 + i * 90; g.gain.setValueAtTime(.12, at); g.gain.exponentialRampToValueAtTime(.001, at + .05); o.connect(g).connect(main); o.start(at); o.stop(at + .06); } },
    /* the movie: sound is woken by the click, then the score starts on the first frame */
    wake() { open(); },
    film(F) { if (main) main.disconnect(); open(); main.gain.value = .5; from = ctx.currentTime + .06; filmScore(ctx, main, from, F); },
    clock: () => ctx && from !== null && ctx.state === 'running' ? ctx.currentTime - from : null,
    mute(off) { if (main) main.gain.setTargetAtTime(off ? 0 : .5, ctx.currentTime, .05); },
    pause(off) { if (ctx) off ? ctx.suspend() : ctx.resume(); },
    boom() { if (main) blast(ctx.currentTime, 1.5); },
    play(secs) { if (main) score(ctx, main, ctx.currentTime + .05, secs); },
    stop(fade = 1.2) { from = null; if (!main) return; const g = main; g.gain.setTargetAtTime(0, ctx.currentTime, fade / 4); main = null; setTimeout(() => { g.disconnect(); if (!main) ctx.suspend(); }, fade * 1500); }
  };
}
