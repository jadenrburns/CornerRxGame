// shared FBX character reader for the Generic pack (binary FBX, skinned meshes in one file)
const parse = require('./fbxparse.js'), fs = require('fs');
const nm = s => String(s).split('\0')[0];
function readChars(file) {
  const t = parse(fs.readFileSync(file)), obj = t.find(n => n.name === 'Objects'), con = t.find(n => n.name === 'Connections');
  const byId = {}; obj.kids.forEach(k => { if (typeof k.props[0] === 'number' || typeof k.props[0] === 'bigint') byId[k.props[0]] = k; });
  const oo = con.kids.filter(k => k.props[0] === 'OO');
  const out = {}; const models = obj.kids.filter(k => k.name === 'Model');
  const limbs = models.filter(m => m.props[2] === 'LimbNode'), boneIdx = {}; limbs.forEach((m, i) => boneIdx[m.props[0]] = i);
  const boneNames = limbs.map(m => nm(m.props[1]));
  const geoOfModel = {}; oo.forEach(k => { const a = byId[k.props[1]], b = byId[k.props[2]]; if (a && b && a.name === 'Geometry' && b.name === 'Model') geoOfModel[b.props[0]] = a; });
  const skinOfGeo = {}; oo.forEach(k => { const a = byId[k.props[1]], b = byId[k.props[2]]; if (a && b && a.name === 'Deformer' && a.props[2] === 'Skin' && b.name === 'Geometry') skinOfGeo[b.props[0]] = a; });
  const clustersOfSkin = {}; oo.forEach(k => { const a = byId[k.props[1]], b = byId[k.props[2]]; if (a && b && a.name === 'Deformer' && a.props[2] === 'Cluster' && b.name === 'Deformer') (clustersOfSkin[b.props[0]] = clustersOfSkin[b.props[0]] || []).push(a); });
  const boneOfCluster = {}; oo.forEach(k => { const a = byId[k.props[1]], b = byId[k.props[2]]; if (a && b && a.name === 'Model' && b.name === 'Deformer') boneOfCluster[b.props[0]] = a; });
  const bindWorld = {};
  models.filter(m => m.props[2] === 'Mesh').forEach(m => {
    const g = geoOfModel[m.props[0]]; if (!g) return; const K = n => g.kids.find(x => x.name === n), N = K('LayerElementNormal'), U = K('LayerElementUV');
    const geo = { name: nm(m.props[1]), V: K('Vertices').props[0], PI: K('PolygonVertexIndex').props[0], nn: N && N.kids.find(x => x.name === 'Normals').props[0], nmap: N && nm(N.kids.find(x => x.name === 'MappingInformationType').props[0]), nidx: N && (N.kids.find(x => x.name === 'NormalsIndex') || { props: [null] }).props[0],
      uu: U && U.kids.find(x => x.name === 'UV').props[0], uidx: U && (U.kids.find(x => x.name === 'UVIndex') || { props: [null] }).props[0], W: {} };
    const sk = skinOfGeo[g.props[0]]; if (sk) (clustersOfSkin[sk.props[0]] || []).forEach(c => { const b = boneOfCluster[c.props[0]]; if (!b) return; const bi = boneIdx[b.props[0]], I = c.kids.find(x => x.name === 'Indexes'), Wt = c.kids.find(x => x.name === 'Weights'); const tl = c.kids.find(x => x.name === 'TransformLink'); if (tl && !bindWorld[bi]) bindWorld[bi] = Array.from(tl.props[0]);
      if (I) for (let j = 0; j < I.props[0].length; j++) (geo.W[I.props[0][j]] = geo.W[I.props[0][j]] || []).push([bi, Wt.props[0][j]]); });
    out[geo.name] = geo;
  });
  return { chars: out, boneNames, bindWorld };
}
module.exports = { readChars, nm };
