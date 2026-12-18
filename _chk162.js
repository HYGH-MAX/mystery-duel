const asar=require('@electron/asar');
const p='dist162/win-unpacked/resources/app.asar';
const pj=JSON.parse(asar.extractFile(p,'package.json').toString('utf8'));
const h=asar.extractFile(p,'app/index.html').toString('utf8');
console.log('version',pj.version,
 '| ver150',/APP_VER = '1\.50\.0'/.test(h),
 '| facts',h.includes('h4-facts'),
 '| grid',h.includes('h4f-grid'),
 '| tip',(h.match(/h4f-tip/g)||[]).length,
 '| stage32',h.includes('flex:0 0 32%!important'),
 '| meta',h.includes('metaBonus(s);'),
 '| size',h.length);
