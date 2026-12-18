import io
s=io.open('_asar145.py',encoding='utf-8').read()
s=s.replace("'CASTSEAT'","'CASTSEAT','_DOCK_FIT','dockFitBox','probe.width'")
io.open('_asar145.py','w',encoding='utf-8').write(s)
