// Reads the user's Blender pharmacist (pharmacist_rigged.blend, Blender 5.x) without Blender and packs both character meshes into blpharm.js (BLPH).
// The .blend is zstd compressed in several frames: decode each frame, concatenate, then parse the block list and DNA (struct layouts) by hand.
// The meshes are skinned to the same 50 bone Starter skeleton as synty.js (bind pose identical), so only geometry, weights and material colors are packed.
// usage: node tools/blend-pack.js <file.blend> <out blpharm.js>
const fs = require('fs'), z = require('zlib');
let raw = fs.readFileSync(process.argv[2]);
if (raw.readUInt32LE(0) === 0xFD2FB528) { // zstd: walk the frames
  const out = []; let pos = 0;
  while (pos < raw.length) { const m = raw.readUInt32LE(pos); if ((m & 0xFFFFFFF0) >>> 0 === 0x184D2A50) { pos += 8 + raw.readUInt32LE(pos + 4); continue; } if (m !== 0xFD2FB528) break;
    let p = pos + 4; const fhd = raw[p++], single = (fhd >> 5) & 1, fcs = fhd >> 6, dict = fhd & 3, csum = (fhd >> 2) & 1; if (!single) p++; p += [0, 1, 2, 4][dict]; p += single && fcs === 0 ? 1 : [1, 2, 4, 8][fcs];
    let last = 0; while (!last) { const h = raw[p] | (raw[p + 1] << 8) | (raw[p + 2] << 16); last = h & 1; const t = (h >> 1) & 3, sz = h >> 3; p += 3; p += t === 1 ? 1 : sz; } if (csum) p += 4;
    out.push(z.zstdDecompressSync(raw.slice(pos, p))); pos = p; }
  raw = Buffer.concat(out);
}
const b = raw, blocks = []; let p = 17;
while (p + 32 <= b.length) { const code = b.slice(p, p + 4).toString('latin1').replace(/\0/g, ''), ptr = b.readBigUInt64LE(p + 8), len = Number(b.readBigUInt64LE(p + 16)); blocks.push({ code, ptr, len, off: p + 32 }); p += 32 + len; if (code === 'ENDB') break; }
const byPtr = new Map(); blocks.forEach(x => byPtr.set(x.ptr, x));
const dna = blocks.find(x => x.code === 'DNA1'); let q = dna.off + 8; const al = () => { q = dna.off + (((q - dna.off) + 3) & ~3); }, rdn = () => { const n = b.readUInt32LE(q); q += 4; return n; };
const names = [], types = [], tlen = [], structs = []; let nn = rdn();
for (let i = 0; i < nn; i++) { let e = q; while (b[e]) e++; names.push(b.slice(q, e).toString()); q = e + 1; } al(); q += 4; nn = rdn();
for (let i = 0; i < nn; i++) { let e = q; while (b[e]) e++; types.push(b.slice(q, e).toString()); q = e + 1; } al(); q += 4; for (let i = 0; i < nn; i++) { tlen.push(b.readUInt16LE(q)); q += 2; } al(); q += 4; nn = rdn();
for (let i = 0; i < nn; i++) { const t = b.readUInt16LE(q), nf = b.readUInt16LE(q + 2); q += 4; const f = []; for (let j = 0; j < nf; j++) { f.push([b.readUInt16LE(q), b.readUInt16LE(q + 2)]); q += 4; } structs.push({ t, f }); }
const S = {}; structs.forEach(s => { let off = 0; const fl = {}; s.f.forEach(([ty, nm]) => { const name = names[nm], ptr = name[0] === '*' || name.includes('(*'), m = name.match(/\[(\d+)\]/g), cnt = m ? m.reduce((a, x) => a * parseInt(x.slice(1)), 1) : 1, sz = (ptr ? 8 : tlen[ty]) * cnt; const key = name.replace(/[\*\[\(\)\d\]]/g, ''); if (!fl[key]) fl[key] = { off, sz }; off += sz; }); S[types[s.t]] = { fl, size: tlen[s.t] }; });
const cstr = (o, n) => { let e = o, s = ''; while (b[e] && e < o + n) s += String.fromCharCode(b[e++]); return s; }, idn = x => cstr(x.off + 40, 64), P = o => byPtr.get(b.readBigUInt64LE(o));
function meshData(me) {
  const M = S.Mesh.fl, nv = b.readInt32LE(me.off + M.totvert.off), nf = b.readInt32LE(me.off + M.totpoly.off), as = me.off + M.attribute_storage.off, na = b.readInt32LE(as + 8), ab = P(as), A = {};
  for (let i = 0; i < na; i++) { const a = ab.off + i * S.Attribute.size, nm = cstr(P(a).off, 64), ar = P(a + 16); if (ar) A[nm] = P(ar.off); }
  const fo = P(me.off + M.poly_offset_indices.off), offs = Array.from({ length: nf + 1 }, (_, i) => b.readInt32LE(fo.off + i * 4)), cv = A['.corner_vert'], mi = A.material_index;
  const pos = Array.from({ length: nv * 3 }, (_, i) => b.readFloatLE(A.position.off + i * 4));
  // vertex weights (CD_MDEFORMVERT layer in vdata) and group names
  const vd = me.off + M.vdata.off, lay = P(vd), nl = b.readInt32LE(vd + S.CustomData.fl.totlayer.off); let dv = null;
  for (let i = 0; i < nl; i++) { const l = lay.off + i * S.CustomDataLayer.size; if (b.readInt32LE(l) === 2) dv = P(l + S.CustomDataLayer.fl.data.off); }
  const groups = []; for (let g = P(me.off + M.vertex_group_names.off); g; ) { groups.push(cstr(g.off + 16, 64)); const nx = b.readBigUInt64LE(g.off); g = nx ? byPtr.get(nx) : null; }
  const wts = []; for (let v = 0; v < nv; v++) { const o = dv.off + v * S.MDeformVert.size, dw = P(o + S.MDeformVert.fl.dw.off), n = b.readInt32LE(o + S.MDeformVert.fl.totweight.off), l = []; for (let k = 0; k < n; k++) l.push([groups[b.readInt32LE(dw.off + k * 8)], b.readFloatLE(dw.off + k * 8 + 4)]); wts.push(l); }
  const matp = P(me.off + M.mat.off), nmat = b.readInt16LE(me.off + M.totcol.off), mats = Array.from({ length: nmat }, (_, i) => { const m = byPtr.get(b.readBigUInt64LE(matp.off + i * 8)); return { name: idn(m).replace(/^MA/, ''), c: ['r', 'g', 'b'].map(k => b.readFloatLE(m.off + S.Material.fl[k].off)) }; });
  const tris = []; for (let f = 0; f < nf; f++) { const s = offs[f], n = offs[f + 1] - s, m = mi ? b.readInt32LE(mi.off + f * 4) : 0; for (let k = 1; k < n - 1; k++) tris.push([b.readInt32LE(cv.off + s * 4), b.readInt32LE(cv.off + (s + k) * 4), b.readInt32LE(cv.off + (s + k + 1) * 4), m]); }
  return { nv, pos, tris, wts, mats };
}
const mats = {}, srgb = c => Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055));
const outMesh = (blockName, fix) => { const me = blocks.find(x => x.code === 'ME' && idn(x) === 'ME' + blockName), d = meshData(me), P3 = [], W = [], T = [];
  const SYN = JSON.parse((s => s.slice(s.indexOf('{'), s.indexOf('};') + 1))(fs.readFileSync(__dirname + '/../synty.js', 'utf8'))), idx = n => SYN.names.indexOf(n);
  const vpos = i => fix(d.pos.slice(i * 3, i * 3 + 3)), cache = new Map();
  d.tris.forEach(t => { const m = d.mats[t[3]]; mats[m.name] = '#' + m.c.map(c => srgb(c).toString(16).padStart(2, '0')).join(''); const ids = []; // unweld per material (flat shading)
    for (let k = 0; k < 3; k++) { const key = t[k] + ':' + t[3]; let id = cache.get(key); if (id === undefined) { id = P3.length / 3; cache.set(key, id); P3.push(...vpos(t[k]).map(x => Math.round(x * 100) / 100)); const w = d.wts[t[k]].map(([n, v]) => [idx(n), v]).filter(a => a[0] >= 0).sort((a, b2) => b2[1] - a[1]).slice(0, 4), s = w.reduce((a, x) => a + x[1], 0) || 1; for (let j = 0; j < 4; j++) W.push(w[j] ? [w[j][0], Math.round(w[j][1] / s * 255)] : [0, 0]); } ids.push(id); }
    T.push(ids[0], ids[1], ids[2], Object.keys(mats).indexOf(m.name)); });
  return { name: blockName, np: P3.length / 3, p: Buffer.from(new Float32Array(P3).buffer).toString('base64'), si: Buffer.from(Uint8Array.from(W.map(a => a[0]))).toString('base64'), sw: Buffer.from(Uint8Array.from(W.map(a => a[1]))).toString('base64'), t: T }; };
// the body mesh is already in cm, y up; the outfit mesh is in meters, z up with a parent inverse (x*100, z*100, -y*100)
const body = outMesh('Mesh', v => v), outfit = outMesh('Hair', v => [v[0] * 100, v[2] * 100, -v[1] * 100]);
// skin indexes: 4 per vertex
const fixSi = m => { m.si = Buffer.from(Uint8Array.from(m.si_arr || [])); return m; };
fs.writeFileSync(process.argv[3], '// generated by tools/blend-pack.js from pharmacist_rigged.blend: BLPH = Blender pharmacist (cm, y up, Starter skeleton bone indexes), unwelded triangles [a,b,c,materialIndex], material colors (sRGB hex)\nconst BLPH = ' + JSON.stringify({ mats: Object.keys(mats).map(n => [n, mats[n]]), parts: [body, outfit] }) + ';\n');
console.log('materials', mats, 'body verts', body.np, 'tris', body.t.length / 4, 'outfit verts', outfit.np, 'tris', outfit.t.length / 4);
