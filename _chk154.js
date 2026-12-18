const {extractFile} = require('@electron/asar');
const p = 'dist154/win-unpacked/resources/app.asar';
const pk = JSON.parse(extractFile(p, 'package.json').toString());
const html = extractFile(p, 'app/index.html').toString();
console.log('ver=' + pk.version, 'len=' + html.length, 'has1476=' + html.includes("APP_VER = '1.47.6'"), 'title1476=' + html.includes('<title>诡秘对抗赛 v1.47.6'));
