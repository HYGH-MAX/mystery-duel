import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          battle: "startTrain(); var b = state.battle;'''
assert s.count(anchor)==1
code = ("startTrain(); var b=state.battle; for(var k=0;k<40;k++){try{b.update(1/60);}catch(e){}} b.setViewMode('full'); "
        "for(var j=0;j<90;j++){try{b.update(1/60);}catch(e){}} return 'mode='+b.viewMode+' z='+Math.round(b.zoom*100)/100;")
add = '          battlefull: "' + code + '",\n'
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok2')
