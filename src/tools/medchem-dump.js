// Dumps every Medicinal Chemistry "tap the site" question (category MET3) to one printable HTML sheet.
// Run from src/ after a build:  node tools/medchem-dump.js [out.html]
// Each entry shows the drawn structure with the correct metabolism site marked, the question, the right change, the wrong ones, the explanation and the lecture slide.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const out = process.argv[2] || 'medchem-structure-questions.html';
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route('**/three.min.js', r => r.fulfill({ path: 'three-stub2.js', contentType: 'text/javascript' }));
  await p.goto('file://' + process.cwd() + '/corner-rx.html?noconf=1'); await p.waitForTimeout(900);
  const items = await p.evaluate(() => BANK.filter(q => q.c === 'MET3' && q.meta).map(q => {
    const sites = [].concat(q.meta.site), s0 = sites[0];
    return { t: q.t, d: q.d, q: q.q, a: q.a, w: q.w, e: q.e, s: q.s, mol: q.meta.mol, sites, svg: molSVG(q.meta.mol, { picked: s0, correct: s0, done: true }) };
  }));
  await b.close();
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const html = '<!doctype html><meta charset="utf-8"><title>Medicinal Chemistry structure questions</title><style>body{font:15px/1.45 system-ui,sans-serif;max-width:820px;margin:24px auto;padding:0 16px;color:#222}.q{border:1px solid #ccd;border-radius:10px;padding:14px;margin:0 0 18px;break-inside:avoid}.q svg{max-width:340px;height:auto;display:block;margin:6px 0}.tag{font-size:12px;color:#667}.ok{color:#117a4b;font-weight:600}li{margin:2px 0}.src{font-size:12px;color:#667;margin-top:6px}.molsvg{width:340px;max-width:100%;height:auto;background:#f6f8fa;border:1px solid #ccd;border-radius:12px}.molsvg .bonds line{stroke:#222;stroke-width:2;stroke-linecap:round}.molsvg .lbls text{font:700 14px system-ui,sans-serif;fill:#222;paint-order:stroke;stroke:#f6f8fa;stroke-width:4px}.molsvg .site circle{fill:transparent;stroke:#0a8f84;stroke-width:1.6;stroke-dasharray:3 3;opacity:.6}.molsvg .site.ok circle{fill:rgba(10,143,132,.25);stroke:#0a8f84;stroke-dasharray:none;stroke-width:3.5;opacity:1}</style><h1>Medicinal Chemistry: structure questions (' + items.length + ')</h1>' +
    items.map((x, i) => '<div class="q"><div class="tag">' + (i + 1) + '. ' + esc(x.t) + ' &middot; level ' + x.d + ' &middot; tap site: ' + esc(x.sites.join(', ')) + '</div><p><b>' + esc(x.q) + '</b></p>' + x.svg +
      '<ul><li class="ok">' + esc(x.a) + '</li>' + x.w.map(w => '<li>' + esc(w) + '</li>').join('') + '</ul><p>' + esc(x.e) + '</p><div class="src">' + esc(x.s || '') + '</div></div>').join('');
  fs.writeFileSync(out, html); console.log('wrote', out, items.length, 'questions');
})();
