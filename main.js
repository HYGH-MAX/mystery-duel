const { app, BrowserWindow, protocol, shell, dialog, screen, session, ipcMain } = require('electron');
const path = require('path');
const fsp = require('fs/promises');
const fs = require('fs');

const ROOT = __dirname;
const DEV = !app.isPackaged;

const APP_ID = 'com.hyghmax.mysteryduel';
// 1366×768 屏在 125% 缩放下逻辑分辨率只有 1092×614，最小高度不能卡到 660
const MIN_W = 1000, MIN_H = 600;
app.setAppUserModelId(APP_ID);

protocol.registerSchemesAsPrivileged([{
  scheme: 'app',
  privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true }
}]);

let win = null;
let reloadedOnce = false;

/* ---------- 窗口尺寸记忆 ---------- */
const stateFile = () => path.join(app.getPath('userData'), 'window-state.json');
/* 渲染进程报错落盘：%APPDATA%\mystery-duel\logs\renderer.log，超过 1MB 轮转一次 */
function writeLog(text) {
  try {
    const dir = path.join(app.getPath('userData'), 'logs');
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, 'renderer.log');
    try {
      if (fs.statSync(file).size > 1024 * 1024) fs.renameSync(file, path.join(dir, 'renderer.1.log'));
    } catch (e) {}
    fs.appendFileSync(file, `[${new Date().toISOString()}] ${text}\n`, 'utf8');
  } catch (e) {}
}let pendingSave = null;

function loadState() {
  try {
    const s = JSON.parse(require('fs').readFileSync(stateFile(), 'utf8'));
    if (s && Number.isFinite(s.width) && Number.isFinite(s.height)) return s;
  } catch (_) { /* 首次启动或文件损坏，用默认值 */ }
  return null;
}

function restoreState() {
  const def = { width: 1440, height: 900, x: undefined, y: undefined, maximized: false };
  const s = loadState();
  if (!s) return def;
  const state = { ...def, ...s };
  // 屏幕变化后旧坐标可能落到可视区域之外，做一次夹取
  const area = screen.getDisplayMatching({
    x: state.x ?? 0, y: state.y ?? 0,
    width: state.width, height: state.height
  }).workArea;
  state.width = Math.min(Math.max(state.width, MIN_W), area.width);
  state.height = Math.min(Math.max(state.height, MIN_H), area.height);
  if (Number.isFinite(state.x)) state.x = Math.min(Math.max(state.x, area.x), area.x + area.width - 120);
  if (Number.isFinite(state.y)) state.y = Math.min(Math.max(state.y, area.y), area.y + area.height - 80);
  return state;
}

function saveState() {
  if (!win || win.isDestroyed()) return;
  clearTimeout(pendingSave);
  pendingSave = setTimeout(() => {
    if (!win || win.isDestroyed()) return;
    const b = win.isMaximized() || win.isFullScreen() ? (win.__normal || win.getNormalBounds()) : win.getBounds();
    const data = { x: b.x, y: b.y, width: b.width, height: b.height, maximized: win.isMaximized() };
    fsp.writeFile(stateFile(), JSON.stringify(data)).catch(() => {});
  }, 400);
}

/* ---------- 窗口 ---------- */
/* --hidden：后台静默启动（自动化测试用），不占桌面、不进任务栏 */
const HIDDEN = process.argv.indexOf('--hidden') >= 0 || process.env.DUEL_HIDDEN === '1';
function createWindow() {
  const st = restoreState();
  win = new BrowserWindow({
    width: st.width,
    height: st.height,
    x: st.x,
    y: st.y,
    minWidth: MIN_W,
    minHeight: MIN_H,
    backgroundColor: '#08060e',
    show: false,
    skipTaskbar: HIDDEN,
    autoHideMenuBar: true,
    title: '诡秘对抗赛',
    icon: path.join(ROOT, 'app', 'icon.png'),
    webPreferences: {
      preload: path.join(ROOT, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
      spellcheck: false
    }
  });

  win.setMenu(null);
  if (st.maximized && !HIDDEN) win.maximize();

  win.once('ready-to-show', () => {
    if(HIDDEN) return;
    win.show();
    win.focus();
  });

  win.on('maximize', () => { win.__normal = win.getNormalBounds(); saveState(); });
  win.on('unmaximize', () => { saveState(); });
  win.on('resize', () => { if (!win.isMaximized()) saveState(); });
  win.on('move', () => { if (!win.isMaximized()) saveState(); });
  win.on('close', () => { saveState(); });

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
    } else if (!DEV && (input.key === 'F12' || (input.control && input.shift && input.key.toLowerCase() === 'i'))) {
      e.preventDefault();
    }
  });

  // 渲染进程崩了自动拉起一次，避免玩家看到白屏
  win.webContents.on('render-process-gone', () => {
    if (reloadedOnce || !win || win.isDestroyed()) return;
    reloadedOnce = true;
    setTimeout(() => { if (win && !win.isDestroyed()) win.reload(); }, 600);
  });

  win.on('closed', () => { win = null; });
}

/* ---------- 本地资源协议 ---------- */
function registerProtocol() {
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.json': 'application/json; charset=utf-8',
    '.woff2': 'font/woff2'
  };

  protocol.handle('app', async (req) => {
    let p = '/index.html';
    try {
      const u = new URL(req.url);
      p = decodeURIComponent(u.pathname) || '/index.html';
    } catch (_) { /* 保持默认首页 */ }
    const base = path.join(ROOT, 'app');
    const target = path.normalize(path.join(base, p));
    if (!target.startsWith(base)) {
      return new Response('forbidden', { status: 403 });
    }
    const ext = path.extname(target).toLowerCase();
    const headers = {
      'content-type': types[ext] || 'application/octet-stream',
      // 素材在包内不会变，允许长缓存：首屏 264 张立绘不必每次重新解码
      'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=604800, immutable'
    };
    try {
      const buf = await fsp.readFile(target);
      return new Response(new Uint8Array(buf), { status: 200, headers });
    } catch (_) {
      return new Response('not found', { status: 404 });
    }
  });
}

/* ---------- 存档导出（直接写入系统下载目录，不弹对话框） ---------- */
function uniquePath(dir, name) {
  const ext = path.extname(name);
  const base = path.basename(name, ext);
  let p = path.join(dir, name);
  let i = 1;
  while (true) {
    try {
      require('fs').accessSync(p);
      p = path.join(dir, base + '-' + i + ext);
      i++;
    } catch (_) {
      return p;
    }
  }
}

function registerIpc() {
  ipcMain.on('duel:log', (_e, text) => { writeLog(text); });
  ipcMain.handle('duel:open-log', async () => {
    try {
      const dir = path.join(app.getPath('userData'), 'logs');
      fs.mkdirSync(dir, { recursive: true });
      await shell.openPath(dir);
      return { ok: true, path: dir };
    } catch (err) {
      return { ok: false, error: String(err && err.message ? err.message : err) };
    }
  });
  ipcMain.handle('duel:save-file', async (_e, payload) => {
    const name = String((payload && payload.name) || 'save.json').replace(/[\\/:*?"<>|]/g, '_');
    const text = String((payload && payload.text) || '');
    try {
      const dir = app.getPath('downloads');
      const target = uniquePath(dir, name);
      await fsp.writeFile(target, text, 'utf8');
      return { ok: true, path: target };
    } catch (err) {
      return { ok: false, error: String(err && err.message ? err.message : err) };
    }
  });

  ipcMain.handle('duel:open-external', async (_e, url) => {
    if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
      await shell.openExternal(url);
      return true;
    }
    return false;
  });
}

/* ---------- 生命周期 ---------- */
process.on('uncaughtException', (err) => {
  try {
    dialog.showErrorBox('诡秘对抗赛 启动异常', String(err && err.stack ? err.stack : err));
  } catch (_) { /* 无法弹窗时静默退出 */ }
  app.quit();
});

process.on('uncaughtException', (e) => { writeLog('MAIN ' + (e && e.stack ? e.stack : e)); });
process.on('unhandledRejection', (e) => { writeLog('MAIN-REJECT ' + (e && e.stack ? e.stack : e)); });

const gotLock = app.requestSingleInstanceLock();if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win && !HIDDEN) {
      if (win.isMinimized()) win.restore();
      win.show();
      win.focus();
    }
  });

  app.whenReady().then(() => {
    registerProtocol();
    registerIpc();

    // 游戏不需要摄像头、麦克风、通知等权限，一律拒绝
    session.defaultSession.setPermissionRequestHandler((_wc, _permission, cb) => cb(false));

    createWindow();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
}

app.on('window-all-closed', () => { app.quit(); });
