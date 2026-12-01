// City characters at different body types: THREE_JS=... node tools/city-body.js outprefix [characterId]
const fs = require('fs'), { chromium } = require('playwright'), id = process.argv[3] || 'SK_Chr_Male_Jacket';
const src = fs.readFileSync(__dirname + '/../citydata.js', 'utf8') + fs.readFileSync(__dirname + '/../city.js', 'utf8');
fs.writeFileSync('/tmp/city-body.html', `<body style="margin:0"><script src="${process.env.THREE_JS}"></script><script>${src}
const T=THREE,W=1800,H=640,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);document.body.appendChild(r.domElement);r.setClearColor('#cfe3e6');
const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#99a',.9));const d=new T.DirectionalLight('#fff',.6);d.position.set(3,5,4);s.add(d);
const B=[{},{buff:1},{heavy:1},{skinny:1},{fem:1},{fem:1,heavy:.6},{fem:1,skinny:1},{buff:1,heavy:.5}];
const G=B.map((b,i)=>{const g=cityBuild('${id}');g.userData.setBody(b);g.position.x=(i-(B.length-1)/2)*1.1;s.add(g);return g});
const c=new T.PerspectiveCamera(30,W/H,.1,80);c.position.set(0,1,8.8);c.lookAt(0,0.9,0);
window.show=(yaw,pose)=>{G.forEach((g,i)=>{g.rotation.y=yaw;if(pose==='walk')g.userData.pose(.3+i*.4,1);else g.userData.drive({});});r.render(s,c)};</script>`);
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1800, height: 640 } }), e = []; p.on('pageerror', x => e.push(x.message)); p.on('console', m => { if (m.type() === 'error') e.push(m.text().slice(0, 200)); }); await p.goto('file:///tmp/city-body.html'); await p.waitForTimeout(1500);
 const o = process.argv[2] || '/tmp/cb'; for (const [n, y, k] of [['front', 0, 'rest'], ['side', 1.5708, 'rest'], ['walk', 0.5, 'walk']]) { await p.evaluate(`show(${y},'${k}')`); await p.screenshot({ path: o + '_' + n + '.png' }); } console.log('errs', e.filter(x => !/GPU stall/.test(x)).slice(0, 4)); await b.close(); })();
