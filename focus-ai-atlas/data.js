window.FOCUS_DATA = {
  "title": "Focus · 一个人，一支 AI 团队",
  "checkedAt": "2026-12-13",
  "timezone": "Asia/Shanghai",
  "scope": "公开资料静态研究；产品与机制未在用户环境运行验证",
  "capabilityDefinitions": {
    "provided": "当前仓库或官方资料明确提供机制，未运行验证",
    "configure": "已有相应机制，需按执行环境、权限和工具配置",
    "build": "需要自行开发、集成或设计该业务能力"
  },
  "projects": [
    {
      "id": "paperclip",
      "name": "Paperclip",
      "repo": "paperclipai/paperclip",
      "url": "https://github.com/paperclipai/paperclip",
      "direction": "多 AI 总控",
      "tagline": "你定目标，AI 分工，进度一处核对",
      "summary": "把目标、任务、执行 Agent、审批、产物与成本放在同一管理入口。适合先接少量执行者，验证委派到交付的闭环，再扩大团队。",
      "bestFor": "希望自己只管目标、关键决定和验收，需要统一管理多个执行者的人。",
      "advantages": [
        "目标、任务、运行与产物集中管理",
        "有权限的 AI 可提交新助手创建请求",
        "周期任务、Skill 测试与版本恢复有现成入口"
      ],
      "limitations": [
        "仍需配置执行者、模型入口与业务验收",
        "预算依赖上报用量，在途工作可能超额",
        "恢复限于适配器支持的失败场景"
      ],
      "modelAccess": "通过适配器连接 Codex、Claude Code、OpenClaw 等执行者；有 API 与相应订阅登录路线，实际账号、模型和额度须验证。",
      "setup": "medium",
      "form": "产品",
      "license": "MIT",
      "capabilities": {
        "dashboard": "provided",
        "delegation": "provided",
        "automation": "configure",
        "recovery": "configure",
        "createAgent": "configure"
      },
      "sources": [
        {
          "title": "当前 README 与产品边界",
          "url": "https://github.com/paperclipai/paperclip/blob/master/README.md"
        },
        {
          "title": "有治理约束的新 Agent 创建流程",
          "url": "https://github.com/paperclipai/paperclip/blob/master/skills/paperclip-create-agent/SKILL.md"
        },
        {
          "title": "周期任务与触发机制",
          "url": "https://docs.paperclip.ing/guides/projects-workflow/routines/"
        },
        {
          "title": "Skill 创建、测试与版本管理",
          "url": "https://docs.paperclip.ing/guides/org/skills/"
        },
        {
          "title": "预算执行源码",
          "url": "https://github.com/paperclipai/paperclip/blob/master/server/src/services/budgets.ts"
        },
        {
          "title": "MIT 许可证",
          "url": "https://github.com/paperclipai/paperclip/blob/master/LICENSE"
        }
      ],
      "checkedAt": "2026-12-13"
    },
    {
      "id": "openclaw",
      "name": "OpenClaw",
      "repo": "openclaw/openclaw",
      "url": "https://github.com/openclaw/openclaw",
      "direction": "常驻个人助理",
      "tagline": "把日常工作交给一个常驻助理",
      "summary": "以常驻 Gateway 和主要会话承接任务，派发后台子 Agent，按计划或事件执行并回报。适合把研究、整理和工具操作集中到一个入口。",
      "bestFor": "日常工作从聊天入口进入，希望减少切换窗口和手工传材料的人。",
      "advantages": [
        "主会话可派发并查看后台子任务",
        "内置持久计划任务与渠道回报",
        "托管及本地模型、工具和渠道可配置"
      ],
      "limitations": [
        "需常开 Gateway，机器休眠会影响任务",
        "优雅重启恢复需权限有效，崩溃不保证",
        "运行记录仍需对应业务产物与验收"
      ],
      "modelAccess": "支持托管与本地模型，提供 Codex／ChatGPT OAuth 等认证路线；凭证、账号额度及运行时条件须按实际配置核验。",
      "setup": "medium",
      "form": "产品",
      "license": "MIT",
      "capabilities": {
        "dashboard": "provided",
        "delegation": "provided",
        "automation": "configure",
        "recovery": "configure",
        "createAgent": "build"
      },
      "sources": [
        {
          "title": "当前 README 与部署入口",
          "url": "https://github.com/openclaw/openclaw/blob/main/README.md"
        },
        {
          "title": "后台子 Agent 与管理界面",
          "url": "https://docs.openclaw.ai/tools/subagents"
        },
        {
          "title": "优雅重启、崩溃与停止边界",
          "url": "https://docs.openclaw.ai/tools/subagents/operations"
        },
        {
          "title": "计划任务与持久调度",
          "url": "https://docs.openclaw.ai/automation/cron-jobs"
        },
        {
          "title": "OAuth 与模型认证路线",
          "url": "https://docs.openclaw.ai/concepts/oauth"
        },
        {
          "title": "MIT 许可证",
          "url": "https://github.com/openclaw/openclaw/blob/main/LICENSE"
        }
      ],
      "checkedAt": "2026-12-13"
    },
    {
      "id": "openhands",
      "name": "OpenHands Agent Canvas",
      "repo": "OpenHands/OpenHands",
      "url": "https://github.com/OpenHands/OpenHands",
      "direction": "编程与造工具",
      "tagline": "让编程助手交付能运行的工具",
      "summary": "自托管的编程 Agent 工作台，可连接本机、远程及容器后端，组织代码会话和自动化。适合制作网页、脚本、原型及专用助手工具。",
      "bestFor": "工作以代码、网页或本地工具为主，希望统一分派并核对实际产物的人。",
      "advantages": [
        "同一界面连接多种编程助手与后端",
        "可为不同会话配置独立容器工作区",
        "可对话生成自动化并查看配置与活动"
      ],
      "limitations": [
        "侧重软件任务，不覆盖全部个人事务",
        "Automation Service 仍为 Beta",
        "保留会话不等于所有在途动作自动恢复"
      ],
      "modelAccess": "可配置 OpenHands 模型连接或 ACP 编程 CLI；同机可复用对应 CLI 登录，容器另配凭证，模型与额度由执行者决定。",
      "setup": "medium",
      "form": "产品",
      "license": "MIT",
      "capabilities": {
        "dashboard": "provided",
        "delegation": "configure",
        "automation": "configure",
        "recovery": "configure",
        "createAgent": "build"
      },
      "sources": [
        {
          "title": "当前 Agent Canvas 与组件边界",
          "url": "https://github.com/OpenHands/OpenHands/blob/main/README.md"
        },
        {
          "title": "ACP 编程助手与认证条件",
          "url": "https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents"
        },
        {
          "title": "通过对话或模板创建自动化",
          "url": "https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations"
        },
        {
          "title": "独立 Automation Service 与 Beta 状态",
          "url": "https://github.com/OpenHands/automation/blob/main/README.md"
        },
        {
          "title": "SDK 子 Agent 委派示例",
          "url": "https://github.com/OpenHands/software-agent-sdk/blob/main/examples/01_standalone_sdk/25_agent_delegation.py"
        },
        {
          "title": "自托管条件",
          "url": "https://github.com/OpenHands/OpenHands/blob/main/docs/SELF_HOSTING.md"
        },
        {
          "title": "MIT 许可证",
          "url": "https://github.com/OpenHands/OpenHands/blob/main/LICENSE"
        }
      ],
      "checkedAt": "2026-12-13"
    },
    {
      "id": "chatdev",
      "name": "ChatDev 2.0 / DevAll",
      "repo": "OpenBMB/ChatDev",
      "url": "https://github.com/OpenBMB/ChatDev",
      "direction": "可视化团队工作流",
      "tagline": "把多角色协作保存成可复用流程",
      "summary": "用可视化画布和 YAML 配置角色、工具与交接，执行时查看日志和中间产物。可结合 OpenClaw 动态创建团队，适合复用步骤清楚的重复工作。",
      "bestFor": "研究、报告或游戏原型工作已有固定步骤，想保存并反复使用团队流程的人。",
      "advantages": [
        "角色、节点与上下文交接可视化",
        "有研究、游戏开发等工作流模板",
        "支持 Python SDK 与 OpenClaw 集成"
      ],
      "limitations": [
        "当前读取的会话注册表在内存中",
        "日志留存不等于进程重启后续跑",
        "新团队仍须独立验收与权限约束"
      ],
      "modelAccess": "需配置模型 API_KEY、BASE_URL 等及所用工具；未证实直接复用网页会员，模型和额外工具费用分别计算。",
      "setup": "medium",
      "form": "工作流应用",
      "license": "Apache-2.0",
      "capabilities": {
        "dashboard": "provided",
        "delegation": "configure",
        "automation": "build",
        "recovery": "build",
        "createAgent": "configure"
      },
      "sources": [
        {
          "title": "当前 DevAll、模板与 OpenClaw 集成",
          "url": "https://github.com/OpenBMB/ChatDev/blob/main/README.md"
        },
        {
          "title": "角色、边与并发配置规范",
          "url": "https://github.com/OpenBMB/ChatDev/blob/main/docs/user_guide/en/workflow_authoring.md"
        },
        {
          "title": "研究工作流实际配置",
          "url": "https://github.com/OpenBMB/ChatDev/blob/main/yaml_instance/deep_research_v1.yaml"
        },
        {
          "title": "当前内存会话注册表",
          "url": "https://github.com/OpenBMB/ChatDev/blob/main/server/services/session_store.py"
        },
        {
          "title": "Apache-2.0 许可证",
          "url": "https://github.com/OpenBMB/ChatDev/blob/main/LICENSE"
        }
      ],
      "checkedAt": "2026-12-13"
    },
    {
      "id": "langgraph",
      "name": "LangGraph",
      "repo": "langchain-ai/langgraph",
      "url": "https://github.com/langchain-ai/langgraph",
      "direction": "可靠执行底座",
      "tagline": "给长任务加上状态、门禁与恢复",
      "summary": "为长期、有状态任务提供图编排、检查点和人工中断机制。适合在现有系统确有恢复与控制需求时增量采用，管理界面和业务规则仍需开发。",
      "bestFor": "已有 Python 系统，需要明确状态、人工门禁和中断恢复能力的人。",
      "advantages": [
        "节点、分支与状态可明确编排",
        "检查点和持久存储支持恢复",
        "可暂停等待具体决定后继续"
      ],
      "limitations": [
        "不是开箱即用的个人管理台",
        "内存检查点无法跨进程重启保留",
        "恢复会重跑节点，外部写入须去重"
      ],
      "modelAccess": "不附模型额度；自行连接模型服务或本地模型，开发及托管生态费用另计，不能默认复用网页会员。",
      "setup": "high",
      "form": "开发框架",
      "license": "MIT",
      "capabilities": {
        "dashboard": "build",
        "delegation": "build",
        "automation": "build",
        "recovery": "configure",
        "createAgent": "build"
      },
      "sources": [
        {
          "title": "当前框架定位与生态边界",
          "url": "https://github.com/langchain-ai/langgraph/blob/main/README.md"
        },
        {
          "title": "检查点、Store 与持久存储条件",
          "url": "https://docs.langchain.com/oss/python/langgraph/persistence"
        },
        {
          "title": "人工中断、恢复与副作用规则",
          "url": "https://docs.langchain.com/oss/python/langgraph/interrupts"
        },
        {
          "title": "interrupt 与恢复的当前源码",
          "url": "https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py"
        },
        {
          "title": "MIT 许可证",
          "url": "https://github.com/langchain-ai/langgraph/blob/main/LICENSE"
        }
      ],
      "checkedAt": "2026-12-13"
    }
  ],
  "globalSources": [
    {
      "id": "global-anthropic-effective-agents",
      "title": "Building effective agents",
      "organization": "Anthropic",
      "region": "美国",
      "type": "官方工程文章",
      "topic": "总控架构",
      "summary": "文章把固定代码编排的工作流与模型自主选择路径的智能体分开，介绍串联、路由、并行和主控分工等模式。作者建议先验证简单方案能否完成任务，再增加自治与框架复杂度，并提醒多智能体会带来延迟、费用和调试负担。",
      "takeaway": "把接单、预算、状态和验收写成明确规则，把需要探索的部分交给智能体。",
      "limitation": "这是厂商工程经验，原文发表于2024年且提示工具生态已变化；不是一人管理几十个AI的效果实验。",
      "url": "https://www.anthropic.com/research/building-effective-agents",
      "publishedAt": "2024-12-19",
      "checkedAt": "2026-12-13"
    },
    {
      "id": "global-anthropic-research-system",
      "title": "How we built our multi-agent research system",
      "organization": "Anthropic",
      "region": "美国",
      "type": "官方工程复盘",
      "topic": "任务委派",
      "summary": "研究系统由主控拆分问题，子智能体在独立上下文中探索，再汇总证据。复盘记录了重复劳动、过度派生、状态故障和协调瓶颈，并说明任务边界、检查点、追踪与评测如何帮助控制这些问题，适合借鉴研究任务的分工方式。",
      "takeaway": "委派单要包含目标、边界、来源、产物格式和停止条件；用户主要核对交付与异常。",
      "limitation": "内部评测和成本来自特定研究场景，不能外推个人效率；共享上下文多、依赖紧密的工作较难受益。",
      "url": "https://www.anthropic.com/research/multi-agent-research-system",
      "publishedAt": "2025-06-13",
      "checkedAt": "2026-12-13"
    },
    {
      "id": "global-deepmind-alphaevolve",
      "title": "AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms",
      "organization": "Google DeepMind",
      "region": "英国/全球研究团队",
      "type": "官方研究发布",
      "topic": "AI改进程序",
      "summary": "研究团队将语言模型提出的程序交给自动评估器验证，再用演化搜索保留和改进较好的候选。公开案例涉及算法和计算基础设施，展示了生成、执行、评分与迭代的闭环，也说明可检查的目标是这类自动改进系统的重要基础。",
      "takeaway": "让AI生成新工具或工作流时，先提供可执行的验证器，再允许搜索和迭代。",
      "limitation": "这是团队研究发布与案例报告，不是通用自我复制AI；需要可评分问题、模型和计算资源，用户收益未验证。",
      "url": "https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/",
      "publishedAt": "2025-05-14",
      "checkedAt": "2026-12-13"
    },
    {
      "id": "global-microsoft-checkpoints",
      "title": "Microsoft Agent Framework Workflows — Checkpoints",
      "organization": "Microsoft",
      "region": "美国",
      "type": "项目文档",
      "topic": "可靠恢复",
      "summary": "文档说明工作流如何保存执行器状态、待处理消息、请求响应和共享状态，并从检查点继续运行。它区分只在进程内有效的内存存储、适合单机的文件存储与云存储，帮助把暂停、恢复和审计从聊天记忆变成明确的系统能力。",
      "takeaway": "每项长任务要有持久状态和恢复路径，进度不能依赖一个聊天窗口始终在线。",
      "limitation": "文档说明能力与配置，不证明用户系统已恢复成功；内存存储不跨重启，外部操作去重仍需另行设计。页面更新日不是首发日。",
      "url": "https://learn.microsoft.com/en-us/agent-framework/workflows/checkpoints",
      "publishedAt": null,
      "checkedAt": "2026-12-13"
    },
    {
      "id": "global-langgraph-interrupts",
      "title": "LangGraph — Interrupts",
      "organization": "LangChain",
      "region": "美国/全球开源社区",
      "type": "项目文档",
      "topic": "人工介入",
      "summary": "文档给出在指定条件下暂停图执行、保存状态、等待外部输入后继续的方法，也展示批准、拒绝和编辑状态等场景。恢复需要同一线程与检查点，暂停前的外部写入可能再次执行，因此还要处理重复副作用和过期状态。",
      "takeaway": "让人只处理确实需要判断的节点，恢复时重新核对关键外部事实并防止重复写入。",
      "limitation": "暂停机制不是业务授权本身，也不自动保证外部操作只执行一次；需要持久存储、执行规则和真实恢复测试。",
      "url": "https://docs.langchain.com/oss/python/langgraph/interrupts",
      "publishedAt": null,
      "checkedAt": "2026-12-13"
    },
    {
      "id": "global-dspy-gepa",
      "title": "DSPy — Prompt Optimizing with GEPA",
      "organization": "DSPy / Stanford NLP开源项目",
      "region": "美国/全球开源社区",
      "type": "官方项目教程",
      "topic": "AI生成助手配置",
      "summary": "教程让反思模型读取样例与评分，提出新的提示指令，再运行候选并按验证集选择。它明确区分用于改写的训练集、用于挑选的验证集和最终独立测试集，提供了让AI改进专用助手配置的路径，而非依靠生成者自评。",
      "takeaway": "先固定任务样例与验收指标，让AI生成候选配置，再用未参与优化的数据决定是否替换旧版。",
      "limitation": "指标改善不等于业务收益；错误指标、数据泄漏和过拟合会误导优化。教程样例分数不能外推到用户任务。",
      "url": "https://github.com/stanfordnlp/dspy/blob/main/docs/docs/getting-started/gepa-optimization.md",
      "publishedAt": null,
      "checkedAt": "2026-12-13"
    },
    {
      "id": "global-aws-strands-factory",
      "title": "Strands Factory: how we build software with autonomous agents",
      "organization": "AWS / Strands Agents团队",
      "region": "美国/全球开发团队",
      "type": "官方工程案例",
      "topic": "AI软件工厂",
      "summary": "团队介绍按事件和计划接单、在沙箱执行并回报的软件工厂，并报告用它构建智能体运行框架。案例强调先减少需求歧义，以现有实现、测试、分阶段审查和人工验收约束产出，也把持续改进自身提示与技能区分为后续目标。",
      "takeaway": "让AI制造AI工具的可行起点，是有规格、测试、审查和可回退产物的软件工程流水线。",
      "limitation": "项目仍属实验性，案例是团队自述；需要AWS账户、部署和模型资源。常规自我改进及更广自动合并仍含计划，不能当成已完成能力。",
      "url": "https://strandsagents.com/blog/introducing-strands-factory/",
      "publishedAt": "2026-11-30",
      "checkedAt": "2026-12-13"
    },
    {
      "id": "global-openai-eval-practices",
      "title": "Evaluation best practices",
      "organization": "OpenAI",
      "region": "美国",
      "type": "官方工程指南",
      "topic": "评测与验收",
      "summary": "指南建议先定义评测目标，再收集代表真实任务的数据、选择指标、比较版本并持续补充失败样例。它强调自动评分要与人工判断校准，反对只凭感觉或通用榜单判断系统可用，适合为多智能体产物建立可重复的验收依据。",
      "takeaway": "核对的是任务完成质量、证据与人工投入，不能把AI自报完成、字数或智能体数量当成成果。",
      "limitation": "这是方法指南，示例阈值不适用于所有任务；评测数据和指标仍需按用户工作设计，自动裁判也可能偏差。",
      "url": "https://developers.openai.com/api/docs/guides/evaluation-best-practices",
      "publishedAt": null,
      "checkedAt": "2026-12-13"
    }
  ],
  "benchmark": {
    "query": "\"multi-agent\" in:name,description archived:false",
    "retrieved_at_utc": "2026-12-12T20:17:58.714521+00:00",
    "user_date": "2026-12-13",
    "user_timezone": "Asia/Shanghai",
    "api_url": "https://api.github.com/search/repositories?q=%22multi-agent%22+in%3Aname%2Cdescription+archived%3Afalse&sort=stars&order=desc&per_page=20&page=1",
    "search_url": "https://github.com/search?q=%22multi-agent%22+in%3Aname%2Cdescription+archived%3Afalse&type=repositories&s=stars&o=desc",
    "ranking": "GitHub Search REST API sort=stars,order=desc,per_page=20,page=1",
    "total_count": 160658,
    "incomplete_results": false,
    "repositories": [
      {
        "rank": 1,
        "full_name": "FoundationAgents/MetaGPT",
        "url": "https://github.com/FoundationAgents/MetaGPT",
        "stars": 71633,
        "description": "🌟 The Multi-Agent Framework: First AI Software Company, Towards Natural Language Programming",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-01-21T10:12:33Z",
        "updated_at": "2026-12-12T20:10:57Z",
        "default_branch": "main",
        "applicability": "软件公司角色与SOP参考；展示规划与产物交接，不能用角色数量证明交付能力。"
      },
      {
        "rank": 2,
        "full_name": "zhayujie/CowAgent",
        "url": "https://github.com/zhayujie/CowAgent",
        "stars": 48321,
        "description": "Open-source personal AI assistant & Agent Harness. Plans tasks, runs tools and skills, self-evolves with memory and knowledge. Multi-agent, multi-model, multi-channel. Lightweight, extensible, one-line install.",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-12-12T11:06:46Z",
        "updated_at": "2026-12-12T19:22:04Z",
        "default_branch": "master",
        "applicability": "个人助理、多模型与工具入口候选；适合对照个人注意力与任务执行层。"
      },
      {
        "rank": 3,
        "full_name": "THU-MAIC/OpenMAIC",
        "url": "https://github.com/THU-MAIC/OpenMAIC",
        "stars": 47030,
        "description": "Open Multi-Agent Interactive Classroom — Get an immersive, multi-agent learning experience in just one click",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-12-12T03:43:25Z",
        "updated_at": "2026-12-12T20:12:18Z",
        "default_branch": "main",
        "applicability": "课堂互动专用；多Agent领域示例，和个人工作总控关联有限。"
      },
      {
        "rank": 4,
        "full_name": "Yeachan-Heo/oh-my-claudecode",
        "url": "https://github.com/Yeachan-Heo/oh-my-claudecode",
        "stars": 41334,
        "description": "Teams-first Multi-agent orchestration for Claude Code",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-12-12T20:13:57Z",
        "updated_at": "2026-12-12T19:12:42Z",
        "default_branch": "main",
        "applicability": "Claude Code多Agent团队编排；用于解释代码任务并行，依赖该CLI生态。"
      },
      {
        "rank": 5,
        "full_name": "codewhale-hq/Codewhale",
        "url": "https://github.com/codewhale-hq/Codewhale",
        "stars": 41246,
        "description": "Open-source Rust coding agent for terminal, web, and desktop. Any model, multi-agent fleets, MCP & plugins, OS sandboxing, and session receipts.",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-12-12T09:49:01Z",
        "updated_at": "2026-12-12T17:12:01Z",
        "default_branch": "main",
        "applicability": "Rust代码Agent与多执行实例候选；可对照模型/插件/沙箱及会话记录机制。"
      },
      {
        "rank": 6,
        "full_name": "OpenBMB/ChatDev",
        "url": "https://github.com/OpenBMB/ChatDev",
        "stars": 34962,
        "description": "ChatDev 2.0: Dev All through LLM-powered Multi-Agent Collaboration",
        "license": {
          "key": "apache-2.0",
          "name": "Apache License 2.0",
          "spdx_id": "Apache-2.0",
          "url": "https://api.github.com/licenses/apache-2.0",
          "node_id": "MDc6TGljZW5zZTI="
        },
        "archived": false,
        "pushed_at": "2026-11-06T07:37:13Z",
        "updated_at": "2026-12-12T19:59:11Z",
        "default_branch": "main",
        "applicability": "配置Agent和工作流的平台；可示范AI生成配置/工作流，不能当作训练基础模型。"
      },
      {
        "rank": 7,
        "full_name": "openai/openai-agents-python",
        "url": "https://github.com/openai/openai-agents-python",
        "stars": 31167,
        "description": "A lightweight, powerful framework for multi-agent workflows",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-12-12T18:39:56Z",
        "updated_at": "2026-12-12T19:34:27Z",
        "default_branch": "main",
        "applicability": "Agent、工具、交接、追踪底座；适合总控原理说明，需自行搭应用。"
      },
      {
        "rank": 8,
        "full_name": "NirDiamant/GenAI_Agents",
        "url": "https://github.com/NirDiamant/GenAI_Agents",
        "stars": 25263,
        "description": "50+ tutorials and implementations for Generative AI Agent techniques, from basic conversational bots to complex multi-agent systems.",
        "license": {
          "key": "other",
          "name": "Other",
          "spdx_id": "NOASSERTION",
          "url": null,
          "node_id": "MDc6TGljZW5zZTA="
        },
        "archived": false,
        "pushed_at": "2026-11-24T09:20:28Z",
        "updated_at": "2026-12-12T20:00:49Z",
        "default_branch": "main",
        "applicability": "教程与实例集；学习入口，非现成的个人总控产品。"
      },
      {
        "rank": 9,
        "full_name": "1jehuang/jcode",
        "url": "https://github.com/1jehuang/jcode",
        "stars": 22530,
        "description": "High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-12-12T15:31:19Z",
        "updated_at": "2026-12-12T19:49:42Z",
        "default_branch": "master",
        "applicability": "面向重度多Agent编程的Harness；适用于工程执行层比较。"
      },
      {
        "rank": 10,
        "full_name": "openai/swarm",
        "url": "https://github.com/openai/swarm",
        "stars": 22294,
        "description": "Educational framework exploring ergonomic, lightweight multi-agent orchestration. Managed by OpenAI Solution team.",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-04-15T17:10:28Z",
        "updated_at": "2026-12-12T18:27:23Z",
        "default_branch": "main",
        "applicability": "教育用轻量编排；解释概念，不直接推荐为新生产系统底座。"
      },
      {
        "rank": 11,
        "full_name": "camel-ai/owl",
        "url": "https://github.com/camel-ai/owl",
        "stars": 20203,
        "description": "🦉 OWL: Optimized Workforce Learning for General Multi-Agent Assistance in Real-World Task Automation",
        "license": null,
        "archived": false,
        "pushed_at": "2026-12-07T12:46:09Z",
        "updated_at": "2026-12-12T20:00:33Z",
        "default_branch": "main",
        "applicability": "通用任务多Agent自动化；可作执行层案例，API未识别根许可，复用前需进一步核对。"
      },
      {
        "rank": 12,
        "full_name": "gastownhall/gastown",
        "url": "https://github.com/gastownhall/gastown",
        "stars": 19086,
        "description": "Gas Town - multi-agent workspace manager",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-11-14T05:08:42Z",
        "updated_at": "2026-12-12T18:00:54Z",
        "default_branch": "main",
        "applicability": "多Agent工作区管理；用于说明总控分工、任务汇总和代码工作区。"
      },
      {
        "rank": 13,
        "full_name": "muratcankoylan/Agent-Skills-for-Context-Engineering",
        "url": "https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering",
        "stars": 18516,
        "description": "A comprehensive collection of Agent Skills for context engineering, multi-agent architectures, and production agent systems. Use when building, optimizing, or debugging agent systems that require effective context management.",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-11-27T00:05:25Z",
        "updated_at": "2026-12-12T18:43:54Z",
        "default_branch": "main",
        "applicability": "上下文与Agent Skills材料集；适合角色、资料边界及协作规范。"
      },
      {
        "rank": 14,
        "full_name": "camel-ai/camel",
        "url": "https://github.com/camel-ai/camel",
        "stars": 18111,
        "description": "🐫 CAMEL: The first and the best multi-agent framework. Finding the Scaling Law of Agents. https://www.camel-ai.org",
        "license": {
          "key": "apache-2.0",
          "name": "Apache License 2.0",
          "spdx_id": "Apache-2.0",
          "url": "https://api.github.com/licenses/apache-2.0",
          "node_id": "MDc6TGljZW5zZTI="
        },
        "archived": false,
        "pushed_at": "2026-12-10T08:30:14Z",
        "updated_at": "2026-12-12T16:09:43Z",
        "default_branch": "master",
        "applicability": "多Agent研究与环境交互框架；适合实验方法，初始个人部署偏重。"
      },
      {
        "rank": 15,
        "full_name": "xbtlin/ai-berkshire",
        "url": "https://github.com/xbtlin/ai-berkshire",
        "stars": 17436,
        "description": "AI 时代的伯克希尔：支持 Claude Code / Codex / WorkBuddy 的价值投资研究框架。巴菲特·芒格·段永平·李录四大师方法论 + 多Agent并行研究。 | AI-era Berkshire: a value investing research framework for Claude Code / Codex / WorkBuddy. 4 masters' methodologies + multi-agent adversarial analysis.",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-12-12T18:49:34Z",
        "updated_at": "2026-12-12T19:30:22Z",
        "default_branch": "main",
        "applicability": "价值投资研究专用；仅借鉴证据组织，不延伸为投资建议或收益承诺。"
      },
      {
        "rank": 16,
        "full_name": "cft0808/edict",
        "url": "https://github.com/cft0808/edict",
        "stars": 17171,
        "description": "🏛️ 三省六部制 · OpenClaw Multi-Agent Orchestration System — 9 specialized AI agents with real-time dashboard, model config, and full audit trails",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-09-28T02:33:22Z",
        "updated_at": "2026-12-12T13:12:21Z",
        "default_branch": "main",
        "applicability": "中文组织化总控与看板候选；可解释审议/分派，真实执行和审批覆盖另验。"
      },
      {
        "rank": 17,
        "full_name": "HKUDS/DeepCode",
        "url": "https://github.com/HKUDS/DeepCode",
        "stars": 16921,
        "description": "\"DeepCode: Open Agentic Coding (Agent Harness & Loop Engineering & Multi-Agent Orchestration)\"",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-12-10T18:43:57Z",
        "updated_at": "2026-12-12T15:08:52Z",
        "default_branch": "main",
        "applicability": "Agent编程与工程循环；用于生成、执行和修复方向，不直接等于个人总控。"
      },
      {
        "rank": 18,
        "full_name": "raga-ai-hub/RagaAI-Catalyst",
        "url": "https://github.com/raga-ai-hub/RagaAI-Catalyst",
        "stars": 16194,
        "description": "Python SDK for Agent AI Observability, Monitoring and Evaluation Framework. Includes features like agent, llm and tools tracing, debugging multi-agentic system, self-hosted dashboard and advanced analytics with timeline and execution graph view ",
        "license": {
          "key": "apache-2.0",
          "name": "Apache License 2.0",
          "spdx_id": "Apache-2.0",
          "url": "https://api.github.com/licenses/apache-2.0",
          "node_id": "MDc6TGljZW5zZTI="
        },
        "archived": false,
        "pushed_at": "2026-02-11T14:43:33Z",
        "updated_at": "2026-12-12T15:05:34Z",
        "default_branch": "main",
        "applicability": "Agent观测与评估SDK；用于监控和失败定位，初期不必新增整套栈。"
      },
      {
        "rank": 19,
        "full_name": "NanmiCoder/cc-haha",
        "url": "https://github.com/NanmiCoder/cc-haha",
        "stars": 15818,
        "description": "本地优先的跨平台 Claude Code / AI Agent 桌面工作台：多 Agent 协作、Git Worktree、代码 Diff、技能市场、多模型、Computer Use、桌面宠物；支持微信、飞书、钉钉及 H5 等远程访问。 | Local-first Claude Code / AI Agent desktop workspace: multi-agent teams, Git worktrees, diffs, skills marketplace, multi-model, Computer Use, task-aware desktop pets; remote via WeChat, Feishu, DingTalk, Telegram, WhatsApp & H5.",
        "license": {
          "key": "other",
          "name": "Other",
          "spdx_id": "NOASSERTION",
          "url": null,
          "node_id": "MDc6TGljZW5zZTA="
        },
        "archived": false,
        "pushed_at": "2026-12-12T11:43:29Z",
        "updated_at": "2026-12-12T16:31:33Z",
        "default_branch": "main",
        "applicability": "本地Agent桌面工作区候选；多工具入口参考，NOASSERTION需读实际条款。"
      },
      {
        "rank": 20,
        "full_name": "TencentCloud/Octop",
        "url": "https://github.com/TencentCloud/Octop",
        "stars": 13372,
        "description": "A smarter, self-hosted AI assistant — multi-user, multi-agent.",
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "archived": false,
        "pushed_at": "2026-12-11T09:01:43Z",
        "updated_at": "2026-12-12T19:43:32Z",
        "default_branch": "main",
        "applicability": "自托管、多用户、多Agent助理；可对照个人与多人入口，实际权限与运行未测。"
      }
    ],
    "historical_comparison": {
      "baseline_user_date": "2026-11-10",
      "baseline_retrieved_at_utc": "2026-11-09T16:51:42.994370+00:00",
      "entered_query_top20": [
        "codewhale-hq/Codewhale",
        "TencentCloud/Octop"
      ],
      "left_query_top20": [
        "TauricResearch/TradingAgents",
        "microsoft/agent-framework"
      ],
      "interpretation": "Query snapshot difference only; not proof of project deletion, archival, code changes, quality or suitability."
    }
  }
};
