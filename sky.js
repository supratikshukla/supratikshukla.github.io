/* The sky: sunrise to northern lights, painted by one small shader on the canvas behind the name.
   Everything in it is soft, so it is painted at under half size and stretched. The stars, sun and moon are in world.js.
   Exposes makeSky(canvas), which returns null when WebGL is missing.
   Its colours come from SCENES in world.js. */
function makeSky(canvas) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false });
  if (!gl) return null;

  const FS = `
  precision highp float;
  uniform vec2 R, sun; uniform vec3 z, m, l, g; uniform vec4 text;
  uniform float t, ms, night, glow, rays, cloud, aur, slide, bow, rad;
  float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
  float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * n(p); p = p * 2.03 + 17.; a *= .5; } return s; }
  vec3 screen(vec3 a, vec3 b) { return 1. - (1. - a) * (1. - clamp(b, 0., 1.)); }

  void main() {
    vec2 q = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y), p = q / R; float asp = R.x / R.y;
    vec3 c = p.y < ms ? mix(z, m, smoothstep(0., ms, p.y)) : mix(m, l, smoothstep(ms, 1., p.y));
    vec2 v = (q - sun) / min(R.y, R.x * 1.3); float ds = max(0., length(v) - rad * .82);
    /* where the words are: keep small bright things out of the way */
    float words = smoothstep(text.x - .06, text.x + .03, p.x) * (1. - smoothstep(text.y - .03, text.y + .06, p.x)) * smoothstep(text.z - .05, text.z + .03, p.y) * (1. - smoothstep(text.w - .03, text.w + .05, p.y));

    if (night > .01) {
      float milky = exp(-pow((p.y - .92 + p.x * .62) * 3.4, 2.)) * (.35 + fbm(p * vec2(asp, 1.) * 5. + 3.));
      c += vec3(.20, .22, .52) * milky * milky * .75 * night * (1. - words * .5);
    }
    if (aur > .01) {
      float sum = 0., top = 0.;
      for (int i = 0; i < 3; i++) {
        float k = float(i), x = p.x * asp + k * .37;
        float y = .36 + k * .06 + .085 * sin(x * 1.7 + t * .10 + k * 2.1) + .05 * sin(x * 4.3 - t * .13 + k) + .03 * n(vec2(x * 7., t * .2));
        float up = y - p.y, ray = .45 + .55 * n(vec2(x * 26. + sin(t * .11 + k) * 3., t * .24 + k * 5.));
        float b = smoothstep(-.012, .035, up) * exp(-max(up, 0.) * (5.5 + k * 1.5)) * ray * (.55 + .45 * sin(x * 1.1 + t * .07 + k * 1.9));
        sum += b; top += b * smoothstep(.02, .3, up);
      }
      vec3 a = mix(vec3(.12, .95, .62), vec3(.52, .30, 1.), clamp(top / max(sum, .001) * 1.5, 0., 1.));
      c = screen(c, a * sum * .62 * aur * (1. - words * .55));
    }
    if (cloud > .01) {
      vec2 s = vec2(p.x * asp + slide, p.y * 3.1 - .2); float k = fbm(s * 1.15 + vec2(t * .008, 0.) + fbm(s * 1.9 - t * .006) * .9);
      float a = smoothstep(.50, .86, k) * cloud * smoothstep(.0, .2, p.y) * (1. - smoothstep(.62, .98, p.y));
      c = mix(c, mix(mix(m, l, .75), g, clamp(.25 + exp(-ds * 2.) * .9, 0., 1.)), a * (1. - words * .4));
    }
    if (bow > .01) {
      float r = length((p - vec2(mix(.5, (text.x > .3 ? .28 : text.w < 1.5 && text.z > .5 ? .5 : .70), step(1., asp)), 1.02)) * vec2(asp, 1.)), b = (r - .70) / .115;
      vec3 k = clamp(abs(fract(vec3(.80 - b * .80) + vec3(0., .6667, .3333)) * 6. - 3.) - 1., 0., 1.);
      c = mix(c, screen(c, mix(k, vec3(1.), .12) * .62), smoothstep(0., .16, b) * smoothstep(1., .84, b) * bow * (1. - smoothstep(.55, .95, p.y)) * (1. - words * .8));
      c = screen(c, vec3(1., .97, .85) * .10 * bow * smoothstep(.02, -.25, b) * (1. - words));
    }
    c = screen(c, g * (exp(-ds * 6.) * .62 + exp(-ds * 2.1) * .30) * glow * (1. - .38 * smoothstep(.12, .32, rad)));
    if (rays > .01) {
      float a = atan(v.y, v.x), r = n(vec2(a * 5.5 + 9., t * .06)) * .6 + n(vec2(a * 13. + 40., t * -.05)) * .4;
      c = screen(c, g * smoothstep(.42, .9, r) * exp(-ds * 1.5) * smoothstep(.06, .3, ds) * rays * (1. - words * .5));
    }
    c += (h(q + fract(t)) - .5) / 170.;
    gl_FragColor = vec4(c, 1.);
  }`;
  let at = {};
  function setup() {
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    at = {}; ['R', 'sun', 'text', 'z', 'm', 'l', 'g', 't', 'ms', 'night', 'glow', 'rays', 'cloud', 'aur', 'slide', 'bow', 'rad'].forEach(n => { at[n] = gl.getUniformLocation(pr, n); });
    return true;
  }
  if (!setup()) return null;
  /* a graphics reset wipes the canvas, so start over when the card is back */
  let lost = false;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { lost = !setup(); });
  const S = .38;
  return {
    size() { canvas.width = Math.round(canvas.clientWidth * S); canvas.height = Math.round(canvas.clientHeight * S); gl.viewport(0, 0, canvas.width, canvas.height); },
    /* v is what world.draw() returned */
    draw(v, t) {
      if (lost) return;
      const rgb = (n, c) => gl.uniform3f(at[n], c[0] / 255, c[1] / 255, c[2] / 255), f = (n, x) => gl.uniform1f(at[n], x);
      gl.uniform2f(at['R'], canvas.width, canvas.height); gl.uniform2f(at['sun'], v.orb[0] * S, v.orb[1] * S); gl.uniform4f(at['text'], ...v.text);
      rgb('z', v.z); rgb('m', v.m); rgb('l', v.l); rgb('g', v.g);
      f('t', t % 3600); f('ms', v.ms); f('night', v.stars); f('glow', v.glow); f('rays', v.rays); f('cloud', v.cloud); f('aur', v.aur); f('slide', v.u * .22); f('bow', v.bow); f('rad', v.orb[2] * S / Math.min(canvas.height, canvas.width * 1.3));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}
