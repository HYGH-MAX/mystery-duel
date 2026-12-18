import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          battle: "startTrain(); var b = state.battle;'''
assert s.count(anchor)==1
base='''startTrain(); var b=state.battle; b.setViewMode('%s'); b.zoom=%s; b.camX=W/2-VW/(2*b.zoom); b.camClamp(); for(var i=0;i<4;i++){ b.spawn('left',b.cfg.pathId,9-i); b.spawn('right',b.cfg.pathId,9-i); } for(var k=0;k<90;k++){ try{ b.update(1/60); }catch(e){} } return 'mode=' + b.viewMode + ' z=' + b.zoom + ' camX=' + Math.round(b.camX);'''
add = '          viewfull: "' + (base % ('full','1.22')) + '",\n'
add += '          viewslide: "' + (base % ('slide','1.58')) + '",\n'
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
