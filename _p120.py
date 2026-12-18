import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor="        if(QUICK.startsWith('dockall')){\n          const m = await win.webContents.executeJavaScript("
i=s.find(anchor)
assert i>0
add = '''        if(process.argv.indexOf('--carddbg=1') >= 0){
          const durl = await win.webContents.executeJavaScript("(function(){var path='diviner',seq=9;var box=dockFitBox(path,seq);var raw=unitSprite(path,seq);var cv=document.createElement('canvas');cv.width=1160;cv.height=520;var x=cv.getContext('2d');x.fillStyle='#141020';x.fillRect(0,0,1160,520);x.fillStyle='#9cf';x.font='16px sans-serif';if(raw&&raw.width){x.drawImage(raw,20,20,300,300);}x.fillText('raw webp 248x248',20,345);var k=3;x.drawImage(box.off,box.x0,box.y0,box.w,box.h,350,20,box.w*(300/box.h),box.w*(300/box.h));x.fillStyle='#9cf';x.fillText('bbox '+box.w+'x'+box.h,350,345);var c2=document.querySelector('#ucards .ucard canvas.ucv');x.drawImage(c2,700,20,300,290);x.fillText('card canvas '+c2.width+'x'+c2.height,700,345);return cv.toDataURL('image/png');})()");
          fs.writeFileSync(path.join(ROOT,'shots','_carddbg.png'), Buffer.from(durl.split(',')[1],'base64'));
          writeLog('CARDDBG written');
        }
'''
s = s[:i] + add + s[i:]
io.open(p,'w',encoding='utf-8').write(s)
print('ok')
