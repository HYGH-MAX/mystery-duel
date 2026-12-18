from PIL import Image, ImageDraw, ImageFont
b=Image.open('shots/_one.png')
im=Image.open('shots/quick-dockall1.png'); w,h=im.size
a=im.crop((10,h-165,150,h)).resize((140*5,165*5),Image.LANCZOS)
W=b.width+a.width+30; H=max(b.height,a.height)+52
cv=Image.new('RGB',(W,H),(11,10,18)); d=ImageDraw.Draw(cv)
cv.paste(b,(0,46)); cv.paste(a,(b.width+30,46))
try: f=ImageFont.truetype('C:/Windows/Fonts/msyh.ttc',24)
except: f=ImageFont.load_default()
d.text((12,12),'修复前 v1.44：程序化替身，半截',fill=(210,130,120),font=f)
d.text((b.width+40,12),'修复后 v1.45：真实立绘，全身',fill=(140,205,150),font=f)
cv.save('shots/_ba.png'); print(cv.size)
