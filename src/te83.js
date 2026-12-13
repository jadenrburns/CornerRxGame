// te83: PHAR 331 Pharmaceutics chips (PHA1..PHA7) and the ph331 lab kind
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  const SEED = JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 30, correct: 25, tutDone: true, playSec: 999, boardAsked: true, set: { sem: 'S27', year: 'P1' } });
  const URL = 'file://' + process.cwd() + '/corner-rx.html?noconf=1';
  await p.goto(URL); await p.evaluate(s => localStorage.setItem('cornerRx.v1', s), SEED);
  await p.goto(URL); await p.waitForTimeout(800);
  await p.evaluate(() => { const D = __rxDbg(); ['CATS','LAB_GENS','labKinds','labKindOn','COURSES','CHIP','save'].forEach(k => { Object.defineProperty(window, k, { get: () => __rxDbg()[k], configurable: true }); }); Object.defineProperty(window, 'S', { get: () => __rxDbg().S, configurable: true }); Object.defineProperty(window, 'newCard', { get: () => __rxDbg().nc, configurable: true }); });
  const fail = [];
  const d = await p.evaluate(() => {
    const ids = ['PHA1','PHA2','PHA3','PHA4','PHA5','PHA6','PHA7'];
    const per = ids.map(i => { const q = BANK.filter(x => x.c === i); return { i, n: q.length, bad: q.filter(x => !x.s || !x.e || new Set([x.a, ...x.w]).size !== 4 || /—|–/.test(x.q + x.a + x.e + x.w.join(''))).length,
      long: Math.round(100 * q.filter(x => x.a.length > Math.max(...x.w.map(w => w.length))).length / q.length) }; });
    const crs = COURSES.find(c => c.id === 'p1pcs');
    const gens = LAB_GENS.ph331 || [];
    const badGen = []; gens.forEach((f, i) => { for (let k = 0; k < 60; k++) { const q = f(); const o = [q.a, ...q.w]; if (q.lab !== 'ph331' || !q.gen || !q.s || !q.e || new Set(o).size !== 4 || o.some(x => /NaN|undefined/.test(x))) { badGen.push(i); break; } } });
    return { per, crs: crs && { cats: crs.cats.length, soon: !!crs.soon, code: crs.code }, chips: ids.every(i => CHIP[i] && CATS.some(c => c[0] === i)), ng: gens.length, badGen, offByDefault: !labKindOn('ph331'), kindsDefault: labKinds().indexOf('ph331') < 0 };
  });
  console.log(JSON.stringify(d));
  d.per.forEach(x => { if (x.n < 12 || x.bad || x.long < 20 || x.long > 45) fail.push('cat ' + JSON.stringify(x)); });
  if (!d.crs || d.crs.cats !== 22 || d.crs.soon || !d.chips) fail.push('course');
  if (d.ng < 20 || d.badGen.length || !d.offByDefault || !d.kindsDefault) fail.push('lab ' + JSON.stringify(d));
  // card in Topics, Spring, P1
  await p.evaluate(() => { const el = document.querySelector('[data-act="settings"]'); if (el) el.click(); }); await p.waitForTimeout(500);
  const card = await p.evaluate(() => { const c = document.querySelector('[data-crs="p1pcs"]'); return c ? { chips: c.querySelectorAll('[data-v^="PHA"]').length, soon: /not added yet/.test(c.textContent) } : null; });
  console.log(JSON.stringify(card));
  if (!card || card.chips !== 7 || card.soon) fail.push('topics card ' + JSON.stringify(card));
  // only PHA cats on: every card answerable
  const r = await p.evaluate(async () => {
    const st = S.set; CATS.forEach(c => st.topics[c[0]] = /^PHA/.test(c[0])); save(); const seen = new Set(), bad = [];
    for (let i = 0; i < 25; i++) { newCard(); await new Promise(r => setTimeout(r, 30)); const c = __rxDbg().cur; if (!c || !c.q) { bad.push('none'); continue; } seen.add(c.q.c); if (!/^PHA/.test(c.q.c)) bad.push(c.q.c); }
    return { seen: [...seen].length, bad };
  });
  if (r.bad.length) fail.push('draw ' + JSON.stringify(r));
  // lab: turn the kind on, cards come out as ph331 with the formula sheet and no PK equation button
  const lab = await p.evaluate(async () => {
    S.labK = { comp: false, pk: false, exam: false, ph331: true }; S.lab = true; save();
    const out = []; for (let i = 0; i < 6; i++) { newCard(); await new Promise(r => setTimeout(r, 40)); const c = __rxDbg().cur; out.push(c && c.lab); }
    return { out, sheet: !!document.querySelector('.phsheet'), eq: !!document.querySelector('.eqbtn') };
  });
  console.log(JSON.stringify(lab));
  if (lab.out.some(x => x !== 'ph331') || !lab.sheet || lab.eq) fail.push('lab ui ' + JSON.stringify(lab));
  console.log('errs', JSON.stringify(errs)); console.log(fail.length ? 'FAIL ' + fail.join(' | ') : 'PASS');
  await b.close();
})();
