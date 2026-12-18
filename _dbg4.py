import io
p='main.js'
t=io.open(p,encoding='utf8').read()
old="          probe: \"startTrain(); var cv=document.getElementById('cv'); var ar=document.querySelector('.arena'); var a=cv.getBoundingClientRect(), r=ar.getBoundingClientRect(); return JSON.stringify({cv:[Math.round(a.x),Math.round(a.y),Math.round(a.width),Math.round(a.height)],ar:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],bg:getComputedStyle(ar).background.slice(0,80),vh:innerHeight});\","
assert t.count(old)==1
new="          probe: \"startTrain(); var b=state.battle; for(var k=0;k<80;k++){try{b.update(1/60)}catch(e){}} var cv=document.getElementById('cv'); var ar=document.querySelector('.arena'); var a=cv.getBoundingClientRect(), r=ar.getBoundingClientRect(); var g=cv.getContext('2d'); var px=[]; for(var i=1;i<=12;i++){ var y=Math.floor(cv.height*i/13); var d=g.getImageData(Math.floor(cv.width/2),y,1,1).data; px.push(Math.round(y/ (cv.height/100)) + '%:' + d[0] + ',' + d[1] + ',' + d[2]); } return JSON.stringify({cv:[Math.round(a.x),Math.round(a.y),Math.round(a.width),Math.round(a.height)],back:[cv.width,cv.height],ar:[Math.round(r.width),Math.round(r.height)],st:[state.cw,state.ch],zoom:b.zoom,vm:b.viewMode,px:px});\","
t=t.replace(old,new)
io.open(p,'w',encoding='utf8',newline='').write(t)
print('ok')
