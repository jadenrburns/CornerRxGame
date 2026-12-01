// te73: "First 15" button on the weekly drug schedules selects weeks 1 to 15
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  const SEED = JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 30, correct: 25, tutDone: true, playSec: 999, set: { topics: {} } });
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1'); await p.evaluate(s => localStorage.setItem('cornerRx.v1', s), SEED);
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1'); await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll('.tour,.unlock').forEach(e => e.remove()));
  const fail = [];
  const act = async (a, v) => { await p.evaluate(([a, v]) => { const el = [...document.querySelectorAll('[data-act="' + a + '"]')].find(e => v === undefined || e.dataset.v === v); if (!el) throw new Error('no ' + a + v); el.click(); }, [a, v]); await p.waitForTimeout(400); };
  await act('settings');
  for (const [yr, k] of [['P2', 'p2']]) {
    await act('year', yr);
    await act('wkpick', k + ':first15');
    const r = await p.evaluate(k => { const s = JSON.parse(localStorage.getItem('cornerRx.v1')).set; return [Object.keys(s[k + 'sel'] || {}).length, [...document.querySelectorAll('.p3sched li:not(.off)')].length]; }, k);
    console.log(k, r);
    if (r[0] !== 15) fail.push(k + ' ' + r);
  }
  console.log('fail', fail, 'errs', errs); await b.close();
})();
