// Copies the SIDEKICK body-type blend shapes (defaultBuff, defaultHeavy, defaultSkinny, masculineFeminine) onto the skinned City characters in citydata.js.
// The two rigs share the same T-pose and proportions, so for every City vertex the delta is the inverse-distance average of the nearest vertices of the
// naked Sidekick body (HUMN_BASE_01: head, torso, arms, hands, hips, legs, feet), faded out where the City vertex is far from any body vertex.
// The feminine shape's head part is subtle (1.8 cm), so it is multiplied by 4 above the chin (same idea as FACE_FEM in synty.js).
// usage: node tools/morph-transfer.js <humn01data.js (from sk-pack on the HUMN_BASE_01 parts)> <citydata.js>   (rewrites citydata.js; safe to run twice)
const fs = require('fs'), rd = f => { const t = fs.readFileSync(f, 'utf8'); return { head: t.slice(0, t.indexOf('{')), data: JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)) }; };
const f32 = s => { const b = Buffer.from(s, 'base64'); return new Float32Array(b.buffer, b.byteOffset, b.length / 4); }, u16 = s => { const b = Buffer.from(s, 'base64'); return new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const b64 = ta => Buffer.from(ta.buffer, ta.byteOffset, ta.byteLength).toString('base64');
const SK = rd(process.argv[2]).data, CT = rd(process.argv[3]), NAMES = SK.body, BODY_PARTS = /(01HEAD|10TORS|11AUPL|12AUPR|13ALWL|14ALWR|15HNDL|16HNDR|17HIPS|18LEGL|19LEGR|20FOTL|21FOTR)_/;
const P = [], D = NAMES.map(() => []); // cloud positions and per-shape deltas
SK.parts.filter(p => BODY_PARTS.test(p.n)).forEach(p => { const pos = f32(p.p), n = p.np, dl = NAMES.map(nm => { const a = new Float32Array(n * 3); if (p.mt[nm]) { const vi = u16(p.mt[nm].i), dv = f32(p.mt[nm].d); for (let j = 0; j < vi.length; j++) { a[vi[j] * 3] = dv[j * 3]; a[vi[j] * 3 + 1] = dv[j * 3 + 1]; a[vi[j] * 3 + 2] = dv[j * 3 + 2]; } } return a; });
  for (let i = 0; i < n; i++) { P.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); NAMES.forEach((_, s) => D[s].push(dl[s][i * 3], dl[s][i * 3 + 1], dl[s][i * 3 + 2])); } });
const NP = P.length / 3, K = 4; console.log('body cloud', NP, 'vertices');
for (const [id, A] of Object.entries(CT.data.assets)) { if (!A.bones) continue; const p = A.parts[0], pos = f32(p.p), n = p.np, out = NAMES.map(() => new Float32Array(n * 3)); let far = 0;
  for (let v = 0; v < n; v++) { const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], best = Array.from({ length: K }, () => [1e12, -1]);
    for (let q = 0; q < NP; q++) { const dx = P[q * 3] - x, dy = P[q * 3 + 1] - y, dz = P[q * 3 + 2] - z, d2 = dx * dx + dy * dy + dz * dz; if (d2 < best[K - 1][0]) { best[K - 1] = [d2, q]; best.sort((a, b) => a[0] - b[0]); } }
    let wsum = 0; const w = best.map(b => { const k = 1 / (b[0] + 4); wsum += k; return k; }), dist = Math.sqrt(best[0][0]), fade = Math.max(0, Math.min(1, 1 - (dist - 5) / 10)); if (fade < 1) far++;
    NAMES.forEach((_, s) => { for (let c = 0; c < 3; c++) { let a = 0; best.forEach((b, i) => a += D[s][b[1] * 3 + c] * w[i]); out[s][v * 3 + c] = a / wsum * fade * (s === 3 ? 1 + 3 * Math.max(0, Math.min(1, (y - 150) / 6)) : 1); } }); }
  p.mt = {}; NAMES.forEach((nm, s) => { const vi = [], dv = []; for (let v = 0; v < n; v++) { const a = out[s][v * 3], b = out[s][v * 3 + 1], c = out[s][v * 3 + 2]; if (a || b || c) { vi.push(v); dv.push(Math.round(a * 1000) / 1000, Math.round(b * 1000) / 1000, Math.round(c * 1000) / 1000); } } p.mt[nm] = { i: b64(new Uint16Array(vi)), d: b64(new Float32Array(dv)) }; });
  CT.data.body = NAMES; console.log(id, 'vertices', n, 'faded (far from the body)', far); }
fs.writeFileSync(process.argv[3], CT.head + JSON.stringify(CT.data) + ';\n'); console.log('wrote', process.argv[3]);
