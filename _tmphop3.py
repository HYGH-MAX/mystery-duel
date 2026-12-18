import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
old_pt = "startRank(); var b=state.battle;"
new_pt = "startTrain(); var b=state.battle; b.cfg.isUnlocked=function(p,q){return isUnlocked(s,p,q);}; b.cfg.fallback=function(o,q){return fallbackPathFor(s,o,q);}; renderDock(b);"
assert s.count(old_pt)==1
s=s.replace(old_pt,new_pt)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
