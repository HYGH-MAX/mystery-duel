import io
p='release/notes.md'
s=io.open(p,encoding='utf-8').read()
s=s.replace('## v1.45.0 · 战斗底部卡片立绘修复','## v1.45.1 · 战斗底部卡片立绘修复')
s=s.replace('4. 图鉴页 `paintCodex()` 加同样的就绪保护。','4. 图鉴页 `paintCodex()` 加同样的就绪保护。\n5. 只有“解码中”才排队重画；真的加载失败（`onerror`）就直接放弃这张，不会陷入 80ms 无限重绘。')
io.open(p,'w',encoding='utf-8').write(s); print('notes ok')
