/* Sizing and stability engine. No DOM in here.
   Units inside: mm, degrees, grams, mAh, inches for propellers. SI only inside formulas.
   x is measured from the wing root leading edge, positive towards the tail. */
const RHO = 1.225, GR = 9.81, NU = 1.46e-5, RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const r5 = v => Math.round(v / 5) * 5;
const lerp = (a, b, t) => a + (b - a) * t;

/* Approximate section data near Re 200,000. t thickness, m camber, rx = reflexed camber line */
const AIRFOILS = {
  flat:   { name: 'Flat plate',        t: .03,  m: 0,    p: .4, clm: .75, cm: 0,     a0: 0,    cd: .016 },
  kfm:    { name: 'KFm2 (stepped)',    t: .07,  m: 0,    p: .4, clm: .95, cm: -.01,  a0: -.5,  cd: .018 },
  curved: { name: 'Curved plate',      t: .03,  m: .05,  p: .4, clm: 1.25, cm: -.10, a0: -4.5, cd: .019 },
  clarky: { name: 'Clark Y',           t: .117, m: .035, p: .4, clm: 1.3, cm: -.08,  a0: -3.5, cd: .012 },
  n2412:  { name: 'NACA 2412',         t: .12,  m: .02,  p: .4, clm: 1.25, cm: -.047, a0: -2.1, cd: .0115 },
  n4412:  { name: 'NACA 4412',         t: .12,  m: .04,  p: .4, clm: 1.4, cm: -.093, a0: -4.2, cd: .0125 },
  n0012:  { name: 'NACA 0012',         t: .12,  m: 0,    p: .4, clm: 1.05, cm: 0,    a0: 0,    cd: .0115 },
  ag35:   { name: 'AG35',              t: .087, m: .023, p: .4, clm: 1.15, cm: -.05, a0: -2.3, cd: .009 },
  e387:   { name: 'Eppler 387',        t: .091, m: .038, p: .4, clm: 1.2, cm: -.08,  a0: -3.5, cd: .0095 },
  e423:   { name: 'Eppler 423',        t: .125, m: .095, p: .4, clm: 1.9, cm: -.24,  a0: -9,   cd: .018 },
  mh45:   { name: 'MH 45 (reflex)',    t: .098, m: .017, p: .4, rx: 1, clm: 1.1, cm: .0145, a0: -.8, cd: .0105 },
  mh60:   { name: 'MH 60 (reflex)',    t: .101, m: .017, p: .4, rx: 1, clm: 1.1, cm: .014, a0: -.6, cd: .0105 },
  plank:  { name: 'Strong reflex (plank)', t: .11, m: .024, p: .4, rx: 1.12, clm: 1.0, cm: .03, a0: -.2, cd: .013 }
};
function camber(a, u) {
  if (!a.m) return 0;
  if (a.rx) return 6.4 * a.m * u * (1 - u) * (1 - 1.22 * a.rx * u);
  return u < a.p ? a.m / a.p ** 2 * (2 * a.p * u - u * u)
                 : a.m / (1 - a.p) ** 2 * (1 - 2 * a.p + 2 * a.p * u - u * u);
}
function thick(a, u) {
  if (a.t <= .03) return a.t / 2 * Math.min(1, Math.sqrt(u * 25), (1 - u) * 12 + .1);
  return 5 * a.t * (.2969 * Math.sqrt(u) - .126 * u - .3516 * u * u + .2843 * u ** 3 - .1036 * u ** 4);
}

/* What each kind of model usually looks like. wcl = cubic wing loading (kg/m³, nearly equal to oz/ft³) */
const MISSIONS = {
  trainer: { layout: 'conv', tail: 'conv', span: 1400, AR: 6,   tr: 1,   wcl: 6,   vh: .6,  vv: .045, sm: 15, tw: .8,  dih: 4, af: 'clarky', wpos: 'high', arm: 2.8, pd: .55, body: 'std',  bw: .07,  ail: [25, 45], el: 30, thr: [12, 12, 20] },
  slow:    { layout: 'conv', tail: 'conv', span: 1000, AR: 5,   tr: .9,  wcl: 3.6, vh: .55, vv: .045, sm: 12, tw: .9,  dih: 7, af: 'curved', wpos: 'high', arm: 2.6, pd: .5,  body: 'pod',  bw: .05,  ail: [25, 0],  el: 40, thr: [15, 15, 25] },
  sport:   { layout: 'conv', tail: 'conv', span: 1200, AR: 5.8, tr: .75, wcl: 8.5, vh: .52, vv: .042, sm: 9,  tw: 1.1, dih: 2, af: 'n2412',  wpos: 'low',  arm: 2.6, pd: .65, body: 'std',  bw: .075, ail: [24, 55], el: 35, thr: [15, 14, 25] },
  threeD:  { layout: 'conv', tail: 'conv', span: 1100, AR: 4.6, tr: .65, wcl: 6.5, vh: .5,  vv: .05,  sm: 5,  tw: 1.7, dih: 0, af: 'n0012',  wpos: 'mid',  arm: 2.3, pd: .5,  body: 'std',  bw: .08,  ail: [30, 85], el: 50, thr: [30, 35, 35] },
  bush:    { layout: 'conv', tail: 'conv', span: 1500, AR: 6.8, tr: 1,   wcl: 6.5, vh: .6,  vv: .05,  sm: 10, tw: 1.1, dih: 2, af: 'n4412',  wpos: 'high', arm: 2.9, pd: .5,  body: 'std',  bw: .07,  ail: [25, 40], el: 40, flaps: 1, gear: 1, thr: [15, 15, 25] },
  warbird: { layout: 'conv', tail: 'conv', span: 1200, AR: 5.8, tr: .5,  wcl: 11,  vh: .5,  vv: .04,  sm: 9,  tw: 1,   dih: 5, af: 'n2412',  wpos: 'low',  arm: 2.5, pd: .75, body: 'std',  bw: .09,  ail: [23, 45], el: 32, wo: 2, thr: [12, 12, 20] },
  glider:  { layout: 'conv', tail: 't',    span: 2000, AR: 13,  tr: .6,  wcl: 3.8, vh: .45, vv: .025, sm: 8,  tw: .5,  dih: 4, af: 'ag35',   wpos: 'high', arm: 4.6, pd: .6,  body: 'pod',  bw: .03,  ail: [23, 40], el: 32, thr: [15, 12, 25] },
  mapper:  { layout: 'conv', tail: 'inv',  span: 1800, AR: 8,   tr: .7,  wcl: 7,   vh: .55, vv: .04,  sm: 11, tw: .7,  dih: 2, af: 'n4412',  wpos: 'high', arm: 3,   pd: .65, body: 'twin', bw: .06,  ail: [24, 45], el: 34, mount: 'rear', thr: [15, 13, 20] },
  fpvwing: { layout: 'wing', fin: 'winglets', span: 1200, AR: 5.4, tr: .6, sw: 25, wcl: 7.5, vh: 0, vv: .02, sm: 8, tw: .8, dih: 0, af: 'mh45', wpos: 'mid', arm: 2.6, pd: .75, body: 'std', bw: .09, ail: [22, 60], el: 0, mount: 'rear', thr: [15, 12, 0] },
  delta:   { layout: 'delta', fin: 'center', span: 750, AR: 2.1, tr: .2, sw: 0, wcl: 6.5, vh: 0, vv: .03, sm: 7, tw: 1.2, dih: 0, af: 'kfm', wpos: 'mid', arm: 2, pd: .75, body: 'std', bw: .1, ail: [16, 75], el: 0, mount: 'rear', thr: [18, 15, 0] },
  canard:  { layout: 'canard', fin: 'winglets', span: 1300, AR: 6.5, tr: .6, sw: 20, wcl: 7.5, vh: .18, vv: .03, sm: 12, tw: .8, dih: 1, af: 'n2412', wpos: 'mid', arm: 3, pd: .7, body: 'std', bw: .065, ail: [23, 45], el: 40, mount: 'rear', thr: [15, 15, 0] }
};

/* Planform integrals for a chain of straight tapered panels. sides = 2 for mirrored surfaces */
function plan(segs, sides = 2) {
  let A = 0, cc = 0, cx = 0, cy = 0, b = 0;
  for (const s of segs) {
    const { y0, y1, c0, c1, x0, x1 } = s, dy = y1 - y0;
    A += dy * (c0 + c1) / 2;
    cc += dy * (c0 * c0 + c0 * c1 + c1 * c1) / 3;
    cx += dy * (2 * c0 * x0 + c0 * x1 + c1 * x0 + 2 * c1 * x1) / 6;
    cy += dy * (2 * c0 * y0 + c0 * y1 + c1 * y0 + 2 * c1 * y1) / 6;
    b = y1;
  }
  const L = segs[segs.length - 1], f = segs[0], S = sides * A, B = sides * b;
  const off = k => Math.atan2((L.x1 + k * L.c1) - (f.x0 + k * f.c0), b) / RAD;
  return { S, mac: cc / A, xle: cx / A, ymac: cy / A, xac: cx / A + .25 * cc / A, b: B, AR: B * B / S, taper: L.c1 / f.c0, sw4: off(.25), sw2: off(.5), swLE: off(0) };
}
const trap = (h, r, t, sw, x) => [{ y0: 0, y1: h, c0: r, c1: t, x0: x, x1: x + sw }];
function wingSegs(d) {
  const h = d.span / 2;
  if (!d.kink) return trap(h, d.root, d.tip, d.sweep, 0);
  const k = h * d.kpos / 100;
  return [{ y0: 0, y1: k, c0: d.root, c1: d.kchord, x0: 0, x1: d.ksweep },
          { y0: k, y1: h, c0: d.kchord, c1: d.tip, x0: d.ksweep, x1: d.sweep }];
}
const chordAt = (d, y) => { for (const s of wingSegs(d)) if (y <= s.y1 + 1e-6) return lerp(s.c0, s.c1, (y - s.y0) / (s.y1 - s.y0)); return d.tip; };
/* lift slope per radian, valid from low-aspect deltas to gliders */
const slope = (AR, sw2 = 0) => 2 * Math.PI * AR / (2 + Math.sqrt(4 + AR * AR * (1 + Math.tan(sw2 * RAD) ** 2) / .95 ** 2));
/* Aerodynamic centre behind the quarter point of the MAC, in % MAC. Curve fit to 330 vortex-lattice runs
   (aspect ratio 1.5 to 15, taper .1 to 1, leading edge sweep 0 to 50 degrees), rms error 0.6 % MAC */
function acShift(w) {
  const A = clamp(w.AR, 1.5, 15), t = clamp(w.taper, .1, 1), s = Math.tan(clamp(w.swLE, 0, 50) * RAD), l = Math.log(A);
  return clamp(.2416 - 8.771 / A - 1.374 * t + 2.547 * t / A + s * (8.806 - 14.9 * t + 4.967 * t * t + l * (6.503 - 8.245 * t)), -8, 20);
}
/* Downwash gradient behind the wing (DATCOM). lh = tail arm, dz = height of the tail above or below the wing */
function downwash(w, lh, dz) {
  const KA = 1 / w.AR - 1 / (1 + w.AR ** 1.7), Kl = (10 - 3 * Math.min(w.taper, 1.5)) / 7, Kh = (1 - Math.min(.8, Math.abs(dz / w.b))) / Math.cbrt(Math.max(.2, 2 * lh / w.b));
  return clamp(4.44 * (KA * Kl * Kh * Math.sqrt(Math.cos(w.sw4 * RAD))) ** 1.19, 0, .8);
}
const tailless = d => d.layout === 'wing' || d.layout === 'delta';

/* Where every fin sits. n = number of fins */
function finGeo(d) {
  const nf = { winglets: 2, twin: 2, center: 1, none: 0 };
  if (d.layout === 'conv') {
    if (d.tail === 'v' || d.tail === 'inv') return null;
    if (d.tail === 'h') return { n: 2, x: d.tailx + d.hsweep + d.htip - d.froot, y: d.hspan / 2 };
    const by = boomY(d), n = by ? 2 : 1, y = by || 0; /* twin booms carry one fin each */
    if (d.tail === 't') return { n, x: d.tailx + d.hroot - d.fsweep - d.ftip, y };
    return { n, x: d.tailx + d.hroot - d.froot, y };
  }
  const n = nf[d.fin];
  if (!n) return { n: 0, x: 0, y: 0 };
  if (d.fin === 'winglets') return { n, x: d.sweep + d.tip - d.froot, y: d.span / 2 };
  if (d.fin === 'twin') { const y = d.span * .2; let le = 0; for (const s of wingSegs(d)) if (y >= s.y0 && y <= s.y1) le = lerp(s.x0, s.x1, (y - s.y0) / (s.y1 - s.y0)); return { n, x: le + chordAt(d, y) - d.froot, y }; }
  return { n, x: d.root - d.froot, y: 0 };
}
const isVee = d => d.layout === 'conv' && (d.tail === 'v' || d.tail === 'inv');
/* spanwise position of each boom on a twin-boom plane, else null */
function boomY(d) {
  if (d.layout !== 'conv' || d.body !== 'twin') return null;
  return isVee(d) ? d.vlen * Math.cos(d.vang * RAD) : d.tail === 'h' ? d.hspan / 2 : Math.min(d.boomgap, d.hspan) / 2;
}
/* back end of the tail, and back end of the fuselage or pod */
const tailEnd = d => d.layout === 'conv' ? d.tailx + (isVee(d) ? d.vroot : d.hroot) : podEnd(d);
const podEnd = d => d.layout !== 'conv' ? d.root * (d.layout === 'canard' ? 1.05 : .92) : d.body === 'std' ? tailEnd(d) : d.podx;

/* Static propeller coefficients against pitch/diameter: fit to UIUC wind tunnel data for APC Thin Electric 8 to 11 in */
const propCt = pd => Math.min(.114, .045 + .1 * pd);
const propCp = pd => Math.max(.095 * pd ** 1.4, propCt(pd) ** 1.5);
function prop(d) {
  if (d.pmode === 'none') return { T0: 0, vp: 0, rpm: 0, Pe: 0, I: 0, V: 0, Ps: 0 };
  const n = +d.motors, V = d.cells * 3.7;
  if (d.pmode === 'manual') {
    const T0 = d.thrust / 1000 * GR, vp = d.vex / 3.6, Pe = T0 * vp / 2 / .55;
    return { T0, vp, rpm: 0, Pe, Ps: Pe * .8, V, I: Pe / V };
  }
  const D = d.pdia * .0254, pd = d.ppitch / d.pdia, rpm = .78 * d.kv * V, rs = rpm / 60;
  const ct = propCt(pd), cp = propCp(pd);
  const T0 = n * ct * RHO * rs ** 2 * D ** 4, Ps = n * cp * RHO * rs ** 3 * D ** 5, Pe = Ps / .8;
  return { T0, vp: rs * d.ppitch * .0254, rpm, Ps, Pe, V, I: Pe / V };
}

/* Two sets of formulas. SAFE = published formulas only, with cautious constants. Otherwise the detailed model. */
let SAFE = false;
const analyse = d => SAFE ? proven(d) : detailed(d);
/* cautious maximum lift coefficient of the whole plane: at or below the detailed estimate for every airfoil from 400 mm span up */
const safeClm = d => Math.floor(({ flat: .5, kfm: .6, plank: .65, n0012: .7, mh45: .7, mh60: .7, ag35: .75, e387: .75 }[d.airfoil] || .8) * (d.layout === 'wing' ? .85 : d.layout === 'canard' ? .7 : 1) * 20 + 1e-9) / 20;
/* Neutral point in mm. Tail behind: formula 5 of MIT's Basic Aircraft Design Rules times a tail efficiency.
   Canard: area-weighted quarter chords with the canard counted 1.4 times. No tail: quarter point of the MAC. */
const npTail = (w, h, Sh, eta) => w.xac + eta * (1 + 2 / w.AR) / (1 + 2 / h.AR) * Math.max(0, 1 - 4 / (w.AR + 2)) * Sh * (h.xac - w.xac) / w.S;
const npCanard = (w, c) => (w.S * w.xac + 1.4 * c.S * c.xac) / (w.S + 1.4 * c.S);
function proven(d) {
  const r = detailed(d), w = r.w, S = w.S / 1e6, W = d.auw / 1000 * GR;
  r.safe = true; r.dxf = 0; r.eta = d.tail === 't' ? .9 : .8;
  r.np = r.less ? w.xac : d.layout === 'canard' ? npCanard(w, r.h) : npTail(w, r.h, r.Sh, r.eta);
  r.smR = d.layout === 'canard' ? [10, 20] : [5, 15];
  r.cg = r.np - r.sm * w.mac; r.cgA = r.np - r.smR[1] / 100 * w.mac; r.cgB = r.np - r.smR[0] / 100 * w.mac; r.cgPct = (r.cg - w.xle) / w.mac * 100;
  r.lv = r.isV ? r.h.xac - r.cg : r.fp ? r.fp.xac - r.cg : 0; r.Vv = r.Sv * r.lv / (w.S * d.span);
  r.clmax = +d.clm; r.Slift = S; r.vs = Math.sqrt(2 * W / (RHO * S * r.clmax)); r.clc = r.less ? .4 : .5; /* typical cruise values, so the assumed CLmax does not flatter B or twist */
  r.eda = d.kink ? lerp(d.dihedral, d.dih2, 1 - (d.kpos / 100) ** 1.5) : +d.dihedral; r.B = r.lv > 0 ? r.lv / d.span * r.eda / r.clc : 0;
  if (r.need != null) r.need = (r.clc * r.sm - AIRFOILS[d.airfoil].cm) / (1.4e-5 * w.AR ** 1.43 * w.sw4);
  /* balance only from parts the user typed in full */
  const u = d.bal || {}, k = PARTS.filter(p => u[p]?.m != null && u[p]?.x != null);
  r.typed = k.length; r.typedM = k.reduce((s, p) => s + u[p].m, 0); r.cgReal = r.typedM ? k.reduce((s, p) => s + u[p].m * u[p].x, 0) / r.typedM : NaN;
  r.typedAll = Math.abs(r.typedM - d.auw) <= .08 * d.auw; r.smReal = r.typedAll ? (r.np - r.cgReal) / w.mac : NaN;
  return r;
}
/* advice that rests only on these formulas or on plain geometry */
const SAFE_NOTES = new Set('smNeg smLow smHigh smOk vhLow vhOk vhHigh armShort vvBad vvLow vvHigh vvOk heavy heavyish light realTail arHigh taper washin noElevon noAil noAilOk dihHigh plankFoil wingFoil twistLow twistHigh twistOk elevon reflexTail vAng vInfo invInfo invLow tInfo propBoom spiral spiralOk rules'.split(' '));

function detailed(d) {
  const r = {}, M = MISSIONS[d.mission], af = AIRFOILS[d.airfoil];
  const w = r.w = plan(wingSegs(d)), S = w.S / 1e6, c = w.mac / 1000, b = d.span / 1000, W = d.auw / 1000 * GR;
  const less = r.less = tailless(d);
  r.aw = slope(w.AR, w.sw2); r.xw = w.xac + acShift(w) / 100 * w.mac;

  /* tail or canard */
  r.h = null; r.Sh = 0; r.Sv = 0;
  const isV = r.isV = isVee(d);
  if (isV) {
    const p = r.h = plan(trap(d.vlen, d.vroot, d.vtip, d.vsweep, d.tailx)), g = d.vang * RAD;
    r.St = p.S; r.Sh = p.S * Math.cos(g) ** 2; r.Sv = p.S * Math.sin(g) ** 2; r.hAR = p.AR;
  } else if (!less) {
    const x = d.layout === 'canard' ? -d.canx : d.tailx, p = r.h = plan(trap(d.hspan / 2, d.hroot, d.htip, d.hsweep, x));
    r.Sh = r.St = p.S; r.hAR = p.AR;
  }
  const f = r.fin = finGeo(d);
  if (f && f.n) { r.fp = plan(trap(d.fheight, d.froot, d.ftip, d.fsweep, f.x), 1); r.Sv = f.n * r.fp.S; }

  /* fuselage destabilising moment (Gilruth and White factors) */
  const pe = podEnd(d), te = tailEnd(d), bodyLen = d.nose + pe, pos = clamp((d.nose + .25 * d.root) / bodyLen, .1, .8);
  r.len = d.nose + Math.max(pe, te);
  const Kt = [.115, .172, .344, .487, .688, .888, 1.146], ki = Math.min(5, Math.floor(pos * 10 - 1)), Kf = lerp(Kt[ki], Kt[ki + 1], pos * 10 - 1 - ki);
  const cmf = less ? 0 : Kf * (d.fw / 1000) ** 2 * (bodyLen / 1000) / (S * c);

  /* neutral point */
  let num, den;
  if (d.layout === 'conv') {
    const lh = r.lh = r.h.xac - w.xac, vz = d.vlen * Math.sin(d.vang * RAD) / 2;
    const zt = d.tail === 't' ? d.fheight : d.tail === 'v' ? vz : d.tail === 'inv' ? (d.body === 'twin' ? vz : -vz) : d.tail === 'cross' ? d.fheight * .45 : 0;
    const zw = { high: .42, mid: 0, low: -.42 }[d.wpos] * d.fh;
    r.de = downwash(w, lh, zt - zw);
    r.eta = d.tail === 't' ? .97 : d.tail === 'conv' || d.tail === 'h' ? .88 : .93;
    r.at = slope(r.hAR, r.h.sw2);
    const k = r.at * r.eta * (r.Sh / w.S) * (1 - r.de);
    r.k = k; num = r.aw * r.xw + k * r.h.xac; den = r.aw + k;
    r.Vh = r.Sh * lh / (w.S * w.mac); r.larm = lh / w.mac;
  } else if (d.layout === 'canard') {
    r.at = slope(r.hAR, r.h.sw2); r.eta = 1; r.lh = w.xac - r.h.xac;
    /* share of wing lift slope lost in the canard's wake, fitted to vortex-lattice runs */
    r.de = clamp(4 * r.at / (Math.PI * r.hAR) * (d.hspan / d.span) ** 3, 0, .6);
    const aw = r.aw * (1 - r.de), k = r.at * r.Sh / w.S;
    r.k = k; num = aw * r.xw + k * r.h.xac; den = aw + k;
    r.Vh = r.Sh * r.lh / (w.S * w.mac); r.larm = r.lh / w.mac;
  } else { num = r.aw * r.xw; den = r.aw; r.Vh = 0; }
  r.a = den;
  r.dxf = cmf / den * w.mac; r.np = num / den - r.dxf;
  r.sm = d.sm / 100;
  r.cg = r.np - r.sm * w.mac;
  const [s0, s1] = r.smR = smRange(d); r.cgA = r.np - s1 / 100 * w.mac; r.cgB = r.np - s0 / 100 * w.mac;
  r.cgPct = (r.cg - w.xle) / w.mac * 100;

  /* fin volume about the CG */
  r.lv = isV ? r.h.xac - r.cg : r.fp ? r.fp.xac - r.cg : 0;
  r.Vv = r.Sv * r.lv / (w.S * d.span);

  /* loading and stall */
  r.wl = d.auw / (S * 100); r.wcl = d.auw / 1000 / S ** 1.5;
  let vs = 8, cl = 1;
  for (let i = 0; i < 6; i++) {
    const re = vs * c / NU;
    cl = af.clm * clamp((re / 2e5) ** .12, .6, 1.1) * .9 * Math.sqrt(Math.cos(w.sw4 * RAD));
    if (+d.flaps && !less) cl += .35;
    if (less) cl *= .85;
    if (w.AR < 3) cl = Math.max(cl, .95);
    let Slift = S;
    if (d.layout === 'canard') { /* the surface that works harder stalls first and sets the limit */
      const q = r.cshare = clamp(((r.xw - r.cg) - af.cm * w.mac / cl) / (r.xw - r.h.xac), .02, .95); r.cratio = (q / r.Sh) / ((1 - q) / w.S);
      Slift = S / Math.max(1, r.cratio) + r.Sh / 1e6 * Math.min(1, r.cratio);
    }
    r.Slift = Slift; vs = Math.sqrt(2 * W / (RHO * Slift * cl));
  }
  r.clmax = cl; r.vs = vs; r.reS = vs * c / NU; r.reTip = vs * d.tip / 1000 / NU;

  /* drag, speeds */
  const front = d.fw * d.fh * .8 / 1e6;
  r.cd0 = af.cd * clamp((2e5 / Math.max(3e4, 1.4 * r.reS)) ** .3, .75, 1.8) * 1.15 + .013 * ((r.St || 0) + (isV ? 0 : r.Sv)) / w.S + (less ? .08 : .13) * front / S + (+d.gear ? .008 : 0) + (d.layout === 'conv' && d.body !== 'std' ? .006 * Math.PI * d.boomd * (d.body === 'twin' ? 2 * te : Math.max(0, te - pe)) / w.S : 0);
  r.cd0 = r.cd0 * 1.2 + .003;
  r.e = less ? .75 : .8;
  const K = 1 / (Math.PI * r.e * w.AR), drag = v => { const q = .5 * RHO * v * v, L = W / (q * S); return q * S * (r.cd0 + K * L * L); };
  r.ld = .5 * Math.sqrt(1 / (K * r.cd0));
  const clB = Math.min(cl * .9, Math.sqrt(r.cd0 / K)); r.vld = Math.sqrt(2 * W / (RHO * S * clB));
  const clS = Math.min(cl * .9, Math.sqrt(3 * r.cd0 / K)); r.vsink = Math.sqrt(2 * W / (RHO * S * clS));
  r.sink = drag(r.vsink) * r.vsink / W;

  const p = r.p = prop(d);
  r.tw = p.T0 / W; r.wkg = p.Pe / (d.auw / 1000);
  r.vmax = 0; r.climb = 0; r.vy = 0;
  if (p.T0) for (let v = vs; v < 90; v += .1) {
    const ex = p.T0 * (1 - v / (1.15 * p.vp)) - drag(v);
    if (ex > 0) { r.vmax = v; if (ex * v / W > r.climb) { r.climb = ex * v / W; r.vy = v; } }
  }
  const glide = d.mission === 'glider' || d.pmode === 'none';
  r.vc = (glide ? 1.25 : 1.5) * vs; if (r.vmax) r.vc = Math.max(1.1 * vs, Math.min(r.vc, .85 * r.vmax));
  r.reC = r.vc * c / NU; r.clc = 2 * W / (RHO * S * r.vc ** 2);
  if (p.T0) {
    r.pc = drag(r.vc) * r.vc / (.6 * .8);
    r.ic = r.pc / p.V; r.tCruise = .8 * d.cap / 1000 / r.ic * 60; r.tFull = .8 * d.cap / 1000 / p.I * 60;
    r.tMix = .8 * d.cap / 1000 / (r.ic * .65 + p.I * .35) * 60; r.crate = p.I / (d.cap / 1000);
  }

  /* rigging angles for level flight at cruise */
  r.iw = r.clc / r.aw / RAD + af.a0;
  if (d.layout === 'conv') {
    const cmw = af.cm + r.clc * (r.cg - r.xw) / w.mac;
    const clt = cmw / (r.eta * r.Sh / w.S * (r.h.xac - r.cg) / w.mac);
    r.iw -= (clt / r.at + r.de * r.clc / r.aw) / RAD; r.it = 0; /* fuselage datum = tail datum */
  }

  /* washout needed on a swept tailless wing (Panknin) */
  if (less) {
    const l = w.taper;
    r.sw = w.sw4;
    r.need = w.AR > 3 && w.sw4 > 5 ? (r.clc * r.sm - af.cm) / (1.4e-5 * w.AR ** 1.43 * w.sw4) : null;
    r.cmNeed = r.clc * r.sm - af.cm;
    r.K1 = .25 * (3 + 2 * l + l * l) / (1 + l + l * l);
  }

  /* roll and spiral */
  r.eda = (d.kink ? lerp(d.dihedral, d.dih2, 1 - (d.kpos / 100) ** 1.5) : +d.dihedral) + { high: 2, mid: 0, low: -2 }[d.wpos] * (d.layout === 'conv' ? 1 : 0) + Math.max(0, w.sw4) * r.clc * 2 / clamp(w.AR, 4, 10); /* sweep acts like dihedral: vortex-lattice fit */
  r.B = r.lv > 0 ? r.lv / d.span * r.eda / r.clc : 0; /* spiral parameter: 5 is neutral, more is stable */

  /* control surfaces in mm and hinge load at top speed */
  const y0 = d.span / 2 * (.97 - d.ailS / 100), y1 = d.span / 2 * .97;
  r.ail = d.ailS > 0 ? { len: d.span / 2 * d.ailS / 100, ci: chordAt(d, Math.max(0, y0)) * d.ailC / 100, co: chordAt(d, y1) * d.ailC / 100, y0, y1 } : null;
  const defl = (ch, a) => ch * Math.sin(a * RAD), T = M.thr;
  r.thr = { ail: r.ail ? defl((r.ail.ci + r.ail.co) / 2, T[0]) : 0, el: r.h ? defl((isV ? d.vroot + d.vtip : d.hroot + d.htip) / 2 * d.elC / 100, T[1]) : r.ail ? defl((r.ail.ci + r.ail.co) / 2, T[1]) : 0, rud: !isV && r.fp && T[2] ? defl((d.froot + d.ftip) / 2 * d.rudC / 100, T[2]) : 0 };
  const srf = [r.ail && [(r.ail.ci + r.ail.co) / 20, r.ail.len / 10], r.h && [(isV ? d.vroot + d.vtip : d.hroot + d.htip) / 20 * d.elC / 100, (isV ? d.vlen : d.hspan) / 10]].filter(Boolean);
  r.servo = Math.max(...srf.map(([C, L]) => servoTorque(C, L, Math.max(r.vmax, r.vc * 1.5) * 3.6, 25, 45)), 0);

  balance(d, r);
  score(d, r);
  return r;
}
/* kg·cm. chord and length in cm, speed km/h */
const servoTorque = (C, L, kmh, s1, s2) => 8.5e-6 * C * C * (kmh / 1.609) ** 2 * L * Math.sin(s1 * RAD) * Math.tan(s1 * RAD) / Math.tan(s2 * RAD) * .072;

/* usual stability margin in % MAC for this kind of plane */
const smRange = d => d.mission === 'threeD' ? [2, 8] : tailless(d) ? [5, 12] : d.layout === 'canard' ? [10, 20] : [5, 15];
/* largest single rear propeller (inches) that turns between twin booms */
const maxProp = d => { const y = boomY(d); return y && d.mount === 'rear' && +d.motors === 1 ? (2 * y - d.boomd - 20) / 25.4 : 99; };

/* Mass table. Anything the user typed in d.bal wins over the estimate */
const PARTS = ['motor', 'esc', 'battery', 'radio', 'payload', 'fuse', 'wing', 'tail'];
function balance(d, r) {
  const u = d.bal || {}, on = d.pmode !== 'none', end = podEnd(d), te = tailEnd(d), m = {}, x = {};
  m.motor = on ? r.p.Pe / 2.4 + 2 + d.motors * .12 * d.pdia ** 2 * (d.pmode === 'prop') : 0; m.esc = on ? 3 + r.p.I * 1.2 : 0;
  m.battery = on ? d.cells * d.cap * .027 + 3 : clamp(d.auw * .07, 10, 90);
  m.radio = clamp(d.auw * .07, 7, 260); m.payload = 0;
  const gear = PARTS.slice(0, 5).reduce((s, k) => s + (u[k]?.m ?? m[k]), 0), st = Math.max(0, d.auw - gear);
  r.struct = st / d.auw;
  const sp = r.less ? [.2, .75, .05] : d.layout === 'canard' ? [.26, .66, .08] : [.38, .51, .11];
  m.fuse = st * sp[0]; m.wing = st * sp[1]; m.tail = st * sp[2];
  const rear = d.mount === 'rear';
  x.motor = rear ? (d.layout === 'conv' && d.body !== 'twin' ? r.w.xle + r.w.mac : end) : -d.nose + 15;
  x.esc = rear ? x.motor - .3 * d.root : -d.nose * .65; x.radio = .25 * d.root; x.payload = 0;
  x.fuse = lerp(-d.nose, te, d.layout === 'canard' ? .62 : d.body === 'std' || d.layout !== 'conv' ? .36 : d.body === 'twin' ? .36 : .3); x.wing = r.w.xle + .42 * r.w.mac;
  x.tail = r.h ? r.h.xle + .45 * r.h.mac : r.fp ? r.fp.xac : r.w.xac;
  const parts = PARTS.map(k => ({ k, m: u[k]?.m ?? m[k], x: u[k]?.x ?? x[k], um: u[k]?.m != null, ux: u[k]?.x != null }));
  const bat = parts[2], rest = parts.filter(p => p !== bat), mr = rest.reduce((s, p) => s + p.m, 0), mx = rest.reduce((s, p) => s + p.m * p.x, 0);
  r.total = mr + bat.m;
  r.batX = bat.m ? (r.cg * r.total - mx) / bat.m : 0;
  r.batMin = -d.nose + 20; r.batMax = Math.max(d.root * .9, 0);
  r.batOk = r.batX >= r.batMin && r.batX <= r.batMax;
  if (!bat.ux) bat.x = clamp(r.batX, r.batMin, r.batMax);
  r.parts = parts;
  r.cgReal = (mx + bat.m * bat.x) / r.total;
  r.smReal = (r.np - r.cgReal) / r.w.mac;
  /* ballast at the nose, or behind if nose heavy, to land on the target */
  const at = r.cgReal > r.cg ? -d.nose + 10 : te - 10;
  r.ballast = Math.abs(r.cgReal - r.cg) < 2 ? 0 : r.total * (r.cgReal - r.cg) / (r.cg - at);
  r.ballastNose = r.cgReal > r.cg;
}

/* 0..100 character scores */
function score(d, r) {
  const up = (v, a, b) => clamp((v - a) / (b - a), 0, 1) * 100, k = 3.6, vs = r.vs * k, vm = (r.vmax || r.vc * 1.3) * k;
  const s = r.s = {};
  const vhs = r.less ? 45 : d.layout === 'canard' ? 65 : up(r.Vh, .2, .6), vvs = up(r.Vv, r.less ? .003 : .01, r.less ? .02 : .04);
  s.stab = .4 * up(r.sm, .0, .13) + .2 * vhs + .2 * vvs + .2 * up(r.eda, -1, 6);
  const roll = r.ail ? up(d.ailS * d.ailC / r.w.AR, 60, 330) : 8;
  s.agile = .4 * roll + .25 * (100 - up(r.sm, .02, .18)) + .2 * up(r.tw, .3, 1.5) + .15 * (100 - up(r.eda, 0, 8));
  s.slow = 100 - up(vs, 14, 48);
  s.speed = up(vm, 35, 170);
  s.glide = up(r.ld, 5, 20);
  s.wind = clamp(.75 * up(r.vc * k, 25, 75) + .25 * up(d.auw, 300, 2500), 0, 100);
  let e = .42 * s.slow + .4 * s.stab + .18 * (100 - s.agile) + 12;
  if (r.less) e -= 14; if (d.layout === 'canard') e -= 18; if (r.wcl > 9.5) e -= 10; if (d.wpos === 'low' && d.layout === 'conv') e -= 7;
  if (r.w.taper < .5 && !r.less) e -= 7; if (r.w.AR > 11) e -= 5; if (r.sm < .04) e -= 25; if (r.isV) e -= 7; if (d.mount === 'rear' && r.p.T0) e -= 4;
  if (r.p.T0 && r.tw < .35) e -= 15; if (!r.batOk) e -= 4; if (!r.ail && r.eda < 5) e -= 25;
  if (r.p.T0 && r.vmax < 1.25 * r.vs) e -= 40;
  s.easy = clamp(e, 0, 100);
}

/* ---- automatic sizing ---- */
const CAPS = [300, 450, 650, 850, 1000, 1300, 1500, 1800, 2200, 2700, 3300, 4000, 5000, 6000, 8000, 10000, 12000, 16000, 22000];
/* mission numbers adjusted when the user picks another layout */
function targets(mission, layout) {
  const m = { ...MISSIONS[mission] };
  if (layout === m.layout) return m;
  const src = { conv: 'sport', wing: 'fpvwing', delta: 'delta', canard: 'canard' }[layout], b = MISSIONS[src];
  for (const k of ['vh', 'vv', 'sm', 'af', 'sw', 'fin', 'tail', 'arm', 'tr', 'dih', 'el', 'ail', 'mount']) m[k] = b[k];
  m.AR = layout === 'wing' ? Math.min(m.AR, 7) : layout === 'delta' ? 2.1 : m.AR;
  m.wpos = b.wpos; m.body = 'std'; m.bw = Math.max(m.bw, .055); m.layout = layout; m.flaps = 0; m.wo = 0;
  return m;
}
/* o holds the choices to keep: layout, tail, fin, body, mount, gear, motors, pmode */
function autosize(mission, span, o = {}) {
  const m = targets(mission, o.layout || 'conv'), lay = m.layout, S = span * span / m.AR;
  const root = r5(2 * S / (span * (1 + m.tr))), tip = r5(root * m.tr), less = lay === 'wing' || lay === 'delta';
  const d = {
    mission, layout: lay, tail: o.tail || m.tail || 'conv', fin: o.fin || m.fin || 'winglets',
    span, root, tip, sweep: 0, dihedral: m.dih, washout: m.wo || 0, airfoil: m.af, wpos: m.wpos,
    kink: false, kpos: 55, kchord: r5(lerp(root, tip, .4)), ksweep: 0, dih2: Math.max(m.dih, 8),
    hspan: 400, hroot: 120, htip: 100, hsweep: 20, tailx: 600, canx: 350,
    fheight: 150, froot: 120, ftip: 80, fsweep: 40, vlen: 220, vroot: 120, vtip: 90, vsweep: 30, vang: 38,
    nose: 200, fw: Math.max(30, r5(span * m.bw)), fh: Math.max(30, r5(span * m.bw * 1.2)), body: lay === 'conv' ? o.body || m.body : 'std',
    boomd: Math.max(5, Math.round(span * .008)), boomgap: 300, podx: r5(root * 1.25),
    sm: m.sm, auw: 1000, pmode: o.pmode === 'none' ? 'none' : 'prop', mount: o.mount || m.mount || 'front', motors: +o.motors || 1, cells: 3, cap: 2200, kv: 1000, pdia: 9, ppitch: 6, thrust: 1000, vex: 100,
    clm: 1, tmeas: 0, ailC: m.ail[0], ailS: m.ail[1], elC: m.el || 30, rudC: 35, flaps: m.flaps || 0, gear: +(o.gear ?? m.gear ?? 0), bal: {}
  };
  if (lay === 'delta') d.sweep = r5(root - tip);
  else if (m.sw) d.sweep = Math.max(0, r5(Math.tan(m.sw * RAD) * span / 2 + .25 * (root - tip)));
  else d.sweep = r5((root - tip) * (d.mission === 'warbird' ? .4 : .35));
  d.ksweep = r5(d.sweep * .4);
  d.clm = safeClm(d); fit(d); if (d.body === 'twin') d.podx = r5(root * 1.15);
  d.auw = Math.max(30, Math.round(m.wcl * 1000 * (S / 1e6) ** 1.5 / 10) * 10);
  d.nose = r5(less ? (lay === 'delta' ? root * .12 : root * .5) : lay === 'canard' ? 0 : root * (d.body === 'pod' ? 1.35 : 1.05));
  if (d.mount === 'rear' && lay === 'conv') d.nose = r5(root * 1.35);
  sizeTail(d, m);
  if (lay === 'canard') d.nose = r5(d.canx + d.hroot * .7);
  sizePower(d, m);
  if (less) { const r = analyse(d); if (r.need != null) d.washout = clamp(Math.round(r.need * 2) / 2, 0, 8); }
  return trimNose(d);
}
/* make the battery land inside the fuselage by moving the nose */
function trimNose(d) {
  if (d.layout === 'canard') return d;
  for (let i = 0; i < 40; i++) { const r = analyse(d); if (r.batX >= r.batMin + 10) break; d.nose = r5(d.nose + d.span * .01 + 3); }
  for (let i = 0; i < 30 && d.nose > d.root * .7; i++) { const r = analyse(d); if (r.batX <= d.root * .25) break; d.nose = r5(d.nose - d.span * .01 - 3); }
  return d;
}
/* Resize tail, canard and fins for the current wing */
/* Combinations that cannot be built: an upright V has nothing to stand on between two booms */
function fit(d) { if (d.layout !== 'conv') d.body = 'std'; else if (d.body === 'twin' && d.tail === 'v') d.tail = 'inv'; return d; }
/* Swap tail or fuselage type but keep the tail volumes and tail arm the plane has now */
function swapTail(d, change) {
  const r = analyse(d), m = targets(d.mission, d.layout), had = d.layout === 'conv'; change(d); fit(d);
  const keep = had && r.Vh > .1 && r.Vv > .005 && r.larm > .5; if (keep) { m.vh = r.Vh; m.vv = r.Vv; m.arm = r.larm; }
  d.podx = r5(d.root * (d.body === 'twin' ? 1.15 : 1.25)); sizeTail(d, m);
  if (d.pmode === 'prop' && d.pdia > maxProp(d)) sizePower(d); return d;
}
function sizeTail(d, m = targets(d.mission, d.layout)) {
  const w = plan(wingSegs(d)), S = w.S, c = w.mac, b = d.span;
  if (d.layout === 'conv') {
    const lh = m.arm * c, Sh = m.vh * S * c / lh, at = q => { d.tailx = r5(w.xac + lh - plan(q).xac); };
    let lv = lh; /* fin arm is measured from the balance point, which moves with the tail, so go round a few times */
    for (let i = 0; i < 4; i++) {
      const Sv = m.vv * S * b / lv;
      if (isVee(d)) {
        const St = Sh + Sv, g = Math.atan(Math.sqrt(Sv / Sh)); d.vang = Math.round(clamp(g / RAD, 15, 65));
        const mid = Math.sqrt(St / 5.2); d.vroot = r5(mid * 1.15); d.vtip = r5(mid * .85); d.vsweep = r5(mid * .3);
        d.vlen = r5(St / (d.vroot + d.vtip)); at(trap(d.vlen, d.vroot, d.vtip, d.vsweep, 0));
      } else {
        const mid = Math.sqrt(Sh / 4.2); d.hroot = r5(mid * 1.12); d.htip = r5(mid * .88); d.hsweep = r5(mid * .2);
        d.hspan = r5(2 * Sh / (d.hroot + d.htip)); at(trap(d.hspan / 2, d.hroot, d.htip, d.hsweep, 0));
        d.boomgap = r5(d.hspan * .84);
        const T = d.tail === 't', n = d.tail === 'h' || d.body === 'twin' ? 2 : 1, tt = T ? .85 : .65, fm = Math.sqrt(Sv / n / (T ? 1.25 : 1.35));
        d.froot = r5(2 * fm / (1 + tt)); d.ftip = r5(d.froot * tt); d.fsweep = r5(d.froot * (T ? .25 : .4));
        if (T) d.ftip = Math.max(d.ftip, r5(d.hroot * .9));
        d.fheight = Math.max(20, r5(2 * Sv / n / (d.froot + d.ftip)));
      }
      const q = analyse(d).lv; if (q > .2 * lh) lv = q;
    }
  } else {
    if (d.layout === 'canard') {
      const Sc = m.vh * S, bc = Math.sqrt(Sc * 6), mid = Sc / bc; d.hspan = r5(bc); d.hroot = r5(mid * 1.1); d.htip = r5(mid * .9); d.hsweep = r5(mid * .15);
      const p = plan(trap(d.hspan / 2, d.hroot, d.htip, d.hsweep, 0)); d.canx = r5(p.xac + m.arm * c - w.xac);
    }
    if (d.fin === 'none') return d;
    const n = d.fin === 'center' ? 1 : 2, base = d.fin === 'winglets' ? d.tip * .95 : d.fin === 'center' ? d.root * .42 : d.root * .4;
    d.froot = r5(base); d.ftip = r5(base * .55); d.fsweep = r5(base * .42); d.fheight = r5(b * .1);
    for (let i = 0; i < 60; i++) { const r = analyse(d); if (r.Vv >= m.vv || d.fheight >= b * (n === 1 ? .3 : .17)) break; d.fheight += 5; }
  }
  return d;
}
/* Pick battery, propeller, kv for the weight and the thrust this kind of model needs */
function sizePower(d, m = targets(d.mission, d.layout)) {
  if (d.pmode === 'none') return d;
  d.pmode = 'prop';
  const W = d.auw, n = +d.motors; d.cells = W < 120 ? 1 : W < 350 ? 2 : W < 1900 ? 3 : W < 3500 ? 4 : W < 9000 ? 6 : 12;
  const T = m.tw * W / 1000 * GR / n, r = analyse(d);
  let dia = clamp(1.85 * (W * m.tw / n) ** .25 * (d.mount === 'rear' ? .9 : 1), 3, 22);
  if (d.layout === 'delta') dia *= .85;
  dia = Math.max(3, Math.min(dia, maxProp(d)));
  dia = maxProp(d) < 99 ? Math.floor(dia * 2) / 2 : dia < 8 ? Math.round(dia * 2) / 2 : Math.round(dia);
  const D = dia * .0254; let pitch = dia * m.pd, rs;
  for (let i = 0; i < 20; i++) {
    const ct = propCt(pitch / dia); rs = Math.sqrt(T / (ct * RHO * D ** 4));
    if (rs * pitch * .0254 > 2.3 * r.vs || pitch / dia >= .9) break; pitch += .05 * dia;
  }
  d.pdia = dia; d.ppitch = Math.round(pitch * 2) / 2;
  d.kv = Math.max(100, Math.round(rs * 60 / (.78 * d.cells * 3.7) / 10) * 10);
  const p = prop(d), want = p.I * .5 * 15 / 60 / .8 * 1000, maxCap = W * .2 / (d.cells * .027);
  d.cap = CAPS.reduce((a, c) => Math.abs(c - Math.min(want, maxCap)) < Math.abs(a - Math.min(want, maxCap)) ? c : a);
  while (p.I / (d.cap / 1000) > 28 && CAPS.indexOf(d.cap) < CAPS.length - 1) d.cap = CAPS[CAPS.indexOf(d.cap) + 1];
  return d;
}

/* Move the nose until the battery fits. If that is not enough, add ballast in the payload row */
function fixBattery(d) {
  const st = Math.max(5, r5(d.span * .01)), n0 = d.nose;
  for (let i = 0; i < 60; i++) { const q = analyse(d); if (q.batX < q.batMin + 5 && d.nose < d.span * .6) d.nose += st; else if (q.batX > q.batMax - 5 && d.nose > Math.max(60, d.layout === 'canard' ? d.canx : 0)) d.nose = Math.max(20, d.nose - st); else break; }
  let q = analyse(d); if (q.batOk) return;
  d.nose = n0; q = analyse(d);
  const old = d.bal.payload || {}, front = q.batX < q.batMin, at = Math.round(front ? 10 - d.nose : tailEnd(d) - 10);
  let m = 0;
  for (let i = 0; i < 40; i++) { q = analyse(d); if (q.batOk) break; const add = Math.max(1, Math.ceil(Math.abs(q.ballast) * 1.03)); m += add; d.auw += add; d.bal = { ...d.bal, payload: { m: (old.m || 0) + m, x: at } }; }
}

/* ---- advice rules: [id, severity, values, fix, wiki page]. severity: bad, warn, good, info ---- */
function advise(d, r) {
  const out = [], M = targets(d.mission, d.layout), k = 3.6;
  const add = (id, sev, v = {}, fix = null, wiki = '') => out.push({ id, sev, v, fix, wiki });
  const tail = x => sizeTail(x), threeD = d.mission === 'threeD' && !r.safe;
  /* pitch */
  if (d.sm < 3 && !threeD) add('smNeg', 'bad', { sm: d.sm }, x => { x.sm = M.sm; }, 'cg');
  else if (d.sm < (d.layout === 'canard' ? 8 : threeD ? 2 : 5)) add('smLow', 'warn', { sm: d.sm }, x => { x.sm = M.sm; }, 'cg');
  else if (d.sm > r.smR[1] + 3) add('smHigh', 'warn', { sm: d.sm }, x => { x.sm = M.sm; }, 'cg');
  else add('smOk', 'good', { sm: d.sm }, null, 'cg');
  if (d.layout === 'conv') {
    if (r.Vh < .3) add('vhLow', 'bad', { v: r.Vh }, tail, 'htail');
    else if (r.Vh < .4 && !r.safe) add('vhLowish', 'warn', { v: r.Vh }, tail, 'htail');
    else if (r.Vh > .9) add('vhHigh', 'warn', { v: r.Vh }, tail, 'htail');
    else add('vhOk', 'good', { v: r.Vh }, null, 'htail');
    if (r.larm < 1.9) add('armShort', 'warn', { v: r.larm }, tail, 'htail');
  }
  if (d.pmode === 'prop' && d.pdia > maxProp(d) + .01) add('propBoom', 'bad', { v: Math.max(0, maxProp(d)), d: d.pdia }, x => { if (!isVee(x) && x.tail !== 'h') x.boomgap = Math.min(x.hspan, r5(x.pdia * 25.4 + x.boomd + 25)); if (x.pdia > maxProp(x)) sizePower(x); }, 'fusetypes');
  if (d.layout === 'conv' && d.tail === 'inv' && d.body !== 'twin') add('invLow', 'info', { z: d.vlen * Math.sin(d.vang * RAD) }, null, 'fusetypes');
  /* yaw */
  const lo = r.safe ? .0195 : r.less ? .01 : r.w.AR > 9 ? .015 : .022;
  if (r.Vv < lo * .6) add('vvBad', 'bad', { v: r.Vv }, d.fin === 'none' && d.layout !== 'conv' ? x => { x.fin = 'winglets'; sizeTail(x); } : tail, 'vtail');
  else if (r.Vv < lo) add('vvLow', 'warn', { v: r.Vv }, tail, 'vtail');
  else if (r.Vv > .085) add('vvHigh', 'warn', { v: r.Vv }, tail, 'vtail');
  else add('vvOk', 'good', { v: r.Vv }, null, 'vtail');
  /* lift */
  const vs = r.vs * k;
  if (r.wcl > 14) add('heavy', 'bad', { v: r.wcl }, x => { x.auw = Math.max(30, Math.round(M.wcl * 1000 * (r.w.S / 1e6) ** 1.5 / 10) * 10); }, 'loading');
  else if (r.wcl > 10.5) add('heavyish', 'warn', { v: r.wcl }, null, 'loading');
  else if (r.wcl < 3) add('light', 'info', { v: r.wcl }, null, 'loading');
  if (vs > 45) add('stallFast', 'warn', { vs: r.vs }, null, 'loading');
  if (r.struct < .28) add('noStruct', 'bad', { v: r.struct * 100 }, x => { for (let i = 0; i < 12; i++) { const q = analyse(x), g = q.total - q.struct * x.auw; if (q.struct >= .4) break; x.auw = Math.ceil(g / .55 / 10) * 10; } }, 'balance');
  else if (r.struct < .36) add('tightStruct', 'warn', { v: r.struct * 100 }, null, 'balance');
  /* balance */
  if (Math.abs(r.total - d.auw) > d.auw * .08) add('massOff', 'warn', { a: r.total, b: d.auw }, x => { x.auw = Math.round(r.total); }, 'balance');
  if (!r.safe && !r.batOk && !(d.bal.battery?.x != null)) add(r.batX < r.batMin ? 'batFwd' : 'batAft', 'warn', { x: r.batX, need: r.batX < r.batMin ? r.batMin - r.batX : r.batX - r.batMax, g: Math.abs(r.ballast) },
    x => { fixBattery(x); }, 'balance');
  else if (r.smReal < .02 && Object.keys(d.bal).length) add('realTail', 'bad', { v: r.smReal * 100 }, r.safe ? null : x => { x.bal = { ...x.bal }; if (x.bal.battery) x.bal.battery = { ...x.bal.battery, x: undefined }; }, 'balance');
  else if (r.batOk) add('batOk', 'good', { x: d.bal.battery?.x ?? r.batX }, null, 'balance');
  /* planform */
  if (r.w.AR > 14) add('arHigh', 'warn', { v: r.w.AR }, null, 'wing');
  else if (r.w.AR < 4 && d.layout !== 'delta') add('arLow', 'info', { v: r.w.AR }, null, 'wing');
  if (r.w.taper < .45 && d.layout !== 'delta') add('taper', d.washout >= 2 ? 'info' : 'warn', { v: r.w.taper }, x => { x.washout = Math.max(+x.washout, 2); x.tip = r5(x.root * .5); }, 'angles');
  if (r.reTip < 45e3 && d.layout !== 'delta') add('reTip', d.auw < 250 ? 'info' : 'warn', { v: r.reTip }, null, 'reynolds');
  if (d.washout < 0) add('washin', 'bad', { v: -d.washout }, x => { x.washout = 1; }, 'angles');
  /* roll */
  if (!r.ail) {
    if (r.less) add('noElevon', 'bad', {}, x => { x.ailS = M.ail[1]; x.ailC = M.ail[0]; }, 'controls');
    else if (r.Vv * r.B < .1) add('noAil', 'bad', { v: r.Vv * r.B }, x => { for (let i = 0; i < 12; i++) { const q = analyse(x); if (q.Vv * q.B >= .13) break; if (x.dihedral < 9) x.dihedral = +x.dihedral + 1; else { sizeTail(x, { ...M, vh: Math.max(q.Vh, .3), vv: Math.min(.08, q.Vv * 1.15), arm: Math.max(q.larm, 2) }); } } }, 'angles');
    else add('noAilOk', 'info', {}, null, 'angles');
  } else if (d.dihedral > 8 && !d.kink) add('dihHigh', 'warn', { v: d.dihedral }, x => { x.dihedral = 3; }, 'angles');
  else if (r.eda < -.5 && !threeD && !r.less) add('dihLow', 'warn', { v: r.eda }, x => { x.dihedral = x.wpos === 'low' ? 4 : 2; }, 'angles');
  if (r.eda > 7 && r.Vv < .025 && d.layout === 'conv') add('dutch', 'warn', {}, tail, 'trouble');
  /* airfoil */
  const af = AIRFOILS[d.airfoil];
  if (r.less) {
    if (d.layout === 'wing' && r.w.sw4 < 8 && af.cm < .02) add('plankFoil', 'bad', {}, x => { x.airfoil = 'plank'; }, 'flyingwing');
    else if (af.cm < -.03) add('wingFoil', 'bad', { cm: af.cm }, x => { x.airfoil = 'mh45'; const q = analyse(x); if (q.need != null) x.washout = clamp(Math.round(q.need * 2) / 2, 0, 8); }, 'flyingwing');
    if (r.need != null) {
      const diff = r.need - d.washout;
      if (Math.abs(diff) > 1.6) add(diff > 0 ? 'twistLow' : 'twistHigh', 'warn', { need: Math.max(0, r.need), have: d.washout }, r.need <= 9 ? x => { x.washout = clamp(Math.round(r.need * 2) / 2, 0, 8); } : x => { x.airfoil = 'mh45'; x.sm = 7; const q = analyse(x); x.washout = clamp(Math.round(q.need * 2) / 2, 0, 8); }, 'flyingwing');
      else add('twistOk', 'good', { need: Math.max(0, r.need) }, null, 'flyingwing');
    }
    add('elevon', 'info', {}, null, d.layout === 'delta' ? 'delta' : 'flyingwing');
  } else {
    if (af.rx) add('reflexTail', 'info', {}, x => { x.airfoil = 'n2412'; }, 'airfoils');
    if (d.airfoil === 'e423' && r.wcl > 5 && !(d.mission === 'bush')) add('highLift', 'info', {}, null, 'airfoils');
    if ((d.airfoil === 'flat') && d.auw > 900) add('flatHeavy', 'warn', {}, x => { x.airfoil = 'clarky'; }, 'airfoils');
    if (d.airfoil === 'n0012' && d.mission === 'trainer') add('symTrainer', 'info', {}, x => { x.airfoil = 'clarky'; }, 'airfoils');
  }
  /* tail types */
  if (r.isV) {
    if (d.vang < 28 || d.vang > 52) add('vAng', 'warn', { v: d.vang }, tail, 'vtails');
    add(d.tail === 'inv' ? 'invInfo' : 'vInfo', 'info', { h: r.Sh / 1e4, v: r.Sv / 1e4 }, null, 'vtails');
  }
  if (d.layout === 'conv' && d.tail === 't') add('tInfo', 'info', {}, null, 'tailtypes');
  if (d.layout === 'canard') add(r.cratio < 1.1 ? 'canardBad' : 'canardOk', r.cratio < 1.1 ? 'bad' : 'good', { v: r.cratio }, r.cratio < 1.1 ? x => { for (let i = 0; i < 30; i++) { const q = analyse(x); if (q.cratio >= 1.15) break; x.sm++; } } : null, 'canard');
  /* power */
  if (d.pmode === 'none') add('noMotor', 'info', { ld: r.ld, sink: r.sink }, null, 'loading');
  else {
    const pw = x => sizePower(x);
    if (!r.vmax || r.vmax < 1.25 * r.vs) add('noFly', 'bad', { vm: r.vmax, vs: r.vs }, pw, 'power');
    else if (r.p.vp < 1.8 * r.vs) add('pitchLow', 'warn', { vp: r.p.vp, vs: r.vs }, pw, 'power');
    if (r.tw < .3) add('twLow', 'bad', { v: r.tw }, pw, 'power');
    else if (r.tw < .5 && M.tw > .55) add('twLowish', 'warn', { v: r.tw }, pw, 'power');
    else if (r.tw > 1.15) add('twHover', 'info', { v: r.tw }, null, 'power');
    else if (r.vmax >= 1.25 * r.vs) add('twOk', 'good', { v: r.tw }, null, 'power');
    if (r.crate > 35) add('cRate', 'warn', { v: r.crate, i: r.p.I }, pw, 'battery');
    if (d.pmode === 'prop' && d.ppitch / d.pdia > .95) add('propStall', 'info', {}, null, 'power');
    if (r.tMix < 4) add('short', 'warn', { v: r.tMix }, x => { for (const c of CAPS) if (c > x.cap && analyse(x).tMix < 5) x.cap = c; }, 'battery');
    if (d.auw > 1500 && d.cells < 3) add('lowVolt', 'info', {}, pw, 'battery');
  }
  if (r.ail && !threeD && !r.less) add(r.B > 5 ? 'spiralOk' : 'spiral', r.B > 5 ? 'good' : 'info', { v: r.B }, null, 'angles');
  if (d.auw >= 250) add('rules', 'info', { w: d.auw }, null, 'firstflight');
  const ord = { bad: 0, warn: 1, info: 2, good: 3 };
  return out.filter(n => !r.safe || SAFE_NOTES.has(n.id)).sort((a, b) => ord[a.sev] - ord[b.sev]);
}
