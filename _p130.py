from PIL import Image, ImageDraw
b=Image.open('shots/_one.png')            # 修复前：程序化替身
im=Image.open('shots/quick-dockall1.png'); w,h=im.size
a=im.crop((10,h-165,150,h)).resize((140*5,165*5),Image.LANCZOS)   # 修复后
W=b.width+a.width+30; H=max(b.height,a.height)+46
cv=Image.new('RGB',(W,H),(11,10,18)); d=ImageDraw.Draw(cv)
cv.paste(b,(0,40),(0,0)) if False else cv.paste(b,(0,40))
cv.paste(a,(b.width+30,40))
cv.text((10,12),'before  v1.44',fill=(200,120,110))
cv.text((b.width+40,12),'after  v1.45',fill=(150,200,150))
cv.save('shots/_ba.png'); print(cv.size)
