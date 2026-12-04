// Usage: node render.js out.mp4 [fps] [workers]
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const path = require('path'); const fs = require('fs'); const os = require('os');
(async () => {
  const out = path.resolve(process.argv[2] || 'cercle-rouge.mp4');
  const fps = +(process.argv[3] || 30), W = +(process.argv[4] || 4);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cr-'));
  const b = await chromium.launch();
  const probe = await b.newPage(); await probe.goto('file://' + path.resolve(__dirname, 'index.html') + '?render=1');
  const DUR = await probe.evaluate(() => DUR); await probe.close();
  const N = Math.round(DUR * fps), per = Math.ceil(N / W);
  await Promise.all([...Array(W).keys()].map(async w => {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?render=1');
    await p.evaluate(() => document.fonts.ready);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', `${tmp}/seg${w}.mp4`]);
    const done = new Promise(r => ff.on('close', r));
    for (let i = w * per; i < Math.min(N, (w + 1) * per); i++) {
      await p.evaluate(t => seek(t), i / fps);
      const buf = await p.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 300 === 0) console.log(`worker ${w}: frame ${i}/${N}`);
    }
    ff.stdin.end(); await done;
  }));
  await b.close();
  fs.writeFileSync(`${tmp}/list.txt`, [...Array(W).keys()].map(w => `file '${tmp}/seg${w}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${tmp}/list.txt`, '-c', 'copy', out]);
  console.log('done', out);
})();
