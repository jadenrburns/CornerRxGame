// te82: semesters (v192): Fall / Spring toggle, schedules split by date, chips grouped by subject
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  const SEED = JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 30, correct: 25, tutDone: true, playSec: 999, set: { sem: 'F26' } });
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1'); await p.evaluate(s => localStorage.setItem('cornerRx.v1', s), SEED);
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1'); await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll('.tour,.unlock').forEach(e => e.remove()));
  const act = async (a, v) => { await p.evaluate(([a, v]) => { const el = [...document.querySelectorAll('[data-act="' + a + '"]')].find(e => v === undefined || e.dataset.v === v); if (!el) throw new Error('no ' + a + ' ' + v); el.click(); }, [a, v]); await p.waitForTimeout(350); };
  const cards = () => p.evaluate(() => [...document.querySelectorAll('.crs')].map(e => e.dataset.crs).filter(Boolean).join());
  const fail = [];
  // date logic
  const d = await p.evaluate(() => { const x = __rxDbg(); return [x.semOfDate('2026-09-01'), x.semOfDate('2026-12-19'), x.semOfDate('2026-12-20'), x.semOfDate('2027-02-01'), x.semOfDate('2026-01-01'), x.semOfDate('2028-01-01')].join(); });
  if (d !== 'F26,F26,S27,S27,F26,S27') fail.push('semOfDate ' + d);
  await act('settings');
  const tog = await p.evaluate(() => [...document.querySelectorAll('.semb')].map(e => e.textContent + ':' + e.getAttribute('aria-pressed')).join());
  if (tog !== 'Fall 2026:true,Spring 2027:false') fail.push('toggle ' + tog);
  // fall P2
  let c = await cards(); if (c !== 'p443,p451,p421,p432,p2top,core') fail.push('fall P2 ' + c);
  const heads = await p.evaluate(() => [...document.querySelectorAll('[data-crs=p443] .chgh')].map(e => e.textContent).join('|'));
  if (heads !== 'Adrenergic and CNS drugs|Psychiatry, pain and stimulants|Endocrine drugs') fail.push('p443 groups ' + heads);
  const chipTxt = await p.evaluate(() => [...document.querySelectorAll('.chip.tp .cn')].map(e => e.textContent).join(' || '));
  if (/Exam \d|Study guide \d|Final review|Final exam/i.test(chipTxt)) fail.push('exam wording left in chips: ' + (chipTxt.match(/.{0,30}(Exam \d|Study guide \d|Final review|Final exam).{0,30}/i) || [])[0]);
  // every chip is in a group or the course has none
  const loose = await p.evaluate(() => [...document.querySelectorAll('.crs')].filter(d => d.querySelector('.chgrp') && [...d.querySelectorAll('.chips')].some(c => !c.parentElement.classList.contains('chgrp') && c.querySelector('.chip.tp'))).map(d => d.dataset.crs).join());
  if (loose) fail.push('loose chips in ' + loose);
  const fallBtns = await p.evaluate(() => !!document.querySelector('[data-v="p2:first15"]') && !!document.querySelector('[data-v="p2:final"]') && !!document.querySelector('[data-v="p2:1"]') && !document.querySelector('[data-v="p2:16"]'));
  if (!fallBtns) fail.push('fall schedule buttons or weeks');
  const code = await p.evaluate(() => document.querySelector('[data-crs=p2top] small').textContent);
  if (!/PHAR 443/.test(code) || /444/.test(code)) fail.push('fall code ' + code);
  // spring
  await act('sem', 'S27');
  c = await cards(); if (c !== 'p2top,core') fail.push('spring P2 ' + c);
  const sp = await p.evaluate(() => ({ b: !!document.querySelector('[data-v="p2:first15"]') || !!document.querySelector('[data-v="p2:final"]'), w16: !!document.querySelector('[data-v="p2:16"]'), w1: !!document.querySelector('[data-v="p2:1"]'), code: document.querySelector('[data-crs=p2top] small').textContent, pressed: [...document.querySelectorAll('.semb')].map(e => e.getAttribute('aria-pressed')).join() }));
  if (sp.b || !sp.w16 || sp.w1 || !/PHAR 444/.test(sp.code) || sp.pressed !== 'false,true') fail.push('spring schedule ' + JSON.stringify(sp));
  await act('year', 'P1'); c = await cards(); if (c !== 'p1mm,p1path,p1pcs,p1prac,p1top,core') fail.push('spring P1 ' + c);
  await act('year', 'P3'); c = await cards(); if (c !== 'core') fail.push('spring P3 ' + c);
  const emp = await p.evaluate(() => /Spring 2027/.test(document.querySelector('.crsl').textContent));
  if (!emp) fail.push('spring P3 empty note');
  // spring only-year pick keeps core and the spring weekly drugs
  await act('year', 'P2');
  const before = await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('cornerRx.v1')).set.p2sel || null));
  await act('wkpick', 'p2:none');
  const none = await p.evaluate(() => { const st = JSON.parse(localStorage.getItem('cornerRx.v1')).set; const o = st.p2sel || {}; return [Object.keys(o).filter(k => +k >= 16).length, Object.keys(o).filter(k => +k < 16).length].join(); });
  if (!/^0,/.test(none)) fail.push('spring none left spring weeks on ' + none);
  const fallBefore = none.split(',')[1];
  await act('wkpick', 'p2:all');
  const all = await p.evaluate(() => { const st = JSON.parse(localStorage.getItem('cornerRx.v1')).set; const o = st.p2sel || {}; return [Object.keys(o).filter(k => +k >= 16).length, Object.keys(o).filter(k => +k < 16).length].join(); });
  if (all !== '15,' + fallBefore) fail.push('spring all ' + all + ' vs fall ' + fallBefore);
  await act('year-only', 'P2');
  const on = await p.evaluate(() => JSON.parse(localStorage.getItem('cornerRx.v1')).set.topics);
  if (!(on.TOP && on.BG && !on.PT3 && !on.TH3 && !on.TP1 && !on.B4D)) fail.push('year-only spring ' + JSON.stringify(on));
  await act('year-only', 'P2');
  // fall again, find box hides empty group headings
  await act('sem', 'F26');
  const fnd = await p.evaluate(() => { const i = document.querySelector('#tfind'); i.value = 'opioid'; i.dispatchEvent(new Event('input', { bubbles: true })); const g = [...document.querySelectorAll('[data-crs=p443] .chgrp')].map(e => e.querySelector('.chgh').textContent + ':' + e.hidden); return g.join('|'); });
  if (fnd !== 'Adrenergic and CNS drugs:true|Psychiatry, pain and stimulants:false|Endocrine drugs:true') fail.push('find groups ' + fnd);
  // saved choice survives a reload
  await act('sem', 'S27'); await p.reload(); await p.waitForTimeout(800);
  const saved = await p.evaluate(() => __rxDbg().curSem()); if (saved !== 'S27') fail.push('saved sem ' + saved);
  // no saved choice: follows the date
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('cornerRx.v1')); delete s.set.sem; localStorage.setItem('cornerRx.v1', JSON.stringify(s)); }); await p.reload(); await p.waitForTimeout(800);
  const dflt = await p.evaluate(() => [__rxDbg().curSem(), new Date().toISOString().slice(0, 10)].join()); console.log('default sem', dflt);
  console.log(fail.length ? 'FAIL ' + JSON.stringify(fail) : 'PASS', 'errs', errs);
  await b.close();
})();
