import io
s=io.open('_asar146.py',encoding='utf-8').read().replace('dist146','dist147').replace('1.45.1','1.46.0')
s=s.replace("'CASTSEAT'","'CASTSEAT','flex:0 0 auto'")
io.open('_asar147.py','w',encoding='utf-8').write(s)
