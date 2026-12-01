// Packs static Synty props (binary FBX, cm, y up, vertices already placed) into src/propdata.js (PROPPACK).
// usage: node tools/prop-pack.js <manifest.json> <texDir> <out.js>
//   manifest: [{ id, f: fbxPath, t: texKey, e: emissionTexKey (optional), u: unit to cm (100 for POLYGON City, which is in meters) }]
//   texDir holds <key>.rgb (raw RGB) and <key>.wh ("w h") dumped from the pack PNGs (PIL im.convert('RGB').tobytes()).
// Each triangle gets one color: the texture pixel under its UV centroid (Synty atlases are flat swatches).
// A triangle whose emission pixel is bright is flagged and drawn glowing. Every mesh stays its own part with its
// rotation pivot, so wheels, arms and lids can be animated. Positions are int16 in 1/20 cm (or `qs` units per cm for props bigger than +-16 m).
const parse = require('./fbxparse.js'), fs = require('fs'), path = require('path');
const [, , MAN, TEX, OUT] = process.argv, nm = s => String(s).split('\0')[0];
const texCache = {};
function tex(k) {
  if (!k) return null; if (texCache[k]) return texCache[k];
  const [w, h] = fs.readFileSync(path.join(TEX, k + '.wh'), 'utf8').split(' ').map(Number);
  return (texCache[k] = { w, h, d: fs.readFileSync(path.join(TEX, k + '.rgb')) });
}
function px(T, u, v) { u -= Math.floor(u); v -= Math.floor(v); const x = Math.min(T.w - 1, Math.floor(u * T.w)), y = Math.min(T.h - 1, Math.floor((1 - v) * T.h)), o = (y * T.w + x) * 3; return [T.d[o], T.d[o + 1], T.d[o + 2]]; }
function read(f) {
  const t = parse(fs.readFileSync(f)), obj = t.find(n => n.name === 'Objects'), con = t.find(n => n.name === 'Connections');
  const models = {}; obj.kids.filter(k => k.name === 'Model').forEach(m => {
    const P = m.kids.find(k => k.name === 'Properties70'), g = n => { const q = P && P.kids.find(k => nm(k.props[0]) === n); return q ? [+q.props[4], +q.props[5], +q.props[6]] : null; };
    models[m.props[0]] = { name: nm(m.props[1]), piv: g('RotationPivot'), T: g('Lcl Translation'), R: g('Lcl Rotation'), S: g('Lcl Scaling') };
  });
  const modelOf = {}; con.kids.filter(k => k.props[0] === 'OO').forEach(k => { if (models[k.props[2]]) modelOf[k.props[1]] = models[k.props[2]]; });
  return obj.kids.filter(k => k.name === 'Geometry').map(g => {
    const K = n => g.kids.find(x => x.name === n), U = K('LayerElementUV'), md = modelOf[g.props[0]] || { name: 'part' };
    return { name: md.name, piv: md.piv, T: md.T, R: md.R, S: md.S, V: K('Vertices').props[0], PI: K('PolygonVertexIndex').props[0], uu: U && U.kids.find(x => x.name === 'UV').props[0], uidx: U && (U.kids.find(x => x.name === 'UVIndex') || { props: [null] }).props[0], umap: U && nm(U.kids.find(x => x.name === 'MappingInformationType').props[0]) };
  });
}
// Lcl transform of a model (only used when the file actually carries one; Synty props usually have none)
function xf(g) {
  const T = g.T || [0, 0, 0], R = (g.R || [0, 0, 0]).map(a => a * Math.PI / 180), S = g.S || [1, 1, 1];
  const [cx, cy, cz] = R.map(Math.cos), [sx, sy, sz] = R.map(Math.sin);
  // FBX euler XYZ: v' = Rz * Ry * Rx * (S v)
  return p => { let [x, y, z] = [p[0] * S[0], p[1] * S[1], p[2] * S[2]];
    [y, z] = [y * cx - z * sx, y * sx + z * cx]; [x, z] = [x * cy + z * sy, -x * sy + z * cy]; [x, y] = [x * cz - y * sz, x * sz + y * cz];
    return [x + T[0], y + T[1], z + T[2]]; };
}
const b64 = ta => Buffer.from(ta.buffer, ta.byteOffset, ta.byteLength).toString('base64');
const items = {};
JSON.parse(fs.readFileSync(MAN, 'utf8')).forEach(it => {
  const A = tex(it.t), E = tex(it.e), parts = [];
  let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  read(it.f).forEach(g => {
    const tr = (g.T || g.R || g.S) ? xf(g) : (p => p), P = [], C = [];
    let poly = [];
    const corner = ci => { const v = ci.v, U = it.u || 1, p = tr([g.V[v * 3], g.V[v * 3 + 1], g.V[v * 3 + 2]]).map(x => x * U); let uv = [0, 0];
      if (g.uu) { const k = g.umap === 'ByControlPoint' ? v : (g.uidx ? g.uidx[ci.c] : ci.c); uv = [g.uu[k * 2], g.uu[k * 2 + 1]]; } return { p, uv }; };
    for (let i = 0; i < g.PI.length; i++) { let v = g.PI[i]; const end = v < 0; if (end) v = -v - 1; poly.push({ v, c: i });
      if (end) { for (let k = 1; k < poly.length - 1; k++) { const tri = [poly[0], poly[k], poly[k + 1]].map(corner);
          tri.forEach(c => { P.push(...c.p); for (let a = 0; a < 3; a++) { mn[a] = Math.min(mn[a], c.p[a]); mx[a] = Math.max(mx[a], c.p[a]); } });
          const u = (tri[0].uv[0] + tri[1].uv[0] + tri[2].uv[0]) / 3, w = (tri[0].uv[1] + tri[1].uv[1] + tri[2].uv[1]) / 3;
          const em = E ? px(E, u, w) : [0, 0, 0], glow = em[0] + em[1] + em[2] > 240 ? 1 : 0, col = glow ? em : A ? px(A, u, w) : [200, 200, 200]; // glowing parts take the emission color (neon, bulbs)
          C.push(col[0], col[1], col[2], glow); }
        poly = []; } }
    parts.push({ P, n: g.name.replace(it.strip || /^$/, ''), piv: (g.piv && g.piv.some(v => v) ? g.piv : g.T && /wheel/i.test(g.name) ? g.T : null) ? (g.piv && g.piv.some(v => v) ? g.piv : g.T).map(x => +(x * (it.u || 1)).toFixed(2)) : null, /* wheels without a pivot turn about their own placement */ c: Buffer.from(C).toString('base64') });
  });
  // int16 positions: 1/20 cm while the prop fits in +-16 m, coarser (qs per item) for big ones (buildings, mountains); without this they wrapped around
  let ma = 1; parts.forEach(p => p.P.forEach(v => { ma = Math.max(ma, Math.abs(v)); })); const qs = ma * 20 > 32000 ? Math.floor(32000 / ma * 100) / 100 : 20;
  parts.forEach(p => { const q = new Int16Array(p.P.length); for (let i = 0; i < p.P.length; i++) q[i] = Math.round(p.P[i] * qs); p.p = b64(q); delete p.P; });
  items[it.id] = { src: path.basename(it.f, '.fbx'), ...(qs !== 20 ? { qs } : {}), bb: [mn.map(x => +x.toFixed(1)), mx.map(x => +x.toFixed(1))], parts };
  const tris = parts.reduce((s, p) => s + Buffer.from(p.p, 'base64').length / 18, 0);
  console.log(it.id.padEnd(14), path.basename(it.f).padEnd(40), 'tris', String(tris).padStart(5), 'size cm', mx.map((x, a) => (x - mn[a]).toFixed(0)).join('x'));
});
fs.writeFileSync(OUT, '// generated by tools/prop-pack.js, do not edit\nconst PROPPACK = ' + JSON.stringify(items) + ';\n');
console.log('wrote', OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + ' KB');
