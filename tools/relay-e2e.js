// 中继端到端环回测试：起 1 个中继 + 2 个独立进程（主机/客机），验证双向转发。
// 用法： node tools/relay-e2e.js
'use strict';
const { spawn } = require('child_process');
const path = require('path');

const PORT = 41399;
const ROOT = path.join(__dirname, '..');

if (process.argv[2] === 'peer') {
  runPeer(process.argv[3]);
} else {
  runMain();
}

function runPeer(role) {
  const lan = require(path.join(ROOT, 'lan.js'));
  const room = 'E2E' + String(Math.floor(Math.random() * 900 + 100));
  const open = role === 'host'
    ? lan.relayHost({ relay: '127.0.0.1', port: PORT, room })
    : lan.relayJoin({ relay: '127.0.0.1', port: PORT, room: process.env.E2E_ROOM });

  open.then((r) => {
    if (!r.ok) { console.log('PEERFAIL ' + role + ' ' + r.error); process.exit(1); }
    if (role === 'host') console.log('ROOM ' + r.room);
    console.log('PEERREADY ' + role);
    if (role === 'host') setTimeout(() => lan.send({ t: 'ping', from: 'host' }), 400);

    const t0 = Date.now();
    setInterval(() => {
      const p = lan.poll();
      for (const m of (p.msgs || [])) {
        if (m.t === 'peer' && m.on) continue;
        if (m.t === 'ping') {
          console.log('GOT ping@' + role);
          lan.send({ t: 'pong', from: role });
          if (role === 'client') {
            console.log('PEEROK client');
            setTimeout(() => process.exit(0), 300);
          }
        }
        if (m.t === 'pong') {
          console.log('GOT pong@' + role);
          console.log('PEEROK host');
          setTimeout(() => process.exit(0), 100);
        }
      }
      if (Date.now() - t0 > 12000) { console.log('PEERTIMEOUT ' + role); process.exit(2); }
    }, 50);
  });
}

function runMain() {
  const relay = spawn(process.execPath, [path.join(ROOT, 'relay.js'), String(PORT)], { stdio: ['ignore', 'pipe', 'pipe'] });
  let relayLog = '';
  relay.stdout.on('data', (d) => { relayLog += d; });
  relay.stderr.on('data', (d) => { relayLog += d; });

  const out = { host: '', client: '' };
  let room = '';
  let done = false;

  function finish(code, note) {
    if (done) return;
    done = true;
    try { relay.kill(); } catch (_) {}
    console.log('--- relay ---');
    console.log(relayLog.trim());
    console.log('--- host ---');
    console.log(out.host.trim());
    console.log('--- client ---');
    console.log(out.client.trim());
    console.log(note);
    console.log(code === 0 ? 'E2E OK' : 'E2E FAIL');
    process.exit(code);
  }

  setTimeout(() => {
    const host = spawn(process.execPath, [__filename, 'peer', 'host'], { env: Object.assign({}, process.env) });
    host.stdout.on('data', (d) => {
      const s = String(d);
      out.host += s;
      const m = s.match(/ROOM (\w+)/);
      if (m && !room) {
        room = m[1];
        const client = spawn(process.execPath, [__filename, 'peer', 'client'], {
          env: Object.assign({}, process.env, { E2E_ROOM: room })
        });
        client.stdout.on('data', (x) => {
          out.client += String(x);
          if (/PEEROK client/.test(String(x))) {
            setTimeout(() => {
              if (/PEEROK host/.test(out.host)) finish(0, 'both peers verified');
              else finish(1, 'host did not ack');
            }, 500);
          }
        });
        client.stderr.on('data', (x) => { out.client += String(x); });
      }
    });
    host.stderr.on('data', (d) => { out.host += String(d); });
  }, 700);

  setTimeout(() => finish(1, 'global timeout'), 20000);
}
