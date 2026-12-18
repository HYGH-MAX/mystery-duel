import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
old = "    win.setBounds({ x: -4000, y: 0, width: 1440, height: 900 });"
assert s.count(old)==1
new = """    const winArg = ((process.argv.find((a) => a.startsWith('--win=')) || '').split('=')[1] || '').split('x');
    const qw = parseInt(winArg[0], 10) || 1440, qh = parseInt(winArg[1], 10) || 900;
    win.setBounds({ x: -4000, y: 0, width: qw, height: qh });"""
s=s.replace(old,new)
anchor='''          viewfull: '''
assert s.count(anchor)==1
base = "startTrain(); var b=state.battle; b.setViewMode('%s'); for(var i=0;i<4;i++){ b.spawn('left',b.cfg.pathId,9-i); b.spawn('right',b.cfg.pathId,9-i); } for(var k=0;k<90;k++){ try{ b.update(1/60); }catch(e){} } for(var k2=0;k2<60;k2++){ try{ b.update(1/60); }catch(e){} } return 'mode=' + b.viewMode + ' z=' + Math.round(b.zoom*100)/100 + ' camX=' + Math.round(b.camX) + ' camY=' + Math.round(b.camY);"
add = '          viewfull2: "' + (base % 'full') + '",\n'
add += '          viewslide2: "' + (base % 'slide') + '",\n'
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
