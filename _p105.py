import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
for n in [1,2,3,4]:
    a = "dockall%d: \"var s=curSave()||state.slots[0]; s.pathId='"%n
    assert s.count(a)==1, (n, s.count(a))
print('views ok')
