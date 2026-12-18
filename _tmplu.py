import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          dockmix: '''
assert s.count(anchor)==1
add='''          lineup: "state.slots=[newSave('diviner')]; state.slotIdx=0; var s0=state.slots[0]; s0.known={diviner:[0,1,2,3,4,5,6,7,8,9],apprentice:[6,7,8,9],thief:[0,1,2,3,4,5,6,7,8,9]}; s0.lineup={diviner:{9:'apprentice',7:'apprentice'}}; saveAll(state.slots); renderLineup(); LIU_SEL={path:'thief',seq:7}; markLuSel(); return 'modal=' + (!!document.querySelector('#mask .lu'));",\n'''
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
