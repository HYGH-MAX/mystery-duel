import io
p='main.js'
t=io.open(p,encoding='utf8').read()
old="    win.setBounds({ x: -4000, y: 0, width: 1440, height: 900 });"
assert t.count(old)==1
new="""    const _ws = (process.argv.find((a) => a.startsWith('--win=')) || '').split('=')[1] || '';
    const _wh = _ws.split('x').map((n) => parseInt(n, 10));
    const _bw = _wh[0] > 200 ? _wh[0] : 1440, _bh = _wh[1] > 200 ? _wh[1] : 900;
    win.setBounds({ x: -4000, y: 0, width: _bw, height: _bh });"""
t=t.replace(old,new)
old2="          growth: \"go('growth'); return 'growth';\","
assert t.count(old2)==1
t=t.replace(old2, old2+"\n          cards: \"startTrain(); var b=state.battle; for(var k=0;k<60;k++){try{b.update(1/60)}catch(e){}} return JSON.stringify(Array.prototype.map.call(document.querySelectorAll('#ucards .ucard'), function(c){ var v=c.querySelector('canvas.ucv'); var r=c.getBoundingClientRect(), q=v.getBoundingClientRect(); return {ch:Math.round(r.height), cw:Math.round(r.width), cvCss:[Math.round(q.width),Math.round(q.height)], cvBack:[v.width,v.height], top:Math.round(q.top-r.top)}; }));\",")
io.open(p,'w',encoding='utf8',newline='').write(t)
print('ok')
