import io
s=io.open('main.js',encoding='utf-8').read()
i=s.find('// --quick：开发用单视图快照')
print(s[i:i+4200])
