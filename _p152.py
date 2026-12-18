from PIL import Image, ImageDraw, ImageFont
old=Image.open('shots/_row.png')          # 1.45.1：战士 5 卡 3x
im=Image.open('shots/quick-dockall2.png'); w,h=im.size
new=im.crop((0,h-140,720,h-30)).resize((720*3,110*3),Image.LANCZOS)   # 1.46.0 同尺度
W=max(old.width,new.width); H=old.height+new.height+96
cv=Image.new('RGB',(W,H),(11,10,18)); d=ImageDraw.Draw(cv)
try: f=ImageFont.truetype('C:/Windows/Fonts/msyh.ttc',24)
except: f=ImageFont.load_default()
d.text((10,8),'v1.45.1：立绘下方带地面黑椭圆，尺寸写死',fill=(200,180,150),font=f)
cv.paste(old,(0,44))
d.text((10,old.height+58),'v1.46.0：只画人物、尺寸自适应、按高度对齐',fill=(150,200,150),font=f)
cv.paste(new,(0,old.height+94))
cv.save('shots/_cmp146.png'); print(cv.size)
