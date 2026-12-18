from PIL import Image
outs=[]
for n in ['dockall1','dockall2']:
    im=Image.open('shots/quick-%s.png'%n); w,h=im.size
    c=im.crop((0,h-185,w,h-45)).resize((int(w*1.55),int(140*1.55)),Image.LANCZOS); outs.append(c)
W=max(o.width for o in outs); H=sum(o.height for o in outs)+12
cv=Image.new('RGB',(W,H),(10,9,18)); y=0
for o in outs: cv.paste(o,(0,y)); y+=o.height+12
cv.save('shots/_final.png'); print(cv.size)
