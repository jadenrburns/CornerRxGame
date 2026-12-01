// Repeatable renders of the Polygon-style pharmacist (4 poses: idle, walk, arms up, jump; males and females alternate).
// Usage (from src/): THREE_JS=/path/three.min.js node tools/synty-preview/render.js <outdir> [synty.js]
// Writes <outdir>/full|front|back|top.png (all four poses) and close-ups: chest, chest3q (three-quarter), armpit_back and armpit_front (arms raised), side.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const out = path.resolve(process.argv[2] || '/tmp/synty-preview'), sy = path.resolve(process.argv[3] || path.join(__dirname, '..', '..', 'synty.js'));
  if (!process.env.THREE_JS) throw new Error('set THREE_JS to a three.min.js r128 file');
  fs.mkdirSync(out, { recursive: true });
  const html = path.join(out, 'view.html'); fs.writeFileSync(html, fs.readFileSync(path.join(__dirname, 'view.html'), 'utf8').replace('THREEFILE', path.resolve(process.env.THREE_JS)).replace('SYFILE', sy));
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1600, height: 700 } }), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + html); await p.waitForTimeout(500);
  // shot(cameraY, cameraZ, fov, yaw, cameraX): models stand at x = -2.1, -0.7, 0.7, 2.1 (idle male, walking female, arms-up male, jump female)
  const shots = [['full', 0.95, 6.2, 30, 0.35, 0], ['top', 1.35, 2.6, 30, 0.5, 0], ['back', 1.2, 4, 30, Math.PI - 0.4, 0], ['front', 1.2, 4, 30, 0, 0],
    ['chest', 1.3, 1.2, 30, 0, -2.1], ['chest3q', 1.3, 1.2, 30, 0.7, -2.1], ['armpit_front', 1.3, 1.6, 30, 0, 0.7], ['armpit_back', 1.3, 1.6, 30, 2.3, 0.7], ['side', 1.3, 1.6, 30, 1.5, 0.7]];
  for (const [n, y, z, fov, yaw, cx] of shots) { await p.evaluate(`shot(${y},${z},${fov},${yaw},${cx})`); await p.screenshot({ path: path.join(out, n + '.png') }); }
  console.log('wrote', shots.length, 'images to', out, 'errs', errs); await b.close();
})();
