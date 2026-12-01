// Pharmacist creator prototype on the Polygon pharmacist (cartoon look). Usage: node tools/creator-poly.js out.html [localThreePath]
// Polygon assets only. Gender picks the male or female Starter mesh, body type picks a morph made from that mesh (syBodyMorph in synty.js), hair/beard/hat/glasses/brows are cut from the Polygon characters (syhairdata.js, syhair.js).
const fs = require('fs'), d = __dirname + '/../';
const src = ['synty.js', 'blpharm.js', 'syhairdata.js', 'syhair.js', 'crdata.js', 'crglb.js'].map(f => fs.readFileSync(f === 'crdata.js' && process.env.CRDATA ? process.env.CRDATA : d + f, 'utf8')).join('\n');
const three = process.argv[3] ? `<script>${fs.readFileSync(process.argv[3], 'utf8')}</script>` : '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>';
const html = `<title>Pharmacist Creator</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
:root{--bg:#f3f6f6;--panel:#fff;--fg:#1d2a2c;--mute:#5d6f72;--line:#d5e0e0;--acc:#1f8f8a;--accfg:#fff;--stage:#cfe3e6}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#14201f;--panel:#1b2a29;--fg:#e6f0ef;--mute:#9bb2b0;--line:#2c4240;--acc:#3cc2bb;--accfg:#08201f;--stage:#243c3d;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#14201f;--panel:#1b2a29;--fg:#e6f0ef;--mute:#9bb2b0;--line:#2c4240;--acc:#3cc2bb;--accfg:#08201f;--stage:#243c3d;color-scheme:dark}
body{background:var(--bg);color:var(--fg);font:15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:16px}
h1{font-size:20px;margin:0 0 4px}.sub{color:var(--mute);margin:0 0 14px}
.wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px;max-width:1100px;margin:0 auto}
@media(max-width:760px){.wrap{grid-template-columns:minmax(0,1fr)}}
.stage{background:var(--stage);border-radius:14px;position:relative;overflow:hidden;aspect-ratio:4/5;max-width:100%}
.stage canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}
.views{position:absolute;left:10px;top:10px;display:flex;gap:6px}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:14px;min-width:0}
.row h2{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin:0 0 6px;font-weight:600}
.chips{display:flex;flex-wrap:wrap;gap:6px}
button{font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:6px 12px;cursor:pointer}
button[aria-pressed=true]{background:var(--acc);color:var(--accfg);border-color:var(--acc)}
.sw{width:30px;height:30px;padding:0;border-radius:50%}
.sw[aria-pressed=true]{outline:3px solid var(--acc);outline-offset:2px}
.slot{border:1px dashed var(--line);border-radius:10px;padding:10px;color:var(--mute);font-size:13px}
pre{margin:0;white-space:pre-wrap;word-break:break-all;font-size:12px;color:var(--mute)}
</style>
<h1>Pharmacist Creator</h1><p class="sub">Everything here comes from the Polygon packs: hair, beards, hats and glasses are cut out of the Polygon characters. Drag the picture to turn.</p>
<div class="wrap"><div class="stage" id="stage"><div class="views"><button data-view="body" aria-pressed="true">Full body</button><button data-view="face" aria-pressed="false">Face</button></div></div>
<div class="panel" id="ui"></div></div>
${three}
<script>${src}
(function(){
const T=THREE,stage=document.getElementById('stage'),ui=document.getElementById('ui');
const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));stage.appendChild(r.domElement);
const sc=new T.Scene();sc.add(new T.HemisphereLight('#ffffff','#8899aa',.95));const dl=new T.DirectionalLight('#fff',.65);dl.position.set(3,5,4);sc.add(dl);
const cam=new T.PerspectiveCamera(28,.8,.1,80);
const SK=['#F6D3B8','#E8B592','#D49A72','#B07650','#8A5A3C','#5E3B27'],HC=['#2A1E17','#5A3A26','#8B5A2B','#C98A3C','#E3C78A','#B5472F','#8A8F96','#3B5BA8'],CC=['#F4F7F8','#DCE4E8','#CFE8E6','#F6E3E3','#E8E3F6','#E6F0D9'];
const BT=[['reg','Regular',{}],['slim','Slim',{skinny:1}],['jacked','Jacked',{buff:1}],['heavy','Heavy',{heavy:1}]];
const OLDHAT=syHeadList('hat').filter(x=>x[0]!=='Male_Hoodie'||true),NONE=['none','None'];
const ex=(k,fn)=>crList(k).map(x=>['n:'+x[0],x[1]]);
const COATS=[['Coat','Lab coat'],['hoodie','Pharmacy hoodie'],['goldcoat','Gold-trim coat'],['furcoat','Purple fur coat'],['cape','Pharmacist cape']];
const TECH=[['none','Pharmacist'],['u1','Mint scrubs'],['u2','Navy scrubs'],['u3','Lab coat'],['u4','Chef whites'],['u5','Space suit'],['u6','Gold executive']];
const TECHCOL={u1:['#BFEBDD','#2E7D6B','#2E7D6B'],u2:['#3C5A8F','#1F2F4F','#1F2F4F'],u4:['#FFFFFF','#F0F0F0','#2B2B33'],u5:['#E8EEF7','#C9D3E3','#7B8BA8']};
const L={gender:'m',body:'reg',hair:'o:StM',beard:'none',hat:'none',glasses:'none',brow:'StM',skin:SK[1],hairCol:HC[1],coat:CC[0],coatI:'Coat',neck:'none',hand:'none',tech:'none',pet:'none',extra:[],cyber:[],rank:[]};
let g=null,yaw=.35,view='body',petG=null,walk=null;
const FACEBACK={};['goatee','soulpatch','handlebar','chops','grill','clownnose'].forEach(i=>FACEBACK[i]=1);
function addNew(parent,key,id,col){const m=crBuild(T,key,id,{g:g,colors:col});if(m)parent.add(m);return m}
function build(){if(g)sc.remove(g);if(petG){sc.remove(petG);petG=null}
 const tech=L.tech!=='none',fem=L.gender==='f';
 let colors={skin:L.skin,coat:L.coat};if(tech&&TECHCOL[L.tech])colors.pants=TECHCOL[L.tech][2];if(L.tech==='u3')colors.pants='#27384F';if(L.tech==='u6')colors.pants='#3B2F12';
 g=syntyBuild({gender:L.gender,outfit:'nhb',colors:colors});
 g.userData.setBody(BT.find(x=>x[0]===L.body)[2]);
 const col={hair_flat:L.hairCol,beard_flat:L.hairCol},rig=g.userData.rig;
 // head: old extracted pieces go through syHeadGear, new ones through crBuild
 const old=(v)=>v&&v.indexOf('n:')!==0?v.replace('o:',''):'none',nu=v=>v&&v.indexOf('n:')===0?v.slice(2):null;
 const a=g.userData.anchor('Head',[0,0,0],1,[0,0,0]);
 a.add(syHeadGear(T,{hair:old(L.hair),beard:old(L.beard),hat:old(L.hat),glasses:old(L.glasses),brow:L.brow,hairCol:L.hairCol,skin:L.skin}));
 const nh=(key,v)=>{const id=nu(v);if(!id)return;const m=addNew(a,key,id,col);if(m&&fem&&FACEBACK[id])m.position.z=-.9};
 nh(L.hair&&L.hair.indexOf('n:hairF')===0?'hairF':'hair',L.hair);nh('face',L.beard);nh('eyes',L.glasses);nh('hat',L.hat);
 L.extra.forEach(id=>{const pc=crFile('extra').pieces[id];if(!pc)return;if(pc.skinned)addNew(rig,'extra',id,col);else{const m=addNew(a,'extra',id,col);if(m&&fem&&FACEBACK[id])m.position.z=-.9}});
 L.cyber.forEach(id=>{const pc=crFile('cyber').pieces[id];if(!pc)return;if(pc.skinned)addNew(rig,'cyber',id,col);else addNew(a,'cyber',id,col)});
 L.rank.forEach(id=>{const pc=crFile('rank').pieces[id];if(!pc)return;if(pc.skinned)addNew(rig,'rank',id,col);else addNew(a,'rank',id,col)});
 if(L.hand!=='none'){const h=g.userData.anchor('Hand_R',[0,0,0],1,[0,0,0]);addNew(h,'hands',L.hand,col)}
 // body cover: built-in coat is replaced by the Blender Coat piece, a tech top, or the hoodie
 g.userData.coat.visible=false;
 if(tech){ if(L.tech==='u3'||L.tech==='u6'){const cc=L.tech==='u3'?{Coat_LabCoat:'#FFFFFF',Coat_CoatTrim:'#E6EBEF'}:{Coat_LabCoat:'#F2C94C',Coat_CoatTrim:'#3B2F12'};addNew(rig,'coat','Coat',cc)}
  else{const t=TECHCOL[L.tech]||['#2F5AA8','#1D3C78'];addNew(rig,'techs','tech_scrubs',{Tech_Top:t[0],Tech_Trim:t[1],Tech_Under:t[1]});
   if(L.tech==='u4'){addNew(rig,'techs','tech_chef',col);const c=addNew(a,'hat','chef',col)}
   if(L.tech==='u5'){addNew(rig,'techs','tech_space',col);addNew(a,'eyes','goggles',col)}}
  if(L.tech==='u6')addNew(a,'hat','tophat',col);
  walk=crWalk(T)}
 else{walk=null;
  const cc={Coat_LabCoat:L.coat};
  if(L.coatI==='goldcoat'){cc.Coat_LabCoat='#FBF6E9';cc.Coat_CoatTrim='#E0B53F'}if(L.coatI==='furcoat'){cc.Coat_LabCoat='#6A3FA0';cc.Coat_CoatTrim='#4B2A78'}
  if(L.coatI!=='hoodie')addNew(rig,'coat','Coat',cc);
  if(L.coatI!=='Coat')addNew(rig,'coat',L.coatI,col);
  if(L.neck!=='none')addNew(rig,'neck',L.neck,col)}
 if(L.pet!=='none'){petG=crBuild(T,'pets',L.pet,{scale:1});petG.position.set(.55,0,.2);petG.rotation.y=-.5;sc.add(petG)}
 g.userData.pose(0,0);sc.add(g);}
function frame(){const w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;
 if(view==='face'){cam.position.set(0,1.64,1.6);cam.lookAt(0,1.6,0)}else{cam.position.set(0,.95,4.4);cam.lookAt(0,.88,0)}cam.updateProjectionMatrix();
 if(walk){walk(g,performance.now()/1000);g.userData.rig.updateMatrixWorld(true)}
 g.rotation.y=view==='face'?0:yaw;g.userData.syncAnchors();r.render(sc,cam)}
function chips(title,key,list){const d=document.createElement('div');d.className='row';d.innerHTML='<h2>'+title+'</h2><div class="chips"></div>';const c=d.lastChild,multi=Array.isArray(L[key]);
 list.forEach(it=>{const id=it[0],b=document.createElement('button');b.textContent=it[1];b.dataset.k=key;b.dataset.v=id;b.setAttribute('aria-pressed',multi?L[key].indexOf(id)>=0:L[key]===id);c.appendChild(b)});ui.appendChild(d)}
function sw(title,key,list){const d=document.createElement('div');d.className='row';d.innerHTML='<h2>'+title+'</h2><div class="chips"></div>';const c=d.lastChild;
 list.forEach(col=>{const b=document.createElement('button');b.className='sw';b.style.background=col;b.dataset.k=key;b.dataset.v=col;b.title=col;b.setAttribute('aria-label',title+' '+col);b.setAttribute('aria-pressed',L[key]===col);c.appendChild(b)});ui.appendChild(d)}
function ui0(){ui.innerHTML='';const fem=L.gender==='f',tech=L.tech!=='none',O=(k,skip)=>syHeadList(k).filter(x=>!(skip&&skip.indexOf(x[0])>=0)).map(x=>['o:'+x[0],x[1]]),N0=['none','None'];
 chips('Gender','gender',[['m','Male'],['f','Female']]);chips('Body type','body',BT);chips('Staff look','tech',TECH);
 chips('Hair','hair',[['o:bald','Bald']].concat(O('hair')).concat(ex('hair')).concat(fem?ex('hairF'):[]));
 chips('Facial hair','beard',[N0].concat(O('beard')).concat(ex('face')));
 chips('Eyebrows','brow',[N0].concat(syHeadList('brow').map((x,i)=>[x[0],'Brows '+(i+1)])));
 chips('Hat','hat',[N0].concat(O('hat')).concat(ex('hat')));
 chips('Glasses','glasses',[N0].concat(O('glasses',['Male_Police'])).concat(ex('eyes')));
 if(!tech){chips('Coat','coatI',COATS);chips('Neck','neck',[['none','None']].concat(crList('neck')))}
 chips('In hand','hand',[['none','None']].concat(crList('hands')));
 chips('Extras','extra',crList('extra'));chips('Cyber parts','cyber',crList('cyber'));chips('Rank gear','rank',crList('rank'));
 chips('Pet','pet',[['none','None']].concat(crList('pets')));
 sw('Skin','skin',SK);sw('Hair color','hairCol',HC);sw('Coat','coat',CC);
 const p=document.createElement('pre');p.id='json';ui.appendChild(p);p.textContent=JSON.stringify(L)}
ui.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const k=b.dataset.k,v=b.dataset.v;if(Array.isArray(L[k])){const i=L[k].indexOf(v);if(i>=0)L[k].splice(i,1);else L[k].push(v)}else L[k]=v;if(k==='gender'&&(L.hair==='o:StM'||L.hair==='o:StF'))L.hair=L.gender==='f'?'o:StF':'o:StM';ui0();build()});
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
let dn=null;r.domElement.addEventListener('pointerdown',e=>{dn=e.clientX;r.domElement.setPointerCapture(e.pointerId)});r.domElement.addEventListener('pointermove',e=>{if(dn!=null){yaw+=(e.clientX-dn)*.01;dn=e.clientX}});r.domElement.addEventListener('pointerup',()=>dn=null);
ui0();build();(function loop(){frame();requestAnimationFrame(loop)})();window.__L=L;window.__set=(k,v)=>{L[k]=v;ui0();build()};
})();</script>`;
fs.writeFileSync(process.argv[2] || '/tmp/creator-poly.html', html); console.log('wrote', (html.length / 1024).toFixed(0) + ' KB');
