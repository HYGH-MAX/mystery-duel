import io
P='main.js'
s=io.open(P,encoding='utf-8').read()
s=s.replace("writeLog('NETCLIENT ","(window.duel&&window.duel.log)&&window.duel.log('NETCLIENT ")
s=s.replace("writeLog('NETSPEC ","(window.duel&&window.duel.log)&&window.duel.log('NETSPEC ")
s=s.replace("writeLog('NETSTATE ","(window.duel&&window.duel.log)&&window.duel.log('NETSTATE ")
io.open(P,'w',encoding='utf-8').write(s)
print('views log fixed')
