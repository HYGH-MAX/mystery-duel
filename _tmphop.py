import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          battle: "startTrain(); var b = state.battle;'''
assert s.count(anchor)==1
setup = "var s=curSave(); s.known={'diviner':[0,1,2,3,4,5,6,7,8,9],'apprentice':[9]}; s.pathId='apprentice'; s.transitions=1; s.gold=99999; try{saveAll(state.slots);}catch(e){} "
add = '          viewhop: "' + setup + 'startTrain(); var b=state.battle; for(var k=0;k<60;k++){ try{ b.update(1/60); }catch(e){} } b.paused=true; return \'cards=\' + (b.cardEls||[]).length + \' slot9=\' + b.slotPath(9) + \' slot8=\' + b.slotPath(8) + \' slot0=\' + b.slotPath(0) + \' ten=\' + (b.cardEls||[]).every(function(c){return !c.root.classList.contains(\'locked\');});",\n'
add += '          hubhop: "' + setup + 'state.view=\'hub\'; render(); return \'lads=\' + document.querySelectorAll(\'.lad\').length + \' alt=\' + document.querySelectorAll(\'.lad.alt\').length + \' lk=\' + document.querySelectorAll(\'.lad.lk\').length;",\n'
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
