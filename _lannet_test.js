// lan.js v2 通道自检：主机 / 对手 / 观战 三条连接，掉线后重连
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, 'lan.js'), 'utf8');
fs.writeFileSync(path.join(__dirname, '_lan_peer.js'), src);
fs.writeFileSync(path.join(__dirname, '_lan_cast.js'), src);

const A = require('./lan.js');        // 主机
const B = require('./_lan_peer.js');  // 对手
const C = require('./_lan_cast.js');  // 观战

const PORT = 41361;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0;
function check(name, ok, extra) {
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  if (!ok) fails++;
}
function drain(mod) {
  const p = mod.poll();
  return { peer: p.peer, cast: p.cast, msgs: p.msgs };
}

(async () => {
  const h = await A.host(PORT);
  check('host listen', h.ok, h.code);

  const j1 = await B.join({ host: '127.0.0.1', port: PORT, ch: 'peer' });
  check('peer join', j1.ok);
  await sleep(200);
  let hp = drain(A);
  check('host sees peer link', hp.peer && hp.msgs.some((m) => m.t === 'link' && m.on && m.ch === 'peer'), JSON.stringify(hp.msgs));

  const j2 = await C.join({ host: '127.0.0.1', port: PORT, ch: 'cast' });
  check('cast join', j2.ok);
  await sleep(200);
  hp = drain(A);
  check('host sees cast link', hp.cast && hp.msgs.some((m) => m.t === 'link' && m.on && m.ch === 'cast'));

  A.send({ t: 'snap', v: 1 }, 'peer');
  A.send({ t: 'snap', v: 2 }, 'cast');
  await sleep(200);
  const bp = drain(B), cp = drain(C);
  check('peer gets peer msg', bp.msgs.some((m) => m.t === 'snap' && m.v === 1));
  check('cast gets cast msg', cp.msgs.some((m) => m.t === 'snap' && m.v === 2));
  check('peer must not see cast msg', !bp.msgs.some((m) => m.v === 2));
  check('cast must not see peer msg', !cp.msgs.some((m) => m.v === 1));

  B.send({ t: 'build', seq: 9 }, 'peer');
  await sleep(200);
  hp = drain(A);
  check('host gets build', hp.msgs.some((m) => m.t === 'build' && m.seq === 9));

  // 对手掉线：cast 必须还在
  B.closeChan('peer');
  await sleep(300);
  hp = drain(A);
  check('host sees peer drop', hp.msgs.some((m) => m.t === 'link' && !m.on && m.ch === 'peer'));
  check('cast survives peer drop', hp.cast === true);

  // 重连
  const j3 = await B.join({ host: '127.0.0.1', port: PORT, ch: 'peer' });
  check('peer rejoin', j3.ok);
  await sleep(300);
  hp = drain(A);
  check('host sees peer back', hp.msgs.some((m) => m.t === 'link' && m.on && m.ch === 'peer'));

  B.send({ t: 'resume', sid: 'X1' }, 'peer');
  await sleep(200);
  hp = drain(A);
  check('host gets resume', hp.msgs.some((m) => m.t === 'resume' && m.sid === 'X1'));

  // 第三个连接（超出座位）应被拒绝
  const extra = await C.join({ host: '127.0.0.1', port: PORT, ch: 'cast' });
  await sleep(200);
  const ep = drain(C);
  check('third connection dropped', ep.cast === false || !ep.msgs.some((m) => m.t === 'link' && m.on));

  A.close();
  console.log(fails === 0 ? 'LANNET OK' : 'LANNET FAIL ' + fails);
  process.exit(fails === 0 ? 0 : 1);
})().catch((e) => { console.log('LANNET FAIL ' + e.message); process.exit(1); });
