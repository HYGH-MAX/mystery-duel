const asar=require('@electron/asar');
const f='dist151/win-unpacked/resources/app.asar';
const pkg=JSON.parse(asar.extractFile(f,'package.json').toString());
const html=asar.extractFile(f,'app/index.html').toString();
const src=require('fs').readFileSync('main.js','utf8');
console.log('version',pkg.version,
 'tabsGone',!html.includes('data-act="dockPath"'),
 'lockMark',html.includes('固定 10 卡'),
 'guard',html.includes('本局阵容锁定'),
 'mainClean',!src.includes('dockmix'));
