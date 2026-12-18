import io,sys
P='main.js'
s=io.open(P,encoding='utf-8',newline='').read()
nl='\r\n' if '\r\n' in s else '\n'
anchor='          battle: "startTrain();'
assert s.count(anchor)==1, s.count(anchor)
ins = '          battleclean: "try{localStorage.setItem(TUT_KEY,\'1\')}catch(e){} startTrain(); var b = state.battle; if(!b) return \'noB\'; var p = (curSave()||{}).pathId || \'diviner\'; for(var i=0;i<6;i++){ b.spawn(\'left\',p,9-i); b.spawn(\'right\',p,9-i); } for(var k=0;k<110;k++){ try{ b.update(1/60); }catch(e){} } return \'n=\' + b.units.length;",' + nl
s = s.replace(anchor.replace('\n',nl), ins + anchor)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('ok')
