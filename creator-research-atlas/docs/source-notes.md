# 来源与事实边界

页面中的每个外部项目与平台入口均链接原始 GitHub 仓库或官方文档。这里记录来源在网站中的作用，以及本次核对边界。

## 用户现有资料

- 《自媒体竞品调研链路》：初始工具目录和中文平台研究场景。内容的历史许可/维护状态已用本次仓库快照重新核对。
- 《自媒体优质内容抓取 → 分析 → 提炼 → 推送》：内容雷达、来源订阅和摘要工作流的主题结构。
- 《自媒体竞品调研链路：商业方向 AI 循环系统》：输入、处理、输出、分发、成交、反馈、优化循环；网站保留为研究框架，不把旧商业评分当作当前市场验证。
- 本地工作台 `data/catalog.json`：31 条项目目录记录。Firecrawl 有两个旧仓库地址归并到同一 canonical 仓库后，目录为 30 个唯一项目。

以上本地文件没有复制到发布仓库；只保留经过重组的主题说明和公开链接，不展示源文件路径或用户本机研究数据。

## GitHub 项目

- [Social Media Research Skills](https://github.com/ScrapeCreators/social-media-research-skills)：仓库 README 写明使用 ScrapeCreators API key；因此列为 API 依赖的研究流程样例，不暗示服务免费或经过运行验证。
- [Creator Buddy](https://github.com/SpaceZephyr/creator-buddy)：创作流程 Skill 集合；仓库 API 元数据未识别 SPDX 许可证，复用前需自行确认仓库当前许可和每个连接器。
- [Easel](https://github.com/ZJU-REAL/Easel)：跨平台创作者 Agent 的仓库示例；本次只核对 README/仓库元数据，不声称已经运行。
- [MediaCrawler](https://github.com/NanmiCoder/MediaCrawler)：当前仓库页面为归档状态，维护者公告称项目永久停止维护并删除所有原始代码。网站仅作历史记录和状态警示，未复制其代码或指导重建。
- [Flowise](https://github.com/FlowiseAI/Flowise)：本次 GitHub API 返回 `archived=true`；旧目录里的活跃暗示不再适用。
- [GitHub Pages 官方文档](https://docs.github.com/en/pages/getting-started-with-github-pages)：静态发布流程参考。

完整结果见 `assets/data/projects.json` 和 `assets/data/github-benchmarks.json`。项目 API 许可字段为空时只标注“API 未识别”，不推断许可证不存在；元数据不等同源码审计。

## Apple 设计指南

- [Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Color](https://developer.apple.com/design/human-interface-guidelines/color)
- [Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)
- [Materials](https://developer.apple.com/design/human-interface-guidelines/materials)

## 全球平台官方数据入口

- [YouTube Data API overview](https://developers.google.com/youtube/data)：公开视频、频道、播放列表、评论等 API 能力；调用使用项目配额。创作者本人数据与公开元数据需区分。
- [TikTok Research Tools](https://developers.tiktok.com/products/research-api) 与 [资格 FAQ](https://developers.tiktok.com/docs/en/research-api-faq/)：特定地区/机构的研究者需要申请并获批。官方 FAQ 明确一般商业创作者不能使用 Research Tools。
- [Meta Content Library and API](https://developers.facebook.com/documentation/meta-content-library)：受控访问的研究工具，需申请批准；不等于普通创作者的分析后台。
- [Meta Insights APIs](https://developers.facebook.com/docs/insights/overview)：Meta 的授权 Insights API 入口。
- [X Developer Platform](https://developer.x.com/en/docs)：官方 API 文档；具体可用性、配额、成本应在使用前重新查看。
- [Reddit Data API 文档](https://www.reddit.com/dev/api/) 与 [Data API Wiki](https://support.reddithelp.com/hc/en-us/articles/16160319875092-Reddit-Data-API-Wiki)：官方数据接口说明；访问需遵守当前 Developer/Data API Terms 和申请要求。
- [LinkedIn Developer](https://developer.linkedin.com/) 与 [API access guidance](https://www.linkedin.com/help/linkedin/answer/a525039)：按 API 产品申请相应权限。
- [小红书开放平台](https://openaccount.xiaohongshu.com/docs/quick-start)：所列 quick start 是应用授权接入示例，不代表公开竞品数据搜索接口。
- [抖音开放平台](https://developer.open-douyin.com/docs/resource/zh-CN/dop/ability/common-solution)：所列能力需按开发者应用和用户授权路径核实。
- [哔哩哔哩直播开放平台](https://open-live.bilibili.com/)：链接范围为直播开发能力，不代表全部站内内容分析 API。

本网站没有将公众号、知乎、小红书或抖音的一般内容搜索 API 描述为可自由调用；需按账号类型、具体产品和当期开放能力逐项复核。

平台政策、字段、资格、配额和价格可能变化，网站显示核对日期并链接官方页面，使用前应复查。
