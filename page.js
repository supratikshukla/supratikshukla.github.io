/* Connects the page to the world: scrolling, sky, shop list, tooltips, contact. */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((t, v, i) => t + v * [.2126, .7152, .0722][i], 0);
  /* a colour that white letters can be read on: the same one, or a little darker */
  const sign = h => { for (let k = 1; k > .5; k -= .02) { const d = '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join(''); if (on(h) !== '#ffffff' || lum(d) < .172) return d; } return h; };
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
    play: ['kkkkkkkkkk', 'kddddddddk', 'kddwwddddk', 'kddwwwwddk', 'kddwwwwwdk', 'kddwwwwddk', 'kddwwddddk', 'kddddddddk', 'kkkkkkkkkk', '.oooooooo.'],
    box: ['...yyyy...', 'nnnnyynnnn', 'noonyynoon', 'nnnnyynnnn', 'kkkkyykkkk', 'noonyynoon', 'noonyynoon', 'nnnnnnnnnn'],
    crown: ['..........', '.r..yy..r.', '.o..oo..o.', 'yy.yyyy.yy', 'yyyyyyyyyy', 'yryyccyyry', 'yyyyyyyyyy', 'oooooooooo'],
    dusk: ['....pp....', 'gggggggggg', 'oogoooggoo', 'ooo.......', 'pppggggg..', 'ppp...yy..', 'pppgggggg.', 'bbbbbbbbbb', '.bbbbbbb..', '...bb.....'],
    burger: ['..oooooo..', '.oowoowoo.', 'oooooooooo', 'gggggggggg', 'nnnnnnnnnn', 'yyyynnyyyy', 'rrrrrrrrrr', 'oooooooooo', '.oooooooo.']
  };
  const px = n => { const g = PX[n], w = g[0].length, h = g.length, s = Math.max(w, h); return `<svg viewBox="${(w - s) / 2} ${(h - s) / 2} ${s} ${s}" shape-rendering="crispEdges" aria-hidden="true">${g.map((r, y) => r.replace(/([a-z])\1*/g, (m, c, x) => `<path fill="${PAL[c]}" d="M${x} ${y}h${m.length}v1h-${m.length}z"/>`).replace(/\./g, '')).join('')}</svg>`; };
  $$('[data-px]').forEach(e => { e.innerHTML = px(e.dataset.px); });

  /* ---------- the street: every shop brings its own piece of floating ground ---------- */
  const chance = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const cells = (w, h, put) => { const by = {}; for (let y = 0; y < h; y++) for (let x = 0, run = 0; x < w; x += run) { const c = put(x, y); run = 1; while (x + run < w && put(x + run, y) === c) run++; if (c) by[c] = (by[c] || '') + `M${x} ${y}h${run}v1h-${run}z`; } return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${Object.entries(by).map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('')}</svg>`; };
  const sprite = rows => cells(rows[0].length, rows.length, (x, y) => PAL[rows[y][x]]);
  const DECO = {
    lamp: sprite(['..kkk..', '.kyyyk.', '.kywyk.', '.kyyyk.', '..kkk..', ...Array(13).fill('...k...'), '..kkk..', '.kkkkk.']),
    plant: sprite(['...ggg...', '..ggpgg..', '.ggggggg.', '.gpggggg.', 'gggggpggg', '.ggggggg.', '..ggggg..', '....n....', '.ooooooo.', '.ooooooo.', '..ooooo..', '..ooooo..']),
    cat: sprite(['o.o.......', 'ooo.....o.', 'oko......o', 'oooo.....o', '.fooooo.o.', '.foooooo..', '.fooooo...', '.oo..oo...']),
    post: sprite(['.rrrr.', 'rrrrrr', 'rkkkkr', 'rrrrrr', 'rwwwwr', 'rwwwwr', 'rrrrrr', 'rrrrrr', '.dddd.'])
  };
  const PARADE = ['lamp', 'plant', 'lamp', 'cat', 'lamp', 'post', 'plant', 'lamp', 'cat', 'plant'];
  /* 32 cells wide. The rock hangs in one long wave, so neighbours line up */
  const ground = i => cells(32, 13, (x, y) => {
    const g = i * 32 + x, r = chance(g * 3.7 + y * 91.3), drip = 4 + Math.floor(chance(g * 1.3) * 2.4), hang = 7.5 + Math.sin(g * .21) * 1.7 + Math.sin(g * .073 + 2) * 1.6 + (chance(Math.floor(g / 2) * 5.1) - .5) * 3;
    if (y < 2) return y ? (x % 8 === 7 ? '#cfc4b0' : '#e6dcc9') : x % 8 === 7 ? '#ddd2bf' : '#f6eedf';
    if (y === 2) return '#aaa191';
    if (y === 3) return r > .8 ? '#b9e986' : '#9bd66a';
    if (y < drip) return '#7dbb52';
    if (y < 7) return r > .86 ? '#96664a' : r < .14 ? '#6a432f' : '#7f5239';
    return y < hang + 1 ? ((g >> 1) % 2 ? '#8f8a9c' : '#7d788c') : '';
  });
  const BLOOMS = [['#ff6f91', '#ffd84d'], ['#ffffff', '#ff8fb0'], ['#ffb02e', '#ff5a4a'], ['#b98cff', '#ffffff'], ['#ff5a4a', '#ffd84d']];
  const box = i => cells(44, 6, (x, y) => {
    const r = chance(i * 71 + Math.floor(x / 2) * 9.1), top = 1 + Math.round(Math.sin(x * .9 + i * 2) * .6 + chance(i * 31 + Math.floor(x / 2) * 2.3) * .9 - .4);
    if (y > 3) return x < 1 || x > 42 ? '' : y === 4 ? '#a06a45' : '#7d4f33';
    if (x < 2 || x > 41 || y < top) return '';
    return y < 3 && r > .52 && y - top < 2 ? BLOOMS[i % 5][r > .78 ? 1 : 0] : (x + y) % 3 ? '#5da64a' : '#4b8f3f';
  });
  $('#row').innerHTML = WEBSITES.map((w, i) => `<li class="shop" data-kind="${w[5]}" style="--c:${w[3]};--wall:${w[4]};--on-c:${on(w[3])};--sign:${sign(w[3])};--on-wall:${on(w[4])}"><a href="${url(w)}" target="_blank" rel="noopener"><b>${esc(w[0])}</b><i class="awning"></i><img src="${thumb(w)}" width="640" height="400" loading="lazy" alt="Home page of ${esc(w[0])}">${box(i).replace('<svg', '<svg class="box"')}<span>${esc(w[1])}</span><em></em></a><div class="ground">${ground(i)}<s class="${PARADE[i % 10]}">${DECO[PARADE[i % 10]]}</s></div></li>`).join('');
  /* the sky behind it: clouds that turn gold on the way down, and the sun going into the last of them */
  const sunCell = (x, y) => {
    const d = Math.hypot(x, y); if (d > 1) return d < 1.16 ? 'rgb(255 226 150 / .42)' : d < 1.36 ? 'rgb(255 214 140 / .24)' : d < 1.6 ? 'rgb(255 214 140 / .12)' : '';
    const q = Math.min(1, Math.max(0, (Math.floor((y + 1) * 5.5) / 11 - .12) / .8)), low = q * q * (3 - 2 * q), lit = (d < .5 ? .30 : d < .76 ? .14 : 0) * (1 - low * .85);
    return `rgb(${[[255, 255], [236, 122], [150, 60]].map(([a, b]) => { const v = a + (b - a) * low; return Math.round(v + (255 - v) * lit); }).join(' ')})`;
  };
  $('.air').innerHTML = cells(80, 80, (x, y) => sunCell((x - 39.5) / 25, (y - 39.5) / 25))
    + [[1.5, 82], [13, -7], [22, 78], [32, 22], [41, -5], [50, 70], [59, 30], [68, 82], [77, -6], [86, 60]].map(([y, x], i) => `<i style="top:${y}%;left:${x}%;--pic:url(clouds/cloud-${y > 48 ? 'gold' : 'day'}${i % 2 + 1}.webp);animation-delay:${-i * 11}s"></i>`).join('');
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
  /* the same colours as the background of #shops in style.css */
  const SHOP_SKY = [[0, 0x1f6cc9], [.20, 0x57b4f2], [.40, 0xa4dcf4], [.53, 0xe9f4ee], [.68, 0xffe6ac], [.88, 0xffbe78], [1, 0xff9c66]].map(([y, c]) => [y, [c >> 16, c >> 8 & 255, c & 255]]);
  function header(top) {
    const s = shops.getBoundingClientRect(), solid = s.top < 30 && s.bottom > 30;
    bar.classList.toggle('solid', solid);
    if (solid) { const q = Math.min(1, Math.max(0, (30 - s.top) / s.height)), n = SHOP_SKY.findIndex(k => q <= k[0]) || 1, [a, ca] = SHOP_SKY[n - 1], [b, cb] = SHOP_SKY[n], c = ca.map((v, i) => Math.round(v + (cb[i] - v) * (q - a) / (b - a))), h = '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); bar.style.setProperty('--shop-sky', h); bar.style.setProperty('--shop-ink', lum(h) > .1815 ? '#07040f' : '#ffffff'); }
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
    const tags = $('#tags'), targets = { yeetly: '#yeetly', street: '#websites', food: '#apps', ride: '#rides', everdusk: '#everdusk', servers: '#servers' };
    const flags = { yeetly: ['chat', '#2f7a63'], street: ['shop', '#3f9df0'], food: ['burger', '#c7365a'], ride: ['car', '#4a3a8c'], everdusk: ['dusk', '#4b1f52'], servers: ['stack', '#2c3f94'] };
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
