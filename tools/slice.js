const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ROOT = 'C:\\Users\\M\\AppData\\Local\\Temp\\duel_build';
const SHEETS = path.join(ROOT, 'sheets');
const OUT = path.join(ROOT, 'units_png');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

const ids = fs.readdirSync(SHEETS).filter(f => f.endsWith('.png')).map(f => f.replace('.png', ''));

function components(data, W, x0, y0, x1, y1) {
  const w = x1 - x0, h = y1 - y0;
  const seen = new Uint8Array(w * h);
  const comps = [];
  const stack = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (seen[idx]) continue;
      const a = data[(y0 + y) * W * 4 + (x0 + x) * 4 + 3];
      if (a <= 24) { seen[idx] = 1; continue; }
      let area = 0, minX = x, maxX = x, minY = y, maxY = y;
      stack.length = 0; stack.push(idx); seen[idx] = 1;
      while (stack.length) {
        const cur = stack.pop();
        const cy = (cur / w) | 0, cx = cur - cy * w;
        area++;
        if (cx < minX) minX = cx; if (cx > maxX) maxX = cx;
        if (cy < minY) minY = cy; if (cy > maxY) maxY = cy;
        for (let k = 0; k < 4; k++) {
          const nx = cx + (k === 0 ? 1 : k === 1 ? -1 : 0);
          const ny = cy + (k === 2 ? 1 : k === 3 ? -1 : 0);
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const ni = ny * w + nx;
          if (seen[ni]) continue;
          if (data[(y0 + ny) * W * 4 + (x0 + nx) * 4 + 3] <= 24) { seen[ni] = 1; continue; }
          seen[ni] = 1; stack.push(ni);
        }
      }
      comps.push({ area, minX, maxX, minY, maxY });
    }
  }
  return comps;
}

(async () => {
  const report = [];
  for (const id of ids) {
    const file = path.join(SHEETS, id + '.png');
    const img = sharp(file).ensureAlpha();
    const meta = await img.metadata();
    const W = meta.width, H = meta.height;
    const { data } = await img.raw().toBuffer({ resolveWithObject: true });
    const cw = W / 5, ch = H / 2;

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 5; c++) {
        const tier = r === 0 ? 9 - c : 4 - c;
        const x0 = Math.floor(c * cw), x1 = Math.floor((c + 1) * cw);
        const y0 = Math.floor(r * ch), y1 = Math.floor((r + 1) * ch);
        const comps = components(data, W, x0, y0, x1, y1);
        if (!comps.length) { report.push({ id, tier, empty: true }); continue; }
        comps.sort((a, b) => b.area - a.area);
        const big = comps[0].area;
        const keep = comps.filter(k => k.area >= Math.max(240, big * 0.10));
        const minX = Math.min(...keep.map(k => k.minX)) + x0;
        const maxX = Math.max(...keep.map(k => k.maxX)) + x0;
        const minY = Math.min(...keep.map(k => k.minY)) + y0;
        const maxY = Math.max(...keep.map(k => k.maxY)) + y0;

        const pad = 4;
        const L = Math.max(0, minX - pad), T = Math.max(0, minY - pad);
        const R2 = Math.min(W, maxX + pad), B2 = Math.min(H, maxY + pad);
        const w = R2 - L, h = B2 - T;

        const SIZE = 320;
        const scale = Math.min(SIZE / w, SIZE / h);
        const rw = Math.max(1, Math.round(w * scale)), rh = Math.max(1, Math.round(h * scale));
        await sharp(file)
          .ensureAlpha()
          .extract({ left: L, top: T, width: w, height: h })
          .resize(rw, rh, { fit: 'fill', kernel: 'lanczos3' })
          .extend({
            top: Math.floor((SIZE - rh) / 2),
            bottom: SIZE - rh - Math.floor((SIZE - rh) / 2),
            left: Math.floor((SIZE - rw) / 2),
            right: SIZE - rw - Math.floor((SIZE - rw) / 2),
            background: { r: 0, g: 0, b: 0, alpha: 0 }
          })
          .png({ compressionLevel: 9 })
          .toFile(path.join(OUT, `${id}_${tier}.png`));
        report.push({ id, tier, w, h, kept: keep.length, dropped: comps.length - keep.length });
      }
    }
  }
  console.log('sliced', report.length, 'multi-part', report.filter(r => r.kept > 1).length);
  fs.writeFileSync(path.join(ROOT, 'slice_report.json'), JSON.stringify(report, null, 1));
})();
