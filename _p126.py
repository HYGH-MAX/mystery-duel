from PIL import Image
im=Image.open('shots/quick-dockall2.png'); w,h=im.size
c=im.crop((0,h-140,720,h-30)).resize((720*3,110*3),Image.LANCZOS)
c.save('shots/_row.png'); print(c.size)
