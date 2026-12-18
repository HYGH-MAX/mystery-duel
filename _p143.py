import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
# 视图
anchor="          dockD"
i=s.find("          battle: ")
assert i>0
add = """          dockall1: "var s=curSave()||state.slots[0]; s.pathId='diviner'; saveAll(state.slots); startTrain(); return 'm1';",
          dockall2: "var s=curSave()||state.slots[0]; s.pathId='warrior'; saveAll(state.slots); startTrain(); return 'm2';",
"""
s = s[:i] + add + s[i:]
# 探针
anchor2 = "        const base = path.join(ROOT, 'shots', 'quick-' + QUICK"
j=s.find(anchor2); assert j>0
probe = '''        if(QUICK.indexOf('dockall') === 0){
          const m = await win.webContents.executeJavaScript("(function(){var cs=document.querySelectorAll('#ucards .ucard');var out=[];for(var i=0;i<cs.length;i++){var cv=cs[i].querySelector('canvas.ucv');if(!cv)continue;var x=cv.getContext('2d');var d=x.getImageData(0,0,cv.width,cv.height).data;var x0=9e9,y0=9e9,x1=-1,y1=-1;for(var y=0;y<cv.height;y++){for(var px=0;px<cv.width;px++){if(d[(y*cv.width+px)*4+3]>8){if(px<x0)x0=px;if(px>x1)x1=px;if(y<y0)y0=y;if(y>y1)y1=y;}}}out.push(cs[i].dataset.seq+':card'+cs[i].clientHeight+',css'+cv.style.width+'/'+cv.style.height+',buf'+cv.width+'x'+cv.height+',bb'+[x0,y0,x1,y1].join(','));}return 'dpr='+window.devicePixelRatio+' | '+out.join(' | ');})()");
          writeLog('DOCKFIT2 ' + m);
        }
'''
s = s[:j] + probe + s[j:]
io.open(p,'w',encoding='utf-8').write(s); print('ok')
