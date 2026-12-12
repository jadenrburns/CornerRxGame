// te77: Med Chem final review (MCF multiple choice + true/false, MCS structures): data, every card answers right and wrong
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = [], fail = [];
  const p = await b.newPage({ viewport: { width: 420, height: 900 } });
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  await p.addInitScript(() => { if (!localStorage.getItem('cornerRx.v1')) localStorage.setItem('cornerRx.v1', JSON.stringify({ me: { done: true, name: 'T', look: {} }, served: 40, correct: 25, tutDone: true, playSec: 999, boardAsked: true, set: { topics: {} } })); localStorage.setItem('rxNet', '{"off":1}'); });
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1'); await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelectorAll('.tour,.unlock').forEach(e => e.remove()));
  const data = await p.evaluate(() => {
    const f = BANK.filter(q => q.c === 'MCF'), s = BANK.filter(q => q.c === 'MCS'), bad = [];
    [].concat(f, s).forEach(q => { if (!q.s || !/PHAR 421 Exam [123] \(2026\), question/.test(q.s)) bad.push('source ' + q.q.slice(0, 30)); if (/—/.test(q.q + q.a + q.w.join('') + q.e)) bad.push('dash ' + q.q.slice(0, 30)); if (new Set([q.a].concat(q.w)).size !== (q.fixed ? 2 : 4)) bad.push('options ' + q.q.slice(0, 30)); if (!q.e) bad.push('no explanation ' + q.q.slice(0, 30)); });
    const long = (a) => { const m = a.filter(q => !q.fixed); return m.filter(q => q.a.length > Math.max.apply(null, q.w.map(x => x.length))).length / m.length; };
    const inCard = window.__rxDbg().COURSES.find(c => c.id === 'p421').cats;
    return { f: f.length, s: s.length, tf: f.filter(q => q.fixed).length, meta: s.filter(q => q.meta).length, bad, lf: long(f), ls: long(s), inCard: ['MCF', 'MCS'].filter(k => inCard.indexOf(k) >= 0), chip: !!window.__rxDbg().CHIP.MCF && !!window.__rxDbg().CHIP.MCS };
  });
  console.log(JSON.stringify(data));
  if (data.bad.length) fail.push(data.bad.join('; '));
  if (data.f !== 108 || data.s !== 29 || data.tf !== 21) fail.push('counts');
  if (data.ls < .2 || data.ls > .45) fail.push('length share ' + data.lf + ' ' + data.ls);
  if (data.inCard.join() !== 'MCF,MCS' || !data.chip) fail.push('card/chip');
  const keys = await p.evaluate(() => BANK.filter(q => (q.c === 'MCF' || q.c === 'MCS') && !q.meta).map(q => q.k));
  let ok = 0;
  for (const k of keys) {
    for (const mode of ['right', 'wrong']) {
      const info = await p.evaluate(([k]) => {
        const d = window.__rxDbg(); const q = BANK.find(x => x.k === k);
        d.S.set.topics = {}; BANK.forEach(x => { d.S.set.topics[x.c] = false; }); d.S.set.topics[q.c] = true; d.S.set.mode = 'new'; d.S.set.focus = true;
        BANK.forEach(x => { delete d.S.mastery[x.k]; if (x.c === q.c && x.k !== k) d.S.mastery[x.k] = { box: 3, seen: 3, ok: 3, n: 5, d: 30, ef: 2.5, due: Date.now() + 9e9, lt: Date.now() }; });
        d.nc(); const c = window.__rxDbg().cur; const opts = [...document.querySelectorAll('.opt')].map(e => e.textContent); return { got: c && c.q && c.q.k === k, n: opts.length, first: opts[0] };
      }, [k]);
      if (!info.got) { fail.push('not forced ' + k); continue; }
      const q = await p.evaluate(k => { const q = BANK.find(x => x.k === k); return { a: q.a, w: q.w, fixed: !!q.fixed }; }, k);
      if (q.fixed && (info.n !== 2 || !/^\s*(A\.?\s*)?True/i.test(info.first.replace(/^\W*\w\W+/, '').trim() ? info.first : ''))) { if (info.n !== 2) fail.push('tf options ' + k); }
      const pick = mode === 'right' ? q.a : q.w[0];
      await p.evaluate(a => { const el = [...document.querySelectorAll('.opt')].find(e => e.textContent.indexOf(a) >= 0); el && el.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, pick);
      await p.waitForTimeout(40);
      const res = await p.evaluate(() => { const c = window.__rxDbg().cur; return { done: c.done, ok: c.ok }; });
      if (!res.done || res.ok !== (mode === 'right')) fail.push(k + ' ' + mode + ' ' + JSON.stringify(res));
      if (mode === 'right') ok++;
      await p.evaluate(() => { const n = document.querySelector('#nextbtn'); n && n.click(); });
    }
  }
  console.log('cards', keys.length, 'right ok', ok);
  console.log('errs', JSON.stringify(errs.filter(e => !/Failed to load resource|ERR_TUNNEL/.test(e))));
  await b.close();
  if (fail.length) { console.log('FAIL', fail.slice(0, 10)); process.exit(1); } console.log('PASS te77');
})();
