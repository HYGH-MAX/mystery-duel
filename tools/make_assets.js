const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const ROOT = 'C:\\Users\\M\\AppData\\Local\\Temp\\duel_build';
const SRC = path.join(ROOT, 'units_clean');
const OUT = path.join(ROOT, 'assets_units');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

(async () => {
  const files = fs.readdirSync(SRC).filter(f => f.endsWith('.png'));
  let total = 0;
  for (const f of files) {
    const out = path.join(OUT, f.replace('.png', '.webp'));
    await sharp(path.join(SRC, f)).resize(248, 248, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 82, alphaQuality: 90, effort: 5 }).toFile(out);
    total += fs.statSync(out).size;
  }
  console.log('files', files.length, 'totalMB', (total / 1048576).toFixed(2));
})();

