// Runtime for the Synty POLYGON City pack (data from tools/city-pack.js -> citydata.js).
// cityBuild(id, opts) returns a THREE.Group in METERS, y up, standing on y = 0 (centered on x/z for buildings is NOT done: the pack's own pivots are kept).
// Unit rule is applied at pack time (vehicles and characters were centimeters). opts: {variant} atlas name (default 01_A), {flat} flat shading.
const CITY_ATLAS = {}; // name -> THREE.Texture
function cityTex(name) {
  if (CITY_ATLAS[name]) return CITY_ATLAS[name];
  const url = CITYPACK.tex[name]; if (!url) return null;
  const t = new THREE.TextureLoader().load(url); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; // FBX UVs are bottom-left: leave flipY at its default and do NOT flip V
  return (CITY_ATLAS[name] = t);
}
function cityB64(s, T) { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new T(u.buffer); }
function cityBuild(id, o) {
  o = o || {}; const A = CITYPACK.assets[id]; if (!A) return null;
  const g = new THREE.Group(); g.name = id; g.userData.city = { cat: A.cat };
  const tex = cityTex(o.variant || 'PolygonCity_Texture_01_A'), k = A.unit;
  let rig = null, skel = null;
  if (A.bones) { // skinned character: bones from the bind matrices (cm, y up), built in an unscaled rig group, then scaled to meters with the rest
    rig = new THREE.Group(); const M = A.bones.map(b => new THREE.Matrix4().fromArray(b.m)), B = A.bones.map(() => new THREE.Bone());
    A.bones.forEach((b, i) => { B[i].name = b.n; const L = b.p >= 0 ? new THREE.Matrix4().copy(M[b.p]).invert().multiply(M[i]) : M[i].clone(); L.decompose(B[i].position, B[i].quaternion, B[i].scale); (b.p >= 0 ? B[b.p] : rig).add(B[i]); });
    rig.updateMatrixWorld(true); skel = new THREE.Skeleton(B);
    const byName = {}, rest = {}, pw = {}; A.bones.forEach((b, i) => { byName[b.n] = B[i]; rest[b.n] = B[i].quaternion.clone(); pw[b.n] = b.p >= 0 ? new THREE.Quaternion().setFromRotationMatrix(M[b.p]) : new THREE.Quaternion(); });
    g.userData.rig = { bones: byName, rest, pw, skeleton: skel };
  }
  A.parts.forEach(p => {
    const ge = new THREE.BufferGeometry(), nr = cityB64(p.nr, Int8Array), nf = new Float32Array(nr.length);
    for (let i = 0; i < nr.length; i++) nf[i] = nr[i] / 127;
    ge.setAttribute('position', new THREE.BufferAttribute(cityB64(p.p, Float32Array), 3));
    ge.setAttribute('normal', new THREE.BufferAttribute(nf, 3));
    ge.setAttribute('uv', new THREE.BufferAttribute(cityB64(p.uv, Float32Array), 2));
    ge.setIndex(new THREE.BufferAttribute(cityB64(p.i, p.i32 ? Uint32Array : Uint16Array), 1));
    if (rig && p.si) { const si = cityB64(p.si, Uint8Array), sw = cityB64(p.sw, Uint8Array), swf = new Float32Array(sw.length); for (let i = 0; i < sw.length; i++) swf[i] = sw[i] / 255; ge.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(Uint16Array.from(si), 4)); ge.setAttribute('skinWeight', new THREE.BufferAttribute(swf, 4)); }
    const mnames = p.mt && CITYPACK.body ? CITYPACK.body.filter(n => p.mt[n]) : [];
    if (mnames.length) { ge.morphTargetsRelative = true; ge.morphAttributes.position = mnames.map(n => { const a = new Float32Array(p.np * 3), vi = cityB64(p.mt[n].i, Uint16Array), dv = cityB64(p.mt[n].d, Float32Array); for (let j = 0; j < vi.length; j++) { a[vi[j] * 3] = dv[j * 3]; a[vi[j] * 3 + 1] = dv[j * 3 + 1]; a[vi[j] * 3 + 2] = dv[j * 3 + 2]; } return new THREE.BufferAttribute(a, 3); }); }
    const skinned = rig && p.si, m = new (skinned ? THREE.SkinnedMesh : THREE.Mesh)(ge, new THREE.MeshStandardMaterial({ skinning: !!skinned, morphTargets: mnames.length > 0, map: tex, flatShading: o.flat !== false, roughness: 0.85, metalness: 0.05, transparent: !!p.glass, opacity: p.glass ? 0.55 : 1, side: THREE.DoubleSide }));
    m.name = p.n; m.userData.morphNames = mnames; if (mnames.length) (g.userData.morphMeshes = g.userData.morphMeshes || []).push(m);
    if (p.sc) m.scale.set(p.sc[0], p.sc[1], p.sc[2]);
    if (p.rot) { const d = Math.PI / 180; m.rotation.x = p.rot[0] * d; m.rotation.y = p.rot[1] * d; m.rotation.z = p.rot[2] * d; }
    if (p.off) m.position.set(p.off[0], p.off[1], p.off[2]); // wheels, doors: placed by their node translation
    if (skinned) { m.frustumCulled = false; rig.add(m); m.bind(skel, new THREE.Matrix4()); if (mnames.length) m.updateMorphTargets(); return; }
    const w = new THREE.Group(); w.add(m); w.scale.setScalar(k); g.add(w);
  });
  if (rig) { rig.scale.setScalar(k); g.add(rig); cityRigAPI(g); }
  // body type: setBody({buff, heavy, skinny, fem}) each 0..1 (blend shapes copied from the SIDEKICK body, see tools/morph-transfer.js)
  g.userData.setBody = b => { b = b || {}; const v = { defaultBuff: b.buff || 0, defaultHeavy: b.heavy || 0, defaultSkinny: b.skinny || 0, masculineFeminine: b.fem || 0 }; (g.userData.morphMeshes || []).forEach(m => m.userData.morphNames.forEach((n, i) => { m.morphTargetInfluences[i] = v[n]; })); };
  return g;
}
function cityIds(cat) { return Object.keys(CITYPACK.assets).filter(id => !cat || CITYPACK.assets[id].cat === cat); }

// Posing for skinned characters. Angles are swings about the world X axis in radians (0 = hanging, negative = forward or up), like the Polygon pharmacist's drive().
// keys: aL aR (arm swing; arms hang 75 degrees below the T-pose), eL eR (elbow, negative bends forward), lL lR (thigh), kL kR (knee, positive bends back), fL fR (foot, positive points the toes down),
// sp (spine lean), sy (spine twist about Y), pr (pelvis roll about Z), py (pelvis yaw about Y), bob (pelvis height, cm), hd (head nod), hy (head turn about Y)
function cityRigAPI(g) {
  const R = g.userData.rig, X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1), HANG = 75 * Math.PI / 180, q = new THREE.Quaternion(), pi = new THREE.Quaternion();
  const restPos = R.bones.pelvis ? R.bones.pelvis.position.clone() : null;
  const set = (name, D) => { const b = R.bones[name]; if (!b) return; pi.copy(R.pw[name]).invert(); q.copy(pi).multiply(D).multiply(R.pw[name]).multiply(R.rest[name]); b.quaternion.copy(q); };
  const ax = (v, a) => new THREE.Quaternion().setFromAxisAngle(v, a), rx = a => ax(X, a), ry = a => ax(Y, a), rz = a => ax(Z, a);
  g.userData.drive = o => {
    o = o || {};
    set('pelvis', ry(o.py || 0).multiply(rz(o.pr || 0))); if (restPos) R.bones.pelvis.position.y = restPos.y + (o.bob || 0);
    set('spine_02', rx(o.sp || 0).multiply(ry(o.sy || 0))); set('spine_03', ry((o.sy || 0) * 0.6)); set('head', rx(o.hd || 0).multiply(ry(o.hy || 0)));
    set('upperarm_l', rx(o.aL || 0).multiply(rz(-HANG))); set('upperarm_r', rx(o.aR || 0).multiply(rz(HANG)));
    set('lowerarm_l', rx(o.eL === undefined ? -0.3 : o.eL)); set('lowerarm_r', rx(o.eR === undefined ? -0.3 : o.eR)); // default: a slight bend at the elbow
    set('thigh_l', rx(o.lL || 0)); set('thigh_r', rx(o.lR || 0)); set('calf_l', rx(o.kL || 0)); set('calf_r', rx(o.kR || 0)); set('foot_l', rx(o.fL || 0)); set('foot_r', rx(o.fR || 0));
  };
  const pos = Math.max, sm = x => x * x * (3 - 2 * x); // sm eases 0..1
  g.userData.pose = (time, speed) => {
    speed = speed === undefined ? 1 : speed;
    if (speed > 0.05) { // walk: phase p, one full stride (both legs) per 2 PI. Left thigh swings forward while sin p > 0
      const p = time * 6, A = speed, s1 = Math.sin(p), c1 = Math.cos(p), leg = ph => { const s = Math.sin(ph), c = Math.cos(ph); return { th: -0.46 * A * s, kn: 0.1 * A + 0.95 * A * Math.pow(pos(0, c), 1.4), ft: 0.32 * A * pos(0, -s) - 0.16 * A * pos(0, s) }; }, L = leg(p), Rr = leg(p + Math.PI);
      g.userData.drive({
        lL: L.th, lR: Rr.th, kL: L.kn, kR: Rr.kn, fL: L.ft, fR: Rr.ft,
        aL: 0.4 * A * s1, aR: -0.4 * A * s1, eL: -0.35 - 0.4 * A * pos(0, -Math.sin(p - 0.5)), eR: -0.35 - 0.4 * A * pos(0, Math.sin(p - 0.5)),
        py: -0.13 * A * s1, sy: 0.17 * A * s1, pr: 0.045 * A * s1, bob: 1.3 * A * Math.cos(2 * p), sp: -0.07 * A + 0.015 * A * Math.cos(2 * p), hd: 0.012 * Math.cos(2 * p) + 0.03 * A, hy: -0.06 * A * s1
      });
    } else { // idle: slow breathing, a weight shift from foot to foot, loose arms, the head drifts a little
      const t = time, br = Math.sin(t * 1.9), ws = Math.sin(t * 0.55), L = pos(0, ws), Rr = pos(0, -ws);
      g.userData.drive({
        sp: 0.012 * br - 0.01, sy: 0.04 * Math.sin(t * 0.37), pr: 0.035 * ws, py: 0.04 * Math.sin(t * 0.37 + 1), bob: -0.5 * Math.abs(ws),
        aL: 0.05 * Math.sin(t * 0.9) + 0.04 * ws, aR: 0.05 * Math.sin(t * 0.9 + 2) - 0.04 * ws, eL: -0.3 - 0.04 * br, eR: -0.3 - 0.04 * Math.sin(t * 1.9 + 1),
        kL: 0.07 * Rr, kR: 0.07 * L, lL: -0.03 * Rr, lR: -0.03 * L, hd: 0.03 * Math.sin(t * 0.23) - 0.015 * br, hy: 0.22 * Math.sin(t * 0.37 + 0.5)
      });
    }
  };
  g.userData.drive({});
}
