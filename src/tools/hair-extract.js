// Pulls the hair, beards, hats and glasses out of the Polygon characters (City pack + Starter) into src/syhairdata.js.
// Everything is in the shared head space (cm, rig bind pose): all Polygon characters have the same head size, so any piece fits any head.
// Usage (from src/): node tools/hair-extract.js   (needs playwright; reads citydata.js and synty.js)
const fs = require('fs'), { chromium } = require('playwright'), d = __dirname + '/../';
const src = fs.readFileSync(d + 'citydata.js', 'utf8') + fs.readFileSync(d + 'city.js', 'utf8') + fs.readFileSync(d + 'synty.js', 'utf8').split('const SY_GEO')[0].replace(/^const SYNTY/m, 'var SYNTY');
fs.writeFileSync('/tmp/hx.html', `<body><script>${src}
const HAIRK=new Set(['4,3,2','5,4,3','4,3,3','7,4,3','13,9,5','15,11,9']),SKIN=k=>{const [r,g,b]=k.split(',').map(Number);return r>=12&&g>=9&&b>=8&&!HAIRK.has(k)};
async function run(){const img=new Image();img.src=CITYPACK.tex['PolygonCity_Texture_01_A'];await img.decode();const cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;const x=cv.getContext('2d');x.drawImage(img,0,0);
const out={};
const take=(name,P,N,C,tris)=>{out[name]=tris}; // placeholder
for(const id of cityIds('chr')){const p=CITYPACK.assets[id].parts[0];const P=cityB64(p.p,Float32Array),U=cityB64(p.uv,Float32Array),I=cityB64(p.i,p.i32?Uint32Array:Uint16Array);
 const G={hair:[],beard:[],hat:[],glasses:[],brow:[]};
 for(let t=0;t<I.length;t+=3){const v=[I[t],I[t+1],I[t+2]];let cx=0,cy=0,cz=0,cu=0,cv2=0;v.forEach(i=>{cx+=P[i*3]/3;cy+=P[i*3+1]/3;cz+=P[i*3+2]/3;cu+=U[i*2]/3;cv2+=U[i*2+1]/3});
  if(cy<128)continue;const px=Math.min(1023,Math.floor(cu*1024)),py=Math.min(1023,Math.floor((1-cv2)*1024));const dd=x.getImageData(px,py,1,1).data;const k=[dd[0],dd[1],dd[2]].map(q=>Math.round(q/16)).join(',');
  if(SKIN(k)||k==='0,0,0')continue;
  const tri=v.map(i=>[P[i*3],P[i*3+1],P[i*3+2]]);const col=[dd[0],dd[1],dd[2]];
  if(cy<150.5&&k!=='13,9,5')continue;const front=cz>8.5&&Math.abs(cx)<12;
  let cls=null;
  if(HAIRK.has(k)){ if(cy<162.5&&cz>-3&&k!=='13,9,5'&&k!=='15,11,9')cls='beard'; else if(cy>=161&&cy<171.5&&front)cls='brow'; else if(cy>=156||k==='13,9,5')cls='hair'; }
  else if(['4,7,10','13,10,5','7,7,3','8,9,9','7,2,2','4,4,4'].includes(k)&&cy>=165)cls='hat';
  else if(['2,2,2','4,6,7','5,8,9','3,3,3'].includes(k)&&cy<172&&cz>6)cls='glasses';
  else if(k==='2,2,2'&&cy>=172)cls='hat';
  if(cls)G[cls].push({tri,col});}
 out[id]=G;}
for(const [gid,mi] of [['Starter_M',0],['Starter_F',1]]){const m=syDecode(mi);const G={hair:[],beard:[],hat:[],glasses:[],brow:[]};
 for(let t=0;t<m.n;t+=3){const c=m.cls[t];if(c!==2&&c!==3)continue;const tri=[0,1,2].map(q=>[m.pos[(t+q)*3],m.pos[(t+q)*3+1],m.pos[(t+q)*3+2]]);if(tri[0][1]<125)continue;(c===2?G.hair:G.brow).push({tri,col:[0,0,0]})}
 out[gid]=G}
window.RES=out;window.done=1}run();</script>`);
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage(); const e = []; p.on('pageerror', x => e.push(String(x)));
  await p.goto('file:///tmp/hx.html'); await p.waitForFunction('window.done', null, { timeout: 120000 });
  const r = await p.evaluate('window.RES'); fs.writeFileSync('/tmp/hx.json', JSON.stringify(r));
  for (const id in r) console.log(id, Object.entries(r[id]).map(([k, v]) => k + ':' + v.length).join(' '));
  
  // ---- pack into syhairdata.js: int16 positions (1/20 cm), flat normals are rebuilt at runtime, fixed-color pieces carry one RGB per triangle
  const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64'), pack = (list, fixed) => { if (!list.length) return null; const P = new Int16Array(list.length * 9), C = new Uint8Array(list.length * 3); list.forEach((t, i) => { t.tri.forEach((v, q) => v.forEach((x, k) => { P[i * 9 + q * 3 + k] = Math.round(x * 20); })); C.set(t.col, i * 3); }); return fixed ? { n: list.length, p: b64(P), c: b64(C) } : { n: list.length, p: b64(P) }; };
  const NAMES = { // id -> [kind, key, label]
    SK_Chr_BusinessMan_Shirt: { hair: 'Side part', beard: 'Full beard', brow: 'Brows B' }, SK_Chr_BusinessMan_Suit: { hair: 'Short part', brow: 'Brows C' },
    SK_Chr_BusinessWoman: { hair: 'Bun', glasses: 'Round glasses', brow: 'Brows D' }, SK_Chr_Female_Coat: { hair: 'Long', brow: 'Brows E' }, SK_Chr_Female_Jacket: { hair: 'Long layered', brow: 'Brows F' },
    SK_Chr_Female_Police: { hair: 'Pixie and tail', hat: 'Officer cap (blue)', brow: 'Brows G' }, SK_Chr_Male_Hoodie: { beard: 'Trim beard', hat: 'Beanie', brow: 'Brows H' },
    SK_Chr_Male_Jacket: { hair: 'Messy', brow: 'Brows I' }, SK_Chr_Male_Police: { hair: 'Crew cut', beard: 'Moustache', hat: 'Officer cap', glasses: 'Shades', brow: 'Brows J' },
    Starter_M: { hair: 'Quiff', brow: 'Brows A' }, Starter_F: { hair: 'Quiff (long)', brow: 'Brows K' } };
  const D = { hair: [], beard: [], hat: [], glasses: [], brow: [] };
  for (const id in NAMES) for (const kind in NAMES[id]) { const L = r[id][kind]; if (!L || L.length < 6 || (kind === 'brow' && L.length > 40)) continue; const fixed = kind === 'hat' || kind === 'glasses'; D[kind].push(Object.assign({ id: id.replace('SK_Chr_', '').replace('Starter_', 'St'), name: NAMES[id][kind] }, pack(L, fixed))); }
  fs.writeFileSync(d + 'syhairdata.js', '// generated by tools/hair-extract.js from the Polygon City characters and the Polygon Starter characters (do not edit)\nconst SYHAIRDATA = ' + JSON.stringify(D) + ';\n');
  for (const k in D) console.log(k, D[k].map(x => x.name + ':' + x.n).join(', '));
  console.log('errs', e); await b.close();
})();
