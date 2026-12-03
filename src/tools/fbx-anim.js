// Reads the animation stacks of an FBX skeleton file (Blender export, cm, y up) and samples world rotations / pelvis positions at 30 fps.
// Used by tools/sh-anim.js. Exports { load(path) -> { bones, stacks, sample(stackName, frame) } }.
const P = require('./fbxparse.js'), fs = require('fs');
const TICK = 46186158000;
function qmul(a, b) { return [a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1], a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0], a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3], a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]]; }
function qinv(a) { return [-a[0], -a[1], -a[2], a[3]]; }
function qaxis(ax, r) { const s = Math.sin(r / 2); const v = [0, 0, 0, Math.cos(r / 2)]; v[ax] = s; return v; }
function qeuler(x, y, z) { const D = Math.PI / 180; return qmul(qaxis(2, z * D), qmul(qaxis(1, y * D), qaxis(0, x * D))); } // FBX XYZ order: R = Rz Ry Rx
function qrot(q, v) { const p = qmul(qmul(q, [v[0], v[1], v[2], 0]), qinv(q)); return [p[0], p[1], p[2]]; }
function load(path) {
  const t = P(fs.readFileSync(path)), o = t.find(n => n.name === 'Objects'), cons = t.find(n => n.name === 'Connections').kids.map(k => k.props);
  const model = {}, order = [];
  o.kids.filter(k => k.name === 'Model').forEach(m => { const nm = String(m.props[1]).split('\0')[0]; const pr = m.kids.find(k => k.name === 'Properties70').kids; const g = n => { const p = pr.find(x => x[0] === n || x.props && x.props[0] === n); return p ? (p.props || p).slice(4, 7) : null; }; model[m.props[0]] = { id: m.props[0], name: nm, t: g('Lcl Translation') || [0, 0, 0], r: g('Lcl Rotation') || [0, 0, 0], parent: null }; order.push(model[m.props[0]]); });
  cons.forEach(c => { if (c[0] === 'OO' && model[c[1]] && model[c[2]]) model[c[1]].parent = model[c[2]]; });
  const curves = {}; o.kids.filter(k => k.name === 'AnimationCurve').forEach(k => { curves[k.props[0]] = { t: k.kids.find(x => x.name === 'KeyTime').props[0], v: k.kids.find(x => x.name === 'KeyValueFloat').props[0] }; });
  const cnode = {}; o.kids.filter(k => k.name === 'AnimationCurveNode').forEach(k => cnode[k.props[0]] = { id: k.props[0], model: null, prop: null, ch: {}, layer: null });
  cons.forEach(c => { if (c[0] === 'OP' && cnode[c[1]] && model[c[2]]) { cnode[c[1]].model = model[c[2]]; cnode[c[1]].prop = c[3]; } if (c[0] === 'OP' && curves[c[1]] && cnode[c[2]]) cnode[c[2]].ch[c[3].slice(2)] = curves[c[1]]; });
  const layers = {}; o.kids.filter(k => k.name === 'AnimationLayer').forEach(k => layers[k.props[0]] = { id: k.props[0], nodes: [], stack: null });
  const stacks = {}; o.kids.filter(k => k.name === 'AnimationStack').forEach(k => { const nm = String(k.props[1]).split('\0')[0].replace(/^Root\|/, ''); stacks[k.props[0]] = { name: nm, id: k.props[0], nodes: [], dur: 0 }; });
  cons.forEach(c => { if (c[0] === 'OO' && cnode[c[1]] && layers[c[2]]) layers[c[2]].nodes.push(cnode[c[1]]); if (c[0] === 'OO' && layers[c[1]] && stacks[c[2]]) layers[c[1]].stack = stacks[c[2]]; });
  Object.values(layers).forEach(l => { if (l.stack) l.stack.nodes = l.nodes; });
  const st = {}; Object.values(stacks).forEach(s => { st[s.name] = s; let m = 0; s.nodes.forEach(n => Object.values(n.ch).forEach(c => { m = Math.max(m, c.t[c.t.length - 1]); })); s.dur = m / TICK; });
  function ev(c, tk) { const T = c.t; let lo = 0, hi = T.length - 1; if (tk <= T[0]) return c.v[0]; if (tk >= T[hi]) return c.v[hi]; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m] <= tk) lo = m; else hi = m; } const k = (tk - T[lo]) / (T[hi] - T[lo]); return c.v[lo] + (c.v[hi] - c.v[lo]) * k; }
  // world rotation (quaternion) and position of every model at time sec in a stack
  function sample(stackName, sec) {
    const s = st[stackName], tk = sec * TICK, loc = {};
    order.forEach(m => loc[m.id] = { t: m.t.slice(), r: m.r.slice() });
    s.nodes.forEach(n => { if (!n.model) return; const L = loc[n.model.id], a = n.prop === 'Lcl Translation' ? L.t : n.prop === 'Lcl Rotation' ? L.r : null; if (!a) return; ['X', 'Y', 'Z'].forEach((ax, i) => { if (n.ch[ax]) a[i] = ev(n.ch[ax], tk); }); });
    const W = {}; const get = m => { if (W[m.id]) return W[m.id]; const L = loc[m.id], q = qeuler(L.r[0], L.r[1], L.r[2]); if (!m.parent) return W[m.id] = { q, p: L.t.slice() }; const pw = get(m.parent), pp = qrot(pw.q, L.t); return W[m.id] = { q: qmul(pw.q, q), p: [pw.p[0] + pp[0], pw.p[1] + pp[1], pw.p[2] + pp[2]] }; };
    const out = {}; order.forEach(m => out[m.name] = get(m)); return out;
  }
  return { bones: order, stacks: st, sample };
}
// bind (rest) world rotations from the clusters of a skinned FBX: { boneName: quaternion }
function bindRot(path) {
  const t = P(fs.readFileSync(path)), o = t.find(n => n.name === 'Objects'), cons = t.find(n => n.name === 'Connections').kids.map(k => k.props), names = {};
  o.kids.filter(k => k.name === 'Model').forEach(m => names[m.props[0]] = String(m.props[1]).split('\0')[0]);
  const out = {};
  o.kids.filter(k => k.name === 'Deformer' && k.props[2] === 'Cluster').forEach(c => {
    const bone = cons.find(k => k[0] === 'OO' && k[2] === c.props[0] && names[k[1]]); if (!bone) return; const m = c.kids.find(k => k.name === 'TransformLink').props[0];
    // column-major 4x4 -> rotation matrix (normalise columns), then quaternion
    const c0 = [m[0], m[1], m[2]], c1 = [m[4], m[5], m[6]], c2 = [m[8], m[9], m[10]], n = v => Math.hypot(v[0], v[1], v[2]);
    const r = [[c0[0] / n(c0), c1[0] / n(c1), c2[0] / n(c2)], [c0[1] / n(c0), c1[1] / n(c1), c2[1] / n(c2)], [c0[2] / n(c0), c1[2] / n(c1), c2[2] / n(c2)]];
    const tr = r[0][0] + r[1][1] + r[2][2]; let q;
    if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; q = [(r[2][1] - r[1][2]) / s, (r[0][2] - r[2][0]) / s, (r[1][0] - r[0][1]) / s, s / 4]; }
    else if (r[0][0] > r[1][1] && r[0][0] > r[2][2]) { const s = Math.sqrt(1 + r[0][0] - r[1][1] - r[2][2]) * 2; q = [s / 4, (r[0][1] + r[1][0]) / s, (r[0][2] + r[2][0]) / s, (r[2][1] - r[1][2]) / s]; }
    else if (r[1][1] > r[2][2]) { const s = Math.sqrt(1 + r[1][1] - r[0][0] - r[2][2]) * 2; q = [(r[0][1] + r[1][0]) / s, s / 4, (r[1][2] + r[2][1]) / s, (r[0][2] - r[2][0]) / s]; }
    else { const s = Math.sqrt(1 + r[2][2] - r[0][0] - r[1][1]) * 2; q = [(r[0][2] + r[2][0]) / s, (r[1][2] + r[2][1]) / s, s / 4, (r[1][0] - r[0][1]) / s]; }
    out[names[bone[1]]] = { q, p: [m[12], m[13], m[14]] };
  });
  return out;
}
module.exports = { load, bindRot, qmul, qinv, qrot, TICK };
