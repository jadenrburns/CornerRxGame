const fs=require('fs'),zlib=require('zlib');
function parse(buf){
  let p=27; const ver=buf.readUInt32LE(23); const big=ver>=7500;
  function node(){
    let end,np,pl,nl;
    if(big){end=Number(buf.readBigUInt64LE(p));np=Number(buf.readBigUInt64LE(p+8));pl=Number(buf.readBigUInt64LE(p+16));nl=buf[p+24];p+=25;}
    else{end=buf.readUInt32LE(p);np=buf.readUInt32LE(p+4);pl=buf.readUInt32LE(p+8);nl=buf[p+12];p+=13;}
    if(end===0)return null;
    const name=buf.toString('latin1',p,p+nl);p+=nl;const props=[];
    for(let i=0;i<np;i++){const t=String.fromCharCode(buf[p]);p++;
      if(t==='Y'){props.push(buf.readInt16LE(p));p+=2}else if(t==='C'){props.push(buf[p]);p++}else if(t==='I'){props.push(buf.readInt32LE(p));p+=4}else if(t==='F'){props.push(buf.readFloatLE(p));p+=4}else if(t==='D'){props.push(buf.readDoubleLE(p));p+=8}else if(t==='L'){props.push(Number(buf.readBigInt64LE(p)));p+=8}
      else if(t==='S'||t==='R'){const l=buf.readUInt32LE(p);p+=4;props.push(t==='S'?buf.toString('latin1',p,p+l):buf.slice(p,p+l));p+=l}
      else{const len=buf.readUInt32LE(p),enc=buf.readUInt32LE(p+4),cl=buf.readUInt32LE(p+8);p+=12;let d=buf.slice(p,p+cl);p+=cl;if(enc)d=zlib.inflateSync(d);
        const sz={f:4,d:8,l:8,i:4,b:1}[t],arr=t==='f'?new Float32Array(d.buffer.slice(d.byteOffset,d.byteOffset+len*4)):t==='d'?new Float64Array(d.buffer.slice(d.byteOffset,d.byteOffset+len*8)):t==='i'?new Int32Array(d.buffer.slice(d.byteOffset,d.byteOffset+len*4)):t==='l'?Array.from(new BigInt64Array(d.buffer.slice(d.byteOffset,d.byteOffset+len*8)),Number):Array.from(d);props.push(arr)}}
    const kids=[];while(p<end){const c=node();if(c)kids.push(c);else break;}
    p=end;return{name,props,kids};
  }
  const top=[];while(p<buf.length-100){const n=node();if(!n)break;top.push(n)}return top;
}
module.exports=parse;
if(require.main===module){const t=parse(fs.readFileSync(process.argv[2]));
 const obj=t.find(n=>n.name==='Objects');const by={};obj.kids.forEach(k=>(by[k.name]=by[k.name]||[]).push(k));
 for(const k in by)console.log(k,by[k].length);
 by.Model&&by.Model.forEach(m=>console.log('Model',m.props[0],m.props[1],m.props[2]));
 by.Geometry&&by.Geometry.forEach(m=>{const v=m.kids.find(x=>x.name==='Vertices');console.log('Geo',m.props[0],m.props[1],v&&v.props[0].length/3)});
 by.Material&&by.Material.forEach(m=>console.log('Mat',m.props[1]));by.Texture&&by.Texture.forEach(m=>console.log('Tex',m.props[1]));
 by.Deformer&&console.log('deformers',by.Deformer.length)}
