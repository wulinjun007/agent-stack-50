# 研究基准与验收

## 基准方法

检索日期：2026-12-13（Asia/Shanghai）；GitHub API 调用时间约 2026-12-12 20:23 UTC。

三组搜索都限定在公开 GitHub 仓库，排除 archived 与 fork，检索名称和描述，按 Stars 由高到低，抓取前 20 项：

1. [`social media research in:name,description archived:false fork:false`](https://github.com/search?q=social+media+research+in%3Aname%2Cdescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)
2. [`creator research in:name,description archived:false fork:false`](https://github.com/search?q=creator+research+in%3Aname%2Cdescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)
3. [`social media in:name,description archived:false fork:false`](https://github.com/search?q=social+media+in%3Aname%2Cdescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)

搜索结果按热度排列并包含大量无关项。页面保留原始榜单，不将它伪装成相关性榜单；工具目录另外按工作流定位人工归类。Star、README 自述、许可字段和最近更新时间只用作线索。它们不能单独证明质量、真实可运行、安全性、合规性或商业价值。

## 设计参考

- [Apple HIG：Typography](https://developer.apple.com/design/human-interface-guidelines/typography)：层级、字体可读性与系统字体。
- [Apple HIG：Color](https://developer.apple.com/design/human-interface-guidelines/color)：用色一致、避免只靠颜色表达信息。
- [Apple HIG：Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)：桌面导航、键盘操作与空间使用。
- [Apple HIG：Materials](https://developer.apple.com/design/human-interface-guidelines/materials)：材质承担层次作用并确保文字对比度。

本网站以这些原则作为风格参照，不是 Apple 产品，也不使用 Apple 商标或标志。

## 验收表

| 要求 | 可观察标准 | 检查方式 | 结果 |
|---|---|---|---|
| 工作流覆盖 | 页面呈现发现、收集、整理、分析、产出、复盘，并关联项目 | 对照既有《自媒体竞品调研链路》《自媒体优质内容抓取、分析、提炼、推送》资料 | 已完成：六阶段流程、方法卡与内容验证闭环均在页面呈现。 |
| 项目目录 | 30 个历史 canonical 仓库 + 4 个本次新增项目；每项含原仓库链接、快照指标、状态/边界 | 对照 `assets/data/projects.json` 与 UI 计数、抽查原仓库 | 已完成：页面加载 34 项；Flowise 与 MediaCrawler 标记归档，MediaCrawler 说明代码已删除；项目卡片带原仓库链接与数据边界。 |
| 搜索证据 | 3 个查询，各保存 20 个排名结果、完整条件、时间与热度声明 | 对照 `assets/data/github-benchmarks.json` 与页面 Top 20 | 已完成：三组检索各有 20 项；页面保留检索式、时间、Stars 降序和热度不代表质量的说明。 |
| 全球入口 | YouTube、TikTok、Meta、X 等官方入口写明限制并可直达官方文档 | 对照 `docs/source-notes.md` 和页面官方链接 | 已完成：全球平台与中国平台入口、授权差异和官方文档链接均可见。 |
| 视觉与交互 | 桌面侧栏、搜索/阶段筛选、主题切换、移动布局、键盘焦点和可读对比 | Chrome 检查桌面与手机宽度，实际点击筛选和跳转 | 已完成：桌面/390px 窄屏布局已查看；线上搜索返回 1 项、阶段筛选返回 3 项，主题切换正常，重置后 34 项全部显示。 |
| 发布隔离 | 公开仓库不包含本机路径、数据库、采集记录、凭据或原始私有材料 | 推送前文件清点；远端 tree 与 GitHub Pages 检查 | 已完成：公开目录为 `wulinjun007/agent-stack-50/creator-research-atlas`；只含站点资源和公开调研数据，无本机数据库、登录态或凭据。 |
| 发布与入口 | GitHub Pages 可访问，桌面入口指向已发布网站 | GitHub Pages 状态、Chrome 打开线上网址、检查 `.webloc` 内容 | 已完成：Pages 显示 `built`；页面、脚本、项目 JSON 为 HTTP 200；桌面 `.webloc` 指向线上工作台。新仓库创建受 GitHub 二级速率限制，本次使用现有 Pages 子目录完成发布。 |
