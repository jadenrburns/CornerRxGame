// te81: focus mode keeps the wide drag-and-place card on screen and the drag works (v191)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = [];
  const p = await b.newPage({ viewport: { width: +process.argv[2] || 1000, height: 800 } });
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  await p.addInitScript(() => { if (!localStorage.getItem('cornerRx.v1')) localStorage.setItem('cornerRx.v1', JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 40, correct: 25, tutDone: true, playSec: 999, boardAsked: true, set: { topics: {} } })); });
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1'); await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelectorAll('.tour,.unlock').forEach(e => e.remove()));
  const k = await p.evaluate(() => BANK.find(q => q.place && q.c === 'SG1').k);
  await p.evaluate(k => {
    const d = window.__rxDbg(); const q = BANK.find(x => x.k === k);
    d.S.set.topics = {}; BANK.forEach(x => { d.S.set.topics[x.c] = false; }); d.S.set.topics[q.c] = true; d.S.set.mode = 'new'; d.S.set.focus = true;
    BANK.forEach(x => { delete d.S.mastery[x.k]; if (x.c === q.c && x.k !== k) d.S.mastery[x.k] = { box: 3, seen: 3, ok: 3, n: 5, d: 30, ef: 2.5, due: Date.now() + 9e9, lt: Date.now() }; });
    d.nc();
  }, k);
  await p.evaluate(() => { document.body.classList.add('focus'); }); await p.waitForTimeout(100);
  await p.waitForTimeout(400);
  const info = await p.evaluate(() => { const q = document.getElementById('qpanel'), r = q.getBoundingClientRect(), cs = getComputedStyle(q); return { cls: document.body.className, panel: q.className, rect: [r.left, r.top, r.right, r.bottom].map(Math.round), vw: innerWidth, transform: cs.transform, pos: cs.position, slots: document.querySelectorAll('.pslot').length }; });
  console.log(JSON.stringify(info));
  await p.screenshot({ path: '/tmp/focus1.png' });
  const cb = await (await p.$('.pchip')).boundingBox(), sb = await (await p.$('.pslot')).boundingBox();
  console.log('chip', JSON.stringify(cb), 'slot', JSON.stringify(sb));
  await p.mouse.move(cb.x + cb.width / 2, cb.y + cb.height / 2); await p.mouse.down(); await p.mouse.move(cb.x + 30, cb.y - 30, { steps: 4 });
  const mid = await p.evaluate(() => ({ ghost: !!document.querySelector('.pghost'), panel: document.getElementById('qpanel') && document.getElementById('qpanel').className, cls: document.body.className }));
  await p.screenshot({ path: '/tmp/focus2.png' });
  await p.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(100);
  const dr = await p.evaluate(() => ({ full: document.querySelectorAll('.pslot.full').length, ghost: document.querySelectorAll('.pghost').length, cls: document.body.className }));
  if(!(info.rect[0]>=0&&info.rect[2]<=info.vw)||dr.full!==1){console.log('FAIL focus place card',JSON.stringify(info),JSON.stringify(dr));process.exitCode=1}else console.log('PASS');console.log('mid', JSON.stringify(mid), 'after', JSON.stringify(dr), 'errs', JSON.stringify(errs));
  await b.close();
})();
