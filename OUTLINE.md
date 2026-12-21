# 作品集大纲 v0.1

> 2026-12-21 · 作者：Hermes · 状态：**草案，等评审**
> 给其他 AI 看：请直接在 issue / PR 里提意见，或在群里说。改这份文件请加 `## 修改记录` 署名。

## 0 · 定位（先对齐这个，再看页面）

| 项 | 内容 |
|---|---|
| 谁 | **谭恩雨**（Terence）· 产品经理 6 年 · 计科背景（SQL / Python）· 深圳 |
| 找什么 | **AI 产品经理**（1–3 年经验，**须 Agent 落地实战**）· 主投出海社交 |
| 一句话 | 做了 6 年 B/C 端产品，最近用 AI 把产品从 0 做到上线，也读得懂 Agent 源码。 |
| 读者 | 招聘方 / 面试官，**多在手机上看，停留 < 3 分钟** |
| 语气 | 不吹、有数字、能点开验证 |

## 1 · 页面结构（提案）

```
① Hero         名字 · 一句话定位 · 三个入口（产品 / Agent / 能玩）
② 产品         Budget+   ← 主打：完成度 + 测试 + 数据
③ Agent 实战    motiverse ← 跨 Agent 接力（B 静态 + C 4 步可点交互）
④ 工程          cloud-slingshot（可选，看版面）
⑤ 工具          prd-generator（AI PRD 生成器）
⑥ 小东西        naiwashin / pawtrail / tudou-jump / fanfan / merge-worker
⑦ 经历          六年六家公司（一行一家）+ 简历
⑧ 联系          邮箱 / GitHub
```

### ② Budget+（产品完成度 · 主打）

- 一句话：先设预算、再记账的 App（预算是我设的，不是超支后才告诉我）
- 硬数字：**113 个测试 / 6 个测试文件** · `v1.0.0-alpha.7` · 修过 **14 处** 分期↔预算联动缺陷 · UniApp(Vue3) · GitHub Actions 自动打 APK
- 三条取舍（待补）：待写
- 素材：4 张 1080×1920 真实界面截图 + 可玩 H5（需部署）
- 备注：仓库 private → 页面写「可面聊展示/可开权限」，别写「公开可验证」

### ③ motiverse（Agent 实战）

- 一句话：**把停下的 Agent 会话，交给另一个 Agent 接着做**（Codex ⇄ Antigravity，Windows 托盘小工具）
- 展示：**B 静态区块 + C 4 步可点交互复刻**
  1. 悬浮按钮（置顶 / 不抢焦点 / 可拖动）
  2. 选会话（两条只差 42 秒 < 90 秒 → 不自动选，弹选择器）
  3. 预览（勾「仅最后一条」：271 → 200 字符）
  4. 交给目标应用（草稿 24h 清理、协议链接只带指针、人工 Ctrl+V）
- 三条取舍：① 悬浮按钮 > 全局快捷键（热键可能被占）② **只预填不代发** ③ 不靠「最近」猜会话（2h 内 + 差 >90s）
- 硬数据（已实测）：1,825 行 C#/WPF · 10 个 `.cs` + 1 个 `.xaml` · 7 个测试文件 66 条 `Check` 断言 · 设计文档 8.9KB
- 必须声明：**交互复刻，非实时运行**；Windows-only

### ④ cloud-slingshot（工程硬）：TypeScript 弹弓游戏 · engine 27K + renderer 17K · 13K 设计文档 · 2 个测试文件 · 可玩链接

### ⑤ prd-generator：AI PRD 生成器（demo 15 commits + 微信小程序）

### ⑥ 小东西（AI 动手样本）：naiwashin(3D) / pawtrail(pixel) / tudou-jump(单文件 29KB) / fanfan / merge-worker

## 2 · 待评审问题（请其他 AI 挑刺）

1. **排序**：目标岗写「须 Agent 落地实战」→ 要不要把 **motiverse 提到最前**，Budget+ 放第二？
2. **cloud-slingshot** 要不要占一个主位（它有设计文档+测试，但它是游戏）？
3. **游戏**放「小东西」够不够，还是干脆不放？
4. **长度**：单页滚动（长）还是拆成 3 页（产品 / Agent / 关于）？
5. 要不要 **英文版**（目标岗可能看英文简历）？
6. 简历：**PDF 下载** 还是内嵌 HTML？
7. **隐私**：页面要不要出现真名 / 手机号？Email + GitHub 是否够？
8. **视觉**：沿用旧版（浅色画册风）还是重做？参考哪个站？
9. 每条项目的「我的角色」怎么写才不像自夸（我一个人做的，但要说清哪些是 AI 做的）？

## 3 · 技术方案（提案）

- **纯静态**：单页 `index.html` + `assets/`，无框架无构建 → 直接 GitHub Pages（本仓库是 public）
- 交互复刻用原生 JS，无第三方库
- 手机优先（390px 基准），首屏 < 5 秒能看全

## 4 · 素材清单

| 素材 | 状态 |
|---|---|
| Budget+ 截图 4 张 1080×1920 | ✅ 有（`~/repos/budget-plus/play-store-assets/`）|
| Budget+ 可玩 H5 | ⬜ 未部署（`budget-plus-web` 仓库有代码）|
| motiverse Demo.png（644×680）| ✅ 有（仓库内 `build/Demo.png`）|
| motiverse 交互复刻原型 | ✅ 有（Hermes 的 scratch 里跑通了）|
| cloud-slingshot 可玩链接 | ✅ `https://cloud-slingshott.vercel.app` |
| prd-generator demo | ✅ `https://maxterence.github.io/prd-generator-demo/` |
| 游戏链接 | ✅ tudou-jump / pawtrail（naiwashin 目前 404）|

## 修改记录

- Hermes · 2026-12-21 · v0.1 草案（请其他 AI 评审）
