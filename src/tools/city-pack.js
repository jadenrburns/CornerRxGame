// Packs Synty POLYGON City FBX files into src/citydata.js (compact, welded, indexed meshes).
// usage: node tools/city-pack.js <cityDir> <out.js> <name1> <name2> ...   (names without .fbx; Veh/ and Characters/Unreal_Characters/ are searched too)
// Rules learned from the pack (see CLAUDE.md "City pack"): buildings/props/env are in METERS, vehicles and characters in CENTIMETERS (-> x0.01);
// vehicle wheels/doors are separate meshes placed by a node translation; two files are ASCII FBX; FBX UVs go straight into three.js (no V flip).
const parse = require('./fbxparse.js'), fs = require('fs'), path = require('path');
const [, , DIR, OUT, ...NAMES] = process.argv, nm = s => String(s).split('\0')[0];
const find = n => ['', 'Veh/', 'Characters/Unreal_Characters/', 'Characters/'].map(d => path.join(DIR, 'FBX', d + n + '.fbx')).find(fs.existsSync);
const catOf = f => /\/Veh\//.test(f) ? 'veh' : /\/Characters\//.test(f) ? 'chr' : /SM_Bld_/.test(f) ? 'bld' : /SM_Env_/.test(f) ? 'env' : 'prop';
const SCALE = { veh: 0.01, chr: 0.01, bld: 1, env: 1, prop: 1 };
function asciiGeos(txt) { // minimal ASCII FBX reader: one record per Geometry block
  const out = [], arr = (blk, key) => { const m = new RegExp(key + ':\\s*\\*\\d+\\s*\\{\\s*a:\\s*([^}]*)\\}').exec(blk); return m ? m[1].split(',').map(Number) : null; };
  const parts = txt.split(/\n\s*Geometry:\s*\d+,/).slice(1);
  parts.forEach(b => { const blk = b.split(/\n\s*(?:Model|Material|Deformer|Texture):\s*\d+,/)[0]; const V = arr(blk, 'Vertices'), PI = arr(blk, 'PolygonVertexIndex'); if (V && PI) out.push({ V, PI, nn: arr(blk, 'Normals'), uu: arr(blk, 'UV'), uidx: arr(blk, 'UVIndex'), name: 'Mesh' }); });
  return out;
}
function binGeos(buf) {
  const t = parse(buf), obj = t.find(n => n.name === 'Objects'), con = t.find(n => n.name === 'Connections');
  const models = {}; obj.kids.filter(k => k.name === 'Model').forEach(m => { const p70 = m.kids.find(k => k.name === 'Properties70'), g = n => { const q = p70 && p70.kids.find(k => k.props[0] === n); return q ? [+q.props[4], +q.props[5], +q.props[6]] : null; }; models[m.props[0]] = { name: nm(m.props[1]), T: g('Lcl Translation'), R: g('Lcl Rotation'), S: g('Lcl Scaling') }; });
  const modelOf = {}; con.kids.filter(k => k.props[0] === 'OO').forEach(k => { if (models[k.props[2]]) modelOf[k.props[1]] = models[k.props[2]]; });
  const geos = binGeos2(obj, con, modelOf);
  const bm = obj.kids.filter(k => k.name === 'Model' && k.props[2] === 'LimbNode'), bi = {}; bm.forEach((m, i) => bi[m.props[0]] = i);
  if (bm.length) { // skin: bone list with parents and bind world matrices (from the cluster TransformLink, centimeters, y up), per-vertex weights
    const bones = bm.map(m => ({ n: nm(m.props[1]), p: -1, m: null })), byId = {}; obj.kids.forEach(k => { if (typeof k.props[0] === 'number') byId[k.props[0]] = k; });
    con.kids.filter(k => k.props[0] === 'OO').forEach(k => { if (bi[k.props[1]] !== undefined && bi[k.props[2]] !== undefined) bones[bi[k.props[1]]].p = bi[k.props[2]]; });
    const W = {};
    con.kids.filter(k => k.props[0] === 'OO').forEach(k => { const c = byId[k.props[2]]; if (!c || c.name !== 'Deformer' || c.props[2] !== 'Cluster' || bi[k.props[1]] === undefined) return;
      const b = bi[k.props[1]], I = c.kids.find(x => x.name === 'Indexes'), Wt = c.kids.find(x => x.name === 'Weights'); bones[b].m = Array.from(c.kids.find(x => x.name === 'TransformLink').props[0]).map(x => +x.toFixed(5));
      if (I) for (let j = 0; j < I.props[0].length; j++) (W[I.props[0][j]] = W[I.props[0][j]] || []).push([b, Wt.props[0][j]]); });
    geos.skin = { bones, W };
  }
  return geos;
}
function binGeos2(obj, con, modelOf) {
  return obj.kids.filter(k => k.name === 'Geometry').map(g => { const K = n => g.kids.find(x => x.name === n), N = K('LayerElementNormal'), U = K('LayerElementUV'), md = modelOf[g.props[0]] || {};
    return { V: K('Vertices').props[0], PI: K('PolygonVertexIndex').props[0], nn: N && N.kids.find(x => x.name === 'Normals').props[0], uu: U && U.kids.find(x => x.name === 'UV').props[0], uidx: U && (U.kids.find(x => x.name === 'UVIndex') || {props:[null]}).props[0], name: md.name || 'Mesh', T: md.T, R: md.R, S: md.S }; });
}
const b64 = ta => Buffer.from(ta.buffer, ta.byteOffset, ta.byteLength).toString('base64');
function pack(f) {
  const buf = fs.readFileSync(f), ascii = buf.slice(0, 18).toString() !== 'Kaydara FBX Binary', cat = catOf(f), geos = ascii ? asciiGeos(buf.toString('latin1')) : binGeos(buf), parts = [];
  geos.forEach(g => {
    const pos = [], nor = [], uv = [], idx = [], sv = [], map = new Map(); let poly = [];
    const vert = ci => { const v = ci.v, u = g.uidx ? g.uidx[ci.c] : ci.c, p = [g.V[v * 3], g.V[v * 3 + 1], g.V[v * 3 + 2]], n = g.nn ? [g.nn[ci.c * 3], g.nn[ci.c * 3 + 1], g.nn[ci.c * 3 + 2]] : [0, 1, 0], t = g.uu ? [g.uu[u * 2], g.uu[u * 2 + 1]] : [0, 0], k = p.concat(n, t).map(x => Math.round(x * 1000)).join(',');
      let i = map.get(k); if (i === undefined) { i = pos.length / 3; map.set(k, i); sv.push(v); pos.push(...p); nor.push(...n); uv.push(...t); } return i; };
    for (let i = 0; i < g.PI.length; i++) { let v = g.PI[i]; const end = v < 0; if (end) v = -v - 1; poly.push({ v, c: i }); if (end) { for (let k = 1; k < poly.length - 1; k++) idx.push(vert(poly[0]), vert(poly[k]), vert(poly[k + 1])); poly = []; } }
    let si = null, sw = null;
    if (geos.skin && geos.length === 1) { si = new Uint8Array(sv.length * 4); sw = new Uint8Array(sv.length * 4); sv.forEach((v, i) => { const a = (geos.skin.W[v] || []).slice().sort((x, y) => y[1] - x[1]).slice(0, 4), tot = a.reduce((t, x) => t + x[1], 0) || 1; let sum = 0; a.forEach((x, q) => { si[i * 4 + q] = x[0]; sw[i * 4 + q] = Math.round(x[1] / tot * 255); sum += sw[i * 4 + q]; }); if (a.length) sw[i * 4] += 255 - sum; }); }
    const name = g.name, glass = /glass/i.test(name), plate = /plates?$/i.test(name);
    parts.push({ n: name, glass: glass ? 1 : 0, off: g.T && g.T.some(x => x) ? g.T.map(x => +x.toFixed(3)) : null, rot: g.R && g.R.some(x => x) ? g.R.map(x => +x.toFixed(3)) : null, sc: g.S && g.S.some(x => x !== 1) ? g.S.map(x => +x.toFixed(4)) : null, np: pos.length / 3, p: b64(new Float32Array(pos)), nr: b64(new Int8Array(nor.map(x => Math.round(Math.max(-1, Math.min(1, x)) * 127)))), uv: b64(new Float32Array(uv)), i: b64(pos.length / 3 > 65535 ? new Uint32Array(idx) : new Uint16Array(idx)), i32: pos.length / 3 > 65535 ? 1 : 0, plate: plate ? 1 : 0, si: si ? b64(si) : undefined, sw: sw ? b64(sw) : undefined });
  });
  return { cat, ascii, unit: SCALE[cat], parts, bones: geos.skin ? geos.skin.bones : undefined };
}
const assets = {}; NAMES.forEach(n => { const f = find(n); if (!f) { console.log('missing', n); return; } assets[n] = pack(f); const a = assets[n], tris = a.parts.reduce((s, p) => s + (p.i.length * 3 / 4) / (p.i32 ? 4 : 2) / 3, 0); console.log(n, a.cat, a.ascii ? 'ASCII' : 'bin', 'parts', a.parts.length, 'tris~', Math.round(tris)); });
const tex = {}; ['PolygonCity_Texture_01_A'].forEach(t => tex[t] = 'data:image/png;base64,' + fs.readFileSync(path.join(DIR, 'Textures', t + '.png')).toString('base64'));
fs.writeFileSync(OUT, '// generated by tools/city-pack.js, do not edit\nconst CITYPACK = ' + JSON.stringify({ tex, assets }) + ';\n');
console.log('wrote', OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + ' KB');
