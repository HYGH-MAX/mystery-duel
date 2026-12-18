import io
p='main.js'
t=io.open(p,encoding='utf8').read()
old="          growth: \"go('growth'); return 'growth';\","
assert t.count(old)==1
t=t.replace(old, old+"\n          board: \"go('hub'); openBoard(); return 'board';\",\n          codex: \"go('hub'); openCodex('diviner'); return 'codex';\",")
io.open(p,'w',encoding='utf8',newline='').write(t)
print('patched')
