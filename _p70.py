import io
P='main.js'
s=io.open(P,encoding='utf-8').read()
old = """          netlobby: "onlineLobby(); return 'lobby';","""
new = """          netlobby: "onlineLobby(); return 'lobby';",
          hubabyss: "var s=curSave()||state.slots[0]; s.skin='abyss'; saveAll(state.slots); go('hub'); return 'hub-abyss';",
          hublood: "var s=curSave()||state.slots[0]; s.skin='blood'; saveAll(state.slots); go('hub'); return 'hub-blood';",
          hubpale: "var s=curSave()||state.slots[0]; s.skin='pale'; saveAll(state.slots); go('hub'); return 'hub-pale';",
          menublood: "var s=curSave()||state.slots[0]; s.skin='blood'; saveAll(state.slots); state.view='menu'; render(); return 'menu-blood';",
          menupale: "var s=curSave()||state.slots[0]; s.skin='pale'; saveAll(state.slots); state.view='menu'; render(); return 'menu-pale';",
          battleskin: "var s=curSave()||state.slots[0]; s.skin='abyss'; saveAll(state.slots); startTrain(); var b=state.battle; var p=(curSave()||{}).pathId||'diviner'; for(var i=0;i<7;i++){ b.spawn('left',p,9-i); b.spawn('right',p,9-i); } for(var k=0;k<120;k++){ try{ b.update(1/60); }catch(e){} } return 'n='+b.units.length+' skin='+b.skin.id;","""
assert s.count(old)==1
s=s.replace(old,new)
io.open(P,'w',encoding='utf-8').write(s)
print('theme views')
