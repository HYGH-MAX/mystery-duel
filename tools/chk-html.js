/* v1.66.0 静态门禁：渲染页语法 + 特征标记 + 三处版本一致，供 CI 与本地自检复用。
   用法：node tools/chk-html.js  （在 mystery-duel/ 目录下执行） */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const htmlPath = path.join(root, 'app', 'index.html');
const pkgPath = path.join(root, 'package.json');

let failures = 0;
function fail(msg){ failures++; console.error('✗ ' + msg); }

if(!fs.existsSync(htmlPath)){ fail('缺少 app/index.html'); process.exit(1); }
if(!fs.existsSync(pkgPath)){ fail('缺少 package.json'); process.exit(1); }

const s = fs.readFileSync(htmlPath, 'utf8');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

/* 1) 逐段 <script> 做语法检查 */
const re = /<script[^>]*>([\s\S]*?)<\/script>/g;
let m, i = 0, err = 0;
while((m = re.exec(s))){
  i++;
  try{ new Function(m[1]); }
  catch(e){ err++; fail('script block ' + i + ' 语法错误: ' + e.message); }
}
console.log('script blocks=' + i + ' errors=' + err);
if(i === 0) fail('未解析到任何 script 块');

/* 2) 关键特征标记必须存在（防渲染页被裁空/回退旧壳） */
const markers = [
  ['STANCE_K', 'const STANCE_K'],
  ['laneOf2', 'laneOf2(u)'],
  ['drawLaneStance', 'drawLaneStance']
];
markers.forEach(([name, needle]) => {
  if(!s.includes(needle)) fail('缺少特征标记: ' + name);
});

/* 3) 版本三处一致：package.json / APP_VER / <title> */
const appVer = (s.match(/const APP_VER\s*=\s*'([^']+)'/) || [])[1];
const titleVer = (s.match(/<title>[^<]*v([0-9.]+)<\/title>/) || [])[1];
const pkgVer = pkg.version;
console.log('版本 package=' + pkgVer + ' APP_VER=' + appVer + ' title=' + titleVer);
if(!appVer) fail('未读到 APP_VER');
if(!titleVer) fail('未读到 title 版本');
if(appVer && appVer !== pkgVer) fail('APP_VER(' + appVer + ') 与 package.json(' + pkgVer + ') 不一致');
if(titleVer && titleVer !== pkgVer) fail('title(' + titleVer + ') 与 package.json(' + pkgVer + ') 不一致');

if(failures > 0){
  console.error('静态检查未通过，共 ' + failures + ' 项问题');
  process.exit(1);
}
console.log('静态检查通过 ✔');
