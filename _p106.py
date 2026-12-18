import io,re
s=io.open('main.js',encoding='utf-8').read()
for m in re.finditer(r'dockall\d?:[^\n]*', s):
    print(m.group(0)[:160])
