Add-Type -AssemblyName System.Drawing
$S = 512
$bmp = New-Object System.Drawing.Bitmap($S, $S)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.Clear([System.Drawing.Color]::FromArgb(255, 10, 8, 18))

# 径向光晕
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$path.AddEllipse(36, 36, $S - 72, $S - 72)
$pgb = New-Object System.Drawing.Drawing2D.PathGradientBrush($path)
$pgb.CenterColor = [System.Drawing.Color]::FromArgb(255, 62, 44, 96)
$pgb.SurroundColors = @([System.Drawing.Color]::FromArgb(255, 12, 9, 20))
$g.FillEllipse($pgb, 36, 36, $S - 72, $S - 72)

# 外金环
$gold = [System.Drawing.Color]::FromArgb(255, 208, 174, 106)
$pen = New-Object System.Drawing.Pen($gold, 7)
$g.DrawEllipse($pen, 74, 74, $S - 148, $S - 148)
$pen2 = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(120, 208, 174, 106), 2)
$g.DrawEllipse($pen2, 108, 108, $S - 216, $S - 216)

# 环上 12 道刻度
for ($i = 0; $i -lt 12; $i++) {
  $a = $i * 30 * [Math]::PI / 180
  $x1 = 256 + [Math]::Cos($a) * 178
  $y1 = 256 + [Math]::Sin($a) * 178
  $x2 = 256 + [Math]::Cos($a) * 196
  $y2 = 256 + [Math]::Sin($a) * 196
  $p3 = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(150, 208, 174, 106), 3)
  $g.DrawLine($p3, [single]$x1, [single]$y1, [single]$x2, [single]$y2)
  $p3.Dispose()
}

# 中央竖瞳（杏仁形）
$eye = New-Object System.Drawing.Drawing2D.GraphicsPath
$eye.AddBezier([System.Drawing.Point]::new(126, 256), [System.Drawing.Point]::new(176, 168), [System.Drawing.Point]::new(336, 168), [System.Drawing.Point]::new(386, 256))
$eye.AddBezier([System.Drawing.Point]::new(336, 344), [System.Drawing.Point]::new(176, 344), [System.Drawing.Point]::new(126, 256), [System.Drawing.Point]::new(126, 256))
$eyeFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 236, 224, 190))
$g.FillPath($eyeFill, $eye)
$g.DrawPath((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 208, 174, 106), 6)), $eye)

# 竖瞳
$pupil = New-Object System.Drawing.Drawing2D.GraphicsPath
$pupil.AddEllipse(228, 176, 56, 160)
$g.FillPath((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 34, 20, 52))), $pupil)
$g.DrawPath((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 150, 92, 220), 4)), $pupil)

# 塔罗尖三角
$tri = New-Object System.Drawing.Drawing2D.GraphicsPath
$pts = [System.Drawing.Point[]]@(
  [System.Drawing.Point]::new(256, 22),
  [System.Drawing.Point]::new(292, 96),
  [System.Drawing.Point]::new(220, 96)
)
$tri.AddPolygon($pts)
$g.FillPath((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 208, 174, 106))), $tri)

# 四角星点
$rand = New-Object System.Random(7)
for ($i = 0; $i -lt 46; $i++) {
  $x = $rand.Next(70, 440); $y = $rand.Next(70, 440)
  $dx = $x - 256; $dy = $y - 256
  if (($dx * $dx + $dy * $dy) -lt 40000) { continue }
  $a = $rand.Next(30, 110)
  $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($a, 236, 226, 205))), $x, $y, 3, 3)
}

$g.Dispose()
$root = Split-Path -Parent $PSScriptRoot
$bmp.Save((Join-Path $root 'icon.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
'icon ok'

