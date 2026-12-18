const {extractFile} = require('@electron/asar');
const p = 'dist158/win-unpacked/resources/app.asar';
const pk = JSON.parse(extractFile(p, 'package.json').toString());
const html = extractFile(p, 'app/index.html').toString();
console.log('ver=' + pk.version, 'app=' + html.includes("APP_VER = '1.47.10'"), 'css=' + html.includes('.ucards .ucard .ug'), 'glow=' + html.includes('环境地光'), 'seam=' + html.includes('道缝'));
