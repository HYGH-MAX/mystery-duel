const {extractFile} = require('@electron/asar');
const p = 'dist157/win-unpacked/resources/app.asar';
const pk = JSON.parse(extractFile(p, 'package.json').toString());
const html = extractFile(p, 'app/index.html').toString();
console.log('ver=' + pk.version, 'app149=' + html.includes("APP_VER = '1.47.9'"), 'K=' + html.includes('const STANCE_K'), 'lanes=' + html.includes('drawLaneStance'), 'v0=' + html.includes("(raw === 0 || raw === 1 || raw === 2) ? raw : 1"));
