from PIL import Image
im=Image.open('shots/quick-dockall1.png'); w,h=im.size
for i,(x0,x1) in enumerate([(10,730),(720,1440)]):
    c=im.crop((x0,h-165,x1,h-95))
    c=c.resize((c.width*4,c.height*4),Image.LANCZOS)
    c.save('shots/_half%d.png'%i); print(c.size)
