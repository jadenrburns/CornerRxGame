// Packs a SIDEKICK character (a .sk file from the unitypackage = list of modular part FBX files) into one data file.
// usage: node tools/sk-pack.js <unpackedDir> <out.js> <name> <Starter_01.sk path inside the package, e.g. Starter/Starter_01/Starter_01.sk>
// unpackedDir = the unitypackage extracted with tar (GUID folders each holding asset / pathname). Each part is a skinned mesh on the shared 88-bone rig,
// with body-type blend shapes (defaultBuff, defaultHeavy, defaultSkinny, masculineFeminine). Units: cm, y up, +z forward (-> x0.01 at runtime).
const parse = require('./fbxparse.js'), fs = require('fs'), path = require('path');
const [, , DIR, OUT, NAME, SKPATH] = process.argv, nm = s => String(s).split('\0')[0];
const idx = {}; fs.readdirSync(DIR).forEach(d => { const pf = path.join(DIR, d, 'pathname'); if (fs.existsSync(pf)) idx[fs.readFileSync(pf, 'utf8').split('\n')[0].trim()] = path.join(DIR, d, 'asset'); });
const byEnd = e => Object.keys(idx).find(k => k.endsWith(e));
const sk = fs.readFileSync(fs.existsSync(SKPATH) ? SKPATH : idx[byEnd('/' + SKPATH)], 'utf8').replace(/\r/g, ''), parts = [...sk.matchAll(/- Name: (\S+)\s+PartType: (\S+)/g)].map(m => ({ name: m[1], type: m[2] }));
const BODY = ['defaultBuff', 'defaultHeavy', 'defaultSkinny', 'masculineFeminine'];
const b64 = ta => Buffer.from(ta.buffer, ta.byteOffset, ta.byteLength).toString('base64');
const G = { names: [], par: [], m: [] }, gi = {}; // global bone list, by name
function bone(n, p, m) { if (gi[n] === undefined) { gi[n] = G.names.length; G.names.push(n); G.par.push(p); G.m.push(m); } else if (!G.m[gi[n]] && m) G.m[gi[n]] = m; return gi[n]; }
function pack(p) {
  const file = idx[byEnd('/' + p.name + '.fbx')]; if (!file) { console.log('missing', p.name); return null; }
  const t = parse(fs.readFileSync(file)), obj = t.find(n => n.name === 'Objects'), con = t.find(n => n.name === 'Connections'), byId = {}; obj.kids.forEach(k => { if (typeof k.props[0] === 'number') byId[k.props[0]] = k; });
  const bm = obj.kids.filter(k => k.name === 'Model' && k.props[2] === 'LimbNode'), bi = {}; bm.forEach((m, i) => bi[m.props[0]] = i);
  const OO = con.kids.filter(k => k.props[0] === 'OO'), local = bm.map(m => ({ n: nm(m.props[1]), p: -1, m: null }));
  OO.forEach(k => { if (bi[k.props[1]] !== undefined && bi[k.props[2]] !== undefined) local[bi[k.props[1]]].p = bi[k.props[2]]; });
  const W = {};
  OO.forEach(k => { const c = byId[k.props[2]]; if (!c || c.name !== 'Deformer' || c.props[2] !== 'Cluster' || bi[k.props[1]] === undefined) return; const b = bi[k.props[1]], I = c.kids.find(x => x.name === 'Indexes'), Wt = c.kids.find(x => x.name === 'Weights');
    local[b].m = Array.from(c.kids.find(x => x.name === 'TransformLink').props[0]).map(x => +x.toFixed(5)); if (I) for (let j = 0; j < I.props[0].length; j++) (W[I.props[0][j]] = W[I.props[0][j]] || []).push([b, Wt.props[0][j]]); });
  local.forEach(b => bone(b.n, -1, null)); local.forEach(b => { const g = gi[b.n]; if (b.p >= 0) G.par[g] = gi[local[b.p].n]; if (b.m) G.m[g] = b.m; });
  const g = obj.kids.filter(k => k.name === 'Geometry').find(x => x.props[2] === 'Mesh'), K = n => g.kids.find(x => x.name === n), V = K('Vertices').props[0], PI = K('PolygonVertexIndex').props[0], N = K('LayerElementNormal'), U = K('LayerElementUV'), nn = N && N.kids.find(x => x.name === 'Normals').props[0], uu = U && U.kids.find(x => x.name === 'UV').props[0], uix = U && (U.kids.find(x => x.name === 'UVIndex') || { props: [null] }).props[0];
  const pos = [], nor = [], uv = [], ix = [], sv = [], map = new Map(); let poly = [];
  const vert = ci => { const v = ci.v, u = uix ? uix[ci.c] : ci.c, pp = [V[v * 3], V[v * 3 + 1], V[v * 3 + 2]], n = nn ? [nn[ci.c * 3], nn[ci.c * 3 + 1], nn[ci.c * 3 + 2]] : [0, 1, 0], tt = uu ? [uu[u * 2], uu[u * 2 + 1]] : [0, 0], key = pp.concat(n, tt).map(x => Math.round(x * 1000)).join(','); let i = map.get(key); if (i === undefined) { i = pos.length / 3; map.set(key, i); sv.push(v); pos.push(...pp); nor.push(...n); uv.push(...tt); } return i; };
  for (let i = 0; i < PI.length; i++) { let v = PI[i]; const end = v < 0; if (end) v = -v - 1; poly.push({ v, c: i }); if (end) { for (let k = 1; k < poly.length - 1; k++) ix.push(vert(poly[0]), vert(poly[k]), vert(poly[k + 1])); poly = []; } }
  const si = new Uint8Array(sv.length * 4), sw = new Uint8Array(sv.length * 4);
  sv.forEach((v, i) => { const a = (W[v] || []).slice().sort((x, y) => y[1] - x[1]).slice(0, 4), tot = a.reduce((s, x) => s + x[1], 0) || 1; let sum = 0; a.forEach((x, q) => { si[i * 4 + q] = gi[local[x[0]].n]; sw[i * 4 + q] = Math.round(x[1] / tot * 255); sum += sw[i * 4 + q]; }); if (a.length) sw[i * 4] += 255 - sum; });
  // blend shapes: sparse deltas per original control point -> every welded vertex that came from it
  const morph = {}, shapes = obj.kids.filter(k => k.name === 'Geometry' && k.props[2] === 'Shape');
  shapes.forEach(s => { const name = nm(s.props[1]); if (!BODY.includes(name)) return; const I = s.kids.find(x => x.name === 'Indexes').props[0], D = s.kids.find(x => x.name === 'Vertices').props[0], dm = new Map(); for (let j = 0; j < I.length; j++) dm.set(I[j], [D[j * 3], D[j * 3 + 1], D[j * 3 + 2]]);
    const vi = [], dv = []; sv.forEach((v, i) => { const d = dm.get(v); if (d && (d[0] || d[1] || d[2])) { vi.push(i); dv.push(...d.map(x => Math.round(x * 1000) / 1000)); } }); morph[name] = { i: b64(new Uint16Array(vi)), d: b64(new Float32Array(dv)) }; });
  return { n: p.name, type: p.type, np: pos.length / 3, p: b64(new Float32Array(pos)), nr: b64(new Int8Array(nor.map(x => Math.round(Math.max(-1, Math.min(1, x)) * 127)))), uv: b64(new Float32Array(uv)), i: b64(new Uint16Array(ix)), si: b64(si), sw: b64(sw), mt: morph };
}
const out = parts.map(pack).filter(Boolean);
const png = process.argv[6] ? 'data:image/png;base64,' + fs.readFileSync(idx[byEnd(process.argv[6])]).toString('base64') : null;
const data = { name: NAME, body: BODY, bones: G.names.map((n, i) => ({ n, p: G.par[i], m: G.m[i] })), parts: out, tex: png };
fs.writeFileSync(OUT, '// generated by tools/sk-pack.js, do not edit\nconst SKPACK = ' + JSON.stringify(data) + ';\n');
console.log('parts', out.length, 'bones', G.names.length, 'bones without bind', G.m.filter(x => !x).length, 'morphs', out.filter(p => Object.keys(p.mt).length).length, 'size', (fs.statSync(OUT).size / 1024).toFixed(0) + ' KB');
