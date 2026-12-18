from PIL import Image
outs=[Image.open('shots/quick-dockall%d.png'%n).crop((0,0,1440,340)) for n in [1,2,3,4]]
W=1440; H=sum(o.height for o in outs)+16*3
cv=Image.new('RGB',(W,H),(10,9,18)); y=0
for o in outs:
    cv.paste(o,(0,y)); y+=o.height+16
cv.save('shots/_dockall4.png'); print(cv.size)
