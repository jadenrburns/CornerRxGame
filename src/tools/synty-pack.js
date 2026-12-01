// Packs the two Synty character meshes (corners, normals, palette class, skin weights) and the skeleton into src/synty.js
const parse=require('./fbxparse.js'),fs=require('fs');
const sk=require('./skel.json');
const t=parse(fs.readFileSync('/tmp/pg/polygon-starter/Assets/Synty/PolygonStarter/Models/Characters.fbx'));
const obj=t.find(n=>n.name==='Objects');
const geos=obj.kids.filter(k=>k.name==='Geometry');
const CLS={skin:0,skin2:1,hair:2,brow:3,scrub:4,pants:5,shoe:6,eye:7};
const meshes=geos.map((g,gi)=>{
  const V=g.kids.find(k=>k.name==='Vertices').props[0],PI=g.kids.find(k=>k.name==='PolygonVertexIndex').props[0];
  const N=g.kids.find(k=>k.name==='LayerElementNormal').kids.find(k=>k.name==='Normals').props[0];
  const U=g.kids.find(k=>k.name==='LayerElementUV'),uv=U.kids.find(k=>k.name==='UV').props[0],ui=U.kids.find(k=>k.name==='UVIndex').props[0];
  const W=sk.meshes[gi].w;
  const tris=[];let poly=[];
  for(let i=0;i<PI.length;i++){let v=PI[i];const e=v<0;if(e)v=~v;poly.push([v,i]);if(e){for(let k=1;k<poly.length-1;k++)tris.push([poly[0],poly[k],poly[k+1]]);poly=[]}}
  const buf=Buffer.alloc(tris.length*3*19);let o=0;
  tris.forEach(tr=>{
    let x=0,y=0,z=0,u=0,v=0;tr.forEach(([vi,pv])=>{x+=V[vi*3]/3;y+=V[vi*3+1]/3;z+=V[vi*3+2]/3;u+=uv[ui[pv]*2]/3;v+=uv[ui[pv]*2+1]/3});
    const py=Math.round(1024-v*1024),ax=Math.abs(x);let c,coat=0;
    if(py>=708&&py<=711)c=CLS.hair;else if(py>=712&&py<=720)c=CLS.brow;else if(py>=688&&py<=694)c=CLS.hair;else if(py>=684&&py<=687)c=CLS.skin2;else if(py>660&&py<670)c=CLS.skin;else if(py>1000)c=CLS.eye;
    else{ if(y>150)c=CLS.skin;else if(ax>80&&y>100)c=CLS.skin;else if(y<7)c=CLS.shoe;else if(y<94)c=CLS.pants;else{c=CLS.scrub;coat=1} }
    tr.forEach(([vi,pv])=>{
      buf.writeInt16LE(Math.round(V[vi*3]*20),o);buf.writeInt16LE(Math.round(V[vi*3+1]*20),o+2);buf.writeInt16LE(Math.round(V[vi*3+2]*20),o+4);
      for(let k=0;k<3;k++)buf.writeInt8(Math.max(-127,Math.min(127,Math.round(N[pv*3+k]*127))),o+6+k);
      buf[o+9]=c;buf[o+10]=coat;
      const w=W[vi],tot=w.reduce((a,b)=>a+b[1],0)||1;
      for(let k=0;k<4;k++){buf[o+11+k]=w[k]?w[k][0]:0;buf[o+15+k]=w[k]?Math.round(w[k][1]/tot*255):0}
      o+=19});
  });
  return{n:tris.length*3,b64:buf.toString('base64')};
});
const names=sk.bones.map(b=>b.name),par=sk.bones.map(b=>b.parent);
const bind=sk.bindWorld.map((m,i)=>m?m.map(x=>+x.toFixed(4)):null);
const data={names,par,bind,meshes};
fs.writeFileSync('synty-data.json',JSON.stringify(data));
console.log('size',JSON.stringify(data).length,meshes.map(m=>m.n));
