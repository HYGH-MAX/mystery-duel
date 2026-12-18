import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
a=s.find("        try{ if(QUICK.startsWith('dockall')){")
b=s.find("        } }catch(e){}", a)
assert a>0 and b>a
b += len("        } }catch(e){}")
new = """        try{ if(QUICK.startsWith('dockall')){
          const ov=document.createElement('canvas'); ov.width=1440; ov.height=340;
          ov.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#0b0913';
          document.body.appendChild(ov); const c2=ov.getContext('2d');
          c2.fillStyle='#0b0913'; c2.fillRect(0,0,1440,340);
          function mont(){ const cs=document.querySelectorAll('#ucards .ucard');
            c2.fillStyle='#0b0913'; c2.fillRect(0,0,1440,340);
            for(let i=0;i<cs.length;i++){ const cv=cs[i].querySelector('canvas.ucv'); if(!cv) continue;
              const x=12+i*140; c2.drawImage(cv,x,20,126,122);
              c2.strokeStyle='#3a3550'; c2.strokeRect(x,20,126,122);
              c2.fillStyle='#b7a98a'; c2.font='13px sans-serif';
              c2.fillText('S'+cs[i].dataset.seq+' '+cs[i].dataset.path,x+4,326); }
          }
          setTimeout(mont,700); setTimeout(mont,1400);
        } }catch(e){}"""
s = s[:a] + new + s[b:]
io.open(p,'w',encoding='utf-8').write(s)
print('patched')
