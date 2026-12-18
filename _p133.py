import io
p='_asar145.py'
tpl=io.open('_asar144.py',encoding='utf-8').read()
tpl=tpl.replace('dist\\win-unpacked','dist145\\win-unpacked').replace('1.44.0','1.45.0')
io.open(p,'w',encoding='utf-8').write(tpl)
print(tpl[:400])
