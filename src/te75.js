// te75: counter events option (always ready), weekly bottle check, event pay scaling
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  const SEED = JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 30, correct: 25, tutDone: true, playSec: 999, set: { topics: { TOP: true } } });
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1&dev=1'); await p.evaluate(s => localStorage.setItem('cornerRx.v1', s), SEED);
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1&dev=1'); await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelectorAll('.tour,.unlock').forEach(e => e.remove()));
  const fail = [];
  const click = (a) => p.evaluate(a => { const el = document.querySelector('[data-act="' + a + '"]'); if (!el) throw new Error('no ' + a); el.click(); }, 'x').catch(() => 0);
  await p.evaluate(() => { document.querySelector('[data-act="settings"]').click(); }); await p.waitForTimeout(200); await p.evaluate(() => { const t = [...document.querySelectorAll('.hubtabs [data-v],.hubtabs button')].find(e => /Settings/.test(e.textContent)); if (t) t.click(); });
  await p.waitForTimeout(200);
  const has = await p.evaluate(() => !!document.querySelector('[data-act="evtalways"]'));
  if (!has) fail.push('no setting');
  await p.evaluate(() => document.querySelector('[data-act="evtalways"]').click()); await p.waitForTimeout(300);
  const on = await p.evaluate(() => JSON.parse(localStorage.getItem('cornerRx.v1')).set.evtAlways);
  if (!on) fail.push('flag not saved');
  console.log('evtAlways', on);
  await p.waitForTimeout(1500);
  const ev = await p.evaluate(() => typeof World !== 'undefined' && World.evtOn ? [World.evtOn('shelve'), World.evtOn('bottle')] : null);
  console.log('ready', ev);
  console.log('fail', fail, 'errs', errs); await b.close();
})();
