/* Page logic: state, form, results, wiki, calculators */
{
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const KEY = 'rcplane.v1';
let store = {}; try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { store = {}; }
const S = { d: null, lang: 'en', units: 'm', full: false, tab: '3d', open: { gLay: true, gAuto: true }, saved: [], name: '', calc: {}, q: '', safe: true };
let back = [], fwd = [], R = null, view3 = null, lastPush = '';

/* ---- language, numbers and units ---- */
const L = () => S.lang === 'tr' ? 1 : 0, T = k => UI[k][L()], tt = (a, b) => S.lang === 'tr' ? b : a, imp = () => S.units === 'i';
const nf = (v, k = 0) => new Intl.NumberFormat(S.lang === 'tr' ? 'tr-TR' : 'en-GB', { minimumFractionDigits: k, maximumFractionDigits: k }).format(Object.is(Math.round(v * 10 ** k), -0) ? 0 : v);
/* kind: [metric unit, factor, decimals, imperial unit, factor, decimals] */
const K = {
  mm: ['mm', 1, 0, 'in', 1 / 25.4, 2], g: ['g', 1, 0, 'oz', 1 / 28.3495, 1], dm2: ['dm²', 1, 1, 'in²', 15.5, 0], cm2: ['cm²', 1, 0, 'in²', .155, 1], gdm2: ['g/dm²', 1, 1, 'oz/ft²', .3277, 1],
  ms: ['km/h', 3.6, 0, 'mph', 2.23694, 0], kmh: ['km/h', 1, 0, 'mph', .621371, 0], mps: ['m/s', 1, 1, 'ft/s', 3.28084, 1], m: ['m', 1, 0, 'ft', 3.28084, 0], kgm3: ['', 1, 1, '', 1, 1], kgcm: ['kg·cm', 1, 1, 'oz·in', 13.887, 0],
  '°': ['°', 1, 1, '°', 1, 1], '%': ['%', 1, 0, '%', 1, 0], in: ['in', 1, 1, 'in', 1, 1], S: ['S', 1, 0, 'S', 1, 0], mAh: ['mAh', 1, 0, 'mAh', 1, 0], min: ['min', 1, 1, 'min', 1, 1], kv: ['KV', 1, 0, 'KV', 1, 0], 'g-force': ['g', 1, 2, 'g', 1, 2]
};
const kk = k => { const a = K[k] || [k, 1, 0, k, 1, 0]; let [u, f, d] = imp() ? a.slice(3) : a; if (S.lang === 'tr') { u = { 'km/h': 'km/sa', min: 'dk', rpm: 'd/dk' }[u] || u; } return { u, f, d }; };
const fmt = (v, k, dec) => { if (!isFinite(v)) return '–'; const { u, f, d } = kk(k), n = nf(v * f, imp() ? d : dec ?? d); return u === '°' ? n + '°' : u === '%' ? tt(n + '%', '%' + n) : u ? n + ' ' + u : n; };
const H = [(v, k) => nf(v, k), v => fmt(v, 'ms'), v => fmt(v, 'g'), v => fmt(v, 'mm'), v => fmt(v, 'cm2')];

/* ---- fields: kind, min, max (number or function of d), step ---- */
const half = d => d.span / 2, F = {
  span: ['mm', 300, 4000, 10], root: ['mm', 40, d => Math.max(400, d.span * .9), 5], tip: ['mm', 10, d => Math.max(300, d.span * .6), 5], sweep: ['mm', 0, d => Math.max(100, d.span * .7), 5], dihedral: ['°', 0, 12, .5], washout: ['°', -2, 8, .5],
  kpos: ['%', 10, 90, 1], kchord: ['mm', 20, d => Math.max(300, d.span * .6), 5], ksweep: ['mm', 0, half, 5], dih2: ['°', 0, 20, .5],
  hspan: ['mm', 60, d => d.span * .8, 5], hroot: ['mm', 20, d => d.span * .3, 5], htip: ['mm', 10, d => d.span * .3, 5], hsweep: ['mm', 0, d => d.span * .2, 5], tailx: ['mm', d => Math.round(d.root), d => d.span * 1.1, 5], canx: ['mm', 50, d => d.span * .8, 5],
  fheight: ['mm', 20, d => d.span * .35, 5], froot: ['mm', 20, d => d.span * .5, 5], ftip: ['mm', 10, d => d.span * .4, 5], fsweep: ['mm', 0, d => d.span * .25, 5],
  vlen: ['mm', 40, d => d.span * .4, 5], vroot: ['mm', 20, d => d.span * .25, 5], vtip: ['mm', 10, d => d.span * .25, 5], vsweep: ['mm', 0, d => d.span * .15, 5], vang: ['°', 15, 65, 1],
  boomd: ['mm', 3, 60, 1], boomgap: ['mm', 60, d => d.hspan, 5], podx: ['mm', d => d.root * .6, d => Math.max(d.root * 2, d.tailx * .9), 5],
  nose: ['mm', 0, d => d.span * .6, 5], fw: ['mm', 15, d => d.span * .2, 5], fh: ['mm', 15, d => d.span * .25, 5], auw: ['g', 30, d => Math.max(3000, d.auw * 2.5), 10], sm: ['%', 0, 25, 1],
  clm: ['', .3, 2, .05], tmeas: ['g', 0, d => Math.max(2000, d.auw * 2), 10],
  cells: ['S', 1, 12, 1], cap: ['mAh', 100, 16000, 50], kv: ['kv', 80, 6000, 10], pdia: ['in', 2, 24, .5], ppitch: ['in', 1, 16, .5], thrust: ['g', 50, 12000, 10], vex: ['kmh', 30, 400, 5],
  ailS: ['%', 0, 95, 1], ailC: ['%', 10, 45, 1], elC: ['%', 15, 60, 1], rudC: ['%', 15, 70, 1]
};
const SEL = ['layout', 'tail', 'fin', 'wpos', 'body', 'pmode', 'mount', 'motors', 'flaps', 'gear', 'kink', 'airfoil'];
const bound = (f, i, d) => typeof f[i] === 'function' ? Math.round(f[i](d)) : f[i];
const sane = (k, v) => { const f = F[k], lo = typeof f[1] === 'function' ? 10 : f[1], hi = f[0] === 'mm' ? 10000 : k === 'auw' || k === 'thrust' || k === 'tmeas' ? 60000 : f[2]; return clamp(v, lo, hi); };

const base = autosize('trainer', 1400);
/* names used by older saved designs */
const OLD = { vglider: 'glider', fpvwing: 'mapper', delta: 'sport', canard: 'mapper' };
/* accept only known keys of the right type from storage or pasted codes */
function clean(o) {
  if (!o || typeof o !== 'object') return null;
  const mission = OLD[o.mission] || o.mission; if (!Object.hasOwn(MISSION_T, mission)) return null;
  const d = { ...base, bal: {}, mission };
  for (const k in F) if (isFinite(o[k]) && o[k] !== null && o[k] !== '') d[k] = sane(k, +o[k]);
  for (const k of SEL) if (k === 'kink') d.kink = !!+o.kink; else if (k === 'airfoil' ? AIRFOILS[o[k]] : OPT[k][o[k]]) d[k] = o[k];
  if (o.boomd == null) d.boomd = Math.max(5, Math.round(d.span * .008)); if (o.boomgap == null) d.boomgap = r5(d.hspan * .84);
  if (o.podx == null) d.podx = r5(d.root * (d.body === 'twin' ? 1.15 : 1.25));
  fit(d); if (o.clm == null) d.clm = safeClm(d); if (o.tmeas == null) d.tmeas = 0;
  for (const k of PARTS) { const b = o.bal && o.bal[k]; if (b) { d.bal[k] = {}; for (const q of ['m', 'x']) if (typeof b[q] === 'number' && isFinite(b[q])) d.bal[k][q] = b[q]; if (!Object.keys(d.bal[k]).length) delete d.bal[k]; } }
  return d;
}
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify({ d: S.d, lang: S.lang, units: S.units, full: S.full, safe: S.safe, saved: S.saved, name: S.name })); return true; } catch { return false; } };

/* ---- changing the design ---- */
function push(tag) { if (tag && tag === lastPush) return; lastPush = tag || ''; back.push(JSON.stringify(S.d)); if (back.length > 100) back.shift(); fwd = []; }
function apply(fn, say) { push(); const r = fn(S.d); if (r && r.mission) S.d = r; form(); results(); if (say) toast(T('changed')); }
function hist(a, b) { if (!a.length) return; b.push(JSON.stringify(S.d)); S.d = JSON.parse(a.pop()); lastPush = ''; form(); results(); }
let tm; function toast(s) { $('toast').textContent = s; $('toast').classList.add('on'); clearTimeout(tm); tm = setTimeout(() => $('toast').classList.remove('on'), 2600); }

/* ---- form ---- */
const num = v => String(+(+v).toFixed(2));
/* the "?" mark. Its text and drawing live in help.js */
const tipName = k => FT[k]?.[L()] ?? RT[k]?.[L()] ?? TIPS[k][2 + L()];
const qm = k => TIPS[k] ? `<button type="button" class="qm" data-tip="${k}" aria-label="${T('help')}: ${tipName(k)}">?</button>` : '';
function fld(k, o = {}) {
  const f = F[k], id = o.id || 'f-' + k, t = FT[k], { u, f: q } = kk(f[0]), d = S.d, mn = bound(f, 1, d), mx = bound(f, 2, d), st = imp() && q !== 1 ? 'any' : f[3];
  return `<div class="fld"><div class="lb"><label for="${id}">${t[L()]}</label>${qm(k)}</div><div class="n"><input type="number" id="${id}" data-k="${k}" step="any" inputmode="decimal" value="${num(d[k] * q)}"><span>${u}</span></div><input type="range" id="${id}-r" data-k="${k}" min="${mn * q}" max="${mx * q}" step="${st}" value="${d[k] * q}" aria-label="${t[L()]}"></div>`;
}
function sel(k, id = 'f-' + k) {
  const t = FT[k], src = k === 'mission' ? MISSION_T : k === 'airfoil' ? Object.fromEntries(Object.entries(AIRFOILS).map(([a, b]) => [a, [b.name, { plank: 'Güçlü refleks (plank)', flat: 'Düz levha', curved: 'Kavisli levha', kfm: 'KFm2 (basamaklı)', mh45: 'MH 45 (refleks)', mh60: 'MH 60 (refleks)' }[a] || b.name]])) : OPT[k];
  const v = k === 'kink' ? +S.d.kink : S.d[k];
  return `<div class="fld sel"><div class="lb"><label for="${id}">${t[L()]}</label>${qm(k)}</div><select id="${id}" data-s="${k}">${Object.entries(src).map(([a, b]) => `<option value="${a}"${String(v) === a ? ' selected' : ''}>${b[L()]}</option>`).join('')}</select>${k === 'airfoil' ? `<p class="h">${AFNOTE[S.d.airfoil][L()]}</p>` : k === 'mission' ? `<p class="h">${MISSION_T[S.d.mission][2 + L()]}.</p>` : ''}</div>`;
}
/* icon buttons for layout, fuselage, tail, fins and motor position */
let minis;
function pick(k, off) {
  const t = FT[k], d = S.d, id = 'p-' + k;
  return `<fieldset class="pick"><legend>${t[L()]} ${qm(k)}</legend><div class="opts o-${k}">${Object.keys(OPT[k]).map(v => `<button type="button" id="${id}-${v}" data-p="${k}" data-val="${v}" aria-pressed="${d[k] === v}"${v === off ? ' disabled' : ''}>${minis[k]?.[v] || icon(k, v, d)}<span>${OPT[k][v][L()]}</span></button>`).join('')}</div><p class="now">${PICK[k][d[k]][L()]}${off ? ' ' + T('noV') : ''}</p></fieldset>`;
}
function choose(d, k, v) {
  if (d[k] === v) return;
  if (k === 'layout') return autosize(d.mission, v === 'delta' ? Math.min(900, d.span) : d.layout === 'delta' ? Math.max(d.span, 1200) : d.span, { layout: v, motors: d.motors, pmode: d.pmode });
  if (k === 'tail') swapTail(d, x => { x.tail = v; });
  else if (k === 'body') { swapTail(d, x => { x.body = v; }); if (!SAFE) trimNose(d); }
  else if (k === 'fin') { d.fin = v; sizeTail(d); }
  else { d.mount = v; if (d.pmode === 'prop' && d.pdia > maxProp(d)) sizePower(d); if (!SAFE) trimNose(d); }
}
function form() {
  const d = S.d, A = S.full, less = tailless(d), act = document.activeElement?.id, sc = $('panel').scrollTop;
  minis ??= { layout: Object.fromEntries(Object.keys(OPT.layout).map(k => [k, mini(autosize('sport', k === 'delta' ? 900 : 1200, { layout: k, tail: 'conv', body: 'std' }))])), body: Object.fromEntries(Object.keys(OPT.body).map(k => [k, mini(autosize('sport', 1200, { body: k, tail: 'conv', mount: k === 'twin' ? 'rear' : 'front' }))])) };
  const isV = isVee(d), conv = d.layout === 'conv', g = [];
  g.push(['gLay', pick('layout') + (conv ? pick('body') + pick('tail', d.body === 'twin' ? 'v' : '') : pick('fin')) + (d.pmode === 'none' ? '' : pick('mount'))]);
  if (!SAFE) g.push(['gAuto', `<p class="sub" style="margin:0">${T('autoSub')}</p>${sel('mission')}${fld('span', { id: 'q-span' })}<button type="button" class="go" data-a="auto">${T('auto')}</button>`]);
  g.push(['gWing', [fld('span'), fld('root'), fld('tip'), A || less || d.layout === 'canard' ? fld('sweep') : '', sel('airfoil'), less ? '' : fld('dihedral'), d.layout === 'conv' ? sel('wpos') : '', A || less ? fld('washout') : '', A && less ? fld('dihedral') : '', A ? sel('kink') : '', A && d.kink ? fld('kpos') + fld('kchord') + fld('ksweep') + fld('dih2') : ''].join('')]);
  if (d.layout === 'conv') g.push(['gTail', isV ? [fld('vlen'), fld('vroot'), fld('vtip'), fld('vang'), fld('tailx'), A ? fld('vsweep') : ''].join('') + btn('tail') : [fld('hspan'), fld('hroot'), A ? fld('htip') + fld('hsweep') : '', fld('tailx'), fld('fheight'), fld('froot'), A ? fld('ftip') + fld('fsweep') : ''].join('') + btn('tail')]);
  else {
    if (d.layout === 'canard') g.push(['gCanard', fld('hspan') + fld('hroot') + (A ? fld('htip') + fld('hsweep') : '') + fld('canx')]);
    g.push(['gFin', (d.fin === 'none' ? '' : fld('fheight') + fld('froot') + (A ? fld('ftip') + fld('fsweep') : '')) + btn('tail')]);
  }
  g.push(['gFuse', fld('nose') + fld('fw') + (A ? fld('fh') : '') + (conv && d.body !== 'std' ? fld('podx') + fld('boomd') + (d.body === 'twin' && !isV && d.tail !== 'h' ? fld('boomgap') : '') : '') + (A && conv ? sel('gear') : '')]);
  g.push(['gWeight', fld('auw') + fld('sm') + (SAFE ? fld('clm') : '')]);
  if (SAFE) { if (d.pmode === 'prop') g.push(['gProp', fld('tmeas') + fld('pdia')]); else g.push(['gProp', fld('tmeas')]); }
  else g.push(['gPower', sel('pmode') + (d.pmode === 'none' ? '' : (d.pmode === 'prop' ? fld('pdia') + fld('ppitch') + fld('kv') : fld('thrust') + fld('vex')) + fld('cells') + fld('cap') + (A ? sel('motors') : '')) + (d.pmode === 'none' ? '' : btn('pow'))]);
  g.push(['gCtl', fld('ailS') + (A ? fld('ailC') : '') + (less ? '' : fld('elC')) + (d.layout === 'conv' && !isV ? fld('rudC') : '') + (A && !less ? sel('flaps') : '')]);
  $('form').innerHTML = g.map(([k, h]) => `<details id="${k}"${S.open[k] ? ' open' : ''}><summary>${T(k)}</summary><div class="in">${h}</div></details>`).join('');
  for (const e of $('form').querySelectorAll('details')) e.addEventListener('toggle', () => { S.open[e.id] = e.open; });
  $('panel').scrollTop = sc; if (act && $(act) && $('form').contains($(act))) $(act).focus({ preventScroll: true });
  $('det-0').setAttribute('aria-pressed', !A); $('det-1').setAttribute('aria-pressed', A);
}
const btn = a => `<button type="button" data-a="${a}">${T(a === 'tail' ? 'autoTail' : 'autoPow')}</button>`;

$('form').addEventListener('input', e => {
  const k = e.target.dataset.k; if (!k) return;
  const raw = parseFloat(e.target.value); if (!isFinite(raw)) return;
  const { f: q } = kk(F[k][0]); let v = raw / q; if (imp() && q !== 1) v = Math.round(v * 10) / 10;
  const typed = e.target.type === 'number';
  /* wait until a typed number is plausible, so half-typed values do not flash errors */
  if (typed && v !== sane(k, v)) return;
  push(e.target.id.replace(/-r$/, ''));
  S.d[k] = v; sync(e.target);
  results();
});
/* put current values in every input except the one being used */
function sync(skip) {
  for (const i of $('form').querySelectorAll('input[data-k]')) { if (i === skip) continue; const k = i.dataset.k, { f: q } = kk(F[k][0]); if (i.type === 'range') { i.max = Math.max(bound(F[k], 2, S.d) * q, S.d[k] * q); i.min = Math.min(bound(F[k], 1, S.d) * q, S.d[k] * q); } i.value = i.type === 'range' ? S.d[k] * q : num(S.d[k] * q); }
}
$('form').addEventListener('focusout', e => { if (e.target.dataset.k && e.target.type === 'number') { const k = e.target.dataset.k, raw = parseFloat(e.target.value), q = kk(F[k][0]).f; if (isFinite(raw) && raw / q !== sane(k, raw / q)) { push(); S.d[k] = sane(k, raw / q); results(); } sync(); } lastPush = ''; });
$('form').addEventListener('change', e => {
  const k = e.target.dataset.s; if (!k) return; const v = e.target.value;
  apply(d => {
    d[k] = k === 'kink' ? v === '1' : v; if (k === 'airfoil') d.clm = safeClm(d);
    if (k === 'kink' && d.kink) { d.kchord = Math.round(d.root * .95 / 5) * 5; d.ksweep = Math.round(d.sweep * d.kpos / 100 / 5) * 5; }
    if (k === 'pmode' && v === 'manual') { const p = R.p; d.thrust = Math.max(50, Math.round(p.T0 / GR * 100) * 10 || Math.round(d.auw * .8)); d.vex = Math.round(p.vp * 3.6) || 120; }
  });
});
$('form').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.p) { const v = b.dataset.val, was = S.d.tail; if (S.d[b.dataset.p] !== v) { apply(d => choose(d, b.dataset.p, v)); toast(T(v === 'twin' && was === 'v' ? 'toInv' : 'changed')); } }
  else if (b.dataset.a === 'auto') apply(d => autosize(d.mission, d.span, d), 1);
  else if (b.dataset.a === 'tail') apply(d => { sizeTail(d); }, 1);
  else if (b.dataset.a === 'pow') apply(d => { sizePower(d); }, 1);
});

/* ---- results ---- */
const mm0 = v => fmt(v, 'mm'), side = (v, long) => `${fmt(Math.abs(v), 'mm')}${long ? ' ' + T(v < 0 ? 'ahead' : 'behind') : ''}`;
function verdict(d, r, notes) {
  const v = r.vs * 3.6, pick = (x, ...t) => { let i = 0; while (i < t.length && x >= t[i]) i++; return i; }, o = [];
  o.push(VERDICT.speed[pick(v, 16, 27, 38, 50)]);
  o.push(VERDICT.pitch[r.less || d.layout === 'canard' ? pick(d.sm, 1, 5, 8, d.layout === 'canard' ? 25 : 14) : pick(d.sm, 2, 6, 9.5, 17)]);
  o.push(VERDICT.roll[!r.ail ? 0 : 1 + pick(r.eda, 1.5, 7)]);
  o.push(VERDICT.power[!r.p.T0 ? 0 : 1 + pick(r.tw, .45, .9, 1.35)]);
  const dead = notes.some(n => n.sev === 'bad' && !['noStruct', 'heavy'].includes(n.id));
  o.push(VERDICT.who[dead ? 0 : 1 + pick(r.s.easy, 38, 58, 74)]);
  return o.map(a => a[L()]).join(' ');
}
/* usual ranges for the current kind of plane */
function typical(d, r) {
  const M = targets(d.mission, d.layout), gl = r.w.AR > 9;
  if (r.safe) return { sm: r.smR, vh: [.3, .6], vc: [.3, .8], vv: [.02, .05] }; /* MIT design rules */
  return { sm: r.smR, vh: gl ? [.35, .55] : [.4, .7], vc: [.3, .8], vv: r.less ? [.01, .035] : gl ? [.015, .035] : [.022, .055], AR: [M.AR * .8, M.AR * 1.25], wcl: [M.wcl * .7, M.wcl * 1.3], tw: [M.tw * .72, M.tw * 1.4] };
}
/* the maths: one row per result = [symbol, name, value, formula, same formula with this plane's numbers, [value, min, max, low, high, decimals, unit] or text, wiki page] */
const vr = (a, b) => `<var>${a}</var>${b ? `<sub>${b}</sub>` : ''}`, bar = (a, b) => `<var class="mb">${a}</var>${b ? `<sub>${b}</sub>` : ''}`, fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`, rt = a => `√<span class="rt">${a}</span>`;
function maths(d, r) {
  const w = r.w, mm = v => fmt(v, 'mm'), ar = v => fmt(v / 1e4, 'dm2', 1), Y = typical(d, r), C = d.layout === 'conv', G = [], W = d.auw / 1000 * GR, x = ' × ', cb = bar('c'), S_ = vr('S'), one = !d.kink;
  const ss = C ? 'h' : 'c', Vb = bar('V', ss), kg = nf(d.auw / 1000, 2) + ' kg', V2 = v => nf(v, 2);
  const b1 = [];
  if (!r.less) b1.push([Vb, C ? 'vh' : 'ch', V2(r.Vh), fr(vr('S', ss) + ' · ' + vr('l', ss), S_ + ' · ' + cb), fr(ar(r.Sh) + x + mm(r.lh), ar(w.S) + x + mm(w.mac)), C ? [r.Vh, 0, 1.1, ...Y.vh, 2, r.safe ? 'more' : ''] : [r.Vh, 0, 1.2, ...Y.vc, 2], C ? 'htail' : 'canard']);
  b1.push([bar('V', 'v'), 'vv', nf(r.Vv, 3), fr(vr('S', 'v') + ' · ' + vr('l', 'v'), S_ + ' · ' + vr('b')), fr(ar(r.Sv) + x + mm(r.lv), ar(w.S) + x + mm(d.span)), [r.Vv, 0, .09, ...Y.vv, 3], 'vtail']);
  if (r.isV) { const g = `${d.vang}°`; b1.push([`${vr('S', 'h')}, ${vr('S', 'v')}`, 'split', `${ar(r.Sh)}<br>${ar(r.Sv)}`, `${vr('S', 'h')} = ${vr('S', 'V')} cos²Γ<br>${vr('S', 'v')} = ${vr('S', 'V')} sin²Γ`, `${ar(r.St)}${x}cos² ${g}<br>= ${ar(r.St)}${x}sin² ${g}`, T('mSplitN'), 'vtails']); }
  if (r.cratio && !r.safe) b1.push([vr('k'), 'ratio', V2(r.cratio), fr(`${vr('L', 'c')} / ${vr('S', 'c')}`, `${vr('L', 'w')} / ${S_}`), fr(`${nf(r.cshare * 100)}${tt('% of lift', '% kaldırma')} / ${ar(r.Sh)}`, `${nf(100 - r.cshare * 100)}% / ${ar(w.S)}`), [r.cratio, .5, 2.5, 1.1, 2, 2], 'canard']);
  if (r.need != null) { const cm = AIRFOILS[d.airfoil].cm; b1.push([vr('ε'), 'tw', fmt(Math.max(0, r.need), '°'), fr(`${vr('C', 'L')} · SM − ${vr('C', 'm')}`, `1.4·10<sup>−5</sup> · AR<sup>1.43</sup> · Λ`), fr(`${V2(r.clc)}${x}${V2(r.sm)} ${cm < 0 ? '+' : '−'} ${nf(Math.abs(cm), 4)}`, `1.4·10<sup>−5</sup>${x}${nf(w.AR, 1)}<sup>1.43</sup>${x}${nf(w.sw4, 1)}°`), tt(`You have ${fmt(+d.washout, '°')}.`, `Sende ${fmt(+d.washout, '°')} var.`), 'flyingwing']); }
  if (r.safe) {
    const eta = C ? nf(r.eta, 1) : '1.4', q = vr('S', 'c'), fa = 1 + 2 / w.AR, fb = 1 + 2 / (r.hAR || 1);
    b1.push([vr('x', 'NP'), 'np', mm(r.np), r.less ? vr('x', 'c/4') : C ? `${vr('x', 'c/4')} + η ${fr('1 + 2/AR', `1 + 2/${vr('AR', 'h')}`)} (1 − ${fr('4', 'AR + 2')}) ${Vb} ${cb}` : fr(`${S_} ${vr('x', 'w')} + 1.4 ${q} ${vr('x', 'c')}`, `${S_} + 1.4 ${q}`), r.less ? '' : C ? `${mm(w.xac)} + ${eta}${x}${fr(V2(fa), V2(fb))}${x}${V2(Math.max(0, 1 - 4 / (w.AR + 2)))}${x}${V2(r.Vh)}${x}${mm(w.mac)}` : fr(`${ar(w.S)}${x}${mm(w.xac)} ${r.h.xac < 0 ? '−' : '+'} ${eta}${x}${ar(r.Sh)}${x}${mm(Math.abs(r.h.xac))}`, `${ar(w.S)} + ${eta}${x}${ar(r.Sh)}`), T(r.less ? 'sNpW' : C ? 'sNp' : 'sNpC'), 'formulas']);
  } else {
  const xw = r.xw, kx = vr('k'), tb = r.less ? '' : `, ${kx} = ${vr('a', ss)}${C ? ' η' : ''} ${fr(vr('S', ss), S_)}${C ? ` (1 − ${fr('dε', 'dα')})` : ''} = ${V2(r.k)}`, aw = r.less || C ? r.aw : r.aw * (1 - r.de);
  b1.push([vr('x', 'NP'), 'np', mm(r.np), r.less ? `${vr('x', 'c/4')} + Δ${vr('x', 'ac')}` : fr(`${vr('a', 'w')} ${vr('x', 'w')} + ${kx} ${vr('x', ss)}`, `${vr('a', 'w')} + ${kx}`) + ` − Δ${vr('x', 'f')}`, (r.less ? `${mm(w.xac)} ${xw < w.xac ? '−' : '+'} ${mm(Math.abs(xw - w.xac))}` : fr(`${V2(aw)}${x}${mm(xw)} ${r.h.xac < 0 ? '−' : '+'} ${V2(r.k)}${x}${mm(Math.abs(r.h.xac))}`, `${V2(aw)} + ${V2(r.k)}`) + ` − ${mm(r.dxf)}`), (r.less ? '' : `${tt('with', 'burada')} ${tb.slice(2)}. `) + T('mNp'), 'cg']);
  }
  b1.push([vr('x', 'CG'), 'cg', mm(r.cg), `${vr('x', 'NP')} − SM · ${cb}`, `${mm(r.np)} − ${V2(r.sm)}${x}${mm(w.mac)}`, `${T('mSafe')} ${nf(r.cgA * kk('mm').f, kk('mm').d)}${tt(' to ', ' – ')}${mm(r.cgB)}.`, 'cg']);
  b1.push(['SM', 'sm', fmt(d.sm, '%'), fr(`${vr('x', 'NP')} − ${vr('x', 'CG')}`, cb), fr(`${mm(r.np)} − ${mm(r.cg)}`, mm(w.mac)), [d.sm, 0, 25, ...Y.sm, 0, '%'], 'cg']);
  if (C && !r.safe) b1.push([fr('dε', 'dα'), 'dwn', V2(r.de), `4.44 (${vr('K', 'A')} ${vr('K', 'λ')} ${vr('K', 'H')} ${rt('cos Λ')})<sup>1.19</sup>`, `~AR ${nf(w.AR, 1)}, λ ${V2(w.taper)}, ${vr('l', 'h')}/${vr('b')} ${V2(r.lh / d.span)}, Λ ${fmt(w.sw4, '°')}`, T('mDownN'), 'htail']);
  if (!r.less && r.lv > 0) b1.push([vr('B'), 'B', nf(r.B, 1), `${fr(vr('l', 'v'), vr('b'))} · ${fr(vr('Γ', r.safe ? '' : 'eff'), vr('C', 'L'))}`, `${fr(mm(r.lv), mm(d.span))}${x}${fr(fmt(r.eda, '°'), V2(r.clc))}`, `${T(r.B > 5 ? 'mBs' : r.B > 3 ? 'mBm' : 'mBu')}${r.safe ? ' ' + T('sCl') + nf(r.clc, 1) + '.' : ''}`, 'angles']);
  G.push(['mTail', b1]);
  const l = w.taper, b2 = [];
  b2.push([S_, 'area', ar(w.S), one ? `${vr('b')} · ${fr(`${vr('c', 'r')} + ${vr('c', 't')}`, '2')}` : tt('sum of the panels', 'panellerin toplamı'), one ? `${mm(d.span)}${x}${fr(`${mm(+d.root)} + ${mm(+d.tip)}`, '2')}` : '', '', 'wing']);
  b2.push(['AR', 'AR', nf(w.AR, 1), fr(`${vr('b')}²`, S_), fr(`(${mm(d.span)})²`, ar(w.S)), r.safe ? '' : [w.AR, 0, w.AR > 9 ? 22 : 11, ...Y.AR, 1], 'wing']);
  b2.push([cb, 'mac', mm(w.mac), one ? `${fr('2', '3')} ${vr('c', 'r')} ${fr('1 + λ + λ²', '1 + λ')}` : '∫' + vr('c') + '² dy / ∫' + vr('c') + ' dy', one ? `${fr('2', '3')}${x}${mm(+d.root)}${x}${fr(nf(1 + l + l * l, 2), nf(1 + l, 2))}` : '', `${RT.taper[L()]}: λ = ${V2(l)}`, 'wing']);
  if (!r.safe) b2.push(['Re', 're', nf(Math.round(r.reC / 1000) * 1000), fr(`${vr('V')} · ${cb}`, vr('ν')), fr(`${nf(r.vc, 1)} m/s${x}${nf(w.mac / 1000, 3)} m`, `1.46·10<sup>−5</sup> m²/s`), tt(`At the tip near stall: ${nf(Math.round(r.reTip / 1000) * 1000)}.`, `Stall yakınında uçta: ${nf(Math.round(r.reTip / 1000) * 1000)}.`), 'reynolds']);
  G.push(['gWing', b2]);
  const b3 = [], can = d.layout === 'canard';
  b3.push([`${vr('W')}/${S_}`, 'wl', fmt(r.wl, 'gdm2'), fr(vr('m'), S_), fr(fmt(d.auw, 'g'), ar(w.S)), '', 'loading']);
  b3.push(['WCL', 'wcl', nf(r.wcl, 1), fr(vr('m'), `${S_}<sup>1.5</sup>`), fr(kg, `(${nf(w.S / 1e6, 3)} m²)<sup>1.5</sup>`), r.safe ? '' : [r.wcl, 0, 18, ...Y.wcl, 1], 'loading']);
  b3.push([vr('V', 's'), 'vs', fmt(r.vs, 'ms'), rt(fr(`2 ${vr('W')}`, `ρ ${vr('S', can && !r.safe ? 'eff' : '')} ${vr('C', 'Lmax')}`)), rt(fr(`2${x}${nf(W, 1)} N`, `1.225${x}${nf(r.Slift, 3)}${x}${V2(r.clmax)}`)) + ` = ${nf(r.vs, 1)} m/s`, r.safe ? T('sClm') : '', 'loading']);
  if (!r.safe) b3.push([vr('L') + '/' + vr('D'), 'ld', nf(r.ld, 1), `${fr('1', '2')} ${rt(fr(`π ${vr('e')} AR`, vr('C', 'D0')))}`, `${fr('1', '2')} ${rt(fr(`π${x}${V2(r.e)}${x}${nf(w.AR, 1)}`, nf(r.cd0, 3)))}`, '', 'loading']);
  if (r.safe) { if (+d.tmeas) b3.push([vr('T') + '/' + vr('W'), 'thrw', V2(d.tmeas / d.auw), fr(T('mThr'), T('mWt')), fr(fmt(+d.tmeas, 'g'), fmt(d.auw, 'g')), T('sTm'), 'power']); }
  else if (r.p.T0) b3.push([vr('T') + '/' + vr('W'), 'thrw', V2(r.tw), fr(T('mThr'), T('mWt')), fr(fmt(r.p.T0 / GR * 1000, 'g'), fmt(d.auw, 'g')), [r.tw, 0, 2.4, ...Y.tw, 2], 'power']);
  G.push(['rFly', b3]);
  const dc = s => S.lang === 'tr' ? s.replace(/1\.4·|4\.44|1\.19|1\.4(?= )|1\.43|1\.46|1\.225|<sup>1\.5/g, m => m.replace('.', ',')) : s;
  return G.map(([t, rows]) => `<h3>${T(t)}</h3>` + rows.map(([sy, n, v, f, q, z]) => {
    let c = z ? `<p>${z}</p>` : '', out = '';
    if (Array.isArray(z)) { const [val, a, b, lo, hi, dd, u] = z, p = k => clamp((k - a) / (b - a) * 100, 0, 100), rv = +val.toFixed(dd), st = rv < lo - 1e-9 ? 'mLow' : rv > hi + 1e-9 ? (u === 'more' ? 'mMore' : 'mHigh') : 'mOk'; out = st === 'mOk' || st === 'mMore' ? '' : ' out'; const N = k => u === '%' ? nf(k, dd) : nf(k, dd); c = `<i class="rg"><u style="left:${p(lo)}%;width:${p(hi) - p(lo)}%"></u><s style="left:${p(val)}%"></s></i><p><b>${T(st)}</b>${T('mTyp')} ${u === '%' ? tt(`${N(lo)} to ${N(hi)}%`, `%${N(lo)}–${N(hi)}`) : `${N(lo)}${tt(' to ', '–')}${N(hi)}`}</p>`; }
    return `<div class="eq${out}"><div class="ev"><span>${sy}</span><b>${v}</b><span class="nm">${tipName(n)} ${qm(n)}</span></div><div class="ef"><p>${dc(f)}</p>${q ? `<p>${q[0] === '~' ? dc(q.slice(1)) : '= ' + dc(q)}</p>` : ''}</div><div class="er">${c}</div></div>`;
  }).join('')).join('');
}
function numbers(d, r) {
  const mm = v => fmt(v, 'mm'), G = [], w = r.w, a = v => fmt(v / 1e4, 'dm2', 1), sp = v => fmt(v, 'ms'), mn = v => fmt(v, 'min', v < 10 ? 1 : 0);
  G.push(['rGeo', [['area', a(w.S)], ['AR', nf(w.AR, 1)], ['taper', nf(w.taper, 2)], ['mac', mm(w.mac)], ['ymac', mm(w.ymac)], ['sw', fmt(w.sw4, '°')], r.St && [d.layout === 'canard' ? 'ca' : 'ta', a(r.St)], r.lh && [d.layout === 'canard' ? 'lc' : 'lh', mm(r.lh)], r.lv && ['lv', mm(r.lv)], !r.isV && r.Sv && ['fa', a(r.Sv)], ['tipz', mm(wingZ(d, d.span / 2) - wingZ(d, 0))], ['len', mm(r.len)]]]);
  G.push(['rBal', [['cg', mm(r.cg)], ['cgr', `${nf(r.cgA * kk('mm').f, kk('mm').d)} – ${mm(r.cgB)}`], ['cgp', fmt(r.cgPct, '%')], ['np', mm(r.np)], ['real', `${mm(r.cgReal)} (${fmt(r.smReal * 100, '%')})`], d.layout === 'conv' && ['vh', nf(r.Vh, 2)], d.layout === 'canard' && ['ch', nf(r.Vh, 2)], ['vv', nf(r.Vv, 3)]]]);
  G.push(['rFly', [['wl', fmt(r.wl, 'gdm2')], ['wcl', nf(r.wcl, 1)], ['vs', sp(r.vs)], ['vc', sp(r.vc)], r.vmax && ['vm', sp(r.vmax)], r.climb && ['climb', fmt(r.climb, 'mps')], ['ld', nf(r.ld, 0) + ' : 1'], ['sink', fmt(r.sink, 'mps')], ['re', nf(Math.round(r.reC / 1000) * 1000)]]]);
  if (r.p.T0) G.push(['rPow', [['T', fmt(r.p.T0 / GR * 1000, 'g')], r.p.rpm && ['rpm', fmt(Math.round(r.p.rpm / 100) * 100, 'rpm')], ['I', nf(r.p.I, r.p.I < 10 ? 1 : 0) + ' A'], ['P', nf(r.p.Pe) + ' W'], ['wkg', nf(r.wkg) + ' W/kg'], ['esc', nf(Math.ceil(r.p.I * 1.3 / 5) * 5) + ' A'], ['c', nf(Math.ceil(r.crate * 1.3 / 5) * 5) + 'C'], ['tm', mn(r.tMix)], ['tc', mn(r.tCruise)]]]);
  const c = r.ail, el = d.elC / 100;
  G.push(['rRig', [d.layout === 'conv' && ['iw', fmt(r.iw, '°')], r.it != null && ['it', fmt(r.it, '°')], r.need != null && ['tw', fmt(Math.max(0, r.need), '°')], c && [r.less ? 'elv' : 'ail', `${mm(c.len)} × ${mm((c.ci + c.co) / 2)}`], r.h && [r.isV ? 'rv' : 'el', mm(r.isV ? (d.vroot + d.vtip) / 2 * el : (d.hroot + d.htip) / 2 * el)], d.layout === 'conv' && !r.isV && ['ru', mm((d.froot + d.ftip) / 2 * d.rudC / 100)], r.thr.ail && ['ta1', '± ' + mm(r.thr.ail)], r.thr.el && ['ta2', '± ' + mm(r.thr.el)], r.thr.rud && ['ta3', '± ' + mm(r.thr.rud)], ['servo', fmt(Math.max(.1, r.servo * 2), 'kgcm', 1)]]]);
  if (r.safe) {
    const keep = { rBal: ['cg', 'cgr', 'cgp', 'np', 'vh', 'ch', 'vv'], rFly: ['wl', 'wcl', 'vs'], rRig: ['tw', 'ail', 'elv', 'rv', 'el', 'ru'] };
    return G.filter(([g]) => g === 'rGeo' || keep[g]).map(([g, rows]) => [g, keep[g] ? rows.filter(q => q && keep[g].includes(q[0])) : rows]);
  }
  return G;
}
/* one line: where the listed parts really balance */
function partsLine(d, r) {
  if (r.safe && !r.typedAll) return T('sPartsNone');
  const ok = r.cgReal >= r.cgA - .5 && r.cgReal <= r.cgB + .5;
  return `${T(r.typed || Object.keys(d.bal).length ? 'yourParts' : 'estParts')} ${side(r.cgReal)}${r.cgReal < 0 ? ' ' + T('aheadS') : ''}: ${T(ok ? 'inR' : r.cgReal > r.cgB ? 'tailH' : 'noseH')}`;
}
function results() {
  const d = S.d, r = R = analyse(d), notes = advise(d, r); S.notes = notes;
  $('undo').disabled = !back.length; $('redo').disabled = !fwd.length;
  const Y = typical(d, r), rg = ([a, b], k) => `${T('mTyp').toLocaleLowerCase(S.lang)} ${nf(a, k)}${tt(' to ', '–')}${nf(b, k)}`, conv = d.layout === 'conv';
  for (const e of document.querySelectorAll('.est-only')) e.hidden = S.safe;
  $('mathsSub').textContent = T(S.safe ? 'mathsSafe' : 'mathsSub'); $('balSub').textContent = T(S.safe ? 'balSafe' : 'balSub');
  $('keys').innerHTML = `<div><span>${T('cg')} ${qm('cg')}</span><b>${side(r.cg)}</b><span>${T(r.cg < 0 ? 'ahead' : 'behind')}</span><span class="pl">${T('mSafe')} ${nf(r.cgA * kk('mm').f, kk('mm').d)}${tt(' to ', ' – ')}${mm0(r.cgB)}. ${partsLine(d, r)}</span></div>` + [
    r.less ? (r.need != null ? [RT.tw[L()] + ' ' + qm('tw'), fmt(Math.max(0, r.need), '°'), tt(`you have ${fmt(+d.washout, '°')}`, `sende ${fmt(+d.washout, '°')}`)] : [T('wload') + ' ' + qm('wl'), fmt(r.wl, 'gdm2', 0), '']) : [`${bar('V', conv ? 'h' : 'c')} ${T(conv ? 'kH' : 'kC')} ${qm(conv ? 'vh' : 'ch')}`, nf(r.Vh, 2), rg(conv ? Y.vh : Y.vc, 2)],
    [`${bar('V', 'v')} ${T('kV')} ${qm('vv')}`, nf(r.Vv, 3), rg(Y.vv, 3)], [T('kSm') + ' ' + qm('sm'), fmt(d.sm, '%'), rg(Y.sm, 0)], [T('stall') + ' ' + qm('vs'), fmt(r.vs, 'ms'), '']
  ].map(([k, v, z]) => `<div><span>${k}</span><b>${v}</b><span>${z}</span></div>`).join('');
  $('verdict').textContent = verdict(d, r, notes);
  $('scores').innerHTML = [['sEasy', 'easy'], ['sStab', 'stab'], ['sAgile', 'agile'], ['sSlow', 'slow'], ['sSpeed', 'speed'], ['sGlide', 'glide'], ['sWind', 'wind']].map(([t, k]) => `<div class="sc"><span>${T(t)}</span><i><u style="width:${r.s[k]}%"></u></i><b>${nf(r.s[k] / 10)}</b></div>`).join('');
  $('notes').innerHTML = notes.map((n, i) => { const [a, b] = NOTE[n.id][L()](n.v, ...H); return `<div class="note ${n.sev}"><em>${T({ bad: 'nBad', warn: 'nWarn', info: 'nInfo', good: 'nGood' }[n.sev])}</em><div><strong>${a}</strong><p>${b}${n.wiki ? ` <a href="#wiki-${n.wiki}">${T('more')}</a>` : ''}</p></div>${n.fix ? `<button type="button" data-fix="${i}">${T('fix')}</button>` : ''}</div>`; }).join('');
  $('maths').innerHTML = maths(d, r);
  $('numbers').innerHTML = numbers(d, r).map(([g, rows]) => `<section><h3>${T(g)}</h3><dl>${rows.filter(Boolean).map(([k, v]) => `<div><dt>${RT[k][L()]} ${qm(k)}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`).join('');
  bal(); stage(); persist();
}
$('notes').addEventListener('click', e => { const i = e.target.dataset.fix; if (i != null) apply(S.notes[i].fix && (d => { S.notes[i].fix(d); }), 1); });

function bal() {
  const box = $('bal'), q = kk('g').f, qq = kk('mm').f, act = document.activeElement;
  if (!box.firstChild || box.dataset.l !== S.lang + S.units + S.safe) {
    box.dataset.l = S.lang + S.units + S.safe;
    box.innerHTML = `<table><thead><tr><th>${T('part')}</th><th>${T('mass')} (${kk('g').u}) ${qm('bmass')}</th><th>${T('position')} (${kk('mm').u}) ${qm('bpos')}</th></tr></thead><tbody>${PARTS.map(k => `<tr><td>${T(k)}</td>${['m', 'x'].map(p => `<td><input type="number" step="any" id="b-${k}-${p}" data-p="${k}" data-w="${p}" aria-label="${T(k)}, ${T(p === 'm' ? 'mass' : 'position')}"></td>`).join('')}</tr>`).join('')}</tbody></table><p id="balmsg"></p><button type="button" id="balreset">${T('resetBal')}</button>`;
  }
  for (const p of R.parts) for (const w of ['m', 'x']) { const i = $(`b-${p.k}-${w}`); if (i !== act) i.value = S.safe && !(w === 'm' ? p.um : p.ux) ? '' : num((w === 'm' ? p.m * q : p.x * qq).toFixed(imp() ? 1 : 0)); i.classList.toggle('est', !(w === 'm' ? p.um : p.ux)); }
  if (S.safe) {
    const miss = S.d.auw - R.typedM;
    $('balmsg').innerHTML = !R.typed ? T('sBal0') : `<b>${tt('Total typed', 'Yazılan toplam')} ${fmt(R.typedM, 'g')}</b>. ` + (R.typedAll ? `${tt('These parts balance', 'Bu parçaların denge noktası')} <b>${side(R.cgReal, 1)}</b>${tt('. Safe range', '. Güvenli aralık')} ${nf(R.cgA * qq, kk('mm').d)}${tt(' to ', ' – ')}${mm0(R.cgB)}.` : miss > 0 ? tt(`${fmt(miss, 'g')} of the ready-to-fly weight is still missing, so the balance is not known yet.`, `Uçuşa hazır ağırlığın ${fmt(miss, 'g')} kadarı eksik; denge henüz bilinmiyor.`) : tt(`That is ${fmt(-miss, 'g')} more than the ready-to-fly weight. Correct one of them.`, `Bu, uçuşa hazır ağırlıktan ${fmt(-miss, 'g')} fazla. Birini düzelt.`));
    return;
  }
  const off = R.cgReal - R.cg, g = Math.abs(R.ballast);
  $('balmsg').innerHTML = `<b>${tt('Total', 'Toplam')} ${fmt(R.total, 'g')}</b>. ${tt('With the parts here it balances', 'Parçalar buradayken denge noktası')} <b>${side(R.cgReal, 1)}</b>${tt(', target', '; hedef')} ${fmt(R.cg, 'mm')}. ${Math.abs(off) < 2.5 ? tt('That is on target.', 'Hedefte.') : tt(`Add ${fmt(g, 'g')} at the ${R.ballastNose ? 'nose' : 'tail'}, or move the battery ${R.ballastNose ? 'forward' : 'back'}.`, `${R.ballastNose ? 'Burna' : 'Kuyruğa'} ${fmt(g, 'g')} ekle ya da bataryayı ${R.ballastNose ? 'öne' : 'geriye'} al.`)}`;
}
$('bal').addEventListener('input', e => {
  const { p, w } = e.target.dataset; if (!p) return; push(e.target.id);
  const v = parseFloat(e.target.value), b = { ...S.d.bal }, o = { ...b[p] };
  if (isFinite(v)) o[w] = w === 'm' ? Math.max(0, v / kk('g').f) : v / kk('mm').f; else delete o[w];
  if (Object.keys(o).length) b[p] = o; else delete b[p]; S.d.bal = b; results();
});
$('bal').addEventListener('focusout', () => { lastPush = ''; setTimeout(bal); });
$('bal').addEventListener('click', e => { if (e.target.id === 'balreset') apply(d => { d.bal = {}; }); });

/* ---- preview ---- */
function stage() {
  const is3 = S.tab === '3d', d = S.d;
  for (const t of ['3d', 'top', 'side', 'front']) $('t-' + t).setAttribute('aria-pressed', t === S.tab);
  $('s3d').hidden = !is3; $('s2d').hidden = is3;
  if (is3) { view3 ??= new View3D($('cv'), [$('cgt'), $('npt')]); if (!view3.gl) { $('hint').textContent = T('no3d'); $('cgt').hidden = $('npt').hidden = true; } else view3.set(d, R); }
  else { const b = $('s2d'), W = Math.max(280, b.clientWidth), H2 = Math.max(180, b.clientHeight - parseFloat(getComputedStyle(b).paddingTop)), f = v => fmt(v, 'mm'); b.innerHTML = { top: drawTop, side: drawSide, front: drawFront }[S.tab](d, R, W, H2, f, T({ top: 'vTop', side: 'vSide', front: 'vFront' }[S.tab]), { battery: T('battery') }); }
}
const ro = new ResizeObserver(() => { if (R && !$('p-designer').hidden) { if (S.tab === '3d') view3?.draw(); else stage(); } }); ro.observe($('stage'));
$('tabs').addEventListener('click', e => { if (e.target.id) { S.tab = e.target.id.slice(2); stage(); } });

/* ---- save and share ---- */
const code = d => 'RCP1.' + btoa(unescape(encodeURIComponent(JSON.stringify(d))));
function decode(s) { try { return clean(JSON.parse(decodeURIComponent(escape(atob(s.trim().replace(/^RCP1\./, '').replace(/\s/g, '')))))); } catch { return null; } }
function spec() {
  const d = S.d, k = Object.keys(F).filter(k => k !== 'thrust' && k !== 'vex' && $('f-' + k)), M = MISSION_T[d.mission][L()];
  return `${S.name || T('untitled')} (${M})\n${T(S.safe ? 'specSafe' : 'specFull')}\n\n` + (d.layout === 'conv' ? ['layout', 'body', 'tail', 'mount', 'wpos', 'airfoil'] : ['layout', 'fin', 'mount', 'airfoil']).map(q => `${FT[q][L()]}: ${q === 'airfoil' ? AIRFOILS[d[q]].name : OPT[q][d[q]][L()]}`).join('\n') + '\n' + k.map(q => `${FT[q][L()]}: ${fmt(d[q], F[q][0])}`).join('\n') + numbers(d, R).map(([g, rows]) => `\n\n${T(g)}\n` + rows.filter(Boolean).map(([q, v]) => `${RT[q][L()]}: ${v}`).join('\n')).join('') + `\n\n${T('part')}\n` + R.parts.filter(p => p.m > .5 && (!S.safe || p.um && p.ux)).map(p => `${T(p.k)}: ${fmt(p.m, 'g')}, ${fmt(p.x, 'mm')}`).join('\n');
}
function saveBox() {
  $('save').innerHTML = `<div class="row"><input type="text" id="name" maxlength="60" aria-label="${T('name')}" placeholder="${T('name')}" value="${esc(S.name)}"><button type="button" class="go" data-v="save">${T('saveB')}</button><button type="button" data-v="spec">${T('copySpec')}</button><button type="button" data-v="code">${T('copyCode')}</button></div><ul>${S.saved.map((s, i) => `<li><b>${esc(s.name)}</b><span>${MISSION_T[s.d.mission][L()]}, ${fmt(s.d.span, 'mm')}</span><button type="button" data-v="load" data-i="${i}">${T('load')}</button><button type="button" data-v="del" data-i="${i}">${T('del')}</button></li>`).join('')}</ul><textarea id="code" aria-label="${T('paste')}" placeholder="${T('paste')}"></textarea><div class="row" style="margin-top:8px"><button type="button" data-v="paste">${T('load')}</button></div>`;
}
const copy = async s => { try { await navigator.clipboard.writeText(s); toast(T('copied')); } catch { $('code').value = s; $('code').select(); toast(T('copyFail')); } };
$('save').addEventListener('input', e => { if (e.target.id === 'name') { S.name = e.target.value; persist(); } });
$('save').addEventListener('click', e => {
  const v = e.target.dataset.v, i = +e.target.dataset.i; if (!v) return;
  if (v === 'spec') copy(spec()); if (v === 'code') copy(code(S.d));
  if (v === 'save') { const n = S.name.trim() || T('untitled'), j = S.saved.findIndex(s => s.name === n), o = { name: n, d: JSON.parse(JSON.stringify(S.d)) }; if (j >= 0) S.saved[j] = o; else S.saved.push(o); toast(T(persist() ? 'saved' : 'noStore')); saveBox(); }
  if (v === 'load') { S.name = S.saved[i].name; apply(() => clean(S.saved[i].d)); saveBox(); toast(T('loaded')); }
  if (v === 'del') { S.saved.splice(i, 1); persist(); saveBox(); }
  if (v === 'paste') { const d = decode($('code').value); if (d) { apply(() => d); $('code').value = ''; toast(T('loaded')); } else toast(T('badCode')); }
});

/* ---- calculators ---- */
function calcs() {
  $('calcNote').innerHTML = S.safe ? `${T('calcSafe')} <button type="button" id="calcAll">${T('calcAll')}</button>` : '';
  $('calcs').innerHTML = CALCS.filter(c => !S.safe || !c.est).map(c => `<section class="calc" data-c="${c.id}"><h2>${c.t[L()]}</h2><p>${c.d[L()]}</p>${c.in.map(([k, a, b, u, v], i) => { const { u: un, f } = kk(u); return `<div class="fld"><div class="lb"><label for="c-${c.id}-${k}">${tt(a, b)}</label>${qm(CALC_TIPS[c.id][0][i])}</div><div class="n"><input type="number" step="any" id="c-${c.id}-${k}" value="${num((S.calc[c.id + k] ?? v) * f)}"><span>${un}</span></div></div>`; }).join('')}<dl aria-live="polite"></dl></section>`).join('');
  CALCS.filter(c => !S.safe || !c.est).forEach(runCalc);
}
function runCalc(c) {
  const v = {}; let ok = true; for (const [k, , , u, def] of c.in) { v[k] = S.calc[c.id + k] ?? def; const raw = $(`c-${c.id}-${k}`).value; if (raw === '' || !isFinite(+raw)) ok = false; }
  const rows = c.run(v); document.querySelector(`[data-c=${c.id}] dl`).innerHTML = rows.map(([a, b, x, k, dec], i) => `<div><dt>${tt(a, b)} ${qm(CALC_TIPS[c.id][1][!SAFE || c.id !== 'batq' || i < 3 ? i : i + 1])}</dt><dd>${ok && isFinite(x) ? fmt(x, k, dec) : '–'}</dd></div>`).join('');
}
$('calcNote').addEventListener('click', e => { if (e.target.id === 'calcAll') setSafe(false); });
$('calcs').addEventListener('input', e => { const [, id, k] = e.target.id.split('-'), c = CALCS.find(q => q.id === id), i = c.in.find(q => q[0] === k), v = parseFloat(e.target.value); if (isFinite(v)) S.calc[id + k] = v / kk(i[3]).f; runCalc(c); });

/* ---- wiki ---- */
const low = s => s.toLocaleLowerCase(S.lang === 'tr' ? 'tr' : 'en'), plain = s => s.replace(/<[^>]+>/g, ' ');
function wiki(id) {
  const lg = S.lang, a = WIKI.find(w => w.id === id), i = WIKI.indexOf(a), cur = a || WIKI[0];
  const gl = () => `<div class="scroll"><table class="stack"><thead><tr><th>English</th><th>Türkçe</th><th>${tt('Meaning', 'Anlamı')}</th></tr></thead><tbody>${GLOSS.map(g => `<tr><td><b>${g[0]}</b></td><td><b>${g[1]}</b></td><td>${g[2 + L()]}</td></tr>`).join('')}</tbody></table></div>`;
  $('p-wiki').innerHTML = `<div class="wk${a ? ' art' : ''}"><aside><h2 style="margin:0 0 4px">${T('wikiH')}</h2><p class="sub">${T('wikiSub')}</p><input type="search" id="wq" placeholder="${T('search')}" aria-label="${T('search')}" value="${esc(S.q)}"><nav id="wl"></nav></aside><article><h1>${cur[lg][0]}</h1>${cur.fig ? FIGS[cur.fig](tt, S.lang) : ''}${cur[lg][1] === '@glossary' ? gl() : cur[lg][1]}<div class="pn">${WIKI[(a ? i : 0) + 1] ? `<a href="#wiki-${WIKI[(a ? i : 0) + 1].id}">${T('next')}: ${WIKI[(a ? i : 0) + 1][lg][0]}</a>` : `<a href="#wiki">${T('back')}</a>`}</div></article></div>`;
  const list = () => { const q = low(S.q.trim()), hit = WIKI.filter(w => !q || low(w[lg][0] + plain(w[lg][1])).includes(q) || w.id === 'glossary' && GLOSS.some(g => low(g.join(' ')).includes(q))); $('wl').innerHTML = hit.length ? WIKI_GROUPS.map(([g, e, t]) => { const h = hit.filter(w => w.g === g); return h.length ? `<h3>${tt(e, t)}</h3>` + h.map(w => `<a href="#wiki-${w.id}"${w === cur ? ' aria-current="page"' : ''}>${w[lg][0]}</a>`).join('') : ''; }).join('') : `<p>${T('noHit')}</p>`; $('wl').style.display = q ? 'block' : ''; };
  list(); $('wq').addEventListener('input', e => { S.q = e.target.value; list(); });
  for (const t of $('p-wiki').querySelectorAll('.stack')) { const h = [...t.rows[0].cells].map(c => c.textContent); for (const r of [...t.rows].slice(1)) [...r.cells].forEach((c, j) => { c.dataset.l = h[j]; }); }
}

/* ---- "?" pop-up: hover shows it, a click or tap keeps it open ---- */
let tipAt = null, tipPin = false, tipT, tipY = 0;
function showTip(b, pin) {
  clearTimeout(tipT); const k = b.dataset.tip, n = tipName(k), box = $('tip'), own = TIPS[k], w = FT[k]?.[4] || own[4]; if (pin) tipPin = true;
  if (tipAt !== b) {
    tipAt?.removeAttribute('aria-expanded'); tipAt = b; b.setAttribute('aria-expanded', 'true');
    const fig = tipFig(k, S.d, n, L());
    box.innerHTML = `<div class="th"><b>${n}</b><button type="button" class="tx" aria-label="${T('close')}">×</button></div>${fig ? fig + `<small>${T('tipEx')}</small>` : ''}${FT[k] ? `<p>${FT[k][2 + L()]}</p>` : ''}<p>${own[L()]}</p>${w ? `<a href="#wiki-${w}">${T('more')}</a>` : ''}`;
    box.setAttribute('aria-label', n); box.hidden = false; box.scrollTop = 0;
  }
  box.classList.toggle('pin', tipPin);
  if (innerWidth <= 760) { box.style.left = box.style.top = ''; return; }
  const r = b.getBoundingClientRect(), W = box.offsetWidth; tipY = r.top; const H2 = box.offsetHeight, g = 10;
  let x = r.right + g, y = r.top - 24; if (x + W > innerWidth - 8) { x = r.left + r.width / 2 - W / 2; y = r.bottom + g; if (y + H2 > innerHeight - 8) y = r.top - H2 - g; if (y < 8) { x = r.left - W - g; y = r.top - 24; } }
  box.style.left = clamp(x, 8, Math.max(8, innerWidth - W - 8)) + 'px'; box.style.top = clamp(y, 8, Math.max(8, innerHeight - H2 - 8)) + 'px';
}
function hideTip(focus) { clearTimeout(tipT); const b = tipAt; if (!b) return; tipAt = null; tipPin = false; b.removeAttribute('aria-expanded'); $('tip').hidden = true; if (focus && b.isConnected) b.focus(); }
const mark = e => e.target.closest?.('.qm');
document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const b = mark(e); if (b && !tipPin) { clearTimeout(tipT); tipT = setTimeout(() => b.isConnected && showTip(b), 110); } else if (e.target.closest?.('#tip')) clearTimeout(tipT); });
document.addEventListener('pointerout', e => { if (e.pointerType !== 'mouse' || tipPin || !(mark(e) || e.target.closest?.('#tip')) || e.relatedTarget?.closest?.('#tip')) return; clearTimeout(tipT); tipT = setTimeout(() => hideTip(), 220); });
document.addEventListener('click', e => {
  const b = mark(e);
  if (b) { e.preventDefault(); if (tipAt === b && tipPin) hideTip(); else { tipPin = false; showTip(b, true); if (e.detail === 0) $('tip').focus(); } }
  else if (e.target.closest('.tx')) hideTip(true); else if (e.target.closest('#tip a')) hideTip(); else if (tipAt && !e.target.closest('#tip')) hideTip();
});
addEventListener('keydown', e => { if (e.key === 'Escape' && tipAt) hideTip(true); });
addEventListener('scroll', e => { if (tipAt && innerWidth > 760 && e.target !== $('tip') && Math.abs(tipAt.getBoundingClientRect().top - tipY) > 30) hideTip(); }, true); /* only when the mark itself has moved away */
addEventListener('resize', () => hideTip());

/* ---- pages ---- */
function route(first) {
  hideTip();
  const h = location.hash.slice(1), p = h.startsWith('wiki') ? 'wiki' : h === 'calculators' ? h : 'designer';
  for (const q of ['designer', 'calculators', 'wiki']) { $('p-' + q).hidden = q !== p; const a = document.querySelector(`nav a[href="#${q}"]`); if (q === p) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  if (p === 'wiki') wiki(h.slice(5)); if (p === 'designer' && R) stage();
  if (first !== true) scrollTo(0, 0);
}
addEventListener('hashchange', route);
function lang() {
  document.documentElement.lang = S.lang; for (const e of document.querySelectorAll('[data-t]')) e.textContent = T(e.dataset.t);
  $('lang-en').setAttribute('aria-pressed', S.lang === 'en'); $('lang-tr').setAttribute('aria-pressed', S.lang === 'tr'); $('units').textContent = T(imp() ? 'imperial' : 'metric'); $('units').setAttribute('aria-label', `${T('units')}: ${T(imp() ? 'imperial' : 'metric')}`);
  $('safe').checked = S.safe; hideTip(); $('scq').innerHTML = qm('scores'); form(); results(); saveBox(); calcs(); route(true);
}
function setSafe(v) { S.safe = SAFE = v; $('safe').checked = v; form(); results(); calcs(); }
$('safe').addEventListener('change', e => setSafe(e.target.checked));
$('lang-en').onclick = () => { S.lang = 'en'; lang(); }; $('lang-tr').onclick = () => { S.lang = 'tr'; lang(); };
$('units').onclick = () => { S.units = imp() ? 'm' : 'i'; lang(); };
$('det-0').onclick = () => { S.full = false; form(); persist(); }; $('det-1').onclick = () => { S.full = true; form(); persist(); };
$('undo').onclick = () => hist(back, fwd); $('redo').onclick = () => hist(fwd, back);
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && !/INPUT|TEXTAREA/.test(e.target.tagName) && !$('p-designer').hidden) { const k = e.key.toLowerCase(); if (k === 'z' && !e.shiftKey) { e.preventDefault(); hist(back, fwd); } else if (k === 'y' || k === 'z') { e.preventDefault(); hist(fwd, back); } } });

const hot = window.claude?.hot, start = s => {
  const o = { ...store, ...(s || {}) };
  S.lang = o.lang === 'tr' || o.lang === 'en' ? o.lang : (navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en';
  S.units = o.units === 'i' ? 'i' : 'm'; S.full = !!o.full; S.safe = SAFE = o.safe !== false; S.name = typeof o.name === 'string' ? o.name.slice(0, 60) : '';
  S.saved = Array.isArray(o.saved) ? o.saved.map(x => ({ name: String(x?.name ?? '').slice(0, 60), d: clean(x?.d) })).filter(x => x.d) : [];
  if (o.calc && typeof o.calc === 'object') for (const k in o.calc) if (isFinite(o.calc[k])) S.calc[k] = +o.calc[k];
  S.d = clean(o.d) || autosize('trainer', 1400); lang();
};
hot?.snapshot?.(() => ({ d: S.d, lang: S.lang, units: S.units, full: S.full, safe: S.safe, name: S.name, saved: S.saved, calc: S.calc }));
if (hot?.ready) hot.ready(start); else start(hot?.data);
}
