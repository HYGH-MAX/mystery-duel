import io
p='main.js'
t=io.open(p,encoding='utf8').read()
old="          growth: \"go('growth'); return 'growth';\","
assert t.count(old)==1
t=t.replace(old, old+"\n          probe: \"startTrain(); var cv=document.getElementById('cv'); var ar=document.querySelector('.arena'); var a=cv.getBoundingClientRect(), r=ar.getBoundingClientRect(); return JSON.stringify({cv:[Math.round(a.x),Math.round(a.y),Math.round(a.width),Math.round(a.height)],ar:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],bg:getComputedStyle(ar).background.slice(0,80),vh:innerHeight});\",")
io.open(p,'w',encoding='utf8',newline='').write(t)
print('ok')
