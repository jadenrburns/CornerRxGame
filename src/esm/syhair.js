import { T } from './th3.js';
import { SYHAIRDATA } from './syhairdata.js';
// Hair, beards, hats, glasses and eyebrows taken from the Polygon characters (data: syhairdata.js from tools/hair-extract.js). Needs THREE and SYHAIRDATA.
// All Polygon characters share one head size and bind pose (cm), so every piece fits every head.
// syHeadGear(THREE, {hair, beard, hat, glasses, brow (ids from SYHAIRDATA, or 'none'), hairCol, beardCol, browCol, skin}) returns a Group in rig cm:
//   parent it to g.userData.anchor('Head', [0,0,0], 1, [0,0,0]) and call g.userData.syncAnchors() each frame.
const SY_PIECE = {};
function syPieceGeo(T, kind, id) {
  const key = kind + ':' + id; if (SY_PIECE[key]) return SY_PIECE[key];
  const it = SYHAIRDATA[kind].find(x => x.id === id); if (!it) return null;
  const bin = atob(it.p), dv = new DataView(new ArrayBuffer(bin.length)); for (let i = 0; i < bin.length; i++) dv.setUint8(i, bin.charCodeAt(i));
  const n = it.n * 9, pos = new Float32Array(n); for (let i = 0; i < n; i++) pos[i] = dv.getInt16(i * 2, true) / 20;
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.computeVertexNormals(); // non-indexed: one normal per triangle = flat shading
  if (it.c) { const cb = atob(it.c), col = new Float32Array(n); for (let t = 0; t < it.n; t++) for (let q = 0; q < 3; q++) for (let k = 0; k < 3; k++) col[t * 9 + q * 3 + k] = Math.pow(cb.charCodeAt(t * 3 + k) / 255, 2.2); g.setAttribute('color', new T.BufferAttribute(col, 3)); }
  return (SY_PIECE[key] = g);
}
function syHeadGear(T, o) {
  const g = new T.Group(), add = (kind, id, mat, sc) => { if (!id || id === 'none') return; const ge = syPieceGeo(T, kind, id); if (!ge) return; const m = new T.Mesh(ge, mat); if (sc) m.scale.setScalar(sc); m.name = kind; g.add(m); };
  const flat = c => new T.MeshLambertMaterial({ color: c, flatShading: true, side: T.DoubleSide }), fixed = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: T.DoubleSide });
  const H = o.hairCol || '#5A3A26', S = o.skin || '#E8B592';
  if (o.hair === 'bald') add('hair', 'Male_Police', flat(S)); else add('hair', o.hair, flat(H));
  add('beard', o.beard, flat(o.beardCol || H)); add('brow', o.brow, flat(o.browCol || H));
  add('hat', o.hat, fixed); add('glasses', o.glasses, fixed);
  return g;
}
const SY_NONE = ['none', 'None'];
function syHeadList(kind) { return SYHAIRDATA[kind].map(x => [x.id, x.name]); }

export { SY_PIECE, syPieceGeo, syHeadGear, SY_NONE, syHeadList };
