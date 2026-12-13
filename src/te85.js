// te85: PHAR 331 Exam 2 and 3 chips (PHB1..PHB5, PHC1..PHC7) and the added exam 2 math
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  const SEED = JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 30, correct: 25, tutDone: true, playSec: 999, boardAsked: true, set: { sem: 'S27', year: 'P1' } });
  const URL = 'file://' + process.cwd() + '/corner-rx.html?noconf=1';
  await p.goto(URL); await p.evaluate(s => localStorage.setItem('cornerRx.v1', s), SEED);
  await p.goto(URL); await p.waitForTimeout(800);
  await p.evaluate(() => { ['CATS','LAB_GENS','COURSES','CHIP','save'].forEach(k => { Object.defineProperty(window, k, { get: () => __rxDbg()[k], configurable: true }); }); Object.defineProperty(window, 'S', { get: () => __rxDbg().S, configurable: true }); Object.defineProperty(window, 'newCard', { get: () => __rxDbg().nc, configurable: true }); });
  const fail = [];
  const d = await p.evaluate(() => {
    const ids = ['PHB1','PHB2','PHB3','PHB4','PHB5','PHC1','PHC2','PHC3','PHC4','PHC5','PHC6','PHC7','PHD1','PHD2','PHD3','PHD4','PHD5','PHD6','PHB6'];
    const per = ids.map(i => { const q = BANK.filter(x => x.c === i); return { i, n: q.length, bad: q.filter(x => !x.s || !x.e || new Set([x.a, ...x.w]).size !== 4 || /—|–/.test(x.q + x.a + x.e + x.w.join(''))).length,
      long: Math.round(100 * q.filter(x => x.a.length > Math.max(...x.w.map(w => w.length))).length / q.length) }; });
    const crs = COURSES.find(c => c.id === 'p1pcs');
    const gens = LAB_GENS.ph331, badGen = [];
    gens.forEach((f, i) => { for (let k = 0; k < 80; k++) { const q = f(); const o = [q.a, ...q.w]; if (q.lab !== 'ph331' || !q.s || !q.e || new Set(o).size !== 4 || o.some(x => /NaN|undefined|Infinity/.test(x))) { badGen.push(i); break; } } });
    return { per, cats: crs.cats.length, groups: crs.groups.map(g => g[0] + ':' + g[1].length), chips: ids.every(i => CHIP[i] && CATS.some(c => c[0] === i)), ng: gens.length, badGen };
  });
  console.log(JSON.stringify(d));
  d.per.forEach(x => { if (x.n < 18 || x.bad || x.long < 18 || x.long > 42) fail.push('cat ' + JSON.stringify(x)); });
  if (d.cats !== 26 || d.groups.length !== 4 || !d.chips) fail.push('course');
  if (d.ng < 40 || d.badGen.length) fail.push('gens ' + JSON.stringify(d.badGen));
  const r = await p.evaluate(async () => {
    const st = S.set; CATS.forEach(c => st.topics[c[0]] = /^PH[BC]/.test(c[0])); save(); const seen = new Set(), bad = [];
    for (let i = 0; i < 25; i++) { newCard(); await new Promise(r => setTimeout(r, 30)); const c = __rxDbg().cur; if (!c || !c.q) { bad.push('none'); continue; } seen.add(c.q.c); if (!/^PH[BC]/.test(c.q.c)) bad.push(c.q.c); }
    return { seen: [...seen].length, bad };
  });
  if (r.bad.length) fail.push('draw ' + JSON.stringify(r));
  if (errs.length) fail.push('errs ' + errs);
  console.log(fail.length ? 'FAIL ' + JSON.stringify(fail) : 'PASS', 'errs', JSON.stringify(errs));
  await b.close();
})();
