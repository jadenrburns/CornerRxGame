// te89: Microbes and Medicines Exam 4 chips (MB25..MB38)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  const SEED = JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 30, correct: 25, tutDone: true, playSec: 999, boardAsked: true, set: { sem: 'S27', year: 'P1' } });
  const URL = 'file://' + process.cwd() + '/corner-rx.html?noconf=1';
  await p.goto(URL); await p.evaluate(s => localStorage.setItem('cornerRx.v1', s), SEED);
  await p.goto(URL); await p.waitForTimeout(800);
  await p.evaluate(() => { ['CATS','COURSES','CHIP','save'].forEach(k => { Object.defineProperty(window, k, { get: () => __rxDbg()[k], configurable: true }); }); Object.defineProperty(window, 'S', { get: () => __rxDbg().S, configurable: true }); Object.defineProperty(window, 'newCard', { get: () => __rxDbg().nc, configurable: true }); });
  const fail = [];
  const d = await p.evaluate(() => {
    const ids = ['MB25','MB26','MB27','MB28','MB29','MB30','MB31','MB32','MB33','MB34','MB35','MB36','MB37','MB38'];
    const per = ids.map(i => { const q = BANK.filter(x => x.c === i); const ss = q.filter(x => !x.ms);
      return { i, n: q.length, ms: q.filter(x => x.ms).length,
        bad: q.filter(x => !x.s || !x.e || !x.q || /—|–/.test(x.q + x.a + x.e + x.w.join('') + (x.as || []).join('')) || (x.ms ? (x.as.length + x.w.length > 6 || x.as.length < 1 || x.w.length < 1 || new Set([...x.as, ...x.w]).size !== x.as.length + x.w.length) : new Set([x.a, ...x.w]).size !== 4)).length,
        dupQ: q.length - new Set(q.map(x => x.q)).size,
        long: Math.round(100 * ss.filter(x => x.a.length > Math.max(...x.w.map(w => w.length))).length / Math.max(1, ss.length)) }; });
    const crs = COURSES.find(c => c.id === 'p1mm');
    return { per, cats: crs.cats.length, soon: !!crs.soon, chips: ids.every(i => CHIP[i] && CATS.some(c => c[0] === i)) };
  });
  console.log(JSON.stringify(d));
  d.per.forEach(x => { if (x.n < 12 || x.bad || x.dupQ || x.long > 45) fail.push('cat ' + JSON.stringify(x)); });
  if (d.cats !== 41 || d.soon || !d.chips) fail.push('course');
  if (d.per.reduce((a, x) => a + x.ms, 0) < 50) fail.push('few select-all');
  const r = await p.evaluate(async () => {
    const st = S.set; CATS.forEach(c => st.topics[c[0]] = /^MB(2[5-9]|3[0-8])$/.test(c[0])); save(); const seen = new Set(), bad = []; let ms = 0;
    for (let i = 0; i < 40; i++) { newCard(); await new Promise(r => setTimeout(r, 30)); const c = __rxDbg().cur; if (!c || !c.q) { bad.push('none'); continue; } seen.add(c.q.c); if (!/^MB(2[5-9]|3[0-8])$/.test(c.q.c)) bad.push(c.q.c); if (c.q.ms) { ms++; const okN = c.opts.filter(o => o.ok).length; if (okN !== c.q.as.length || c.opts.length !== c.q.as.length + c.q.w.length) bad.push('ms opts'); } }
    return { seen: [...seen].length, bad, ms };
  });
  if (r.bad.length || r.seen < 5) fail.push('draw ' + JSON.stringify(r));
  const ui = await p.evaluate(() => { document.querySelector('[data-act="opts"],#optsbtn'); return true; });
  if (errs.length) fail.push('errs ' + errs);
  console.log(fail.length ? 'FAIL ' + JSON.stringify(fail) : 'PASS', JSON.stringify(r), 'errs', JSON.stringify(errs));
  await b.close();
})();
