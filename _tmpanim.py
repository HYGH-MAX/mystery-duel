import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          viewprobe: '''
assert s.count(anchor)==1
add='''          viewanim: "startTrain(); var b=state.battle; var step=function(n){ for(var i=0;i<n;i++){ try{ b.update(1/60); }catch(e){} } }; b.setViewMode('slide'); step(45); var a='slide->'+b.viewMode+',z='+(Math.round(b.zoom*100)/100); b.setViewMode('full'); step(4); var mid='mid->'+b.viewMode+',z='+(Math.round(b.zoom*100)/100)+',tw='+(!!b._tw); step(45); var f='end->'+b.viewMode+',z='+(Math.round(b.zoom*100)/100); b.setViewMode('slide'); step(45); var s2='back->'+b.viewMode+',z='+(Math.round(b.zoom*100)/100); return [a,mid,f,s2].join(' | ');",\n'''
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok2')
