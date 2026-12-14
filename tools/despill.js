const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const ROOT = 'C:\\Users\\M\\AppData\\Local\\Temp\\duel_build';
const SRC = path.join(ROOT, 'units_png');
const OUT = path.join(ROOT, 'units_clean');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

const files = fs.readdirSync(SRC).filter(f => f.endsWith('.png'));

(async () => {
  const stats = [];
  for (const f of files) {
    const { data, info } = await sharp(path.join(SRC, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const W = info.width, H = info.height;
    const px = (x, y) => {
      const i = (y * W + x) * 4;
      return [data[i], data[i + 1], data[i + 2], data[i + 3]];
    };
    // 边框取样求背景色（只取不透明的）
    const samples = [];
    for (let x = 0; x < W; x += 3) { samples.push(px(x, 0), px(x, H - 1)); }
    for (let y = 0; y < H; y += 3) { samples.push(px(0, y), px(W - 1, y)); }
    const opaque = samples.filter(s => s[3] > 200);
    let bg = null;
    if (opaque.length > samples.length * 0.35) {
      const med = [0, 1, 2].map(k => {
        const v = opaque.map(s => s[k]).sort((a, b) => a - b);
        return v[Math.floor(v.length / 2)];
      });
      bg = med;
    }

    if (bg) {
      const tol = 30;
      const seen = new Uint8Array(W * H);
      const stack = [];
      const test = (x, y) => {
        const c = px(x, y);
        if (c[3] <= 8) return true;
        return Math.abs(c[0] - bg[0]) <= tol && Math.abs(c[1] - bg[1]) <= tol && Math.abs(c[2] - bg[2]) <= tol;
      };
      for (let x = 0; x < W; x++) { if (test(x, 0)) { stack.push(x); seen[x] = 1; } if (test(x, H - 1)) { const i = (H - 1) * W + x; if (!seen[i]) { seen[i] = 1; stack.push(x + (H - 1) * W); } } }
      for (let y = 0; y < H; y++) {
        if (test(0, y)) { const i = y * W; if (!seen[i]) { seen[i] = 1; stack.push(i); } }
        if (test(W - 1, y)) { const i = y * W + W - 1; if (!seen[i]) { seen[i] = 1; stack.push(i); } }
      }
      while (stack.length) {
        const cur = stack.pop();
        const cy = (cur / W) | 0, cx = cur - cy * W;
        for (let k = 0; k < 4; k++) {
          const nx = cx + (k === 0 ? 1 : k === 1 ? -1 : 0);
          const ny = cy + (k === 2 ? 1 : k === 3 ? -1 : 0);
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const ni = ny * W + nx;
          if (seen[ni]) continue;
          seen[ni] = 1;
          if (!test(nx, ny)) continue;
          const o = ni * 4;
          data[o + 3] = 0;
          stack.push(ni);
        }
      }
    }

    // 统计剩余不透明率，顺手做一次边缘羽化
    let op = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 200) op++;
    stats.push({ f, bg: bg ? bg.join(',') : 'alpha', opaquePct: +(op / (W * H) * 100).toFixed(1) });

    await sharp(Buffer.from(data), { raw: { width: W, height: H, channels: 4 } })
      .png({ compressionLevel: 9 }).toFile(path.join(OUT, f));
  }
  fs.writeFileSync(path.join(ROOT, 'despill.json'), JSON.stringify(stats, null, 1));
  const bad = stats.filter(x => x.opaquePct > 78);
  console.log('processed', stats.length, 'stillHeavy', bad.length, bad.slice(0, 8).map(b => b.f + ':' + b.opaquePct).join(' '));
})();
