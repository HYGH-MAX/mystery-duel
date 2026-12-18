import io
P='main.js'
s=io.open(P,encoding='utf-8',newline='').read()
anchor = "          battle: \"startTrain(); var b = state.battle; if(!b) return 'noB';"
assert s.count(anchor)==1, s.count(anchor)
line = """          lane: "startTrain(); var b = state.battle; if(!b) return 'noB'; var p=(curSave()||{}).pathId||'diviner'; b.gold.left=99999; b.gold.right=99999; for(var i=0;i<3;i++){ b.build('left',p,7); b.build('right',p,7); } b.setStance(0,2,'left'); b.setStance(1,0,'left'); b.stanceR[2]=2; b.stanceR[4]=0; b.refreshStance('right'); for(var k=0;k<80;k++){ try{ b.update(1/60); }catch(e){} } var out=[]; var seen={}; for(var j=0;j<b.units.length;j++){ var u=b.units[j]; if(u.dead||u.minion) continue; var kk=u.side+u.lane; if(seen[kk]) continue; seen[kk]=1; out.push(u.side+'L'+u.lane+' spd'+(Math.round(u.spd/u.baseSpd*100)/100)+' ivl'+(Math.round(u.interval/u.baseInterval*100)/100)+' def'+u.stDef); } try{ b.toggleViewMode(); }catch(e){} return out.join(' | ');",
"""
s = s.replace(anchor, line + anchor)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('patched')
