import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          battle: "startTrain(); var b = state.battle;'''
add='''          viewbox: "startTrain(); var b=state.battle; for(var k=0;k<30;k++){ try{ b.update(1/60); }catch(e){} } var R=function(sel){ var e=document.querySelector(sel); if(!e) return sel+'=none'; var r=e.getBoundingClientRect(); return sel+'=' + Math.round(r.width) + 'x' + Math.round(r.height) + '@' + Math.round(r.top); }; return 'vh=' + window.innerHeight + ' vw=' + window.innerWidth + ' | ' + ['#battle','.arena','#cv','.dock','.battle-hud','.hud'].map(R).join(' | ') + ' | cw=' + Math.round(state.cw) + ' ch=' + Math.round(state.ch);",\n'''
assert s.count(anchor)==1
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
