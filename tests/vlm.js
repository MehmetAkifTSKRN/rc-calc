/* Independent check: a 3D horseshoe vortex-lattice solver. Not used by the site.
   surfaces: list of {a:[x,y,z], b:[x,y,z], ca, cb, ta, tb} panels (quarter-turn mesh), mirrored in y; t = twist in degrees (nose up). */
function vlm(surfs, Sref, cref, xref, alphaDeg, nc = 6, ns = 14) {
  const V = [], sub = (a, b) => a.map((v, i) => v - b[i]), cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  for (const s of surfs) for (const q of s.one ? [1] : [1, -1]) for (let j = 0; j < ns; j++) {
    const e = k => s.cos === false ? k / ns : (1 - Math.cos(Math.PI * k / ns)) / 2, at = (t, u) => { const c = s.ca + (s.cb - s.ca) * t; return [s.a[0] + (s.b[0] - s.a[0]) * t + u * c, q * (s.a[1] + (s.b[1] - s.a[1]) * t), s.a[2] + (s.b[2] - s.a[2]) * t]; };
    let t0 = e(j), t1 = e(j + 1); if (q < 0) [t0, t1] = [t1, t0]; const tm = (t0 + t1) / 2;
    for (let i = 0; i < nc; i++) {
      const A = at(t0, (i + .25) / nc), B = at(t1, (i + .25) / nc), C = at(tm, (i + .75) / nc);
      const sp = sub(at(t1, 0), at(t0, 0)); let n = [0, -sp[2], sp[1]]; const l = Math.hypot(...n); n = n.map(v => v / l);
      const tw = ((s.ta || 0) + ((s.tb || 0) - (s.ta || 0)) * tm) * Math.PI / 180;
      V.push({ A, B, C, n: [Math.sin(tw), n[1] * Math.cos(tw), n[2] * Math.cos(tw)], id: s.id });
    }
  }
  const seg = (p, a, b) => { const r1 = sub(p, a), r2 = sub(p, b), c = cr(r1, r2), d = dot(c, c), l1 = Math.hypot(...r1), l2 = Math.hypot(...r2); if (d < 1e-9 * l1 * l2) return [0, 0, 0]; const k = dot(sub(b, a), r1.map((v, i) => v / l1 - r2[i] / l2)) / d / 4 / Math.PI; return c.map(v => v * k); };
  const semi = (p, a) => { const r = sub(p, a), l = Math.hypot(...r), d = r[1] ** 2 + r[2] ** 2; if (d < 1e-6) return [0, 0, 0]; const k = (1 + r[0] / l) / d / 4 / Math.PI; return [0, -r[2] * k, r[1] * k]; }; /* leg from a to +x infinity */
  const ind = (p, v) => { const a = semi(p, v.A), b = semi(p, v.B), s = seg(p, v.A, v.B); return [0, 1, 2].map(i => s[i] - a[i] + b[i]); };
  const N = V.length, al = alphaDeg * Math.PI / 180, U = [Math.cos(al), 0, Math.sin(al)];
  const M = V.map(v => { const r = V.map(w => dot(ind(v.C, w), v.n)); r.push(-dot(U, v.n)); return r; });
  for (let i = 0; i < N; i++) { let p = i; for (let k = i + 1; k < N; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k; [M[i], M[p]] = [M[p], M[i]]; for (let k = i + 1; k < N; k++) { const f = M[k][i] / M[i][i]; if (f) for (let j = i; j <= N; j++) M[k][j] -= f * M[i][j]; } }
  const G = Array(N); for (let i = N - 1; i >= 0; i--) { let s = M[i][N]; for (let j = i + 1; j < N; j++) s -= M[i][j] * G[j]; G[i] = s / M[i][i]; }
  let L = 0, m = 0, Y = {}; V.forEach((v, i) => { const F = cr(U, sub(v.B, v.A)).map(q => q * G[i]), lz = F[2] * 2 / Sref; L += lz; m -= lz * ((v.A[0] + v.B[0]) / 2 - xref) / cref; Y[v.id] = (Y[v.id] || 0) + lz; });
  return { CL: L, Cm: m, by: Y };
}
/* neutral point, lift slope from two angles */
function vlmNP(surfs, S, c, x, nc, ns) { const a = vlm(surfs, S, c, x, 0, nc, ns), b = vlm(surfs, S, c, x, 3, nc, ns), k = 3 * Math.PI / 180; return { np: x - (b.Cm - a.Cm) / (b.CL - a.CL) * c, a: (b.CL - a.CL) / k, Cm0: a.Cm - a.CL * (b.Cm - a.Cm) / (b.CL - a.CL), raw: b }; }
/* turn a design into vortex-lattice surfaces */
function vlmSurfs(d, twist = false) {
  const o = [], segs = wingSegs(d), h = d.span / 2, w = twist ? d.washout : 0;
  for (const s of segs) o.push({ id: 'wing', a: [s.x0, s.y0, wingZ(d, s.y0)], b: [s.x1, s.y1, wingZ(d, s.y1)], ca: s.c0, cb: s.c1, ta: -w * s.y0 / h, tb: -w * s.y1 / h });
  for (const [a, b, c0, c1] of tailPanels(d)) if (Math.abs(a[1] - b[1]) > 1) { const f = a[1] > b[1]; o.push({ id: 'tail', a: f ? b : a, b: f ? a : b, ca: f ? c1 : c0, cb: f ? c0 : c1 }); }
  return o;
}
