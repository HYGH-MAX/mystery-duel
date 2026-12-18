const {extractFile} = require('@electron/asar');
const p = 'dist155/win-unpacked/resources/app.asar';
const pk = JSON.parse(extractFile(p, 'package.json').toString());
const html = extractFile(p, 'app/index.html').toString();
console.log('ver=' + pk.version, 'len=' + html.length, 'has1477=' + html.includes("APP_VER = '1.47.7'"), 'hasStatus=' + html.includes('drawStatusBadges'), 'hasAura26=' + html.includes("['auraA',.26,200]"));
