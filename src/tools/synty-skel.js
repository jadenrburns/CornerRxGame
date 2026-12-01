const parse=require('./fbxparse.js'),fs=require('fs');
const t=parse(fs.readFileSync('/tmp/pg/polygon-starter/Assets/Synty/PolygonStarter/Models/Characters.fbx'));
const obj=t.find(n=>n.name==='Objects'),con=t.find(n=>n.name==='Connections');
const nm=s=>String(s).split('\0')[0];
const byId={};obj.kids.forEach(k=>{if(typeof k.props[0]==='number')byId[k.props[0]]=k});
const C=con.kids.filter(k=>k.props[0]==='OO').map(k=>[k.props[1],k.props[2]]); // child,parent
const parentOf={},childrenOf={};C.forEach(([c,p])=>{(childrenOf[p]=childrenOf[p]||[]).push(c);(parentOf[c]=parentOf[c]||[]).push(p)});
const models=obj.kids.filter(k=>k.name==='Model'&&k.props[2]==='LimbNode'.length&&0||k.name==='Model');
const bones=models.filter(m=>m.props[2]==='LimbNode');
const boneIdx={};bones.forEach((b,i)=>boneIdx[b.props[0]]=i);
const skins=obj.kids.filter(k=>k.name==='Deformer'&&k.props[2]==='Skin');
const out={bones:bones.map(b=>({name:nm(b.props[1]),parent:-1})),meshes:[]};
bones.forEach((b,i)=>{(parentOf[b.props[0]]||[]).forEach(p=>{if(boneIdx[p]!=null)out.bones[i].parent=boneIdx[p]})});
const geos=obj.kids.filter(k=>k.name==='Geometry');
geos.forEach((g,gi)=>{
  const skin=skins.find(s=>(parentOf[s.props[0]]||[]).includes(g.props[0]))||skins[gi];
  const cls=(childrenOf[skin.props[0]]||[]).map(id=>byId[id]).filter(x=>x&&x.name==='Deformer');
  const nV=g.kids.find(k=>k.name==='Vertices').props[0].length/3;
  const w=Array.from({length:nV},()=>[]);
  const bind={};
  cls.forEach(c=>{const bid=(childrenOf[c.props[0]]||[]).find(id=>boneIdx[id]!=null);if(bid==null)return;const bi=boneIdx[bid];
    const I=c.kids.find(k=>k.name==='Indexes'),W=c.kids.find(k=>k.name==='Weights');
    bind[bi]=Array.from(c.kids.find(k=>k.name==='TransformLink').props[0]);
    if(I)for(let j=0;j<I.props[0].length;j++)w[I.props[0][j]].push([bi,W.props[0][j]])});
  out.meshes.push({nV,bindTransform:Array.from(cls[0].kids.find(k=>k.name==='Transform').props[0]),bind,w:w.map(a=>a.sort((x,y)=>y[1]-x[1]).slice(0,4))});
});
// bind world matrices are same per bone in both meshes -> take from mesh 0 (fill missing from mesh 1)
out.bindWorld=[];out.bones.forEach((b,i)=>{out.bindWorld[i]=out.meshes[0].bind[i]||out.meshes[1].bind[i]||null});
console.log('bones',out.bones.length,'missing bind',out.bindWorld.filter(x=>!x).length);
console.log(out.bones.map((b,i)=>i+':'+b.name+'<'+b.parent).join(' '));
console.log('mesh0 bind identity?',out.meshes[0].bindTransform.map(x=>+x.toFixed(2)).join(','));
console.log('unweighted verts',out.meshes.map(m=>m.w.filter(a=>!a.length).length));
fs.writeFileSync('skel.json',JSON.stringify(out));
