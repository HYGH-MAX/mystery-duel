import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
o="    win.setBounds({ x: -4000, y: 0, width: 1440, height: 900 });"
assert s.count(o)==1
n="    win.setBounds({ x: -4000, y: 0, width: (parseInt(process.env.QW,10)||1440), height: (parseInt(process.env.QH,10)||900) });"
s=s.replace(o,n)
io.open(p,'w',encoding='utf-8').write(s); print('ok')
