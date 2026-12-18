import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
old='return \'minions=\'+ms.length'
i=s.index(old)
s = s[:i] + "b.setViewMode('full'); try{camUI();}catch(e){} " + s[i:]
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
