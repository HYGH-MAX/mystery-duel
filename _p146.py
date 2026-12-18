from PIL import Image
im=Image.open('shots/quick-dockall1.png'); w,h=im.size; print(im.size)
c=im.crop((0,h-150,w,h)).resize((int(w*2.2),int(150*2.2)),Image.LANCZOS)
c.save('shots/_small.png'); print(c.size)
