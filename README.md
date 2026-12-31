# 长篇小说开发框架（超高质量爆款 × 实时热点 × AI 连载工程版）

面向中文商业网文与长篇类型小说创作，强调**“实时市场风口 × 多元题材文风 × 硬核因果人物”**的超高质量爆款范式。内置 14 种主流题材、6 大题材自适应文风预设、7 大差异化爽感引擎、人物与双向关系一等公民档案、实时热点雷达（双通道拉取/导入 + 跨期差分 + 14 天保鲜门禁）、多层错峰期待栈、近十章情绪心电图、离线去 AI 味与正向文笔体检 v3（含 6 源全维剧透预检）、九步防剧透 AI 指令工厂、章后 JSON 一键回填及百万字规划。内置三组原创完整示范，未包含读者个人数据。

## 快速开始

下载后解压，在浏览器打开 [开发手册](kit/01-长篇小说开发手册.html) 和 [连载工作台](kit/02-连载工作台.html)。**工作台 HTML 100% 离线运行（严格 `connect-src 'none'`）、全仓库零第三方依赖**。工作台支持直接体验三组示范项目：

- **高质量爆款示范**：《赊账典当行》（108 万字都市异能 × 轻悬疑，含人物声音 DNA、双向关系、跨期实时热点样本、多层期待栈、1–10 章情绪波形与 AI 味病稿体检样例）
- **54 万字职场群像示范**：《下雨要两个人》（第 174 章限知视角隔离与伏笔回收）
- **108 万字长篇竞技示范**：《最后一棒选路》（第 354 章十二卷交接与跨卷线索链）

配套文件：
- [从这里开始](kit/00-从这里开始.txt)
- [创作与审稿模板（22 张）](kit/03-创作与审稿模板.md) 和 [Word 版](kit/03-创作与审稿模板.docx)
- [手册 Markdown 版（36 节）](kit/04-手册可编辑源稿.md)

## 终端 CLI（适合工程师与 AI Coding Agent）

根目录提供零依赖命令行工具 `cli.cjs`，可直接衔接 Cursor / Claude Code / 本地脚本执行实时热点更新、工业化九步连载流水线与自动化质量门禁：

```bash
node cli.cjs init hit.json --hit                                          # 导出《赊账典当行》CN-NOVEL-5 爆款示范项目
node cli.cjs trends fetch hit.json --out today-trends.json --apply        # 通道 A：原生 fetch 拉取实时新书/黑马榜或自定义 RSS/JSON 源
node cli.cjs prompt hit.json trend --out trend-research.prompt.txt        # 通道 B：导出「0 · 实时热点调研采集」指令交联网 Agent 调研
node cli.cjs trends import hit.json today-trends.json                     # 导入 TREND-PACK-1 实时热点包并刷新保鲜期
node cli.cjs trends diff hit.json                                         # 跨期差分：识别新冒头黑马、降温红海与当期过气雷区
node cli.cjs audit hit.json                                               # 全书审计：平台卡点、热点鲜度门禁、多层期待栈与情绪波形
node cli.cjs set hit.json --pov 陈砚 --scene-cast "陈砚 周明远 沈伯 拍卖厅" --style-profile 快切都市爽文
node cli.cjs prompt hit.json beat --out ch11-beat.txt                     # 导出防剧透「1 · 本章爆款节拍」（含篇幅预算/空间锚点/段评钩）
node cli.cjs prompt hit.json write --beat ch11-beat.txt --prev ch10.txt   # 导出防剧透「2 · 限知正文执笔」（自动挂接节拍与上章原文尾段）
node cli.cjs check ch11-draft.txt --project hit.json --min-score 85       # 离线 v3 体检（去AI味 + 正向文笔 + 6 源剧透预检）+ 门禁退出码 2
node cli.cjs check ch01.txt ch02.txt ch03.txt --project hit.json          # 黄金三章 / 多章批量合检 + 跨章重复套词统计
node cli.cjs prompt hit.json polish --draft ch11-draft.txt                # 带 v3 体检病灶导出「3 · 去 AI 味与文笔精修」指令
node cli.cjs prompt hit.json dialogue --draft ch11-v2.txt                 # 导出防剧透「4 · 人物声音与对白打磨」（注入原声例句与关系称呼）
node cli.cjs prompt hit.json review --draft ch11-final.txt                # 导出「5 · 连续性+毒点+过气三审」指令
node cli.cjs prompt hit.json faction --out ch11-worldtick.txt             # 导出「8 · 幕间反派与势力推演」（按对手限知视角防降智）
node cli.cjs prompt hit.json extract --draft ch11-final.txt               # 导出「6 · 章后 JSON 档案抽取」指令
node cli.cjs apply hit.json ch11-delta.json --advance --dry-run           # 预演并校验 JSON 增量（含人物/关系变更）
node cli.cjs apply hit.json ch11-delta.json --advance                     # 写入档案并自动推进到下一章
```

## 维护与构建

修改 `src/` 内的 Markdown、样式和脚本后，在项目根目录运行 `node build.cjs` 编译全部离线交付物并执行完整单元测试与 CLI 端到端测试（需带 `zlib.crc32` 与原生 `fetch` 的 Node.js，已在 Node.js 26 下验证，无第三方依赖）。运行 `node build.cjs --all` 另生成 `长篇小说开发框架.zip`。

请将书稿、试读回复、私人合同和导出的项目文件保存在代码库之外。所附平台数据是有日期的取样，投稿前请按目标平台最新官方规则核对要求。

## 六轮编辑记录

1. **入口与交付**：重写首屏与现场回报，第 7 节新增竞技与甜恋首屏，第 27 节与工作台接入 14 类前三章试排路径。
2. **中段与结局**：补齐跨卷线索改变比赛的中间步骤，修正决赛分段与累计用时，工作台新增近十章复查与线索反向回查。
3. **试读与改稿**：第 20 节与工作台支持单变量 A/B 试读，独立导出 A/B 稿并登记去重留存复盘。
4. **面向高质量爆款与 AI 工业化闭环**：手册扩充至 34 节、模板扩充至 20 张；升级至 `CN-NOVEL-4`，新增平台卡点、近十章情绪心电图、离线去 AI 味体检与 `cli.cjs`。
5. **深度审计加固与新一代去 AI 味指纹**：修复示范案手艺兑现时序与多视角增量边界缺陷；视角资料强制保活规则/声音/近 2 章状态；`lintDraft` 升级 v2 并加入本地剧透预检、对白打磨与 CLI 质量门禁。
6. **实时热点引擎、多元题材文风、正向文笔体检与人物一等公民档案（本轮）**：
   - 项目格式升级至 `CN-NOVEL-5`（100% 无损兼容 `CN-NOVEL-1/2/3/4`）：新增一等公民 **`characters`（人物档案与多维声音 DNA）**、**`relations`（有向双向关系图谱）**、**`trends`（实时热点雷达与过气雷区账本）**、`clues.scale`（多层错峰期待栈）及 `meta` 文风预设/标杆样段/爽感引擎/出场名单/禁写词表字段。
   - **实时热点双通道引擎**：新增零依赖 `src/trends.js` 与 `cli.cjs trends fetch/import/diff/status`，支持原生 `fetch` 拉取公开新书/黑马榜与自定义 JSON/RSS 源、标准化 `TREND-PACK-1` 协议一键导入、跨期黑马/红海差分、14 天 TTL 鲜度门禁，并自动注入「0 · 实时热点调研采集」「7 · 开书压测」与「5 · 三维审稿」。
   - **多元文风与正向文笔 v3 体检**：内置 6 大题材自适应文风 Profile（古言/仙侠自动拦截现代职场违和词，科幻/悬疑放宽低对话与推演段）与 7 大爽感引擎；`lintDraft` 升级四维 100 分（新增句长变速 CV、多感官通道、局部复读实词、连续纯对话漂浮、碎片换行诗与 **6 源全维剧透预检**）。
   - **实体别名自动召回与九步闭环打通**：支持出场人物别名自动召回公开画像与关系（严格剥离私密算盘与关系隐瞒）；CLI 与工作台全面打通 `beat → write` 节拍挂载与 `--prev` 上章原文收尾 500 字衔接；新增「8 · 幕间反派与势力推演（World Tick）」根治对手降智；手册扩充至 **36 节**，模板扩充至 **22 张**。
