const fs = require('fs'), R = f => fs.readFileSync(f, 'utf8'), S = '/home/claude/cornerrxgame/src/', th = require('/tmp/thumbs.json'), br = require('/tmp/brows.json');
const lib = process.env.LOCAL_THREE ? '<script>' + R(process.env.THREE_JS) + '</script>' : '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>';
const hair = th.hair.map(x => x[1]), fchr = th.fchr.map(x => x[1]);
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="claude:viewport-fit-sides" content="cover">
<title>Pharmacist Creator Prototype</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito:wght@400;600;700&display=swap">
<style>
:root{--bg:#eef5f4;--card:#fff;--ink:#1d2b2f;--mute:#5b6e72;--line:#d4e2e0;--accent:#1f9d93;--accent-ink:#fff;--stage:#cfe3e6;--stage2:#e6f1f0}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0f1b1d;--card:#172628;--ink:#e6f1f0;--mute:#8fa8aa;--line:#27393b;--accent:#3cc4b8;--accent-ink:#06201e;--stage:#1d3639;--stage2:#26454a;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0f1b1d;--card:#172628;--ink:#e6f1f0;--mute:#8fa8aa;--line:#27393b;--accent:#3cc4b8;--accent-ink:#06201e;--stage:#1d3639;--stage2:#26454a;color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.45 Nunito,system-ui,sans-serif;padding-block:16px 32px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.wrap{max-width:1040px;margin:0 auto}
h1{font:600 26px/1.15 Fredoka,system-ui,sans-serif;margin:0 0 2px}
.sub{color:var(--mute);margin:0 0 14px}
.app{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:18px;align-items:start}
@media(max-width:760px){.app{grid-template-columns:minmax(0,1fr)}}
.view{position:sticky;top:8px;background:linear-gradient(var(--stage2),var(--stage));border-radius:20px;overflow:hidden;aspect-ratio:3/4;max-height:78vh;width:100%;touch-action:none}
.view canvas{width:100%;height:100%;display:block}
.vb{position:absolute;left:10px;bottom:10px;display:flex;gap:6px}
.vb button{border:0;background:var(--card);color:var(--ink);border-radius:999px;padding:6px 12px;font:700 13px Nunito;cursor:pointer;opacity:.92}
.vb button[aria-pressed=true]{background:var(--accent);color:var(--accent-ink)}
.hint{position:absolute;right:12px;top:10px;font-size:12px;color:var(--mute)}
.sec{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px;margin-bottom:12px;min-width:0}
.sec h2{font:600 16px Fredoka,sans-serif;margin:0 0 8px;display:flex;justify-content:space-between;align-items:baseline}
.sec h2 small{font:600 12px Nunito;color:var(--mute)}
.seg{display:flex;gap:8px;flex-wrap:wrap}
.seg button{flex:1 1 90px;border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:9px 8px;font:700 14px Nunito;cursor:pointer}
.seg button[aria-pressed=true]{border-color:var(--accent);background:var(--accent);color:var(--accent-ink)}
.row{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 8px;scrollbar-width:thin}
.it{flex:none;scroll-snap-align:start;width:78px;border:2px solid var(--line);border-radius:12px;background:var(--stage);padding:3px;cursor:pointer;color:var(--ink);font:700 11px Nunito;text-align:center}
.it img{width:100%;aspect-ratio:1/1;object-fit:contain;display:block;border-radius:8px}
.it.wide img{aspect-ratio:8/5}
.it span{display:block;margin-top:2px}
.it[aria-pressed=true]{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset}
.it.none{display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;font-size:12px}
.slot{flex:none;width:78px;aspect-ratio:1/1;border:2px dashed var(--line);border-radius:12px;display:flex;align-items:center;justify-content:center;color:var(--mute);font:700 11px Nunito;text-align:center;padding:4px}
.out{font:12px/1.4 ui-monospace,Menlo,monospace;background:var(--stage);border-radius:10px;padding:8px 10px;overflow-x:auto;white-space:pre;margin:0}
.go{width:100%;border:0;background:var(--accent);color:var(--accent-ink);border-radius:14px;padding:12px;font:600 17px Fredoka;cursor:pointer}
.sm{display:flex;gap:8px}.sm button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:5px 12px;font:700 12px Nunito;cursor:pointer}
</style></head><body><div class="wrap">
<h1>Create your pharmacist</h1>
<p class="sub">First prototype of the creation menu, live in 3D. Drag the character to turn it.</p>
<div class="app">
<div class="view" id="view"><div class="hint">drag to rotate</div><div class="vb"><button id="vfull" aria-pressed="true">Full body</button><button id="vface" aria-pressed="false">Face</button></div></div>
<div id="menu">
<div class="sec"><h2>1. Gender <small>sets body shape, face shape and eyebrows</small></h2><div class="seg" id="gender"></div></div>
<div class="sec"><h2>2. Body type <small>matches the gender you picked</small></h2><div class="seg" id="body"></div></div>
<div class="sec"><h2>3. Eyebrows <small id="browsub"></small></h2><div class="row" id="brows"></div></div>
<div class="sec"><h2>4. Hair <small>any gender</small></h2><div class="row" id="hair"></div></div>
<div class="sec"><h2>5. Facial hair <small>any gender</small></h2><div class="row" id="fchr"></div></div>
<div class="sec"><h2>6. Clothing <small>coming soon: your unlockables go here</small></h2><div class="row" id="cloth"></div></div>
<div class="sec"><h2>7. Accessories <small>coming soon</small></h2><div class="row" id="acc"></div></div>
<div class="sm" style="margin-bottom:10px"><button id="rnd">Randomize</button><button id="rst">Reset</button></div>
<div class="sec"><h2>Saved look <small>what the game would store</small></h2><pre class="out" id="out"></pre></div>
</div></div></div>
${lib}
<script>${R(S + 'city.js')}</script>
<script>${R('/tmp/mkdata.js')}</script>
<script>${R(S + 'sk.js')}</script>
<script>
const HAIR=${JSON.stringify(hair)},FCHR=${JSON.stringify(fchr)},BR=${JSON.stringify(br)};
const BROWS={m:[1,2,3,7,9,10],f:[4,5,6,8]};
const BODIES=[['reg','Regular',{}],['slim','Slim',{skinny:1}],['jacked','Jacked',{buff:1}],['heavy','Heavy',{heavy:1}]];
const DEF={gender:'f',body:'reg',brow:4,hair:2,fchr:0};
const st=Object.assign({},DEF);
const $=id=>document.getElementById(id);
// ---- 3D
const T=THREE,view=$('view'),ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));view.insertBefore(ren.domElement,view.firstChild);
const scene=new T.Scene();scene.add(new T.HemisphereLight('#ffffff','#9aa6b0',.95));const dl=new T.DirectionalLight('#ffffff',.7);dl.position.set(3,5,4);scene.add(dl);
const cam=new T.PerspectiveCamera(28,1,.1,50);
const g=skBuild(SKPACK);scene.add(g);const P=g.userData.parts;
const COL={tee:'#3f8fa8',pants:'#37475c',shoe:'#23272e'};
// placeholder outfit: plain tee, trousers, shoes (flat colors; the real clothing comes later)
P.forEach(m=>{const n=m.name,tint=/_(10TORS|11AUPL|12AUPR)_/.test(n)?COL.tee:/_(17HIPS|18LEGL|19LEGR)_/.test(n)?COL.pants:/_(20FOTL|21FOTR)_/.test(n)?COL.shoe:null;
 if(tint)m.material=new T.MeshStandardMaterial({color:tint,skinning:true,morphTargets:m.userData.morphNames.length>0,flatShading:true,roughness:.9,side:T.DoubleSide})});
const part=(re)=>P.filter(m=>re.test(m.name));
function apply(){
 const fem=st.gender==='f'?1:-1,b=Object.assign({},BODIES.find(x=>x[0]===st.body)[2]);b.fem=fem;g.userData.setBody(b);
 const nn=String(st.brow).padStart(2,'0'),hh=String(st.hair).padStart(2,'0'),ff=String(st.fchr).padStart(2,'0');
 P.forEach(m=>{const n=m.name;
  if(/_(02HAIR)_/.test(n))m.visible=st.hair>0&&n.indexOf(st.hair===11?'SCFI':'HUMN_BASE_'+hh)>=0;
  else if(/_(09FCHR)_/.test(n))m.visible=st.fchr>0&&n.indexOf('HUMN_BASE_'+ff)>=0;
  else if(/_(03EBRL|04EBRR)_/.test(n))m.visible=n.indexOf('HUMN_BASE_'+nn)>=0;
  else if(/HUMN_BASE_02_01HEAD/.test(n))m.visible=false;
  });
 $('out').textContent=JSON.stringify({gender:st.gender==='f'?'female':'male',bodyShape:{fem,buff:b.buff||0,heavy:b.heavy||0,skinny:b.skinny||0},eyebrows:st.brow,hair:st.hair||null,facialHair:st.fchr||null,clothing:null,accessories:[]},null,1);
}
// ---- UI
function seg(id,items,key,on){$(id).innerHTML=items.map(([v,l])=>'<button data-v="'+v+'" aria-pressed="'+(st[key]===v)+'">'+l+'</button>').join('');$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;st[key]=b.dataset.v;on&&on();ui();apply()}}
function strip(id,imgs,key,opts){const none=opts.none;let h=none?'<button class="it none" data-v="0" aria-pressed="'+(st[key]===0)+'">None</button>':'';
 imgs.forEach((u,i)=>{const v=opts.vals?opts.vals[i]:i+1;h+='<button class="it'+(opts.wide?' wide':'')+'" data-v="'+v+'" aria-pressed="'+(st[key]===v)+'"><img alt="" src="'+u+'"><span>'+(opts.label||'')+(opts.vals?i+1:v)+'</span></button>'});
 $(id).innerHTML=h;$(id).onclick=e=>{const b=e.target.closest('.it');if(!b)return;st[key]=+b.dataset.v;ui();apply()}}
function ui(){
 seg('gender',[['m','Male'],['f','Female']],'gender',()=>{if(!BROWS[st.gender].includes(st.brow))st.brow=BROWS[st.gender][0]});
 seg('body',BODIES.map(x=>[x[0],x[1]]),'body');
 const set=BROWS[st.gender];strip('brows',set.map(k=>BR[st.gender][k-1]),'brow',{vals:set,wide:true,label:'Brow '});$('browsub').textContent=st.gender==='f'?'feminine set':'masculine set';
 strip('hair',HAIR,'hair',{none:true,label:'Hair '});strip('fchr',FCHR,'fchr',{none:true,label:'Beard '});
 $('cloth').innerHTML=Array(5).fill('<div class="slot">empty slot</div>').join('');$('acc').innerHTML=Array(5).fill('<div class="slot">empty slot</div>').join('');
}
$('rnd').onclick=()=>{st.gender=Math.random()<.5?'m':'f';st.body=BODIES[Math.floor(Math.random()*4)][0];const s=BROWS[st.gender];st.brow=s[Math.floor(Math.random()*s.length)];st.hair=Math.floor(Math.random()*12);st.fchr=Math.random()<.35?1+Math.floor(Math.random()*10):0;ui();apply()};
$('rst').onclick=()=>{Object.assign(st,DEF);ui();apply()};
// ---- camera, turntable, drag
let yaw=.35,vy=0,drag=false,lx=0,face=false,camY=.92,camZ=6.1,fov=28,tY=.92,tZ=6.1,tF=28,last=performance.now(),idle=0;
function setView(f){face=f;tY=f?1.6:.92;tZ=f?3.1:6.1;tF=f?20:28;$('vfull').setAttribute('aria-pressed',!f);$('vface').setAttribute('aria-pressed',f)}
$('vfull').onclick=()=>setView(false);$('vface').onclick=()=>setView(true);
view.addEventListener('pointerdown',e=>{if(e.target.closest('.vb'))return;drag=true;lx=e.clientX;view.setPointerCapture(e.pointerId)});
view.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-lx)*.012;lx=e.clientX});
view.addEventListener('pointerup',()=>{drag=false;idle=1.2});
function size(){const w=view.clientWidth,h=view.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',size);
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!drag){if(face){const t=Math.round(yaw/(2*Math.PI))*2*Math.PI;yaw+=(t-yaw)*Math.min(1,dt*5)}else{idle-=dt;if(idle<=0)yaw+=dt*.35}}
 camY+=(tY-camY)*Math.min(1,dt*6);camZ+=(tZ-camZ)*Math.min(1,dt*6);fov+=(tF-fov)*Math.min(1,dt*6);cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(0,camY,camZ);cam.lookAt(0,camY-.02,0);
 g.rotation.y=yaw;g.userData.pose(now/1000,0);ren.render(scene,cam);requestAnimationFrame(frame)}
ui();apply();size();requestAnimationFrame(frame);
</script></body></html>`;
fs.writeFileSync(process.argv[2] || 'index.html', html); console.log((html.length >> 10) + ' KB');
