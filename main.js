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
  const def = { width: 1920, height: 1080, x: undefined, y: undefined, maximized: false };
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
  if (SHOT_ARG) return;
  if (!win || win.isDestroyed()) return;
  clearTimeout(pendingSave);
  pendingSave = setTimeout(() => {
    if (!win || win.isDestroyed()) return;
    const b = win.isMaximized() || win.isFullScreen() ? (win.__normal || win.getNormalBounds()) : win.getBounds();
    const data = { x: b.x, y: b.y, width: b.width, height: b.height, maximized: win.isMaximized() };
    fsp.writeFile(stateFile(), JSON.stringify(data)).catch(() => {});
  }, 400);
}

/* --shot：开发截图。窗口放到屏幕外，静音，逐屏抓图后退出 */
async function runShots(dirName) {
  const outDir = path.join(ROOT, dirName);
  fs.mkdirSync(outDir, { recursive: true });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const ev = (code) => win.webContents.executeJavaScript(code, true);
  const snap = async (name) => {
    const img = await win.webContents.capturePage();
    fs.writeFileSync(path.join(outDir, name + '.png'), img.toPNG());
  };
  const click = async (sel) => {
    const ok = await ev(`(function(){var e=document.querySelector(${JSON.stringify(sel)}); if(!e) return false; e.click(); return true;})()`);
    if (!ok) writeLog('SHOT missing ' + sel);
    return ok;
  };

  win.setPosition(-4000, 40);
  win.showInactive();
  await sleep(2400);
  win.setBounds({ x: -4000, y: 40, width: 1000, height: 600 });
  await sleep(1600);
  await snap('00-hub-small');
  win.setBounds({ x: -4000, y: 40, width: 1920, height: 1080 });
  await sleep(1600);
  await snap('01-hub');

  await click('[data-act="uiSettings"]');
  await sleep(700);
  await snap('02-settings');
  // 设置页底部：战斗特效 / 打击顿帧 / 低配这几行在这里
  await ev(`(function(){
    try{
      var els = document.querySelectorAll('div');
      var n = 0;
      for(var i=0;i<els.length;i++){
        var e = els[i];
        if(e.scrollHeight > e.clientHeight + 40 && e.clientHeight > 220){ e.scrollTop = e.scrollHeight; n++; }
      }
      return 'scrolled=' + n;
    }catch(err){ return 'ERR ' + err.message; }
  })()`).then((r) => writeLog('SHOT settings-bottom ' + r));
  await sleep(500);
  await snap('02b-settings-bottom');
  await click('[data-act="uiClose"]');
  await sleep(500);

  await click('[data-act="toSaves"]');
  await sleep(700);
  await snap('03-saves');


  await click('.slot[data-act="openSlot"]');
  await sleep(800);
  await snap('04-modes');

  await click('[data-act="toTroops"]');
  await sleep(700);
  await snap('05-troops');
  await click('[data-act="ladInfo"]');
  await sleep(700);
  await snap('05b-unitinfo');
  await click('[data-act="uiClose"]');
  await sleep(400);
  await click('[data-act="toGrowth"]');
  await sleep(700);
  await snap('04b-growth');
  await click('[data-act="toHub"]');
  await sleep(500);
  await click('[data-act="back"]');
  await sleep(500);

  await click('[data-act="toTrain"]');
  await sleep(2800);
  await snap('06-battle');
  await sleep(5200);
  await snap('07-battle-mid');

  // 小窗（1366×768 笔记本 125% 缩放时差不多就是这个尺寸）复查一遍
  win.setBounds({ x: -4000, y: 40, width: 1000, height: 600 });
  await sleep(2500);
  await snap('08-small-battle');

  // 动作演示：直接开一局带兵的对局，快进到接战并强制若干单位出招，抓动作中段
  win.setBounds({ x: -4000, y: 40, width: 1920, height: 1080 });
  await sleep(600);
  await ev(`(function(){
    try{
      markTut();
      var tb = document.getElementById('tutBox'); if(tb) tb.remove();
      var cfg = baseCfg();
      Object.assign(cfg, {mode:'rank', enemyTier:6, enemyIncome:12, baseHp:99999, aiPace:0.6, aiSmart:.5, aiStyle:'swarm', title:'动作演示'});
      startBattle(cfg);
      var b = state.battle;
      b.gold.left = 9999; b.gold.right = 9999;
      for(var i=0;i<6;i++){ b.build('left', cfg.pathId, 9-i); b.build('right', cfg.enemyPath, 9-i); }
      for(var k=0;k<60*16;k++) b.update(1/60);
      var arr = b.units.filter(function(u){ return !u.dead; });
      arr.slice(0, 10).forEach(function(u, i){
        b.performAct(u, i % 2 ? 'skill' : 'atk');
        if(u.act){ u.act.d = 2.4; u.act.t = 1.35; }   // 把动作拉长并停在挥出中段，便于截到分件姿态
      });
      b.update(1/60);
      return arr.length;
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT action units=' + r));
  await sleep(260);
  await snap('09-action');

  // 动作三段对比：同一批单位分别停在「蓄力 / 挥出 / 收势」，检查上身分件与弧光
  await ev(`(function(){
    try{
      markTut();
      var tb = document.getElementById('tutBox'); if(tb) tb.remove();
      var cfg = baseCfg();
      Object.assign(cfg, {mode:'train', enemyTier:8, enemyIncome:0, baseHp:99999, aiPace:999, aiSmart:0, aiStyle:'steady', title:'动作三段'});
      startBattle(cfg);
      var b = state.battle;
      b.units.length = 0;
      // 三列：蓄力 / 挥出 / 收势；三行：高、中、低序列，全部用近战途径，动作幅度最能看出来
      var stops = [0.12, 0.52, 0.86];
      var seqs = [9, 6, 3];
      for(var i=0;i<9;i++){
        var sq = seqs[i % 3];
        var u = b.spawn('left', 'monster', sq);
        u.x = 300 + i*130; u.y = 320 + (i%3)*95;
        u.atkTimer = 999; u.spd = 0;
        b.performAct(u, i % 2 ? 'skill' : 'atk');
        if(u.act){
          var p = stops[Math.floor(i/3) % 3];
          u.act.d = 4.0; u.act.t = u.act.d * p;
        }
      }
      b.update(1/60);
      return b.units.length;
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT swing poses=' + r));
  await sleep(320);
  await snap('09d-swing');

  // 动作姿态对照表：同一兵种在 7 个时间点的姿态并排放大，用于核对"蓄力—挥出—收势"是不是真的拉得开
  await ev(`(function(){
    try{
      var cv = document.createElement('canvas');
      cv.width = 1440; cv.height = 700;
      cv.style.cssText = 'position:fixed;left:0;top:0;width:1440px;height:700px;z-index:99999;background:#0c0b14';
      cv.id = 'shotOverlay';
      document.body.appendChild(cv);
      var c = cv.getContext('2d');
      c.fillStyle = '#0c0b14'; c.fillRect(0,0,1440,700);
      c.font = '13px sans-serif'; c.fillStyle = '#cfc6ae';
      var b = new Battle(Object.assign(baseCfg(), {mode:'train', title:'proof', isUnlocked:function(){ return true; }}));
      b.units.length = 0;
      var stops = [0.0, 0.12, 0.30, 0.44, 0.58, 0.78, 0.95];
      var rows = [['diviner', 9, '占卜家 序列9 · 点射'], ['monster', 9, '异形 序列9 · 扑击']];
      rows.forEach(function(r, ri){
        c.fillStyle = '#cfc6ae';
        c.fillText(r[2], 18, 24 + ri*350);
        stops.forEach(function(p, i){
          var u = b.spawn('left', r[0], r[1]);
          u.x = 110 + i*196; u.y = 250 + ri*350;
          u.sizeMul = 1.7; u.atkTimer = 999; u.spd = 0; u.noBadge = true; u.noRing = false;
          b.performAct(u, 'atk');
          if(u.act){ u.act.d = 1.0; u.act.t = p; }
          c.save();
          drawUnitNew(c, u, 0.5);
          c.restore();
          c.fillStyle = 'rgba(207,198,174,.55)'; c.font = '11px sans-serif';
          c.fillText('p=' + p.toFixed(2), 74 + i*196, 300 + ri*350);
        });
      });
      return 'ok';
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT act proof=' + r));
  await sleep(300);
  await snap('09e-act-proof');
  await ev(`(function(){ var cv = document.getElementById('shotOverlay'); if (cv) cv.remove(); return 'cleaned'; })()`);

  // 曲线差异对照：8 条不同途径的同一序列，全部停在各自曲线的同一个进度 p=0.50
  await ev(`(function(){
    try{
      var cv = document.createElement('canvas');
      cv.width = 1440; cv.height = 560;
      cv.style.cssText = 'position:fixed;left:0;top:0;width:1440px;height:560px;z-index:99999;background:#0c0b14';
      cv.id = 'shotOverlay';
      document.body.appendChild(cv);
      var c = cv.getContext('2d');
      c.fillStyle = '#0c0b14'; c.fillRect(0,0,1440,560);
      c.font = '13px sans-serif'; c.fillStyle = '#cfc6ae';
      c.fillText('八条途径 · 同为序列 5 · 全部停在各自曲线的 p=0.50', 18, 24);
      var b = new Battle(Object.assign(baseCfg(), {mode:'train', title:'curve', isUnlocked:function(){ return true; }}));
      b.units.length = 0;
      var paths = Object.keys(ACT_TABLE).slice(0, 8);
      paths.forEach(function(pid, i){
        var u = b.spawn('left', pid, 5);
        u.x = 95 + i*165; u.y = 470; u.sizeMul = 1.7;
        u.atkTimer = 999; u.spd = 0; u.noBadge = true;
        b.performAct(u, 'atk');
        if(u.act){ u.act.d = 1.0; u.act.t = 0.5; }
        drawUnitNew(c, u, 0.5);
        c.fillStyle = 'rgba(207,198,174,.62)'; c.font = '10px sans-serif';
        c.fillText(pid, 68 + i*165, 512);
        c.fillStyle = 'rgba(207,198,174,.40)';
        c.fillText(u.act ? u.act.prof.n : '-', 68 + i*165, 526);
      });
      return paths.length;
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT act curves=' + r));
  await sleep(300);
  await snap('09f-act-curves');
  await ev(`(function(){ var cv = document.getElementById('shotOverlay'); if (cv) cv.remove(); return 'cleaned'; })()`);

  // 二十二途径核心图鉴：两排 11 个，检查形状差异
  await ev(`(function(){
    try{
      if (!window.__corePreview) return 'no api';
      var cv = document.createElement('canvas');
      cv.width = 1440; cv.height = 900;
      cv.style.cssText = 'position:fixed;left:0;top:0;width:1440px;height:900px;z-index:99999;background:#0c0b14';
      cv.id = 'shotOverlay';
      document.body.appendChild(cv);
      var c = cv.getContext('2d');
      c.fillStyle = '#0c0b14'; c.fillRect(0, 0, 1440, 900);
      c.font = '15px sans-serif'; c.fillStyle = '#cfc6ae';
      c.fillText('二十二条途径 · 各一座核心（塔 / 拱门 / 尖锥 / 方碑 · 骨架与徽记各不相同）', 22, 30);
      var list = window.__coreLook();
      list.forEach(function(it, i){
        var dn = Math.floor(i / 11), row = i % 11;
        var x = 76 + row * 128, y = 350 + dn * 400;
        window.__corePreview(c, it.id, x, y, 0.78, 1.4);
        c.textAlign = 'center';
        c.fillStyle = 'rgba(232,224,204,.90)'; c.font = '12px sans-serif';
        c.fillText(it.n, x, y + 22);
        c.fillStyle = 'rgba(207,198,174,.34)'; c.font = '9px sans-serif';
        c.fillText(it.a + ' / ' + it.s, x, y + 36);
        c.textAlign = 'left';
      });
      return list.length;
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT cores=' + r));
  await sleep(320);
  await snap('15-cores');
  await ev(`(function(){ var cv = document.getElementById('shotOverlay'); if (cv) cv.remove(); return 'cleaned'; })()`);

  // 双方核心并排：我方占卜家（塔/星盘）对敌方战士（尖锥/巨剑），敌方多一圈碎环
  await ev(`(function(){
    try{
      if (!window.__corePreview) return 'no api';
      var cv = document.createElement('canvas');
      cv.width = 1440; cv.height = 900;
      cv.style.cssText = 'position:fixed;left:0;top:0;width:1440px;height:900px;z-index:99999;background:#0c0b14';
      cv.id = 'shotOverlay';
      document.body.appendChild(cv);
      var c = cv.getContext('2d');
      c.fillStyle = '#0c0b14'; c.fillRect(0, 0, 1440, 900);
      c.font = '15px sans-serif'; c.fillStyle = '#cfc6ae';
      c.fillText('同一张地图上的两座核心：左侧我方（金）· 右侧敌方（红，多一圈碎环）', 22, 34);
      window.__corePreview(c, 'diviner', 470, 740, 1.75, 1.4, false, 'gold');
      window.__corePreview(c, 'warrior', 990, 740, 1.75, 1.4, true, 'red');
      c.textAlign = 'center';
      c.fillStyle = 'rgba(232,224,204,.90)'; c.font = '14px sans-serif';
      c.fillText('占卜家 · 塔 / 星盘', 470, 792);
      c.fillStyle = 'rgba(220,168,160,.90)';
      c.fillText('战士 · 尖锥 / 巨剑', 990, 792);
      c.textAlign = 'left';
      c.fillStyle = 'rgba(207,198,174,.40)'; c.font = '11px sans-serif';
      c.fillText('镜像对局双方同途径时，敌方核心会左右镜像并多一圈碎环，仍能一眼分开', 22, 866);
      return 'ok';
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT cores battle=' + r));
  await sleep(320);
  await snap('15b-cores-battle');
  await ev(`(function(){ var cv = document.getElementById('shotOverlay'); if (cv) cv.remove(); return 'cleaned'; })()`);

  // 序列特效阶梯：9/7/5/3/1 各一个并排，检查视觉层级是否拉得开
  await ev(`(function(){
    try{
      var cfg = baseCfg();
      Object.assign(cfg, {mode:'train', enemyTier:9, enemyIncome:0, baseHp:99999, aiPace:999, aiSmart:0, aiStyle:'steady', title:'序列阶梯'});
      startBattle(cfg);
      var b = state.battle;
      b.units.length = 0;
      [9,7,5,3,1].forEach(function(sq, i){
        var u = b.spawn('left', cfg.pathId, sq);
        u.x = 210 + i*160; u.y = 440;
      });
      for(var k=0;k<36;k++) b.update(1/60);
      b.zoom = 1; b.camX = 0; b.camY = 0;
      return 'n=' + b.units.length;
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT fx ' + r));
  await sleep(420);
  await snap('09b-fx-ladder');

  // 出生点堵塞复查：基地门口连造 12 个，跑 1.2 秒看看是否还会堆成一坨
  await ev(`(function(){
    try{
      var cfg = baseCfg();
      Object.assign(cfg, {mode:'rank', enemyTier:6, enemyIncome:0, baseHp:99999, aiPace:999, aiSmart:0, aiStyle:'steady', title:'出生点复查'});
      startBattle(cfg);
      var b = state.battle;
      b.units.length = 0;
      for(var i=0;i<12;i++) b.spawn('left', cfg.pathId, 1+(i%4));
      var foe = b.spawn('right', cfg.enemyPath, 3);
      foe.x = 1200; foe.spd = 0; foe.range = 900;
      for(var k=0;k<72;k++) b.update(1/60);
      b.zoom = 0.92; b.camX = 0; b.camY = 0;
      var near = b.units.filter(function(u){ return !u.dead && u.side==='left' && u.x < LEFT_BASE+150; }).length;
      return 'near=' + near + ' total=' + b.units.length;
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT spawn-jam ' + r));
  await sleep(380);
  await snap('09c-spawn-jam');

  // 双层混音实测：只有背景 vs 背景+战斗层，取多次采样的平均 RMS（单次采样会踩在鼓点间隙上）
  writeLog('SHOT audio kick=' + await ev('(function(){ try{ BGM.kick(); return "ok"; }catch(e){ return "ERR " + e.message; } })()'));
  writeLog('SHOT audio toMenu=' + await ev('(function(){ try{ BGM.setMood("menu"); return "ok"; }catch(e){ return "ERR " + e.message; } })()'));
  let pkBg = 0, sumBg = 0, nBg = 0;
  for(let i = 0; i < 20; i++){
    await sleep(160);
    const r = await ev('(function(){ try{ return [BGM.peak(), BGM.rms()]; }catch(e){ return [0,0]; } })()');
    if(r[0] > pkBg) pkBg = r[0];
    sumBg += r[1]; nBg++;
  }
  const rmsBg = sumBg / Math.max(1, nBg);
  writeLog('SHOT audio toBattle=' + await ev('(function(){ try{ BGM.setMood("battle"); return "ok"; }catch(e){ return "ERR " + e.message; } })()'));
  writeLog('SHOT audio setBtl=' + await ev('(function(){ try{ BGM.setBtlVol(0.38); return "ok"; }catch(e){ return "ERR " + e.message; } })()'));
  await sleep(900);
  writeLog('SHOT audio btlVol=' + await ev('(function(){ return BGM.getBtlVol(); })()'));
  writeLog('SHOT audio gains=' + JSON.stringify(await ev('(function(){ return BGM.gains(); })()')));
  let pkBt = 0, sumBt = 0, nBt = 0;
  for(let i = 0; i < 20; i++){
    await sleep(160);
    const r = await ev('(function(){ try{ return [BGM.peak(), BGM.rms()]; }catch(e){ return [0,0]; } })()');
    if(r[0] > pkBt) pkBt = r[0];
    sumBt += r[1]; nBt++;
  }
  const rmsBt = sumBt / Math.max(1, nBt);
  writeLog('SHOT audio bg pk=' + Number(pkBg).toFixed(4) + ' avgRms=' + rmsBg.toFixed(4) +
           ' | battle pk=' + Number(pkBt).toFixed(4) + ' avgRms=' + rmsBt.toFixed(4) +
           ' | ratio=' + (rmsBg > 0 ? (rmsBt / rmsBg).toFixed(2) : 'n/a'));
  await ev('(function(){ try{ BGM.setMood("menu"); return "ok"; }catch(e){ return "ERR"; } })()');

  // 无尽波次面板：推平一波后应停下等玩家选择
  await ev(`(function(){
    try{
      var cfg = baseCfg();
      Object.assign(cfg, {mode:'endless', enemyTier:8, enemyIncome:10, baseHp:5000, aiPace:1.1, aiSmart:.5, aiStyle:'swarm', title:'无尽试炼'});
      if(!state.save){ state.save = newSave(cfg.pathId); }
      state.save.known[cfg.pathId] = [0,1,2,3,4,5,6,7,8,9];
      startBattle(cfg);
      var b = state.battle;
      b.gold.left = 9999;
      for(var i=0;i<3;i++) b.build('left', cfg.pathId, 9-i);
      for(var k=0;k<60*5;k++) b.update(1/60);
      b.hp.right = 0; b.update(1/60);
      return 'hold=' + b.waveHold + ' wave=' + b.wave;
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT wave ' + r));
  await sleep(700);
  await snap('10-wave');

  // 音量面板
  await ev(`(function(){
    try{
      closeModal();
      if(state.battle){ state.battle.waveHold = false; state.battle.paused = false; state.battle.over = true; }
      openVolPanel();
      return 'ok';
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT vol ' + r));
  await sleep(700);
  await snap('11-volume');

  // 无尽模式兵种池：只摆出已解锁序列
  await ev(`(function(){
    try{
      closeModal();
      var cfg = baseCfg();
      Object.assign(cfg, {mode:'endless', enemyTier:8, enemyIncome:10, baseHp:5000, aiPace:1.1, aiSmart:.5, aiStyle:'swarm', title:'无尽试炼'});
      cfg.isUnlocked = function(p, seq){ return seq === 9; };
      if(!state.save){ state.save = newSave(cfg.pathId); }
      state.save.known[cfg.pathId] = [0,1,2,3,4,5,6,7,8,9];
      startBattle(cfg);
      var b = state.battle;
      b.gold.left = 9999;
      for(var k=0;k<30;k++) b.update(1/60);
      return 'cards=' + (b.cardEls||[]).length;
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT edock ' + r));
  await sleep(800);
  await snap('12-endless-dock');

  // 无尽中途退出：按波次结算
  await ev(`(function(){
    try{ openQuitConfirm(); return 'ok'; }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT quit ' + r));
  await sleep(600);
  await snap('13-quit');
  // 局外成长：真跑一次结算，确认面板出现「非凡经验」并写进存档
  await ev(`(function(){
    try{
      closeModal();
      const b = state.battle;
      if(!b) return 'no battle';
      const s = curSave();
      const before = metaOf(s).lv;
      window.onBattleEnd(true, b);
      const m = metaOf(s);
      return 'lv=' + before + '->' + m.lv + ' exp=' + m.exp + ' pts=' + m.pts + ' kills=' + (b.kills.left||0) + ' wave=' + (b.wave||1);
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('SHOT meta result ' + r));
  await sleep(1200);
  await snap('13a-result');

  // 背景音乐：确认真的在排音与发声（峰值 > 0 说明合成链路通）
  await ev(`(function(){
    try{ closeModal(); BGM.setVol(0.8); BGM.kick(); return 'started=' + BGM.isStarted() + ' track=' + BGM.name(); }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('AUDIO kick ' + r));
  await sleep(1400);
  await ev(`(function(){ try{ return 'warm=' + BGM.peak().toFixed(4); }catch(e){ return 'ERR'; } })()`)
    .then((r) => writeLog('AUDIO warm ' + r));
  await sleep(1500);
  await ev(`(function(){ try{ return 'peak=' + BGM.peak().toFixed(4); }catch(e){ return 'ERR'; } })()`)
    .then((r) => writeLog('AUDIO t1 ' + r));
  await ev(`(function(){
    try{
      var ids = BGM.tracks().map(function(t){ return t.id; });
      var i = ids.indexOf('clash');
      BGM.setTrack(i);
      return 'battle=' + BGM.name() + ' idx=' + i;
    }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('AUDIO switch ' + r));
  await sleep(2800);
  await ev(`(function(){ try{ return 'peak=' + BGM.peak().toFixed(4) + ' name=' + BGM.name(); }catch(e){ return 'ERR'; } })()`)
    .then((r) => writeLog('AUDIO t2 ' + r));

  // 原创曲（内嵌音频）单独验一次
  await ev(`(function(){ try{ BGM.setTrack(0); return 'own=' + BGM.name(); }catch(e){ return 'ERR'; } })()`)
    .then((r) => writeLog('AUDIO own ' + r));
  await sleep(2600);
  await ev(`(function(){ try{ return 'peak=' + BGM.peak().toFixed(4) + ' t=' + BGM.ownTime().toFixed(2) + ' paused=' + BGM.ownPaused(); }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); } })()`)
    .then((r) => writeLog('AUDIO t3 ' + r));

  // 设置页：曲目下拉与本地音乐入口
  await ev(`(function(){ try{ openSettings(); return 'ok'; }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); } })()`)
    .then((r) => writeLog('SHOT settings ' + r));
  await sleep(600);
  await snap('14-bgm-settings');

  // 选途径界面：22 张卡各带一枚圣徽（放在最后，避免清空存档影响前面的战斗截图）
  await ev(`(function(){ try{ closeModal(); return 'ok'; }catch(e){ return 'ERR ' + e.message; } })()`);
  await sleep(700);
  await click('[data-act="toSaves"]');
  await sleep(800);
  await click('[data-act="newSlot"]');
  await sleep(1000);
  await snap('03b-pathway-sigils');

  // 还原测试改动的音乐设置，别污染用户自己的配置
  await ev(`(function(){
    try{ closeModal(); BGM.setTrack(0); BGM.setManual(false); BGM.setVol(0.42); return 'reset ' + BGM.name(); }catch(e){ return 'ERR ' + e.message + ' @' + String(e.stack||'').split(String.fromCharCode(10)).slice(1,3).join(' | '); }
  })()`).then((r) => writeLog('AUDIO restore ' + r));

  win.hide();
  app.quit();
}

/* ---------- 窗口 ---------- */
/* --hidden：后台静默启动（自动化测试用），不占桌面、不进任务栏 */
const HIDDEN = process.argv.indexOf('--hidden') >= 0 || process.env.DUEL_HIDDEN === '1';
const SHOT_ARG = process.argv.find((a) => a.startsWith('--shot')) || '';
function createWindow() {
  const st = SHOT_ARG ? { width: 1440, height: 900 } : restoreState();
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

  // --selftest：隐藏启动并直接跑内置自检，结果写进 renderer.log
  const hash = process.argv.indexOf('--selftest') >= 0 ? '#selftest' : '';
  win.loadURL('app://local/index.html' + hash);

  // --shot：开发用截图，窗口挪到屏幕外，不干扰桌面，也不出声
  const shotArg = SHOT_ARG;
  if (shotArg) {
    win.webContents.setAudioMuted(true);
    win.webContents.once('did-finish-load', () => { runShots(shotArg.split('=')[1] || 'shots').catch(() => app.quit()); });
  }

  // --quick：开发用单视图快照（menu / hub / growth / battle），一轮几秒
  const QUICK = (process.argv.find((a) => a.startsWith('--quick=')) || '').split('=')[1] || '';
  if (QUICK) {
    win.webContents.setAudioMuted(true);
    // 隐藏窗口不会产生新的合成帧，capturePage 会拿到旧画面；挪到屏幕外并显示
    win.setBounds({ x: -4000, y: 0, width: 1440, height: 900 });
    win.showInactive();
    win.webContents.once('did-finish-load', async () => {
      try {
        await new Promise((r) => setTimeout(r, 1100));
        const map = {
          menu: "state.view='menu'; render(); return 'menu';",
          hub: "go('hub'); return 'hub';",
          growth: "go('growth'); return 'growth';",
          battle: "startTrain(); var b = state.battle; if(!b) return 'noB'; var p = (curSave()||{}).pathId || 'diviner'; for(var i=0;i<6;i++){ b.spawn('left',p,9-i); b.spawn('right',p,9-i); } for(var k=0;k<110;k++){ try{ b.update(1/60); }catch(e){} } return 'n=' + b.units.length + ' t=' + Math.round(b.t*10)/10;",
        };
        // --scene=N：把战斗切换到第 N 套战场（0..9），用于逐张验收场景底图
        const sceneArg = (process.argv.find((a) => a.startsWith('--scene=')) || '').split('=')[1];
        if (sceneArg != null && sceneArg !== '') {
          map.battle = "startTrain(); state.battle.scene = SCN_OF({mode:'story', stage:" + (parseInt(sceneArg, 10) || 0)
            + "}); state.battle.bg = state.battle.makeBg(); " + map.battle.replace(/^startTrain\(\); /, '');
        }
        // 场景底图是异步解码的，等它就绪再进战斗，否则截到的是程序化天空
        await win.webContents.executeJavaScript("(window.__SCNREADY || Promise.resolve()).then(function(){ return 1; })");
        const st = map[QUICK] || map.menu;
        const src = "(function(){ try{"
          + " if(!state.slots || !state.slots.length){ state.slots=[newSave('diviner')]; state.slotIdx=0; saveAll(state.slots); }"
          + " if(state.slotIdx<0) state.slotIdx=0;"
          + " return (function(){ " + st + " })();"
          + " }catch(e){ return 'ERR ' + e.message; } })()";
        const r = await win.webContents.executeJavaScript(src);
        const diag = await win.webContents.executeJavaScript(
          "(function(){ const a=document.getElementById('app'); return 'view=' + state.view + ' len=' + (a?a.innerHTML.length:0) + ' cls=' + (a?a.firstElementChild?('' + a.firstElementChild.className):'-':'-'); })()"
        );
        writeLog('QUICK ' + QUICK + ' -> ' + r + ' | ' + diag);
        const FILM = parseInt((process.argv.find((a) => a.startsWith('--film=')) || '').split('=')[1], 10) || 0;
        const WARM = parseInt((process.argv.find((a) => a.startsWith('--warm=')) || '').split('=')[1], 10) || (QUICK === 'battle' ? 2800 : 1500);
        await new Promise((r2) => setTimeout(r2, WARM));
        const base = path.join(ROOT, 'shots', 'quick-' + QUICK + (sceneArg ? '-s' + sceneArg : ''));
        fs.mkdirSync(path.dirname(base), { recursive: true });
        if (FILM > 0) {
          if (process.argv.indexOf('--probe=1') >= 0) {
            const du = await win.webContents.executeJavaScript("(function(){ try{\n  var c = document.createElement('canvas'); c.width = 900; c.height = 320;\n  var x = c.getContext('2d');\n  x.fillStyle = '#12161d'; x.fillRect(0, 0, 900, 320);\n  var archs = ['melee','tank','ranged','mage','support','assassin'];\n  for(var i = 0; i < archs.length; i++){\n    x.save();\n    x.translate(80 + i * 145, 250);\n    x.scale(1.5, 1.5);\n    drawWeapon(x, { arch: archs[i], color: '#a06fe0',\n      act: { t: 0.13, d: 0.36, wind: 0.30, strike: 0.58 } }, 52);\n    x.restore();\n    x.fillStyle = '#cfc6b4'; x.font = '13px sans-serif';\n    x.fillText(archs[i], 46 + i * 145, 300);\n  }\n  return c.toDataURL('image/png');\n}catch(e){ return 'E ' + e.message; } })()");
            if (typeof du === 'string' && du.indexOf('data:image') === 0) {
              fs.writeFileSync(path.join(ROOT, 'shots', 'probe-weapon.png'),
                Buffer.from(du.split(',')[1], 'base64'));
              writeLog('PROBE weapon ok');
            } else {
              writeLog('PROBE ' + du);
            }
          }
          if (process.argv.indexOf('--pose=1') >= 0) {
            const pr = await win.webContents.executeJavaScript("(function(){ try{\n  var b = state.battle; if(!b) return 'nob';\n  b.paused = true;\n  var us = b.units.filter(function(u){ return !u.dead && u.side === 'left'; }).slice(0, 5);\n  var ph = [0.16, 0.30, 0.42, 0.55, 0.70];\n  us.forEach(function(u, i){\n    u.x = 360 + i * 132; u.y = 420 + (i % 2) * 46; u.laneY = u.y;\n    try { b.performAct(u, 'atk'); } catch(e) {}\n    if(u.act) u.act.t = u.act.d * ph[i];\n    u.hp = u.maxHp * 0.74;\n  });\n  b.freeCam = true; b.zoom = 2.25;\n  b.camX = 360 - (VW / b.zoom) * 0.02; b.camY = Math.max(0, 430 - (622 / b.zoom) * 0.52);\n  if(state.ctx) b.render(state.ctx, state.cw, state.ch, state.dpr);\n  updateHud(b);\n  return 'pose n=' + us.length;\n}catch(e){ return 'E ' + e.message; } })()");
            writeLog('POSE ' + pr);
            await new Promise((r4) => setTimeout(r4, 260));
          }
          for (let i = 0; i < FILM; i++) {
            await win.webContents.executeJavaScript("(function(){ try{ var b=state.battle; if(!b) return 0; for(var k=0;k<4;k++) b.update(1/60); if(state.ctx) b.render(state.ctx, state.cw, state.ch, state.dpr); updateHud(b); return 1; }catch(e){ return 'E '+e.message; } })()");
            const im2 = await win.webContents.capturePage();
            fs.writeFileSync(base + '-film' + i + '.png', im2.toPNG());
            await new Promise((r3) => setTimeout(r3, 60));
          }
          writeLog('QUICK film ' + FILM + ' saved');
        } else {
          const img = await win.webContents.capturePage();
          fs.writeFileSync(base + '.png', img.toPNG());
          writeLog('QUICK saved ' + QUICK);
        }
      } catch (e) {
        writeLog('QUICK ERR ' + e.message);
      }
      app.quit();
    });
  }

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

  /* 界面缩放：普通 invoke，成功返回 true */
  ipcMain.handle('duel:set-zoom', async (_e, z) => {
    try {
      const f = Math.min(1.5, Math.max(0.75, Number(z) || 1));
      win.webContents.setZoomFactor(f);
      return true;
    } catch (err) { return false; }
  });

  /* 全屏走原生窗口切换：网页 Fullscreen API 在打包后的 Electron 里常被静默拒绝，
     直接调 win.setFullScreen 与 F11 同一条路径，按钮和快捷键行为一致。 */
  ipcMain.handle('duel:toggle-fullscreen', async () => {
    try {
      if (win && !win.isDestroyed()) {
        win.setFullScreen(!win.isFullScreen());
        return win.isFullScreen();
      }
      return false;
    } catch (err) { return false; }
  });
  ipcMain.handle('duel:fullscreen-state', async () => {
    try { return !!(win && !win.isDestroyed() && win.isFullScreen()); } catch (err) { return false; }
  });

  /* 一键诊断：把日志、存档、版本与系统信息并成一份 txt，落到下载目录 */
  ipcMain.handle('duel:diagnostics', async (_e, payload) => {
    try {
      const dir = app.getPath('downloads');
      const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      const target = uniquePath(dir, '诡秘对抗赛诊断_' + stamp + '.txt');
      const logDir = path.join(app.getPath('userData'), 'logs');
      let logs = '';
      for (const f of ['renderer.1.log', 'renderer.log']) {
        try { logs += '\n===== ' + f + ' =====\n' + fs.readFileSync(path.join(logDir, f), 'utf8'); } catch (err) {}
      }
      const head = [
        '诡秘对抗赛 诊断报告',
        '时间：' + new Date().toString(),
        '版本：' + (payload && payload.ver ? payload.ver : app.getVersion()),
        '平台：' + process.platform + ' ' + process.arch + ' / Electron ' + process.versions.electron,
        '系统：' + require('os').release() + ' 内存 ' + Math.round(require('os').totalmem() / 1073741824) + ' GB',
        '缩放：' + (payload && payload.zoom ? payload.zoom : 1),
        '存档：' + (payload && payload.saves ? String(payload.saves).length : 0) + ' 字节'
      ].join('\n');
      const body = head + '\n\n===== 存档快照 =====\n' + String((payload && payload.saves) || '(空)') + '\n' + logs;
      await fsp.writeFile(target, body, 'utf8');
      shell.showItemInFolder(target);
      return { ok: true, path: target };
    } catch (err) {
      return { ok: false, error: String(err && err.message ? err.message : err) };
    }
  });

  /* 局域网联机：TCP 直连，房间码即 IP:端口 */
  const lan = require('./lan');
  ipcMain.handle('duel:lan-host', async (_e, port) => lan.host(Number(port) || 41337));
  ipcMain.handle('duel:lan-join', async (_e, opt) => lan.join({ host: String(opt && opt.host), port: Number(opt && opt.port) || 41337, ch: String((opt && opt.ch) || 'peer') }));
  /* 公网中继：双方都连中继，按房间码配对 */
  ipcMain.handle('duel:lan-relay-host', async (_e, opt) => lan.relayHost({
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
  }));
  ipcMain.handle('duel:lan-code', async () => lan.newRoomCode(6));
  ipcMain.handle('duel:lan-send', async (_e, payload) => lan.send(payload && payload.msg, String((payload && payload.ch) || 'peer')));
  ipcMain.handle('duel:lan-poll', async () => lan.poll());
  ipcMain.handle('duel:lan-close', async (_e, ch) => {
    if (ch) { lan.closeChan(String(ch)); return true; }
    lan.close();
    return true;
  });
  ipcMain.handle('duel:lan-ip', async () => lan.lanIp());

  /* 自动更新检查：向 GitHub 取最新 tag，与当前版本比较 */
  ipcMain.handle('duel:check-update', async (_e, cur) => {
    const https = require('https');
    const cmp = (a, b) => {
      const pa = String(a).split('.').map((x) => parseInt(x, 10) || 0);
      const pb = String(b).split('.').map((x) => parseInt(x, 10) || 0);
      for (let i = 0; i < 3; i++) {
        if ((pa[i] || 0) > (pb[i] || 0)) return 1;
        if ((pa[i] || 0) < (pb[i] || 0)) return -1;
      }
      return 0;
    };
    return await new Promise((resolve) => {
      const req = https.get(
        'https://api.github.com/repos/HYGH-MAX/mystery-duel/releases/latest',
        { headers: { 'User-Agent': 'mystery-duel', Accept: 'application/vnd.github+json' }, timeout: 9000 },
        (res) => {
          let body = '';
          res.on('data', (d) => { body += d; });
          res.on('end', () => {
            try {
              const j = JSON.parse(body);
              const tag = String(j.tag_name || '').replace(/^v/i, '');
              if (!tag) return resolve({ ok: false, error: 'no-release' });
              resolve({
                ok: true,
                latest: tag,
                url: String(j.html_url || ''),
                newer: cmp(tag, cur) > 0,
                notes: String(j.name || j.body || '').slice(0, 300)
              });
            } catch (err) {
              resolve({ ok: false, error: 'bad-json' });
            }
          });
        }
      );
      req.on('timeout', () => { req.destroy(); resolve({ ok: false, error: 'timeout' }); });
      req.on('error', (err) => resolve({ ok: false, error: String(err && err.message ? err.message : err) }));
    });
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
