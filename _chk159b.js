const asar=require('@electron/asar');
const f='dist159/win-unpacked/resources/app.asar';
const pkg=JSON.parse(asar.extractFile(f,'package.json').toString());
const html=asar.extractFile(f,'app/index.html').toString();
console.log('version', pkg.version,
  '| ver148', html.includes("APP_VER = '1.48.0'"),
  '| skyDrift', html.includes('function scnSkyDrift'),
  '| floorDetail', html.includes('function scnFloorDetail'),
  '| intro', html.includes('this.introT = 1.15'),
  '| size', html.length);
