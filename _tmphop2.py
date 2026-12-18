import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
s=s.replace("startTrain(); var b=state.battle; for(var k=0;k<60;k++)","startStory(0); var b=state.battle; for(var k=0;k<60;k++)")
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
