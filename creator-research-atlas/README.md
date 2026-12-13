# 创作研究地图

一个面向内容创作者、内容运营和研究者的公开工作台：把平台信息入口、开源项目、研究方法与证据边界放在同一条工作流里。

## 打开网站

线上入口：<https://wulinjun007.github.io/agent-stack-50/creator-research-atlas/>
GitHub 源文件目录：<https://github.com/wulinjun007/agent-stack-50/tree/main/creator-research-atlas>

## 内容范围

- 创作研究流程：发现、收集、整理、分析、产出、复盘。
- 项目目录：源自既有 31 条本地参考记录，合并重复/改名仓库后为 30 个；另加入 4 个本次重新检索的项目。每项链接到原始仓库。
- GitHub 排名证据：3 组检索，各保存 Stars 排序 Top 20 的快照和检索条件。
- 全球平台入口：链接平台官方 API 与研究工具说明，区分面向创作者的数据和受限研究工具。
- Apple HIG 设计参考：以系统字体、克制色彩、清晰层级和响应式布局作为设计依据；本网站与 Apple 无关联，不使用 Apple 标志。

## 深入研究与复查

- [深入研究指南](deep-research.html)：从五条公开资料构建可追溯的选题卡，包含研究闭环、决策视角、示意图与官方视频。
- [工作流候选与本机试跑](docs/automation-workbench-research.md)：7 个暂定候选与证据等级；本机模型基线未通过，完整协同和恢复未验证。
- [设计系统 Top 50 快照](docs/design-benchmark-2026-12-13.md)及[五轮设计记录](docs/design-iterations.md)。
- [性能分析与验证方案](docs/performance-review.md)：基于原站网络数据和代码阅读；未证明可提升 100 倍。

## 数据边界

仓库星数、许可证标记和最近推送时间是 2026-12-13（Asia/Shanghai）附近的 GitHub API 快照。Stars 反映关注度，不代表质量、维护可靠性、安全性或适用性。仓库卡片未经过完整源码/依赖安全审计，也不代表已安装或跑通。许可字段为空时表示 GitHub API 未识别到 SPDX 许可证；请打开仓库确认。

MediaCrawler 仓库目前已归档，维护者公告表示停止维护并删除原代码。网站只保留历史状态说明，不复制原代码，也不把旧本地安装记录当作当前可用建议。Flowise 仓库同样在本次快照中显示为归档状态。

网站是静态 GitHub Pages 页面，不连接本机调研台，不访问 Google Chrome 登录态，不存储任何平台凭据或私有内容。

## 本地预览

用任意静态文件服务器打开仓库根目录即可；页面无构建步骤或第三方 CDN 依赖。例如：

```sh
python3 -m http.server 8000
```

然后打开 `http://127.0.0.1:8000/`。

## 资料

- [任务范围与约定](docs/task-agreement.md)
- [研究基准与验收记录](docs/benchmark-and-acceptance.md)
- [来源与事实边界](docs/source-notes.md)
- [发布前后核验记录](docs/qa.md)
- [GitHub Top 20 原始快照](assets/data/github-benchmarks.json)
- [项目元数据快照](assets/data/projects.json)

## 许可

当前未附加项目许可证；公开可见不自动授予代码、文字或研究资料的再使用权限。

## 部署

GitHub 当前暂时限制新仓库创建，因此本项目发布在现有的 `wulinjun007/agent-stack-50` Pages 站点下，目录为 `creator-research-atlas/`。向该仓库的 `main` 分支添加本目录后，GitHub Pages 会从根目录来源发布它。此工作台仍保留为独立源目录；本目录内的 `.github/workflows/pages.yml` 是迁移到独立仓库时可用的 Actions 工作流模板。
