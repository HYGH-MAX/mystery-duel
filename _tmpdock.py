import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor = '''          battle: "startTrain(); var b = state.battle;'''
assert s.count(anchor)==1
add = '''          dockmix: "state.slots=[newSave('diviner')]; state.slotIdx=0; var s0=state.slots[0]; s0.known={diviner:[0,1,2,3,4,5,6,7,8,9],apprentice:[6,7,8,9]}; s0.lineup={diviner:{9:'apprentice',7:'apprentice'}}; saveAll(state.slots); startTrain(); var b=state.battle; var p=s0.pathId; for(var i=0;i<6;i++){ b.spawn('left',p,9-i); } for(var k=0;k<110;k++){ try{ b.update(1/60); }catch(e){} } return 'mix9=' + b.slotPath(9) + ' mix7=' + b.slotPath(7) + ' dock=' + b.dockPath + ' tabs=' + document.getElementById('dockTabs').innerText;",\n'''
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
