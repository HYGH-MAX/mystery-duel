import io
s=io.open('main.js',encoding='utf-8').read()
for k in ['console-message','QUICK ']:
    i=s.find(k); print('==',k,i)
    if i>0: print(s[i-500:i+500])
