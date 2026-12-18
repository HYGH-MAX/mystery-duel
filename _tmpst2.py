import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
old_start = '          statusfx: "'
i=s.index(old_start); j=s.index('",\n', i)
code=("startTrain(); var b=state.battle; for(var k=0;k<60;k++){try{b.update(1/60);}catch(e){}} "
      "var mk=function(side,sq){try{b.build(side,'diviner',sq);}catch(e){}}; "
      "mk('left',9);mk('left',7);mk('left',4);mk('left',3);mk('left',9); "
      "mk('right',9);mk('right',7);mk('right',4);mk('right',3);mk('right',9); "
      "for(var k2=0;k2<70;k2++){try{b.update(1/60);}catch(e){}} "
      "var us=b.units.filter(function(x){return !x.dead;}); "
      "if(us[0]){us[0].burnT=999;us[0].burnD=0.1;} "
      "if(us[1]){us[1].slowT=999;us[1].slowV=.35;} "
      "if(us[2]){us[2].curseT=999;us[2].curseV=.2;} "
      "if(us[3]){us[3].markT=999;us[3].markV=.2;} "
      "if(us[4]){us[4].burnT=999;us[4].burnD=0.1;us[4].slowT=999;us[4].slowV=.3;us[4].curseT=999;us[4].curseV=.2;us[4].markT=999;us[4].markV=.2;us[4].stunT=999;} "
      "return 'units='+us.length;")
s = s[:i] + '          statusfx: "' + code + s[j:]
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
