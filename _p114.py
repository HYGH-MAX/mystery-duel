import io
s=io.open('main.js',encoding='utf-8').read()
i=s.find('// 场景底图是异步解码的')
print(s[i:i+2200])
