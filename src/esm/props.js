import { T } from './th3.js';
import { P } from './pt3b.js';
import { PROPPACK } from './propdata.js';
/* ---- Synty props packed by tools/prop-pack.js (PROPPACK in propdata.js) ----
   propBuild(THREE, id, o) returns a Group in meters, standing on y 0, centered in x and z, facing +z.
   o.h: target height in m, o.w: target width (x) in m, o.s: plain scale (1 = the pack's real size).
   o.tint: { '#rrggbb': '#rrggbb' } recolors matching triangle colors (exact match after packing).
   o.noGlow: draw emissive triangles like the rest. Each mesh of the prop is its own child group named after the
   part, placed at its rotation pivot (userData.parts[name]), so wheels, lids and arms can turn in place. */
const PROP_GEO = {};
function propDecode(T, it, k) {
  const key = it.src + ':' + k; if (PROP_GEO[key]) return PROP_GEO[key];
  const pt = it.parts[k], b = s => { const r = atob(s), u = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; };
  const pu = b(pt.p), q = new Int16Array(pu.buffer), c = b(pt.c), n = q.length / 9, piv = pt.piv || [0, 0, 0];
  const out = { base: [], glow: [], piv };
  for (let t = 0; t < n; t++) { const g = c[t * 4 + 3] ? out.glow : out.base; g.push(t); }
  const mk = list => { if (!list.length) return null; const P = new Float32Array(list.length * 9), C = new Float32Array(list.length * 9), cols = new Uint8Array(list.length * 3);
    list.forEach((t, j) => { for (let v = 0; v < 3; v++) for (let a = 0; a < 3; a++) { P[j * 9 + v * 3 + a] = q[t * 9 + v * 3 + a] / (it.qs || 20) - piv[a]; C[j * 9 + v * 3 + a] = c[t * 4 + a] / 255; } cols[j * 3] = c[t * 4]; cols[j * 3 + 1] = c[t * 4 + 1]; cols[j * 3 + 2] = c[t * 4 + 2]; });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3)); g.computeVertexNormals(); g.userData.cols = cols; return g; };
  out.baseG = mk(out.base); out.glowG = mk(out.glow);
  return (PROP_GEO[key] = out);
}
function propTint(T, g, tint) {
  if (!g || !tint) return g; const keys = Object.keys(tint).map(h => [parseInt(h.slice(1), 16), new T.Color(tint[h])]);
  const g2 = g.clone(), C = g2.attributes.color.array, cols = g.userData.cols;
  for (let j = 0; j < cols.length / 3; j++) { const hex = (cols[j * 3] << 16) | (cols[j * 3 + 1] << 8) | cols[j * 3 + 2], m = keys.find(x => x[0] === hex); if (m) for (let v = 0; v < 3; v++) { C[j * 9 + v * 3] = m[1].r; C[j * 9 + v * 3 + 1] = m[1].g; C[j * 9 + v * 3 + 2] = m[1].b; } }
  return g2;
}
const PROP_MAT = {};
function propMats(T) {
  if (!PROP_MAT.base) { PROP_MAT.base = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); PROP_MAT.glow = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }); }
  return PROP_MAT;
}
function propHas(id) { return typeof PROPPACK !== 'undefined' && !!PROPPACK[id]; }
function propBuild(T, id, o) {
  o = o || {}; const it = typeof PROPPACK !== 'undefined' && PROPPACK[id]; if (!it) return null;
  const M = propMats(T), root = new T.Group(), inner = new T.Group(); root.add(inner); root.name = id; root.userData.parts = {}; root.userData.prop = id;
  const bb = it.bb, cx = (bb[0][0] + bb[1][0]) / 2, cz = (bb[0][2] + bb[1][2]) / 2, size = [bb[1][0] - bb[0][0], bb[1][1] - bb[0][1], bb[1][2] - bb[0][2]];
  it.parts.forEach((pt, k) => {
    const d = propDecode(T, it, k), pg = new T.Group(); pg.name = pt.n; pg.position.set(d.piv[0], d.piv[1], d.piv[2]); inner.add(pg); root.userData.parts[pt.n] = pg;
    if (d.baseG) { const m = new T.Mesh(propTint(T, d.baseG, o.tint), M.base); m.castShadow = m.receiveShadow = true; pg.add(m); }
    if (d.glowG) { const m = new T.Mesh(propTint(T, d.glowG, o.tint), o.noGlow ? M.base : M.glow); pg.add(m); }
  });
  inner.position.set(-cx, -bb[0][1], -cz);
  const s = o.h ? o.h / size[1] * 100 : o.w ? o.w / size[0] * 100 : (o.s || 1);
  inner.scale.set(0.01 * s, 0.01 * s, 0.01 * s); inner.position.multiplyScalar(0.01 * s);
  root.userData.size = size.map(x => x * 0.01 * s);
  return root;
}

export { PROP_GEO, propDecode, propTint, PROP_MAT, propMats, propHas, propBuild };
