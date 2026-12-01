const fs=require('fs'),{chromium}=require('playwright'),R=f=>fs.readFileSync(f,'utf8'),S='/home/claude/cornerrxgame/src/';
const src=[S+'citydata.js',S+'city.js','/tmp/mkdata.js',S+'sk.js'].map(R).join('\n');
fs.writeFileSync('/tmp/brows2.html',`<body style="margin:0"><script src="${process.env.THREE_JS}"></script><script>${src}
const T=THREE,W=240,H=150,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});r.setSize(W,H);document.body.appendChild(r.domElement);r.setClearColor(0,0);
const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#99a',.95));const d=new T.DirectionalLight('#fff',.65);d.position.set(2,3,5);s.add(d);
const c=new T.PerspectiveCamera(2.1,W/H,.05,50);c.position.set(0,1.655,6.2);c.lookAt(0,1.655,0);
window.go=fem=>{const out=[];for(let k=1;k<=10;k++){const g=skBuild(SKPACK);g.userData.setBody({fem});const nn=String(k).padStart(2,'0');
 g.userData.parts.forEach(m=>{m.visible=/HUMN_BASE_01_(01HEAD|05EYE|06EYE|07EAR|08EAR|35NOSE|36TETH|37TONG)/.test(m.name)||new RegExp('HUMN_BASE_'+nn+'_0[34]EBR').test(m.name)});
 s.add(g);r.render(s,c);out.push(r.domElement.toDataURL('image/png'));s.remove(g)}return out}</script>`);
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:300,height:200}}),e=[];p.on('pageerror',x=>e.push(x.message));await p.goto('file:///tmp/brows2.html');await p.waitForTimeout(1500);
await p.evaluate('go(-1)');await p.waitForTimeout(2000);const o={m:await p.evaluate('go(-1)'),f:await p.evaluate('go(1)')};fs.writeFileSync('/tmp/brows.json',JSON.stringify(o));fs.writeFileSync('/tmp/art/b1.png',Buffer.from(o.f[3].split(',')[1],'base64'));console.log('errs',e.slice(0,3));await b.close()})();
