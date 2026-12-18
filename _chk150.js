const asar=require('@electron/asar');
const f='dist150/win-unpacked/resources/app.asar';
const pkg=JSON.parse(asar.extractFile(f,'package.json').toString());
const html=asar.extractFile(f,'app/index.html').toString();
console.log('version',pkg.version,'markers',html.includes("APP_VER = '1.47.2'"),html.includes('min-width:1800px'),html.includes('card.clientWidth'));
