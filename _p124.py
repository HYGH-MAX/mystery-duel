from PIL import Image
outs=[]
for n in [1,2,3,4]:
    im=Image.open('shots/quick-dockall%d.png'%n); w,h=im.size
    c=im.crop((0,h-170,w,h-95)); outs.append(c.resize((int(c.width*1.7),int(c.height*1.7)),Image.LANCZOS))
W=max(o.width for o in outs); H=sum(o.height for o in outs)+12*3
cv=Image.new('RGB',(W,H),(10,9,18)); y=0
for o in outs: cv.paste(o,(0,y)); y+=o.height+12
cv.save('shots/_dockall4.png'); print(cv.size)
