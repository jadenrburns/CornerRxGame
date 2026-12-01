// Exports the creator parts to glTF binary (.glb) for Blender: node tools/export-gltf.js <outdir> <three.min.js>
// Files: creator_body_male.glb, creator_body_female.glb (skeleton, body split by material, coat split by material, morph targets buff/heavy/skinny),
//        creator_head_pieces.glb (every hair, beard, hat, glasses and brow piece, rigid, in the same bind pose and size).
// Units: meters, y up (Blender converts to z up on import). Skeleton = the Polygon Starter rig (50 bones); the bind pose is the T-pose the skin weights were made for.
const fs = require('fs'), path = require('path'), d = __dirname + '/../', out = process.argv[2] || '/tmp/export';
global.THREE = require(process.argv[3] || process.env.THREE_JS); global.atob = s => Buffer.from(s, 'base64').toString('binary');
const src = ['synty.js', 'blpharm.js', 'syhairdata.js', 'syhair.js'].map(f => fs.readFileSync(d + f, 'utf8')).join('\n').replace(/^const SYNTY/m, 'var SYNTY');
const L = new Function(src + '\nreturn {syGeo, syPieceGeo, SYNTY, BLPH, SYHAIRDATA, SY_CELL}')(), T = THREE;
fs.mkdirSync(out, { recursive: true });
const hex = h => { const c = new T.Color(h); return [c.r, c.g, c.b, 1]; };
const BODYCOL = { skin: '#E8B592', skin2: '#C9766B', hair: '#5A3A26', brow: '#2E2018', scrub: '#2BA6A0', pants: '#2E4057', shoe: '#23272E', eye: '#15171B', coat: '#F4F7F8', badge: '#3A8F8A', pen: '#2E6BD9', steel: '#9AA7B0', coat2: '#DCE4E8' };

class GLB {
  constructor() { this.bin = []; this.len = 0; this.bv = []; this.acc = []; this.nodes = []; this.meshes = []; this.mats = []; this.matIdx = {}; this.skins = []; }
  buf(typed, target) { const b = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength), pad = (4 - b.length % 4) % 4; this.bin.push(b, Buffer.alloc(pad)); const i = this.bv.length; this.bv.push({ buffer: 0, byteOffset: this.len, byteLength: b.length, target }); this.len += b.length + pad; return i; }
  accessor(typed, type, ct, target, minmax) { const comps = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[type], a = { bufferView: this.buf(typed, target), componentType: ct, count: typed.length / comps, type }; if (minmax) { const mn = Array(comps).fill(1e9), mx = Array(comps).fill(-1e9); for (let i = 0; i < typed.length; i++) { const k = i % comps; mn[k] = Math.min(mn[k], typed[i]); mx[k] = Math.max(mx[k], typed[i]); } a.min = mn; a.max = mx; } this.acc.push(a); return this.acc.length - 1; }
  material(name, color, vcol) { const key = name; if (this.matIdx[key] !== undefined) return this.matIdx[key]; this.mats.push({ name, pbrMetallicRoughness: { baseColorFactor: color, metallicFactor: 0, roughnessFactor: 0.9 }, doubleSided: true }); return (this.matIdx[key] = this.mats.length - 1); }
  write(file) {
    const json = { asset: { version: '2.0', generator: 'Corner Rx export-gltf' }, scene: 0, scenes: [{ nodes: this.roots }], nodes: this.nodes, meshes: this.meshes, materials: this.mats, accessors: this.acc, bufferViews: this.bv, buffers: [{ byteLength: this.len }] };
    if (this.skins.length) json.skins = this.skins;
    let js = Buffer.from(JSON.stringify(json)); js = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 0x20)]); const bin = Buffer.concat(this.bin), h = Buffer.alloc(12), c1 = Buffer.alloc(8), c2 = Buffer.alloc(8);
    h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(12 + 8 + js.length + 8 + bin.length, 8); c1.writeUInt32LE(js.length, 0); c1.writeUInt32LE(0x4E4F534A, 4); c2.writeUInt32LE(bin.length, 0); c2.writeUInt32LE(0x004E4942, 4);
    fs.writeFileSync(file, Buffer.concat([h, c1, js, c2, bin])); console.log(path.basename(file), (fs.statSync(file).size / 1024).toFixed(0) + ' KB');
  }
}
// skeleton: nodes for the 50 bones (matrix in meters, local to parent), returns {armature node index, joint node indexes, inverse bind accessor}
function addSkeleton(g) {
  const S = L.SYNTY, N = S.names.length, world = [];
  for (let i = 0; i < N; i++) world.push(S.bind[i] ? new T.Matrix4().fromArray(S.bind[i]) : null);
  for (let i = 0; i < N; i++) if (!world[i]) world[i] = world[S.par[i]].clone();
  world.forEach(m => { const e = m.elements; e[12] *= 0.01; e[13] *= 0.01; e[14] *= 0.01; });
  const base = g.nodes.length, ibm = new Float32Array(N * 16);
  for (let i = 0; i < N; i++) { const p = S.par[i], loc = p < 0 ? world[i].clone() : new T.Matrix4().copy(world[p]).invert().multiply(world[i]); const node = { name: S.names[i], matrix: Array.from(loc.elements) }; g.nodes.push(node); ibm.set(new T.Matrix4().copy(world[i]).invert().elements, i * 16); }
  const kids = []; for (let i = 0; i < N; i++) { const p = S.par[i]; if (p >= 0) (g.nodes[base + p].children = g.nodes[base + p].children || []).push(base + i); else kids.push(base + i); }
  const arm = g.nodes.length; g.nodes.push({ name: 'Armature', children: kids });
  g.skins.push({ name: 'StarterRig', skeleton: arm, joints: Array.from({ length: N }, (_, i) => base + i), inverseBindMatrices: g.accessor(ibm, 'MAT4', 5126, undefined, false) });
  return arm;
}
// one mesh split into primitives per palette cell. geo: three BufferGeometry (cm), cellOf(vertexIndex) -> cell id, names/colors per cell, skinned
function addSplitMesh(g, geo, name, cellOf, cellInfo, skinned) {
  const pos = geo.attributes.position.array, nor = geo.attributes.normal ? geo.attributes.normal.array : null, si = skinned ? geo.attributes.skinIndex.array : null, sw = skinned ? geo.attributes.skinWeight.array : null, ix = geo.index ? geo.index.array : null, nt = (ix ? ix.length : pos.length / 3) / 3;
  const morphs = (geo.morphAttributes.position || []).slice(0, 3), mnames = ['buff', 'heavy', 'skinny'], byCell = {};
  for (let t = 0; t < nt; t++) { const v = [0, 1, 2].map(q => ix ? ix[t * 3 + q] : t * 3 + q), c = cellOf(v[0]); (byCell[c] = byCell[c] || []).push(v); }
  const prims = [];
  for (const c in byCell) {
    const tris = byCell[c], n = tris.length * 3, P = new Float32Array(n * 3), Nn = new Float32Array(n * 3), J = new Uint16Array(n * 4), W = new Float32Array(n * 4), M = morphs.map(() => new Float32Array(n * 3));
    tris.forEach((tv, t) => tv.forEach((v, q) => { const o = t * 3 + q; for (let k = 0; k < 3; k++) { P[o * 3 + k] = pos[v * 3 + k] * 0.01; if (nor) Nn[o * 3 + k] = nor[v * 3 + k]; morphs.forEach((m, mi) => { M[mi][o * 3 + k] = m.array[v * 3 + k] * 0.01; }); }
      if (skinned) { let ws = 0; for (let k = 0; k < 4; k++) { J[o * 4 + k] = si[v * 4 + k]; W[o * 4 + k] = sw[v * 4 + k]; ws += W[o * 4 + k]; } if (ws > 0) for (let k = 0; k < 4; k++) W[o * 4 + k] /= ws; } }));
    const attr = { POSITION: g.accessor(P, 'VEC3', 5126, 34962, true) }; if (nor) attr.NORMAL = g.accessor(Nn, 'VEC3', 5126, 34962);
    if (skinned) { attr.JOINTS_0 = g.accessor(J, 'VEC4', 5123, 34962); attr.WEIGHTS_0 = g.accessor(W, 'VEC4', 5126, 34962); }
    const prim = { attributes: attr, material: g.material(cellInfo[c].name, cellInfo[c].color) };
    if (M.length) prim.targets = M.map((m, mi) => ({ POSITION: g.accessor(m, 'VEC3', 5126, 34962, true) }));
    prims.push(prim);
  }
  const mesh = { name, primitives: prims }; if (morphs.length) { mesh.extras = { targetNames: mnames }; mesh.weights = [0, 0, 0]; }
  g.meshes.push(mesh); return g.meshes.length - 1;
}
for (const gender of ['male', 'female']) {
  const g = new GLB(), arm = addSkeleton(g), roots = [arm], geos = L.syGeo(gender === 'male' ? 0 : 1, 'nhb');
  const SC = L.SY_CELL, bodyInfo = {}; SC.forEach((k, i) => { bodyInfo[i] = { name: 'Body_' + k, color: hex(BODYCOL[k]) }; });
  const bi = addSplitMesh(g, geos.body, 'Body', v => Math.floor(geos.body.attributes.uv.array[v * 2] * 16), bodyInfo, true);
  const coatInfo = {}; L.BLPH.mats.forEach(([n, h], i) => { const k = { PH_LabCoat: 'coat', PH_CoatTrim: 'coat2' }[n]; coatInfo[i] = { name: 'Coat_' + n.replace('PH_', ''), color: hex(k ? BODYCOL[k] : h) }; });
  const ci = addSplitMesh(g, geos.coat, 'Coat', v => Math.floor(geos.coat.attributes.uv.array[v * 2] * 16), coatInfo, true);
  for (const [name, mi] of [['Body', bi], ['Coat', ci]]) { const n = g.nodes.length; g.nodes.push({ name, mesh: mi, skin: 0 }); roots.push(n); }
  g.roots = roots; g.write(`${out}/creator_body_${gender}.glb`);
}
// head pieces: rigid, in the shared bind pose (the head sits at y 1.5 to 1.83 m)
{
  const g = new GLB(), roots = []; let row = 0;
  for (const kind of ['hair', 'beard', 'hat', 'glasses', 'brow']) for (const it of L.SYHAIRDATA[kind]) {
    const ge = L.syPieceGeo(T, kind, it.id), P = ge.attributes.position.array, n = P.length / 3, Pm = new Float32Array(P.length), Nn = ge.attributes.normal.array;
    for (let i = 0; i < P.length; i++) Pm[i] = P[i] * 0.01;
    const attr = { POSITION: g.accessor(Pm, 'VEC3', 5126, 34962, true), NORMAL: g.accessor(Float32Array.from(Nn), 'VEC3', 5126, 34962) };
    let color = hex(kind === 'beard' ? '#2A1E17' : '#5A3A26'); if (ge.attributes.color) { attr.COLOR_0 = g.accessor(Float32Array.from(ge.attributes.color.array), 'VEC3', 5126, 34962); color = [1, 1, 1, 1]; }
    g.meshes.push({ name: kind + '_' + it.id, primitives: [{ attributes: attr, material: g.material(ge.attributes.color ? 'Fixed_vertex_color' : kind + '_flat', color) }], extras: { kind, label: it.name } });
    const nd = g.nodes.length; g.nodes.push({ name: kind + '_' + it.id + ' (' + it.name + ')', mesh: g.meshes.length - 1 }); roots.push(nd);
  }
  g.roots = roots; g.write(`${out}/creator_head_pieces.glb`);
}
