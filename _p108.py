from PIL import Image
outs=[]
for n in [1,2,3,4]:
    im=Image.open('shots/quick-dockall%d.png'%n)
    # 设备像素比可能 1，截图为 1440x900
    c=im.crop((0,0,1440,330))
    outs.append(c)
W=1440; H=sum(o.height for o in outs)+18*3
cv=Image.new('RGB',(W,H),(10,9,18)); y=0
for o in outs:
    cv.paste(o,(0,y)); y+=o.height+18
cv.save('shots/_dockall4.png'); print(cv.size)
