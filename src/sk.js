// Runtime for SIDEKICK modular characters (data from tools/sk-pack.js -> skdata.js = SKPACK). Needs city.js (cityB64, cityRigAPI) for decoding and posing.
// skBuild(pack, {flat}) returns a THREE.Group in meters: one skeleton, one SkinnedMesh per part, body-type blend shapes.
// g.userData.setBody({buff, heavy, skinny, fem}) with each value 0..1 (fem: masculineFeminine). g.userData.drive / pose come from cityRigAPI.
let SK_TEX = null;
function skBuild(P, o) {
  o = o || {}; const g = new THREE.Group(); g.name = P.name;
  if (!SK_TEX && P.tex) { SK_TEX = new THREE.TextureLoader().load(P.tex); SK_TEX.magFilter = THREE.NearestFilter; SK_TEX.minFilter = THREE.NearestFilter; }
  const rig = new THREE.Group(), M = P.bones.map(b => new THREE.Matrix4().fromArray(b.m)), B = P.bones.map(() => new THREE.Bone());
  P.bones.forEach((b, i) => { B[i].name = b.n; const L = b.p >= 0 ? new THREE.Matrix4().copy(M[b.p]).invert().multiply(M[i]) : M[i].clone(); L.decompose(B[i].position, B[i].quaternion, B[i].scale); (b.p >= 0 ? B[b.p] : rig).add(B[i]); });
  rig.updateMatrixWorld(true); const skel = new THREE.Skeleton(B), byName = {}, rest = {}, pw = {};
  P.bones.forEach((b, i) => { byName[b.n] = B[i]; rest[b.n] = B[i].quaternion.clone(); pw[b.n] = b.p >= 0 ? new THREE.Quaternion().setFromRotationMatrix(M[b.p]) : new THREE.Quaternion(); });
  g.userData.rig = { bones: byName, rest, pw, skeleton: skel };
  const meshes = [];
  P.parts.forEach(p => {
    const ge = new THREE.BufferGeometry(), nr = cityB64(p.nr, Int8Array), nf = new Float32Array(nr.length), sw = cityB64(p.sw, Uint8Array), swf = new Float32Array(sw.length);
    for (let i = 0; i < nr.length; i++) nf[i] = nr[i] / 127; for (let i = 0; i < sw.length; i++) swf[i] = sw[i] / 255;
    ge.setAttribute('position', new THREE.BufferAttribute(cityB64(p.p, Float32Array), 3)); ge.setAttribute('normal', new THREE.BufferAttribute(nf, 3)); ge.setAttribute('uv', new THREE.BufferAttribute(cityB64(p.uv, Float32Array), 2));
    ge.setIndex(new THREE.BufferAttribute(cityB64(p.i, Uint16Array), 1));
    ge.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(Uint16Array.from(cityB64(p.si, Uint8Array)), 4)); ge.setAttribute('skinWeight', new THREE.BufferAttribute(swf, 4));
    const names = P.body.filter(n => p.mt[n]); // morph targets this part has, in body order
    if (names.length) { ge.morphTargetsRelative = true; ge.morphAttributes.position = names.map(n => { const a = new Float32Array(p.np * 3), vi = cityB64(p.mt[n].i, Uint16Array), dv = cityB64(p.mt[n].d, Float32Array); for (let j = 0; j < vi.length; j++) { a[vi[j] * 3] = dv[j * 3]; a[vi[j] * 3 + 1] = dv[j * 3 + 1]; a[vi[j] * 3 + 2] = dv[j * 3 + 2]; } return new THREE.BufferAttribute(a, 3); }); }
    const m = new THREE.SkinnedMesh(ge, new THREE.MeshStandardMaterial({ map: SK_TEX, skinning: true, morphTargets: names.length > 0, flatShading: o.flat !== false, roughness: 0.85, metalness: 0.05, side: THREE.DoubleSide }));
    m.name = p.n; m.frustumCulled = false; m.userData.morphNames = names; rig.add(m); m.bind(skel, new THREE.Matrix4()); if (names.length) m.updateMorphTargets(); meshes.push(m);
  });
  rig.scale.setScalar(0.01); g.add(rig); cityRigAPI(g);
  g.userData.setBody = b => { b = b || {}; const v = { defaultBuff: b.buff || 0, defaultHeavy: b.heavy || 0, defaultSkinny: b.skinny || 0, masculineFeminine: b.fem || 0 }; meshes.forEach(m => m.userData.morphNames.forEach((n, i) => { m.morphTargetInfluences[i] = v[n]; })); };
  g.userData.parts = meshes; return g;
}
