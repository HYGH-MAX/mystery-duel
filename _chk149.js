const asar=require('@electron/asar');
const f='dist149/win-unpacked/resources/app.asar';
const pkg=JSON.parse(asar.extractFile(f,'package.json').toString());
const html=asar.extractFile(f,'app/index.html').toString();
console.log('version',pkg.version,'has471',html.includes("APP_VER = '1.47.1'"),html.includes('film-top'),html.includes('lane-box'));
