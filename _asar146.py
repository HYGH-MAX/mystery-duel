import io
p=r'dist146\win-unpacked\resources\app.asar'
b=open(p,'rb').read()
for k in ['1.45.1','#skintone','#skinfall','netCastSeat','netHostLost','_skinCloudSet','skinGrain','netSpecStart','CASTSEAT','_DOCK_FIT','dockFitBox','probe.width']:
    print(k, b.count(k.encode()))
