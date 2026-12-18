import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          battle: "startTrain(); var b = state.battle;'''
assert s.count(anchor)==1
code=("startTrain(); var b=state.battle; for(var k=0;k<50;k++){try{b.update(1/60);}catch(e){}} "
      "var us=b.units.filter(function(x){return !x.dead;}); "
      "if(us[0]){us[0].burnT=999;us[0].burnD=0.1;} "
      "if(us[1]){us[1].slowT=999;us[1].slowV=.35;} "
      "if(us[2]){us[2].curseT=999;us[2].curseV=.2;} "
      "if(us[3]){us[3].markT=999;us[3].markV=.2;} "
      "if(us[4]){us[4].burnT=999;us[4].burnD=0.1;us[4].slowT=999;us[4].slowV=.3;us[4].curseT=999;us[4].curseV=.2;us[4].markT=999;us[4].markV=.2;us[4].stunT=999;} "
      "return 'units='+us.length;")
add='          statusfx: "'+code+'",\n'
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('quick ok')
