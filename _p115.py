import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
a=s.find("        try{ if(QUICK.startsWith('dockall')){")
b=s.find("        } }catch(e){}", a)+len("        } }catch(e){}")
assert a>0
s = s[:a] + "        // dockall：卡面裁剪诊断，稍后统计每张卡 canvas 的 alpha 包围盒" + s[b:]
anchor = "        const base = path.join(ROOT, 'shots', 'quick-' + QUICK"
i=s.find(anchor)
assert i>0
probe = '''        if(QUICK.startsWith('dockall')){
          const m = await win.webContents.executeJavaScript("(function(){var cs=document.querySelectorAll('#ucards .ucard');var out=[];for(var i=0;i<cs.length;i++){var cv=cs[i].querySelector('canvas.ucv');if(!cv)continue;var x=cv.getContext('2d');var d=x.getImageData(0,0,cv.width,cv.height).data;var x0=9e9,y0=9e9,x1=-1,y1=-1;for(var y=0;y<cv.height;y++){for(var px=0;px<cv.width;px++){if(d[(y*cv.width+px)*4+3]>8){if(px<x0)x0=px;if(px>x1)x1=px;if(y<y0)y0=y;if(y>y1)y1=y;}}}out.push(cs[i].dataset.seq+':'+[x0,y0,x1,y1].join(','));}var spr=0;try{for(var k in SPRITE){if(SPRITE[k]&&SPRITE[k].width)spr++;}}catch(e){}return 'spr='+spr+' cv='+cs[0].querySelector('canvas.ucv').width+'x'+cs[0].querySelector('canvas.ucv').height+' | '+out.join(' | ');})()");
          writeLog('DOCKFIT ' + m);
        }
'''
s = s[:i] + probe + s[i:]
io.open(p,'w',encoding='utf-8').write(s)
print('ok')
