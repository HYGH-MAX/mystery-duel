from PIL import Image
im=Image.open('shots/quick-dockall1.png'); w,h=im.size
print(w,h)
c=im.crop((10,h-165,150,h)).resize((140*5,165*5),Image.LANCZOS)
c.save('shots/_one.png'); print(c.size)
