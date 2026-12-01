// Face close-ups of the Blender pharmacist at fem = -1, 0, 0.5, 1: THREE_JS=... node tools/sy-face.js out.png
const fs = require('fs'), { chromium } = require('playwright');
const src = ['synty.js', 'symorph.js', 'blpharm.js'].map(f => fs.readFileSync(__dirname + '/../' + f, 'utf8')).join('\n');
fs.writeFileSync('/tmp/sy-face.html', `<body style="margin:0"><script src="${process.env.THREE_JS}"></script><script>${src}
const T=THREE,W=1600,H=520,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);document.body.appendChild(r.domElement);r.setClearColor('#cfe3e6');
const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#99a',.95));const d=new T.DirectionalLight('#fff',.65);d.position.set(3,5,4);s.add(d);
const F=[-1,0,1],G=F.map((f,i)=>{const g=syntyBuild({gender:'m',outfit:'bl'});g.userData.setBody({fem:f});g.position.x=(i-1)*0.5;s.add(g);return g});
const c=new T.PerspectiveCamera(20,W/H,.05,50);c.position.set(0.0,1.6,2.4);c.lookAt(0,1.6,0);window.show=y=>{G.forEach(g=>{g.rotation.y=y;g.userData.drive({})});r.render(s,c)};</script>`);
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1600, height: 520 } }), e = []; p.on('pageerror', x => e.push(x.message)); await p.goto('file:///tmp/sy-face.html'); await p.waitForTimeout(1500);
 for (const [n, y] of [['front', 0], ['three', 0.5]]) { await p.evaluate(`show(${y})`); await p.screenshot({ path: process.argv[2] + '_' + n + '.png' }); } console.log('errs', e.slice(0, 3)); await b.close(); })();
