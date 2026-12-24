/* "Block by block", a one-minute movie played live in the 3D world.
   Everything here is timed in seconds from the start. LINES are the captions: change the words freely.
   Exposes makeMovie(world, { start, end }), which returns { on, play, step, close }. */
const LINES = [
  [5.2, 7.6, 'It started with one block.'],
  [8.2, 10.4, 'Then a few more.'],
  [12.2, 15.8, 'I built a place for friends to talk.'],
  [18.0, 21.8, 'A street with 30 shops, all open.'],
  [23.8, 27.2, 'An app that brings dinner. Top secret.'],
  [28.4, 31.0, 'An app that takes you home. Also top secret.'],
  [32.2, 34.9, 'My own Minecraft client. One more game?'],
  [35.9, 38.4, 'And 22 worlds that never sleep.'],
  [39.4, 41.4, 'It was all going so well.'],
  [42.2, 44.8, 'Then the dragon came.'],
  [48.8, 51.0, 'So I picked up a block.'],
  [52.2, 55.0, 'And built it all again.'],
  [57.2, 61.0, 'The dragon works for me now.']
];
const FILM = {
  title: [1.0, 4.2], drops: [6.0, 7.9, 8.4, 8.9, 9.4, 9.9], roar: [41.6, 44.2], bang: 46, lift: [48.6, 51.0], slam: 51.2, sparks: 54.4, end: 63, sound: 72,
  /* where the camera is: 0 opening sky, 1 Yeetly, 2 street, 3 food, 4 cabs, 5 Everdusk, 6 servers, 7 everything at night */
  way: [[0, 0], [10.4, 0], [12.6, 1], [16, 1], [18, 2], [22, 2], [23.8, 3], [27.2, 3], [29, 4], [31.0, 4], [32.4, 5], [34.8, 5], [36.2, 6], [38.3, 6], [40.2, 7], [999, 7]]
};

function makeMovie(world, hooks) {
  const $ = s => document.querySelector(s), root = document.documentElement, box = $('#film'), line = $('#line'), card = $('#card'), reelBar = $('#reel');
  const clamp = v => Math.min(1, Math.max(0, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); }, ramp = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, v) => a + (b - a) * v;
  /* up over the first bit, down over the last bit */
  const span = (t, a, b, soft = .6) => ramp(t, a, a + soft) * (1 - ramp(t, b - soft, b));
  const track = (keys, t) => { for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, v] = keys[i - 1], [b, w] = keys[i]; return mix(v, w, ease((t - a) / (b - a))); } return keys[keys.length - 1][1]; };
  const tune = makeMusic(), big = text => { let n = 0; return text.split(' ').map(w => `<span aria-hidden="true">${[...w].map(c => `<i style="--n:${n++}">${c}</i>`).join('')}</span>`).join(' '); };
  const movie = { on: false, t: 0 };
  /* while it plays, the keyboard can only reach the movie's own buttons */
  const lock = on => { for (const e of document.body.children) if (e !== box) e.inert = on; };
  let said = '', shown = '', fired = 0, nextShot = 0, mute = false, away = false, back = null;

  function show(name) {
    if (name === shown) return; shown = name; card.className = name;
    if (name === 'title') card.innerHTML = `<p class="big" aria-label="Block by block">${big('Block by block')}</p><p>A very short film by Supratik Shukla</p>`;
    if (name === 'end') {
      card.innerHTML = `<p class="big" aria-label="Supratik Shukla">${big('Supratik Shukla')}</p><p>Full-stack developer. Got something to build?</p><p class="acts"><button class="btn" type="button" data-to="#contact">Contact me</button><button class="btn pale" type="button" data-to="again">Watch again</button><button class="btn pale" type="button" data-to="">Back to the site</button></p>`;
      $('#skip').hidden = true; card.querySelector('button').focus({ preventScroll: true });
    }
    if (!name) card.innerHTML = '';
  }

  /* what the world does at time t */
  function direct(t, dt) {
    const F = FILM, u = track(F.way, t), late = t > F.bang, bangs = [];
    const c = {
      focus: late ? ramp(t, 46.9, 48.7) * (1 - ramp(t, 51.9, 54.4)) : 1 - ramp(t, 10.4, 12.4), zoom: 1, ox: 0, oy: 0, az: 0, el: 0, quake: 0, spot: 0, hero: 1, hop: 0, squash: 0, turn: .5, arms: 0, stack: [], dragon: null, bangs, lift: undefined,
      loose: (name, gone) => ease((gone - .34) / .66)
    };
    /* opening: empty sky, then a scrap of land, then blocks */
    if (t < 13) { c.loose = (name, gone) => name === 'yeetly' ? 1 - ramp(t, 10.7, 13) : 1; c.spot = Math.max(1 - ramp(t, 3.2, 5.4), ramp(t, 11, 12.6)); c.hero = ramp(t, 5.0, 5.4) * (1 - ramp(t, 10.9, 11.4)); c.zoom = mix(.86, 1.14, ramp(t, 0, 10.4)); c.az = mix(-16, 8, t / 11); c.oy = -.01; }
    else if (!late) { c.spot = 1; c.hero = 0; }
    F.drops.forEach((d, i) => { c.stack[i] = late ? -1 : t < d - .62 ? -1 : t < d ? (t - d + .62) / .62 : 1 + (t - d); });
    F.drops.forEach((d, i) => { const e = t - d - .05; if (e > 0 && e < .42) c.hop = Math.sin(e / .42 * Math.PI) * (i ? .55 : .9); if (e > .42 && e < .6) c.squash = Math.sin((e - .42) / .18 * Math.PI) * .14; c.quake = Math.max(c.quake, e > -.05 && e < .3 ? (1 - (e + .05) / .35) * 4 : 0); });
    if (t < 11) c.arms = span(t, 7.0, 8.2, .3) * .8 + span(t, 9.9, 11, .3);
    /* each island gets its own camera move */
    if (t >= 12 && t < 17) { c.zoom = mix(1, 1.16, (t - 12) / 4.5); c.az = mix(8, -8, (t - 11) / 6); }
    if (t >= 16.5 && t < 23.5) { const q = span(t, 16.8, 23.4, 1.4); c.zoom = mix(1.16 * (1 - ramp(t, 16.5, 17.5)) + ramp(t, 16.5, 17.5), 1.75, q); c.ox = mix(.30, -.30, ramp(t, 17.2, 22.8)) * q; c.oy = mix(-.02, .06, (t - 17) / 6) * q; c.az = -8 * (1 - q); }
    if (t >= 23.4 && t < 28) { const q = span(t, 23.4, 28.4, 1); c.zoom = mix(1, 1.3, q); c.az = mix(-9, 9, (t - 23.4) / 4.6) * q; }
    if (t >= 28 && t < 31.8) { const q = span(t, 28.4, 31.8, 1); c.zoom = mix(1, 1.28, q); c.az = mix(10, -10, (t - 28.4) / 3.4) * q; c.oy = .05 * q; }
    if (t >= 31.8 && t < 35.6) { const q = span(t, 31.8, 35.6, 1); c.zoom = mix(.92, 1.06, q); c.az = mix(-9, 9, (t - 31.8) / 3.8) * q; }
    if (t >= 35.6 && t < 39.4) { const q = span(t, 35.6, 39.4, 1); c.zoom = mix(1, 1.34, q); c.az = mix(-12, 12, (t - 35.6) / 3.8) * q; c.el = -4 * q; }
    /* the dragon */
    if (t > 40.6 && t < 49) {
      const dive = ramp(t, 43.6, 45.2), gone = t > 46.6, a = (t - 40.6) * 1.15;
      c.dragon = gone ? { x: 1.9, y: -.35, z: 40, big: 1.7, fast: 1.7, fire: false } : { x: mix(.5 + .40 * Math.sin(a - 1.2), .56, dive), y: mix(.30 + .10 * Math.cos(a * 1.4), .46, dive), z: mix(-34 * Math.cos(a * .9), 45, dive), big: 1.7, fast: 1.25, fire: t > 41.5 && t < 42.7 || t > 44.1 && t < 46.2 };
      c.zoom = mix(1, 1.12, ramp(t, 41, 45.8)) * (late ? 1 - .1 * ramp(t, 46, 46.4) : 1); c.quake = Math.max(c.quake, t > 41.5 && t < 42.7 ? 3 : 0);
    }
    /* bang, and quiet */
    const e = t - F.bang;
    if (late) {
      const out = (e < .5 ? .62 * (1 - (1 - e / .5) ** 3) : .62) + ramp(e, .5, 2.3) * .33, home = i => 1 - ramp(t, F.slam + .1 + i * .28, F.slam + 2.9 + i * .28), order = ['yeetly', 'street', 'food', 'ride', 'everdusk', 'servers'];
      c.loose = name => out * home(order.indexOf(name));
      /* the golden block lights the dark */
      c.glow = ramp(t, 47.7, 49.2) * (1 - ramp(t, 51.8, 53.6));
      if (e < .9) c.quake = (1 - e / .9) ** 2 * 26;
      c.spot = Math.max(1 - ramp(t, 46.9, 48.3), ramp(t, 53.6, 55)); c.hero = ramp(t, 47.6, 48.1); c.turn = .5; c.oy = .03 * c.focus;
      const up = ramp(t, F.lift[0], F.lift[1] - .9), slam = clamp((t - F.slam + .16) / .16);
      if (t < 54.6) { c.stack[0] = t > 47.7 ? 1.9 : -1; c.lift = up * (1 - slam); c.arms = up * (1 - slam); if (t > F.slam) { c.stack[0] = 1 + t - F.slam; c.quake = Math.max(0, 1 - (t - F.slam) / .5) * 13; c.hop = t < F.slam + .5 ? Math.sin((t - F.slam) / .5 * Math.PI) * .8 : 0; } }
    }
    /* the builder rides off into the fireworks */
    if (t > 54.2) {
      const a = (t - 54.2) * .62, end = ramp(t, F.end - 1, F.end + 1);
      c.hero = 1; c.arms = .75; c.az = Math.sin((t - 54.2) * .16) * 9 * ramp(t, 54.2, 57);
      c.dragon = { x: .5 + .40 * Math.sin(a - 1.1), y: mix(.42, .60, end) + mix(.20, .13, end) * Math.sin(a * 2 - .4), z: 42 * Math.cos(a * .5) + 14, big: 1.35, fast: 1.0, fire: t % 7 > 5.9, ride: true };
      if (t > nextShot) { nextShot = t + (t < F.end ? .62 : 1.5) + Math.random() * .5; bangs.push([.1 + Math.random() * .8, .17 + Math.random() * .22, 0]); }
    }
    /* flashes that must happen exactly once */
    [[F.bang, [[.5, .45, -.55], [.36, .52, -.5], [.64, .5, -.48], [.44, .32, -.42], [.58, .66, -.4]]], [F.slam, [[.5, .56, -.55]]]].forEach(([when, list], i) => { if (t >= when && fired === i) { fired++; bangs.push(...list); } });
    c.u = u; return c;
  }

  movie.step = dt => {
    if (!away) { movie.t += dt; const heard = tune ? tune.clock() : null; if (heard !== null && movie.t < FILM.sound - 2 && Math.abs(heard - movie.t) > .05) movie.t += (heard - movie.t) * (Math.abs(heard - movie.t) > .5 ? 1 : .12); }
    const t = movie.t, now = LINES.find(([a, b]) => t >= a && t < b), text = now ? now[2] : '';
    if (text !== said) { said = text; line.classList.toggle('on', !!text); if (text) line.textContent = text; }
    show(t >= FILM.title[0] && t < FILM.title[1] ? 'title' : t >= FILM.end ? 'end' : '');
    reelBar.style.transform = `scaleX(${clamp(t / FILM.end)})`;
    return direct(t, dt);
  };
  function rewind() { movie.t = 0; said = shown = ''; fired = 0; nextShot = 0; line.classList.remove('on'); line.textContent = ''; card.className = ''; card.innerHTML = ''; $('#skip').hidden = false; world.calm(); if (tune) { tune.film(FILM); tune.mute(mute); } }
  movie.play = () => {
    if (movie.on || movie.busy) return; movie.busy = true; back = document.activeElement;
    box.hidden = false; box.offsetWidth; box.classList.add('dark');
    /* sound has to start with the click, or browsers keep it silent */
    if (tune) tune.wake();
    setTimeout(() => { root.classList.add('film'); lock(true); hooks.start(); rewind(); movie.on = true; movie.busy = false; $('#skip').focus({ preventScroll: true }); setTimeout(() => box.classList.remove('dark'), 260); }, 420);
  };
  movie.close = to => {
    if (!movie.on || movie.busy) return; movie.busy = true; box.classList.add('dark'); if (tune) tune.stop(.8);
    setTimeout(() => { movie.on = movie.busy = false; root.classList.remove('film'); lock(false); world.calm(); show(''); hooks.end(to); if (back && !to) back.focus({ preventScroll: true }); setTimeout(() => { box.classList.remove('dark'); setTimeout(() => { if (!movie.on && !movie.busy) box.hidden = true; }, 500); }, 120); }, 480);
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'skip') movie.close();
    else if (b.id === 'mute') { mute = !mute; b.setAttribute('aria-pressed', mute); b.textContent = mute ? 'Sound on' : 'Sound off'; if (tune) tune.mute(mute); }
    else if (b.dataset.to === 'again') { box.classList.add('dark'); if (tune) tune.stop(.3); setTimeout(() => { rewind(); $('#skip').focus({ preventScroll: true }); box.classList.remove('dark'); }, 480); }
    else movie.close(b.dataset.to);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && movie.on) movie.close(); });
  /* leaving the tab pauses the picture and the sound together */
  document.addEventListener('visibilitychange', () => { away = document.hidden; if (movie.on && tune) tune.pause(away); });
  return movie;
}
