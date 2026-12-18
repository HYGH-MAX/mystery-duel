import io
P='main.js'
s=io.open(P,encoding='utf-8',newline='').read()
nl='\r\n' if '\r\n' in s else '\n'
a='          hub: "go(\'hub\'); return \'hub\';",'
assert s.count(a)==1
b=a+nl+'          hubmore: "go(\'hub\'); var mb=document.querySelector(\'.hub3-ico.more\'); if(mb) mb.click(); return \'more\';",'+nl+'          hubfold: "go(\'hub\'); var lt=document.querySelector(\'.ladbar-t\'); if(lt) lt.click(); return \'fold\';",'
s=s.replace(a,b)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('ok')
