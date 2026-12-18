from PIL import Image
im=Image.open('shots/quick-dockall1.png'); w,h=im.size
c=im.crop((0,h-175,760,h)).resize((760*2,175*2),Image.LANCZOS); c.save('shots/_chk.png'); print(c.size)
