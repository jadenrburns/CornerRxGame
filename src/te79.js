const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
  await p.route('**/three.min.js', r => r.fulfill({ path: process.env.THREE_JS || 'three-stub2.js', contentType: 'application/javascript' }));
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1'); await p.waitForTimeout(1500);
  const r = await p.evaluate(async () => {
    const d = __rxDbg(), S = d.S, o = {};
    S.tutDone = true; S.set.timer = false;
    // chip badges: first call seeds, a later mastered chip pops up
    d.chipCheck(true); o.seeded = Array.isArray(S.awards.chipB);
    const cat = 'KIN'; BANK.forEach(q => { if (q.c === cat) S.mastery[q.k] = { box: 3, seen: 2, ok: 2 }; });
    d.chipCheck(false); o.chip = S.awards.chipB.indexOf(cat) >= 0;
    await new Promise(r => setTimeout(r, 400)); o.popup = (document.querySelector('.unlock b') || {}).textContent;
    // hidden achievements
    d.achGrant('throw'); d.achGrant('throw'); o.ach = Object.keys(S.ach);
    // old save: stats already high, no baseline yet -> nothing is paid for history
    S.kills = 5; S.binClicks = 15; S.best = 30; S.missBest = 10; S.karenWin = 5; S.playSec = 9000; S.micOK = 200; delete S.achBase; d.achReset(); d.achTick(); o.hist = Object.keys(S.ach).join(','); o.base = !!S.achBase;
    // from now on: more play counts
    S.kills = 5 + 5; S.binClicks = 15 + 15; S.best = 31; S.missBest = 11; S.karenWin = 10; d.achReset(); d.achTick(); o.more = Object.keys(S.ach).sort().join(',');
    const h = d.achHTML(); o.html = h.indexOf('Chip badges') >= 0 && h.indexOf('Pets Are Not Projectiles') >= 0 && h.indexOf('Repeat Offender') >= 0;
    o.hiddenLocked = h.indexOf('Fire Marshal') < 0;
    o.door = World.doorBlocked ? World.doorBlocked() : 'none';
    // new in v187
    S.tabLog = []; d.tabletTake(); d.tabletTake(); d.tabletTake(); o.tab = !!S.ach.tablets;
    ['car', 'ped', 'cloud'].forEach(k => d.bgFound(k, 100, 100)); o.bg3 = !S.ach.bgall; d.bgFound('hyd', 100, 100); o.bgall = !!S.ach.bgall && !!S.ach.bgcar && !!S.ach.bghyd;
    o.pop = document.querySelectorAll('.bgpop').length;
    S.micOK = S.achBase.mic + 100; d.achReset(); d.achTick(); o.micOK = !!S.ach.microbes;
    window.dispatchEvent(new Event('pointerdown')); // not afk yet
    o.noDay = !S.ach.daydream;
    o.bgw = World.ok && World._bgCount ? JSON.stringify(World._bgCount()) : 'nowo';
    return o;
  });
  console.log(JSON.stringify(r)); console.log('errs', errs);
  const ok = r.seeded && r.chip && /Chip mastered/.test(r.popup || '') && r.ach.length === 1 && /kill5/.test(r.more) && r.html && r.hiddenLocked && r.door === false && r.tab && r.bg3 && r.bgall && r.pop >= 4 && r.micOK && r.noDay;
  console.log(ok ? 'PASS' : 'FAIL'); await b.close();
})();
