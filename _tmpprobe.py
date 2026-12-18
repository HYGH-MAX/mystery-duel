import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          viewfull: '''
assert s.count(anchor)==1
add='''          viewprobe: "startTrain(); var b=state.battle; var cv=document.getElementById('cv'); var r=cv.getBoundingClientRect(); return 'cw=' + state.cw + ' ch=' + state.ch + ' rect=' + Math.round(r.width) + 'x' + Math.round(r.height) + ' dpr=' + state.dpr + ' zoom=' + b.zoom + ' mode=' + b.viewMode;",\n'''
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
