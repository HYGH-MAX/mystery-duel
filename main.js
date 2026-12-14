const { app, BrowserWindow, protocol, shell } = require('electron');
const path = require('path');
const fs = require('fs/promises');

const ROOT = __dirname;

protocol.registerSchemesAsPrivileged([{
  scheme: 'app',
  privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true }
}]);

app.setAppUserModelId('com.hygh.mysteryduel');

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 660,
    backgroundColor: '#08060e',
    show: false,
    autoHideMenuBar: true,
    title: '诡秘对抗赛',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false,
      spellcheck: false
    }
  });
  win.setMenu(null);
  win.once('ready-to-show', () => win.show());
  win.loadURL('app://local/index.html');
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('app://')) {
      e.preventDefault();
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    }
  });
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
      e.preventDefault();
    } else if (input.key === 'F12') {
      win.webContents.toggleDevTools();
      e.preventDefault();
    }
  });
  win.on('closed', () => { win = null; });
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });

  app.whenReady().then(() => {
    protocol.handle('app', async (req) => {
      let p = '/index.html';
      try {
        const u = new URL(req.url);
        p = decodeURIComponent(u.pathname) || '/index.html';
      } catch (_) { /* 保持默认 */ }
      const base = path.join(ROOT, 'app');
      const target = path.normalize(path.join(base, p));
      if (!target.startsWith(base)) {
        return new Response('forbidden', { status: 403 });
      }
      const types = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.png': 'image/png',
        '.webp': 'image/webp',
        '.gif': 'image/gif',
        '.jpg': 'image/jpeg',
        '.svg': 'image/svg+xml',
        '.json': 'application/json; charset=utf-8',
        '.woff2': 'font/woff2'
      };
      try {
        const buf = await fs.readFile(target);
        return new Response(new Uint8Array(buf), {
          status: 200,
          headers: { 'content-type': types[path.extname(target).toLowerCase()] || 'application/octet-stream' }
        });
      } catch (err) {
        return new Response('not found', { status: 404 });
      }
    });
    createWindow();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
}

app.on('window-all-closed', () => { app.quit(); });
