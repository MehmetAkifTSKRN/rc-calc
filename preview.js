/* Drawings: WebGL 3D model, dimensioned plan views, wiki figures. Needs engine.js */

/* z height of the wing at span station y */
function wingZ(d, y) {
  const z0 = tailless(d) || d.layout === 'canard' ? 0 : { high: .42, mid: 0, low: -.42 }[d.wpos] * d.fh;
  const k = d.kink ? d.span / 2 * d.kpos / 100 : 1e9;
  return z0 + Math.min(y, k) * Math.tan(d.dihedral * RAD) + Math.max(0, y - k) * Math.tan(d.dih2 * RAD);
}
/* fuselage stations: [x, width, height, z centre] */
function bodyShape(d) {
  const e = podEnd(d), n = -d.nose, w = d.fw, h = d.fh, at = t => lerp(n, e, t);
  if (d.layout !== 'conv') {
    return [[n, w * .3, h * .3, 0], [at(.05), w * .62, h * .6, 0], [at(.2), w * .95, h * .92, 0], [at(.45), w, h, 0], [at(.75), w * .85, h * .8, 0], [e, w * .5, h * .5, 0]];
  }
  if (d.body === 'std') {
    const we = Math.max(12, w * .22), he = Math.max(18, h * .32), b = Math.min(d.root * 1.05, e * .7);
    return [[n, w * .5, h * .5, -h * .04], [n * .88, w * .74, h * .74, -h * .02], [n * .45, w * .98, h * .96, 0], [d.root * .3, w, h, 0], [b, w * .88, h * .88, 0], [lerp(b, e, .5), lerp(w * .88, we, .55), lerp(h * .88, he, .55), h * .05], [e, we, he, h * .08]];
  }
  const p = e;
  return [[n, w * .3, h * .3, 0], [n * .85, w * .7, h * .7, 0], [n * .4, w, h, 0], [Math.min(d.root * .5, p * .6), w, h, 0], [p * .85, w * .7, h * .7, 0], [p, w * (d.body === 'twin' ? .55 : .3), h * (d.body === 'twin' ? .55 : .3), 0]];
}
/* every propeller: x, y, z */
function propSpots(d) {
  if (d.pmode === 'none') return [];
  const rear = d.mount === 'rear', s = bodyShape(d), end = d.layout === 'conv' && d.body !== 'twin';
  if (+d.motors === 2) return [1, -1].map(q => { const y = d.span * .2; return [rear ? chordAt(d, y) + plan(wingSegs(d)).xle * .4 + 20 : -30, q * y, wingZ(d, y)]; });
  if (rear) return [end ? [d.root + 25, 0, d.fh * .5 + d.pdia * 13] : [s[s.length - 1][0] + 10, 0, 0]];
  return [[-d.nose - 10, 0, s[0][3]]];
}
/* tail panels as [root point, tip point, root chord, tip chord, hinge share, mirrored] */
function tailPanels(d) {
  const o = [], f = finGeo(d), up = d.layout === 'conv' && d.body === 'std' ? d.fh * .12 : 0;
  const by = boomY(d), top = d.layout === 'conv' && d.body === 'std' ? d.fh * .2 : 0;
  if (isVee(d)) {
    const c = d.vlen * Math.cos(d.vang * RAD), z = d.vlen * Math.sin(d.vang * RAD), x = d.tailx, e = x + d.vsweep;
    o.push([...(d.tail === 'v' ? [[x, 0, up], [e, c, up + z]] : by ? [[x, by, 0], [e, 0, z]] : [[x, 0, 0], [e, c, -z]]), d.vroot, d.vtip, d.elC, true]);
  } else if (!tailless(d)) {
    const x = d.layout === 'canard' ? -d.canx : d.tailx, z = d.tail === 't' && d.layout === 'conv' ? up + d.fheight : d.tail === 'cross' && d.layout === 'conv' ? up + d.fheight * .45 : up;
    o.push([[x, 0, z], [x + d.hsweep, d.hspan / 2, z], d.hroot, d.htip, d.elC, true]);
  }
  if (f && f.n) {
    const z = d.layout === 'conv' ? (d.tail === 'h' ? up - d.fheight * .15 : top) : f.y ? wingZ(d, f.y) : d.fh * .2, y = f.y;
    o.push([[f.x, y, z], [f.x + d.fsweep, y, z + d.fheight], d.froot, d.ftip, d.layout === 'conv' ? d.rudC : 0, f.n === 2]);
  }
  return o;
}

/* ---------- 3D ---------- */
function mesh(d) {
  const P = [], N = [], C = [];
  const RED = [.88, .24, .12], WHITE = [.97, .96, .93], YEL = [1, .77, .16], DARK = [.13, .17, .21], GLASS = [.16, .32, .46];
  const tri = (a, b, c, col, na, nb, nc) => {
    if (!na) { const u = b.map((v, i) => v - a[i]), v = c.map((q, i) => q - a[i]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; na = nb = nc = n.map(q => q / l); }
    P.push(...a, ...b, ...c); N.push(...na, ...nb, ...nc); C.push(...col, ...col, ...col);
  };
  const quad = (a, b, c, e, col) => { tri(a, b, c, col); tri(a, c, e, col); };
  /* lofted lifting surface; s = {p, c, tw}; n = thickness direction */
  const loft = (secs, af, n, hinge, isCtl, base, alt) => {
    const us = [0, .015, .06, .16, .32, .52, .75, 1], hu = 1 - hinge;
    if (hinge > 0) { us.push(hu); us.sort((a, b) => a - b); }
    const pt = (s, u, k) => { const y = camber(af, u) + k * thick(af, u), t = s.tw * RAD, o = (y + (u - .25) * Math.sin(t)) * s.c; return [s.p[0] + u * s.c, s.p[1] + n[1] * o, s.p[2] + n[2] * o]; };
    for (let i = 0; i < secs.length - 1; i++) for (let j = 0; j < us.length - 1; j++) for (const k of [1, -1]) {
      const a = secs[i], b = secs[i + 1], ctl = hinge > 0 && us[j] >= hu - 1e-6 && isCtl(i);
      quad(pt(a, us[j], k), pt(a, us[j + 1], k), pt(b, us[j + 1], k), pt(b, us[j], k), ctl ? alt : base);
    }
    for (const s of [secs[0], secs[secs.length - 1]]) for (let j = 0; j < us.length - 1; j++) quad(pt(s, us[j], 1), pt(s, us[j + 1], 1), pt(s, us[j + 1], -1), pt(s, us[j], -1), base);
  };
  const flip = s => s.map(q => ({ ...q, p: [q.p[0], -q.p[1], q.p[2]] }));
  /* wing */
  const h = d.span / 2, ai = d.ailS > 0 ? [h * (.97 - d.ailS / 100), h * .97] : [];
  const ys = [...new Set([0, ...(d.kink ? [h * d.kpos / 100] : []), ...ai.map(v => Math.max(0, v)), h * .5, h])].sort((a, b) => a - b);
  const segs = wingSegs(d), secs = ys.map(y => { const s = segs.find(q => y <= q.y1 + 1e-6), t = (y - s.y0) / (s.y1 - s.y0); return { p: [lerp(s.x0, s.x1, t), y, wingZ(d, y)], c: lerp(s.c0, s.c1, t), tw: d.washout * y / h, y }; });
  const ctl = i => ai.length && secs[i].y >= ai[0] - 1e-6 && secs[i + 1].y <= ai[1] + 1e-6, wa = AIRFOILS[d.airfoil];
  for (const s of [secs, flip(secs)]) loft(s, wa, [0, 0, 1], ai.length ? d.ailC / 100 : 0, ctl, RED, WHITE);
  /* tail, canard, fins */
  for (const [a, b, c0, c1, hg, mir] of tailPanels(d)) {
    const dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dy, dz) || 1, n = [0, -dz / l, dy / l];
    const mk = q => [{ p: [a[0], q * a[1], a[2]], c: c0, tw: 0 }, { p: [b[0], q * b[1], b[2]], c: c1, tw: 0 }];
    const go = (s, nn) => loft(s, { t: .05, m: 0 }, nn, hg / 100, () => true, RED, WHITE);
    go(mk(1), n); if (mir) go(mk(-1), [0, -n[1], n[2]]);
  }
  /* fuselage and canopy */
  const tube = (st, col, e = 2.5, y0 = 0) => {
    const K = 18, ring = s => Array.from({ length: K + 1 }, (_, i) => { const t = i / K * 2 * Math.PI, c = Math.cos(t), q = Math.sin(t), f = v => Math.sign(v) * Math.abs(v) ** (2 / e); return { p: [s[0], y0 + f(c) * s[1] / 2, s[3] + f(q) * s[2] / 2], n: [0, c, q] }; });
    const R = st.map(ring);
    for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < K; j++) { const a = R[i][j], b = R[i][j + 1], c = R[i + 1][j + 1], f = R[i + 1][j]; tri(a.p, b.p, c.p, col, a.n, b.n, c.n); tri(a.p, c.p, f.p, col, a.n, c.n, f.n); }
    for (const [r, s, sg] of [[R[0], st[0], -1], [R[R.length - 1], st[st.length - 1], 1]]) for (let j = 0; j < K; j++) tri([s[0], y0, s[3]], r[j].p, r[j + 1].p, col, [sg, 0, 0], [sg, 0, 0], [sg, 0, 0]);
  };
  const B = bodyShape(d); tube(B, WHITE);
  const cz = d.fh * .4, c0 = d.layout === 'conv' ? -d.nose * .4 : -d.nose * .55, c1 = d.layout === 'conv' ? (d.wpos === 'high' ? 0 : d.root * .45) : d.root * .3, cw = d.fw * .7;
  tube([0, .12, .35, .65, .88, 1].map((t, i) => { const q = [.05, .55, 1, .95, .55, .05][i]; return [lerp(c0, c1, t), cw * q, d.fh * .5 * q, cz]; }), GLASS, 2);
  if (d.layout === 'conv' && d.body === 'pod') tube([[podEnd(d) * .75, d.boomd, d.boomd, 0], [tailEnd(d), d.boomd * .8, d.boomd * .8, 0]], DARK, 2);
  const by = boomY(d); if (by) for (const q of [1, -1]) tube([[chordAt(d, Math.min(by, d.span / 2)) * .1, d.boomd, d.boomd, wingZ(d, by)], [d.tailx * .8, d.boomd * .9, d.boomd * .9, 0], [tailEnd(d), d.boomd * .8, d.boomd * .8, 0]], DARK, 2, q * by);
  /* wheels */
  if (+d.gear && d.layout === 'conv') {
    const wr = d.span * .028, y = d.span * .09, z = -d.fh / 2 - d.span * .06, x = d.wpos ? d.root * .1 : 0;
    for (const q of [1, -1]) {
      quad([x - 6, q * d.fw * .3, -d.fh * .4], [x + 10, q * d.fw * .3, -d.fh * .4], [x + 6, q * y, z], [x - 4, q * y, z], DARK);
      const K = 16; for (let i = 0; i < K; i++) { const a = i / K * 2 * Math.PI, b = (i + 1) / K * 2 * Math.PI, m = (t, o) => [x + Math.cos(t) * wr, q * y + o, z + Math.sin(t) * wr]; quad(m(a, -6), m(b, -6), m(b, 6), m(a, 6), DARK); for (const o of [-6, 6]) tri([x, q * y + o, z], m(a, o), m(b, o), DARK); }
    }
  }
  /* propellers: hub, blades; discs are returned separately because they are see-through */
  const discs = [], n0 = P.length / 3, r = d.pmode === 'manual' ? d.span * .06 : d.pdia * 12.7;
  for (const [x, y, z] of propSpots(d)) {
    const sg = d.mount === 'rear' ? 1 : -1, hb = Math.max(9, r * .13);
    tube([[x - sg * hb, hb * 1.6, hb * 1.6, z], [x, hb * 1.5, hb * 1.5, z], [x + sg * hb * 1.4, 2, 2, z]], DARK, 2, y);
    if (d.layout === 'conv' && d.mount === 'rear' && d.body !== 'twin' && +d.motors === 1) quad([x - 50, 0, 0], [x, 0, 0], [x, 0, z], [x - 30, 0, z], WHITE);
    for (const q of [1, -1]) quad([x, y - 2 * q, z], [x + 4, y + r * .1 * q, z + q * r * .5], [x + 2, y + r * .03 * q, z + q * r], [x - 4, y - r * .07 * q, z + q * r * .5], DARK);
    discs.push([x, y, z, r]);
  }
  const n1 = P.length / 3;
  for (const [x, y, z] of discs) { const K = 40; for (let i = 0; i < K; i++) { const a = i / K * 2 * Math.PI, b = (i + 1) / K * 2 * Math.PI; tri([x, y, z], [x, y + Math.cos(a) * r, z + Math.sin(a) * r], [x, y + Math.cos(b) * r, z + Math.sin(b) * r], [1, 1, 1]); } }
  return { P: new Float32Array(P), N: new Float32Array(N), C: new Float32Array(C), solid: n1, total: P.length / 3 };
}

class View3D {
  constructor(cv, labels) {
    this.cv = cv; this.labels = labels; this.yaw = -.72; this.pitch = .42; this.zoom = 1;
    const gl = this.gl = cv.getContext('webgl', { antialias: true, alpha: true });
    if (!gl) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const p = this.prog = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec3 p,n,c;uniform vec3 o;uniform vec4 r;uniform vec4 f;varying vec3 vn,vc;void main(){vec3 q=p-o;float sx=r.x*q.x+r.y*q.y,dp=-r.y*q.x+r.x*q.y;float sy=q.z*r.z+dp*r.w,de=dp*r.z-q.z*r.w;float w=de+f.z;gl_Position=vec4(f.x*sx,f.y*sy,1.2222*w-.4444*f.z,w);vn=n;vc=c;}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec3 vn,vc;uniform vec3 e;uniform float al;void main(){vec3 n=normalize(vn);if(dot(n,e)<0.)n=-n;float d=max(dot(n,normalize(vec3(-.45,-.35,.85))),0.);float s=.5+.12*n.z+.46*d;gl_FragColor=vec4(vc*s*al,al);}'));
    gl.linkProgram(p); gl.useProgram(p); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.buf = ['p', 'n', 'c'].map(k => { const b = gl.createBuffer(), l = gl.getAttribLocation(p, k); gl.enableVertexAttribArray(l); return [b, l]; });
    this.u = Object.fromEntries(['o', 'r', 'f', 'e', 'al'].map(k => [k, gl.getUniformLocation(p, k)]));
    const pts = new Map(); let pin = 0;
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); });
    cv.addEventListener('pointermove', e => {
      const a = pts.get(e.pointerId); if (!a) return;
      if (pts.size === 1) { this.yaw -= (e.clientX - a[0]) * .009; this.pitch = clamp(this.pitch + (e.clientY - a[1]) * .009, -1.5, 1.55); }
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) { const [q, w] = [...pts.values()], l = Math.hypot(q[0] - w[0], q[1] - w[1]); if (pin) this.zoom = clamp(this.zoom * l / pin, .5, 4); pin = l; }
      this.draw();
    });
    const up = e => { pts.delete(e.pointerId); pin = 0; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', e => { e.preventDefault(); this.zoom = clamp(this.zoom * Math.exp(-e.deltaY * .001), .5, 4); this.draw(); }, { passive: false });
    cv.addEventListener('keydown', e => { const k = { ArrowLeft: [.12, 0], ArrowRight: [-.12, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (k) { this.yaw += k[0]; this.pitch = clamp(this.pitch + k[1], -1.5, 1.55); } else if (e.key === '+') this.zoom *= 1.1; else if (e.key === '-') this.zoom /= 1.1; else return; e.preventDefault(); this.draw(); });
  }
  set(d, r) {
    this.d = d; this.r = r; const gl = this.gl; if (!gl) return;
    const m = this.m = mesh(d); [m.P, m.N, m.C].forEach((a, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, this.buf[i][0]); gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(this.buf[i][1], 3, gl.FLOAT, false, 0, 0); });
    let lo = [1e9, 1e9, 1e9], hi = lo.map(v => -v); for (let i = 0; i < m.solid * 3; i++) { const k = i % 3; lo[k] = Math.min(lo[k], m.P[i]); hi[k] = Math.max(hi[k], m.P[i]); }
    this.o = lo.map((v, i) => (v + hi[i]) / 2); this.R = Math.hypot(...lo.map((v, i) => hi[i] - v)) / 2; this.draw();
  }
  draw() {
    const { gl, cv, m } = this; if (!gl || !m || !cv.clientWidth) return;
    const q = Math.min(devicePixelRatio || 1, 2), W = Math.round(cv.clientWidth * q), H = Math.round(cv.clientHeight * q);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const as = W / H, D = this.R * 4, F = 4.2 * this.zoom * Math.min(1.35, Math.max(1, as * .8)) * Math.min(1, as * .95), fx = F / as, c = Math.cos, s = Math.sin, a = this.yaw, e = this.pitch;
    const rr = [c(a), s(a), c(e), s(e)];
    gl.uniform3f(this.u.o, ...this.o); gl.uniform4f(this.u.r, ...rr); gl.uniform4f(this.u.f, fx, F, D, 0);
    gl.uniform3f(this.u.e, s(a) * c(e), -c(a) * c(e), s(e)); gl.uniform1f(this.u.al, 1); gl.depthMask(true); gl.drawArrays(gl.TRIANGLES, 0, m.solid);
    gl.uniform1f(this.u.al, .22); gl.depthMask(false); if (m.total > m.solid) gl.drawArrays(gl.TRIANGLES, m.solid, m.total - m.solid); gl.depthMask(true);
    const to = p => { const v = p.map((k, i) => k - this.o[i]), sx = rr[0] * v[0] + rr[1] * v[1], dp = -rr[1] * v[0] + rr[0] * v[1], w = dp * rr[2] - v[2] * rr[3] + D; return [(fx * sx / w + 1) / 2 * cv.clientWidth, (1 - F * (v[2] * rr[2] + dp * rr[3]) / w) / 2 * cv.clientHeight]; };
    [this.r.cg, this.r.np].forEach((x, i) => { const [X, Y] = to([x, 0, 0]); this.labels[i].style.transform = `translate(${X}px,${Y}px)`; });
  }
}

/* ---------- dimensioned plan views (SVG strings, w x h pixels) ---------- */
const pts = a => a.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
function mini(d, w = 64, h = 44) {
  const P = tailPanels(d), g = wingSegs(d), end = Math.max(podEnd(d), tailEnd(d)), top = -d.nose, bot = Math.max(end, d.sweep + d.tip, ...P.map(p => p[0][0] + p[2]));
  const s = Math.min((w - 2) / d.span, (h - 2) / (bot - top)), X = y => w / 2 + y * s, Y = x => (h - (bot - top) * s) / 2 + (x - top) * s;
  const half = q => [[X(0), Y(0)], ...g.map(k => [X(q * k.y1), Y(k.x1)]), ...g.slice().reverse().map(k => [X(q * k.y1), Y(k.x1 + k.c1)]), [X(0), Y(d.root)]];
  const tail = P.filter(p => Math.abs(p[0][1] - p[1][1]) > 1).map(([a, b, c0, c1]) => [1, -1].map(q => `<polygon points="${pts([[X(q * a[1]), Y(a[0])], [X(q * b[1]), Y(b[0])], [X(q * b[1]), Y(b[0] + c1)], [X(q * a[1]), Y(a[0] + c0)]])}"/>`).join('')).join('');
  const by = boomY(d), bl = (y, a) => `<line x1="${X(y)}" y1="${Y(a)}" x2="${X(y)}" y2="${Y(tailEnd(d))}"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polygon points="${pts(half(1))}"/><polygon points="${pts(half(-1))}"/>${tail}<polygon points="${bodyPath(d, (b, q) => X(q * b[1] * .8), b => Y(b[0]))}"/>${by ? bl(by, 20) + bl(-by, 20) : d.layout === 'conv' && d.body === 'pod' ? bl(0, podEnd(d) * .8) : ''}</svg>`;
}
/* option icons: tails and fins seen from the front, motor position from the side */
const ICON = {
  tail: { conv: 'M12 44H72M42 44V8', t: 'M12 8H72M42 44V8', cross: 'M12 27H72M42 44V8', h: 'M12 40H72M12 46V14M72 46V14', v: 'M42 44L12 12M42 44L72 12', inv: 'M42 10L12 42M42 10L72 42' },
  fin: { winglets: 'M4 38H80M4 38V14M80 38V14', center: 'M4 38H80M42 38V8', twin: 'M4 38H80M26 38V14M58 38V14', none: 'M4 38H80' },
  mount: { front: 'M8 8V44M12 26H76M66 26L76 10', rear: 'M8 26H72M76 8V44M56 26L66 10' }
};
const icon = (k, v, d) => { const tw = k === 'tail' && d.body === 'twin' && {  conv: 'M8 40H76M18 40V8M66 40V8', t: 'M8 8H76M18 42V8M66 42V8', cross: 'M8 26H76M18 42V8M66 42V8' }[v];
  const p = tw || ICON[k][v];
  const twin = d.body === 'twin' && d.layout === 'conv', dot = k === 'tail' ? (twin ? { conv: [[18, 40], [66, 40]], t: [[18, 42], [66, 42]], cross: [[18, 42], [66, 42]], h: [[12, 40], [72, 40]], inv: [[12, 42], [72, 42]] }[v] || [[42, 44]] : [[42, v === 'h' ? 40 : v === 'inv' ? 10 : 44]]) : k === 'fin' ? [[42, 38]] : [];
  return `<svg class="ln" viewBox="0 0 84 52" width="63" height="39" aria-hidden="true"><path d="${p}"/>${dot.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${twin ? 4.5 : 6}"/>`).join('')}</svg>`; };
function bodyPath(d, X, Y, wide) { const b = bodyShape(d); return pts([...b.map(s => [X(s, 1), Y(s, 1)]), ...b.slice().reverse().map(s => [X(s, -1), Y(s, -1)])]); }
const dimLine = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, u = Math.cos(a) * 4, v = Math.sin(a) * 4; return `<path class="dim" d="M${x1} ${y1}L${x2} ${y2}M${x1 - u} ${y1 - v}L${x1 + u} ${y1 + v}M${x2 - u} ${y2 - v}L${x2 + u} ${y2 + v}"/>`; };
const lab = (x, y, t, a = 'start', c = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" class="${c}">${t}</text>`;

function drawTop(d, r, W, H, f, T) {
  const P = tailPanels(d), top = Math.min(-d.nose - 14), bot = Math.max(podEnd(d), tailEnd(d), d.sweep + d.tip, ...P.map(p => Math.max(p[0][0] + p[2], p[1][0] + p[3])));
  const mx = W < 520 ? 58 : 96, s = Math.min((W - 2 * mx) / d.span, (H - 92) / (bot - top)), cx = W / 2, y0 = 46 + ((H - 92) - (bot - top) * s) / 2, X = y => cx + y * s, Y = x => y0 + (x - top) * s;
  const g = wingSegs(d), h = d.span / 2, half = q => [[X(0), Y(0)], ...g.map(k => [X(q * k.y1), Y(k.x1)]), ...g.slice().reverse().map(k => [X(q * k.y1), Y(k.x1 + k.c1)]), [X(0), Y(d.root)]];
  let o = `<polygon class="w" points="${pts([...half(1), ...half(-1).reverse()])}"/>`;
  if (r.ail) for (const q of [1, -1]) { const a = Math.max(0, r.ail.y0), b = r.ail.y1, le = y => { const k = g.find(z => y <= z.y1 + 1e-6); return lerp(k.x0, k.x1, (y - k.y0) / (k.y1 - k.y0)); }, te = y => le(y) + chordAt(d, y); o += `<polygon class="c" points="${pts([[X(q * a), Y(te(a) - r.ail.ci)], [X(q * b), Y(te(b) - r.ail.co)], [X(q * b), Y(te(b))], [X(q * a), Y(te(a))]])}"/>`; }
  const by = boomY(d); if (by) for (const q of [1, -1]) o += `<line class="boom" x1="${X(q * by)}" x2="${X(q * by)}" y1="${Y(10)}" y2="${Y(tailEnd(d))}" style="stroke-width:${Math.max(2.5, d.boomd * s).toFixed(1)}"/>`;
  if (d.body === 'pod' && d.layout === 'conv') o += `<line class="boom" x1="${cx}" x2="${cx}" y1="${Y(podEnd(d) * .8)}" y2="${Y(tailEnd(d))}" style="stroke-width:${Math.max(2.5, d.boomd * s).toFixed(1)}"/>`;
  o += `<polygon class="f" points="${bodyPath(d, (b, q) => X(q * b[1] / 2), b => Y(b[0]))}"/>`;
  for (const [a, b, c0, c1, hg, mir] of P) {
    if (Math.abs(a[1] - b[1]) < 1) { for (const q of mir ? [1, -1] : [1]) { const y = q * a[1]; o += `<line class="fin" x1="${X(y)}" x2="${X(y)}" y1="${Y(a[0])}" y2="${Y(Math.max(a[0] + c0, b[0] + c1))}"/>`; } continue; }
    for (const q of [1, -1]) { o += `<polygon class="w" points="${pts([[X(q * a[1]), Y(a[0])], [X(q * b[1]), Y(b[0])], [X(q * b[1]), Y(b[0] + c1)], [X(q * a[1]), Y(a[0] + c0)]])}"/><polygon class="c" points="${pts([[X(q * a[1]), Y(a[0] + c0 * (1 - hg / 100))], [X(q * b[1]), Y(b[0] + c1 * (1 - hg / 100))], [X(q * b[1]), Y(b[0] + c1)], [X(q * a[1]), Y(a[0] + c0)]])}"/>`; }
  }
  for (const [x, y] of propSpots(d)) { const q = (d.pmode === 'manual' ? d.span * .06 : d.pdia * 12.7); o += `<line class="prop" x1="${X(y - q)}" x2="${X(y + q)}" y1="${Y(x)}" y2="${Y(x)}"/>`; }
  /* dimensions */
  o += dimLine(X(-h), 22, X(h), 22) + lab(cx, 17, f(d.span), 'middle', 'b');
  const xr = X(d.fw / 2) + 12; o += dimLine(xr, Y(0), xr, Y(d.root)) + lab(xr - 4, Y(0) - 7, f(d.root));
  o += lab(X(h), Y(d.sweep + d.tip) + 17, f(d.tip), 'end');
  /* balance: datum, CG left, NP right */
  const L = X(-h) - 8, Rr = X(h) + 8, cy = Y(r.cg), ny = Y(r.np);
  o += `<path class="cgl" d="M${L} ${cy}H${cx}"/><path class="npl" d="M${cx} ${ny}H${Rr}"/><path class="dat" d="M${L} ${Y(0)}H${cx}"/>`;
  o += `<circle class="cg" cx="${cx}" cy="${cy}" r="7"/><path class="cgq" d="M${cx} ${cy - 7}A7 7 0 0 1 ${cx + 7} ${cy}H${cx}ZM${cx} ${cy + 7}A7 7 0 0 1 ${cx - 7} ${cy}H${cx}Z"/><circle class="np" cx="${cx}" cy="${ny}" r="4"/>`;
  o += lab(L - 4, cy + (r.cg >= 0 ? 12 : -4), 'CG', 'end', 'b') + lab(L - 4, cy + (r.cg >= 0 ? 28 : 12), f(Math.abs(r.cg)), 'end', 'b') + lab(Rr + 4, ny + 5, 'NP') + lab(Rr + 4, ny + 21, f(r.np));
  if (!tailless(d)) {
    const p = P[0], hw = Math.max(p[0][1], p[1][1]), xl = X(-hw) - 14, a = Math.min(0, p[0][0]), b = Math.max(0, p[0][0]);
    o += dimLine(xl, Y(a), xl, Y(b)) + lab(xl - 6, d.layout === 'conv' ? Y(lerp(d.root, b, .6)) : Y(lerp(a, b, .5)), f(b - a), 'end');
    o += lab(X(hw) + 8, Y(p[1][0] + p[3] / 2) + 5, `${r.isV ? '2 × ' + f(d.vlen) : f(d.hspan)}`);
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T}">${o}</svg>`;
}
function drawSide(d, r, W, H, f, T, names) {
  const P = tailPanels(d), x0 = -d.nose - 30, x1 = Math.max(podEnd(d), tailEnd(d), d.sweep + d.tip, ...P.map(p => Math.max(p[0][0] + p[2], p[1][0] + p[3]))) + 20;
  const zt = Math.max(d.fh / 2, wingZ(d, d.span / 2), ...P.map(p => p[1][2]), ...propSpots(d).map(p => p[2] + (d.pmode === 'prop' ? d.pdia * 12.7 : d.span * .06))) + 10, zb = -Math.max(d.fh / 2, d.pmode === 'prop' ? d.pdia * 12.7 : 0, +d.gear ? d.fh / 2 + d.span * .09 : 0, ...P.map(p => -p[1][2]));
  const s = Math.min((W - 40) / (x1 - x0), (H - 130) / (zt - zb)), ox = (W - (x1 - x0) * s) / 2, oy = 58 + ((H - 130) - (zt - zb) * s) / 2, X = x => ox + (x - x0) * s, Z = z => oy + (zt - z) * s;
  let o = '';
  const by = boomY(d); if (by || d.body === 'pod' && d.layout === 'conv') o += `<line class="boom" x1="${X(d.root * .3)}" y1="${Z(by ? wingZ(d, by) : 0)}" x2="${X(tailEnd(d))}" y2="${Z(0)}" style="stroke-width:${Math.max(2.5, d.boomd * s).toFixed(1)}"/>`;
  o += `<polygon class="f" points="${bodyPath(d, b => X(b[0]), (b, q) => Z(b[3] + q * b[2] / 2))}"/>`;
  for (const [a, b, c0, c1] of P) o += Math.abs(a[2] - b[2]) > 1 ? `<polygon class="w" points="${pts([[X(a[0]), Z(a[2])], [X(b[0]), Z(b[2])], [X(b[0] + c1), Z(b[2])], [X(a[0] + c0), Z(a[2])]])}"/>` : `<rect class="w" x="${X(a[0])}" y="${Z(a[2]) - 2}" width="${c0 * s}" height="4" rx="2"/>`;
  const af = AIRFOILS[d.airfoil], us = Array.from({ length: 25 }, (_, i) => (i / 24) ** 1.6), z0 = wingZ(d, 0), sec = (c, x, z, t) => [...us.map(u => [u, 1]), ...us.slice().reverse().map(u => [u, -1])].map(([u, k]) => [X(x + u * c), Z(z + (camber(af, u) + k * thick(af, u) + (u - .25) * Math.sin(t * RAD)) * c)]);
  o += `<polygon class="w t" points="${pts(sec(d.tip, d.sweep, wingZ(d, d.span / 2), d.washout))}"/><polygon class="w s" points="${pts(sec(d.root, 0, z0, 0))}"/>`;
  for (const p of r.parts) if (['motor', 'esc', 'battery', 'radio', 'payload'].includes(p.k) && p.m > 0 && (!r.safe || p.um && p.ux)) { const w = Math.max(9, Math.cbrt(p.m) * 7 * s), h = w * .62; o += `<rect class="part ${p.k}" x="${X(p.x) - w / 2}" y="${Z(0) - h / 2}" width="${w}" height="${h}" rx="2"/>`; }
  for (const [x, , z] of propSpots(d).slice(0, 1)) { const q = (d.pmode === 'manual' ? d.span * .06 : d.pdia * 12.7); o += `<line class="prop" x1="${X(x)}" x2="${X(x)}" y1="${Z(z + q)}" y2="${Z(z - q)}"/>`; }
  if (+d.gear && d.layout === 'conv') o += `<circle class="wheel" cx="${X(d.root * .1)}" cy="${Z(-d.fh / 2 - d.span * .06)}" r="${d.span * .028 * s}"/>`;
  const yb = Z(zb) + 14; o += `<path class="cgl" d="M${X(r.cg)} ${Z(0)}V${yb}"/><path class="npl" d="M${X(r.np)} ${Z(0)}V${yb}"/><circle class="cg" cx="${X(r.cg)}" cy="${Z(0)}" r="6"/><circle class="np" cx="${X(r.np)}" cy="${Z(0)}" r="4"/>` + lab(X(r.cg) - 4, yb + 14, 'CG ' + f(r.cg), 'end', 'b') + lab(X(r.np) + 4, yb + 14, 'NP ' + f(r.np));
  const bt = r.parts[2]; if (bt.m && (!r.safe || bt.um && bt.ux)) o += `<path class="dat" d="M${X(bt.x)} ${Z(0)}V${H - 30}"/>` + lab(clamp(X(bt.x), 60, W - 80), H - 14, `${names.battery} ${f(bt.x)}`, 'middle');
  o += dimLine(X(-d.nose), 24, X(-d.nose + r.len), 24) + lab(X(-d.nose + r.len / 2), 18, f(r.len), 'middle', 'b');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T}">${o}</svg>`;
}
function drawFront(d, r, W, H, f, T) {
  const P = tailPanels(d), zt = Math.max(d.fh / 2, wingZ(d, d.span / 2), ...P.map(p => p[1][2]), ...propSpots(d).map(p => p[2] + (d.pmode === 'prop' ? d.pdia * 12.7 : d.span * .06))) + 10, q = d.pmode === 'prop' ? d.pdia * 12.7 : 0, zb = -Math.max(d.fh / 2, q, +d.gear ? d.fh / 2 + d.span * .09 : 0, ...P.map(p => -p[1][2])) - 10;
  const s = Math.min((W - 60) / d.span, (H - 110) / (zt - zb)), oy = 56 + ((H - 110) - (zt - zb) * s) / 2, X = y => W / 2 + y * s, Z = z => oy + (zt - z) * s, h = d.span / 2, k = d.kink ? h * d.kpos / 100 : h, t = AIRFOILS[d.airfoil].t;
  let o = '';
  for (const [a, b, , , , mir] of P) for (const g of mir ? [1, -1] : [1]) { const y = [a[1], b[1]]; o += `<line class="tl" x1="${X(g * y[0])}" y1="${Z(a[2])}" x2="${X(g * y[1])}" y2="${Z(b[2])}"/>`; }
  for (const g of [1, -1]) { const st = d.kink ? [0, k, h] : [0, h]; o += `<polygon class="w s" points="${pts([...st.map(y => [X(g * y), Z(wingZ(d, y) + chordAt(d, y) * t / 2)]), ...st.slice().reverse().map(y => [X(g * y), Z(wingZ(d, y) - chordAt(d, y) * t / 2)])])}"/>`; }
  const by = boomY(d); if (by) for (const g of [1, -1]) o += `<circle class="f" cx="${X(g * by)}" cy="${Z(wingZ(d, by))}" r="${Math.max(3, d.boomd * s / 2)}"/>`;
  o += `<rect class="f" x="${X(-d.fw / 2)}" y="${Z(d.fh / 2)}" width="${d.fw * s}" height="${d.fh * s}" rx="${d.fw * s * .35}"/>`;
  if (+d.gear && d.layout === 'conv') for (const g of [1, -1]) o += `<rect class="wheel" x="${X(g * d.span * .09) - 3}" y="${Z(-d.fh / 2 - d.span * .032)}" width="6" height="${d.span * .056 * s}" rx="2"/>`;
  for (const [, y, z] of propSpots(d)) o += `<circle class="disc" cx="${X(y)}" cy="${Z(z)}" r="${(q || d.span * .06) * s}"/>`;
  o += dimLine(X(-h), 24, X(h), 24) + lab(W / 2, 18, f(d.span), 'middle', 'b');
  const zz = wingZ(d, h) - wingZ(d, 0); if (zz > 2) o += `<path class="dat" d="M${X(0)} ${Z(wingZ(d, 0))}H${X(h)}"/>` + lab(X(h), Z(wingZ(d, 0)) + 18, `${d.dihedral}°  ↑ ${f(zz)}`, 'end');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T}">${o}</svg>`;
}

/* ---------- wiki figures. t(en, tr) picks the language ---------- */
const foil = (a, x, y, c, flip = 1) => { const us = Array.from({ length: 31 }, (_, i) => (i / 30) ** 1.7); return pts([...us.map(u => [u, 1]), ...us.slice().reverse().map(u => [u, -1])].map(([u, k]) => [x + u * c, y - flip * (camber(a, u) + k * thick(a, u)) * c])); };
const arrow = (x1, y1, x2, y2, c = '') => { const a = Math.atan2(y2 - y1, x2 - x1), p = q => `${x2 - 11 * Math.cos(a + q)},${y2 - 11 * Math.sin(a + q)}`; return `<line class="ar ${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><polygon class="ah ${c}" points="${x2},${y2} ${p(.45)} ${p(-.45)}"/>`; };
const svg = (h, s) => `<svg class="fig" viewBox="0 0 640 ${h}" role="img">${s}</svg>`;
const FIGS = {
  forces: t => svg(250, `<path class="f" d="M150 130Q180 100 260 102L480 112L530 60L552 60L545 122L520 134Q300 156 200 152Q160 148 150 130Z"/><polygon class="w" points="${foil(AIRFOILS.clarky, 250, 118, 130)}"/>` + arrow(300, 100, 300, 24, 'g') + arrow(300, 150, 300, 226) + arrow(148, 130, 60, 130, 'g') + arrow(552, 122, 620, 122) + lab(312, 32, t('Lift', 'Kaldırma'), 'start', 'b') + lab(312, 224, t('Weight', 'Ağırlık'), 'start', 'b') + lab(60, 116, t('Thrust', 'İtki'), 'start', 'b') + lab(622, 108, t('Drag', 'Sürükleme'), 'end', 'b')),
  cg: t => svg(210, `<line class="boom" x1="80" y1="110" x2="560" y2="110"/><polygon class="w" points="${foil(AIRFOILS.clarky, 170, 110, 170)}"/><polygon class="w" points="${foil(AIRFOILS.n0012, 490, 104, 80)}"/>` + arrow(225, 110, 225, 176) + arrow(272, 104, 272, 40, 'g') + `<circle class="cg" cx="225" cy="108" r="7"/><circle class="np" cx="272" cy="108" r="5"/>` + lab(216, 190, t('Weight acts at CG', 'Ağırlık CG’de'), 'end', 'b') + lab(284, 46, t('Extra lift from a gust acts at NP', 'Rüzgâr darbesinin kaldırması NP’de'), 'start', 'b') + dimLine(225, 150, 272, 150) + lab(282, 155, t('margin', 'pay')) + lab(80, 98, t('nose', 'burun'))),
  wing: t => svg(260, `<polygon class="w" points="60,60 320,30 580,60 580,130 320,170 60,130"/><line class="cgl" x1="320" y1="20" x2="320" y2="190"/>` + dimLine(60, 214, 580, 214) + lab(320, 236, t('Span', 'Açıklık'), 'middle', 'b') + dimLine(332, 30, 332, 170) + lab(342, 104, t('Root chord', 'Kök veter')) + dimLine(594, 60, 594, 130) + lab(580, 152, t('Tip chord', 'Uç veter'), 'end') + `<line class="mac" x1="202" y1="44" x2="202" y2="152"/>` + lab(192, 100, 'MAC', 'end', 'b') + `<circle class="np" cx="202" cy="71" r="5"/>` + lab(192, 75, '25%', 'end')),
  airfoils: (t, L) => svg(300, ['flat', 'kfm', 'curved', 'clarky', 'n2412', 'n0012', 'e423', 'mh45'].map((k, i) => { const x = 20 + i % 2 * 320, y = 46 + (i >> 1) * 70; return `<polygon class="w" points="${foil(AIRFOILS[k], x, y, 170)}"/>` + lab(x + 184, y + 3, AIRFOILS[k].name.replace(/ \(.*/, ''), 'start', 'b'); }).join('')),
  dihedral: t => svg(190, `<path class="ln" d="M60 60L320 100L580 60"/><path class="dat" d="M320 100H580"/><circle class="f" cx="320" cy="104" r="22"/>` + lab(520, 92, t('Dihedral', 'Dihedral'), 'end', 'b') + `<polygon class="w" points="${foil(AIRFOILS.clarky, 90, 160, 150)}"/><g transform="rotate(-6 420 160)"><polygon class="w" points="${foil(AIRFOILS.clarky, 390, 160, 120)}"/></g>` + lab(90, 184, t('Root section', 'Kök kesiti')) + lab(390, 184, t('Tip with washout: nose lower', 'Washoutlu uç: burun aşağıda'))),
  tails: t => svg(170, [[t('Conventional', 'Klasik'), 'M20 100H100M60 100V45'], [t('T-tail', 'T kuyruk'), 'M20 45H100M60 100V45'], [t('Cruciform', 'Haç'), 'M20 75H100M60 100V45'], [t('H-tail', 'H kuyruk'), 'M20 100H100M20 115V60M100 115V60'], [t('V-tail', 'V kuyruk'), 'M60 100L18 55M60 100L102 55'], [t('Inverted V', 'Ters V'), 'M60 50L18 100M60 50L102 100']].map(([n, p], i) => `<g transform="translate(${i * 105 - 2} 0)"><path class="ln" d="${p}"/>${i < 5 ? '<circle class="f" cx="60" cy="100" r="9"/>' : '<circle class="f" cx="18" cy="100" r="6"/><circle class="f" cx="102" cy="100" r="6"/>'}${lab(60, 146, n, 'middle')}</g>`).join('')),
  bodies: t => svg(250, ['std', 'pod', 'twin'].map((b, i) => { const d = autosize('sport', 1200, { body: b, tail: 'conv', mount: b === 'twin' ? 'rear' : 'front', gear: 0 }); return `<g class="mn" transform="translate(${14 + i * 210} 14)">${mini(d, 190, 190)}</g>` + lab(109 + i * 210, 236, t(...OPT.body[b]), 'middle', 'b'); }).join('')),
  vtail: t => svg(210, `<path class="ln" d="M320 170L180 60M320 170L460 60"/><path class="dat" d="M320 170H500"/><circle class="f" cx="320" cy="170" r="12"/>` + `<path class="dim" d="M380 170A60 60 0 0 0 367 133"/>` + lab(386, 150, 'Γ', 'start', 'b') + arrow(390, 115, 352, 67, 'g') + lab(334, 58, t('force of one panel', 'panelin kuvveti'), 'middle', 'b') + arrow(390, 115, 390, 67) + lab(398, 64, '') + arrow(390, 115, 352, 115) + lab(470, 100, t('up part: pitch', 'düşey pay: yunuslama')) + lab(470, 122, t('side part: yaw', 'yanal pay: sapma'))),
  fwing: t => svg(260, `<polygon class="w" points="320,30 570,150 570,205 320,130 70,205 70,150"/><polygon class="c" points="545,182 545,198 400,154 400,138"/><polygon class="c" points="95,182 95,198 240,154 240,138"/><circle class="cg" cx="320" cy="92" r="7"/><circle class="np" cx="320" cy="106" r="5"/>` + lab(306, 90, 'CG', 'end', 'b') + lab(334, 112, 'NP') + lab(470, 230, t('Elevons', 'Elevonlar'), 'middle', 'b') + lab(560, 136, t('Tips: twisted down, act as tail', 'Uçlar aşağı burulu, kuyruk gibi'), 'end') + lab(330, 24, t('Root lifts', 'Kök taşır'), 'start'))
};
