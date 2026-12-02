import { CRPACK } from './crdata.js';
import { CT } from './th3c.js';
import { T } from './th3.js';
import { SYNTY } from './synty.js';
// Runtime loader for the creator item files (data in crdata.js, made by tools/glb-pack.js). Needs THREE and CRPACK.
// Rigid pieces (head, hands, pets) come out as plain meshes in rig cm (parent them to g.userData.anchor(...)); pieces with joints
// (coats, neck items, rank gear, tech uniforms) come out as SkinnedMeshes bound to the pharmacist's skeleton by bone name.
// Pets are in meters (no rig). Colors are one flat color per material (glTF baseColorFactor used as sRGB, as exported).
const CR_FILES = { face: 'face', eyes: 'eyes', hat: 'hat', hair: 'hair', hairF: 'hair_female', neck: 'neck', coat: 'coat', hands: 'hands', extra: 'extra', cyber: 'cyber', rank: 'rank', pets: 'pets', techs: 'techs', anims: 'anims', lanky: 'lanky', patient: 'patient', policem: 'policem', policef: 'policef' };
const CR_CACHE = {};
function crFile(key) {
  if (CR_CACHE[key]) return CR_CACHE[key];
  const bin = atob(CRPACK[CR_FILES[key]]), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const dv = new DataView(u8.buffer), jl = dv.getUint32(12, true), json = JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + jl))), bo = 20 + jl + 8;
  const CT = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
  const acc = i => { const a = json.accessors[i], v = json.bufferViews[a.bufferView], C = CT[a.componentType], n = a.count * NC[a.type], off = bo + (v.byteOffset || 0) + (a.byteOffset || 0), src = u8.buffer.slice(off, off + n * C.BYTES_PER_ELEMENT); return new C(src); };
  const pieces = {};
  json.nodes.forEach((n, ni) => { if (n.mesh === undefined) return; const id = n.name.split(' (')[0], label = (n.name.match(/\((.*)\)/) || [])[1] || id; pieces[id] = { id, label, node: ni, mesh: json.meshes[n.mesh], skinned: n.skin !== undefined }; });
  return (CR_CACHE[key] = { json, acc, pieces });
}
function crList(key) { const f = crFile(key); return Object.keys(f.pieces).map(id => [id, f.pieces[id].label]); }
const CR_TEX = {};
function crTex(T, key, m) { // base color texture of a material (the police atlas), decoded from the glb's embedded png
  const bt = m.pbrMetallicRoughness && m.pbrMetallicRoughness.baseColorTexture; if (!bt) return null;
  const f = crFile(key), ck = key + ':' + bt.index; if (CR_TEX[ck]) return CR_TEX[ck];
  const J = f.json, im = J.images[J.textures[bt.index].source], bv = J.bufferViews[im.bufferView], bin = atob(CRPACK[CR_FILES[key]]), dv0 = new DataView(new ArrayBuffer(4));
  const jl = (bin.charCodeAt(12) | bin.charCodeAt(13) << 8 | bin.charCodeAt(14) << 16 | bin.charCodeAt(15) << 24), st = 20 + jl + 8 + (bv.byteOffset || 0); let raw = ''; for (let i = 0; i < bv.byteLength; i++) raw += bin[st + i];
  const t = new T.TextureLoader().load('data:' + im.mimeType + ';base64,' + btoa(raw)); t.flipY = false; t.magFilter = T.NearestFilter; t.minFilter = T.LinearMipmapLinearFilter; return (CR_TEX[ck] = t);
}
function crMat(T, m, skinned, morph, key) {
  const c = (m.pbrMetallicRoughness && m.pbrMetallicRoughness.baseColorFactor) || [1, 1, 1], M = new T.MeshLambertMaterial({ color: new T.Color(c[0], c[1], c[2]), side: T.DoubleSide, skinning: !!skinned, morphTargets: !!morph });
  if (m.emissiveFactor) { const s = (m.extensions && m.extensions.KHR_materials_emissive_strength && m.extensions.KHR_materials_emissive_strength.emissiveStrength) || 1; M.emissive = new T.Color(m.emissiveFactor[0], m.emissiveFactor[1], m.emissiveFactor[2]).multiplyScalar(Math.min(1, s * 0.6)); }
  if (m.alphaMode === 'BLEND') { M.transparent = true; M.opacity = c[3] == null ? 1 : c[3]; M.depthWrite = false; } // clear glasses frames and lenses
  if (key) { const tx = crTex(T, key, m); if (tx) { M.map = tx; M.color.set(0xffffff); } } M.name = m.name; return M;
}
// opts: {scale: 100 (meters to rig cm; 1 for pets), g: pharmacist group from syntyBuild (needed for skinned pieces), colors: {materialName: '#hex'}}
function crBuild(T, key, id, opts) {
  opts = opts || {}; const f = crFile(key), p = f.pieces[id]; if (!p) return null; const S = opts.scale || 100, grp = new T.Group(); grp.name = id;
  let jmap = null; if (p.skinned) { const sk = f.json.skins[0]; jmap = sk.joints.map(j => SYNTY.names.indexOf(f.json.nodes[j].name)); }
  p.mesh.primitives.forEach(pr => {
    // de-index so every triangle owns its vertices (flat normals); skin and morph data are expanded the same way
    const ix = pr.indices !== undefined ? f.acc(pr.indices) : null, pos0 = f.acc(pr.attributes.POSITION), nv = ix ? ix.length : pos0.length / 3, geo = new T.BufferGeometry();
    const exp = (src, n, mul, Ctor) => { const o = new (Ctor || Float32Array)(nv * n); for (let i = 0; i < nv; i++) { const v = ix ? ix[i] : i; for (let k = 0; k < n; k++) o[i * n + k] = src[v * n + k] * mul; } return o; };
    geo.setAttribute('position', new T.BufferAttribute(exp(pos0, 3, S), 3)); geo.computeVertexNormals();
    const morph = pr.targets && pr.targets.length && p.skinned;
    if (p.skinned) { const J = exp(f.acc(pr.attributes.JOINTS_0), 4, 1, Uint16Array); for (let i = 0; i < J.length; i++) J[i] = jmap[J[i]]; geo.setAttribute('skinIndex', new T.BufferAttribute(J, 4)); geo.setAttribute('skinWeight', new T.BufferAttribute(exp(f.acc(pr.attributes.WEIGHTS_0), 4, 1), 4)); }
    if (morph) { geo.morphTargetsRelative = true; geo.morphAttributes.position = pr.targets.map(t => new T.BufferAttribute(exp(f.acc(t.POSITION), 3, S), 3)); }
    const uvs = pr.attributes.TEXCOORD_0 !== undefined ? exp(f.acc(pr.attributes.TEXCOORD_0), 2, 1) : null; if (uvs) geo.setAttribute('uv', new T.BufferAttribute(uvs, 2));
    const jm = f.json.materials[pr.material], mat = crMat(T, jm, p.skinned, morph, key); { const cn = opts.colors && (opts.colors[jm.name] || opts.colors[String(jm.name).replace(/\.\d+$/, '')]); if (cn) mat.color.set(cn); }
    let m; if (p.skinned) m = opts.g.userData.skinned(geo, mat); else { m = new T.Mesh(geo, mat); m.castShadow = true; } m.name = jm.name; grp.add(m);
  });
  return grp;
}
// walk animation baked in cr_techs.glb: returns fn(g, seconds) that poses the bones of a syntyBuild group
function crWalk(T, name, key) {
  const f = crFile(key || 'anims'), a = f.json.animations.find(x => x.name === (name || 'Walk')), chans = a.channels.map(c => { const s = a.samplers[c.sampler], nm = f.json.nodes[c.target.node].name; return { bone: SYNTY.names.indexOf(nm), path: c.target.path, t: f.acc(s.input), v: f.acc(s.output), step: s.interpolation === 'STEP' }; });
  const dur = Math.max.apply(null, chans.map(c => c.t[c.t.length - 1])), q0 = new T.Quaternion(), q1 = new T.Quaternion();
  const fn = (g, time) => {
    const t = dur > 0 ? time % dur : 0, bones = g.userData.bones;
    chans.forEach(c => {
      if (c.bone < 0) return; let i = 0; while (i < c.t.length - 2 && c.t[i + 1] <= t) i++; const j = Math.min(i + 1, c.t.length - 1), k = c.step || c.t[j] === c.t[i] ? 0 : Math.min(1, Math.max(0, (t - c.t[i]) / (c.t[j] - c.t[i]))), b = bones[c.bone];
      if (c.path === 'rotation') { q0.fromArray(c.v, i * 4); q1.fromArray(c.v, j * 4); b.quaternion.copy(q0).slerp(q1, k); }
      else if (c.path === 'translation') { for (let n = 0; n < 3; n++) b.position.setComponent(n, (c.v[i * 3 + n] * (1 - k) + c.v[j * 3 + n] * k) * 100); }
    });
    if (g.userData.syncAnchors) g.userData.syncAnchors();
  };
  fn.dur = dur; return fn;
}

// rigged pets (cr_pets.glb: one skeleton and Idle / Walk clip per pet, meters, faces +z). Returns a Group with userData.petAnim(dt, moving, speed).
function crPet(T, id) {
  const f = crFile('pets'), p = f.pieces[id], J = f.json; if (!p || p.skinned === undefined) return null;
  const kind = id.replace('pet_', ''), skin = J.skins[J.nodes[p.node].skin], objs = {}, grp = new T.Group(); grp.name = id;
  const mkNode = (ni) => { if (objs[ni]) return objs[ni]; const n = J.nodes[ni], isB = skin.joints.indexOf(ni) >= 0, o = isB ? new T.Bone() : new T.Object3D(); o.name = n.name;
    if (n.translation) o.position.fromArray(n.translation); if (n.rotation) o.quaternion.fromArray(n.rotation); if (n.scale) o.scale.fromArray(n.scale);
    objs[ni] = o; (n.children || []).forEach(c => { if (c !== p.node) o.add(mkNode(c)); }); return o; };
  const rigIdx = J.nodes.findIndex(n => (n.children || []).indexOf(skin.joints[0]) >= 0);
  const root = mkNode(rigIdx >= 0 ? rigIdx : skin.joints[0]); grp.add(root);
  const bones = skin.joints.map(j => objs[j] || mkNode(j)), ibm = f.acc(skin.inverseBindMatrices), inv = bones.map((b, i) => new T.Matrix4().fromArray(ibm, i * 16));
  // the node transforms in the file do not match the inverse bind matrices (bone roll), so the rest pose comes from the inverse bind matrices
  // and the clips are re-based onto it: new = rest' * (nodeRest^-1 * key)
  const nodeRest = {}; bones.forEach(b => { nodeRest[b.name] = { q: b.quaternion.clone(), p: b.position.clone() }; });
  const restOf = {}; bones.forEach(b => { restOf[b.name] = { q: b.quaternion.clone(), p: b.position.clone() }; });
  const skel = new T.Skeleton(bones, inv);
  p.mesh.primitives.forEach(pr => {
    const ix = pr.indices !== undefined ? f.acc(pr.indices) : null, pos0 = f.acc(pr.attributes.POSITION), nv = ix ? ix.length : pos0.length / 3, geo = new T.BufferGeometry();
    const exp = (src, n, Ctor) => { const o = new (Ctor || Float32Array)(nv * n); for (let i = 0; i < nv; i++) { const v = ix ? ix[i] : i; for (let k = 0; k < n; k++) o[i * n + k] = src[v * n + k]; } return o; };
    geo.setAttribute('position', new T.BufferAttribute(exp(pos0, 3), 3)); geo.computeVertexNormals();
    geo.setAttribute('skinIndex', new T.BufferAttribute(exp(f.acc(pr.attributes.JOINTS_0), 4, Uint16Array), 4)); geo.setAttribute('skinWeight', new T.BufferAttribute(exp(f.acc(pr.attributes.WEIGHTS_0), 4), 4));
    const jm = J.materials[pr.material], m = new T.SkinnedMesh(geo, crMat(T, jm, true, false)); m.name = jm.name; m.frustumCulled = false; m.castShadow = true; m.userData.pet = true; grp.add(m); m.bind(skel, new T.Matrix4());
  });
  grp.updateMatrixWorld(true);
  const clips = {}; J.animations.forEach(a => { if (a.name.indexOf(kind + '_') !== 0) return; const tr = []; a.channels.forEach(c => { const s = a.samplers[c.sampler], nm = J.nodes[c.target.node].name, tt = Array.from(f.acc(s.input)), vv = Array.from(f.acc(s.output));
    if (c.target.path === 'rotation') { const nr = nodeRest[nm], rr = restOf[nm], out = vv.slice(); if (nr && rr) { const ni = nr.q.clone().invert(), d = new T.Quaternion(), key = new T.Quaternion(); for (let k = 0; k < vv.length; k += 4) { key.fromArray(vv, k); d.copy(ni).multiply(key).premultiply(rr.q); d.toArray(out, k); } } tr.push(new T.QuaternionKeyframeTrack(nm + '.quaternion', tt, out)); }
    else if (c.target.path === 'translation') { const nr = nodeRest[nm], rr = restOf[nm], out = vv.slice(); if (nr && rr) for (let k = 0; k < vv.length; k += 3) { out[k] = rr.p.x + vv[k] - nr.p.x; out[k + 1] = rr.p.y + vv[k + 1] - nr.p.y; out[k + 2] = rr.p.z + vv[k + 2] - nr.p.z; } tr.push(new T.VectorKeyframeTrack(nm + '.position', tt, out)); } else if (c.target.path === 'scale') tr.push(new T.VectorKeyframeTrack(nm + '.scale', tt, vv)); });
    clips[a.name.slice(kind.length + 1)] = new T.AnimationClip(a.name, -1, tr); });
  const mix = new T.AnimationMixer(grp), act = {}; Object.keys(clips).forEach(k => { act[k] = mix.clipAction(clips[k]); }); let cur = null;
  const play = (k) => { if (cur === k || !act[k]) return; const nx = act[k]; nx.reset().play(); if (cur && act[cur]) nx.crossFadeFrom(act[cur], 0.2, false); cur = k; };
  play('Idle');
  grp.userData.petAnim = (dt, moving, speed, mode) => { play(mode && act[mode] ? mode : moving ? 'Walk' : 'Idle'); if (act.Walk) act.Walk.timeScale = Math.max(0.4, (speed || 1) / 1.2); mix.update(dt); };
  return grp;
}

export { CR_FILES, CR_CACHE, crFile, crList, CR_TEX, crTex, crMat, crBuild, crWalk, crPet };
