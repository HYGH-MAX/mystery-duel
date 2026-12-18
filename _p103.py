import io
s=io.open('main.js',encoding='utf-8').read()
i=s.find('dockA')
print(s[max(0,i-1500):i+600])
