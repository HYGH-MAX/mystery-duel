#!/usr/bin/env node
/* 诡秘对抗赛 · 公网中继服务（零依赖，单文件）
 * ---------------------------------------------------------------
 * 作用：让身处不同网络的两位玩家通过一台有公网 IP 的服务器对战。
 *      中继只按「房间码」把两条 TCP 连接对接起来，之后原样转发字节，
 *      不理解游戏协议，所以以后改玩法不用动服务器。
 *
 * 用法：
 *   node relay.js            # 默认监听 0.0.0.0:41337
 *   node relay.js 41337      # 指定端口
 *
 * 环境变量：
 *   RELAY_PORT  端口，默认 41337
 *   RELAY_HOST  绑定地址，默认 0.0.0.0
 *   RELAY_WAIT  主机等待对手的毫秒数，默认 120000（2 分钟）
 *
 * 自检：
 *   node relay.js --check    # 本机起一个临时实例跑一遍配对与转发，退出码 0 即通过
 *
 * 状态页：
 *   浏览器打开 http://<服务器IP>:41337 可看到在线房间数、内存占用等。
 * ---------------------------------------------------------------
 */
'use strict';

const net = require('net');
const os = require('os');

const APP = 'mystery-duel-relay';
const VER = '1.0.0';
const MAX_LINE = 8192;

const PORT = Number(process.argv[2] || process.env.RELAY_PORT || 41337);
const BIND = process.env.RELAY_HOST || '0.0.0.0';
const WAIT_MS = Number(process.env.RELAY_WAIT || 120000);

const START = Date.now();
const rooms = new Map(); // code -> {host, client, at, timer}
const stats = { total: 0, matched: 0, rejected: 0, bytes: 0 };
let live = 0;

function stamp() {
  return new Date().toISOString().replace('T', ' ').slice(0, 19);
}
function say(...a) {
  console.log('[' + stamp() + ']', ...a);
}
function mb(n) {
  return Math.round(n / 1048576) + ' MB';
}
function dur(sec) {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return (h ? h + 'h' : '') + (h || m ? m + 'm' : '') + s + 's';
}

function statusText() {
  const mem = process.memoryUsage();
  return [
    APP + ' ' + VER,
    'status: ok',
    'uptime: ' + dur(Math.floor((Date.now() - START) / 1000)),
    'rooms: ' + rooms.size,
    'live: ' + live,
    'matched: ' + stats.matched,
    'rejected: ' + stats.rejected,
    'traffic: ' + mb(stats.bytes),
    'rss: ' + mb(mem.rss),
    'node: ' + process.version,
    'host: ' + os.hostname()
  ].join('\n') + '\n';
}

function httpStatus(sock) {
  const body = statusText();
  const head = 'HTTP/1.1 200 OK\r\n'
    + 'Content-Type: text/plain; charset=utf-8\r\n'
    + 'Content-Length: ' + Buffer.byteLength(body) + '\r\n'
    + 'Cache-Control: no-store\r\n'
    + 'Connection: close\r\n\r\n';
  try { sock.end(head + body); } catch (_) {}
}

function line(obj) {
  return JSON.stringify(obj) + '\n';
}

/* 把已经握手的双方对接，之后只搬字节 */
function link(code, host, client, hostRest, clientRest) {
  rooms.delete(code);
  stats.matched++;
  say('pair', code, (host.remoteAddress || '?') + '<->' + (client.remoteAddress || '?'));

  host.write(line({ t: 'ready', role: 'host', ver: VER }));
  client.write(line({ t: 'ready', role: 'client', ver: VER }));

  if (hostRest) { try { client.write(hostRest); } catch (_) {} }
  if (clientRest) { try { host.write(clientRest); } catch (_) {} }

  host.removeAllListeners('data');
  client.removeAllListeners('data');

  host.on('data', (c) => {
    stats.bytes += Buffer.byteLength(c);
    if (!client.destroyed && client.writable) client.write(c);
  });
  client.on('data', (c) => {
    stats.bytes += Buffer.byteLength(c);
    if (!host.destroyed && host.writable) host.write(c);
  });

  let closed = false;
  function hangup(self, peer) {
    return () => {
      if (closed) return;
      closed = true;
      try {
        if (!peer.destroyed && peer.writable) peer.write(line({ t: 'peer', on: false }));
      } catch (_) {}
      try { peer.end(); } catch (_) {}
      setTimeout(() => { try { peer.destroy(); } catch (_) {} }, 1500);
      say('hangup', code, self === host ? 'host' : 'client');
    };
  }
  host.on('close', hangup(host, client));
  client.on('close', hangup(client, host));
}

function reject(sock, msg) {
  stats.rejected++;
  try { sock.write(line({ t: 'err', msg })); } catch (_) {}
  try { sock.end(); } catch (_) {}
  setTimeout(() => { try { sock.destroy(); } catch (_) {} }, 600);
}

function onConn(sock) {
  live++;
  stats.total++;
  sock.setNoDelay(true);
  sock.setKeepAlive(true, 30000);
  sock.setEncoding('utf8');
  sock.on('close', () => { live = Math.max(0, live - 1); });
  sock.on('error', () => {});

  let buf = '';
  let done = false;
  const guard = setTimeout(() => {
    if (done) return;
    done = true;
    reject(sock, 'handshake timeout');
  }, 15000);

  function onData(chunk) {
    if (done) return;
    buf += chunk;
    const nl = buf.indexOf('\n');
    if (nl < 0) {
      if (buf.length > MAX_LINE) { done = true; clearTimeout(guard); reject(sock, 'handshake too long'); }
      return;
    }
    const first = buf.slice(0, nl);
    const rest = buf.slice(nl + 1);
    buf = '';

    if (/^(GET|HEAD)\s/.test(first)) {
      done = true;
      clearTimeout(guard);
      sock.removeListener('data', onData);
      httpStatus(sock);
      return;
    }

    let h;
    try { h = JSON.parse(first); } catch (_) { done = true; clearTimeout(guard); reject(sock, 'bad json'); return; }
    if (!h || h.t !== 'hello') { done = true; clearTimeout(guard); reject(sock, 'need hello'); return; }

    const code = String(h.room || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    const role = h.role === 'client' ? 'client' : (h.role === 'host' ? 'host' : '');
    if (code.length < 4 || !role) { done = true; clearTimeout(guard); reject(sock, 'bad hello'); return; }

    done = true;
    clearTimeout(guard);
    sock.removeListener('data', onData);
    seat(code, role, sock, rest);
  }

  sock.on('data', onData);
}

function seat(code, role, sock, rest) {
  let r = rooms.get(code);

  if (role === 'host') {
    if (r && r.host) { reject(sock, 'room taken'); return; }
    if (!r) {
      r = { host: null, client: null, at: Date.now(), timer: null };
      rooms.set(code, r);
    }
    r.host = sock;
    try { sock.write(line({ t: 'waiting', room: code })); } catch (_) {}
    say('open', code, sock.remoteAddress || '?');

    r.timer = setTimeout(() => {
      if (rooms.get(code) !== r) return;
      rooms.delete(code);
      say('expire', code);
      try { sock.write(line({ t: 'err', msg: 'no peer' })); } catch (_) {}
      try { sock.destroy(); } catch (_) {}
    }, WAIT_MS);

    sock.on('close', () => {
      clearTimeout(r.timer);
      if (rooms.get(code) === r) {
        rooms.delete(code);
        say('abandon', code);
      }
    });
    return;
  }

  // client
  if (!r || !r.host) { reject(sock, 'no room'); return; }
  clearTimeout(r.timer);
  r.client = sock;
  link(code, r.host, sock, '', rest);
}

/* ---------------- 自检 ---------------- */
function selfCheck() {
  const assert = require('assert');
  const testPort = 41399;
  const srv = net.createServer(onConn);

  function peer(room, role, onReady) {
    return new Promise((resolve, rejectP) => {
      const s = net.connect({ host: '127.0.0.1', port: testPort }, () => {
        s.write(line({ t: 'hello', room, role }));
      });
      s.setEncoding('utf8');
      let b = '', settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        rejectP(new Error('timeout ' + role));
      }, 6000);
      s.on('data', (c) => {
        b += c;
        let i;
        while ((i = b.indexOf('\n')) >= 0) {
          const ln = b.slice(0, i);
          b = b.slice(i + 1);
          if (!ln.trim()) continue;
          let m;
          try { m = JSON.parse(ln); } catch (_) { continue; }
          if (m.t === 'waiting' || m.t === 'ready') {
            if (onReady) onReady(s, m);
            if (!settled) { settled = true; clearTimeout(timer); resolve({ s, m }); }
          }
          if (m.t === 'err' && !settled) { settled = true; clearTimeout(timer); rejectP(new Error(m.msg)); }
        }
      });
      s.on('error', rejectP);
    });
  }

  srv.listen(testPort, '127.0.0.1', async () => {
    try {
      // 1. 主机登记房间
      const hostP = peer('ABC123', 'host');
      const host = await hostP;

      // 2. 客机加入不存在的房间应被拒
      let noRoom = false;
      try { await peer('ZZZZZZ', 'client'); } catch (e) { noRoom = /no room/.test(e.message); }
      assert.ok(noRoom, 'client 加入不存在的房间应报 no room');

      // 3. 客机加入已存在的房间，主机与客机都应收到 ready
      const gotReady = new Promise((res) => {
        const onH = (c) => {
          let b = '';
          c.on('data', (ch) => {
            b += ch;
            let i;
            while ((i = b.indexOf('\n')) >= 0) {
              const ln = b.slice(0, i); b = b.slice(i + 1);
              if (!ln.trim()) continue;
              const m = JSON.parse(ln);
              if (m.t === 'echo') { res(m); return; }
            }
          });
        };
        onH(host.s);
      });

      const client = await peer('ABC123', 'client');
      const echoed = await new Promise((resolve, rejectP) => {
        const timer = setTimeout(() => rejectP(new Error('relay echo timeout')), 4000);
        client.s.on('data', (c) => {
          const ls = String(c).split('\n');
          for (const ln of ls) {
            if (!ln.trim()) continue;
            let m; try { m = JSON.parse(ln); } catch (_) { continue; }
            if (m.t === 'hello') {
              client.s.write(line({ t: 'echo', from: 'client' }));
            }
          }
        });
        host.s.write(line({ t: 'hello' }));
        gotReady.then(() => { clearTimeout(timer); resolve(true); }).catch(rejectP);
      });

      // 4. HTTP 状态页
      const page = await new Promise((resolve, rejectP) => {
        const s = net.connect({ host: '127.0.0.1', port: testPort }, () => s.write('GET / HTTP/1.1\r\nHost: x\r\n\r\n'));
        let t = '';
        s.setEncoding('utf8');
        s.on('data', (c) => { t += c; });
        s.on('end', () => resolve(t));
        s.on('error', rejectP);
        setTimeout(() => resolve(t), 2000);
      });
      assert.ok(/200 OK/.test(page) && /status: ok/.test(page), 'HTTP 状态页应返回 200 与 status: ok');

      console.log('SELFTEST OK room=passed echo=' + (echoed ? 'passed' : '?') + ' http=passed');
      try { srv.close(); } catch (_) {}
      process.exit(0);
    } catch (e) {
      console.log('SELFTEST FAIL ' + (e && e.message ? e.message : e));
      try { srv.close(); } catch (_) {}
      process.exit(1);
    }
  });
}

if (process.argv.includes('--check')) {
  selfCheck();
} else {
  const srv = net.createServer(onConn);
  srv.on('error', (e) => {
    console.error('[' + stamp() + '] listen failed:', e && e.message ? e.message : e);
    process.exit(1);
  });
  srv.listen(PORT, BIND, () => {
    say(APP + ' ' + VER + ' listening on ' + BIND + ':' + PORT);
    say('webrtc-free, room-code based relay; game protocol is opaque to this server');
  });
  setInterval(() => {
    say('status rooms=' + rooms.size + ' live=' + live + ' matched=' + stats.matched
      + ' rss=' + mb(process.memoryUsage().rss));
  }, 300000).unref();

  function bye() {
    say('shutting down');
    try { srv.close(); } catch (_) {}
    setTimeout(() => process.exit(0), 300);
  }
  process.on('SIGINT', bye);
  process.on('SIGTERM', bye);
}
