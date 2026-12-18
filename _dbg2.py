import io
p='main.js'
t=io.open(p,encoding='utf8').read()
old="          codex: \"go('hub'); openCodex('diviner'); return 'codex';\","
assert t.count(old)==1
t=t.replace(old,"          codex: \"go('codex'); return 'codex';\",")
io.open(p,'w',encoding='utf8',newline='').write(t)
print('dbg ok')
