// Blender pharmacist next to City citizens: THREE_JS=... node tools/compare-chars.js outprefix
const fs = require('fs'), { chromium } = require('playwright');
const src = ['citydata.js', 'city.js', 'synty.js', 'symorph.js', 'blpharm.js'].map(f => fs.readFileSync(__dirname + '/../' + f, 'utf8')).join('\n');
fs.writeFileSync('/tmp/cmp.html', `<body style="margin:0"><script src="${process.env.THREE_JS}"></script><script>${src}
const T=THREE,W=1600,H=700,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);document.body.appendChild(r.domElement);r.setClearColor('#cfe3e6');
const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#99a',.9));const d=new T.DirectionalLight('#fff',.6);d.position.set(3,5,4);s.add(d);
const ph=syntyBuild({gender:'m',outfit:'bl'}),ids=['SK_Chr_Male_Hoodie','SK_Chr_BusinessMan_Shirt','SK_Chr_Female_Jacket','SK_Chr_Male_Police'],G=[ph].concat(ids.map(i=>cityBuild(i)));
G.forEach((g,i)=>{g.position.x=(i-2)*1.0;s.add(g)});
const c=new T.PerspectiveCamera(30,W/H,.1,80);c.position.set(0,1.0,8.2);c.lookAt(0,0.9,0);
window.show=(yaw,walk)=>{G.forEach((g,i)=>{g.rotation.y=yaw;if(walk)g.userData.pose(.3+i*.5,1);else if(i===0)g.userData.drive({});else g.userData.drive({});});r.render(s,c)};</script>`);
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1600, height: 700 } }), e = []; p.on('pageerror', x => e.push(x.message)); await p.goto('file:///tmp/cmp.html'); await p.waitForTimeout(2000);
 const o = process.argv[2]; for (const [n, y, w] of [['front', 0, 0], ['side', 1.5708, 0], ['walk', 0.5, 1]]) { await p.evaluate(`show(${y},${w})`); await p.screenshot({ path: o + '_' + n + '.png' }); } console.log('errs', e.slice(0, 4)); await b.close(); })();
