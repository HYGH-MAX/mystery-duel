import io
P='main.js'
s=io.open(P,encoding='utf-8').read()
reps=[
("lan.join({ host: String(opt && opt.host), port: Number(opt && opt.port) || 41337 })",
 "lan.join({ host: String(opt && opt.host), port: Number(opt && opt.port) || 41337, ch: String((opt && opt.ch) || 'peer') })"),
("""  ipcMain.handle('duel:lan-relay-host', async (_e, opt) => lan.relayHost({
    relay: String((opt && opt.relay) || ''),
    port: Number(opt && opt.port) || 41337,
    room: String((opt && opt.room) || '')
  }));
  ipcMain.handle('duel:lan-relay-join', async (_e, opt) => lan.relayJoin({
    relay: String((opt && opt.relay) || ''),
    port: Number(opt && opt.port) || 41337,
    room: String((opt && opt.room) || '')
  }));""",
 """  ipcMain.handle('duel:lan-relay-host', async (_e, opt) => lan.relayHost({
    relay: String((opt && opt.relay) || ''),
    port: Number(opt && opt.port) || 41337,
    room: String((opt && opt.room) || ''),
    ch: String((opt && opt.ch) || 'peer')
  }));
  ipcMain.handle('duel:lan-relay-join', async (_e, opt) => lan.relayJoin({
    relay: String((opt && opt.relay) || ''),
    port: Number(opt && opt.port) || 41337,
    room: String((opt && opt.room) || ''),
    ch: String((opt && opt.ch) || 'peer')
  }));"""),
("ipcMain.handle('duel:lan-send', async (_e, msg) => lan.send(msg));",
 "ipcMain.handle('duel:lan-send', async (_e, payload) => lan.send(payload && payload.msg, String((payload && payload.ch) || 'peer')));"),
("""  ipcMain.handle('duel:lan-close', async () => { lan.close(); return true; });""",
 """  ipcMain.handle('duel:lan-close', async (_e, ch) => {
    if (ch) { lan.closeChan(String(ch)); return true; }
    lan.close();
    return true;
  });"""),
]
for a,b in reps:
    assert s.count(a)==1, a[:40]+' count='+str(s.count(a))
    s=s.replace(a,b)
io.open(P,'w',encoding='utf-8').write(s)
print('main.js patched')
