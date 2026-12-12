// te84: study quests (v196)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  const SEED = JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 30, correct: 500, tutDone: true, playSec: 999, boardAsked: true, store: { own: [], deco: ['radio'] } });
  const URL = 'file://' + process.cwd() + '/corner-rx.html?noconf=1';
  await p.goto(URL); await p.evaluate(s => localStorage.setItem('cornerRx.v1', s), SEED);
  await p.goto(URL); await p.waitForTimeout(800);
  const fail = [];
  const d = await p.evaluate(() => {
    const D = __rxDbg(), Q = D.QUESTS, out = { n: Q.length, bad: [], done: [] };
    Q.forEach(q => { if (!q.steps.length || !q.rw.length || !q.rwText || /—|–/.test(JSON.stringify(q))) out.bad.push(q.id); });
    D.S.streak = 0;
    Q.forEach(q => {
      const rn = Date.now; for (let w = 0; w < 8 && D.questOffer() !== q.id; w++) { const base = rn.call(Date); Date.now = () => base + w * 14 * 864e5; } if (D.questOffer() !== q.id) out.bad.push('offer ' + q.id);
      D.questAccept(q.id); Date.now = rn;
      for (let g = 0; g < 400 && D.S.quest.on[q.id]; g++) {
        const sp = q.steps[D.S.quest.on[q.id].i];
        if (sp.k === 'days') { const s = D.S.quest.on[q.id]; s.dd['2026-01-0' + (Object.keys(s.dd).length + 1)] = 5; }
        if (sp.k === 'mic') D.S.micOK = (D.S.micOK || 0) + sp.n;
        D.S.streak = sp.k === 'streak' ? Math.max(0, sp.n - 1) : 0;
        D.S.streak++; D.questTick({ ok: true, q: { d: 3 }, unseen: true, lab: true });
      }
      if (D.S.quest.done[q.id]) out.done.push(q.id);
    });
    out.html = D.questHTML().length; out.tape = D.S.store.own.filter(x => /^t[67]$/.test(x)); out.buff = D.S.qbuff; out.pets = D.S.awards.pets;
    return out;
  });
  console.log(JSON.stringify(d));
  if (d.n < 8 || d.bad.length) fail.push('data ' + JSON.stringify(d.bad));
  if (d.done.length !== d.n) fail.push('not all finished ' + d.done);
  if (d.tape.length !== 2 || !d.buff || d.buff.pay !== 0.05 || !d.pets.includes('bunnyx')) fail.push('rewards');
  await p.evaluate(() => { document.querySelector('[data-act="quests"]').click(); }); await p.waitForTimeout(400);
  const ui = await p.evaluate(() => ({ cards: document.querySelectorAll('.qcard').length, done: document.querySelectorAll('.qcard.done').length }));
  if (ui.cards !== 8 || ui.done !== 8) fail.push('ui ' + JSON.stringify(ui));
  if (errs.length) fail.push('errs ' + errs);
  console.log(fail.length ? 'FAIL ' + JSON.stringify(fail) : 'PASS', 'errs', JSON.stringify(errs));
  await b.close();
})();
