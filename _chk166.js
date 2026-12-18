const fs=require('fs');
const b=fs.readFileSync('dist166/win-unpacked/resources/app.asar');
const need=['1.54.0','introCamAnim','局势色温','_zoomPark','首 领 降 临','finishZoom'];
for(const k of need){ console.log(k, b.includes(Buffer.from(k,'utf8'))?'OK':'MISS'); }
