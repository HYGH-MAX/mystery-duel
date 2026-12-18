const asar=require('@electron/asar');
const p='dist164/win-unpacked/resources/app.asar';
const pj=JSON.parse(asar.extractFile(p,'package.json').toString('utf8'));
const h=asar.extractFile(p,'app/index.html').toString('utf8');
console.log('version',pj.version,'| ver152',/APP_VER = '1\.52\.0'/.test(h),
 '| res',h.includes('class="res"'),'| anim',h.includes('function animResult'),
 '| rewv',h.includes('rew-v'),'| star',h.includes('starPop'),
 '| modalmax',h.includes('max-height:calc(100vh - 44px)'),
 '| size',h.length);
