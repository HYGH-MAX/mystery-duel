const {app, BrowserWindow} = require('electron');
const fs = require('fs');
setTimeout(() => { try { app.exit(0); } catch(e){} }, 25000);
app.disableHardwareAcceleration();
app.whenReady().then(async () => {
  const w = new BrowserWindow({width:1920,height:1048,show:false});
  await w.loadFile('app/index.html');
  await new Promise(r => setTimeout(r, 4000));
  let out = {};
  try {
    const js = `(function(){
      var s = document.querySelector('.hub-screen.hub3');
      var wr = document.querySelector('.hub3-wrap');
      var hr = document.querySelector('.hero3');
      var g = function(e){ if(!e) return null; var r=e.getBoundingClientRect(); var c=getComputedStyle(e);
        return {top:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),pos:c.position,disp:c.display,cssH:c.height,zoom:c.zoom,tr:c.transform}; };
      return JSON.stringify({iw:innerWidth,ih:innerHeight,dpr:devicePixelRatio,bodyZoom:getComputedStyle(document.body).zoom,appZoom:getComputedStyle(document.getElementById('app')).zoom,appTr:getComputedStyle(document.getElementById('app')).transform,sec:g(s),wrap:g(wr),hero:g(hr),secPad: s?getComputedStyle(s).padding:null,secJust: s?getComputedStyle(s).justifyContent:null});
    })()`;
    out = await w.webContents.executeJavaScript(js);
  } catch (e) { out = 'ERR ' + e.message; }
  fs.writeFileSync('_probe_out.json', String(out), 'utf8');
  app.exit(0);
});
