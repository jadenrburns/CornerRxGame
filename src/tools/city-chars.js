// Renders every packed character with the real three.js in 4 poses (rest, idle, walk, arms up): THREE_JS=... node tools/city-chars.js outdir
const fs = require('fs'), { chromium } = require('playwright'), out = process.argv[2] || '/tmp';
const src = fs.readFileSync(__dirname + '/../citydata.js', 'utf8') + fs.readFileSync(__dirname + '/../city.js', 'utf8');
fs.writeFileSync('/tmp/city-chars.html', `<body style="margin:0"><script src="${process.env.THREE_JS}"></script><script>${src}
const T=THREE,W=1800,H=640,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);document.body.appendChild(r.domElement);r.setClearColor('#cfe3e6');
const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#99a',.9));const d=new T.DirectionalLight('#fff',.6);d.position.set(3,5,4);s.add(d);
const ids=cityIds('chr'),G=ids.map((id,i)=>{const g=cityBuild(id);g.position.x=(i-(ids.length-1)/2)*1.25;s.add(g);return g});
const c=new T.PerspectiveCamera(30,W/H,.1,80);c.position.set(0,1.1,9.5);c.lookAt(0,0.95,0);
window.names=ids;window.setPose=(kind,yaw)=>{G.forEach((g,i)=>{g.rotation.y=yaw;const u=g.userData;if(kind==='rest')u.drive({});else if(kind==='walk')u.pose(0.4+i*0.5,1);else if(kind==='up')u.drive({aL:-2.6,aR:-2.6,eL:-0.2,eR:-0.2});else u.pose(i,0)});r.render(s,c)};
</script>`);
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1800, height: 640 } }), e = []; p.on('pageerror', x => e.push(x.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') e.push(m.text().slice(0, 160)); }); await p.goto('file:///tmp/city-chars.html'); await p.waitForTimeout(1500);
 for (const [n, k, y] of [['rest', 'rest', 0], ['idle', 'idle', 0.3], ['walk', 'walk', 0.6], ['up', 'up', 0], ['back', 'walk', Math.PI]]) { await p.evaluate(`setPose('${k}',${y})`); await p.screenshot({ path: out + '/chars_' + n + '.png' }); }
 console.log('errs', e.slice(0, 5)); await b.close(); })();
