import io,re
p='main.js'
s=io.open(p,encoding='utf-8').read()
lines=[l for l in s.split('\n') if not l.strip().startswith('dockall:')]
out=[]
n=0
for l in lines:
    if l.strip().startswith("dockD: "):
        out.append(l)
        for k,pid in [(1,'diviner'),(2,'warrior'),(3,'spectator'),(4,'monster')]:
            out.append("          dockall%d: \"var s=curSave()||state.slots[0]; s.pathId='%s'; saveAll(state.slots); startTrain(); return 'm%d';\"," % (k,pid,k))
    else:
        out.append(l)
s='\n'.join(out)
io.open(p,'w',encoding='utf-8').write(s)
for m in re.finditer(r'dockall\d:', s): print(m.group(0))
