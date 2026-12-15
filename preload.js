// 预加载脚本：只把「导出存档 / 打开外链」两个动作暴露给页面，
// 页面拿不到 Node，也拿不到任意文件写入路径（导出固定落在系统下载目录）。
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('duel', {
  saveFile: (name, text) => ipcRenderer.invoke('duel:save-file', { name, text }),
  openExternal: (url) => ipcRenderer.invoke('duel:open-external', url),
  log: (text) => ipcRenderer.send('duel:log', String(text || '').slice(0, 4000)),
  openLog: () => ipcRenderer.invoke('duel:open-log')
});
