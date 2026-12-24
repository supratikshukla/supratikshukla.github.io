/* The floating world. Exposes makeWorld(canvas), which returns null when WebGL is missing. */

/* One entry per .stop section, in page order. clock is minutes after midnight.
   Sky: z top, m middle (reached at ms), l horizon, g glow around the sun, d the sun or moon and e the colour at its foot.
   orb is its place on screen as a share of width and height, r its radius as a share of the height (tall, rt: on phones, where rt is a share of the width). c1 to c3 colour the clouds: top, lit side, shaded side.
   dust is what drifts in the air: colour, sideways speed, falling speed, glowing or not, how much. */
const SCENES = [
  { isle: null, z: '#33509f', m: '#e8899a', l: '#ffd49b', ms: .56, g: '#ffc98a', d: '#fff0b4', e: '#ffa45c', glow: 1, rays: .75, cloud: .85, aur: 0, stars: .25, c1: '#fff0de', c2: '#ffc0a6', c3: '#c98fb4',
    sun: '#ffc890', si: 3.7, dir: [1, .75, .25], up: '#cfc8ff', down: '#a0567e', hi: 1.9, night: .12, clock: 370, az: 45, el: 31, orb: [.60, .60], r: .34, tall: [.5, .6], rt: .40, dust: ['#ffc4d6', .020, .030, 0, 1], birds: 1, lamps: 0, ball: [.105, .40, 1.7] },
  { isle: 'yeetly', z: '#3fa7b0', m: '#d6dc86', l: '#fff3bd', ms: .52, g: '#fff0a0', d: '#fffbe0', e: '#ffdf7c', glow: .85, rays: .7, cloud: .9, aur: 0, stars: 0, c1: '#ffffff', c2: '#f6f2c0', c3: '#b4d5b8',
    sun: '#fff0c4', si: 3.5, dir: [.95, 1.1, .5], up: '#d8f4ff', down: '#7f9a6a', hi: 1.8, night: 0, clock: 510, az: 40, el: 30, orb: [.85, .25], r: .135, rt: .13, dust: ['#fffbd0', .012, -.010, 0, .7], birds: 1, lamps: 0, ball: [.47, .20] },
  { isle: 'street', z: '#1f74d4', m: '#6fc8f8', l: '#e4f7ff', ms: .60, g: '#ffffff', d: '#ffffff', e: '#fff0b0', glow: .6, rays: .35, cloud: 1, aur: 0, stars: 0, c1: '#ffffff', c2: '#e2f4ff', c3: '#a6d0f2',
    sun: '#fff4dc', si: 3.5, dir: [.6, 1.5, .8], up: '#cfeaff', down: '#8fa6b8', hi: 1.9, night: 0, clock: 735, az: 45, el: 36, orb: [.90, .19], r: .085, rt: .095, dust: ['#ffffff', .012, .006, 0, .4], birds: 1, lamps: 0, ball: [.46, .17] },
  { isle: 'food', z: '#c23f58', m: '#ff9a52', l: '#ffe49c', ms: .50, g: '#ffdf86', d: '#fff0a0', e: '#ff7a3c', glow: 1.1, rays: 1, cloud: .9, aur: 0, stars: 0, c1: '#fff2c8', c2: '#ffc27c', c3: '#ea8268',
    sun: '#ffc06c', si: 3.9, dir: [.25, .85, 1], up: '#ffc9b0', down: '#8a4a5a', hi: 1.6, night: .3, clock: 1060, az: 48, el: 32, orb: [.30, .37], r: .33, tall: [.5, .20], rt: .36, dust: ['#ffe08a', -.020, .018, 0, .9], birds: 1, lamps: 0, ball: [.50, .18] },
  { isle: 'ride', z: '#27185a', m: '#a23069', l: '#ff8d5a', ms: .76, g: '#ff8a52', d: '#ffd978', e: '#ff4468', glow: .95, rays: .6, cloud: .7, aur: 0, stars: .5, c1: '#ff9f88', c2: '#cd5470', c3: '#6b2b6b',
    sun: '#ff956c', si: 2.7, dir: [-.2, .6, 1], up: '#b78ae0', down: '#4a1f58', hi: 1.6, night: .85, clock: 1150, az: 42, el: 33, orb: [.555, .80], r: .27, tall: [.20, .34], rt: .26, dust: ['#ffb46a', .008, -.020, 1, .8], birds: 0, lamps: 0, ball: null },
  { isle: 'everdusk', z: '#2a1650', m: '#b23a5e', l: '#ff9440', ms: .80, g: '#ff9a45', d: '#ffe08a', e: '#ff5a3c', glow: 1, rays: .5, cloud: .55, aur: 0, stars: .6, c1: '#ffb08a', c2: '#c4527a', c3: '#5a2f78',
    sun: '#ffa676', si: 2.4, dir: [.1, .7, 1], up: '#a99af0', down: '#43235e', hi: 1.75, night: .95, clock: 1220, az: 45, el: 29, orb: [.36, .74], r: .20, tall: [.80, .36], rt: .20, dust: ['#ffffff', .006, .032, 0, 1], birds: 0, lamps: 0, ball: null },
  { isle: 'servers', z: '#060c2e', m: '#1a2c78', l: '#5a55b4', ms: .60, g: '#6a86ea', d: '#eef2ff', e: '#b9c4ee', glow: .55, rays: 0, cloud: .3, aur: 0, stars: 1, c1: '#8d9bea', c2: '#4b55a8', c3: '#272f72',
    sun: '#a6bcff', si: 1.7, dir: [.5, 1, .6], up: '#7488e6', down: '#1c2458', hi: 1.4, night: 1, clock: 1350, az: 47, el: 30, orb: [.10, .22], r: .085, rt: .10, dust: ['#9fe8ff', .006, -.012, 1, .8], birds: 0, lamps: .5, ball: null },
  { isle: null, z: '#040822', m: '#0f1f5a', l: '#2c6394', ms: .60, g: '#4f86c8', d: '#f5f7ff', e: '#b9d2ee', glow: .4, rays: 0, cloud: .12, aur: 1, stars: 1, c1: '#74b0cc', c2: '#3b6299', c3: '#1b2e66',
    sun: '#9adfe6', si: 1.5, dir: [.7, 1.1, .4], up: '#7ba4ea', down: '#152048', hi: 1.35, night: 1, clock: 1435, az: 45, el: 31, orb: [.90, .19], r: .09, rt: .10, dust: ['#a4ffdc', .005, -.014, 1, 1], birds: 0, lamps: 1, ball: null }
];

/* Where each island floats: a = to the right on screen, b = towards you, y = up.
   wide is for landscape screens, near and tall for the first screen on short and long phones. */
const LAYOUT = {
  wide: { yeetly: [-24, 0, 1], street: [3, 8, -2], food: [27, -5, 1], ride: [13.5, -21, 0], everdusk: [28, 23, -1], servers: [-9.5, -19, 1] },
  near: { yeetly: [-18.5, 8, -1.5], street: [0, 0, 1], food: [17.6, 16, -3], ride: [15.5, -11.5, 1.5], everdusk: [-7, 33, -4], servers: [-10.6, -25, -1.5] },
  tall: { yeetly: [-8, 27, 1], street: [0, 1, 0], food: [9, 31, -4], ride: [9, -30, 0], everdusk: [-7, 57, 0], servers: [-9, -27, 1] }
};
/* The little plane circles whatever is on screen: circle size, height, plane size, how far in front of the islands, and what its banner says.
   One entry per stop, in page order. */
const PLANE = [
  [27, 3, 1.35, 60, 'Scroll to fly'], [9.6, 4.4, .72, 0, 'Say hi'], [14.6, 5.6, 1.05, 0, '30 shops open'], [11.8, 6, .85, 0, 'Order up'],
  [12, 5.6, .85, 0, 'Taxi!'], [12, 5.8, .85, 0, 'One more game?'], [13, 3.4, .85, 0, 'Server online'], [22, 5, 1.9, 60, "Let's build"]
];
/* How strong the rainbow is at each stop, and the ringed planet: place on screen (share of width and height), radius (share of height), strength. */
const RAINBOW = [0, .55, 1, .2, 0, 0, 0, 0];
const PLANET = [[.3, .9, .2, 0], [.3, .9, .2, 0], [.3, .9, .2, 0], [.3, .9, .2, 0], [.86, .30, .10, 0], [.60, .34, .16, 0], [.33, .37, .25, 1], [.60, .27, .19, .85]];
/* The red button. Seconds: the fuse, blocks hanging in the air, and when the party ends. */
const FUSE = .85, HANG = 1.7, OVER_AT = 27, BEAT = 128 / 60;
/* Half-size of each island on screen, used to frame it. */
const EXTENT = { yeetly: [8.8, 9, .3], street: [15.5, 12, -1.2], food: [11.5, 10, -2.2], ride: [11.5, 10.8, 0], everdusk: [10.4, 11.2, 1.9], servers: [12.5, 10.5, .4] };

function makeWorld(canvas, still) {
  const T = window.THREE;
  if (!T) return null;
  let gl;
  try { gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }

  const phone = Math.min(screen.width, innerWidth) < 760;
  let ratio = Math.min(devicePixelRatio || 1, phone ? 1.75 : 2);
  ratio = Math.max(1, Math.min(ratio, Math.sqrt(2.1e6 / (innerWidth * innerHeight))));
  gl.setPixelRatio(ratio);
  gl.setClearColor(0, 0);
  gl.shadowMap.enabled = true;
  /* shadow edges: four samples blended, a quarter of the work of the built-in soft shadows */
  gl.shadowMap.type = T.BasicShadowMap;
  T.ShaderChunk.shadowmap_pars_fragment = T.ShaderChunk.shadowmap_pars_fragment.replace(/shadow = texture2DCompare\( shadowMap, shadowCoord.xy, shadowCoord.z \);(\s*#endif)/, `vec2 px = 1. / shadowMapSize, st = shadowCoord.xy * shadowMapSize - .5, fr = fract(st); st = (floor(st) + .5) * px;
    shadow = mix(mix(texture2DCompare(shadowMap, st, shadowCoord.z), texture2DCompare(shadowMap, st + vec2(px.x, 0.), shadowCoord.z), fr.x), mix(texture2DCompare(shadowMap, st + vec2(0., px.y), shadowCoord.z), texture2DCompare(shadowMap, st + px, shadowCoord.z), fr.x), fr.y);$1`);

  /* ---------- small helpers ---------- */
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const H = Math.SQRT1_2;
  const flat = (a, b) => [(a + b) * H, (b - a) * H];
  const cube = new T.BoxGeometry(1, 1, 1);
  const tmpC = new T.Color(), tmpM = new T.Matrix4();

  /* ---------- how a block looks: pixel grain, worn edges, shade near the ground, haze on the rock below ---------- */
  const V = () => new T.Vector3();
  const U = { z: { value: V() }, m: { value: V() }, l: { value: V() }, g: { value: V() }, c1: { value: V() }, c2: { value: V() }, c3: { value: V() }, ms: { value: .5 }, R: { value: new T.Vector2(1, 1) }, clock: { value: 0 }, night: { value: 0 }, unit: { value: 20 }, at: { value: new T.Vector2() }, amt: { value: 0 }, rad: { value: 0 } };
  const HEAD = `uniform vec3 z, m, l, g, c1, c2, c3; uniform vec2 R; uniform vec2 at; uniform float ms, clock, night, unit, amt, rad;
    vec3 skyAt(float y) { return y < ms ? mix(z, m, smoothstep(0., ms, y)) : mix(m, l, smoothstep(ms, 1., y)); }
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }`;
  const FACE = `
    vec3 an = abs(vN); vec2 fu, fh;
    if (an.y > .5) { fu = vL.xz; fh = vS.xz * .5; } else if (an.x > .5) { fu = vL.zy; fh = vS.zy * .5; } else { fu = vL.xy; fh = vS.xy * .5; }
    float fp = max(fwidth(fu.x), fwidth(fu.y)) + 1e-5, big = smoothstep(.2, .45, min(fh.x, fh.y) * 2.);`;
  /* burst runs from 0, built, to 1, gone. In between every block is on its own way out: tops leave first, and all of it turns like a storm. */
  const FLING = `uniform float burst; mat3 gR; vec3 gO; float gS, gE;
    void fling() { gE = 0.; gR = mat3(1.); gO = vec3(0.); gS = 1.;
      #ifdef USE_INSTANCING
      if (burst > 0.) {
        vec3 c = instanceMatrix[3].xyz, h = fract(sin(vec3(dot(c, vec3(12.98, 78.23, 37.71)), dot(c, vec3(39.34, 11.13, 83.15)), dot(c, vec3(73.15, 52.23, 9.15)))) * 4375.85);
        float late = h.x * .55 + clamp((c.y + 7.) / 17., 0., 1.) * .45, e = clamp(burst * 1.75 - .75 * (1. - late), 0., 1.), a = e * e * (1.2 + h.y * 2.4), w = 1. + e * (.7 + h.z * 1.7);
        vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * c.xz * w + (h.yz - .5) * e * 16.;
        gO = vec3(q.x, c.y + e * (h.y - .36) * 32. + sin(e * 3.14) * 3., q.y) - c; gS = 1. - smoothstep(.70, 1., e); gE = e;
        vec3 x = normalize(h - .5); float g = e * (3. + 8. * h.z), s = sin(g), k = cos(g), o = 1. - k;
        gR = mat3(o * x.x * x.x + k, o * x.x * x.y + x.z * s, o * x.z * x.x - x.y * s, o * x.x * x.y - x.z * s, o * x.y * x.y + k, o * x.y * x.z + x.x * s, o * x.z * x.x + x.y * s, o * x.y * x.z - x.x * s, o * x.z * x.z + k);
      }
      #endif
    }`;
  const TOSS = `#include <begin_vertex>
        #ifdef USE_INSTANCING
          if (burst > 0.) { vec3 sz = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); transformed = (gR * (position * sz * gS) + gO) / sz; }
        #endif`;
  const loosen = (sh, burst) => { sh.uniforms.burst = burst; sh.vertexShader = FLING + '\n' + sh.vertexShader.replace('void main() {', 'void main() { fling();').replace('#include <begin_vertex>', TOSS).replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\n if (burst > 0.) transformedNormal = normalMatrix * (gR * normal);'); };
  const WHOLE = { value: 0 };
  function dress(mat, water, burst = WHOLE, beast) {
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, U); loosen(sh, burst);
      if (beast) sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * .42;');
      sh.vertexShader = 'varying vec3 vL, vS, vN, vP; varying float vSeed, vFly;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vN = normal; vFly = gE;
        #ifdef USE_INSTANCING
          vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vL = position * vS; vP = (instanceMatrix * vec4(position, 1.)).xyz;
          vSeed = fract(dot(instanceMatrix[3].xyz, vec3(.7137, .3719, .5413)));
        #else
          vS = vec3(1.); vL = position; vP = position; vSeed = 0.;
        #endif`);
      sh.fragmentShader = 'varying vec3 vL, vS, vN, vP; varying float vSeed, vFly;\n' + HEAD + '\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n if (vFly > 0.) { vec3 hot = .5 + .5 * cos(6.2832 * (vSeed * 5. + vec3(0., .33, .67))); diffuseColor.rgb = mix(diffuseColor.rgb, hot * hot * 1.1, smoothstep(.03, .32, vFly) * .72); }\n' + FACE + (water ? `
        vec2 wc = floor(vP.xz * 5. + .01); float w1 = hash(wc * .37 + floor(clock * 1.6 + hash(wc) * 3.)), w2 = sin(wc.x * .9 + wc.y * .6 - clock * 2.2) * .5 + .5;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .95, 1.), step(.86, w1) * .55 * w2 + pow(w2, 6.) * .18);
      ` : `
        float grain = hash(floor((fu + fh) * 5. + .001) * .173 + vSeed * 7.31) - .5;
        diffuseColor.rgb *= 1. + grain * .24 * big * (1. - smoothstep(.07, .19, fp));
        float edge = min(fh.x - abs(fu.x), fh.y - abs(fu.y)), line = (1. - smoothstep(.0, 1.5, edge / max(fp, .028))) * big;
        diffuseColor.rgb *= 1. + line * (an.y > .5 ? .16 : .22);
        if (an.y < .5) diffuseColor.rgb *= vP.y > -.02 ? mix(.66, 1., smoothstep(-.1, 1.5, vP.y)) : mix(1., .80, smoothstep(-.5, -1.4, vP.y));
      `)).replace('#include <dithering_fragment>', `#include <dithering_fragment>
        gl_FragColor.rgb = mix(gl_FragColor.rgb, skyAt(1. - gl_FragCoord.y / R.y), smoothstep(-1.2, -8.5, vP.y) * .82);
        float sd = length(gl_FragCoord.xy - at) / R.y; vec3 spill = g * (exp(-sd * 3.8) * mix(.34, .15, smoothstep(.12, .3, rad)) + exp(-sd * 1.6) * .06) * amt; gl_FragColor.rgb = 1. - (1. - gl_FragColor.rgb) * (1. - spill);`);
    };
    mat.customProgramCacheKey = () => water ? 'water' : beast ? 'beast' : 'block';
    return mat;
  }
  /* each island has its own set of materials, so that it can fly apart by itself */
  const SETS = [];
  function matSet() {
    const burst = { value: 0 }, win = () => dress(new T.MeshLambertMaterial({ emissive: '#ffb84f', emissiveIntensity: 0 }), false, burst), bare = (m, key) => { m.onBeforeCompile = sh => loosen(sh, burst); m.customProgramCacheKey = () => key; return m; };
    const set = { burst, mats: [dress(new T.MeshLambertMaterial(), false, burst), win(), win(), bare(new T.MeshBasicMaterial(), 'lit'), dress(new T.MeshLambertMaterial(), true, burst)], depth: bare(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), 'depth') };
    SETS.push(set); return set;
  }
  const plain = matSet(); let kitSet = plain;
  const shader = (o) => new T.ShaderMaterial({ depthWrite: false, transparent: true, ...o, uniforms: { ...U, ...o.uniforms } });
  const ADD = { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor };

  /* soft shade where something stands on the ground, and pools of lamplight at night */
  const quad = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const FLAT = 'varying vec2 vQ, vH; varying vec3 vC; void main() { vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[2].xyz)); vQ = position.xz * s; vH = s * .5; vC = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }';
  const shadeMat = shader({ vertexShader: FLAT, fragmentShader: HEAD + 'varying vec2 vQ, vH; varying vec3 vC; void main() { float s = vC.r, e = length(max(abs(vQ) - vH + s, 0.)) / s; gl_FragColor = vec4(mix(vec3(.12, .06, .24), z * .35, .5), (1. - smoothstep(0., 1., e)) * .46); }', polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const poolMat = shader({ ...ADD, vertexShader: FLAT, fragmentShader: HEAD + 'varying vec2 vQ, vH; varying vec3 vC; void main() { float a = max(0., 1. - length(vQ / vH)); gl_FragColor = vec4(vC * a * a * .85 * smoothstep(.1, .9, night), 0.); }', polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  /* halos around everything that is lit. aHalo: size in blocks, and 1 if it only shows after dark */
  const haloMat = shader({ ...ADD, vertexShader: HEAD + 'attribute vec2 aHalo; attribute vec3 aCol; varying vec3 vC; void main() { vC = aCol * mix(.30, 1., night) * mix(1., smoothstep(.1, .9, night), aHalo.y); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); p.z -= .008 * p.w; gl_Position = max(vC.r, max(vC.g, vC.b)) < .02 ? vec4(2., 2., 2., 1.) : p; gl_PointSize = min(300., aHalo.x * unit * .84); }', fragmentShader: 'varying vec3 vC; void main() { float a = 1. - length(gl_PointCoord - .5) * 2.; if (a < .06) discard; gl_FragColor = vec4(vC * (a * a * a * .56 + a * a * .13) * (1. - .75 * smoothstep(.62, .95, a)), 0.); }' });
  const halos = (list, group) => {
    const geo = new T.BufferGeometry(), pos = [], h = [], c = [];
    list.forEach(([x, y, z, size, col, dark]) => { if (!size) return; pos.push(x, y, z); h.push(size, dark ? 1 : 0); tmpC.set(col).convertLinearToSRGB(); c.push(tmpC.r, tmpC.g, tmpC.b); });
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('aHalo', new T.Float32BufferAttribute(h, 2)); geo.setAttribute('aCol', new T.Float32BufferAttribute(c, 3));
    const p = new T.Points(geo, haloMat); p.frustumCulled = false; p.renderOrder = 6; group.add(p); return p;
  };
  const decals = (list, mat, order, group) => {
    const q = new T.InstancedMesh(quad, mat, list.length);
    list.forEach(([x, y, z, w, d, r, g, b], n) => { q.setMatrixAt(n, tmpM.makeScale(w, 1, d).setPosition(x, y, z)); q.setColorAt(n, tmpC.setRGB(r, g, b, T.LinearSRGBColorSpace)); });
    q.renderOrder = order; group.add(q); return q;
  };

  const pools = [];
  /* A kit collects boxes, then turns them into a few instanced meshes. */
  class Kit {
    constructor() { this.b = [[], [], [], [], []]; this.feet = []; this.halo = []; this.pool = []; }
    /* x and z are the centre, y is the underside. kind: 0 solid, 1 window, 2 late window, 3 always lit, 4 water */
    box(x, y, z, w, h, d, c, kind = 0, vary = 0) {
      this.b[kind].push([x, y + h / 2, z, w, h, d, c, vary ? (rnd() - .5) * vary : 0]);
      if (!y && !kind && h > .3 && w > .25 && d > .25) this.feet.push([x, z, w, d, h]);
      return this;
    }
    /* a light: halo always or only at night, and a pool on the ground below it */
    light(x, y, z, size, c = '#ffb95e', dark = 1, pool = 0) { this.halo.push([x, y, z, size, c, dark]); if (pool) { tmpC.set(c).convertLinearToSRGB(); this.pool.push([x, .03, z, pool, pool, tmpC.r, tmpC.g, tmpC.b]); } return this; }
    into(group, shadow = true, ground = false) {
      this.b.forEach((list, i) => {
        if (!list.length) return;
        /* nearest first, so the graphics card can skip whatever is covered */
        list.sort((p, q) => (q[0] + q[2]) * .6 + q[1] * .53 - (p[0] + p[2]) * .6 - p[1] * .53);
        const m = new T.InstancedMesh(cube, kitSet.mats[i], list.length); m.customDepthMaterial = kitSet.depth;
        list.forEach(([x, y, z, w, h, d, c, v], n) => {
          m.setMatrixAt(n, tmpM.makeScale(w, h, d).setPosition(x, y, z));
          tmpC.set(c); if (v) tmpC.offsetHSL(0, 0, v);
          m.setColorAt(n, tmpC);
        });
        m.castShadow = shadow && i < 3; m.receiveShadow = i !== 3;
        group.add(m);
        if (!i) group.userData.solid = m;
      });
      if (ground && this.feet.length) decals(this.feet.map(([x, z, w, d, h]) => { const s = Math.min(.75, .22 + h * .16); return [x, .022, z, w + s * 2, d + s * 2, s * 1.5, 0, 0]; }), shadeMat, 1, group);
      if (this.pool.length) pools.push(decals(this.pool, poolMat, 2, group));
      if (this.halo.length) halos(this.halo, group);
      return group;
    }
  }

  const GROUND = {
    grass: ['#86c45a', '#7a4f37', '#8d8a93'], sage: ['#9dbf83', '#6d5a45', '#6f7f78'], pave: ['#e6dccb', '#8a6a52', '#8d8a93'],
    slate: ['#8b93a8', '#5a5570', '#4d4a63'], blossom: ['#f4a9c0', '#8a5563', '#8d8a93'], violet: ['#a98be0', '#5a4a86', '#5d5a78'],
    snow: ['#f4f8ff', '#9db4cf', '#7f92ad'], wheat: ['#e8c25a', '#8f6236', '#8d8a93'], lava: ['#d8502f', '#5a2a2a', '#3f3038'],
    honey: ['#f2b233', '#a8661f', '#8d7a63'], stone: ['#a9adb8', '#7d818d', '#666a77']
  };

  /* A floating slab: a top layer, soil, then rock that hangs lower towards the middle.
     Soil and rock are only built where the camera can see them, which is most of the saving on slow machines. */
  const WATER = '#35b4dc', ORE = ['#5ff0ff', '#ffd24a', '#ff6a5a', '#5dffa4'];
  function slab(k, rx, rz, pow, hang, ground, top) {
    const [g, soil, rock] = GROUND[ground], cells = new Map(), at = (x, z) => cells.get(x + ',' + z), open = [], drip = tmpC.set(g).offsetHSL(0, .02, -.05).getStyle();
    for (let x = -rx; x <= rx; x++) for (let z = -rz; z <= rz; z++) {
      const n = Math.abs(x / (rx + .5)) ** pow + Math.abs(z / (rz + .5)) ** pow, t = top && top(x, z);
      if (n > 1 - (n > .8 && t !== WATER ? rnd() * .16 : 0)) continue;
      const s = .9 + rnd() * .9, r = (1 - n) * hang * (.75 + rnd() * .5);
      cells.set(x + ',' + z, { x, z, s, r: r > .5 ? r : 0, t });
    }
    cells.forEach(({ x, z, s, r, t }) => {
      const sides = [at(x + 1, z), at(x, z + 1)], shows = q => sides.some(c => !c || c.s + c.r < q), wet = t === WATER;
      k.box(x, -.5, z, 1, wet ? .3 : t ? .46 : .5, 1, t || g, wet ? 4 : 0, wet ? 0 : .045);
      if (!t) open.push([x, z]);
      if (shows(s)) k.box(x, -.5 - s, z, 1, s, 1, soil, 0, .05);
      if (r && shows(s + r)) k.box(x, -.5 - s - r, z, 1, r, 1, rock, 0, .06);
      sides.forEach((c, e) => {
        if (!c && !wet) for (let i = 0; i < 3; i++) { const q = (i - 1) * .34, h = .08 + rnd() * rnd() * .75; k.box(e ? x + q : x + .53, -.5 - h, e ? z + .53 : z + q, e ? .33 : .07, h + .02, e ? .07 : .33, t && t !== WATER ? drip : g, 0, .05); }
        const deep = c ? c.s + c.r : s;
        if (r > 1 && s + r - deep > .7 && rnd() < .10) { const c2 = pick(ORE), y = -.5 - deep - rnd() * (s + r - deep - .5) - .3, q = (rnd() - .5) * .5; k.box(e ? x + q : x + .5, y, e ? z + .5 : z + q, e ? .26 : .06, .26, e ? .06 : .26, c2, 3).light(e ? x + q : x + .6, y + .13, e ? z + .6 : z + q, 2.2, c2, 1); }
      });
    });
    return open;
  }
  /* flowers and tufts of grass, wherever nothing else stands */
  function garnish(k, cells, n, heads, blade = '#6fb04a') {
    for (let i = 0; i < n; i++) {
      const c = pick(cells), x = c[0] + (rnd() - .5) * .8, z = c[1] + (rnd() - .5) * .8;
      if (k.feet.some(f => Math.abs(f[0] - x) < f[2] / 2 + .18 && Math.abs(f[1] - z) < f[3] / 2 + .18)) continue;
      const h = .14 + rnd() * .2; k.box(x, 0, z, .09, h, .09, blade, 0, .08);
      if (rnd() < .62) k.box(x, h, z, .2, .16, .2, pick(heads)); else k.box(x + .13, 0, z + .06, .08, h * .7, .08, blade, 0, .1).box(x - .1, 0, z - .1, .08, h * .8, .08, blade, 0, .1);
    }
  }
  /* water leaving the island: it breaks into single blocks as it falls. side: 0 leaves to +x, 1 leaves to +z */
  const fallMat = shader({ side: T.DoubleSide, depthWrite: true, vertexShader: 'varying vec2 vQ; varying vec2 vF; uniform vec2 size; void main() { vF = size; vQ = uv * size; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: HEAD + `varying vec2 vQ, vF; uniform vec3 lit; void main() {
      float down = vF.y - vQ.y, cx = floor(vQ.x * 5.), sp = 3.2 + hash(vec2(cx, 3.)) * 1.6, v = down * 5. - clock * sp * 5. * .55, cy = floor(v), r = hash(vec2(cx, cy * .37 + 1.)), far = down / vF.y;
      if (hash(vec2(cx + 7., cy)) < smoothstep(.30, 1., far) * 1.05) discard;
      vec3 c = mix(vec3(.13, .62, .84), vec3(.86, .98, 1.), step(.62, r) * .55 + smoothstep(.25, 1., far) * .5 + (1. - smoothstep(0., .5, down)) * .5);
      gl_FragColor = vec4(mix(c * lit, skyAt(1. - gl_FragCoord.y / R.y), smoothstep(.35, 1., far) * .45), 1.); }` });
  const lit = { value: V() };
  function fall(g, x, z, w, len, side) {
    const m = fallMat.clone(); Object.assign(m.uniforms, U, { size: { value: new T.Vector2(w, len) }, lit });
    [.16, .34].forEach((off, i) => { const p = new T.Mesh(new T.PlaneGeometry(w - i * .4, len - i * 1.2), m); if (side) p.position.set(x, -.2 - (len - i * 1.2) / 2, z + off); else { p.rotation.y = Math.PI / 2; p.position.set(x + off, -.2 - (len - i * 1.2) / 2, z); } g.add(p); });
  }
  function tree(k, x, z, s = 1, c = '#4f9b52') {
    k.box(x, 0, z, .3 * s, 1 * s, .3 * s, '#6d452f').box(x, .75 * s, z, 1.5 * s, .8 * s, 1.5 * s, c, 0, .04).box(x + .12 * s, 1.5 * s, z - .08 * s, 1.05 * s, .55 * s, 1.05 * s, c, 0, .05).box(x, 2 * s, z, .55 * s, .3 * s, .55 * s, c, 0, .08);
    for (let i = 0; i < 6; i++) { const a = rnd() * 6.3, r = (.62 + rnd() * .22) * s, q = (.42 + rnd() * .35) * s; k.box(x + Math.cos(a) * r, (.7 + rnd() * .8) * s, z + Math.sin(a) * r, q, q, q, c, 0, .12); }
  }
  function lamp(k, x, z, h = 1.8) {
    k.box(x, 0, z, .3, .16, .3, '#2f3644').box(x, .16, z, .11, h - .16, .11, '#2f3644').box(x, h, z, .36, .34, .36, '#ffe6a3', 1).box(x, h + .34, z, .44, .08, .44, '#2f3644').light(x, h + .1, z, 4.6, '#ffb352', 1, 4.2);
  }
  function person(k, x, z, shirt, skin, hair, y = 0) {
    k.box(x, y, z, .36, .42, .26, '#2c3350').box(x, y + .42, z, .5, .5, .32, shirt).box(x, y + .92, z, .38, .36, .36, skin).box(x, y + 1.2, z, .44, .16, .42, hair).box(x - .05, y + 1.0, z - .17, .4, .3, .1, hair);
  }
  /* Blocks of flats, offices: windows on the two sides that face the camera. */
  function tower(k, x, z, w, d, h, c, trim = '#ffffff') {
    k.box(x - w * .2, h + .18, z - d * .15, w * .34, .5, d * .3, trim).box(x + w * .22, h + .18, z + d * .1, .1, 1.1, .1, '#3a4054').box(x + w * .22, h + 1.28, z + d * .1, .18, .18, .18, '#ff5a4a', 3).light(x + w * .22, h + 1.4, z + d * .1, 2.4, '#ff5a4a', 1);
    k.box(x, 0, z, w, h, d, c).box(x, h, z, w + .16, .18, d + .16, trim);
    for (let y = .7; y < h - .5; y += .95) {
      for (let i = 0, n = Math.floor(w / .75); i < n; i++) k.box(x - w / 2 + (i + .5) * w / n, y, z + d / 2, .38, .5, .06, '#bfe3f2', rnd() < .55 ? 1 : 2);
      for (let i = 0, n = Math.floor(d / .75); i < n; i++) k.box(x + w / 2, y, z - d / 2 + (i + .5) * d / n, .06, .5, .38, '#bfe3f2', rnd() < .55 ? 1 : 2);
    }
  }
  function house(k, x, z, c, roof) {
    k.box(x, 0, z, 2, 1.5, 1.8, c).box(x, 1.5, z, 2.3, .35, 2.1, roof).box(x, 1.85, z, 1.7, .35, 2.1, roof).box(x, 2.2, z, 1, .35, 2.1, roof).box(x + .65, 1.9, z - .5, .3, .9, .3, '#8b5a48');
    k.box(x - .45, 0, z + .9, .5, .95, .08, '#6b3a2a').box(x + .45, .6, z + .9, .55, .5, .06, '#cfeaf5', 1).box(x + 1, .6, z, .06, .5, .6, '#cfeaf5', 2);
  }
  /* A picture made of blocks, standing upright and facing +z. */
  function pixels(k, rows, pal, s, d, z = 0, kind = 0) {
    const w = rows[0].length;
    rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) k.box((i - (w - 1) / 2) * s, (rows.length - 1 - j) * s, z, s, s, d, pal[ch], kind); }));
  }
  const facing = () => { const g = new T.Group(); g.rotation.y = Math.PI / 4; return g; };
  function padlock() {
    const g = facing(), k = new Kit();
    k.box(0, 0, 0, 1.7, 1.35, .7, '#ffc93c').box(0, .45, .36, .3, .45, .06, '#5b3410').box(-.5, 1.35, 0, .28, .7, .34, '#dfe4ee').box(.5, 1.35, 0, .28, .7, .34, '#dfe4ee').box(0, 2.05, 0, 1.28, .28, .34, '#dfe4ee');
    return k.into(g);
  }
  const ring = (x, z, r) => Math.max(Math.abs(x), Math.abs(z)) === r || Math.max(Math.abs(x), Math.abs(z)) === r - 1;

  /* Closed square loop with rounded corners, walked by distance. */
  function loop(r, c) {
    const s = r - c, q = Math.PI * c / 2, side = 2 * s, len = 4 * (side + q);
    return {
      len, at(d) {
        d = ((d % len) + len) % len;
        const n = Math.floor(d / (side + q)), e = d - n * (side + q);
        let x, z, a = 0;
        if (e < side) { x = -s + e; z = r; } else { a = (e - side) / c; x = s + Math.sin(a) * c; z = s + Math.cos(a) * c; }
        for (let i = 0; i < n; i++) [x, z] = [z, -x];
        return [x, z, a + n * Math.PI / 2];
      }
    };
  }

  const scene = new T.Scene();
  const isles = {};
  const pickers = [], ticks = [], later = [], zone0 = [], zone1 = [];
  const zone = (isle, x, y, z, w, h, d, data) => {
    const m = new T.Mesh(cube); m.visible = false; m.position.set(x, y + h / 2, z); m.scale.set(w, h, d);
    m.userData = { isle, ...data }; isles[isle].g.add(m); pickers.push(m);
  };
  function isle(name, label, sub, top, draw) {
    const g = new T.Group(), k = new Kit(), set = kitSet = matSet(), first = later.length;
    isles[name] = { g, label, sub, top, phase: rnd() * 6, set, soft: null };
    draw(k, g); k.into(g, true, true); scene.add(g); kitSet = plain;
    for (let n = first; n < later.length; n++) { const f = later[n]; later[n] = () => { kitSet = set; f(); kitSet = plain; }; }
  }

  const puffMat = new T.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffd9c0', emissiveIntensity: .25 });
  function picture(src, done) {
    if (!src) return;
    const im = new Image(); im.onload = () => { const t = new T.Texture(im); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; done(t); Object.values(isles).forEach(o => { o.soft = null; }); }; im.src = src;
  }
  /* the real home page of each website, on the front of its shop */
  function screens(g, panes) {
    picture(typeof WINDOWS === 'string' ? WINDOWS : '', map => {
      const geo = new T.PlaneGeometry(1.8, 1.14), m = new T.InstancedMesh(geo, new T.MeshBasicMaterial({ map }), panes.length), at = new Float32Array(panes.length * 2);
      panes.forEach(([x, y, z, n], i) => { m.setMatrixAt(i, tmpM.makeTranslation(x, y, z)); at[i * 2] = n % 6 / 6; at[i * 2 + 1] = 1 - (Math.floor(n / 6) + 1) / 5; });
      geo.setAttribute('aAt', new T.InstancedBufferAttribute(at, 2));
      m.material.onBeforeCompile = sh => { sh.vertexShader = 'attribute vec2 aAt;\n' + sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vMapUv = aAt + uv * vec2(1. / 6., 1. / 5.);'); };
      g.add(m);
    });
  }
  /* the networks are wired together, with packets running along the wires */
  function cables(g, nodes) {
    const list = [], a = new T.Vector3(), b = new T.Vector3(), o = new T.Object3D();
    nodes.forEach((n, i) => { if (!i) return; const near = nodes.slice(0, i).map((q, j) => [Math.hypot(q[0] - n[0], q[2] - n[2]), j]).sort((p, q) => p[0] - q[0]); near.slice(0, i % 3 ? 1 : 2).forEach(([, j]) => list.push([n, nodes[j], rnd()])); });
    const wire = new T.InstancedMesh(cube, new T.MeshBasicMaterial(), list.length), dot = new T.InstancedMesh(cube, new T.MeshBasicMaterial(), list.length);
    list.forEach(([p, q], i) => { a.set(p[0], p[1], p[2]); b.set(q[0], q[1], q[2]); o.position.copy(a).add(b).multiplyScalar(.5); o.lookAt(b); o.scale.set(.07, .07, a.distanceTo(b)); o.updateMatrix(); wire.setMatrixAt(i, o.matrix); wire.setColorAt(i, tmpC.set('#4a7fd0')); dot.setColorAt(i, tmpC.set(p[3])); });
    dot.frustumCulled = false; g.add(wire, dot);
    ticks.push(t => { list.forEach(([p, q, s], i) => { const f = (t * .22 + s) % 1; dot.setMatrixAt(i, tmpM.makeScale(.22, .22, .22).setPosition(lerp(p[0], q[0], f), lerp(p[1], q[1], f), lerp(p[2], q[2], f))); }); dot.instanceMatrix.needsUpdate = true; });
  }

  /* ---------- Yeetly: people talking under their own logo ---------- */
  isle('yeetly', 'Yeetly', 'Chat app', 9.2, (k, g) => {
    const pads = [[-2.4, 3, '#edb8b1', '#c46f6a', '#f6c9a5', '#a0522d'], [3.4, 3.5, '#f0ea97', '#2a5444', '#c68863', '#1f1a17'], [3.4, -1.8, '#c7b5e3', '#7fa37a', '#6f4630', '#5b3a29']];
    const grass = slab(k, 6, 6, 2.6, 5, 'sage', (x, z) => {
      const d = Math.hypot(x, z);
      return x > 1 && (z === 0 || z === 1) ? WATER : pads.some(p => Math.hypot(x - p[0], z - p[1]) < 1.35) ? '#f7f3dc' : d < 1.9 ? '#e6e8c0' : 0;
    });
    fall(g, 6.5, .5, 1.94, 10.5, 0);
    [[-4.6, -2.2, 1.35], [-3.2, -4.4, 1.15], [-5, 1.1, .95], [1.4, -4.9, 1.05], [4.6, -3.6, .8]].forEach(([x, z, s], i) => tree(k, x, z, s, i % 2 ? '#f3a9bd' : '#3f8a5e'));
    /* the app itself, standing on the island */
    const slate = facing(), body = new Kit();
    body.box(0, 0, 0, 3.4, 6.75, .5, '#16302a').box(0, -.02, 0, 3.9, .3, 1.3, '#dfe6b4').box(1.74, 4.2, 0, .1, .9, .22, '#e3dd7b').light(0, 3.4, 1, 10, '#7fe0a0', 1);
    body.into(slate); slate.position.set(0, 0, 0); g.add(slate);
    const face = new T.Mesh(new T.PlaneGeometry(3.06, 6.28), new T.MeshBasicMaterial({ color: '#122620' })); face.position.set(0, 3.4, .27); slate.add(face);
    picture(typeof YEETLY === 'string' ? YEETLY : '', t => { face.material = new T.MeshBasicMaterial({ map: t }); });
    k.feet.push([.35, -.35, 2.6, 2.6, 4]);
    pads.forEach((p, i) => {
      person(k, p[0], p[1], p[3], p[4], p[5]);
      const b = facing(), q = new Kit();
      q.box(0, 0, 0, 1.5, .85, .22, i === 1 ? '#ffffff' : p[2]).box(-.4, -.25, 0, .28, .28, .22, i === 1 ? '#ffffff' : p[2]);
      [-.4, 0, .4].forEach(x => q.box(x, .33, .12, .2, .2, .06, '#122620'));
      q.into(b); b.position.set(p[0], 1.95, p[1]); b.scale.setScalar(1.15); g.add(b);
      ticks.push(t => { const c = (t * .42 + i / 3) % 1, s = 1.15 * (still ? 1 : c < .06 ? c / .06 : c < .62 ? 1 : c < .68 ? (.68 - c) / .06 : 0); b.scale.setScalar(Math.max(s, .001)); });
    });
    const sign = facing(), back = new Kit(), q = new Kit(), s = .56;
    pixels(back, ['.sssssssss.', 'sssssssssss', 'sssssssssss', 'sssssssssss', 'sssssssssss', 'sssssssssss', '.sssssssss.'], { s: '#b2cbae' }, s, .6);
    pixels(q, ['.yyyyyyyyy.', 'yyddyyyddyy', 'yyyddyyddyy', 'yyyyddddyyy', 'yyyyyddyyyy', 'yyyyyddyyyy', 'yyyyddyyyyy', '.yyyyyyyyy.', '...yyy.....', '...yy......', '...y.......'], { y: '#efe886', d: '#122620' }, s, .7);
    const bg = back.into(new T.Group()); bg.position.set(1.1, 2.3, -.9); bg.rotation.z = -.14;
    const fg = q.into(new T.Group()); fg.rotation.z = .12;
    sign.add(bg, fg); sign.scale.setScalar(.56); sign.position.set(1.95, 5.1, -.95); g.add(sign);
    garnish(k, grass, 90, ['#f7b7c8', '#ffffff', '#f4e36a', '#c7b5e3']);
    ticks.push(t => { sign.position.y = 5.1 + Math.sin(t * 1.1) * .16; });
  });
  zone('yeetly', 0, -2, 0, 12, 11, 12, { go: '#yeetly' });

  /* ---------- The street: one shop per website ---------- */
  const ORNAMENT = {
    cup: (b) => b(0, 0, 0, .8, .7, .8, '#fff').call(0, .7, 0, .62, .06, .62, '#5a3418').call(.52, .2, 0, .24, .32, .2, '#fff'),
    dumbbell: (b) => b(0, .22, 0, 1.2, .16, .16, '#cfd3da').call(-.55, 0, 0, .28, .6, .6, '#e5342b').call(.55, 0, 0, .28, .6, .6, '#e5342b'),
    flame: (b) => b(0, 0, 0, .8, .45, .5, '#e8541f').call(.1, .45, 0, .5, .4, .4, '#ff9a2e').call(0, .85, 0, .24, .32, .24, '#ffe07a'),
    columns: (b) => b(-.6, 0, .3, .2, .8, .2, '#f4efe4').call(0, 0, .3, .2, .8, .2, '#f4efe4').call(.6, 0, .3, .2, .8, .2, '#f4efe4').call(0, .8, .1, 1.7, .2, 1, '#f4efe4').call(0, 1, .1, 1, .2, 1, '#c49a4a'),
    camera: (b) => b(0, 0, 0, 1.2, .8, .5, '#3a3d45').call(0, .16, .3, .5, .5, .24, '#cfe7f2').call(-.34, .8, 0, .3, .16, .3, '#e11d48'),
    antenna: (b) => b(0, 0, 0, .14, 1.5, .14, '#dfe4ee').call(0, .8, 0, .9, .12, .12, '#dfe4ee').call(0, 1.5, 0, .28, .28, .28, '#ff5a4a'),
    tooth: (b) => b(0, .4, 0, .95, .65, .6, '#fff').call(-.27, 0, 0, .3, .45, .45, '#fff').call(.27, 0, 0, .3, .45, .45, '#fff'),
    balloon: (b) => b(0, 0, 0, .45, .35, .45, '#8a5a3c').call(0, .85, 0, 1.2, 1, 1.2, '#12bfb2').call(0, .85, 0, .4, 1.04, 1.24, '#fff3d0').call(0, 1.85, 0, .75, .25, .75, '#12bfb2'),
    bars: (b) => b(-.55, 0, 0, .25, .5, .3, '#c9b4ff').call(-.18, 0, 0, .25, 1, .3, '#a886ff').call(.18, 0, 0, .25, .7, .3, '#ff8ac9').call(.55, 0, 0, .25, 1.2, .3, '#ffb072'),
    dog: (b) => b(0, .3, 0, .9, .45, .4, '#c98a50').call(.5, .6, 0, .42, .42, .42, '#c98a50').call(.76, .62, 0, .2, .2, .24, '#fff').call(-.3, 0, 0, .16, .3, .3, '#a86c38').call(.3, 0, 0, .16, .3, .3, '#a86c38').call(-.5, .7, 0, .12, .35, .12, '#a86c38'),
    car: (b) => b(0, .14, 0, 1.6, .32, .75, '#e01b38').call(-.1, .46, 0, .8, .26, .65, '#20242c').call(-.5, 0, 0, .3, .28, .82, '#111').call(.5, 0, 0, .3, .28, .82, '#111').call(-.78, .5, 0, .12, .2, .75, '#e01b38'),
    cake: (b) => b(0, 0, 0, 1.1, .4, 1.1, '#6b3f2c').call(0, .4, 0, 1.14, .12, 1.14, '#ffd9e2').call(0, .52, 0, .7, .32, .7, '#6b3f2c').call(0, .84, 0, .74, .1, .74, '#ffd9e2').call(0, .94, 0, .2, .2, .2, '#e5342b'),
    prism: (b) => b(-.3, 0, 0, .5, .5, .5, '#ff4fb0').call(.3, 0, 0, .5, .5, .5, '#3fd0ff').call(0, .5, 0, .5, .5, .5, '#ffe04a'),
    coin: (b) => b(0, 0, 0, .7, .95, .2, '#ffd34d').call(0, .12, 0, .95, .7, .2, '#ffd34d').call(0, .25, .1, .16, .45, .06, '#a8741a'),
    rocket: (b) => b(0, .3, 0, .6, 1.5, .6, '#f4f6fa').call(0, 1.8, 0, .4, .35, .4, '#ff5a4a').call(0, 2.15, 0, .18, .25, .18, '#ff5a4a').call(0, 1.15, .3, .28, .28, .06, '#38bdf8').call(-.42, .1, 0, .24, .65, .3, '#ff5a4a').call(.42, .1, 0, .24, .65, .3, '#ff5a4a').call(0, .05, 0, .36, .25, .36, '#ffc93c'),
    clock: (b) => b(0, 0, 0, 1, 1.2, .4, '#a67c3a').call(0, .2, .2, .76, .76, .06, '#fff').call(0, .56, .25, .08, .32, .04, '#222').call(.12, .54, .25, .26, .08, .04, '#222'),
    barrel: (b) => b(0, 0, 0, .9, 1, .9, '#9a5f2c').call(0, .16, 0, .96, .12, .96, '#4a3a30').call(0, .72, 0, .96, .12, .96, '#4a3a30'),
    boat: (b) => b(0, 0, 0, 1.5, .32, .6, '#fff').call(-.1, .32, 0, .85, .28, .46, '#dcecf7').call(-.2, .6, 0, .4, .2, .4, '#fff').call(0, .06, 0, 1.54, .1, .64, '#1e9be0'),
    robot: (b) => b(0, 0, 0, .7, .6, .45, '#c6ccd6').call(0, .66, 0, .56, .46, .46, '#eef1f6').call(-.13, .82, .22, .12, .12, .06, '#22b455').call(.13, .82, .22, .12, .12, .06, '#22b455').call(-.46, .1, 0, .18, .5, .22, '#8f97a5').call(.46, .1, 0, .18, .5, .22, '#8f97a5'),
    statue: (b) => b(0, 0, 0, .8, .3, .8, '#c3c3ca').call(0, .3, 0, .4, .6, .4, '#f4f4f6').call(.14, .85, 0, .5, .4, .32, '#f4f4f6').call(-.12, 1.2, 0, .3, .4, .3, '#f4f4f6'),
    bottle: (b) => b(0, 0, 0, .85, .8, .5, '#d9e0b0').call(0, .8, 0, .3, .2, .3, '#8f8a5e').call(0, 1, 0, .5, .3, .4, '#3a3a2a'),
    horn: (b) => b(0, 0, 0, .7, .5, .7, '#4a3524').call(0, .5, 0, .2, .4, .2, '#e0a030').call(.1, .85, .1, .5, .4, .5, '#f0b848').call(.2, 1.05, .25, .85, .7, .4, '#ffcf6a')
  };
  isle('street', '30 websites', 'One shop each', 6, (k, g) => {
    const cols = Math.ceil(WEBSITES.length / 3), step = 2.35, rows = [-5.9, -.9, 4.1], tall = [3.7, 3.35, 3.1], panes = [];
    const rx = Math.ceil(cols * step / 2) + 1;
    const grass = slab(k, rx, 8, 9, 7, 'grass', (x, z) => z === 8 && x > -9 && x < 3 ? WATER : Math.abs(x) >= rx ? 0 : z === -3 || z === 2 || z === 7 ? '#4f5668' : z > -8 && z < 8 ? GROUND.pave[0] : 0);
    [-3, 2, 7].forEach(z => { for (let x = -rx + 2; x < rx; x += 2) k.box(x, -.04, z, .8, .05, .14, '#fff6d8'); });
    WEBSITES.forEach(([name, what, dir, c, wall, , top], i) => {
      const r = Math.floor(i / cols), x = (i % cols - (cols - 1) / 2) * step, z = rows[r], h = tall[r] + rnd() * .5, f = z + 1.05, shot = parseInt(dir, 10) - 1;
      k.box(x, 0, z, 2.1, h, 2.1, wall).box(x, h, z, 2.26, .2, 2.26, c).light(x + .38, .7, f + .2, 2.6, '#ffc46a', 1, 0);
      k.box(x - .55, 0, f, .5, 1, .08, c).box(x + .38, .28, f, 1.05, .72, .08, '#d3eefb', 1);
      for (let s = 0; s < 6; s++) k.box(x - .875 + s * .35, 1.12, f + .28, .35, .13, .6, s % 2 ? '#ffffff' : c).box(x - .875 + s * .35, .98, f + .56, .35, .2, .1, s % 2 ? '#ffffff' : c);
      if (shot >= 0 && shot < 30) { k.box(x, 1.46, f, 1.98, 1.32, .08, c); panes.push([x, 2.12, f + .05, shot]); }
      else { k.box(x - .5, 1.75, f, .42, .55, .05, '#d3eefb', 2).box(x + .5, 1.75, f, .42, .55, .05, '#d3eefb', rnd() < .5 ? 1 : 2); }
      k.box(x + 1.05, h * .5, z + .45, .05, .7, .55, '#d3eefb', 2).box(x + 1.05, h * .5, z - .45, .05, .7, .55, '#d3eefb', 1);
      if (i % 3 !== 1) k.box(x - 1.02, 0, f + .5, .34, .3, .34, '#8a5a3c').box(x - 1.02, .3, f + .5, .36, .24, .36, '#5aa84e').box(x - 1.06, .5, f + .54, .16, .14, .16, pick(['#ff7f9f', '#ffd24a', '#ffffff']));
      if (ORNAMENT[top]) { const b = (a, y, d, w, hh, dd, col) => { k.box(x + a, h + .16 + y, z + d, w, hh, dd, col); return { call: b }; }; ORNAMENT[top](b); }
      zone0.push([x, 0, z + .2, 2.2, h + 1.2, 2.6, { shop: i }]);
    });
    const cloth = ['#e5342b', '#3b6cff', '#ffc93c', '#12bfb2', '#ffffff', '#d6248f'];
    for (let i = 0; i < 20; i++) person(k, (rnd() - .5) * cols * step, pick(rows) + 2 + rnd() * .5, pick(cloth), pick(['#f6c9a5', '#c68863', '#6f4630']), pick(['#1f1a17', '#5b3a29', '#a0522d']));
    rows.forEach(z => { for (let x = -9; x <= 9; x += 6) lamp(k, x + 1.2, z + 2.42); });
    /* strings of bulbs across the two back streets */
    [[-3.4, 3.1], [1.6, 2.9]].forEach(([z, y]) => { for (let q = -9; q <= 9; q += 6) for (let i = 0; i <= 8; i++) { const f = i / 8, bx = q + 1.2 + f * 1.4, bz = z - 1.05 + f * 3.4, by = y - .5 - Math.sin(f * Math.PI) * .7 + (1 - f) * .3; k.box(bx, by, bz, .13, .16, .13, pick(['#fff0b8', '#ffd27a', '#ffb3a0']), 3).light(bx, by, bz, i % 2 ? 1.7 : 0, '#ffb352', 1); } });
    fall(g, -3, 8.5, 5.9, 12, 1);
    screens(g, panes);
    [[-rx, -5], [-rx, 1], [rx, -6], [rx, 0], [rx, 5]].forEach(([x, z]) => tree(k, x, z, .95, pick(['#4f9b52', '#6cb04f', '#f3a9bd'])));
    garnish(k, grass, 70, ['#ff8fa8', '#ffffff', '#ffd24a']);
  });
  zone0.forEach(a => zone('street', ...a));

  /* ---------- Vehicles ---------- */
  const WHEEL = '#1a1a1f';
  function taxi() {
    const k = new Kit(), g = new T.Group();
    k.box(0, .2, 0, 1.95, .42, .95, '#17171b').box(-.1, .62, 0, 1.15, .4, .84, '#cfeaf5', 1).box(-.1, 1, 0, 1.2, .16, .9, '#ffc52e').box(-.1, 1.16, 0, .4, .16, .24, '#fff', 3);
    [[-.6, .45], [.6, .45], [-.6, -.45], [.6, -.45]].forEach(([x, z]) => k.box(x, 0, z, .4, .4, .16, WHEEL));
    k.box(.98, .34, .3, .06, .16, .2, '#fff3c4', 3).box(.98, .34, -.3, .06, .16, .2, '#fff3c4', 3).box(-.98, .34, .3, .06, .14, .2, '#ff4a3a', 3).box(-.98, .34, -.3, .06, .14, .2, '#ff4a3a', 3);
    k.light(1.2, .4, 0, 3.2, '#ffe6a8', 1).light(-1.1, .4, 0, 2, '#ff4a3a', 1).feet.push([0, 0, 1.9, .95, 1]); k.pool.push([2.3, .03, 0, 3.4, 2, 1, .82, .5]);
    return k.into(g, true, true);
  }
  function auto() {
    const k = new Kit(), g = new T.Group();
    k.box(0, .18, 0, 1.4, .42, .84, '#2c9a4b').box(-.2, .6, 0, .9, .5, .76, '#23262d').box(-.12, 1.08, 0, 1.2, .18, .88, '#ffc52e').box(.5, .6, 0, .1, .5, .7, '#cfeaf5', 1);
    [[-.4, .42], [-.4, -.42], [.55, 0]].forEach(([x, z]) => k.box(x, 0, z, .34, .34, .14, WHEEL));
    k.box(.71, .32, 0, .06, .16, .2, '#fff3c4', 3).light(.9, .4, 0, 2.6, '#ffe6a8', 1).feet.push([0, 0, 1.4, .84, 1]); k.pool.push([1.9, .03, 0, 3, 1.8, 1, .82, .5]);
    return k.into(g, true, true);
  }
  function scooter() {
    const k = new Kit(), g = new T.Group();
    k.box(0, .2, 0, 1.05, .22, .34, '#e5342b').box(.5, .3, 0, .16, .75, .3, '#e5342b').box(.44, 1.05, 0, .1, .1, .62, '#23262d').box(-.42, 0, 0, .36, .36, .16, WHEEL).box(.55, 0, 0, .36, .36, .16, WHEEL).box(.62, .72, 0, .06, .16, .18, '#fff3c4', 3);
    k.box(-.02, .42, 0, .3, .28, .36, '#2c3350').box(-.02, .7, 0, .34, .5, .42, '#fff').box(-.02, 1.2, 0, .4, .38, .4, '#e5342b').box(.2, 1.27, 0, .06, .16, .3, '#23262d');
    k.box(-.58, .55, 0, .62, .66, .66, '#ffc93c').box(-.58, .74, .34, .3, .26, .03, '#e5342b');
    g.scale.setScalar(1.2); k.light(.8, .8, 0, 2.4, '#ffe6a8', 1).feet.push([-.1, 0, 1.3, .5, 1]);
    return k.into(g, true, true);
  }
  /* stops: [distance, seconds, arrive(t 0..1)] */
  function drive(isleName, mesh, path, speed, stops, back) {
    let d = back ? path.len * .3 : 0, wait = 0, at = -1;
    isles[isleName].g.add(mesh);
    const put = () => { const [x, z, a] = path.at(d); mesh.position.x = x; mesh.position.z = z; mesh.rotation.y = a + (back ? Math.PI : 0); };
    put();
    ticks.push((t, dt) => {
      if (still) return;
      if (wait > 0) { wait -= dt; const s = stops[at]; s[2] && s[2](clamp(1 - wait / s[1])); return; }
      const step = speed * dt * (back ? -1 : 1), i = stops.findIndex((s, n) => n !== at && ((s[0] - d) % path.len + path.len) % path.len < Math.abs(step) + .001);
      d = (d + step + path.len) % path.len;
      if (i >= 0 && !back) { d = stops[i][0]; at = i; wait = stops[i][1]; }
      put();
    });
  }

  /* ---------- Food: a kitchen with its shutters down ---------- */
  const lane = loop(6.5, 1.2);
  isle('food', 'Food delivery app', 'Private', 8.6, (k, g) => {
    const grass = slab(k, 8, 8, 9, 6, 'grass', (x, z) => (z === -1 || z === 0) && (x === 8 || (x > 1 && x < 6)) ? WATER : ring(x, z, 7) ? '#4f5668' : (x === -2 && z > 0 && z < 6) || (z === 1 && x > -5 && x < 6) ? '#f0dcb0' : 0);
    for (let i = -5; i <= 5; i += 2) [[i, 6.5, 1], [i, -6.5, 1], [6.5, i, 0], [-6.5, i, 0]].forEach(([x, z, w]) => k.box(x, -.04, z, w ? .8 : .14, .05, w ? .14 : .8, '#fff6d8'));
    fall(g, 8.5, -.5, 1.94, 11, 0);
    k.box(-2, 0, -2.4, 5.6, 3, 4, '#fff1da').box(-2, 3, -2.4, 5.9, .3, 4.3, '#c8382c');
    for (let y = 0; y < 8; y++) k.box(-2.6, .1 + y * .24, -.36, 3.4, .2, .1, y % 2 ? '#aeb6c2' : '#c6ccd6');
    k.box(.1, 0, -.36, .7, 1.7, .1, '#8b3a2a').box(.85, 1, -2.4, .06, .9, 2.4, '#cfeaf5', 1);
    for (let s = 0; s < 14; s++) k.box(-4.6 + s * .4, 2.2, .1, .4, .16, 1, s % 2 ? '#fff' : '#e5342b').box(-4.6 + s * .4, 1.98, .58, .4, .28, .1, s % 2 ? '#fff' : '#e5342b');
    const y = 3.3, bx = -2, bz = -2.4;
    k.box(bx, y, bz, 3, .55, 3, '#e09a3e').box(bx, y + .55, bz, 3.4, .2, 3.4, '#7cc35a').box(bx, y + .75, bz, 3.1, .55, 3.1, '#6b3a26').box(bx, y + 1.3, bz, 3.4, .16, 3.4, '#ffd24a').box(bx, y + 1.46, bz, 3.1, .28, 3.1, '#e5483a').box(bx, y + 1.74, bz, 3.2, .6, 3.2, '#eda84a').box(bx, y + 2.34, bz, 2.5, .4, 2.5, '#eda84a');
    for (let i = 0; i < 11; i++) k.box(bx + (rnd() - .5) * 2.1, y + 2.74, bz + (rnd() - .5) * 2.1, .16, .08, .24, '#fff3d6');
    house(k, 3.6, -3.4, '#fff', '#3f7fbf'); house(k, 3.6, 3.4, '#ffe3a6', '#c8502f'); house(k, -.2, 3.6, '#ffd3c9', '#4b8f57');
    [[-4.4, 3.4, 1.1], [-3.4, 4.8, .8], [-4.9, 1.9, .8], [1.6, 5.1, .7]].forEach(([x, z, s], i) => tree(k, x, z, s, i % 2 ? '#e8743a' : '#e8a23a'));
    /* tables outside, a lamp on each corner, steam from the kitchen */
    [[-4.3, 1.2, '#e5342b'], [-.3, 1.5, '#ffc93c'], [1.2, -3.6, '#2f9e8f']].forEach(([x, z, c]) => k.box(x, 0, z, .1, 1.7, .1, '#f4efe4').box(x, .55, z, .9, .1, .9, '#c98a50').box(x, 1.5, z, 1.7, .16, 1.7, c).box(x, 1.66, z, 1.1, .16, 1.1, '#fff').box(x, 1.82, z, .5, .14, .5, c));
    lamp(k, 5.2, 5.2); lamp(k, -5.2, 5.2); lamp(k, 5.2, -5.2); lamp(k, 5.2, 1.4);
    k.light(-2.6, 1.6, .6, 6, '#ff9a4a', 1, 0); k.box(-4.1, 3.3, -3.7, .6, 1.4, .6, '#8b5a48');
    for (let i = 0; i < 5; i++) { const s = new T.Mesh(cube, puffMat); g.add(s); ticks.push(t => { const c = (t * .16 + i / 5) % 1; s.position.set(-4.1 + Math.sin(c * 5 + i) * .4 + c * 1.2, 4.9 + c * 4.2, -3.7); s.scale.setScalar((.25 + c * .5) * Math.min(1, (1 - c) * 3) + .001); }); }
    [[-8, -8], [8, -8], [8, 8], [-8, 8]].forEach(([x, z]) => tree(k, x, z, .8, '#6cb04f'));
    garnish(k, grass, 110, ['#ffffff', '#ff8f5a', '#ffd24a', '#ff7f9f']);
    const pops = [[3.6, 3.4], [3.6, -3.4], [-.2, 3.6]].map(([x, z]) => {
      const p = facing(), q = new Kit();
      pixels(q, ['.rr.rr.', 'rrrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'], { r: '#fff' }, .2, .2, 0, 3);
      q.into(p); p.position.set(x, 3.1, z); p.scale.setScalar(.001); g.add(p);
      return v => p.scale.setScalar(Math.max(.001, Math.sin(v * Math.PI) * 1.1));
    });
    this_lock(g, -2.6, 4.4, .9, 0);
    later.push(() => drive('food', scooter(), lane, 4.4, [[3.6 + 5.3, 1.5, pops[0]], [lane.len / 4 + 5.3 + 3.4, 1.5, pops[1]], [5.3 - .2, 1.3, pops[2]], [lane.len / 2 + 7.4, 1.2]]));
  });
  function this_lock(g, x, y, z, phase) {
    const l = padlock(); l.position.set(x, y, z); l.scale.setScalar(.95); g.add(l);
    ticks.push(t => { l.position.y = y + Math.sin(t * 1.4 + phase) * .14; });
  }
  zone('food', 0, -3, 0, 16, 12, 16, { go: '#apps' });

  /* ---------- Rides: a small block at dusk ---------- */
  const outer = loop(7, 1.4), inner = loop(6, .8);
  isle('ride', 'Cab booking app', 'Private', 11, (k, g) => {
    const lawn = []; slab(k, 8, 8, 9, 6, 'slate', (x, z) => { if (ring(x, z, 7)) return '#3a3e50'; if (x > 0 && x < 5 && z > 0 && z < 5) { if (x > 1 && x < 4 && z > 1 && z < 4) return WATER; lawn.push([x, z]); return '#6f9c5c'; } return (x + z) % 2 ? '#c9c3cf' : '#beb7c6'; });
    for (let i = -5; i <= 5; i += 2) [[i, 6.5, 1], [i, -6.5, 1], [6.5, i, 0], [-6.5, i, 0]].forEach(([x, z, w]) => k.box(x, -.04, z, w ? .8 : .14, .05, w ? .14 : .8, '#fff6d8'));
    tower(k, -3.6, -3.6, 2.6, 2.6, 6.8, '#e8685a'); tower(k, -.4, -3.9, 2.2, 2, 4.8, '#f2b25c', '#fff3dc'); tower(k, 3.2, -3.4, 2.8, 2.6, 5.9, '#5a6bb0'); tower(k, -4, -.4, 2, 2.2, 3.9, '#f4e3d2', '#c8502f');
    /* dispatch office, closed */
    k.box(-3, 0, 3, 3.6, 2, 2.6, '#2b2f45').box(-3, 2, 3, 3.8, .24, 2.8, '#ffc52e');
    for (let y = 0; y < 6; y++) k.box(-3, .1 + y * .26, 4.34, 2.8, .22, .1, y % 2 ? '#aeb6c2' : '#c6ccd6');
    [[1, 4.2, .8], [4.3, 4.3, .85], [4.4, 1, .8], [1, 1, .7]].forEach(([x, z, s], i) => tree(k, x, z, s, i % 2 ? '#d86f9a' : '#4a8a55'));
    garnish(k, lawn, 40, ['#ffffff', '#ffb3c8', '#ffd24a']);
    [[5.3, 5.3], [-5.3, 5.3], [5.3, -1], [-.6, 5.3], [5.3, -5.3], [-1, .6]].forEach(([x, z]) => lamp(k, x, z, 2));
    [[7.75, 3], [7.75, -3], [-3, 7.75], [3, 7.75]].forEach(([x, z]) => lamp(k, x, z, 1.6));
    const pin = facing(), q = new Kit();
    pixels(q, ['..rrrrr..', '.rrrrrrr.', 'rrrwwwrrr', 'rrwwwwwrr', 'rrrwwwrrr', '.rrrrrrr.', '.rrrrrrr.', '..rrrrr..', '...rrr...', '....r....'], { r: '#ffc93c', w: '#ffffff' }, .42, .7, 0, 3);
    q.into(pin); halos([[0, 2.2, -.6, 10, '#ff9a2e', 1]], pin); pin.position.set(2.5, 1.6, 2.5); g.add(pin);
    ticks.push(t => { pin.position.y = 1.7 + Math.abs(Math.sin(t * 1.6)) * .5; });
    const rider = (x, z) => { const p = new T.Group(), q = new Kit(); person(q, 0, 0, '#ffffff', '#c68863', '#1f1a17'); q.into(p, true, true); p.position.set(x, 0, z); g.add(p); return p; };
    const from = rider(.6, 5.3), to = rider(-1, -5.4); to.visible = false;
    this_lock(g, -3, 3, 3.4, 1);
    later.push(() => {
      drive('ride', taxi(), outer, 5, [[5.6 + .6, 1.6, v => { from.visible = v < .5; }], [outer.len / 2 + 5.6 + 1, 1.8, v => { to.visible = v > .4; }], [outer.len * .86, .1, () => { to.visible = false; from.visible = true; }]]);
      drive('ride', auto(), inner, 3.4, [], true);
    });
  });
  zone('ride', 0, -3, 0, 16, 14, 16, { go: '#rides' });

  /* ---------- Servers: one islet per network, taller for bigger roles ---------- */
  isle('servers', '22 networks', 'Minecraft servers', 8.2, (k, g0) => {
    const rank = r => /Owner|Founder/.test(r) ? 6 : /Manager/.test(r) ? 5 : /Developer/.test(r) ? 4 : /Senior/.test(r) ? 3 : /Moderator/.test(r) ? 2 : 1;
    const cap = ['', '#7fd3ff', '#6ee7b0', '#b6f06a', '#ff9ec4', '#ff8f5a', '#ffc93c'];
    const nodes = [];
    NETWORKS.forEach(([name, role, ground], i) => {
      const r = rank(role), rad = 2.35 * Math.sqrt(i + .6), an = i * 2.39996 + .5, x = Math.cos(an) * rad, z = Math.sin(an) * rad;
      const y = (rnd() - .5) * 1.6 + (r === 6 ? .8 : 0), s = r === 6 ? 2.3 : 1.8, [g, soil, rock] = GROUND[ground];
      nodes.push([x, y - .7, z, cap[r]]);
      for (let n = 0; n < 5; n++) { const e = n % 2, q = (n / 4 - .5) * s * .8; k.box(e ? x + q : x + s / 2, y - .5 - rnd() * .5, e ? z + s / 2 : z + q, e ? .3 : .07, .4, e ? .07 : .3, g); }
      k.light(x, y + r * .62 + .2, z, r === 6 ? 7.5 : 3.4 + r * .3, r === 6 ? '#ff9a2e' : cap[r], 0);
      k.box(x, y - .35, z, s, .35, s, g).box(x, y - 1, z, s * .94, .65, s * .94, soil).box(x, y - 1.7, z, s * .62, .7, s * .62, rock).box(x, y - 2.2, z, s * .3, .5, s * .3, rock);
      for (let n = 0; n < r; n++) {
        const w = 1.05;
        k.box(x, y + n * .62, z, w, .52, w, '#39415e').box(x, y + n * .62 + .52, z, w * .86, .1, w * .86, '#1b2036');
        k.box(x - .18, y + n * .62 + .19, z + w / 2, .5, .14, .05, cap[r], 3).box(x + .32, y + n * .62 + .19, z + w / 2, .14, .14, .05, '#ffffff', 3).box(x + w / 2, y + n * .62 + .19, z, .05, .14, .7, cap[r], 3);
      }
      const t = y + r * .62;
      if (r === 6) k.box(x, t, z, 1.15, .22, 1.15, '#ffc93c', 3).box(x - .44, t + .22, z + .44, .26, .3, .26, '#ffc93c', 3).box(x + .44, t + .22, z + .44, .26, .3, .26, '#ffc93c', 3).box(x + .44, t + .22, z - .44, .26, .3, .26, '#ffc93c', 3).box(x - .44, t + .22, z - .44, .26, .3, .26, '#ffc93c', 3);
      else k.box(x, t, z, .4, .2, .4, cap[r], 3);
      zone1.push([x, y - 1, z, s, r * .62 + 1.8, s, { net: i }]);
    });
    cables(g0, nodes);
  });
  zone1.forEach(a => zone('servers', ...a));

  /* ---------- Everdusk: a snowy evening under its logo, with the launcher open. a is to the right on screen, b is towards you ---------- */
  isle('everdusk', 'Everdusk', 'Minecraft client', 13, (k, g) => {
    const put = (a, b, f) => { const [x, z] = flat(a, b); f(x, z); }, stand = (q, a, b, y) => { const o = facing(); q.into(o, true); put(a, b, (x, z) => o.position.set(x, y, z)); g.add(o); return o; };
    slab(k, 6, 6, 2.8, 5, 'snow', (x, z) => { const a = (x - z) * H, b = (x + z) * H; return Math.abs(a + 1.2) < .8 && b > 1.5 ? '#d9c7b4' : 0; });
    /* the logo: a floating E with grass on its ledges, two lanterns and a pink tree */
    const E = new Kit(), s = .5, ROWS = ['ggggggggg', 'ooooooooo', 'ooooooooo', 'ppp......', 'ppp......', 'pppggggg.', 'mmmmmmmm.', 'mmm......', 'mmm......', 'vvvgggggg', 'vvvvvvvvv', 'vvvvvvvvv', '.vvvvvvv.', '..vv.vv..', '...v.v...'];
    pixels(E, ROWS, { g: '#35c08a', o: '#ff9445', p: '#ff5f9a', m: '#d948b4', v: '#7a38d8' }, s, 1.5);
    [[-2, 13], [0, 13], [1, 13], [3, 13], [1, 8], [3, 8], [0, 4], [2, 4]].forEach(([i, j]) => E.box(i * s, j * s + .2, .74, s * .9, .34, .1, '#35c08a'));
    [[3, 10], [3, 6]].forEach(([i, j]) => E.box(i * s, j * s, .2, .55, .55, .55, '#ffe04a', 3).light(i * s, j * s + .3, .7, 5, '#ffc23a', 0));
    E.box(2 * s, 15 * s, 0, .2, .7, .2, '#8a4a5a').box(2 * s, 15 * s + .6, 0, 1.3, .5, .9, '#ff8fb8').box(2 * s, 15 * s + 1.1, 0, .7, .35, .6, '#ffb0cc');
    const logo = stand(E, .9, -3.2, 3.6); ticks.push(t => { logo.position.y = 3.6 + Math.sin(t * .9) * .18; });
    /* the launcher */
    const L = new Kit(); L.box(0, .35, 0, 6.3, 3.66, .3, '#1c1230').box(-2, 0, 0, .3, .4, .5, '#5b3a29').box(2, 0, 0, .3, .4, .5, '#5b3a29').light(0, 2, .9, 9, '#ff9a5a', 1);
    const screen = stand(L, 2.9, 2.2, 0), glass = new T.Mesh(new T.PlaneGeometry(6, 3.375), new T.MeshBasicMaterial({ color: '#b2445e' })); glass.position.set(0, 2.18, .17); screen.add(glass);
    picture(typeof EVERDUSK === 'string' ? EVERDUSK : '', t => { glass.material = new T.MeshBasicMaterial({ map: t }); });
    /* the tree, its baubles and what is under it */
    put(-3.9, .6, (x, z) => {
      k.box(x, 0, z, .5, .8, .5, '#5b3a29');
      [[3.2, .7, 1.1], [2.4, 1.8, 1.1], [1.6, 2.9, 1], [.8, 3.9, .8]].forEach(([w, y, h], n) => {
        k.box(x, y, z, w, h, w, '#2c6b4c', 0, .04).box(x, y + h - .02, z, w * .92, .14, w * .92, '#f4f8ff');
        for (let i = 0; i < 7 - n; i++) { const c = pick(['#ff4a4a', '#ffd24a', '#5fb8ff', '#6dff9a']), q = (rnd() - .5) * w * .85, r = y + .12 + rnd() * (h - .4), e = i % 2; k.box(e ? x + q : x + w / 2, r, e ? z + w / 2 : z + q, .2, .2, .2, c, 3).light(e ? x + q : x + w / 2 + .1, r + .1, e ? z + w / 2 + .1 : z + q, 1.5, c, 1); }
      });
      k.box(x, 4.7, z, .55, .55, .55, '#ffe66a', 3).light(x, 5, z, 6, '#ffd24a', 0);
    });
    [[-3.2, 3.2, '#e2352b', '#ffc93c'], [-4.4, 3.1, '#3f7bf0', '#ffffff'], [-5.5, 2.1, '#35a86a', '#ffc93c']].forEach(([a, b, c, r]) => put(a, b, (x, z) => k.box(x, 0, z, .7, .6, .7, c).box(x, 0, z, .74, .63, .18, r).box(x, 0, z, .18, .63, .74, r)));
    /* a player in the burning crown, and a snowman for company */
    put(-1.3, 4.4, (x, z) => { person(k, x, z, '#2a7a78', '#f0bd92', '#a0522d'); k.box(x, 1.36, z, .5, .12, .48, '#ffc93c', 3); [[.2, .2], [-.2, .2], [.2, -.2]].forEach(([p, q]) => k.box(x + p, 1.48, z + q, .12, .3, .12, '#ff6a2a', 3)); k.light(x, 1.6, z, 3, '#ff8a3c', 0); });
    put(-2.6, 5.4, (x, z) => k.box(x, 0, z, .9, .8, .9, '#ffffff').box(x, .8, z, .66, .6, .66, '#ffffff').box(x, .76, z, .74, .16, .74, '#e2352b').box(x, 1.4, z, .5, .14, .5, '#e2352b').box(x, 1.54, z, .3, .3, .3, '#e2352b').box(x + .34, 1.1, z + .1, .16, .12, .12, '#ff8a2c').box(x + .1, 1.1, z + .34, .12, .12, .16, '#ff8a2c'));
    /* snowy pines at the back */
    [[-1.9, -4.6, 1], [5.2, -2.4, .95], [3.9, -4.4, 1.15], [-4.6, -3.2, .8], [6.4, -.4, .7]].forEach(([a, b, v]) => put(a, b, (x, z) => { k.box(x, 0, z, .35 * v, .8 * v, .35 * v, '#5b3a29'); [[2, .6], [1.5, 1.5], [1, 2.4], [.5, 3.2]].forEach(([w, y]) => k.box(x, y * v, z, w * v, .75 * v, w * v, '#2f5f58', 0, .05).box(x, (y + .73) * v, z, w * .94 * v, .13, w * .94 * v, '#eef3ff')); }));
    [[.2, 6.2], [-6.5, 0], [6.6, 1.4]].forEach(([a, b]) => put(a, b, (x, z) => lamp(k, x, z, 1.7)));
  });
  zone('everdusk', 0, -3, 0, 12, 14, 12, { go: '#everdusk' });

  later.forEach(f => f());

  /* ---------- Clouds: built from blocks, photographed once, then drawn as flat pictures coloured by the time of day ---------- */
  const E = 31 * Math.PI / 180, R0 = [H, 0, -H], U0 = [-Math.sin(E) * H, Math.cos(E), -Math.sin(E) * H], B0 = [H * Math.cos(E), Math.sin(E), H * Math.cos(E)];
  const OVER = { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation };
  function puff(list, X, Y, r, deep, shift = 0) {
    const [ox, oy, oz] = [0, 1, 2].map(i => Math.round(R0[i] * X + U0[i] * Y) + [shift, 0, -shift][i]);
    for (let x = -Math.ceil(r); x <= r; x++) for (let z = -Math.ceil(r); z <= r; z++) {
      const q = r * r - x * x - z * z; if (q < .4) continue;
      const h = Math.round(Math.sqrt(q) * 1.5) / 2 + .5; list.push([ox + x, oy - deep / 2 + h / 2, oz + z, h + deep]);
    }
  }
  const toneMat = new T.ShaderMaterial({ vertexShader: 'varying vec3 vN; void main() { vN = normal; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 vN; void main() { gl_FragColor = vec4(vN.y > .5 ? vec3(1., 0., 0.) : vN.x > .5 ? vec3(0., 1., 0.) : vec3(0., 0., 1.), 1.); }' });
  const bakes = [];
  /* the picture covers x0..x1 and y0..y1, in blocks as seen on screen */
  function photo(list, x0, x1, y0, y1, dots, wrap) {
    const rt = new T.WebGLRenderTarget(Math.round((x1 - x0) * dots), Math.round((y1 - y0) * dots), { samples: 4, wrapS: wrap ? T.RepeatWrapping : T.ClampToEdgeWrapping });
    const sc = new T.Scene(), m = new T.InstancedMesh(cube, toneMat, list.length), c = new T.OrthographicCamera(x0, x1, y1, y0, 1, 400);
    list.sort((p, q) => (q[0] + q[2]) * .6 + q[1] * .53 - (p[0] + p[2]) * .6 - p[1] * .53).forEach(([x, y, z, h], n) => m.setMatrixAt(n, tmpM.makeScale(1, h, 1).setPosition(x, y, z)));
    m.frustumCulled = false; sc.add(m); c.position.set(B0[0] * 200, B0[1] * 200, B0[2] * 200); c.lookAt(0, 0, 0);
    const bake = () => { gl.setRenderTarget(rt); gl.clear(); gl.render(sc, c); gl.setRenderTarget(null); };
    bake(); bakes.push(bake); return rt.texture;
  }
  canvas.addEventListener('webglcontextrestored', () => setTimeout(() => bakes.forEach(f => f())));
  /* a flat picture on screen. rect: left, top, right, bottom in pixels. uvr: which part of the picture */
  const flatQuad = new T.PlaneGeometry(2, 2);
  function sheet(map, haze, order) {
    const own = { map: { value: map }, rect: { value: new T.Vector4() }, uvr: { value: new T.Vector4(0, 0, 1, 1) }, view: { value: new T.Vector2() }, haze: { value: haze }, fade: { value: 0 }, show: { value: 1 } };
    const m = new T.Mesh(flatQuad, new T.ShaderMaterial({ ...OVER, uniforms: { ...U, ...own }, depthTest: false, depthWrite: false, transparent: order > 0,
      vertexShader: 'uniform vec4 rect, uvr; uniform vec2 view; varying vec2 vU; void main() { vec2 q = position.xy * .5 + .5; vU = mix(uvr.xy, uvr.zw, q); vec2 p = vec2(mix(rect.x, rect.z, q.x), mix(rect.w, rect.y, q.y)) / view; gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); }',
      fragmentShader: HEAD + 'uniform sampler2D map; uniform float haze, fade, show; varying vec2 vU; void main() { vec4 t = texture2D(map, vU); if (t.a < .004) discard; float y = 1. - gl_FragCoord.y / R.y; vec3 c = c1 * t.r + c2 * t.g + c3 * t.b; float hz = clamp(haze + (1. - smoothstep(fade * .15, fade, vU.y)) * step(.001, fade), 0., 1.); c = mix(c, skyAt(y) * t.a, hz); float sd = max(0., length(gl_FragCoord.xy - at) / R.y - rad * .7); vec3 lamp = g * (exp(-sd * 3.2) * .46 + exp(-sd * 1.3) * .08) * amt * (.15 * t.b + .55 * t.g + t.r); gl_FragColor = vec4(t.a - (t.a - c) * (1. - lamp), t.a) * show; }' }));
    m.frustumCulled = false; m.renderOrder = order; scene.add(m); return { m, u: own };
  }
  const clouds = Array.from({ length: phone ? 4 : 6 }, (_, i) => {
    const list = [], n = 3 + Math.floor(rnd() * 3); for (let j = 0; j < n; j++) puff(list, (j - (n - 1) / 2) * 2.9, rnd() * .6 - Math.abs(j - (n - 1) / 2) * .5, 1.7 + rnd() * 1.5, .5);
    return { ...sheet(photo(list, -12, 12, -5, 6, 22), .10, -8), a: (.12 + i * .37 + rnd() * .08) % 1, y: ((i * 5) % 6 + rnd() * .8) / 6, v: .003 + rnd() * .004 };
  });
  /* banks repeat sideways every SPAN blocks. y is where the crest sits, slide is how far it moves per section */
  const TURN = 52, SPAN = TURN * Math.SQRT2;
  const banks = [[.905, .42, .85, 90, 2.9, -7], [.955, .20, .8, 150, 2.6, -6], [1.01, .0, .62, 270, 2.3, 7]].map(([y, haze, fade, slide, r, order], b) => {
    const list = []; for (let X = 0; X < SPAN - 1; X += 2.6) { const x = X + rnd() * 1.4, up = Math.sin(X / SPAN * Math.PI * 6 + b * 2) * 1.1 + (rnd() - .5) * 1.6, q = r * (.5 + rnd() * .8); [-1, 0, 1].forEach(n => { if (x + n * SPAN > -6 && x + n * SPAN < SPAN + 6) puff(list, x, up, q, 8, n * TURN); }); }
    const o = sheet(photo(list, 0, SPAN, -6, 6, 26, true), haze, order); o.u.fade.value = fade; return { ...o, y, haze, slide, off: b * .37 };
  });

  /* ---------- Stars, and the square sun or moon ---------- */
  const STARS = phone ? 120 : 280, starGeo = new T.BufferGeometry();
  starGeo.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(STARS * 3), 3)); starGeo.setAttribute('s', new T.Float32BufferAttribute(Array.from({ length: STARS * 4 }, rnd), 4));
  const screenU = { text: { value: new T.Vector4() }, dpr: { value: ratio }, lift: { value: 0 }, much: { value: 0 } };
  const stars = new T.Points(starGeo, new T.ShaderMaterial({ ...ADD, uniforms: { ...U, ...screenU }, depthTest: false, depthWrite: false,
    vertexShader: HEAD + 'attribute vec4 s; uniform vec4 text; uniform float dpr, lift, much; varying vec3 vC; void main() { vec2 p = vec2(s.x, s.y * .82 + lift); float w = p.x > text.x && p.x < text.y && p.y > text.z && p.y < text.w ? .16 : 1.; vC = mix(vec3(.72, .82, 1.), vec3(1., .9, .74), s.w) * (.3 + .7 * s.z) * (.7 + .3 * sin(clock * (1. + 2. * s.w) + s.z * 50.)) * w * much * (1. - smoothstep(.5, .82, s.y)); gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); gl_PointSize = floor(dpr * (s.z > .93 ? 4. : s.z > .6 ? 2.6 : 1.6)); }',
    fragmentShader: 'varying vec3 vC; void main() { gl_FragColor = vec4(vC, 0.); }' }));
  stars.frustumCulled = false; stars.renderOrder = -20; scene.add(stars);
  const discU = { box: { value: new T.Vector3() }, col: { value: V() }, foot: { value: V() }, moon: { value: 0 }, cell: { value: 8 }, much: { value: 1 }, view: { value: new T.Vector2() } };
  const disc = new T.Mesh(flatQuad, new T.ShaderMaterial({ ...OVER, uniforms: { ...U, ...discU }, depthTest: false, depthWrite: false,
    vertexShader: 'uniform vec3 box; uniform vec2 view; varying vec2 vQ; void main() { vQ = position.xy * 1.62; vec2 p = (box.xy + vec2(vQ.x, -vQ.y) * box.z) / view; gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); }',
    /* drawn on a grid of cells: three rings of light on the face, two steps of corona around it. The moon has craters and a shaded side instead */
    fragmentShader: HEAD + `uniform vec3 col, foot, box; uniform float moon, cell, much; varying vec2 vQ;
      float pit(vec2 p, vec2 c, float r) { return step(length(p - c), r); }
      void main() {
        float n = max(5., floor(box.z / cell)); vec2 c = (floor(vQ * n) + .5) / n; float d = length(c);
        if (d > 1.) {
          if (moon > .5 || d > 1.6) discard;
          float a = (d < 1.16 ? .34 : d < 1.36 ? .19 : .08) * (.92 + .08 * sin(clock * .9 + d * 9.)); gl_FragColor = vec4(1. - (1. - g) * .75, 1.) * a * much; return;
        }
        float low = clamp(.5 - c.y * .5, 0., 1.), step3 = floor(low * 9.) / 9.;
        vec3 k = mix(col, foot, smoothstep(.12, .95, step3)); k = mix(k, vec3(1.), (d < .5 ? .30 : d < .76 ? .14 : 0.) * (1. - step3 * .85));
        float holes = max(max(pit(c, vec2(-.34, .30), .26), pit(c, vec2(.38, -.12), .19)), max(pit(c, vec2(-.12, -.46), .16), max(pit(c, vec2(.22, .56), .12), pit(c, vec2(-.62, -.22), .11))));
        float shade = step(.86, length(c - vec2(.30, .26)));
        vec3 q = col * (1. - holes * vec3(.17, .14, .07)) * (1. - shade * vec3(.26, .22, .12));
        gl_FragColor = vec4(mix(k, q, step(.5, moon)), 1.) * much;
      }` }));
  disc.frustumCulled = false; disc.renderOrder = -15; scene.add(disc);

  /* ---------- Birds, balloons, sky lanterns ---------- */
  const V2 = new T.Vector3(), BIRD = ['b.......b', 'bb.....bb', '.bb...bb.', '..bbbbb..', '....b....', '.........', '..bb.bb..', '.bbbbbbb.', 'bb..b..bb', 'b.......b'], bits = new Uint8Array(90 * 4);
  BIRD.forEach((r, y) => [...r].forEach((c, x) => { bits[((9 - y) * 9 + x) * 4] = c === 'b' ? 255 : 0; }));
  const birdMap = new T.DataTexture(bits, 9, 10); birdMap.needsUpdate = true;
  const flockGeo = new T.BufferGeometry(); flockGeo.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(9 * 3), 3));
  const flockU = { map: { value: birdMap }, size: { value: 20 }, much: { value: 1 } };
  const flock = new T.Points(flockGeo, shader({ ...OVER, uniforms: flockU, depthTest: false, vertexShader: HEAD + 'uniform float size; varying float vF; void main() { vF = step(.35, sin(clock * 6.5 + position.z * 1.7)); gl_Position = vec4(position.x * 2. - 1., 1. - position.y * 2., 0., 1.); gl_PointSize = size * (1. - position.z * .03); }', fragmentShader: 'uniform sampler2D map; uniform float much; varying float vF; void main() { vec2 q = vec2(gl_PointCoord.x, gl_PointCoord.y * 1.8 - .4); if (q.y < 0. || q.y > 1.) discard; if (texture2D(map, vec2(q.x, 1. - (q.y + vF) * .5)).r < .5) discard; gl_FragColor = vec4(vec3(1.), 1.) * much; }' }));
  flock.frustumCulled = false; flock.renderOrder = 7; scene.add(flock);
  const balloon = (a, b) => {
    const g = new T.Group(), k = new Kit(), rad = [1.1, 1.9, 2.7, 3.3, 3.5, 3.4, 2.8, 1.7], inside = (x, y, z) => rad[y] && x * x + z * z <= rad[y] * rad[y];
    rad.forEach((r, y) => { for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) if (inside(x, y, z) && !(inside(x + 1, y, z) && inside(x, y, z + 1) && inside(x, y + 1, z))) k.box(x, y + 2.4, z, 1, 1, 1, y === 3 || y === 4 ? ((x + z + 16) % 4 < 2 ? '#ffffff' : a) : (x - z + 16) % 4 < 2 ? a : b); });
    k.box(0, 0, 0, 1.5, 1.1, 1.5, '#8a5a3c').box(0, 1.1, 0, 1.7, .16, 1.7, '#c98a50').box(0, 1.5, 0, .3, .7, .3, '#ffb347', 3).box(.6, 1.2, .6, .08, 1.3, .08, '#5b3a29').box(-.6, 1.2, .6, .08, 1.3, .08, '#5b3a29').box(.6, 1.2, -.6, .08, 1.3, .08, '#5b3a29');
    k.into(g, false); g.children.forEach(m => { m.receiveShadow = false; }); scene.add(g); return g;
  };
  const air = balloon('#ff6a5a', '#ffc93c');
  const LAMPS = phone ? 9 : 16, lanternMat = new T.ShaderMaterial({ vertexShader: 'varying float vY; varying vec3 vN; void main() { vY = position.y + .5; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }', fragmentShader: 'varying float vY; varying vec3 vN; void main() { gl_FragColor = vec4(mix(vec3(1., .90, .55), vec3(.96, .42, .16), vY * vY) * (vN.x > .5 ? .86 : vN.y > .5 ? .7 : 1.), 1.); }' });
  const lanterns = new T.InstancedMesh(cube, lanternMat, LAMPS), lampSeed = Array.from({ length: LAMPS }, (_, i) => [(i + rnd() * .8) / LAMPS, (i * .618 + .1) % 1, .5 + rnd() * .5]);
  lanterns.frustumCulled = false; scene.add(lanterns);
  const lampGlow = halos(lampSeed.map(() => [0, 0, 0, 6, '#ff9a3c', 1]), scene);

  /* ---------- The plane, its propeller, and the banner it tows ---------- */
  const plane = new T.Group(), prop = new T.Group(); {
    const k = new Kit(), q = new Kit(), red = '#e8402f', gold = '#ffc93c';
    k.box(0, 0, 0, 2.5, .66, .66, red).box(1.36, .06, 0, .3, .54, .54, '#2c3350').box(-1.5, .14, 0, .7, .42, .4, red).box(-1.72, .5, 0, .42, .62, .12, gold).box(-1.66, .34, 0, .46, .1, 1.5, gold);
    k.box(.35, -.04, 0, .9, .13, 3.7, gold).box(.35, 1.12, 0, .9, .13, 4.1, gold).box(.35, 1.13, 1.45, .92, .13, .5, '#ffffff').box(.35, 1.13, -1.45, .92, .13, .5, '#ffffff');
    [[.62, 1.3], [.08, 1.3], [.62, -1.3], [.08, -1.3], [.35, .28], [.35, -.28]].forEach(([x, z]) => k.box(x, .09, z, .08, 1.04, .08, '#5b3a29'));
    k.box(-.5, .6, 0, .38, .36, .36, '#c68863').box(-.5, .9, 0, .44, .16, .42, '#5b3a29').box(-.3, .72, 0, .06, .14, .34, '#a9e4ff').box(-.78, .56, 0, .3, .14, .3, '#ffffff');
    k.box(.6, -.5, .42, .36, .36, .14, WHEEL).box(.6, -.5, -.42, .36, .36, .14, WHEEL).box(.6, -.3, 0, .1, .3, .9, '#5b3a29');
    k.box(.35, 1.0, 2.08, .16, .16, .1, '#5dffa4', 3).box(.35, 1.0, -2.08, .16, .16, .1, '#ff5a4a', 3).light(.35, 1.05, 2.1, 2, '#5dffa4', 1).light(.35, 1.05, -2.1, 2, '#ff5a4a', 1).light(1.7, .3, 0, 3, '#ffe6a8', 1);
    k.into(plane, true); q.box(0, -.85, 0, .06, 1.7, .16, '#f4efe4').box(0, -.1, 0, .14, .2, .2, '#2c3350').into(prop, false); prop.position.set(1.58, .33, 0); plane.add(prop); plane.rotation.order = 'YZX'; scene.add(plane);
  }
  const CUTS = 16, clothPos = new T.Float32BufferAttribute(new Float32Array((CUTS + 1) * 6), 3), ropePos = new T.Float32BufferAttribute(new Float32Array(9), 3), signage = document.createElement('canvas'), pen = signage.getContext('2d', { willReadFrequently: true }), cloth = new T.CanvasTexture(signage);
  cloth.colorSpace = T.SRGBColorSpace; cloth.anisotropy = 4;
  const clothMat = [T.FrontSide, T.BackSide].map(side => new T.MeshBasicMaterial({ map: cloth, side }));
  const banner = clothMat.map((m, n) => {
    const geo = new T.BufferGeometry(), uv = [], ix = [];
    for (let i = 0; i <= CUTS; i++) { const f = n ? 1 - i / CUTS : i / CUTS; uv.push(f, 1, f, 0); if (i < CUTS) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    geo.setAttribute('position', clothPos); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(ix);
    const q = new T.Mesh(geo, m); q.frustumCulled = false; scene.add(q); return q;
  });
  const rope = new T.Line(new T.BufferGeometry().setAttribute('position', ropePos), new T.LineBasicMaterial({ color: '#5b3a29' })); rope.frustumCulled = false; scene.add(rope);
  let says = '', long = 6, again = 0;
  function letter(text) {
    says = text; const font = "850 62px Anybody, 'Arial Black', sans-serif"; pen.font = font;
    signage.width = Math.ceil(pen.measureText(text).width) + 72; signage.height = 104; long = signage.width / 104 * 1.45;
    pen.fillStyle = '#fff6e6'; pen.fillRect(0, 0, signage.width, 104); pen.fillStyle = '#e8402f'; pen.fillRect(0, 0, signage.width, 10); pen.fillRect(0, 94, signage.width, 10);
    pen.fillStyle = '#3a0f2b'; pen.font = font; pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.fillText(text, signage.width / 2, 55); cloth.dispose(); cloth.needsUpdate = true; again = 40;
  }
  /* once in a while the first upload of the lettering gets lost, so it is sent a second time */
  let lap = 2.2, trail = 0, on = o => o.set(0, 0, 0); const P0 = new T.Vector3(), P1 = new T.Vector3();
  function flyPlane(u, a, b, f, az, t, dt) {
    const p = PLANE[a], q = PLANE[b], r = lerp(p[0], q[0], f), y = lerp(p[1], q[1], f) * (tallView ? .35 : 1), size = lerp(p[2], q[2], f), near = lerp(p[3], q[3], f), text = PLANE[Math.round(u)][4];
    if (text !== says) letter(text); else if (again && !--again) cloth.needsUpdate = true;
    if (!still) lap += dt * 6.2 / r + (u - cur) * 2.6;
    /* a point on the circle, some way behind the plane */
    on = (o, behind) => { const g = lap - behind / r; return o.set(F.x + Math.cos(g) * r, F.y + y + Math.sin(g * 2) * r * .045 + Math.sin(t * .9 - behind * .1) * .12, F.z - Math.sin(g) * r).addScaledVector(back, near); };
    on(P0, 0); on(P1, .2); plane.position.copy(P0); plane.scale.setScalar(size);
    P0.sub(P1); plane.rotation.set(-.24, Math.atan2(-P0.z, P0.x), Math.asin(clamp(P0.y / P0.length(), -.5, .5))); prop.rotation.x = still ? .6 : t * 28;
    const start = size * 3.6, h = size * .72, len = long * size; trail = start + len;
    for (let i = 0; i <= CUTS; i++) { const d = start + len * i / CUTS; on(P1, d); const w = still ? 0 : Math.sin(t * 5 - i * .75) * .16 * size * (.3 + i / CUTS); clothPos.setXYZ(i * 2, P1.x, P1.y + h + w + size * .1, P1.z); clothPos.setXYZ(i * 2 + 1, P1.x, P1.y - h + w + size * .1, P1.z); }
    on(P1, size * 1.7); ropePos.setXYZ(0, clothPos.getX(0), clothPos.getY(0), clothPos.getZ(0)); ropePos.setXYZ(1, P1.x, P1.y + size * .3, P1.z); ropePos.setXYZ(2, clothPos.getX(1), clothPos.getY(1), clothPos.getZ(1));
    clothPos.needsUpdate = ropePos.needsUpdate = true; const dim = lerp(1, .84, U.night.value); clothMat.forEach(m => m.color.setScalar(dim));
  }

  /* ---------- The dragon. It lives in its own space, stuck to the screen: x right, y up, z towards you, one unit is its own thickness ----------
     The head steers, and every piece behind it is dragged along like a rope. */
  const SEG = phone ? 28 : 44, GAP = .92, FLOOR = 60, den = new T.Group(), parts = [], lights = [];
  {
    const part = (s, x, y, z, w, h, d, c, lit) => (lit ? lights : parts).push({ s, c, m: new T.Matrix4().makeScale(w, h, d).setPosition(x, y, z) });
    const skin = f => tmpC.setHSL(.44 + f * .34, .72, .46 - f * .04, T.SRGBColorSpace).getStyle(), HEAD_ = -1, JAW = -2, red = '#ff3d5e', gold = '#ffcf4a', bone = '#fff1cf';
    for (let i = 0; i < SEG; i++) {
      const f = i / (SEG - 1), w = i < 3 ? 1.0 + i * .08 : 1.28 * (1 - Math.max(0, f - .3) * 1.12);
      part(i, 0, 0, 0, w, w, GAP * 1.12, skin(f + (i % 2 ? .05 : 0))); part(i, 0, -w * .46, 0, w * .72, w * .26, GAP * 1.06, i % 2 ? gold : '#f2a93a');
      part(i, 0, w * .5 + w * .2, 0, w * .2, w * (i % 2 ? .62 : .36), GAP * .55, i % 2 ? red : '#ff8a3d', true);
      if (i % 3 === 1) { part(i, w * .52, .1, 0, .08, w * .4, GAP * .5, '#8dffe0', true); part(i, -w * .52, .1, 0, .08, w * .4, GAP * .5, '#8dffe0', true); }
    }
    [Math.round(SEG * .17), Math.round(SEG * .48)].forEach(i => [-1, 1].forEach(q => { part(i, q * .95, -.55, 0, .75, .42, .55, skin(.1)); part(i, q * 1.35, -1.05, .25, .36, .95, .4, skin(.16)); [-.2, 0, .2].forEach(x => part(i, q * 1.35 + x, -1.6, .55, .13, .16, .55, bone)); }));
    part(SEG - 1, 0, 0, -.9, .16, 1.5, 1.3, red); part(SEG - 1, 0, .1, -1.8, .14, .9, .9, '#ff8a3d'); part(SEG - 1, 0, 0, -.8, 1.3, .14, 1.1, red);
    part(HEAD_, 0, 0, 0, 1.75, 1.25, 1.7, skin(0)); part(HEAD_, 0, -.12, 1.4, 1.3, .66, 1.35, skin(.03)); part(HEAD_, 0, .26, 1.85, 1.0, .2, .5, skin(.1));
    [-1, 1].forEach(q => {
      part(HEAD_, q * .34, .36, 2.0, .28, .24, .28, gold); part(HEAD_, q * .74, .3, .55, .34, .42, .5, '#fff36b', true); part(HEAD_, q * .90, .3, .66, .06, .34, .16, '#1c1230', true); part(HEAD_, q * .7, .62, .5, .5, .2, .85, red);
      part(HEAD_, q * .5, 1.0, -.45, .26, .95, .26, bone); part(HEAD_, q * .62, 1.5, -.85, .22, .24, 1.0, bone); part(HEAD_, q * .62, 1.78, -1.3, .16, .5, .18, bone); part(HEAD_, q * .78, 1.15, -.75, .5, .18, .18, bone);
      part(HEAD_, q * 1.05, -.1, -.75, .4, 1.3, .8, red); part(HEAD_, q * 1.35, .1, -1.3, .3, .9, .7, '#ff8a3d'); part(HEAD_, q * .46, -.52, 1.85, .16, .3, .18, '#ffffff'); part(HEAD_, q * .46, -.5, 1.2, .14, .22, .16, '#ffffff');
      part(HEAD_, q * 1.25, .1, 1.95, 1.3, .1, .1, gold, true); part(HEAD_, q * 1.9, .1, 1.4, .1, .1, 1.1, gold, true);
    });
    part(HEAD_, 0, .55, -.95, 1.7, 1.2, .7, red); part(HEAD_, 0, .95, -1.35, 1.1, .8, .8, '#ff8a3d');
    part(JAW, 0, -.12, .75, 1.12, .26, 1.6, gold); part(JAW, 0, .06, .8, .7, .1, 1.2, '#8f1430');
  }
  const beast = dress(new T.MeshLambertMaterial(), false, WHOLE, true), bright = plain.mats[3];
  const hide = (list, mat) => { const m = new T.InstancedMesh(cube, mat, list.length); list.forEach((p, n) => m.setColorAt(n, tmpC.set(p.c))); m.frustumCulled = false; den.add(m); return m; };
  const flesh = hide(parts, beast), sparkle = hide(lights, bright);
  const EMBERS = phone ? 40 : 90, embers = new T.InstancedMesh(cube, bright, EMBERS), ember = Array.from({ length: EMBERS }, () => ({ p: new T.Vector3(), v: new T.Vector3(), age: 9, life: 1, big: 1 }));
  embers.frustumCulled = false; for (let n = 0; n < EMBERS; n++) { embers.setMatrixAt(n, tmpM.makeScale(0, 0, 0)); embers.setColorAt(n, tmpC.set('#ffffff')); } den.add(embers); den.visible = false; scene.add(den);
  const spine = Array.from({ length: SEG }, () => new T.Vector3()), bones = Array.from({ length: SEG }, () => new T.Matrix4()), skull = new T.Matrix4(), jaw = new T.Matrix4(), hinge = new T.Matrix4();
  const nose = new T.Vector3(1, .2, 0), D1 = new T.Vector3(), D2 = new T.Vector3(), sideV = new T.Vector3(), prevSide = new T.Vector3(1, 0, 0), topV = new T.Vector3(), fwdV = new T.Vector3(), upRef = new T.Vector3(), goalV = new T.Vector3(), mouse = { x: 0, y: 0, t: -99 };
  const HOT = ['#fffbe0', '#ffe35a', '#ffb02e', '#ff6a2a', '#e0324a', '#5a2a5e'].map(c => new T.Color(c)); let awake = false, breath = -9, nextBreath = 7, nextEmber = 0, gape = 0;
  /* act: what the movie tells it to do. x and y are places on screen, z is blocks towards you */
  function flyDragon(u, k, t, dt, lo, hi, top, low, lift, jam, act, filming) {
    den.visible = !still && (filming ? !!act : age > 2.1); if (!den.visible) { awake = false; return; }
    const D = (tallView ? clamp(W / 34, 10, 20) : clamp(W / 66, 14, 34)) * (act ? act.big : 1), hw = W / 2 / D, hh = Hh / 2 / D, name = SCENES[Math.round(u)].isle, busy = name === 'street' || name === 'servers';
    den.quaternion.copy(cam.quaternion); den.scale.setScalar(D / k);
    den.position.copy(F).addScaledVector(right, (cam.left + cam.right) / 2).addScaledVector(upv, (cam.top + cam.bottom) / 2 - FLOOR * D / k);
    upRef.set(0, upv.y, back.y).normalize();
    if (!awake) { awake = true; spine.forEach((p, n) => p.set(-hw - 6 - n * GAP, hh * .1 - n * .1, 0)); nose.set(1, .2, 0); nextBreath = t + 5; }
    /* it goes for the pointer. Left alone, it hunts the plane. Where there is something to point at, it stays behind the island */
    const far0 = act ? 1.7 : 0, x0 = act ? -hw * far0 : Math.max(.02, lo) * 2 * hw - hw + 3, x1 = act ? hw * far0 : Math.min(.97, hi) * 2 * hw - hw - 2, y1 = act ? hh * far0 : hh - (top + lift) * 2 * hh, y0 = act ? -hh * far0 : hh - (low + lift) * 2 * hh, deep = 30 * k / D, chase = t - mouse.t < 3.5;
    if (act) goalV.set((act.x * 2 - 1) * hw, (1 - act.y * 2) * hh, act.z * k / D);
    else if (chase) goalV.set(clamp(mouse.x / D - hw, x0, x1), clamp(hh - mouse.y / D, y0, y1), busy ? -deep : deep * .8);
    else { on(D1, trail + 5 * D / k); D1.sub(F); goalV.set((D1.dot(right) - (cam.left + cam.right) / 2) * k / D, (D1.dot(upv) - (cam.top + cam.bottom) / 2) * k / D, busy ? -deep : D1.dot(back) * k / D); goalV.x = clamp(goalV.x, x0, x1); goalV.y = clamp(goalV.y, y0, y1); }
    const h = spine[0], far = D1.copy(goalV).sub(h).length(); D1.divideScalar(far || 1);
    nose.addScaledVector(D1, 1 - Math.exp(-dt * (2.0 + jam)));
    /* it turns back before it reaches the words */
    nose.x += (clamp((x0 + 4 - h.x) / 5, 0, 2) - clamp((h.x - x1 + 4) / 5, 0, 2)) * dt * 7; nose.y += (clamp((y0 - h.y) / 5, 0, 2) - clamp((h.y - y1) / 5, 0, 2)) * dt * 7; nose.normalize();
    h.addScaledVector(nose, dt * clamp(9 + far * .75, 11, 34) * (1 + jam * .3) * (act ? act.fast : 1));
    if (h.z > deep * 1.3) h.z = deep * 1.3; if (h.z < -deep * 1.6) h.z = -deep * 1.6;
    for (let n = 1; n < SEG; n++) { D2.copy(spine[n]).sub(spine[n - 1]); const l = D2.length() || 1; spine[n].copy(spine[n - 1]).addScaledVector(D2, GAP / l); }
    prevSide.set(1, 0, 0);
    const frameAt = (m, p, f, wave, n) => {
      sideV.crossVectors(upRef, f); const l = sideV.length(); if (l > .12) sideV.divideScalar(l); else sideV.copy(prevSide);
      if (n > 0) sideV.lerp(prevSide, .45).normalize(); prevSide.copy(sideV); topV.crossVectors(f, sideV).normalize(); sideV.crossVectors(topV, f).normalize();
      m.makeBasis(sideV, topV, f); m.setPosition(p.x + sideV.x * wave, p.y + FLOOR + topV.y * wave * .9 + Math.sin(t * 3.1 - n * .30) * .5 * Math.min(1, n / 6), p.z + sideV.z * wave);
    };
    for (let n = 0; n < SEG; n++) { fwdV.copy(spine[Math.max(0, n - 1)]).sub(spine[Math.min(SEG - 1, n + 1)]).normalize(); frameAt(bones[n], spine[n], fwdV, Math.sin(t * 5.2 - n * .46) * .75 * Math.min(1, n / 7), n); }
    prevSide.set(1, 0, 0); frameAt(skull, D2.copy(h).addScaledVector(nose, 1.1), fwdV.copy(nose), 0, 0);
    if (act && act.ride) { den.updateMatrix(); hero.matrix.multiplyMatrices(den.matrix, bones[Math.min(6, SEG - 1)]).multiply(tmpM.makeScale(1.7, 1.7, 1.7).setPosition(0, .55, 0)); hero.matrixWorldNeedsUpdate = true; }
    /* fire */
    if (t > nextBreath) { breath = t; nextBreath = t + (jam > .3 ? 2.6 : 6 + Math.random() * 4); }
    if (act) nextBreath = t + 5; const hot = act ? act.fire : t - breath < 1.15; gape += ((hot ? 1 : .12 + .08 * Math.sin(t * 2)) - gape) * Math.min(1, dt * 12);
    jaw.copy(skull).multiply(hinge.makeRotationX(gape * .62).setPosition(0, -.48, .3));
    const pose = p => p.s === -1 ? skull : p.s === -2 ? jaw : bones[p.s];
    parts.forEach((p, n) => flesh.setMatrixAt(n, tmpM.multiplyMatrices(pose(p), p.m))); lights.forEach((p, n) => sparkle.setMatrixAt(n, tmpM.multiplyMatrices(pose(p), p.m)));
    flesh.instanceMatrix.needsUpdate = sparkle.instanceMatrix.needsUpdate = true;
    if (hot) for (let c = 0; c < (phone ? 1 : 2); c++) { const q = ember[nextEmber++ % EMBERS]; q.p.copy(h).addScaledVector(nose, 3.3); q.p.y += FLOOR - .3; q.v.copy(nose).multiplyScalar(24 + Math.random() * 12); q.v.x += (Math.random() - .5) * 7; q.v.y += (Math.random() - .5) * 7; q.v.z += (Math.random() - .5) * 7; q.age = 0; q.life = .55 + Math.random() * .5; q.big = .7 + Math.random() * .9; }
    let burning = false;
    ember.forEach((q, n) => { if (q.age > q.life) { if (q.age < 9) { q.age = 9; embers.setMatrixAt(n, tmpM.makeScale(0, 0, 0)); burning = true; } return; } burning = true; q.age += dt; q.v.multiplyScalar(1 - dt * 1.9); q.v.y += dt * 9; q.p.addScaledVector(q.v, dt); const f = clamp(q.age / q.life), z = q.big * Math.sin(Math.min(1, .18 + f) * Math.PI) * 1.25 + .02; embers.setMatrixAt(n, tmpM.makeScale(z, z, z).setPosition(q.p)); embers.setColorAt(n, HOT[Math.min(5, Math.floor(f * 6))]); });
    if (burning) { embers.instanceMatrix.needsUpdate = true; embers.instanceColor.needsUpdate = true; }
  }

  const PAINT = ['#ff5a4a', '#ffc93c', '#3fd0ff', '#7cc35a', '#d6248f', '#ffffff', '#ff9a2e', '#8b7bff'];
  /* ---------- The movie's hero, and the scrap of land where it all starts ---------- */
  const hero = new T.Group(), arms = [], spotSet = matSet(), spot = new T.Group(), stack = []; {
    kitSet = spotSet;
    const k = new Kit(), cells = slab(k, 3, 3, 2.4, 2.6, 'grass'); tree(k, -2, -1.6, .95, '#f3a9bd');
    k.box(-1.9, 0, 1.2, .12, .8, .12, '#6d452f').box(-.7, 0, 1.2, .12, .8, .12, '#6d452f').box(-1.3, .8, 1.2, 1.6, .14, .9, '#c98a50').box(-1.3, .94, 1.1, .7, .06, .5, '#3a3d45').box(-1.3, 1.0, .84, .7, .5, .06, '#8dffe0', 3).light(-1.3, 1.2, 1.1, 4, '#7fe0c0', 0);
    garnish(k, cells, 22, ['#ffffff', '#ff8fa8', '#ffd24a']); k.into(spot, true, true); kitSet = plain;
    const q = new Kit(), dark = '#23263a', coat = '#ffc93c', skin = '#c68863';
    q.box(-.17, 0, 0, .27, .5, .3, '#2f4a8c').box(.17, 0, 0, .27, .5, .3, '#2f4a8c').box(-.17, 0, .06, .3, .14, .42, '#ffffff').box(.17, 0, .06, .3, .14, .42, '#ffffff');
    q.box(0, .5, 0, .72, .68, .42, coat).box(0, .5, .22, .4, .22, .04, '#e0a21c').box(0, 1.1, -.16, .62, .24, .3, '#e0a21c');
    q.box(0, 1.2, 0, .66, .62, .62, skin).box(0, 1.7, -.02, .74, .22, .7, dark).box(0, 1.42, -.3, .74, .4, .12, dark).box(0, 1.78, .3, .5, .16, .12, dark);
    /* pixel shades and headphones */
    q.box(0, 1.52, .33, .72, .08, .06, '#0d0d14').box(-.17, 1.4, .33, .26, .16, .06, '#0d0d14').box(.17, 1.4, .33, .26, .16, .06, '#0d0d14').box(-.23, 1.47, .37, .08, .06, .02, '#ffffff', 3).box(.11, 1.47, .37, .08, .06, .02, '#ffffff', 3);
    q.box(-.39, 1.36, 0, .14, .32, .32, '#ff4f5e').box(.39, 1.36, 0, .14, .32, .32, '#ff4f5e').box(0, 1.92, 0, .8, .09, .16, '#ff4f5e');
    q.into(hero); [-1, 1].forEach(e => { const g = new T.Group(), r = new Kit(); r.box(0, -.56, 0, .22, .6, .26, coat).box(0, -.7, 0, .2, .16, .22, skin); r.into(g); g.position.set(e * .47, 1.12, 0); arms.push(g); hero.add(g); });
    hero.visible = spot.visible = false; scene.add(hero, spot);
  }
  /* the blocks that fall from the sky, and the golden one */
  [[1.5, 0, 0, 0], [1.5, 1, 0, 2], [.5, 0, -1, 4], [1.5, 2, 0, 3], [1.5, 0, -1, 7], [1.5, 1, -1, 1]].forEach(([x, y, z, c], n) => {
    const m = n ? new T.Mesh(cube, new T.MeshLambertMaterial({ color: PAINT[c], emissive: PAINT[c], emissiveIntensity: .2 })) : new T.Group();
    if (!n) { const k = new Kit(); k.box(0, -.5, 0, 1, 1, 1, '#ffd24a', 3).light(0, 0, 0, 9, '#ffb02e', 0); k.into(m, false); }
    m.castShadow = m.receiveShadow = true; m.userData = { x, y, z }; m.visible = false; spot.add(m); stack.push(m);
  });

  /* ---------- The TNT, and the glitter ball that comes down for the party ---------- */
  const tnt = facing(); {
    const k = new Kit(); k.box(0, 0, 0, 4, 1.4, 4, '#e2352b').box(0, 1.4, 0, 4.06, 1.4, 4.06, '#fff6e6').box(0, 2.8, 0, 4, 1.2, 4, '#e2352b').box(0, 4, 0, .3, .9, .3, '#4a3a30').box(0, 4.8, 0, .5, .5, .5, '#ffe35a', 3).light(0, 5, 0, 7, '#ffb02e', 0);
    pixels(k, ['ttt.t..t.ttt', '.t..tt.t..t.', '.t..t.tt..t.', '.t..t..t..t.'], { t: '#1c1230' }, .28, .1, 2.06); k.into(tnt, false); tnt.children.forEach(m => { m.receiveShadow = false; }); tnt.visible = false; scene.add(tnt);
    k.b[0].filter(b => b[6] === '#1c1230').forEach(b => { b[1] += 1.55; }); const old = tnt.userData.solid; k.b[0].forEach(([x, y, z, w, h, d, c], n) => { old.setMatrixAt(n, tmpM.makeScale(w, h, d).setPosition(x, y, z)); old.setColorAt(n, tmpC.set(c)); });
  }
  const globe = new T.Group(); {
    const k = new Kit(); for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) for (let z = -3; z <= 3; z++) { const r = Math.hypot(x, y, z); if (r > 3.45 || r < 2.5) continue; k.box(x, y - .46, z, .92, .92, .92, pick(['#eef4ff', '#b9c6e6', '#8f9cc8', '#ffffff', '#ffd0f0', '#bff4ff']), (x + y * 2 + z * 3 + 30) % 3 ? 0 : 3); }
    k.box(0, 3.4, 0, .3, 30, .3, '#8f9cc8').light(0, 0, 0, 22, '#d9c8ff', 0); k.into(globe, false); globe.children.forEach(m => { m.receiveShadow = false; }); globe.visible = false; scene.add(globe);
  }
  const BEAMS = 11, beamGeo = new T.BufferGeometry(); beamGeo.setAttribute('position', new T.Float32BufferAttribute(Array.from({ length: BEAMS * 9 }, (_, i) => i % 3 === 0 ? Math.floor(i / 9) : i % 3 === 1 ? Math.floor(i / 3) % 3 : 0), 3));
  const beamU = { at2: { value: new T.Vector2() }, view: { value: new T.Vector2() }, much: { value: 0 }, turn: { value: 0 } };
  const beams = new T.Mesh(beamGeo, new T.ShaderMaterial({ ...ADD, uniforms: beamU, side: T.DoubleSide, depthTest: false, depthWrite: false, transparent: false,
    vertexShader: `uniform vec2 at2, view; uniform float turn; varying float vL; varying vec3 vC; void main() { float i = position.x, e = position.y, a = i / ${BEAMS}. * 6.2832 + turn + sin(turn * 2.3 + i * 2.) * .22 + (e < .5 ? 0. : e < 1.5 ? -.075 : .075); float r = e < .5 ? 0. : max(view.x, view.y) * 1.15; vL = e < .5 ? 0. : 1.; vC = .5 + .5 * cos(6.2832 * (i / ${BEAMS}. + turn * .13 + vec3(0., .33, .67))); vec2 p = (at2 + vec2(cos(a), sin(a)) * r) / view; gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); }`,
    fragmentShader: 'uniform float much; varying float vL; varying vec3 vC; void main() { gl_FragColor = vec4(vC * (1. - vL) * (1. - vL) * .62 * much, 0.); }' }));
  beams.frustumCulled = false; beams.renderOrder = -6; beams.visible = false; scene.add(beams);

  /* ---------- A ringed planet in pixels, and shooting stars ---------- */
  const planetU = { box: { value: new T.Vector3() }, view: { value: new T.Vector2() }, sunAt: { value: new T.Vector2(1, 1) }, much: { value: 0 }, spin: { value: 0 } };
  const planet = new T.Mesh(flatQuad, new T.ShaderMaterial({ ...OVER, uniforms: { ...U, ...planetU }, depthTest: false, depthWrite: false,
    vertexShader: 'uniform vec3 box; uniform vec2 view; varying vec2 vQ; void main() { vQ = position.xy * 2.15; vec2 p = (box.xy + vec2(position.x, -position.y) * box.z * 2.15) / view; gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); }',
    fragmentShader: HEAD + `uniform vec2 sunAt; uniform float much, spin; varying vec2 vQ; void main() {
      float N = 34.; vec2 cell = floor(vQ * N), q = (cell + .5) / N; float d = length(q), dith = mod(cell.x + cell.y, 2.) * .09;
      float ca = cos(-.36), sa = sin(-.36); vec2 w = vec2(q.x * ca - q.y * sa, q.x * sa + q.y * ca); vec4 o = vec4(0.);
      if (d < 1.) {
        vec3 n = vec3(q, sqrt(1. - d * d)); float li = dot(n, normalize(vec3(sunAt, .55))) + dith;
        float lat = w.y * 5.2 + sin(w.x * 3. + spin + w.y * 5.) * .45, b = fract(lat * .5); vec3 c = b < .34 ? vec3(.93, .50, .70) : b < .5 ? vec3(1., .68, .66) : b < .84 ? vec3(.78, .42, .80) : vec3(.66, .37, .82);
        c *= li > .62 ? 1.12 : li > .32 ? .86 : li > .08 ? .56 : .30; o = vec4(mix(c, m, .30 + (li < .08 ? .3 : 0.)), 1.);
      } else if (d < 1.09) o = vec4(vec3(.85, .55, 1.) * .22, .0);
      vec2 r = vec2(w.x, w.y / .27); float e = length(r);
      if (e > 1.38 && e < 2.06 && (w.y < 0. || d >= 1.) && !(e > 1.70 && e < 1.76)) { float g = fract(e * 9.) < .5 ? 1. : .78; vec3 c = mix(vec3(1., .85, .62), vec3(.86, .58, 1.), (e - 1.38) / .68) * g * (d < 1. ? .95 : .84); o = vec4(mix(c, m, .42), 1.); }
      if (o.a + o.r < .01) discard; gl_FragColor = o * much; }` }));
  planet.frustumCulled = false; planet.renderOrder = -17; scene.add(planet);
  const cometU = { a: { value: new T.Vector2() }, b: { value: new T.Vector2() }, view: planetU.view, much: { value: 0 } };
  const comet = new T.Mesh(flatQuad, new T.ShaderMaterial({ ...ADD, uniforms: cometU, depthTest: false, depthWrite: false, vertexShader: 'uniform vec2 a, b, view; varying vec2 vQ; void main() { vQ = position.xy; vec2 d = normalize(b - a), p = mix(a, b, position.x * .5 + .5) + vec2(-d.y, d.x) * position.y * 2.6; p /= view; gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); }', fragmentShader: 'uniform float much; varying vec2 vQ; void main() { float f = vQ.x * .5 + .5; gl_FragColor = vec4(mix(vec3(.4, .6, 1.), vec3(1.), f) * f * f * f * much * (1. - abs(vQ.y) * (1.2 - f)), 0.); }' }));
  comet.frustumCulled = false; comet.renderOrder = -18; comet.visible = false; scene.add(comet);

  /* ---------- Fireworks: at midnight, and wherever someone clicks the night sky ---------- */
  const SHOTS = 7, EACH = phone ? 182 : 302, boomGeo = new T.BufferGeometry(), boomS = [];
  for (let b = 0; b < SHOTS; b++) for (let i = 0; i < EACH; i++) {
    /* 0 is the rocket, 1 the flash, then sparks in threes: a spark and the two dots trailing it */
    const d = Math.floor((i - 2) / 3), tail = (i - 2) % 3; boomS.push((d * 2.39996) % 6.2832, i === 0 ? -1 : i === 1 ? 2 : d % 4 ? .60 + .40 * Math.sqrt(((d * 79) % 101) / 101) : .30 + .05 * (d % 3), i < 2 ? 0 : tail / 3 + .01 + .3 * (((d * 37) % 17) / 17), b);
  }
  boomGeo.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(SHOTS * EACH * 3), 3)); boomGeo.setAttribute('s', new T.Float32BufferAttribute(boomS, 4));
  const boomU = { shot: { value: Array.from({ length: SHOTS }, () => new T.Vector4(0, 0, -99, 0)) }, hue: { value: Array.from({ length: SHOTS }, V) }, view: { value: new T.Vector2() }, dpr: screenU.dpr, time: { value: 0 } };
  const boom = new T.Points(boomGeo, new T.ShaderMaterial({ ...ADD, uniforms: boomU, depthTest: false, depthWrite: false, vertexShader: `
    attribute vec4 s; uniform vec4 shot[${SHOTS}]; uniform vec3 hue[${SHOTS}]; uniform vec2 view; uniform float dpr, time; varying vec4 vC;
    void main() {
      int b = int(s.w + .5); vec4 o = shot[b]; vec3 c = hue[b]; float age = time - o.z, e = age - .55, a = 0., size = 3.; vec2 p = o.xy;
      if (s.y < 0.) { float k = clamp(age / .55, 0., 1.); p.y = mix(view.y * .96, o.y, 1. - (1. - k) * (1. - k)); a = step(0., age) * step(age, .55); size = 5.; c = vec3(1., .85, .6); }
      else if (e > 0. && e < 2.1) {
        if (s.y > 1.5) { size = o.w * 3.; a = -exp(-e * 2.8); }
        else { float tail = floor(s.z * 3.), g = max(0., e - tail * .075); p += vec2(cos(s.x), sin(s.x)) * s.y * o.w * (1. - exp(-g * 2.6)) + vec2(0., 26. * g * g); a = pow(1. - e / 2.1, .85) * (e > 1. ? .6 + .4 * sin(time * 26. + s.x * 9.) : 1.) * (1. - tail * .34); size = 6.4 - tail * 1.5; c = s.y < .45 ? vec3(1., .93, .74) : c; c = mix(vec3(1.), c, smoothstep(.0, .28, e + tail * .1)); }
      }
      vC = vec4(c, a); gl_Position = a == 0. ? vec4(3., 3., 3., 1.) : vec4(p.x / view.x * 2. - 1., 1. - p.y / view.y * 2., 0., 1.); gl_PointSize = min(size * dpr, 600.);
    }`, fragmentShader: 'varying vec4 vC; void main() { float a = vC.a; if (a < 0.) { float d = max(0., 1. - length(gl_PointCoord - .5) * 2.); a = -a * d * d * .85; } gl_FragColor = vec4(vC.rgb * a, 0.); }' }));
  boom.frustumCulled = false; boom.renderOrder = -5; boom.visible = false; scene.add(boom);
  const FIRE = ['#ff3d6a', '#ffb81f', '#2fd8ff', '#4dff7a', '#b061ff', '#ff6f2a']; let shotN = 0, arrived = 0, nextShot = 0;
  function launch(x, y, wait = 0) {
    const n = shotN++ % SHOTS, c = rgb(FIRE[shotN * 5 % 6]); boomU.shot.value[n].set(x, y, U.clock.value + wait, (tallView ? 66 : 145) * (.75 + Math.random() * .5)); boomU.hue.value[n].set(c[0] / 255, c[1] / 255, c[2] / 255);
  }
  /* returns seconds since the last stop was reached, for the clock */
  function party(u, t, a, lift, jam) {
    const end = SCENES.length - 1; if (u < end - .04) arrived = 0; else if (!arrived) { arrived = t; nextShot = t + 3; }
    const since = arrived ? t - arrived : 0;
    if (jam < .5 && nextShot > t + 6) nextShot = t; if (!still && (arrived || jam > .5) && t > nextShot) { const big = jam > .5 ? 2 : since < 5 ? 3 : 1; for (let i = 0; i < big; i++) launch(lerp(a.free[0] + .05, a.free[1] - .12, Math.random()) * W, (tallView ? lerp(.09, .26, Math.random()) + lift : lerp(.13, .36, Math.random())) * Hh, i * .28); nextShot = t + (jam > .5 ? .55 : since < 14 ? 1.1 : 2.6) + Math.random(); }
    boomU.time.value = U.clock.value; boomU.view.value.set(W, Hh); let any = false;
    boomU.shot.value.forEach((o, i) => { const e = U.clock.value - o.z - .55; if (e < 2.2 && e > -9) any = true; if (e > 0 && e < 1.5) { const c = boomU.hue.value[i], p = Math.exp(-e * 3.) * 2.2; sky.color.r += c.x * p; sky.color.g += c.y * p; sky.color.b += c.z * p; } });
    boom.visible = any; return since;
  }

  /* petals by day, sparks by night */
  const DUST = phone ? 45 : 110, dustGeo = new T.BufferGeometry();
  dustGeo.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(DUST * 3), 3));
  dustGeo.setAttribute('s', new T.Float32BufferAttribute(Array.from({ length: DUST * 4 }, rnd), 4));
  const dustU = { off: { value: new T.Vector2() }, col: { value: V() }, much: { value: 1 }, spark: { value: 0 }, gala: { value: 0 }, dpr: { value: ratio }, text: { value: new T.Vector4() } };
  const dust = new T.Points(dustGeo, shader({ uniforms: dustU, depthTest: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
    vertexShader: HEAD + 'attribute vec4 s; uniform vec2 off; uniform float much, spark, dpr; uniform vec4 text; varying float vA, vT; void main() { float q = .4 + .6 * s.z; vec2 p = fract(s.xy + off * q + vec2(sin(clock * .7 + s.w * 40.) * .015, cos(clock * .5 + s.w * 30.) * .01)); gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); gl_PointSize = dpr * q * mix(11., 20., spark); vT = clock * (1. + s.w) + s.w * 30.; float edge = min(min(p.x, 1. - p.x), min(p.y, 1. - p.y)); vA = much * smoothstep(0., .06, edge) * mix(1., .55 + .45 * sin(vT * 1.4), spark) * (p.x > text.x && p.x < text.y && p.y > text.z && p.y < text.w ? .22 : 1.); }',
    fragmentShader: 'uniform vec3 col; uniform float spark, gala; varying float vA, vT; void main() { vec3 col2 = mix(col, .55 + .45 * cos(floor(vT * .03 + vA * 7.) * 1.7 + vec3(0., 2.1, 4.2)), gala); vec2 c = gl_PointCoord - .5; float a = sin(vT * .8) * 3.; vec2 r = vec2(c.x * cos(a) - c.y * sin(a), c.x * sin(a) + c.y * cos(a)); float petal = step(max(abs(r.x), abs(r.y) * (1.4 + sin(vT))), .3) * .9; float d = length(c) * 2., halo = pow(max(0., 1. - d), 3.) * .5 + step(max(abs(c.x), abs(c.y)), .09); gl_FragColor = vec4(col2 * mix(petal, halo, spark), petal * (1. - spark)) * vA; }' }));
  dust.frustumCulled = false; dust.renderOrder = 9; scene.add(dust);
  /* ---------- Marker that bobs above the shop or tower being pointed at ---------- */
  const marker = new T.Mesh(cube, new T.MeshBasicMaterial({ color: '#ffc93c' }));
  marker.rotation.set(Math.PI / 4, 0, Math.atan(Math.SQRT1_2)); marker.scale.setScalar(.6); marker.visible = false;

  /* ---------- Blocks that visitors leave behind ---------- */
  const paint = PAINT.map(c => new T.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .18 }));
  const laid = [];
  function lay({ i, x, y, z, c }, pop) {
    if (!isles[i] || laid.length >= 240) return;
    const m = new T.Mesh(cube, paint[c % paint.length]);
    m.position.set(x, y + .5, z); m.castShadow = m.receiveShadow = true; m.userData = { i, x, y, z, c, born: pop ? now : -9 };
    isles[i].g.add(m); laid.push(m);
  }

  /* ---------- Glow: the bright parts of the finished picture, blurred at three sizes and laid back on top ---------- */
  const bloom = (() => {
    const type = gl.extensions.has('EXT_color_buffer_float') || gl.extensions.has('EXT_color_buffer_half_float') ? T.HalfFloatType : T.UnsignedByteType;
    const VS = 'varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', plate = new T.Mesh(flatQuad), room = new T.Scene().add(plate), eye = new T.Camera(); plate.frustumCulled = false;
    const mat = (uniforms, fragmentShader, more) => new T.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader: 'varying vec2 vU; ' + fragmentShader, depthTest: false, depthWrite: false, ...more }), tex = () => ({ value: null });
    const pickM = mat({ map: tex(), px: { value: new T.Vector2() }, cut: { value: .8 } }, 'uniform sampler2D map; uniform vec2 px; uniform float cut; vec3 q(vec2 o) { vec3 c = texture2D(map, vU + o * px).rgb; float v = max(c.r, max(c.g, c.b)); return c * smoothstep(cut, 1.02, v) * (.22 + .78 * smoothstep(.08, .42, v - min(c.r, min(c.g, c.b)))); } void main() { gl_FragColor = vec4((q(vec2(-1., -1.)) + q(vec2(1., -1.)) + q(vec2(-1., 1.)) + q(vec2(1., 1.))) * .25, 1.); }');
    const blurM = mat({ map: tex(), px: { value: new T.Vector2() } }, 'uniform sampler2D map; uniform vec2 px; void main() { vec3 c = texture2D(map, vU).rgb * .227; c += (texture2D(map, vU + px * 1.385).rgb + texture2D(map, vU - px * 1.385).rgb) * .316; c += (texture2D(map, vU + px * 3.231).rgb + texture2D(map, vU - px * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }');
    const addM = mat({ a: tex(), b: tex(), c: tex(), much: { value: 0 } }, 'uniform sampler2D a, b, c; uniform float much; void main() { vec3 k = (texture2D(a, vU).rgb * .34 + texture2D(b, vU).rgb * .36 + texture2D(c, vU).rgb * .42) * much; float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.98, 78.23))) * 43758.54) - .5; gl_FragColor = vec4(max(k + n / 255. * step(.004, k.g + k.r + k.b), 0.), 0.); }', { ...ADD, blendSrc: T.OneMinusDstColorFactor, transparent: true });
    let shot = null, pairs = [], w = 0, h = 0;
    const pass = (m, to) => { plate.material = m; gl.setRenderTarget(to); gl.render(room, eye); };
    return {
      on: true,
      size() {
        const s = gl.getDrawingBufferSize(new T.Vector2()); if (s.x === w && s.y === h) return; w = s.x; h = s.y;
        if (shot) { shot.dispose(); pairs.flat().forEach(r => r.dispose()); }
        shot = new T.FramebufferTexture(w, h); shot.minFilter = shot.magFilter = T.LinearFilter; shot.generateMipmaps = false;
        pairs = [4, 10, 26].map(d => [0, 1].map(() => new T.WebGLRenderTarget(Math.max(2, Math.round(w / d)), Math.max(2, Math.round(h / d)), { type, depthBuffer: false })));
      },
      draw(much, cut) {
        if (!this.on || much < .01) return;
        this.size(); gl.copyFramebufferToTexture(new T.Vector2(), shot);
        let from = shot, fw = w, fh = h;
        pairs.forEach(([p, q], i) => {
          if (!i) { pickM.uniforms.map.value = from; pickM.uniforms.px.value.set(1 / fw, 1 / fh); pickM.uniforms.cut.value = cut; pass(pickM, p); }
          else { blurM.uniforms.map.value = from; blurM.uniforms.px.value.set(.6 / p.width, .6 / p.height); pass(blurM, p); }
          for (let n = 0; n < (i ? 2 : 1); n++) {
            blurM.uniforms.map.value = p.texture; blurM.uniforms.px.value.set(1 / p.width, 0); pass(blurM, q);
            blurM.uniforms.map.value = q.texture; blurM.uniforms.px.value.set(0, 1 / p.height); pass(blurM, p);
          }
          from = p.texture; fw = p.width; fh = p.height;
        });
        'abc'.split('').forEach((k, i) => { addM.uniforms[k].value = pairs[i][0].texture; }); addM.uniforms.much.value = much;
        gl.autoClear = false; pass(addM, null); gl.autoClear = true;
      }
    };
  })();

  /* ---------- Light and camera ---------- */
  const sun = new T.DirectionalLight('#fff', 3), sky = new T.HemisphereLight('#fff', '#888', 2), cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 400);
  sun.castShadow = true; sun.shadow.autoUpdate = false; sun.shadow.mapSize.setScalar(phone ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .035;
  scene.add(sun, sun.target, sky);

  const cols = SCENES.map(s => ({ sun: new T.Color(s.sun), up: new T.Color(s.up), down: new T.Color(s.down) }));
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const css = SCENES.map(s => Object.fromEntries(['z', 'm', 'l', 'g', 'd', 'e', 'c1', 'c2', 'c3'].map(k => [k, rgb(s[k])]).concat([['dust', rgb(s.dust[0])]])));
  /* party colours, which keep turning */
  const NEON = { z: [0, .8, .09], m: [.13, .82, .27], l: [.30, .85, .50], g: [.48, .95, .68], c1: [.28, .8, .66], c2: [.22, .7, .40], c3: [.14, .7, .23] };
  const neon = (key, c, t, k) => { const [h, sat, l] = NEON[key], q = tmpC.setHSL((t * .055 + h + .62) % 1, sat, l, T.SRGBColorSpace).getHex(); c.forEach((v, i) => { c[i] = Math.round(lerp(v, q >> 16 - i * 8 & 255, k)); }); };
  const mix = (a, b, t) => a.map((v, i) => Math.round(lerp(v, b[i], t)));

  let W = 1, Hh = 1, tallView = false, now = 0, born = null, age = 0, view = {}, cur = 0, F = new T.Vector3(), px = 0, pxT = 0;
  let regroup = 0, dawn = 'tall', tick = 0;
  const glide = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  let blast = null, shook = false;
  const base = n => {
    const p = LAYOUT[dawn][n], q = LAYOUT.wide[n], m = tallView ? regroup : 1, [x, z] = flat(lerp(p[0], q[0], m), lerp(p[1], q[1], m));
    return [x, lerp(p[2], q[2], m), z];
  };

  /* How a stop is framed: pixels per block, where its island sits, and which part of the sky has no words in it.
     On phones the island gets the space above the text, measured from the page itself. */
  const stopEls = document.querySelectorAll('.stop');
  function frame(i) {
    const s = SCENES[i], el = stopEls[i], NAV = 50, at = [0, 0, 0];
    if (!i) {
      if (!tallView) {
        const k = Math.min(W / 79, Math.max(120, Hh - 225) * .0228), spare = Math.max(0, Hh - 225 - 43.9 * k);
        return { k, x: .53, y: 1 - (20.2 * k + spare * .4) / Hh, at, spread: 0, free: [.27, 1.04, .30, .80], text: [-1, .28, .74, 2] };
      }
      const from = el.querySelector('.acts').offsetTop + el.querySelector('.acts').offsetHeight, room = Hh - from - 62;
      dawn = room / W < 1.05 ? 'near' : 'tall';
      const [up, down, wide] = dawn === 'near' ? [23.5, 34, 60] : [25, 39, 35], k = Math.max(3, Math.min(W / wide, room / (up + down)));
      s.tall = [.5, (from + 40 + room * .40) / Hh];
      return { k, x: .49, y: (from + 46 + up * k + Math.max(0, room - (up + down) * k) / 2) / Hh, at, spread: 0, free: [0, 1, from / Hh + .06, .9], text: [-1, 2, .33, from / Hh] };
    }
    const slot = tallView ? parseFloat(getComputedStyle(el.querySelector('.copy')).paddingTop) : 0, room = slot - NAV - 14, mid = (NAV + room / 2 + 4) / Hh;
    const free = tallView ? [0, 1, .09, slot / Hh - .08] : el.classList.contains('right') ? [-.05, .56, .12, .8] : [.44, 1.05, .12, .8];
    const text = tallView ? [-1, 2, slot / Hh - .02, 2] : el.classList.contains('right') ? [.57, 2, .08, .98] : [-1, .43, .08, .98];
    if (!s.isle) return tallView ? { k: Math.min(W / 74, room / 40), x: .47, y: mid, at, spread: 0, free, text } : { k: Math.min(W * .6 / 72, Hh * .8 / 42), x: .65, y: .54, at, spread: 0, free, text };
    const [rw, rh, lift] = EXTENT[s.isle], [x, y, z] = base(s.isle);
    const k = tallView ? Math.min(W * .94 / (2 * rw), room / (2 * rh)) : Math.min(W * .54 / (2 * rw), Hh * .82 / (2 * rh));
    return { k, x: tallView ? .5 : free[0] < 0 ? .30 : .69, y: tallView ? mid : .53, at: [x, y + lift, z], spread: 2.6, free, text };
  }
  let frames = [];
  function size() {
    W = innerWidth; Hh = canvas.clientHeight || innerHeight; tallView = matchMedia('(max-width: 760px), (max-aspect-ratio: 23/25)').matches;
    gl.setPixelRatio(ratio); gl.setSize(W, Hh, false);
    frames = SCENES.map((_, i) => { regroup = i === SCENES.length - 1 ? 1 : 0; return frame(i); });
  }
  size();

  const v3 = new T.Vector3(), right = new T.Vector3(), upv = new T.Vector3(), back = new T.Vector3();
  function project(name, up = 0) {
    v3.set(0, up, 0).applyMatrix4(isles[name].g.matrixWorld).project(cam);
    return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * Hh];
  }

  /* u runs 0..7: whole numbers are stops, fractions are the flight between two of them. */
  /* the movie frames each stop in the middle of the screen, with no words to keep clear of */
  const SPOT = (([x, z]) => new T.Vector3(x, 0, z))(flat(-17, 21));
  function reel(i) {
    const s = SCENES[i], all = { x: .5, y: .52, free: [0, 1, .14, .82], text: [-1, -1, -1, -1] };
    if (!s.isle) return { ...all, k: tallView ? W / 56 : Math.min(W / 78, Hh * .70 / 42), at: [0, 0, 0], spread: 0 };
    const [rw, rh, up] = EXTENT[s.isle], [x, y, z] = base(s.isle);
    return { ...all, k: Math.min(W * .9 / (2 * rw), Hh * .66 / (2 * rh)), at: [x, y + up, z], spread: 2.6 };
  }
  function draw(u, turn, t, dt, lifts, cine) {
    now = t; if (born === null) born = t; age += dt;
    const i = Math.min(Math.floor(u), SCENES.length - 1), j = Math.min(i + 1, SCENES.length - 1), f = u - i;
    const A = SCENES[i], B = SCENES[j], a = cine ? reel(i) : frames[i], b = cine ? reel(j) : frames[j], ca = cols[i], cb = cols[j], n = key => lerp(A[key], B[key], f);

    regroup = clamp(u - (SCENES.length - 2));
    /* the red button: e counts from the bang, bang is how far the blocks fly, jam is how much of a party it is */
    const e = blast === null ? 999 : t - blast - FUSE, stage = e < 0 ? 'fuse' : e < HANG ? 'boom' : e < OVER_AT ? 'party' : '';
    const bang = e < 0 || e > 4.2 ? 0 : e < .5 ? .62 * (1 - (1 - e / .5) ** 3) : e < HANG ? .62 + (e - .5) * .05 : .68 * (1 - glide((e - HANG) / 2.5));
    const jam = clamp((e - HANG) / 1.2) * clamp((OVER_AT - e) / 1.4), beat = (t - (blast || 0) - FUSE - HANG) * BEAT, hop = Math.abs(Math.sin(beat * Math.PI)) * jam;
    const quake = cine ? cine.quake : e > 0 && e < .8 ? (1 - e / .8) ** 2 * 15 : 0, near = cine ? cine.focus : 0;
    let k = Math.exp(lerp(Math.log(a.k), Math.log(b.k), f)) * (1 - .22 * Math.sin(f * Math.PI) * (a.spread && b.spread ? 1 : 0));
    if (cine) k = Math.exp(lerp(Math.log(k), Math.log(Math.min(W / 11.5, Hh / 11)), near)) * cine.zoom;
    const lift = cine ? 0 : tallView ? lerp(lifts[i], lifts[j], f) / Hh : 0, cx = lerp(a.x, b.x, f) + Math.sin(t * 71) * quake / W + (cine ? cine.ox : 0), cy = lerp(a.y, b.y, f) + lift + Math.cos(t * 57) * quake / Hh + (cine ? cine.oy : 0), spread = lerp(a.spread, b.spread, f);
    F.set(lerp(a.at[0], b.at[0], f), lerp(a.at[1], b.at[1], f), lerp(a.at[2], b.at[2], f)); if (near) F.lerp(v3.copy(SPOT).setY(1.1), near);

    Object.keys(isles).forEach((name, q) => {
      const o = isles[name], [x, y, z] = base(name), inA = !A.isle || A.isle === name, inB = !B.isle || B.isle === name;
      /* it builds itself when the page opens. After that, islands you leave come apart and the next one comes together */
      const away = still ? 0 : inA ? inB ? 0 : glide((f - .05) / .62) : inB ? 1 - glide((f - .30) / .64) : 1, build = still ? 0 : 1 - glide((age - .1 - q * .22) / 2.5);
      const loose = o.set.burst.value = cine ? cine.loose(name, away) : Math.max(away, build, away < 1 ? bang : 0);
      o.g.position.set(x + (x - F.x) * spread, y + (still ? 0 : Math.sin(t * .55 + o.phase) * .28) + hop * .9, z + (z - F.z) * spread);
      o.g.rotation.y = Math.sin(beat * Math.PI / 2 + q) * .13 * jam; o.g.scale.set(1 + hop * .025, 1 - (jam - hop) * .035, 1 + hop * .025);
      o.g.visible = loose < .999 && Math.abs(o.g.position.x - F.x) + Math.abs(o.g.position.z - F.z) < 170;
      /* pictures, water and lamplight can't fly, so they come on once the blocks are home */
      const soft = loose > .035;
      if (soft !== o.soft) { o.soft = soft; o.g.traverse(m => { if (m.material && !m.userData.isle && !m.userData.i && !o.set.mats.includes(m.material)) m.layers.set(soft ? 1 : 0); }); }
    });

    pxT += ((cine ? 0 : px) - pxT) * Math.min(1, dt * 4);
    const az = (n('az') + turn * 9 + pxT * 4 + (cine ? cine.az : 0)) * Math.PI / 180, el = (n('el') + (cine ? cine.el : 0)) * Math.PI / 180;
    cam.left = -cx * W / k; cam.right = (1 - cx) * W / k; cam.top = cy * Hh / k; cam.bottom = -(1 - cy) * Hh / k;
    cam.position.set(F.x + Math.sin(az) * Math.cos(el) * 150, F.y + Math.sin(el) * 150, F.z + Math.cos(az) * Math.cos(el) * 150);
    cam.lookAt(F); cam.updateProjectionMatrix(); cam.updateMatrixWorld();

    const night = lerp(n('night'), 1, jam), dusk = night > .1; pools.forEach(p => { p.visible = dusk; });
    const reach = clamp(26 * 22 / k, 15, 52);
    sun.color.copy(ca.sun).lerp(cb.sun, f); sun.intensity = n('si');
    sky.color.copy(ca.up).lerp(cb.up, f); sky.groundColor.copy(ca.down).lerp(cb.down, f); sky.intensity = n('hi');
    v3.set(lerp(A.dir[0], B.dir[0], f), lerp(A.dir[1], B.dir[1], f), lerp(A.dir[2], B.dir[2], f)).normalize();
    sun.target.position.copy(F); sun.position.copy(F).addScaledVector(v3, 110);
    const sc = sun.shadow.camera; sc.left = sc.bottom = -reach; sc.right = sc.top = reach; sc.near = 10; sc.far = 220; sc.updateProjectionMatrix();
    SETS.forEach(({ mats }) => { mats[1].emissiveIntensity = clamp(night * 1.5) * 1.25; mats[2].emissiveIntensity = clamp(night * 2 - 1) * 1.1; });
    const P = css[i], Q = css[j], hue = key => mix(P[key], Q[key], f), sky3 = Object.fromEntries(['z', 'm', 'l', 'g', 'c1', 'c2', 'c3'].map(key => { const c = hue(key); if (jam) neon(key, c, t, jam); U[key].value.set(c[0] / 255, c[1] / 255, c[2] / 255); return [key, c]; }));
    if (cine && cine.glow) { sun.color.lerp(tmpC.set('#ffc46b'), cine.glow * .85); sun.intensity = lerp(sun.intensity, 3.4, cine.glow); }
    if (jam) { sun.color.lerp(tmpC.setHSL((t * .11 + .55) % 1, .8, .66), jam * .8); sun.intensity = lerp(sun.intensity, 2.3, jam); sky.color.lerp(tmpC.setHSL((t * .11 + .1) % 1, .75, .6), jam * .8); }
    U.ms.value = n('ms'); U.clock.value = still ? 1 : t % 3600; U.night.value = night; U.unit.value = k * ratio; gl.getDrawingBufferSize(U.R.value);
    lit.value.copy(U.l.value).lerp(v3.set(1, 1, 1), .55).multiplyScalar(lerp(1, .55, clamp(night * 1.4 - .4)));
    const text = a.text.map((v, q) => lerp(v, b.text[q], f)), side = clamp(Math.abs(f - .5) * 2);

    const [lo, hi, top, low] = a.free.map((v, q) => lerp(v, b.free[q], f));
    right.setFromMatrixColumn(cam.matrixWorld, 0); upv.setFromMatrixColumn(cam.matrixWorld, 1); back.setFromMatrixColumn(cam.matrixWorld, 2);
    clouds.forEach(c => {
      if (!still) c.a = (c.a + c.v * dt) % 1;
      const sx = lerp(lo, hi, c.a), sy = lerp(top, low, c.y) + lift, s = tallView ? 7 : Math.max(9, W / 125);
      c.u.show.value = clamp(Math.min(c.a, 1 - c.a) * 11 - .2) * clamp((sy - .09) * 14); c.m.visible = c.u.show.value > 0;
      c.u.rect.value.set(sx * W - 12 * s, sy * Hh - 6 * s, sx * W + 12 * s, sy * Hh + 5 * s); c.u.view.value.set(W, Hh);
    });
    const at2 = (o, sx, sy, d) => o.copy(F).addScaledVector(right, (sx - cx) * W / k).addScaledVector(upv, (cy - sy) * Hh / k).addScaledVector(back, d);
    const S = Math.max(tallView ? 11 : 17, W / 72);
    banks.forEach(b => {
      /* on phones the words sit in front of the banks, so they are lower and mistier */
      b.u.haze.value = b.haze + (tallView ? .22 : 0);
      const y = (b.y + (tallView ? .02 : 0)) * Hh, x = b.off + ((still ? 0 : t * .5) + u * b.slide * (tallView ? .35 : 1)) / (S * SPAN);
      b.u.rect.value.set(0, y - 6 * S, W, y + 6 * S); b.u.uvr.value.set(x, 0, x + W / (S * SPAN), 1); b.u.view.value.set(W, Hh);
    });

    /* birds cross the open sky together, a few seconds apart */
    const fly = n('birds') * (still ? 0 : 1), way = (t * .035) % 1.5;
    flock.visible = fly > .02;
    if (flock.visible) {
      const fp = flockGeo.attributes.position; flockU.size.value = (tallView ? 14 : clamp(W / 62, 18, 30)) * ratio; flockU.much.value = fly * .95;
      for (let b = 0; b < 9; b++) { const row = Math.ceil(b / 2), s2 = b % 2 ? 1 : -1; fp.setXYZ(b, lerp(lo - .1, hi + .1, way) - row * .021, lerp(top, low, .14) + s2 * row * .021 + Math.sin(t * .8 + b) * .005 + lift, b); }
      fp.needsUpdate = true;
    }
    const from = A.ball || [B.ball ? B.ball[0] : 0, -.3], to = B.ball || [from[0], -.3];
    air.visible = !tallView && (!!A.ball || !!B.ball) && !(from[1] < 0 && to[1] < 0);
    if (air.visible) { at2(air.position, lerp(from[0], to[0], f) + Math.sin(t * .13) * .006 * (still ? 0 : 1), lerp(from[1], to[1], f) + Math.sin(t * .4) * .008 * (still ? 0 : 1) + .05, -60); air.scale.setScalar(Math.max(5.5, W / 190) * lerp(from[2] || 1, to[2] || 1, f) / k); }

    const lampN = n('lamps'); lanterns.visible = lampGlow.visible = lampN > .02;
    if (lanterns.visible) {
      const gp = lampGlow.geometry.attributes, sizeL = (tallView ? 12 : 19) / k;
      lampSeed.forEach(([sx, sy, sc], q) => {
        const y = ((sy - (still ? 0 : t * .009 * sc)) % 1 + 1) % 1, on = clamp(lampN * 1.6 - (q % 2) * .6) * clamp(Math.min(y, 1 - y) * 9);
        at2(V2, lerp(lo + .01, hi - .07, sx) + Math.sin(t * .22 + q) * .008, lerp(top - .08, low, y) + lift, q % 3 ? -55 : 70);
        const w = Math.max(.001, sizeL * sc * on); tmpM.makeScale(w, w * 1.25, w).setPosition(V2); lanterns.setMatrixAt(q, tmpM); gp.position.setXYZ(q, V2.x, V2.y, V2.z); gp.aHalo.setX(q, w * 7.5);
      });
      lanterns.instanceMatrix.needsUpdate = gp.position.needsUpdate = gp.aHalo.needsUpdate = true;
    }

    dustU.off.value.x += lerp(A.dust[1], B.dust[1], f) * dt - (u - cur) * .12; dustU.off.value.y += lerp(A.dust[2], B.dust[2], f) * dt;
    const dc = hue('dust'); dustU.col.value.set(dc[0] / 255, dc[1] / 255, dc[2] / 255); dustU.much.value = lerp(A.dust[4], B.dust[4], f); dustU.spark.value = lerp(A.dust[3], B.dust[3], f) * (1 - jam); dustU.gala.value = jam; dustU.much.value = lerp(dustU.much.value, 1, jam); dustU.dpr.value = ratio; dustU.text.value.set(...text); dust.visible = !still;

    ticks.forEach(fn => fn(still ? 0 : t, dt));
    plane.visible = rope.visible = !cine; banner.forEach(m => { m.visible = !cine; });
    if (!cine) flyPlane(u, i, j, f, az, still ? 1 : t, dt);
    spot.visible = !!cine && cine.spot < .999; hero.visible = !!cine && cine.hero > .01;
    if (cine) {
      spotSet.burst.value = cine.spot; spot.position.copy(SPOT).setY(Math.sin(t * .8) * .12); const wet = cine.spot > .035;
      if (wet !== spot.userData.wet) { spot.userData.wet = wet; spot.traverse(m => { if (m.material && !spotSet.mats.includes(m.material) && !stack.includes(m) && !stack.includes(m.parent)) m.layers.set(wet ? 1 : 0); }); }
      const ride = cine.dragon && cine.dragon.ride; hero.matrixAutoUpdate = !ride;
      if (!ride) { const s = 1.2 * cine.hero; hero.position.set(.1, cine.hop, 1.5).add(spot.position); hero.scale.set(s * (1 + cine.squash), s * (1 - cine.squash), s * (1 + cine.squash)); hero.rotation.set(0, cine.turn, 0); }
      arms.forEach((g, q) => { g.rotation.x = -cine.arms * 2.9 + (ride ? Math.sin(t * 9 + q * 3) * .3 : 0); g.rotation.z = (q ? 1 : -1) * (.12 + cine.arms * .15); });
      /* falling: 0 is high up, 1 is landed. After that it settles */
      stack.forEach((m, q) => { const v = cine.stack[q] ?? -1, d = m.userData, sq = v > 1 ? Math.sin(Math.min(1, (v - 1) * 2.2) * Math.PI) * .16 : -.08 * clamp(v); m.visible = v >= 0; m.scale.set(1 + sq, 1 - sq, 1 + sq); m.position.set(d.x, d.y + (1 - sq) / 2 + (1 - Math.min(1, v) ** 2) * 13, d.z); });
      if (cine.lift !== undefined) { stack[0].position.set(lerp(1.5, .1, cine.lift), .5 + cine.lift * 3.1 + Math.sin(t * 3) * .08, lerp(0, 1.5, cine.lift)); }
      cine.bangs.forEach(([x, y, wait]) => launch(x * W, y * Hh, wait));
    }
    const since = party(cine ? 0 : u, t, jam > .5 ? frames[Math.round(u)] : frames[SCENES.length - 1], jam > .5 && Math.round(u) === 0 ? 0 : lift, jam);
    flyDragon(u, k, t, dt, lo, hi, top, low, lift, jam, cine && cine.dragon, !!cine);
    tnt.visible = e < 0;
    if (tnt.visible) { const q = 1 + e / FUSE, down = Math.min(1, q / .72), s = clamp(Math.min(W, Hh) * .034, 12, 32) / k * (1 + (q > .72 ? Math.sin((q - .72) * 60) * .07 + (q - .72) * .5 : 0)); at2(tnt.position, cx, lerp(-.25, cy + .02, down * down), 50); tnt.scale.setScalar(s); shook = true; }
    if (shook && e >= 0) { shook = false; if (e < 1) for (let q = 0; q < 5; q++) launch((cx + (q - 2) * (tallView ? .17 : .1)) * W, (cy - .04 - (q % 2) * .12) * Hh, -.55 + q * .06); }
    globe.visible = beams.visible = jam > .01;
    if (jam > .01) { const gx = lerp(lo, hi, .5), gy = lerp(-.3, Math.round(u) ? tallView ? .15 : .22 : tallView ? .47 : .36, glide(jam)) + hop * .008, s = clamp(Math.min(W, Hh) * .017, 7, 16) / k; at2(globe.position, gx, gy, Math.round(u) ? -58 : 60); globe.scale.setScalar(s); globe.rotation.set(0, t * 1.1, 0); beamU.at2.value.set(gx * W, gy * Hh); beamU.view.value.set(W, Hh); beamU.much.value = jam * (.72 + .28 * (1 - hop)); beamU.turn.value = t * .35; }
    const pl = PLANET[i].map((v, q) => lerp(v, PLANET[j][q], glide(f)));
    planet.visible = pl[3] > .01; planetU.view.value.set(W, Hh);
    if (planet.visible) { const r = tallView ? pl[2] * W * .62 : Math.min(pl[2] * Hh, W * .16); planetU.box.value.set((tallView ? .5 + (pl[0] - .5) * .7 : pl[0]) * W, (tallView ? pl[1] * .52 : pl[1]) * Hh + lift * Hh, r); planetU.much.value = pl[3] * (1 - jam * .7); planetU.spin.value = still ? 0 : t * .12; const ox = lerp((tallView && A.tall || A.orb)[0], (tallView && B.tall || B.orb)[0], f) - pl[0]; planetU.sunAt.value.set(ox > 0 ? .7 : -.7, .62); }
    const cp = t % 3.1 / .75, cn = Math.floor(t / 3.1); comet.visible = !still && cp < 1 && n('stars') > .5;
    if (comet.visible) { const hx = (cn * .618) % 1, x = lerp(lo + .1, hi, hx) * W, y = (lerp(top - .08, .3, (cn * .37) % 1) + lift) * Hh, l = Math.min(W, 1400) * .30, q = 1 - (1 - cp) ** 2; cometU.b.value.set(x - l * q, y + l * q * .42); cometU.a.value.set(x - l * Math.max(0, q - .5), y + l * Math.max(0, q - .5) * .42); cometU.much.value = Math.sin(cp * Math.PI) * n('stars'); }
    if (marker.parent) { marker.position.y = marker.userData.y + Math.sin(t * 5) * .14; }
    laid.forEach(m => { const g = clamp((t - m.userData.born) / .28); m.visible = !isles[m.userData.i].soft; m.scale.setScalar(g >= 1 ? 1 : Math.max(.01, g * (1.5 - .5 * g) * (1 + .25 * Math.sin(g * Math.PI)))); });

    /* shadows are redrawn every frame in flight. At rest every other frame will do, or every eighth when all islands are in view and small */
    tick++;
    if (u !== cur || cine && tick % 2 || tick % (a.spread || b.spread ? 2 : 8) === 0) sun.shadow.needsUpdate = true;
    /* the sun moves with the day. Between the last sunset and the night it goes down behind the clouds, and the moon comes up on the other side */
    const oa = tallView && A.tall || A.orb, ob = tallView && B.tall || B.orb, big = s => tallView ? s.rt * W : s.r * Math.min(Hh, W * .6), ra = big(A), rb = big(B), swap = A.isle === 'everdusk' && j !== i, late = swap && f > .5;
    const orb = swap ? [(late ? ob : oa)[0] * W, late ? lerp(ob[1] + 1.1, ob[1], glide((f - .5) * 2)) * Hh : lerp(oa[1], oa[1] + .75, (f * 2) ** 2) * Hh, late ? rb : ra] : [lerp(oa[0], ob[0], f) * W, lerp(oa[1], ob[1], f) * Hh, lerp(ra, rb, f)];
    orb[1] += lift * Hh;
    const dcol = swap ? (late ? Q : P).d : hue('d'), fcol = swap ? (late ? Q : P).e : hue('e'); U.at.value.set(orb[0] * ratio, (Hh - orb[1]) * ratio); U.amt.value = n('glow') * (1 - jam); U.rad.value = orb[2] / Hh;
    discU.box.value.set(...orb); discU.view.value.set(W, Hh); discU.col.value.set(dcol[0] / 255, dcol[1] / 255, dcol[2] / 255); discU.foot.value.set(fcol[0] / 255, fcol[1] / 255, fcol[2] / 255); discU.moon.value = swap ? +late : u > 5.5 ? 1 : 0; discU.cell.value = tallView ? 5 : clamp(W / 190, 6, 10); discU.much.value = 1 - jam; disc.visible = jam < .99; screenU.dpr.value = ratio;
    screenU.much.value = Math.max(n('stars'), jam); screenU.lift.value = lift; screenU.text.value.set(...text); stars.visible = screenU.much.value > .02;
    
    gl.render(scene, cam);
    bloom.draw(Math.max(lerp(.20, .85, night), jam), lerp(.88, .60, night));
    view = { ...sky3, u, tick, since, stage, jam, fresh: !still && age < 2.4, bow: lerp(RAINBOW[i], RAINBOW[j], f) * (1 - jam), text, night, orb, clock: Math.round(n('clock')), ms: U.ms.value, glow: n('glow'), rays: n('rays'), cloud: n('cloud'), aur: lerp(n('aur'), .8, jam), stars: Math.max(n('stars'), jam) };
    cur = u;
    return view;
  }

  /* get every effect ready now, so nothing stutters the first time it is used */
  gl.compile(scene, cam);

  /* ---------- Pointing ---------- */
  const ray = new T.Raycaster(), at = new T.Vector2();
  const aim = (x, y) => { at.set(x / W * 2 - 1, 1 - y / Hh * 2); ray.setFromCamera(at, cam); };
  function hit(x, y) {
    const s = SCENES[Math.round(cur)], near = Math.abs(cur - Math.round(cur)) < .3;
    if (!near) return null;
    aim(x, y);
    const first = Math.round(cur) === 0, list = pickers.filter(m => first || m.userData.isle === s.isle);
    const h = ray.intersectObjects(list, false)[0];
    if (!h) return null;
    const d = h.object.userData;
    if (first) return { go: d.go || (d.isle === 'street' ? '#websites' : '#servers') };
    return 'shop' in d || 'net' in d ? { ...d, object: h.object } : null;
  }
  function mark(h) {
    marker.removeFromParent();
    if (!h || !h.object) return (marker.visible = false);
    const o = h.object; marker.position.set(o.position.x, 0, o.position.z); marker.userData.y = o.position.y + o.scale.y / 2 + .9;
    marker.visible = true; isles[h.isle].g.add(marker);
  }
  function build(x, y) {
    aim(x, y);
    let best = null;
    for (const name in isles) {
      const o = isles[name].g; if (!o.visible) continue;
      const h = ray.intersectObjects([o.userData.solid, ...laid.filter(m => m.userData.i === name)], false)[0];
      if (h && (!best || h.distance < best.h.distance)) best = { h, name };
    }
    if (!best) return null;
    const p = isles[best.name].g.worldToLocal(best.h.point.clone()), nrm = best.h.face.normal;
    const b = { i: best.name, x: Math.round(p.x + nrm.x * .5), z: Math.round(p.z + nrm.z * .5), y: nrm.y > .5 ? p.y : Math.floor(p.y + .01), c: laid.length };
    lay(b, true);
    return b;
  }

  return {
    launch(x, y) { if (still) return; mouse.x = x; mouse.y = y; mouse.t = now; if (view.night < .6) { breath = now + .15; nextBreath = now + 6; } else launch(x, y); },
    poke(x, y) { mouse.x = x; mouse.y = y; mouse.t = now; },
    /* the movie clears the stage first */
    calm() { blast = null; mouse.t = -99; awake = false; breath = -9; },
    /* the red button: light the fuse, or end the party early */
    press() { if (still) return; if (view.stage === 'party') blast = Math.min(blast, now - FUSE - OVER_AT + 1.4); else if (!view.stage) blast = now; }, FUSE, BEAT, HANG, OVER_AT, relabel: () => letter(says),
    draw, size, project, hit, mark, build, lay, isles,
    clear() { laid.splice(0).forEach(m => m.removeFromParent()); },
    laid: () => laid.map(({ userData: { i, x, y, z, c } }) => ({ i, x, y, z, c })),
    lean(v) { px = v; },
    tall: () => tallView,
    /* one step towards a cheaper picture; false when there is nothing left to give up */
    lighter() { if (bloom.on && phone) { bloom.on = false; return true; } const least = devicePixelRatio > 1.2 ? 1 : .8; if (ratio <= least) { if (!bloom.on) return false; bloom.on = false; return true; } ratio = Math.max(least, ratio * .87); if (sun.shadow.mapSize.x > 1024) { sun.shadow.mapSize.setScalar(1024); sun.shadow.map?.dispose(); sun.shadow.map = null; } size(); return true; }
  };
}
