const asar = require('@electron/asar');
const f = 'dist160/win-unpacked/resources/app.asar';
const pkg = JSON.parse(asar.extractFile(f, 'package.json').toString('utf8'));
const idx = asar.extractFile(f, 'app/index.html').toString('utf8');
const has = (k) => idx.indexOf(k) >= 0;
console.log('version', pkg.version,
  '| ver1481', has("APP_VER = '1.48.1'"),
  '| hub3', has('hub3-wrap'),
  '| hero3', has('hero3-go'),
  '| more', has("act==='moreHub'"),
  '| fold', has("act==='ladToggle'"),
  '| size', idx.length);
