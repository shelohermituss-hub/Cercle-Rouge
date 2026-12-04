// Usage: node preview.js out_dir t1 t2 ...
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [out, ...ts] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?render=1');
  await p.evaluate(() => document.fonts.ready);
  for (const t of ts) {
    await p.evaluate(t => seek(t), parseFloat(t));
    await p.screenshot({ path: `${out}/t${String(Math.round(t*100)).padStart(6,'0')}.png` });
  }
  if (errs.length) console.log('ERRORS:', [...new Set(errs)].join('\n'));
  await b.close();
})();
