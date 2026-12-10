const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.route('**/three.min.js',r=>r.fulfill({path:'three-stub2.js',contentType:'text/javascript'}));
await p.goto('file://'+process.cwd()+'/corner-rx.html?noconf=1');await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const o={};BANK.filter(q=>/^SG/.test(q.c)&&!q.place).forEach(q=>{const m=Math.max(...q.w.map(x=>x.length));const l=q.a.length>m;(o[q.c]=o[q.c]||{n:0,l:0,list:[]});o[q.c].n++;if(l){o[q.c].l++;o[q.c].list.push(q.q.slice(0,50)+' |'+q.a.length+'/'+m)}});return o});
for(const c in r)console.log(c,r[c].l+'/'+r[c].n,Math.round(100*r[c].l/r[c].n)+'%');
if(process.argv[2])for(const c in r){console.log(c);r[c].list.forEach(x=>console.log('  ',x))}
await b.close()})();
