from PIL import Image
import glob,os
rows=[]
for p in ['assets/units/diviner_0.webp','assets/units/diviner_9.webp','assets/units/warrior_9.webp','assets/units/warrior_0.webp','assets/units/spectator_1.webp','assets/units/monster_2.webp','assets/units/undertaker_5.webp']:
    if os.path.exists(p):
        im=Image.open(p); rows.append((p,im.size, round(im.size[0]/im.size[1],2)))
for r in rows: print(r)
ws={}
for p in glob.glob('assets/units/*.webp'):
    im=Image.open(p); ws.setdefault(round(im.size[0]/im.size[1],2),0); ws[round(im.size[0]/im.size[1],2)]+=1
print('aspect histogram', sorted(ws.items()))
