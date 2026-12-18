const asar=require('@electron/asar');
const p='dist163/win-unpacked/resources/app.asar';
const pj=JSON.parse(asar.extractFile(p,'package.json').toString('utf8'));
const h=asar.extractFile(p,'app/index.html').toString('utf8');
console.log('version',pj.version,'| ver151',/APP_VER = '1\.51\.0'/.test(h),
 '| appfx',h.includes('#app:after'),'| rain',h.includes('rainFall'),
 '| breath',h.includes('figBreath'),'| swirl',h.includes('h4swirl'),
 '| size',h.length);
