import io
p=r'dist\win-unpacked\resources\app.asar'
b=open(p,'rb').read()
for k in ['1.44.0','#skintone','#skinfall','netCastSeat','netHostLost','_skinCloudSet','skinGrain','netSpecStart','CASTSEAT']:
    print(k, b.count(k.encode()))
