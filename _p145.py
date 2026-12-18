from PIL import Image
for n in ['dockall2']:
    im=Image.open('shots/quick-%s.png'%n); w,h=im.size
    print(n,im.size)
    c=im.crop((0,h-190,w,h-60)).resize((int(w*1.8),int(130*1.8)),Image.LANCZOS)
    c.save('shots/_row2.png'); print(c.size)
