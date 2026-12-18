import zipfile, os
src = r'dist166\win-unpacked'
out = r'_rel\MysteryDuel-portable.zip'
os.makedirs('_rel', exist_ok=True)
if os.path.exists(out): os.remove(out)
n=0
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
    for root,dirs,files in os.walk(src):
        for f in files:
            p=os.path.join(root,f); z.write(p, os.path.relpath(p, src)); n+=1
print('files', n, 'size', os.path.getsize(out))
