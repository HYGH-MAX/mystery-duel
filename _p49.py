import io
P='main.js'
s=io.open(P,encoding='utf-8').read()
old = """  ipcMain.handle('duel:lan-host', async (_e, port) => lan.host(Number(port) || 41337));
  ipcMain.handle('duel:lan-join', async (_e, opt) => lan.join({ host: String(opt && opt.host), port: Number(
"""
i=s.find("ipcMain.handle('duel:lan-host'")
print(repr(s[i:i+900]))
