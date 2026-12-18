const asar=require('@electron/asar');
const p='dist165/win-unpacked/resources/app.asar';
const pj=JSON.parse(asar.extractFile(p,'package.json').toString('utf8'));
const h=asar.extractFile(p,'app/index.html').toString('utf8');
console.log('version',pj.version,
 '| ver153',/APP_VER = '1\.53\.0'/.test(h),
 '| curtain',h.includes('id="curtain"'),
 '| bban',h.includes('function battleBanner'),
 '| goldnum',h.includes('function setGoldNum'),
 '| tick',h.includes('function tickGold'),
 '| persp',h.includes('perspective:900px'),
 '| size',h.length);
