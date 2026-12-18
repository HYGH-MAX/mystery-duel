// 预加载脚本：只把「导出存档 / 打开外链 / 联机」几个动作暴露给页面，
// 页面拿不到 Node，也拿不到任意文件写入路径（导出固定落在系统下载目录）。
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('duel', {
  saveFile: (name, text) => ipcRenderer.invoke('duel:save-file', { name, text }),
  openExternal: (url) => ipcRenderer.invoke('duel:open-external', url),
  log: (text) => ipcRenderer.send('duel:log', String(text || '').slice(0, 4000)),
  openLog: () => ipcRenderer.invoke('duel:open-log'),
  checkUpdate: (cur) => ipcRenderer.invoke('duel:check-update', String(cur || '')),
  lanHost: (port) => ipcRenderer.invoke('duel:lan-host', Number(port) || 41337),
  lanJoin: (host, port, ch) => ipcRenderer.invoke('duel:lan-join', { host: String(host || ''), port: Number(port) || 41337, ch: ch || 'peer' }),
  lanRelayHost: (opt) => ipcRenderer.invoke('duel:lan-relay-host', opt || {}),
  lanRelayJoin: (opt) => ipcRenderer.invoke('duel:lan-relay-join', opt || {}),
  lanCode: () => ipcRenderer.invoke('duel:lan-code'),
  lanSend: (msg, ch) => ipcRenderer.invoke('duel:lan-send', { msg, ch: ch || 'peer' }),
  lanClose: (ch) => ipcRenderer.invoke('duel:lan-close', ch || ''),
  lanPoll: () => ipcRenderer.invoke('duel:lan-poll'),
  lanIp: () => ipcRenderer.invoke('duel:lan-ip'),
  setZoom: (z) => ipcRenderer.invoke('duel:set-zoom', Number(z) || 1),
  toggleFullScreen: () => ipcRenderer.invoke('duel:toggle-fullscreen'),
  fullScreenState: () => ipcRenderer.invoke('duel:fullscreen-state'),
  diagnostics: (payload) => ipcRenderer.invoke('duel:diagnostics', payload || {})
});
