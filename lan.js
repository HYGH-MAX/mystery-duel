// 局域网 / 公网中继的字节搬运层（零依赖，TCP + 行分隔 JSON）
// v2：支持两条独立通道 —— peer（对手，双向）与 cast（观战席，只下发）。
//     通道分开是为了：掉线只影响 peer，观战席能继续看；重连时重开 peer 不会踢掉观战。
const net = require('net');
const os = require('os');

const CHS = ['peer', 'cast'];

function mkChan(name) {
  return { name, sock: null, buf: '', queue: [], open: false };
}

let chans = { peer: mkChan('peer'), cast: mkChan('cast') };
let server = null;

function chan(ch) {
  return chans[ch === 'cast' ? 'cast' : 'peer'];
}

function push(name, obj) {
  const c = chans[name];
  if (!c) return;
  obj.ch = name;
  c.queue.push(obj);
  if (c.queue.length > 900) c.queue.splice(0, c.queue.length - 900);
}

function listenOn(name, socket) {
  const c = chans[name];
  socket.setNoDelay(true);
  socket.setKeepAlive(true, 30000);
  socket.setEncoding('utf8');
  c.sock = socket;
  c.buf = '';
  c.open = true;
  socket.on('data', (chunk) => {
    if (c.sock !== socket) return;
    c.buf += chunk;
    let i;
    while ((i = c.buf.indexOf('\n')) >= 0) {
      const line = c.buf.slice(0, i);
      c.buf = c.buf.slice(i + 1);
      if (!line.trim()) continue;
      try {
        const msg = JSON.parse(line);
        if (msg && typeof msg === 'object') push(name, msg);
      } catch (_) { /* 半包或脏数据，丢掉 */ }
    }
    if (c.buf.length > 2 * 1024 * 1024) c.buf = '';
  });
  socket.on('close', () => {
    if (c.sock !== socket) return;
    c.sock = null; c.open = false; c.buf = '';
    push(name, { t: 'link', on: false });
  });
  socket.on('error', (e) => {
    if (c.sock !== socket) return;
    push(name, { t: 'neterr', msg: String(e && e.message ? e.message : e) });
  });
  push(name, { t: 'link', on: true });
}

function lanIp() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const ni of nets[name] || []) {
      if (ni && ni.family === 'IPv4' && !ni.internal) return ni.address;
    }
  }
  return '127.0.0.1';
}

function closeChan(name) {
  const c = chans[name];
  if (!c) return;
  try { if (c.sock) c.sock.destroy(); } catch (_) {}
  c.sock = null; c.open = false; c.buf = '';
}

function close() {
  closeChan('peer');
  closeChan('cast');
  if (server) { try { server.close(); } catch (_) {} server = null; }
  chans = { peer: mkChan('peer'), cast: mkChan('cast') };
}

/* 局域网：开房后一直监听，对手掉线也不关，方便对方重连；观战席占第二个连接 */
function host(port) {
  closeChan('peer');
  closeChan('cast');
  if (server) { try { server.close(); } catch (_) {} server = null; }
  return new Promise((resolve) => {
    let done = false;
    const srv = net.createServer((c) => {
      if (!chans.peer.open) { listenOn('peer', c); return; }
      if (!chans.cast.open) { listenOn('cast', c); return; }
      try { c.destroy(); } catch (_) {}
    });
    srv.once('error', (e) => {
      if (done) return;
      done = true;
      resolve({ ok: false, error: String(e && e.message ? e.message : e) });
    });
    srv.listen(port || 41337, '0.0.0.0', () => {
      if (done) return;
      done = true;
      server = srv;
      const p = srv.address().port;
      resolve({ ok: true, port: p, ip: lanIp(), code: lanIp() + ':' + p });
    });
  });
}

function join(opt) {
  const name = opt && opt.ch === 'cast' ? 'cast' : 'peer';
  closeChan(name);
  return new Promise((resolve) => {
    let done = false;
    const s = net.connect({ host: opt.host, port: opt.port || 41337 }, () => {
      if (done) return;
      done = true;
      listenOn(name, s);
      resolve({ ok: true, ch: name });
    });
    s.setTimeout(6000, () => {
      if (done) return;
      done = true;
      try { s.destroy(); } catch (_) {}
      resolve({ ok: false, error: 'timeout' });
    });
    s.once('error', (e) => {
      if (done) return;
      done = true;
      resolve({ ok: false, error: String(e && e.message ? e.message : e) });
    });
  });
}

function send(msg, ch) {
  const c = chan(ch);
  if (!c.sock) return false;
  try { c.sock.write(JSON.stringify(msg) + '\n'); return true; } catch (_) { return false; }
}

function poll() {
  const out = chans.peer.queue.concat(chans.cast.queue);
  chans.peer.queue = [];
  chans.cast.queue = [];
  out.sort((a, b) => 0);   // 保持插入顺序（peer 在前、cast 在后，渲染层按 ch 分派）
  return { msgs: out, peer: chans.peer.open, cast: chans.cast.open };
}

/* ---------------- 公网中继：都主动连服务器，按房间码配对 ----------------
 * 观战席用「房间码 + S」单独占一个房间，避免挤掉对战配对。
 * 中继服务器因此完全不用改：它始终只做 1:1 对接。
 */
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function newRoomCode(n) {
  const len = n || 6;
  let out = '';
  for (let i = 0; i < len; i++) out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return out;
}

function castRoom(room) {
  return String(room || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 11) + 'S';
}

// role: 'host' | 'client'；ch: 'peer' | 'cast'
function relayOpen(opt, role, ch) {
  const name = ch === 'cast' ? 'cast' : 'peer';
  closeChan(name);
  return new Promise((resolve) => {
    const addr = String(opt.relay || '').trim();
    const port = Number(opt.port) || 41337;
    let room = String(opt.room || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    if (name === 'cast') room = castRoom(room);
    if (!addr || room.length < 4) { resolve({ ok: false, error: '中继地址或房间码不完整' }); return; }

    let done = false;
    let hs = '';
    let s = null;
    const settle = (r) => { if (done) return; done = true; resolve(r); };

    try {
      s = net.connect({ host: addr, port }, () => {
        try { s.write(JSON.stringify({ t: 'hello', room, role, ver: 2 }) + '\n'); } catch (_) {}
      });
    } catch (e) {
      settle({ ok: false, error: String(e && e.message ? e.message : e) });
      return;
    }
    s.setNoDelay(true);
    s.setKeepAlive(true, 30000);
    s.setEncoding('utf8');

    const timer = setTimeout(() => {
      settle({ ok: false, error: 'relay timeout' });
      try { s.destroy(); } catch (_) {}
    }, 12000);

    function onHandshake(chunk) {
      hs += chunk;
      let i;
      while ((i = hs.indexOf('\n')) >= 0) {
        const line = hs.slice(0, i);
        hs = hs.slice(i + 1);
        if (!line.trim()) continue;
        let m;
        try { m = JSON.parse(line); } catch (_) { continue; }

        if (m.t === 'waiting') {
          /* 挂上房间后不能再用握手超时销毁连接，否则主机等 12 秒房间就被静默关掉 */
          clearTimeout(timer);
          settle({ ok: true, room, waiting: true, relay: addr, port, ch: name });
          continue;
        }
        if (m.t === 'ready') {
          clearTimeout(timer);
          s.removeListener('data', onHandshake);
          hs = '';
          chans[name].sock = null;
          listenOn(name, s);
          // 握手期间可能还带着首包，交给 listenOn 之后补发
          settle({ ok: true, room, waiting: false, relay: addr, port, ch: name });
          return;
        }
        if (m.t === 'err') {
          clearTimeout(timer);
          if (done) {
            push(name, { t: 'neterr', msg: m.msg || 'relay error' });
            push(name, { t: 'link', on: false });
            try { s.destroy(); } catch (_) {}
          } else {
            settle({ ok: false, error: m.msg || 'relay error' });
            try { s.destroy(); } catch (_) {}
          }
          return;
        }
      }
    }
    s.on('data', onHandshake);
    s.once('error', (e) => {
      clearTimeout(timer);
      const msg = String(e && e.message ? e.message : e);
      if (done) push(name, { t: 'neterr', msg });
      else settle({ ok: false, error: msg });
    });
    s.once('close', () => {
      clearTimeout(timer);
      if (!chans[name].sock) settle({ ok: false, error: 'relay closed' });
    });
  });
}

module.exports = {
  host, join, send, poll, close, lanIp,
  closeChan, castRoom, newRoomCode,
  relayOpen,
  relayHost: (opt) => relayOpen(opt, 'host', opt && opt.ch === 'cast' ? 'cast' : 'peer'),
  relayJoin: (opt) => relayOpen(opt, 'client', opt && opt.ch === 'cast' ? 'cast' : 'peer')
};
