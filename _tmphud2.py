import io
p='main.js'
s=io.open(p,encoding='utf-8').read()
anchor='''          battle: "startTrain(); var b = state.battle;'''
assert s.count(anchor)==1
code = ("startTrain(); var b=state.battle; for(var k=0;k<30;k++){try{b.update(1/60);}catch(e){}} "
        "var g=document.querySelector('.lane-box .grp'); var c=getComputedStyle(g); var r=g.getBoundingClientRect(); "
        "var ft=document.querySelector('.film-top'); var fr=ft.getBoundingClientRect(); "
        "return 'grp='+Math.round(r.width)+'x'+Math.round(r.height)+' wm='+c.writingMode+' ws='+c.whiteSpace+' ls='+c.letterSpacing+' txt='+JSON.stringify(g.textContent)+' | film='+Math.round(fr.height)+' | ch='+Math.round(state.ch)+' cw='+Math.round(state.cw);")
add = '          viewhud2: "' + code + '",\n'
s=s.replace(anchor, add+anchor)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
