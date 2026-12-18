const asar=require('@electron/asar');
const fs=require('fs');
const p='dist161/win-unpacked/resources/app.asar';
const pj=JSON.parse(asar.extractFile(p,'package.json').toString('utf8'));
const h=asar.extractFile(p,'app/index.html').toString('utf8');
console.log('version',pj.version,
 '| ver149',/APP_VER = '1\.49\.0'/.test(h),
 '| h4tabs',h.includes('h4-tabs'),
 '| h4go',h.includes('h4-go'),
 '| moreHub',h.includes("act==='moreHub'"),
 '| ladToggle',h.includes("act==='ladToggle'"),
 '| dockSp',(h.match(/class="sp"/g)||[]).length,
 '| ucard150',h.includes('#ucards .ucard{height:150px!important}'),
 '| size',h.length);
