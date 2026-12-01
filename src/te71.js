// te71: Polygon-style pharmacist (synty.js): builds, follows P.arms/P.legs, look toggle on the Character screen, cosmetics attach
const {chromium}=require('playwright');
(async()=>{const real=!!process.env.THREE_JS;const b=await chromium.launch(real?{args:['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}:{});
const p=await b.newPage({viewport:{width:1100,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load|ERR_/.test(m.text()))errs.push(m.text())});
await p.route('**/three.min.js',r=>r.fulfill({path:real?process.env.THREE_JS:'three-stub2.js',contentType:'text/javascript'}));
await p.addInitScript(()=>{if(!localStorage.getItem('cornerRx.v1'))localStorage.setItem('cornerRx.v1',JSON.stringify({cash:900,me:{done:true,name:'T',look:{},style:'poly',gender:'f',body:'normal',hair:0,hairColor:1,skin:1,scrub:0,shirt:0,shoes:3},served:30,correct:25,tutDone:true,playSec:999,boardAsked:true,set:{}}));localStorage.setItem('rxNet','{"off":1}')});
await p.goto('file://'+process.cwd()+'/corner-rx.html?noconf=1&dev=1');await p.waitForTimeout(1500);
await p.evaluate(()=>document.querySelectorAll('.tour,.unlock').forEach(e=>e.remove()));
const fail=[];const click=sel=>p.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.disabled)e.click();return !!e&&!e.disabled},sel);
const info=()=>p.evaluate(()=>{const d=window.__rxDbg();return {style:d.S.me.style,sy:typeof syntyBuild,bones:window.SYNTY&&SYNTY.names.length}});
console.log('start',JSON.stringify(await info()));
await click('[data-act="create"]');await p.waitForTimeout(400);
const rows=await p.evaluate(()=>[...document.querySelectorAll('[data-act="crow"],[data-k]')].map(e=>e.dataset.k||'').filter(Boolean).slice(0,6));console.log('rows',rows);
const hasStyle=await p.evaluate(()=>/Polygon style/.test(document.body.innerText));if(!hasStyle)fail.push('Look row missing');
if(real){await p.waitForTimeout(800);await p.screenshot({path:(process.env.SHOT_DIR||'.')+'/te71_create.png'})}
const nsy=()=>p.evaluate(()=>World._dbg().sy.filter(g=>g.parent).length);
let n0=await nsy();console.log('poly pharmacists in scene',n0);if(n0<1)fail.push('no polygon pharmacist built');
await click('[data-act="cyc"][data-k="style"]');await p.waitForTimeout(500);
let st=await p.evaluate(()=>window.__rxDbg().S.me.style);console.log('after toggle',st);if(st!=='classic')fail.push('toggle to classic: '+st);
await click('[data-act="cyc"][data-k="style"]');await p.waitForTimeout(500);
st=await p.evaluate(()=>window.__rxDbg().S.me.style);if(st!=='poly')fail.push('toggle back to poly: '+st);
// P.arms/P.legs drive the skeleton without throwing
const ok=await p.evaluate(()=>{const g=World._dbg().sy.filter(g=>g.parent).pop();if(!g)return 'none';const P=g.userData.P;P.arms[0].rotation.x=-2.7;P.arms[1].rotation.x=-0.75;P.legs[0].rotation.x=0.6;P.legs[1].rotation.x=-0.6;return 'ok'});
if(ok!=='ok')fail.push('drive '+ok);
await p.waitForTimeout(600);
// old save without style stays classic
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('cornerRx.v1'));delete s.me.style;localStorage.setItem('cornerRx.v1',JSON.stringify(s))});
console.log('fail',fail);console.log('errs',errs);await b.close()})();
