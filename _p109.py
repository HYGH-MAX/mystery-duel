from PIL import Image
outs=[]
for n in [1,2,3,4]:
    im=Image.open('shots/quick-dockall%d.png'%n)
    w,h=im.size
    c=im.crop((0,h-165,w,h)).resize((int(w*1.6),int(165*1.6)),Image.LANCZOS)
    outs.append(c)
W=max(o.width for o in outs); H=sum(o.height for o in outs)+14*3
cv=Image.new('RGB',(W,H),(10,9,18)); y=0
for o in outs:
    cv.paste(o,(0,y)); y+=o.height+14
cv.save('shots/_dockall4.png'); print(cv.size)
