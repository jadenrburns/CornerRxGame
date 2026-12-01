// te72: Polygon pharmacist wears the Blender items (crdata.js): every gear id builds, body types, hair options, rank decor. Real three.js: THREE_JS=/path node te72.js
const {chromium}=require('playwright');
(async()=>{const real=!!process.env.THREE_JS;const b=await chromium.launch(real?{args:['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}:{});
const p=await b.newPage({viewport:{width:1100,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load|ERR_/.test(m.text()))errs.push(m.text())});
await p.route('**/three.min.js',r=>r.fulfill({path:real?process.env.THREE_JS:'three-stub2.js',contentType:'text/javascript'}));
await p.addInitScript(()=>{if(!localStorage.getItem('cornerRx.v1'))localStorage.setItem('cornerRx.v1',JSON.stringify({cash:900,me:{done:true,name:'T',look:{},style:'poly',gender:'m',body:'normal',hair:0,hairColor:1,skin:1,scrub:0,shirt:0,shoes:3},served:30,tourDone:true,boardAsked:true}))});
await p.goto('file://'+process.cwd()+'/corner-rx.html?noconf=1');await p.waitForTimeout(1200);
const fail=[];
const r=await p.evaluate(()=>{const base={style:'poly',skin:'#E8B592',hairCol:'#5A3A26',scrub:'#2E4057',shirtCol:'#F7FBFB',shoes:'#2B2B33',acc:7,accOn:[]},out={built:0,bad:[]};
 const gear=GEAR.filter(g=>g.slot!=='pet'&&g.slot!=='hair');
 for(const g of gear){for(const gender of ['m','f']){try{const me=Object.assign({},base,{gender,body:['slim','normal','jacked','obese'][out.built%4],hair:[0,1,2,3,4,5,6,9,10,11,12,13][out.built%12],cosm:{[g.slot]:g.id}});const gr=World._dbg?null:null;World.setPharmacist(me);out.built++}catch(e){out.bad.push(g.id+': '+e.message)}}}
 return out});
console.log('built',r.built,'bad',r.bad);if(r.bad.length)fail.push('bad '+r.bad.join('; '));if(r.built<100)fail.push('too few built '+r.built);
console.log('fail',fail);console.log('errs',errs);await b.close()})();
