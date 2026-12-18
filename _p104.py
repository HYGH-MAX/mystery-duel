import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor="          dockD: "
i=s.find(anchor)
assert i>0
tpl = '''          dockall: "var s=curSave()||state.slots[0]; s.pathId='diviner'; saveAll(state.slots); startTrain(); return 'm%d';",
'''
add=''
for n,pid in [(1,'diviner'),(2,'warrior'),(3,'spectator'),(4,'monster')]:
    add += tpl.replace("%d",str(n)).replace("'diviner'","'%s'"%pid)
s = s[:i] + add + s[i:]
# 注入蒙太奇：在 warm 阶段把每张卡 canvas 放大拼到浮层
old = "        await new Promise((r) => setTimeout(r, 1100));"
assert s.count(old)==1
new = """        await new Promise((r) => setTimeout(r, 1100));
        try{ if(QUICK.startsWith('dockall')){
          const ov=document.createElement('canvas'); ov.width=1440; ov.height=330;
          ov.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#0b0913';
          document.body.appendChild(ov); const c2=ov.getContext('2d');
          setTimeout(function(){
            const cs=document.querySelectorAll('#ucards .ucard'); c2.fillStyle='#0b0913'; c2.fillRect(0,0,1440,330);
            for(let i=0;i<cs.length;i++){ const cv=cs[i].querySelector('canvas.ucv'); if(!cv) continue;
              const x=12+i*140; c2.drawImage(cv,x,26,126,122);
              c2.strokeStyle='#3a3550'; c2.strokeRect(x,26,126,122);
              c2.fillStyle='#b7a98a'; c2.font='14px sans-serif'; c2.fillText('S'+cs[i].dataset.seq+' '+cs[i].dataset.path,x+8,318); }
          },1500);
        } }catch(e){}"""
s = s.replace(old,new)
io.open(p,'w',encoding='utf-8').write(s)
print('ok', s.count('dockall'))
