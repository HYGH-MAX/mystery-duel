import io
s=io.open('_asar145.py',encoding='utf-8').read().replace('dist145','dist146').replace('1.45.0','1.45.1')
io.open('_asar146.py','w',encoding='utf-8').write(s)
