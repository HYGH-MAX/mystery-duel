import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
i=s.index('          statusfx: "'); j=s.index('",\n', i)
code=("startTrain(); var b=state.battle; b.gold.left=99999; b.gold.right=99999; "
      "for(var k=0;k<40;k++){try{b.update(1/60);}catch(e){}} "
      "var mk=function(side,sq){try{b.build(side,'diviner',sq);}catch(e){}}; "
      "mk('left',9);mk('left',7);mk('left',4);mk('left',3);mk('left',9); "
      "mk('right',9);mk('right',7);mk('right',4);mk('right',3);mk('right',9); "
      "for(var k2=0;k2<90;k2++){try{b.update(1/60);}catch(e){}} "
      "var us=b.units.filter(function(x){return !x.dead;}); "
      "us.forEach(function(x,i){ var m=i%6; "
      " if(m===0){x.burnT=999;x.burnD=0.1;} "
      " if(m===1){x.slowT=999;x.slowV=.35;} "
      " if(m===2){x.curseT=999;x.curseV=.2;} "
      " if(m===3){x.markT=999;x.markV=.2;} "
      " if(m===4){x.burnT=999;x.burnD=0.1;x.slowT=999;x.slowV=.3;x.markT=999;x.markV=.2;x.curseT=999;x.curseV=.2;x.stunT=999;} }); "
      "var lf=us.filter(function(x){return x.side==='left';}); "
      "b.viewMode='slide'; b.zoom=2.4; "
      "if(lf.length){ b.camX=lf[Math.floor(lf.length/2)].x; } "
      "for(var k3=0;k3<8;k3++){try{b.update(1/60);}catch(e){}} "
      "try{camUI();}catch(e){} return 'L='+lf.length+' all='+us.length;")
s = s[:i] + '          statusfx: "' + code + s[j:]
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
