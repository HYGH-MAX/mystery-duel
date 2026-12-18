import io
P='main.js'
s=io.open(P,encoding='utf-8').read()
old="""          battleskin: """
new="""          skinsabyss: "var s=curSave()||state.slots[0]; s.skin='abyss'; saveAll(state.slots); go('hub'); openSkin(); return 'skins-abyss';",
          battleskin: """
assert s.count(old)==1
s=s.replace(old,new)
io.open(P,'w',encoding='utf-8').write(s)
print('ok')
