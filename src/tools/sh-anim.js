// Retargets the superhero landing clips (Superhero_Synty_Animations.fbx, SIDEKICK/City rig) onto the Starter skeleton in cr_anims.glb and appends them as new clips.
// node tools/sh-anim.js <Animations.fbx> <BaseModel.fbx> <in cr_anims.glb> <out cr_anims.glb>
// The two rigs have the same bind pose (T-pose, same heights, +z forward, cm), so each bone's WORLD rotation change from bind is copied over (D = Wanim * Wbind^-1), then
// converted to a local rotation on the Starter node chain. The pelvis position is copied as is (meters).
const fs = require('fs'), F = require('./fbx-anim.js'), qmul = F.qmul, qinv = F.qinv;
const [fbx, base, inp, outp] = process.argv.slice(2);
const A = F.load(fbx), BIND = F.bindRot(base);
const MAP = { Pelvis: 'Hips', spine_01: 'Spine_01', spine_02: 'Spine_02', spine_03: 'Spine_03', neck_01: 'Neck', head: 'Head', clavicle_l: 'Clavicle_L', UpperArm_L: 'Shoulder_L', lowerarm_l: 'Elbow_L', Hand_L: 'Hand_L', clavicle_r: 'Clavicle_R', UpperArm_R: 'Shoulder_R', lowerarm_r: 'Elbow_R', Hand_R: 'Hand_R', Thigh_L: 'UpperLeg_L', calf_l: 'LowerLeg_L', Foot_L: 'Ankle_L', ball_l: 'Ball_L', toes_l: 'Toes_L', Thigh_R: 'UpperLeg_R', calf_r: 'LowerLeg_R', Foot_R: 'Ankle_R', ball_r: 'Ball_R', toes_r: 'Toes_R' };
['l', 'r'].forEach(s => { const S = s.toUpperCase(); for (let i = 1; i <= 3; i++) MAP['thumb_0' + i + '_' + s] = 'Thumb_0' + i + '_' + S; for (let i = 1; i <= 4; i++) { MAP['indexFinger_0' + i + '_' + s] = 'IndexFinger_0' + i + '_' + S; MAP['finger_0' + i + '_' + s] = 'Finger_0' + i + '_' + S; } });
// ---- glb
const b = fs.readFileSync(inp), jl = b.readUInt32LE(12), J = JSON.parse(b.toString('utf8', 20, 20 + jl)), binLen = b.readUInt32LE(20 + jl), bin = b.slice(28 + jl, 28 + jl + binLen);
const nodes = J.nodes, byName = {}; nodes.forEach((n, i) => byName[n.name] = i); const par = {}; nodes.forEach((n, i) => (n.children || []).forEach(c => par[c] = i));
const restQ = i => nodes[i].rotation || [0, 0, 0, 1], restT = i => nodes[i].translation || [0, 0, 0];
const order = []; (function walk(i) { order.push(i); (nodes[i].children || []).forEach(walk); })(byName.Root);
const WR = {}; order.forEach(i => { WR[i] = par[i] !== undefined && WR[par[i]] ? qmul(WR[par[i]], restQ(i)) : restQ(i); });
// source world-rotation basis per mapped bone must be bound: bind of the source and target agree because both are the same T-pose
const need = Object.keys(MAP).filter(k => !BIND[k]); if (need.length) { console.error('no bind for', need.join(',')); process.exit(1); }
const dq = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
const CLIPS = [['Hero_Fly', 'Fly_Loop'], ['Hero_Land', 'Fly_To_Land'], ['Hero_Rise', 'Rise_To_HeroPose'], ['Hero_Pose', 'HeroPose_Idle']].concat(process.env.SH_FULL ? [['Hero_Full', 'Superhero_Landing_Full']] : []);
const chunks = []; let off = bin.length; const acc = [];
function addAcc(arr, type, count, minmax) { const buf = Buffer.alloc(arr.length * 4); arr.forEach((v, i) => buf.writeFloatLE(v, i * 4)); const pad = (4 - off % 4) % 4; if (pad) { chunks.push(Buffer.alloc(pad)); off += pad; } const a = { componentType: 5126, count, type, bufferView: 0, byteOffset: off }; if (minmax) { a.min = minmax[0]; a.max = minmax[1]; } chunks.push(buf); off += buf.length; J.accessors.push(a); return J.accessors.length - 1; }
J.animations = J.animations.filter(a => !/^Hero_/.test(a.name));
CLIPS.forEach(([name, stack]) => {
  const dur = A.stacks[stack].dur, n = Math.round(dur * 30) + 1, times = [], rot = {}, hips = [];
  Object.values(MAP).forEach(t => rot[t] = []);
  for (let f = 0; f < n; f++) {
    const t = Math.min(dur, f / 30); times.push(t); const w = A.sample(stack, t), WT = {};
    // top down over the target chain: world = D * bindWorld, local = parentWorld^-1 * world
    const src = {}; Object.keys(MAP).forEach(k => src[MAP[k]] = k);
    order.forEach(i => {
      const nm = nodes[i].name, k = src[nm]; let wq;
      if (k) { const d = qmul(w[k].q, qinv(BIND[k].q)); wq = qmul(d, WR[i]); } else wq = par[i] !== undefined && WT[par[i]] ? qmul(WT[par[i]], restQ(i)) : restQ(i);
      WT[i] = wq;
      if (k) { const pq = par[i] !== undefined ? WT[par[i]] : [0, 0, 0, 1]; let l = qmul(qinv(pq), wq); const prev = rot[nm][rot[nm].length - 1]; if (prev && dq(prev, l) < 0) l = l.map(x => -x); rot[nm].push(l); }
    });
    const p = w.Pelvis.p; hips.push([p[0] / 100, p[1] / 100, p[2] / 100]);
  }
  const tin = addAcc(times, 'SCALAR', n, [[0], [times[n - 1]]]); const samplers = [], channels = [];
  Object.keys(rot).forEach(nm => { const o = addAcc([].concat.apply([], rot[nm]), 'VEC4', n); samplers.push({ input: tin, interpolation: 'LINEAR', output: o }); channels.push({ sampler: samplers.length - 1, target: { node: byName[nm], path: 'rotation' } }); });
  const ho = addAcc([].concat.apply([], hips), 'VEC3', n); samplers.push({ input: tin, interpolation: 'LINEAR', output: ho }); channels.push({ sampler: samplers.length - 1, target: { node: byName.Hips, path: 'translation' } });
  J.animations.push({ name, samplers, channels }); console.log(name, stack, dur.toFixed(2) + 's', n + ' frames', 'pelvis', hips[0].map(x => x.toFixed(2)).join(','), '->', hips[n - 1].map(x => x.toFixed(2)).join(','));
});
const nb = Buffer.concat([bin].concat(chunks)); const padN = (4 - nb.length % 4) % 4, binOut = Buffer.concat([nb, Buffer.alloc(padN)]);
J.bufferViews[0].byteLength = binOut.length; J.buffers[0].byteLength = binOut.length;
let js = Buffer.from(JSON.stringify(J)); const jp = (4 - js.length % 4) % 4; js = Buffer.concat([js, Buffer.alloc(jp, 0x20)]);
const head = Buffer.alloc(12); head.write('glTF', 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + 8 + js.length + 8 + binOut.length, 8);
const jh = Buffer.alloc(8); jh.writeUInt32LE(js.length, 0); jh.write('JSON', 4), bh = Buffer.alloc(8); bh.writeUInt32LE(binOut.length, 0); bh.write('BIN\0', 4);
fs.writeFileSync(outp, Buffer.concat([head, jh, js, bh, binOut])); console.log('wrote', outp, (fs.statSync(outp).size / 1024).toFixed(0) + ' KB');
