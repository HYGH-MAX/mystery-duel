import io
P='lan.js'
s=io.open(P,encoding='utf-8').read()
old="""        if (m.t === 'waiting') {
          settle({ ok: true, room, waiting: true, relay: addr, port, ch: name });
          continue;
        }"""
new="""        if (m.t === 'waiting') {
          /* 挂上房间后不能再用握手超时销毁连接，否则主机等 12 秒房间就被静默关掉 */
          clearTimeout(timer);
          settle({ ok: true, room, waiting: true, relay: addr, port, ch: name });
          continue;
        }"""
assert s.count(old)==1
s=s.replace(old,new)
io.open(P,'w',encoding='utf-8').write(s)
print('relay wait fix')
