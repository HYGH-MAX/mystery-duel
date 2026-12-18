from PIL import Image
im=Image.open('shots/quick-dockall1.png'); w,h=im.size
c=im.crop((0,h-170,760,h)).resize((760*2,170*2),Image.LANCZOS)
c.save('shots/_chk.png'); print(c.size)
