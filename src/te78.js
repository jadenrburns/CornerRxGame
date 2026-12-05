// lab posters: both are clickable, the dosing poster embeds the simulator, the saturation animation runs, closing and leaving the lab hide the pane
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:760}});const errs=[],fail=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load|ERR_/.test(m.text()))errs.push(m.text())});
await p.route('**/three.min.js',r=>r.fulfill({path:process.env.THREE_JS||'three-stub2.js',contentType:'text/javascript'}));
await p.route('https://lynn2baie.github.io/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<html><body>stub</body></html>'}));
await p.addInitScript(()=>{localStorage.setItem('cornerRx.v1',JSON.stringify({me:{done:true,name:'T',look:{}},served:30,correct:25,tutDone:true,playSec:999,boardAsked:true,lab:true,set:{topics:{}}}));localStorage.setItem('rxNet','{"off":1}')});
await p.goto('file://'+process.cwd()+'/corner-rx.html?noconf=1');await p.waitForTimeout(2500);
await p.evaluate(()=>document.querySelectorAll('.tour,.unlock').forEach(e=>e.remove()));
const open=()=>p.evaluate(()=>{const e=document.querySelector('#postpane');return e&&!e.hidden?e.querySelector('.eqhead b').textContent:null});
const real=!!process.env.THREE_JS;const seen={};
if(real){for(let i=0;i<80;i++){await p.evaluate(i=>World.devLabClick(i),i);const t=await open();if(t){seen[t]=i;await p.evaluate(()=>document.querySelector('[data-act="post-close"]').click());}}
const names=Object.keys(seen);if(names.length!==2)fail.push('posters '+JSON.stringify(seen));}
const go=(id,key)=>real?p.evaluate(i=>World.devLabClick(i),seen[key]):p.evaluate(id=>window.__rxDbg().postOpen(id),id);
// dosing pane: iframe to the simulator
await go('dosing','Multiple oral dosing');
const src=await p.evaluate(()=>{const f=document.querySelector('#postpane iframe');return f&&f.src});if(src!=='https://lynn2baie.github.io/Multiple-Oral-Dosing/')fail.push('iframe '+src);
const link=await p.evaluate(()=>{const a=document.querySelector('#postpane a.postlink');return a&&a.getAttribute('href')+'|'+a.target});if(link!=='https://lynn2baie.github.io/Multiple-Oral-Dosing/|_blank')fail.push('link '+link);
await p.keyboard.press('Escape');if(await open())fail.push('escape did not close');
// saturation pane
await go('sat','Target saturation: low vs high concentration');
for(const k of ['low','high']){await p.evaluate(k=>document.querySelector('[data-act="post-dose"][data-v="'+k+'"]').click(),k);await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{const c=document.querySelector('#satcv'),d=c.getContext('2d').getImageData(0,0,960,540).data;let n=0;for(let i=0;i<d.length;i+=4*17)if(d[i]<250||d[i+1]<250)n++;return{ro:document.querySelector('#satro').textContent,ink:n}});
 if(!/targets full/.test(r.ro)||r.ink<500)fail.push(k+' '+JSON.stringify(r));}
const occ=await p.evaluate(()=>[document.querySelector('#satro').textContent]);
// leaving the lab hides the pane
await p.evaluate(()=>document.querySelector('#labbtn').click());await p.waitForTimeout(400);
if(await open())fail.push('pane stayed after leaving lab');
console.log('seen',JSON.stringify(seen),'fail',JSON.stringify(fail),'errs',JSON.stringify(errs));console.log(fail.length||errs.length?'FAIL te78':'PASS te78');await b.close()})();
