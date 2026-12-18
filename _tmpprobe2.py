import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
old='''          viewprobe: "startTrain(); var b=state.battle; var cv=document.getElementById('cv'); var r=cv.getBoundingClientRect(); return 'cw=' + state.cw + ' ch=' + state.ch + ' rect=' + Math.round(r.width) + 'x' + Math.round(r.height) + ' dpr=' + state.dpr + ' zoom=' + b.zoom + ' mode=' + b.viewMode;",\n'''
assert s.count(old)==1
new='''          viewprobe: "startTrain(); var b=state.battle; var cv=document.getElementById('cv'); var r=cv.getBoundingClientRect(); var a=document.querySelector('.arena').getBoundingClientRect(); return 'win=' + innerWidth + 'x' + innerHeight + ' cv=' + Math.round(r.width) + 'x' + Math.round(r.height) + '@' + Math.round(r.top) + ' arena=' + Math.round(a.width) + 'x' + Math.round(a.height) + '@' + Math.round(a.top) + ' cw=' + state.cw + ' ch=' + state.ch + ' cssH=' + getComputedStyle(cv).height;",\n'''
s=s.replace(old,new)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
