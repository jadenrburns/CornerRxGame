// v216: drugs with two or more indications ask "select all that apply" (Top 300 workbook list); one-indication drugs stay single answer
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:760,height:1100}});
const errs=[],fail=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/three.min.js',r=>r.fulfill({path:'three-stub2.js',contentType:'text/javascript'}));
await p.addInitScript(()=>{localStorage.setItem('cornerRx.v1',JSON.stringify({me:{done:true,body:'normal',gender:'n',hair:0,hairColor:0,skin:1,scrub:0},served:30,correct:25,tutDone:true,playSec:999,cash:5000,boardAsked:true,set:{topics:{TOP:true},wkTypes:{bg:false,ind:true,moa:false,class:false,cn:false},ahead:true,wkOnly:false,mode:'smart'}}))});
await p.goto('file://'+process.cwd()+'/corner-rx.html?noconf=1');await p.waitForTimeout(1200);
const data=await p.evaluate(()=>{const d=window.__rxDbg();const I=d.TOPQ.filter(q=>q.wt==='ind');
  const ms=I.filter(q=>q.ms);
  return {n:I.length,ms:ms.length,bad:ms.filter(q=>q.as.length<2||q.w.length<2||q.as.length+q.w.length>6||q.as.some(x=>q.w.indexOf(x)>=0)).length,
    oneMs:I.filter(q=>!q.ms&&q.rows&&0).length,keys:new Set(I.map(q=>q.k)).size}});
console.log(JSON.stringify(data));
if(data.ms<400)fail.push('few ms '+data.ms);if(data.bad)fail.push('bad ms '+data.bad);
await p.evaluate(()=>{document.querySelectorAll('.tour').forEach(e=>e.remove());const S=window.__rxDbg().S;Object.keys(S.set.topics).forEach(k=>S.set.topics[k]=(k==='TOP'));S.set.wkTypes={bg:false,ind:true,moa:false,class:false,cn:false};S.set.ahead=true;S.set.wkOnly=false;S.set.mode='smart'});
await p.click('.opt[data-i="0"]');await p.waitForTimeout(300);await p.click('#nextbtn');await p.waitForTimeout(400);
await p.waitForTimeout(500);
for(let round=0;round<3;round++){
  const st=await p.evaluate(()=>{const c=window.__rxDbg().cur;return c&&c.q?{ms:!!c.q.ms,q:c.q.q,n:document.querySelectorAll('.opt').length,go:!!document.querySelector('#msgo'),wt:c.q.wt}:null});
  console.log(JSON.stringify(st));
  if(!st||st.wt!=='ind'){fail.push('card '+JSON.stringify(st));break}
  if(st.ms){
    const idx=await p.evaluate(()=>window.__rxDbg().cur.opts.map((o,i)=>o.ok?i:-1).filter(i=>i>=0));
    if(round===1)idx.pop(); // miss one right answer: must be graded wrong
    for(const i of idx)await p.click('.opt[data-i="'+i+'"]');
    await p.click('#msgo');await p.waitForTimeout(300);
    const res=await p.evaluate(()=>document.querySelector('#result h3').innerText);console.log(round,res);
    if(round===0&&!/order filled|right|correct|good|nice/i.test(res))fail.push('right graded '+res);
    if(round===1&&/^(order filled|right|correct)/i.test(res))fail.push('partial graded right '+res);
  } else { await p.click('.opt[data-i="0"]');await p.waitForTimeout(300); }
  await p.click('#nextbtn');await p.waitForTimeout(300);
}
console.log('fail',JSON.stringify(fail),'errs',JSON.stringify(errs));await b.close();process.exit(fail.length||errs.length?1:0)})();
