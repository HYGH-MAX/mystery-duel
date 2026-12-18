import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          battle: "startTrain(); var b = state.battle;'''
assert s.count(anchor)==1
code=("startTrain(); var b=state.battle; b.gold.left=99999; b.gold.right=99999; "
      "for(var k=0;k<40;k++){try{b.update(1/60);}catch(e){}} "
      "try{b.build('left','diviner',5);}catch(e){} try{b.build('left','apprentice',0);}catch(e){} "
      "for(var k2=0;k2<60*26;k2++){try{b.update(1/60);}catch(e){}} "
      "var ms=b.units.filter(function(x){return !x.dead && x.minion;}); "
      "var info=ms.map(function(x){return x.seq+':'+Math.round(x.hp)+'/'+x.maxHp+'@'+x.life.toFixed(1);}); "
      "var owner=b.units.filter(function(x){return !x.dead && x.summonCdMax;}); "
      "return 'minions='+ms.length+' ['+info.join(' ')+'] owners='+owner.map(function(o){return o.seq+':'+o.summons;}).join(',');")
add='          summonchk: "'+code+'",\n'
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
