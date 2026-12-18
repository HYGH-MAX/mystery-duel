from PIL import Image
ims=[Image.open('app/assets/units/%s.webp'%n).convert('RGBA') for n in ['diviner_9','warrior_9','diviner_0','spectator_1']]
W=sum(i.width for i in ims)+30; cv=Image.new('RGB',(W,248),(20,18,26)); x=0
for i in ims:
    cv.paste(i,(x,0),i); x+=i.width+10
cv.save('shots/_art4.png'); print(cv.size)
