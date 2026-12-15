// 局域网直连（TCP + 行分隔 JSON），不依赖任何第三方库。
// 只负责搬字节：房间握手、消息收发、断线通知。对战逻辑仍由渲染进程决定。
const net = require('net');
const os = require('os');

let server = null;
let sock = null;
let queue = [];
let peerOn = false;
let buf = '';

function push(obj) {
  queue.push(obj);
  if (queue.length > 600) queue.splice(0, queue.length - 600);
}

function attach(socket) {
  sock = socket;
  sock.setNoDelay(true);
  sock.setEncoding('utf8');
  sock.on('data', (chunk) => {
    buf += chunk;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i);
      buf = buf.slice(i + 1);
      if (!line.trim()) continue;
      try {
        const msg = JSON.parse(line);
        if (msg && typeof msg === 'object') push(msg);
      } catch (_) { /* 忽略半包或脏数据 */ }
    }
    if (buf.length > 2 * 1024 * 1024) buf = '';
  });
  sock.on('close', () => { peerOn = false; sock = null; push({ t: 'peer', on: false }); });
  sock.on('error', (e) => { push({ t: 'neterr', msg: String(e && e.message ? e.message : e) }); });
  peerOn = true;
  push({ t: 'peer', on: true });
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

function close() {
  try { if (sock) sock.destroy(); } catch (_) {}
  sock = null; buf = ''; peerOn = false;
  if (server) {
    try { server.close(); } catch (_) {}
    server = null;
  }
}

function host(port) {
  close();
  return new Promise((resolve) => {
    let done = false;
    const srv = net.createServer((c) => {
      if (sock) { try { c.destroy(); } catch (_) {} return; }
      attach(c);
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
  close();
  return new Promise((resolve) => {
    let done = false;
    const s = net.connect({ host: opt.host, port: opt.port }, () => {
      if (done) return;
      done = true;
      attach(s);
      resolve({ ok: true });
    });
    s.setTimeout(6000, () => { if (!done) { done = true; try { s.destroy(); } catch (_) {} resolve({ ok: false, error: 'timeout' }); } });
    s.once('error', (e) => {
      if (done) return;
      done = true;
      resolve({ ok: false, error: String(e && e.message ? e.message : e) });
    });
  });
}

function send(obj) {
  if (!sock) return false;
  try { sock.write(JSON.stringify(obj) + '\n'); return true; } catch (_) { return false; }
}

function poll() {
  const out = queue;
  queue = [];
  return { msgs: out, peer: peerOn };
}

/* ---------------- 公网中继：都主动连服务器，按房间码配对 ---------------- */
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function newRoomCode(n) {
  const len = n || 6;
  let out = '';
  for (let i = 0; i < len; i++) out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return out;
}

// role: 'host' | 'client'
function relayOpen(opt, role) {
  close();
  return new Promise((resolve) => {
    const addr = String(opt.relay || '').trim();
    const port = Number(opt.port) || 41337;
    const room = String(opt.room || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    if (!addr || room.length < 4) { resolve({ ok: false, error: '中继地址或房间码不完整' }); return; }

    let done = false;
    let hs = '';
    const s = net.connect({ host: addr, port }, () => {
      try { s.write(JSON.stringify({ t: 'hello', room, role, ver: 1 }) + '\n'); } catch (_) {}
    });
    s.setNoDelay(true);
    s.setKeepAlive(true, 30000);
    s.setEncoding('utf8');

    function settle(r) {
      if (done) return;
      done = true;
      resolve(r);
    }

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
          settle({ ok: true, room, waiting: true, relay: addr, port });
          continue;
        }
        if (m.t === 'ready') {
          clearTimeout(timer);
          s.removeListener('data', onHandshake);
          attach(s);
          settle({ ok: true, room, waiting: false, relay: addr, port });
          return;
        }
        if (m.t === 'err') {
          clearTimeout(timer);
          if (done) {
            push({ t: 'neterr', msg: m.msg || 'relay error' });
            push({ t: 'peer', on: false });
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
      if (done) push({ t: 'neterr', msg });
      else settle({ ok: false, error: msg });
    });
    s.once('close', () => {
      clearTimeout(timer);
      if (!sock) { peerOn = false; settle({ ok: false, error: 'relay closed' }); }
    });
  });
}

module.exports = {
  host, join, send, poll, close, lanIp,
  relayOpen, newRoomCode,
  relayHost: (opt) => relayOpen(opt, 'host'),
  relayJoin: (opt) => relayOpen(opt, 'client')
};
