import io
P='main.js'
s=io.open(P,encoding='utf-8').read()
old = """          battle: "startTrain(); var b = state.battle; if(!b) return 'noB'; var p = (curSave()||{}).pathId || 'diviner'; for(var i=0;i<6;i++){ b.spawn('left',p,9-i); b.spawn('right',p,9-i); } for(var k=0;k<110;k++){ try{ b.update(1/60); }catch(e){} } return 'n=' + b.units.length + ' t=' + Math.round(b.t*10)/10;"
        };"""
new = """          battle: "startTrain(); var b = state.battle; if(!b) return 'noB'; var p = (curSave()||{}).pathId || 'diviner'; for(var i=0;i<6;i++){ b.spawn('left',p,9-i); b.spawn('right',p,9-i); } for(var k=0;k<110;k++){ try{ b.update(1/60); }catch(e){} } return 'n=' + b.units.length + ' t=' + Math.round(b.t*10)/10;",
          netlobby: "onlineLobby(); return 'lobby';",
          nethost: "netHostStart(); setTimeout(function(){ setInterval(function(){ try{ var b=state.battle; if(!b||b.over) return; var p=(curSave()||{}).pathId||'diviner'; b.spawn('left',p,9); b.spawn('right',p,9); if(b.units.length>26){ b.units.splice(0,8); } }catch(e){} }, 800); }, 2600); setInterval(function(){ try{ writeLog('NETSTATE role='+NET.role+' peer='+NET.peer+' cast='+NET.cast+' lost='+NET.lost+' b='+(state.battle?('n='+state.battle.units.length):'none')); }catch(e){} }, 4000); return 'hosting';",
          netjoin: "onlineLobby(); document.getElementById('netAddr').value='127.0.0.1:41337'; netJoinStart(); setInterval(function(){ try{ var b=state.battle; if(!b) return; if(Math.random()<0.55) b.build('right', b.cfg.enemyPath, 9); writeLog('NETCLIENT role='+NET.role+' peer='+NET.peer+' lost='+NET.lost+' n='+b.units.length+' hp='+Math.round(b.hp.left)+'/'+Math.round(b.hp.right)); }catch(e){} }, 1200); return 'joining';",
          netspec: "onlineLobby(); document.getElementById('netAddr').value='127.0.0.1:41337'; setTimeout(function(){ netSpecStart(); }, 600); setInterval(function(){ try{ writeLog('NETSPEC role='+NET.role+' cast='+NET.cast+' b='+(state.battle?('n='+state.battle.units.length):'none')); }catch(e){} }, 3000); return 'spec';"
        };"""
assert s.count(old)==1
s=s.replace(old,new)
io.open(P,'w',encoding='utf-8').write(s)
print('debug views added')
