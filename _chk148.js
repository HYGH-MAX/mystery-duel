const asar=require('@electron/asar');
const fs=require('fs');
const f='dist148/win-unpacked/resources/app.asar';
const pkg=JSON.parse(asar.extractFile(f,'package.json').toString());
const html=asar.extractFile(f,'app/index.html').toString();
console.log('version',pkg.version,'htmlMB',(html.length/1048576).toFixed(2));
console.log('has 1.47 markers:', html.includes("APP_VER = '1.47.0'"), html.includes('对手风格：'), html.includes('weekClaim'), html.includes('padTick'));
