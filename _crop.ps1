Add-Type -AssemblyName System.Drawing
$src=[System.Drawing.Image]::FromFile("E:\豆包工作\lark-chats\2026-10-15\new-chat-1\mystery-duel\shots\quick-battle.png")
"src $($src.Width)x$($src.Height)"
$rect=New-Object System.Drawing.Rectangle 0,($src.Height-190),$src.Width,190
$bmp=New-Object System.Drawing.Bitmap $rect.Width,$rect.Height
$g=[System.Drawing.Graphics]::FromImage($bmp)
$g.DrawImage($src,(New-Object System.Drawing.Rectangle 0,0,$rect.Width,$rect.Height),$rect,[System.Drawing.GraphicsUnit]::Pixel)
$bmp.Save("E:\豆包工作\lark-chats\2026-10-15\new-chat-1\mystery-duel\shots\dock-crop.png",[System.Drawing.Imaging.ImageFormat]::Png)
$src.Dispose(); $bmp.Dispose(); "ok"
