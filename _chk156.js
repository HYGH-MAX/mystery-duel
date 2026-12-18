const {extractFile} = require('@electron/asar');
const p = 'dist156/win-unpacked/resources/app.asar';
const pk = JSON.parse(extractFile(p, 'package.json').toString());
const html = extractFile(p, 'app/index.html').toString();
console.log('ver=' + pk.version, 'has148=' + html.includes("APP_VER = '1.47.8'"), 'noSelfSummon=' + html.includes('u.summonCdMax && !u.minion'), 'ttl24=' + html.includes('m.ttl = 24'));
