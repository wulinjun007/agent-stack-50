# 自媒体研究工作流：候选研究与复现说明

核验日：2026-12-13。统一样题：以 Google Trends 官方说明和其余四条真实公开资料制作一张科普选题卡，列出受众疑问、可核实事实与原文链接、反证方向及未知项；人工审核后再使用。只输入脱敏资料；不自动发布。

检索：GitHub 搜索 `social media research automation` 按 stars 降序前 20；另外用 web 查询 `github social media research automation TrendRadar BettaFish MediaCrawler`、`github open source workflow orchestration local llm human approval workflow checkpoint n8n dify langgraph`，再按可为样题输入、研究或编排提供功能筛选。搜索结果掺杂营销机器人、抓取器、空描述项目；当前仅能确认下列 7 个有参考价值。它们不是全球全部合格项目，也不能被描述为已完成用户要求的 20 项排名。

## 暂定排序：文档证据，不是实测成绩

只评价本次可见的 7 个候选，实际不足 20；其余仓库尚未达到逐项证据门槛。每项四个维度按 0–5 打主观研究分：业务适配、模型协同、追踪恢复、维护许可；总分 = 前三项分别乘 8、6、4，第四项乘 2。分数表示**已见文档对本样题的适配程度**，不是实现性能或真实质量的测量；尚未找到的能力保守扣分，不等同功能不存在。模型按任务自动选择、数据驻留位置、恢复准确性和许可范围必须在具体部署后复核，排名可随实测变化。Stars 仅在总分相同时作为辅助参考，不能取代价值判断。

| 暂排 | 项目（固定 HEAD） | 业务 /5 | 本地远程 /5 | 追踪恢复 /5 | 维护许可 /5 | 总分 /100 | 当前证据与缺口 |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | [LangGraph](https://github.com/langchain-ai/langgraph/tree/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db) | 3 | 4 | 5 | 4 | 76 | 文档可见图状态、检查点与中断；框架需自行开发，未安装；并不等于现成创作客户端 |
| 2 | [Dify](https://github.com/langgenius/dify/tree/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5) | 4 | 4 | 3 | 3 | 74 | 文档可见工作流与模型配置，具体断点、授权条件及本机运行未验证 |
| 3 | [GPT Researcher](https://github.com/assafelovic/gpt-researcher/tree/38bfe6814ef48dd9b8787b5f851a3c18236848ef) | 5 | 3 | 2 | 4 | 74 | 文档可见研究、报告及来源；实际模型路由与失败恢复未验证 |
| 4 | [n8n](https://github.com/n8n-io/n8n/tree/62f9362faa80d5e1bc160641f6c78eebc75050ef) | 3 | 4 | 3 | 3 | 66 | 文档可见可视化流程和集成；需构建业务流程，注意许可条款 |
| 5 | [TrendRadar](https://github.com/sansan0/TrendRadar/tree/c4dd6063814018585399bcbc3d1a3d06c02bc7aa) | 4 | 3 | 1 | 4 | 62 | 文档可见热点/RSS/AI 摘要与模型配置；现有旧版只试过 CLI 帮助，非完整工作流 |
| 6 | [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/tree/53ac2230e3c7d90cc66c7cb31a61bab70862bda9) | 3 | 4 | 1 | 4 | 60 | 文档可见本地知识库与模型使用；交接与断点恢复未验证 |
| 7 | [Open WebUI](https://github.com/open-webui/open-webui/tree/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28) | 2 | 4 | 1 | 3 | 50 | 文档可见 Ollama 与 OpenAI API 兼容入口；手选模型不等于自动路由或多智能体交接 |

平分顺序按 2026-12-13 API 快照 Stars：Dify 162,954 高于 GPT Researcher 31,163。许可证请查看固定版本下的 LICENSE：LangGraph MIT、GPT Researcher Apache-2.0、TrendRadar GPL-3.0；Dify、Open WebUI、n8n 的许可与分发使用条件需按相应仓库条款核对；AnythingLLM 依实际部署版本 LICENSE 复核。分数取决于本次问题、采证和主观尺度，不是可推广的质量排名。

## 七个项目逐项图解与交接边界

下方全部为**依据官方文档重绘的机制示意**，不是真实截图，也不是本机成功运行记录。客户端与存储均取决于部署配置；本地安装界面不保证推理或数据永远留在本机。

### 1. LangGraph · 检查点与人工暂停

`本地程序输入 → 状态图节点 → interrupt 等待审阅 → checkpointer → 恢复或修订`

[固定版本仓库](https://github.com/langchain-ai/langgraph/tree/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db) · [中断与持久化说明](https://docs.langchain.com/oss/python/langgraph/interrupts)。运行位置由自己部署的 Python 服务决定；推理在所配置本地或远程提供方；节点通过状态交接；持久保存要配置存储。**可借鉴：** 将每个步骤和来源绑定版本及 thread ID。状态：文档可见，未实测。检查点不保证外部副作用恰好执行一次；重试时须另做幂等控制。

### 2. Dify · 可视化工作流

`浏览器打开自部署服务 → 上传资料 → Workflow / 模型节点 → 审阅 → 输出`

[固定版本仓库](https://github.com/langgenius/dify/tree/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5) · [工作流文档](https://docs.dify.ai/en/use-dify/nodes/start)。服务可自托管；模型位置由节点配置决定；节点用变量传值，存储和记录依部署配置。**可借鉴：** 让输入、生成、审查有可视化的步骤。状态：文档可见，运行、自动选模型和断点未实测。

### 3. GPT Researcher · 资料与报告

`研究问题 → 资料发现 → 研究与来源汇总 → 报告 → 人工核对`

[固定版本仓库](https://github.com/assafelovic/gpt-researcher/tree/38bfe6814ef48dd9b8787b5f851a3c18236848ef)。可自行部署；研究任务、模型服务和联网检索的位置由配置决定；不同研究步骤如何交接、产物存放及失败恢复须查看相应版本配置。**可借鉴：** 报告中的来源与研究结论绑定。状态：文档可见，未实测。

### 4. n8n · 节点编排

`手动触发 → 读取来源 → 模型节点 → 人工审核 → 保存执行记录`

[固定版本仓库](https://github.com/n8n-io/n8n/tree/62f9362faa80d5e1bc160641f6c78eebc75050ef) · [许可说明](https://github.com/n8n-io/n8n/blob/master/docs/backend/licensing.md)。可自部署；数据与推理的位置按连接的节点和服务而定；节点传递结果，执行历史依实例配置。**可借鉴：** 明确展示每一步输入输出和失败节点。状态：文档可见，恢复和幂等未实测。

### 5. TrendRadar · 选题信号入口

`热点 / RSS → 关键词筛选 → AI 汇总 → 原文链接 → 人工选题`

[固定版本仓库](https://github.com/sansan0/TrendRadar/tree/c4dd6063814018585399bcbc3d1a3d06c02bc7aa)。可本地运行；模型在配置的 Ollama 或远程服务中推理；热点收集与摘要由程序衔接，数据位置由配置决定。**可借鉴：** 在选题卡保留原始入口。状态：旧版 CLI 帮助可启动；五来源任务未跑通。热点并不能证明用户需求。

### 6. AnythingLLM · 私有资料问答

`导入来源 → 工作区 Workspace → 选择模型 → 引用问答 → 人工查原文`

[固定版本仓库](https://github.com/Mintplex-Labs/anything-llm/tree/53ac2230e3c7d90cc66c7cb31a61bab70862bda9)。可在本地客户端运行；推理可能走本地或远程供应商，按实际配置；存储与多智能体交接依部署配置。**可借鉴：** 给资料建立可追溯的工作区。状态：文档可见，实际引用与恢复未测。

### 7. Open WebUI · 模型入口

`本地浏览器 → 自部署界面 → 手选 Ollama / 远程 API → 输出 → 人工核验`

[固定版本仓库](https://github.com/open-webui/open-webui/tree/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28)。自托管服务可在本机；推理和内容是否离开本机取决于所选端点。模型手动切换、任务自动路由和多智能体协作是三件事，后两者未实测。**可借鉴：** 将模型与任务输出关联。状态：文档可见。

## 运行路径（机制示意）

正常：手动收集公开来源 → 本地保存原文与 URL → 本地模型提取事实 → 远程模型可选做反证 → 人工核对 → 保存选题卡。

超时：某次调用超时 → 标记该节点失败 → 保留来源和已完成节点 → 显示重试；重复写入需运行 ID 与幂等键。LangGraph 文档说明重放可能重新执行尚未完成的任务，必须为写入设计幂等，检查点不自动保证 exactly once：[官方文档](https://github.com/langchain-ai/docs/blob/main/src/oss/langgraph/functional-api.mdx)。

人工退回：审核 → 标出缺失事实或错误来源 → 只重做被退回节点 → 保留上版与修改记录。以上均为建议架构，不代表当前网站已实现。

## 每项的复制试跑指令

在项目已正确安装并配置后，把以下指令粘贴到对应项目的任务输入框；不同产品需按界面连接节点或模型。本指令为自然语言样题，不能自动创建未配置的流程。

> 输入：五条已公开的来源及原始 URL，其中一条为 https://support.google.com/trends/answer/4365533 。动作：提取 3 个有出处的事实，写出适合普通观众的一个选题、一个可能推翻选题的证据方向、三个无法确认的事项；保留引用，不发布。通过：每条事实可回到对应原文，明确未知项，人工能退回修订。

TrendRadar：先配置 RSS/来源和关键词收集，再把结果作为上述样题输入；通过条件增加可查看原始链接。GPT Researcher：将样题作为研究问题，检查报告引用并留存运行日志。LangGraph：编排资料输入、提取、人工审核、存储四节点，使用持久 checkpointer 和 thread_id；主动中断恢复，检查已写入 ID 只出现一次。Dify：在自托管工作流中配置输入、模型、输出节点与人工审查；记录运行状态和数据去向。AnythingLLM：导入脱敏来源文档到工作区，按上面样题问答；检查引用是否指向实际原文。Open WebUI：先选本地 Ollama 模型，重复相同输入后再人工选远程模型，比较引用与错误；不能据此称自动模型分配。n8n：配置手动触发、读取来源、模型与人工审核节点，保存执行记录；检查超时后的重试有无重复写入。

## 本机检查

2026-12-13 检查发现 Ollama 本地服务监听 127.0.0.1:11434，本机有 qwen3:4b；`docker`、`python3`、`node` 命令可见；本机存在 TrendRadar 旧工作副本，版本 792bcc3。默认 Python 环境的 langgraph 与 gpt_researcher 模块未发现。这些只是环境检查，不证明完整运行，不代表 Docker 守护进程正常，也不证明远程凭证可用。因而顶部三项同输入全流程、本地加远程、多智能体交接、超时恢复均尚待实际试跑。

推荐优先移植的机制是**来源与步骤绑定的持久检查点**：每步保存输入版本、来源 URL、模型和状态，人工可退回某一步；恢复前检查幂等键。当前静态网站没有模型后端和调度服务，该机制需要新的运行组件，不能仅靠修改 GitHub Pages 静态页面实现。

### 单模型基线实际记录

对本机 Ollama `qwen3:4b` 发起一次非流式调用，输入为一条人工提供的 Google Trends 描述，要求输出受众问题、选题、事实、反证方向和未知项；`num_predict=300`，耗时 35.41 秒。返回内容是展开思考过程，中途截断，未形成完整选题卡，判定**未通过**。没有提供五条来源，因此本次只是单条文本生成可行性检查，不能视为五来源的基线，也不能替代前 3 个项目的同样题测试。无人工修改、无远程模型调用、无交接或故障恢复测试。下一次应限制只输出结构化结果并提高输出限额，同时保留原始链接，以同一输入对比；是否有改善需要实际复测。

### 统一五来源基线与前三名可运行性检查

同一脱敏输入包含五条公开来源及人工摘录：Google Trends 指数、YouTube Analytics 维度和视频留存、OpenAI eval 指南、Apple 排版指南，要求输出受众问题、标题、三个编号事实、反证方向及三个未知；链接分别为 [Trends](https://support.google.com/trends/answer/4365533)、[Analytics 数据模型](https://developers.google.com/youtube/analytics/data_model)、[留存报告](https://support.google.com/youtube/answer/9314415)、[评估指南](https://developers.openai.com/api/docs/guides/evaluation-best-practices)、[排版](https://developer.apple.com/design/human-interface-guidelines/typography)。

2026-12-13 本机 Ollama qwen3:4b，temperature=0、num_predict=500、think=false，一次非流式调用耗时 **22.45 秒**，返回 `done_reason=length`：回复停留在复述任务和计划阶段，未输出完整选题卡。按预设通过条件判定**未通过**，没有人工修改，也不能据此判断模型对其他输入的表现；输入只是人工整理的公开摘要，并未由模型自行读取原文。此前单来源测试耗时 35.41 秒也未完成。

前三项运行前检查：LangGraph 和 GPT Researcher 未在当前 Python 环境中发现；Dify 自托管常用途径依赖 Docker，本机 Docker 客户端未连上 daemon。因而三项的同样题运行、远程模型、本地/远程交接、超时重试、人工退回与去重均**未验证**。TrendRadar 旧版 `python -m trendradar --help` 返回正常帮助，仅证明该命令可启动；未执行采集、模型调用或通知发送。

复现前先按固定版本官方文档安装、检查许可和数据去向，准备五条公开样本并连接经授权的模型；分别记录实际模型名、开始结束时间、失败信息与人工修改。将自然语言样题用于一个功能测试，再在可控沙箱中主动制造超时与退回，核对产物保存与重复写入；未做这些步骤前不能标实测通过。

## 追加检索：待核验的业务候选

中文检索词“自媒体 选题 调研 自动化 AI 工作流 开源”“创作者 内容 趋势 分析 自媒体 智能体 项目”另发现下列候选。它们更贴近业务，应在选择前核查源码、许可证、固定版本、安全与实际运行；当前没有足够证据给它们打分或与上表直接排序，不能把上表称为完整的全球前 7。

- [ai-trend-publish](https://github.com/liyown/ai-trend-publish)：README 描述选题、审稿、运行步骤与 dry-run 产物；模型协同、恢复与本机实测未知。
- [ContentFlow](https://github.com/tinylion1024/ContentFlow)：README 描述可视化内容流水线与兼容接口；任务交接、恢复与本机实测未知。
- [ai-self-media-tools](https://github.com/mage0535/ai-self-media-tools)：README 描述多平台内容运营流程；是否为可独立运行的完整工作台、模型协同及实测结果未知。
