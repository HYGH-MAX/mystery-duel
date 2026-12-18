const {app, BrowserWindow} = require('electron');
app.commandLine.appendSwitch('disable-gpu');
app.whenReady().then(async () => {
  const w = new BrowserWindow({width:1920,height:1048,show:false,webPreferences:{offscreen:true,backgroundThrottling:false}});
  await w.loadFile('app/index.html');
  await new Promise(r=>setTimeout(r,4000));
  const r = await w.webContents.executeJavaScript(`(()=>{
    const q=s=>document.querySelector(s);
    const w1=q('.hub3-wrap'), m=q('.hub3-mid'), h=q('.hero3');
    const cs=e=>{const c=getComputedStyle(e);return {h:c.height,fg:c.flexGrow,disp:c.display,ov:c.overflow}};
    return JSON.stringify({vh:innerHeight, wrap:{r:w1.getBoundingClientRect().height,...cs(w1)}, mid:{r:m.getBoundingClientRect().height,...cs(m)}, hero:{r:h.getBoundingClientRect().height,...cs(h)}},null,1);
  })()`);
  console.log(r); app.quit();
});
