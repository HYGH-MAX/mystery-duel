import io
p='release/notes.md'
s=io.open(p,encoding='utf-8').read()
s=s.replace('占卜家 / 战士 / 观众 / 怪物 / 送葬人五条途径逐张实拍核对，10 个序列全部完整。','占卜家 / 战士 / 观众 / 怪物四条途径逐张实拍核对，10 个序列全部完整（其余途径走同一段代码，未单独出图）。')
s=s.replace('- 五条途径实机截图（Electron 后台渲染，窗口移屏外）。','- 四条途径实机截图（Electron 后台渲染，窗口移屏外）。')
io.open(p,'w',encoding='utf-8').write(s); print('fixed')
