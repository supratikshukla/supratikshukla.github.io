/* Connects the page to the world: scrolling, sky, shop list, tooltips, contact. */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((t, v, i) => t + v * [.2126, .7152, .0722][i], 0);
  const on = h => lum(h) > .22 ? '#0d1b26' : '#ffffff';
  const url = w => SITE_ROOT + w[2] + '/';
  const thumb = w => 'thumbs/' + w[2].slice(0, 2) + '.webp';

  /* ---------- the name lands one block at a time ---------- */
  const title = $('.hero h1');
  if (!still) {
    let n = 0; const cut = t => [...t].map(c => c === ' ' ? ' ' : `<i style="--n:${n++}">${c}</i>`).join('');
    title.innerHTML = `<b class="sr">Supratik Shukla</b><span aria-hidden="true">${cut('Supratik')}</span> <span aria-hidden="true">${cut('Shukla')}</span>`;
  }

  /* ---------- pixel icons: each letter is a colour ---------- */
  const PAL = { w: '#ffffff', k: '#1c1230', y: '#ffc93c', o: '#f08a2c', r: '#e8483a', p: '#ff8fb0', g: '#5fb85a', b: '#3f9df0', c: '#a9e4ff', n: '#8a5a3c', s: '#c3cad8', d: '#6f7890', f: '#f0bd92' };
  const PX = {
    clap: ['.kkwwkkwwk', 'kwwkkwwkk.', 'kkkkkkkkkk', 'kddwddddkk', 'kddwwwddkk', 'kddwwwwwkk', 'kddwwwddkk', 'kddwddddkk', 'kkkkkkkkkk'],
    chat: ['.wwwwwwww.', 'wwwwwwwwww', 'wwkwwkwwkw', 'wwkwwkwwkw', 'wwwwwwwwww', '.wwwwwwww.', '..www.....', '..ww......', '..w.......'],
    stack: ['.ssssssss.', '.skggkkks.', '.ssssssss.', '..........', '.ssssssss.', '.skbbkkks.', '.ssssssss.', '..........', '.ssssssss.', '.skyykkks.', '.ssssssss.'],
    story: ['...pppp...', '.pp....oo.', '.p......o.', 'p..wwww..o', 'p..wwww..o', 'p..wwww..o', 'p..wwww..o', '.p......o.', '.pp....oo.', '...pppo...'],
    camera: ['...kkk....', '.dddddddd.', 'ddddwwdddy', 'dddwccwddd', 'ddwcbbcwdd', 'ddwcbbcwdd', 'dddwccwddd', '.dddwwddd.'],
    mic: ['...sss...', '..swsss..', '..swsss..', '..sssss..', 'd.sssss.d', 'd.sssss.d', '.d.sss.d.', '..ddddd..', '....d....', '..ddddd..'],
    face: ['..nnnnnn..', '.nnnnnnnn.', 'nnffffffnn', 'nffffffffn', 'nfkkffkkfn', '.ffffffff.', '.frffffrf.', '.ffkkkkff.', '..ffwwff..', '...ffff...'],
    cup: ['...s..s...', '..s..s....', '..........', 'wwwwwwww..', 'wnnnnnnwww', 'wwwwwwww.w', 'wwwwwwww.w', 'wwwwwwwww.', '.wwwwww...', 'ssssssss..'],
    heart: ['.rrr..rrr.', 'rwwrrrrrrr', 'rwrrrrrrrr', 'rrrrrrrrrr', 'rrrrrrrrrr', '.rrrrrrrr.', '..rrrrrr..', '...rrrr...', '....rr....'],
    gem: ['..bbbbbb..', '.bccwwccb.', 'bccwwccccb', 'bbbbbbbbbb', '.bccbbccb.', '..bcbbcb..', '...bccb...', '....bb....'],
    chip: ['..s.s.s..', '.ddddddd.', 'sdgggggds', '.dgyyygd.', 'sdgyyygds', '.dgyyygd.', 'sdgggggds', '.ddddddd.', '..s.s.s..'],
    pot: ['...s..s...', '..s..s....', '....kk....', '.dddddddd.', 'kddddddddk', 'kdsdddddd' + 'k', '.dsdddddd.', '.dddddddd.', '..oyyoyo..', '...oroo...'],
    scooter: ['.......rr..', '.yyy....r..', '.yyy....r..', '.yyykkk.rr.', '..rrrrr.rr.', '.rrrrrrrrr.', '.rkkkrrkkkr', '..ksk..ksk.', '..kkk..kkk.'],
    house: ['....rr....', '...rrrr.n.', '..rrrrrrn.', '.rrrrrrrr.', 'rrrrrrrrrr', '.wwwwwwww.', '.wccwwnnw.', '.wccwwnnw.', '.wwwwwnnw.', 'gggggggggg'],
    hand: ['.kkkkkk..', '.kccccky.', '.kcbbck..', '.kcbbckff', '.kccccfff', '.kcyyckff', '.kccccfff', '.kkkkkff.', '...ffff..'],
    car: ['..........', '...yyyy...', '..yccyccy.', '.yyccyccyy', 'yyyyyyyyyw', 'kyykyykyyk', 'ykkkyykkky', '.ksk..ksk.', '.kkk..kkk.'],
    pin: ['..rrrrr..', '.rrrrrrr.', 'rrrwwwrrr', 'rrwwwwwrr', 'rrrwwwrrr', '.rrrrrrr.', '..rrrrr..', '...rrr...', '....r....', '.ddddddd.'],
    phone: ['.kkkkkkk.', '.kccccck.', '.kcccwck.', '.kccwcck.', '.kcwccck.', '.kccccck.', '.kccccck.', '.kkkkkkk.', '.kkkskkk.', '.kkkkkkk.'],
    shop: ['nnnnnnnnnn', 'rwrwrwrwrw', 'rwrwrwrwrw', '.w.r.w.r..', '.ffffffff.', '.fccffnnf.', '.fccffnnf.', '.fffffnnf.', 'ssssssssss'],
    burger: ['..oooooo..', '.oowoowoo.', 'oooooooooo', 'gggggggggg', 'nnnnnnnnnn', 'yyyynnyyyy', 'rrrrrrrrrr', 'oooooooooo', '.oooooooo.']
  };
  const px = n => { const g = PX[n], w = g[0].length, h = g.length, s = Math.max(w, h); return `<svg viewBox="${(w - s) / 2} ${(h - s) / 2} ${s} ${s}" shape-rendering="crispEdges" aria-hidden="true">${g.map((r, y) => r.replace(/([a-z])\1*/g, (m, c, x) => `<path fill="${PAL[c]}" d="M${x} ${y}h${m.length}v1h-${m.length}z"/>`).replace(/\./g, '')).join('')}</svg>`; };
  $$('[data-px]').forEach(e => { e.innerHTML = px(e.dataset.px); });

  /* ---------- shop windows ---------- */
  $('#row').innerHTML = WEBSITES.map(w => `<li class="shop" data-kind="${w[5]}" style="--c:${w[3]};--wall:${w[4]};--on-c:${on(w[3])};--on-wall:${on(w[4])}"><a href="${url(w)}" target="_blank" rel="noopener"><b>${esc(w[0])}</b><i></i><img src="${thumb(w)}" width="640" height="400" loading="lazy" alt="Home page of ${esc(w[0])}"><span>${esc(w[1])}</span><em></em></a></li>`).join('');
  const kinds = $('#kinds');
  kinds.innerHTML = [['all', 'All'], ...Object.entries(KINDS)].map(([k, v], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${v} (${k === 'all' ? WEBSITES.length : WEBSITES.filter(w => w[5] === k).length})</button>`).join('');
  const count = k => WEBSITES.filter(w => w[5] === k).length, KIND_PX = { food: 'cup', stay: 'heart', space: 'house', goods: 'gem', tech: 'chip' };
  $('#aisles').innerHTML = Object.entries(KINDS).map(([k, v]) => `<li><a href="#shops" data-k="${k}"><i>${px(KIND_PX[k] || 'shop')}</i>${v}</a></li>`).join('');
  $('#aisles').addEventListener('click', e => { const a = e.target.closest('a'); if (a) kinds.querySelector(`[data-k="${a.dataset.k}"]`).click(); });
  kinds.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    kinds.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.shop').forEach(s => { s.hidden = b.dataset.k !== 'all' && s.dataset.kind !== b.dataset.k; });
    measure();
  });

  /* ---------- roles ---------- */
  const names = re => NETWORKS.filter(n => re.test(n[1])).map(n => n[0]).join(', ');
  /* the swatch is the colour of that role's towers */
  $('#roles').innerHTML = [['Owner', /^Owner/, '#ffc93c'], ['Founder', /^Founder/, '#ffc93c'], ['Manager', /^Manager/, '#ff8f5a'], ['Developer', /[Dd]eveloper/, '#ff9ec4'], ['Senior moderator', /^Senior/, '#b6f06a'], ['Moderator', /^Moderator/, '#6ee7b0'], ['Helper', /^Helper/, '#7fd3ff'], ['Staff', /^Staff/, '#7fd3ff']]
    .map(([k, re, c], i) => `<div style="--c:${c}"><dt${i < 2 ? ' class="own"' : ''}>${k}</dt><dd>${esc(names(re))}</dd></div>`).join('');

  /* ---------- contact ---------- */
  const said = $('#said'), copy = $('#copy');
  copy.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText('its_over_ig'); }
    catch (e) { ok = false; getSelection().selectAllChildren($('#disc')); }
    copy.textContent = ok ? 'Copied' : 'Selected, now copy it';
    said.textContent = ok ? 'Discord username copied' : 'Discord username selected';
    setTimeout(() => { copy.textContent = 'Copy username'; }, 2200);
  });

  /* ---------- stops: when the camera rests, and when it flies ---------- */
  const stops = $$('.stop'), shops = $('#shops'), bar = $('#bar'), links = $$('#bar nav a');
  let rest = [];
  function measure() {
    const vh = innerHeight;
    rest = stops.map(s => { const y = s.getBoundingClientRect().top + scrollY; return [y, y + s.offsetHeight - vh]; });
    rest[0][1] = 0;
    /* the flight away from the street happens behind the shop list */
    const n = stops.findIndex(s => s.id === 'apps'); rest[n][0] -= vh;
    rest[rest.length - 1][1] += 9999;
  }
  const ease = f => f * f * (3 - 2 * f);
  function where(y) {
    for (let i = 0; i < rest.length; i++) {
      const [a, b] = rest[i];
      if (y <= b) return [i, y >= a ? (y - a) / Math.max(1, b - a) - .5 : -.5];
      if (i + 1 < rest.length && y < rest[i + 1][0]) return [i + ease((y - b) / (rest[i + 1][0] - b)), 0];
    }
    return [rest.length - 1, 0];
  }

  /* ---------- header colours ---------- */
  function header(top) {
    const s = shops.getBoundingClientRect(), solid = s.top < 30 && s.bottom > 30;
    bar.classList.toggle('solid', solid);
    if (top) root.style.setProperty('--bar', lum('#' + top.map(v => v.toString(16).padStart(2, '0')).join('')) > .24 ? '#1c1230' : '#ffffff');
    root.classList.toggle('past', scrollY > innerHeight * .7);
    const mid = innerHeight * .5;
    let id = '';
    $$('main > section').forEach(x => { if (x.getBoundingClientRect().top < mid) id = x.id; });
    id = { shops: 'websites', rides: 'apps' }[id] || id;
    links.forEach(a => { const hit = a.hash === '#' + id; a.classList.toggle('on', hit); hit ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  }

  measure(); header();
  addEventListener('load', measure);
  if (document.fonts) document.fonts.ready.then(measure);

  const canvas = $('#world'), world = typeof makeWorld === 'function' ? makeWorld(canvas, still) : null;
  if (!world) { root.classList.add('go'); addEventListener('scroll', () => header(), { passive: true }); addEventListener('resize', measure); }
  else {
    root.classList.add('gl');
    measure();

    /* signposts */
    const tags = $('#tags'), targets = { yeetly: '#yeetly', street: '#websites', food: '#apps', ride: '#rides', servers: '#servers' };
    const flags = { yeetly: ['chat', '#2f7a63'], street: ['shop', '#3f9df0'], food: ['burger', '#c7365a'], ride: ['car', '#4a3a8c'], servers: ['stack', '#2c3f94'] };
    tags.innerHTML = Object.entries(world.isles).map(([k, o]) => `<a href="${targets[k]}" tabindex="-1" data-i="${k}" style="--c:${flags[k][1]}"><i>${px(flags[k][0])}</i><b>${o.label}</b><span>${o.sub}</span></a>`).join('');
    const posts = [...tags.children];

    /* words fade as you leave them, so they never run under the menu */
    const copies = stops.map(s => s.querySelector('.copy')), name = $('.hero h1');
    function fade() {
      copies.forEach((c, i) => { const o = Math.min(1, Math.max(0, 1 - (scrollY - rest[i][1]) / (innerHeight * .28))); c.style.opacity = o; c.style.visibility = o ? '' : 'hidden'; if (!i) name.style.opacity = o; });
    }
    fade();
    if (document.fonts) document.fonts.ready.then(() => { resized = true; world.relabel(); });

    const sky = makeSky($('#sky')), clock = $('#clock'), theme = $('meta[name=theme-color]');
    let u = null, shownTags = -1, last = 0, lastSky = '', pace = [], eased = false, strained = false, soften = false, resized = false, going = false;

    const hex = c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
    if (sky) sky.size();
    let seen = '';
    function paint(v, t) {
      /* at rest the clouds creep, so every fourth frame will do, between the frames that redraw shadows */
      const move = v.u.toFixed(4) + '|' + v.orb[1].toFixed(0);
      if (sky && (move !== seen || v.jam && v.tick % 2 || v.tick % 4 === 1)) { sky.draw(v, t); seen = move; }
      /* the last five minutes of the day pass while you read, and then it is midnight */
      if (v.since && !still) v.clock = Math.min(1440, 1435 + Math.floor(v.since * 1.7));
      const key = v.z + '|' + v.l + '|' + v.clock;
      if (key === lastSky || v.jam && v.tick % 12) return;
      lastSky = key;
      theme.content = `rgb(${v.z})`;
      bar.style.setProperty('--top', `rgb(${v.z})`);
      if (!sky) document.body.style.background = `linear-gradient(rgb(${v.z}), rgb(${v.m}) ${v.ms * 100}%, rgb(${v.l})) fixed`;
      header(v.z);
      clock.style.color = lum(hex(v.c1)) > .4 ? '#3a0f2b' : '#ffffff';
      const m = v.clock, h = Math.floor(m / 60);
      clock.textContent = `${h % 12 || 12}:${String(m >= 1435 ? m % 60 : Math.floor(m % 60 / 10) * 10).padStart(2, '0')} ${h % 24 < 12 ? 'am' : 'pm'}`;
    }

    /* ---------- the red button: fuse, bang, party ---------- */
    const fun = $('#fun'), word = fun.querySelector('b'), tune = makeMusic(); let act = '';
    fun.hidden = still;
    fun.addEventListener('click', () => { world.press(); });
    const flying = () => [...$$('.copy > *'), ...title.querySelectorAll('i')];
    function stage(now) {
      if (now === act) return;
      const was = act; act = now;
      root.classList.toggle('fuse', now === 'fuse'); root.classList.toggle('boomed', now === 'boom'); root.classList.toggle('party', now === 'party');
      if (now === 'fuse') { if (tune) tune.fuse(world.FUSE); word.textContent = 'Uh oh'; flying().forEach(e => { const r = Math.random; e.style.setProperty('--fx', (r() - .5) * 120 + 'vw'); e.style.setProperty('--fy', (r() - .62) * 90 + 'vh'); e.style.setProperty('--fr', (r() - .5) * 500 + 'deg'); e.style.setProperty('--fd', r() * .5 + 's'); }); }
      if (now === 'boom' && tune) tune.boom();
      if (now === 'party') { if (tune) tune.play(world.OVER_AT - world.HANG); word.textContent = 'Stop the party'; said.textContent = 'Party started'; }
      if (!now) { if (tune) tune.stop(); word.textContent = 'Press it again'; said.textContent = 'Party over'; lastSky = ''; }
      fun.disabled = now === 'fuse' || now === 'boom';
    }

    /* ---------- the movie: it borrows the world, then gives it back ---------- */
    const play = $('#play'), film = makeMovie(world, {
      start() { hide(); stage(''); tags.style.visibility = 'hidden'; shownTags = -1; },
      end(to) { u = null; lastSky = seen = ''; if (to) document.querySelector(to).scrollIntoView({ behavior: 'instant' }); header(); fade(); }
    });
    play.hidden = still; play.addEventListener('click', film.play);
    const level = copies.map(() => 0);

    function frame(ms) {
      requestAnimationFrame(frame);
      const t = ms / 1000, raw = t - last, dt = Math.min(.05, raw); last = t;
      /* changing the size wipes the picture, so do it just before drawing a new one */
      if (soften) { soften = false; eased = !world.lighter(); }
      if (resized) { resized = false; posts.forEach(p => { p.half = 0; }); world.size(); if (sky) sky.size(); measure(); fade(); lastSky = seen = ''; }
      if (film.on) { const c = film.step(Math.min(.25, raw)), v = world.draw(c.u, 0, t, dt, level, c); paint(v, t); return; }
      const c = shops.getBoundingClientRect();
      const [goal, turn] = where(scrollY);
      if (c.top <= 0 && c.bottom >= innerHeight) { u = goal; return; }
      u = u === null || still ? goal : Math.abs(goal - u) < .0004 ? goal : u + (goal - u) * (1 - Math.exp(-Math.min(.3, raw) * 7));
      const v = world.draw(u, still ? 0 : turn, t, dt, copies.map((c, i) => i ? Math.min(0, Math.max(innerHeight - c.offsetHeight, c.getBoundingClientRect().top)) : 0));
      paint(v, still ? 1 : t); stage(v.stage);
      if (!going) { going = true; requestAnimationFrame(() => root.classList.add('go')); }
      const show = v.stage === 'boom' || v.stage === 'party' || v.fresh ? 0 : Math.max(0, 1 - u * 6);
      if (show !== shownTags) { shownTags = show; tags.style.opacity = show; tags.style.visibility = show ? 'visible' : 'hidden'; }
      if (show) posts.forEach(p => { let [x, y] = world.project(p.dataset.i, world.isles[p.dataset.i].top); const half = (p.half || (p.half = p.offsetWidth / 2)) + 8; x = Math.min(innerWidth - half, Math.max(half, x)); p.style.transform = `translate(${x.toFixed(1)}px, ${(y - (world.tall() ? 16 : 26)).toFixed(1)}px) translate(-50%, -100%)`; });
      /* ease off on slower devices: whenever frames stay long for two checks in a row, go a little less sharp */
      if (!eased && ms > 3500 && raw < .5) { pace.push(raw); if (pace.length === 45) { const busy = pace.sort((a, b) => a - b)[24] > .0195; if (busy && strained) soften = true; strained = busy; pace = []; } }
    }
    requestAnimationFrame(frame);

    addEventListener('resize', () => { resized = true; });
    addEventListener('scroll', () => { header(); fade(); hide(); }, { passive: true });

    /* ---------- pointing at things ---------- */
    const tip = $('#tip'), pic = tip.querySelector('img'), tb = tip.querySelector('b'), ts = tip.querySelector('span');
    let kind = 'mouse', shown = '';
    function hide() { if (!shown) return; shown = ''; tip.classList.remove('on', 'tap'); world.mark(null); canvas.style.cursor = ''; }
    function show(h, x, y, tap) {
      const key = 'shop' in h ? 's' + h.shop : 'n' + h.net;
      if (key !== shown) {
        shown = key; world.mark(h);
        const w = 'shop' in h ? WEBSITES[h.shop] : null;
        pic.hidden = !w;
        if (w) { pic.src = thumb(w); tip.href = url(w); tb.textContent = w[0]; ts.textContent = tap ? w[1] + '. Tap to visit' : w[1]; }
        else { tip.removeAttribute('href'); [tb.textContent, ts.textContent] = NETWORKS[h.net]; }
        tip.style.width = w ? '' : 'auto';
      }
      tip.classList.add('on'); tip.classList.toggle('tap', !!tap);
      const b = tip.getBoundingClientRect(), gx = x + 22 + b.width > innerWidth - 10 ? Math.max(10, tap ? innerWidth - 10 - b.width : x - 22 - b.width) : x + 22;
      tip.style.transform = `translate(${gx}px, ${Math.min(Math.max(64, y - b.height / 2), innerHeight - b.height - 14)}px)`;
    }
    let mv = 0;
    canvas.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(mv);
      mv = requestAnimationFrame(() => {
        const h = world.hit(e.clientX, e.clientY);
        if (h && h.object) show(h, e.clientX, e.clientY); else hide();
        canvas.style.cursor = h ? 'pointer' : '';
      });
    });
    /* the dragon follows the pointer anywhere on the page */
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { world.lean(-(e.clientX / innerWidth * 2 - 1)); world.poke(e.clientX, e.clientY); } }, { passive: true });
    canvas.addEventListener('pointerleave', hide);
    canvas.addEventListener('pointerdown', e => { kind = e.pointerType; world.poke(e.clientX, e.clientY); });

    const KEY = 'supratik-blocks', clear = $('#clear');
    const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(world.laid())); } catch (e) { /* storage is off: blocks last until reload */ } clear.hidden = !world.laid().length; };
    try { (JSON.parse(localStorage.getItem(KEY)) || []).forEach(b => world.lay(b)); } catch (e) { /* nothing saved */ }
    clear.hidden = !world.laid().length;
    clear.addEventListener('click', () => { world.clear(); keep(); said.textContent = 'Blocks cleared'; });

    canvas.addEventListener('click', e => {
      const h = world.hit(e.clientX, e.clientY);
      if (h && h.go) { document.querySelector(h.go).scrollIntoView(); return; }
      if (h && h.object) {
        if ('shop' in h && kind === 'mouse') Object.assign(document.createElement('a'), { href: url(WEBSITES[h.shop]), target: '_blank', rel: 'noopener' }).click();
        else show(h, e.clientX, e.clientY, true);
        return;
      }
      hide();
      if (world.build(e.clientX, e.clientY)) keep(); else world.launch(e.clientX, e.clientY);
    });
  }
}
