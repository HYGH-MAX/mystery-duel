import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
old="box.w*(300/box.h),box.w*(300/box.h)"
assert s.count(old)==1
s=s.replace(old,"box.w*(300/box.h),300")
io.open(p,'w',encoding='utf-8').write(s); print('ok')
