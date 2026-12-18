import io
p=r'dist147\win-unpacked\resources\app.asar'
b=open(p,'rb').read()
for k in ['1.46.0','#skintone','#skinfall','netCastSeat','netHostLost','_skinCloudSet','skinGrain','netSpecStart','CASTSEAT','flex:0 0 auto','_DOCK_FIT','dockFitBox','probe.width']:
    print(k, b.count(k.encode()))
