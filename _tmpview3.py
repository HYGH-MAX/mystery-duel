import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          battle: "startTrain(); var b = state.battle;'''
assert s.count(anchor)==1
base = "startTrain(); var b=state.battle; b.setViewMode('%s'); for(var i=0;i<4;i++){ b.spawn('left',b.cfg.pathId,9-i); b.spawn('right',b.cfg.pathId,9-i); } for(var k=0;k<90;k++){ try{ b.update(1/60); }catch(e){} } for(var k2=0;k2<60;k2++){ try{ b.update(1/60); }catch(e){} } return 'mode=' + b.viewMode + ' z=' + Math.round(b.zoom*100)/100 + ' cw=' + Math.round(state.cw) + ' ch=' + Math.round(state.ch);"
add = '          viewfull3: "' + (base % 'full') + '",\n'
add += '          viewslide3: "' + (base % 'slide') + '",\n'
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
