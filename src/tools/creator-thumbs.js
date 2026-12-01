const fs = require('fs'), { chromium } = require('playwright'), R = f => fs.readFileSync(f, 'utf8'), S = '/home/claude/cornerrxgame/src/';
const src = [S + 'citydata.js', S + 'city.js', '/tmp/alldata.js', S + 'sk.js', S + 'synty.js', S + 'symorph.js', S + 'blpharm.js'].map(R).join('\n');
fs.writeFileSync('/tmp/thumbs.html', `<body><script src="${process.env.THREE_JS}"></script><script>${src}
const T=THREE,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});document.body.appendChild(r.domElement);
const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#99a',.95));const d=new T.DirectionalLight('#fff',.65);d.position.set(3,5,4);s.add(d);
const c=new T.PerspectiveCamera(28,1,.05,50);
function shot(g,mode){ // mode 'head' | 'body'
  const w=mode==='head'?300:300,h=mode==='head'?300:420;r.setSize(w,h);c.aspect=w/h;
  if(mode==='head'){c.fov=24;c.position.set(0.25,1.66,1.35);c.lookAt(0,1.62,0)}else{c.fov=30;c.position.set(0,.95,6.0);c.lookAt(0,.93,0)}
  c.updateProjectionMatrix();s.add(g);g.rotation.y=mode==='head'?0.32:0.25;r.setClearColor(0x000000,0);r.render(s,c);const u=r.domElement.toDataURL('image/png');s.remove(g);return u}
window.run=()=>{
 const out={hair:[],fchr:[],hat:[],outfit:[],city:[],pharm:[],body:[]},g=skBuild(SKPACK),P=g.userData.parts;
 const nk=n=>/HUMN_BASE_01_/.test(n)&&!/(02HAIR|09FCHR|38WRAP)/.test(n), set=f=>P.forEach(m=>{m.visible=f(m.name)});
 const lab=n=>n.replace(/SK_|_HU01/g,'');
 P.filter(m=>/_02HAIR/.test(m.name)).forEach(m=>{set(n=>nk(n)||n===m.name);out.hair.push([lab(m.name),shot(g,'head')])});
 P.filter(m=>/_09FCHR/.test(m.name)).forEach(m=>{set(n=>nk(n)||n===m.name);out.fchr.push([lab(m.name),shot(g,'head')])});
 P.filter(m=>/_22AHED/.test(m.name)).forEach(m=>{set(n=>nk(n)||n===m.name);out.hat.push([lab(m.name),shot(g,'head')])});
 for(const st of ['SCFI_CIVL_09','FANT_KNGT_17']){set(n=>(nk(n)&&!/_(10TORS|11AUPL|12AUPR|13ALWL|14ALWR|15HNDL|16HNDR|17HIPS|18LEGL|19LEGR|20FOTL|21FOTR)_/.test(n))||(n.indexOf(st)>0&&!/HAIR/.test(n)));out.outfit.push([st,shot(g,'body')])}
 set(n=>nk(n));out.body.push(['Sidekick naked',shot(g,'body')]);
 for(const id of cityIds('chr')){const cg=cityBuild(id);out.city.push([id.replace('SK_Chr_',''),shot(cg,'body')])}
 const ph=syntyBuild({gender:'m',outfit:'bl'});out.pharm.push(['Blender pharmacist',shot(ph,'body')]);
 const pc=syntyBuild({gender:'m'});out.pharm.push(['Polygon pharmacist (coat I built)',shot(pc,'body')]);
 [['Normal',{}],['Buff',{buff:1}],['Heavy',{heavy:1}],['Skinny',{skinny:1}],['Feminine',{fem:1}],['Feminine + heavy',{fem:1,heavy:.6}]].forEach(([n,b])=>{const q=syntyBuild({gender:'m',outfit:'bl'});q.userData.setBody(b);out.body.push([n,shot(q,'body')])});
 return out}</script>`);
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 400, height: 500 } }), e = []; p.on('pageerror', x => e.push(x.message)); p.on('console', m => { if (m.type() === 'error') e.push(m.text().slice(0, 200)); });
 await p.goto('file:///tmp/thumbs.html'); await p.waitForTimeout(3000); await p.evaluate('run()'); await p.waitForTimeout(2500); const o = await p.evaluate('run()'); fs.writeFileSync('/tmp/thumbs.json', JSON.stringify(o)); for (const k in o) console.log(k, o[k].length, o[k].map(x => x[0]).join(' | ')); o.hair.forEach(([n, u]) => fs.writeFileSync('/tmp/art/th/h_' + n + '.png', Buffer.from(u.split(',')[1], 'base64'))); console.log('errs', e.filter(x => !/GPU stall/.test(x)).slice(0, 4)); await b.close(); })();
