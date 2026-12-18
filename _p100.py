from PIL import Image
import glob,os
d='app/assets/units'
files=sorted(glob.glob(d+'/*.webp'))
print('count',len(files))
hist={}
big=[]
for p in files:
    im=Image.open(p); w,h=im.size
    r=round(w/h,2); hist[r]=hist.get(r,0)+1
print('aspect hist', sorted(hist.items()))
print('sizes', set(Image.open(p).size for p in files[:20]))
for p in ['diviner_9','diviner_0','warrior_9','warrior_0','spectator_1','monster_2','undertaker_5']:
    q=d+'/'+p+'.webp'
    if os.path.exists(q):
        im=Image.open(q); print(p, im.size, round(im.size[0]/im.size[1],2))
