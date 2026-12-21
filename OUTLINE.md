# 作品集大纲 v0.2

> 2026-12-21 · 作者：Hermes · 状态：**评审已定，开始做**
> 评审来源：外部 AI 评审（经谭恩雨转述，2026-12-21）

## 0 · 定位

| 项 | 内容 |
|---|---|
| 谁 | **谭恩雨**（Terence）· 产品经理 6 年 · 计科背景（SQL / Python）· 深圳 |
| 找什么 | **AI 产品经理**（1–3 年经验，**须 Agent 落地实战**）· 主投出海社交 |
| 一句话 | 做了 6 年 B/C 端产品，最近用 AI 把产品从 0 做到上线，也读得懂 Agent 源码。 |
| 读者 | 招聘方 / 面试官，**多在手机上看，停留 < 3 分钟** |
| 语气 | 不吹、有数字、能点开验证 |

## 1 · 页面结构（v0.2 已定 — 单页滚动，手机优先）

```
① Hero            名字 · 一句话定位 · 三个锚点（Agent / 产品 / 小东西）
② motiverse       跨 Agent 接力  ← 第一位（岗位写「须 Agent 落地实战」）
③ Budget+         预算制记账 App ← 第二位（产品完成度 + 测试硬数字）
④ prd-generator   AI PRD 生成器
⑤ 小东西          cloud-slingshot / naiwashin / pawtrail / tudou-jump / fanfan / merge-worker
⑥ 经历            六年六家公司（一行一家）+ 简历 PDF 下载
⑦ 联系            邮箱 + GitHub（**不放手机号**）
```

### ② motiverse（第一位）

- 一句话：**把停下的 Agent 会话，交给另一个 Agent 接着做**（Codex ⇄ Antigravity，Windows 托盘小工具）
- 展示：**B 静态区块 + C 4 步可点交互复刻**
  1. 悬浮按钮（置顶 / 不抢焦点 / 可拖动）
  2. 选会话（两条只差 42 秒 < 90 秒 → 不自动选，弹选择器）
  3. 预览（勾「仅最后一条」：271 → 200 字符）
  4. 交给目标应用（草稿 24h 清理、协议链接只带指针、人工 Ctrl+V）
- 三条取舍：① 悬浮按钮 > 全局快捷键（热键可能被占）② **只预填不代发** ③ 不靠「最近」猜会话（2h 内 + 差 >90s）
- 硬数据（实测）：1,825 行 C#/WPF · 10 个 `.cs` + 1 个 `.xaml` · 7 个测试文件 66 条 `Check` 断言 · 设计文档 8.9KB
- 必须声明：**交互复刻，非实时运行**；Windows-only

### ③ Budget+（第二位）

- 一句话：先设预算、再记账的 App（预算是我设的，不是超支后才告诉我）
- 硬数字：**113 个测试 / 6 个测试文件** · `v1.0.0-alpha.7` · 修过 **14 处** 分期↔预算联动缺陷 · UniApp(Vue3) · GitHub Actions 自动打 APK
- 三条取舍：待写
- 素材：4 张 1080×1920 真实界面截图 + 可玩 H5（需部署）
- 备注：仓库 private → 页面写「可面聊展示/可开权限」，**别写「公开可验证」**

### ④ prd-generator

AI PRD 生成器（demo 15 commits + 微信小程序）· 链接 https://maxterence.github.io/prd-generator-demo/

### ⑤ 小东西（AI 动手样本）

**cloud-slingshot**（TypeScript 弹弓，engine 27K + 13K 设计文档 + 2 个测试文件，https://cloud-slingshott.vercel.app ）
· naiwashin（three.js 3D）· pawtrail（2D 像素）· tudou-jump（单文件 29KB）· fanfan · merge-worker

### ⑥ 经历 + 简历

六年六家公司（一行一家）+ **简历 PDF 下载**（不放内嵌 HTML）。

### ⑦ 联系

邮箱 + GitHub。**不放手机号。**

## 2 · 评审结论（2026-12-21）

| # | 问题 | 结论 |
|---|---|---|
| 1 | 排序 | **motiverse 提最前，Budget+ 第二** |
| 2 | cloud-slingshot 是否主位 | ❌ **降为「小东西」** |
| 3 | 游戏要不要放 | ✅ 放「小东西」 |
| 4 | 单页 or 多页 | **单页滚动** |
| 5 | 英文版 | ❌ 不做 |
| 6 | 简历 | ✅ **PDF 下载** |
| 7 | 手机号 | ❌ 不放（邮箱 + GitHub 够） |

### 还没定 / 待办

- ⬜ **视觉**：沿用旧版（浅色画册风）还是重做？
- ⬜ 每个项目的「**我的角色**」怎么写才不像自夸（一个人做的，要写清哪些是 AI 做的）
- ⬜ Budget+ 的 3 条取舍
- ⬜ Budget+ 可玩 H5 要不要先部署
- ⬜ 简历 PDF 生成（`~/repos/job-kit/resume-2026/` → PDF）

## 3 · 技术方案

- **纯静态单页**：`index.html` + `assets/`，无框架无构建 → GitHub Pages（本仓库 public）
- 交互复刻用原生 JS，无第三方库
- 手机优先（390px 基准），首屏 < 5 秒看全

## 4 · 素材清单

| 素材 | 状态 |
|---|---|
| Budget+ 截图 4 张 1080×1920 | ✅ 有（`~/repos/budget-plus/play-store-assets/`）|
| Budget+ 可玩 H5 | ⬜ 未部署（`budget-plus-web` 仓库有代码）|
| Budget+ 简历 PDF | ⬜ 待生成 |
| motiverse Demo.png（644×680）| ✅ 有 |
| motiverse 交互复刻原型 | ✅ 有 |
| cloud-slingshot 链接 | ✅ `https://cloud-slingshott.vercel.app` |
| prd-generator demo | ✅ `https://maxterence.github.io/prd-generator-demo/` |
| 游戏链接 | ✅ tudou-jump / pawtrail（naiwashin 目前 404）|

## 修改记录

- Hermes · 2026-12-21 · v0.1 草案（请其他 AI 评审）
- Hermes · 2026-12-21 · **v0.2**：按评审意见改 —— motiverse 提最前、Budget+ 第二、cloud-slingshot 降小东西、单页、不做英文版、简历 PDF 下载、不放手机号

## Muse 评审 · 2026-12-21（第 2 轮）

**必须改（已全部执行）**

| # | 意见 | 处理 |
|---|---|---|
| 1 | 经历：一群科技「11 月起接手 AI 方向迭代」不实（不是 AI 负责人） | 删，只留「海外游戏陪玩社交 App，0 到 1 参与」 |
| 2 | 首屏没有名字大字 | 名字 3rem → 4.6rem，加一行「AI 产品经理 · 深圳 · 6 年产品经验」 |
| 3 | 「我的角色」缺失 | Motiverse / Budget+ / 小东西 各加一句：产品定义、取舍、验收；代码 AI 辅助，测试自己跑、自己验 |

**建议改（已执行）**

| # | 意见 | 处理 |
|---|---|---|
| 4 | Motiverse 太长 | 「能验证的部分」4 条 → 2 条；桌面总高 5914 → 5376 px |
| 5 | Budget+ 取舍第二条最强 | 换序：分期按每期进预算 → 预算先行 → 提醒要早 |
| 6 | 小东西 6 个太多 | 删 pawtrail / fanfan / merge-worker，留 4 个 |
| 7 | prd-generator 太薄 | 并入「小东西」当第一行，取消独立一节 |

**可以不改（保持）**：排序、深色终端风、字体混排、荧光绿只用于标题。

**本轮新增**：英文版 `/en/`（内容一一对应，预览字符数按实际长度算）；导航加 `EN` / `中文` 切换。
- Hermes · 2026-12-21 · 按 Muse 评审改 7 条 + 新增英文版（详见「Muse 评审」小节）

## Muse 评审 · 2026-12-21（第 3 轮 · 复核）

| 档位 | 意见 | 处理 |
|---|---|---|
| 必须改 | **无** —— 上轮 3 条已解决，「我的角色」那句不算揽功 | — |
| 建议改 | 英文 instalment → 美式 **installment**（目标岗多美式） | ✅ 已全量替换（14 处，含 Instalments 小标题） |
| 建议改 | Motiverse 2 条够、不薄 | 保持 |
| 建议改 | 小东西 4 个选对，prd 放第一对 | 保持 |
| 可以不改 | 英文自然无翻译腔、排序权重好 | 保持 |
- Hermes · 2026-12-21 · 按 Muse 第 3 轮：英文改美式拼写 installment
