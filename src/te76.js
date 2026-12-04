// te76: PHAR 432 Kinetics (KIN) card, no timer, exam math in the compounding lab, equation sheet panel
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  const SEED = JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 30, correct: 25, tutDone: true, playSec: 999, boardAsked: true, set: { timer: true } });
  const URL = 'file://' + process.cwd() + '/corner-rx.html?noconf=1';
  await p.goto(URL); await p.evaluate(s => localStorage.setItem('cornerRx.v1', s), SEED);
  const SHIM = () => { const D = () => __rxDbg(); ['CATS','LAB_GENS','labKinds','labKindOn','timerOn','answer','save'].forEach(k => { try { Object.defineProperty(window, k, { get: () => D()[k], configurable: true }); } catch (e) {} }); try { Object.defineProperty(window, 'S', { get: () => D().S, configurable: true }); Object.defineProperty(window, 'newCard', { get: () => D().nc, configurable: true }); } catch (e) {} };
  await p.goto(URL); await p.waitForTimeout(800); await p.evaluate(SHIM);
  const fail = [];
  const kin = await p.evaluate(() => {
    const k = BANK.filter(q => q.c === 'KIN');
    return { n: k.length, ms: k.filter(q => q.ms).length, tf: k.filter(q => q.fixed).length,
      uniq: new Set(k.map(q => q.k)).size === k.length,
      badMs: k.filter(q => q.ms && (q.as.length + q.w.length > 6 || !q.as.length || !q.w.length)).length,
      badTf: k.filter(q => q.fixed && !((q.a === 'True' && q.w[0] === 'False') || (q.a === 'False' && q.w[0] === 'True'))).length,
      noSrc: k.filter(q => !q.s || !q.e).length, dash: k.filter(q => /—|–/.test(q.q + q.a + q.e)).length,
      trueShare: Math.round(100 * k.filter(q => q.fixed && q.a === 'True').length / k.filter(q => q.fixed).length),
      cat: CATS.some(c => c[0] === 'KIN'), exam: typeof LAB_GENS.exam, nex: LAB_GENS.exam.length };
  });
  console.log(kin);
  if (kin.n < 40 || kin.ms < 10 || kin.tf < 25 || !kin.uniq || kin.badMs || kin.badTf || kin.noSrc || kin.dash || !kin.cat || kin.nex < 9) fail.push('bank ' + JSON.stringify(kin));
  // every exam math card: right answer present once, distinct options, source
  const ex = await p.evaluate(() => { const bad = []; LAB_GENS.exam.forEach((f, i) => { const q = f(); if (!q.xp || !q.xp.parts.length || !q.s || !q.e || !q.exam || q.lab !== 'exam' || !q.gen || !q.q || q.xp.parts.some(p => !p.ask || !p.e || !p.a.length || p.a.some(v => !isFinite(v)))) bad.push(i + ':' + q.exam); }); return bad; });
  if (ex.length) fail.push('exam cards ' + ex.join(' // '));
  // Topics card in the P2 year with the note about the lab
  await p.evaluate(() => document.querySelectorAll('.tour,.unlock').forEach(e => e.remove()));
  await p.evaluate(() => { const el = document.querySelector('[data-act="settings"]'); if (el) el.click(); }); await p.waitForTimeout(400);
  const card = await p.evaluate(() => { const c = document.querySelector('[data-crs="p432"]'); return c ? { txt: c.textContent, chip: !!c.querySelector('[data-v="KIN"]') } : null; });
  if (!card || !card.chip || !/compounding lab/.test(card.txt)) fail.push('card ' + JSON.stringify(card));
  // only KIN on: cards are select-all or true/false, no timer bar and the timer is off for them
  const t = await p.evaluate(async () => {
    const st = S.set; CATS.forEach(c => st.topics[c[0]] = c[0] === 'KIN'); st.timer = true; save();
    const out = [];
    for (let i = 0; i < 12; i++) {
      newCard(); await new Promise(r => setTimeout(r, 30));
      const c = __rxDbg().cur; if (!c || !c.q) { out.push('none'); continue; }
      out.push({ c: c.q.c, ms: !!c.q.ms, tf: !!c.q.fixed, timer: !!document.querySelector('.rx-head .timer') && !c.karen && !c.caller, on: timerOn(), opts: [...document.querySelectorAll('.opt')].map(o => o.textContent.replace(/^\S\s*/, '').slice(0, 12)).length });
    }
    return out;
  });
  console.log(t.slice(0, 4));
  if (t.some(x => x === 'none' || x.c !== 'KIN' || x.on || (x.timer && !x.karen))) fail.push('kin cards ' + JSON.stringify(t));
  // True/False order is fixed: True first
  const tfOrder = await p.evaluate(async () => {
    const bad = []; for (let i = 0; i < 25; i++) { newCard(); await new Promise(r => setTimeout(r, 10)); const c = __rxDbg().cur; if (c && c.q && c.q.fixed && (c.opts[0].t !== 'True' || c.opts[1].t !== 'False')) bad.push(c.q.q.slice(0, 40)); } return bad;
  });
  if (tfOrder.length) fail.push('tf order ' + tfOrder);
  // lab: exam kind is opt-in
  const lab0 = await p.evaluate(() => ({ kinds: labKinds(), on: labKindOn('exam') }));
  if (lab0.on || lab0.kinds.indexOf('exam') >= 0) fail.push('exam on by default ' + JSON.stringify(lab0));
  await p.evaluate(() => { const el = document.querySelector('[data-act="opts"],[data-act="settings"]'); });
  await p.evaluate(() => { S.labK = { comp: false, pk: false, exam: true }; save(); });
  await p.evaluate(() => { const el = document.querySelector('#labbtn'); if (el) el.click(); }); await p.waitForTimeout(500);
  const l1 = await p.evaluate(() => { const c = __rxDbg().cur; return { lab: !!S.lab, kind: c && c.lab, label: (document.querySelector('.rx-meta b') || {}).textContent, src: c && c.q && c.q.s, eqbtn: !!document.querySelector('.eqbtn') }; });
  console.log(l1);
  if (!l1.lab || l1.kind !== 'exam' || !/PK EXAM PROBLEM/.test(l1.label) || !/PHAR 432 Exam/.test(l1.src) || !l1.eqbtn) fail.push('lab card ' + JSON.stringify(l1));
  // equation sheet panel
  await p.click('.eqbtn'); await p.waitForTimeout(300);
  const e1 = await p.evaluate(() => { const el = document.querySelector('#eqpane'); const r = el && el.getBoundingClientRect(); const q = document.querySelector('.qpanel').getBoundingClientRect(); const im = el && el.querySelector('img'); const m = /Exam (\d)/.exec(__rxDbg().cur.q.exam); return { vis: !!el && !el.hidden, right: r && Math.round(window.innerWidth - r.right), w: r && Math.round(r.width), imgOk: !!im && im.src.startsWith('data:image/jpeg') && im.naturalWidth > 300, tab: el && el.querySelector('.eqtab[aria-selected="true"]').textContent, exam: m && m[1], body: document.body.classList.contains('eqopen'), noOverlap: r.right <= q.left + 2, left: Math.round(r.left), pr: Math.round(r.right), ql: Math.round(q.left), qw: Math.round(q.width) }; });
  console.log(e1);
  if (!e1.vis || !e1.imgOk || !e1.body || !e1.noOverlap || e1.tab !== 'Exam ' + e1.exam || e1.w < 400 || e1.left > 20) fail.push('eq open ' + JSON.stringify(e1));
  await p.click('.eqtab[data-v="3"]'); await p.waitForTimeout(150);
  const e2 = await p.evaluate(() => document.querySelector('.eqtab[aria-selected="true"]').textContent + '|' + document.querySelector('.eqimg').alt);
  if (!/Exam 3\|.*Exam 3/.test(e2)) fail.push('eq tab ' + e2);
  await p.click('.eqz'); await p.waitForTimeout(100);
  if (!(await p.evaluate(() => document.querySelector('.eqimg').classList.contains('big')))) fail.push('zoom');
  // the sheet follows the exam of the next card, and keeps open
  await p.evaluate(() => document.querySelector('#nextbtn') && document.querySelector('#nextbtn').click());
  await p.evaluate(() => { const c = __rxDbg().cur; if (c.q.xp) c.xs.i = c.q.xp.parts.length, c.xs.hist = c.q.xp.parts.map(() => ({})), answer(0); else answer(c.opts.findIndex(o => o.ok)); }); await p.waitForTimeout(150);
  await p.evaluate(() => document.querySelector('#nextbtn').click()); await p.waitForTimeout(200);
  const e3 = await p.evaluate(() => { const m = /Exam (\d)/.exec(__rxDbg().cur.q.exam); return { open: !!document.querySelector('#eqpane') && !document.querySelector('#eqpane').hidden, tab: document.querySelector('.eqtab[aria-selected="true"]').textContent, exam: m && m[1] }; });
  if (!e3.open || e3.tab !== 'Exam ' + e3.exam) fail.push('eq follow ' + JSON.stringify(e3));
  // typed, multi-part flow on one card; scratchpad survives the parts
  await p.evaluate(() => document.querySelector('#nextbtn') && document.querySelector('#nextbtn').click()); await p.waitForTimeout(150);
  const x0 = await p.evaluate(() => { const c = __rxDbg().cur; return { xp: !!c.q.xp, n: c.q.xp && c.q.xp.parts.length, opts: document.querySelectorAll('.opt').length, inp: document.querySelectorAll('.xpnum').length, hint: document.querySelector('#hintbtn') && document.querySelector('#hintbtn').disabled }; });
  console.log(x0);
  if (!x0.xp || x0.n < 3 || x0.opts !== 0 || x0.inp < 1) fail.push('xp card ' + JSON.stringify(x0));
  await p.evaluate(() => { const d = document.querySelector('.labtools'); if (d) d.open = true; }); await p.fill('#labnotes', 'my set-up: D/AUC'); 
  await p.fill('#xpin0', '123456'); await p.click('[data-act="xp-go"]'); await p.waitForTimeout(100);
  const x1 = await p.evaluate(() => ({ i: __rxDbg().cur.xs.i, fb: (document.querySelector('.xpfb') || {}).textContent, done: document.querySelectorAll('.xpdone').length }));
  if (x1.i !== 0 || !x1.fb || x1.done !== 0) fail.push('xp wrong ' + JSON.stringify(x1));
  await p.fill('#xpin0', '123456'); await p.click('[data-act="xp-go"]'); await p.waitForTimeout(100);
  if (!(await p.$('[data-act="xp-show"]'))) fail.push('xp show button after two misses');
  let guard = 0, shots = 0;
  while (guard++ < 12 && await p.evaluate(() => { const c = __rxDbg().cur; return !c.done; })) {
    const vals = await p.evaluate(() => { const c = __rxDbg().cur; return c.q.xp.parts[c.xs.i].a; });
    for (let k = 0; k < vals.length; k++) await p.fill('#xpin' + k, String(vals[k]));
    await p.click('[data-act="xp-go"]'); await p.waitForTimeout(80);
    const s = await p.evaluate(() => { const c = __rxDbg().cur; return { i: c.xs.i, done: document.querySelectorAll('.xpdone').length, notes: (document.querySelector('#labnotes') || {}).value, cur: document.querySelectorAll('.xpcur').length }; });
    if (!s.notes || s.notes !== 'my set-up: D/AUC') fail.push('scratchpad lost at part ' + s.i + ' ' + JSON.stringify(s.notes));
    if (s.done !== s.i) fail.push('collapsed rows ' + JSON.stringify(s)); shots++;
  }
  const x2 = await p.evaluate(() => { const c = __rxDbg().cur; return { done: c.done, ok: c.ok, res: !!document.querySelector('#result'), rows: document.querySelectorAll('.xpdone').length, n: c.q.xp.parts.length }; });
  console.log(x2);
  if (!x2.done || !x2.ok || !x2.res || x2.rows !== x2.n) fail.push('xp finish ' + JSON.stringify(x2));
  // a card where an answer was revealed is not counted as right
  await p.evaluate(() => document.querySelector('#nextbtn').click()); await p.waitForTimeout(120);
  for (let k = 0; k < 2; k++) { await p.fill('#xpin0', '987654'); await p.click('[data-act="xp-go"]'); await p.waitForTimeout(60); }
  await p.click('[data-act="xp-show"]'); await p.waitForTimeout(80);
  const x3 = await p.evaluate(() => { const c = __rxDbg().cur; return { rev: c.xs.rev, i: c.xs.i, row: !!document.querySelector('.xpdone.rev') }; });
  if (x3.rev !== 1 || x3.i !== 1 || !x3.row) fail.push('xp reveal ' + JSON.stringify(x3));
  // Escape closes, then the pane is hidden and the card is back to full width
  await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  const e4 = await p.evaluate(() => ({ hidden: document.querySelector('#eqpane').hidden, body: document.body.classList.contains('eqopen') }));
  if (!e4.hidden || e4.body) fail.push('eq close ' + JSON.stringify(e4));
  // leaving the lab closes it too
  await p.click('.eqbtn'); await p.waitForTimeout(150);
  await p.evaluate(() => document.querySelector('#labbtn').click()); await p.waitForTimeout(400);
  const e5 = await p.evaluate(() => ({ lab: !!S.lab, hidden: document.querySelector('#eqpane').hidden }));
  if (e5.lab || !e5.hidden) fail.push('leave lab ' + JSON.stringify(e5));
  // phone width: the sheet covers the screen and the card hides
  await p.setViewportSize({ width: 390, height: 800 });
  await p.evaluate(() => document.querySelector('#labbtn').click()); await p.waitForTimeout(400);
  await p.click('.eqbtn'); await p.waitForTimeout(200);
  const ph = await p.evaluate(() => { const r = document.querySelector('#eqpane').getBoundingClientRect(); return { w: Math.round(r.width), q: getComputedStyle(document.querySelector('.qpanel')).display, sx: document.documentElement.scrollWidth <= window.innerWidth + 1 }; });
  console.log(ph);
  if (ph.w < 360 || ph.q !== 'none' || !ph.sx) fail.push('phone ' + JSON.stringify(ph));
  console.log('errs', errs); console.log(fail.length || errs.length ? 'FAIL ' + fail.join('\n') : 'PASS'); await b.close();
})();
