// Polygon pharmacist at 8 body types, male (row 1) and female (row 2): THREE_JS=... node tools/sy-body.js outprefix
const fs = require('fs'), { chromium } = require('playwright');
const src = ['synty.js', 'symorph.js', 'blpharm.js'].map(f => fs.readFileSync(__dirname + '/../' + f, 'utf8')).join('\n');
fs.writeFileSync('/tmp/sy-body.html', `<body style="margin:0"><script src="${process.env.THREE_JS}"></script><script>${src}
const T=THREE,W=1800,H=900,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);document.body.appendChild(r.domElement);r.setClearColor('#cfe3e6');
const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#99a',.9));const d=new T.DirectionalLight('#fff',.6);d.position.set(3,5,4);s.add(d);
const B=[{},{buff:1},{heavy:1},{skinny:1},{fem:1},{fem:1,heavy:.6},{fem:1,skinny:1},{buff:1,heavy:.5}];
const G=[];${process.argv[3]?"['m']":"['m','f']"}.forEach((gd,row)=>B.forEach((b,i)=>{const g=syntyBuild({gender:gd,outfit:${process.argv[3]?"'"+process.argv[3]+"'":'undefined'}});g.userData.setBody(b);g.position.set((i-3.5)*1.1,row?-0.1:${process.argv[3]?0.5:1.1},0);g.scale.multiplyScalar(1.15);s.add(g);G.push(g)}));
const c=new T.PerspectiveCamera(30,W/H,.1,80);c.position.set(0,1.05,10.5);c.lookAt(0,1.0,0);
window.show=(yaw,pose)=>{G.forEach((g,i)=>{g.rotation.y=yaw;if(pose==='walk')g.userData.pose(.3+i*.4,1);else if(pose==='up')g.userData.drive({aL:-2.6,aR:-2.6});else g.userData.drive({});});r.render(s,c)};</script>`);
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1800, height: 900 } }), e = []; p.on('pageerror', x => e.push(x.message)); p.on('console', m => { if (m.type() === 'error') e.push(m.text().slice(0, 200)); }); await p.goto('file:///tmp/sy-body.html'); await p.waitForTimeout(2500);
 const o = process.argv[2] || '/tmp/syb'; for (const [n, y, k] of [['front', 0, 'rest'], ['side', 1.5708, 'rest'], ['walk', 0.5, 'walk'], ['up', 0, 'up']]) { await p.evaluate(`show(${y},'${k}')`); await p.screenshot({ path: o + '_' + n + '.png' }); } console.log('errs', e.filter(x => !/GPU stall/.test(x)).slice(0, 4)); await b.close(); })();
