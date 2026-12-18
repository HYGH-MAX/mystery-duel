from PIL import Image
im=Image.open('shots/quick-dockall2.png'); w,h=im.size
print(w,h)
c=im.crop((0,h-196,760,h-84)).resize((760*3,112*3),Image.LANCZOS)
c.save('shots/_row.png'); print(c.size)
