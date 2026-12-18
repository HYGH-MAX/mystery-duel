import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          battle: "startTrain(); var b = state.battle;'''
assert s.count(anchor)==1
code = ("startTrain(); var b=state.battle; for(var k=0;k<30;k++){try{b.update(1/60);}catch(e){}} "
        "var R=function(sel){var e=document.querySelector(sel); if(!e) return sel+'=none'; var r=e.getBoundingClientRect(); var c=getComputedStyle(e); "
        "return sel+'='+Math.round(r.width)+'x'+Math.round(r.height)+'@'+Math.round(r.left)+','+Math.round(r.top)+' wm='+c.writingMode+' ws='+c.whiteSpace+' fs='+c.fontSize;}; "
        "return ['#cv','.lane-box','.lane-box .grp','.lanes','.orders','.orders .grp','.orders .ord','.warstrip'].map(R).join(' | ');")
add = '          viewhud: "' + code + '",\n'
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
