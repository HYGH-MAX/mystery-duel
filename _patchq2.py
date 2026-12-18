import io
P='main.js'
s=io.open(P,encoding='utf-8',newline='').read()
anchor = "          battle: \"startTrain(); var b = state.battle; if(!b) return 'noB';"
assert s.count(anchor)==1
line = r'''          lane: "startTrain(); var b = state.battle; if(!b) return 'noB'; var p=(curSave()||{}).pathId||'diviner'; var L=[368,412,456,500,544]; b.gold.left=99999; b.gold.right=99999; for(var i=0;i<5;i++){ var u=b.spawn('left',p,7); u.y=L[i]; u.laneY=L[i]; u.lane=i; b.applyStance(u); var w=b.spawn('right',p,7); w.y=L[i]; w.laneY=L[i]; w.lane=i; b.applyStance(w); } b.setStance(0,2,'left'); b.setStance(2,0,'left'); b.setStance(3,2,'left'); b.stanceR[1]=2; b.stanceR[2]=2; b.stanceR[4]=0; b.refreshStance('right'); for(var k=0;k<55;k++){ try{ b.update(1/60); }catch(e){} } var out=[]; for(var j=0;j<b.units.length;j++){ var q=b.units[j]; if(q.dead||q.side!=='left') continue; out.push('L'+q.lane+' spd'+(Math.round(q.spd/q.baseSpd*100)/100)+' ivl'+(Math.round(q.interval/q.baseInterval*100)/100)+' def'+q.stDef); } try{ document.querySelectorAll('.tut').forEach(function(e){ e.style.display='none'; }); }catch(e){} try{ b.toggleViewMode(); }catch(e){} return out.join(' | ');",
'''
s = s.replace(anchor, line + anchor)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('patched2')
