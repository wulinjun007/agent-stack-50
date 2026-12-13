# 深入研究页面：五轮设计修改记录

日期：2026-12-13（Asia/Shanghai）。范围：`deep-research.html`；沿用原站的字号、系统字体、配色变量与已有研究内容。以下记录的是代码层面的五轮增量修改，不代表用户已经验收或第三方验证“没有 AI 感”。

参考：[Apple 设计原则](https://developer.apple.com/design/human-interface-guidelines/design-principles/)、[Apple 字体规范](https://developer.apple.com/design/human-interface-guidelines/typography/)、[Apple 动效规范](https://developer.apple.com/design/human-interface-guidelines/motion/)、[Primer CSS](https://github.com/primer/css) 的结构化与可访问组件做法，以及 [anti-ai-slop](https://github.com/muris11/anti-ai-slop) 和 [anti-ai-slop-design](https://github.com/jalaalrd/anti-ai-slop-design) 提醒避免套话、同质卡片和无依据装饰；项目可见不等于通过质量认证。前 50 的检索及边界见 [设计榜记录](design-benchmark-2026-12-13.md)。

| 轮次 | 观察到的问题 | 本轮具体修改 |
| --- | --- | --- |
| 1 · 信息入口 | 首屏只有抽象口号，读者难知道手头要完成什么 | 标题改为具体动作；把五来源样题拆成输入、交付和通过条件；保留可复制需求入口。 |
| 2 · 版式节奏 | 多个相同卡片连续出现，视觉层级接近 | 加入左右分栏的首屏、深色样题块和分隔式正文，明确标题与说明层级；窄屏改为单列。 |
| 3 · 视觉化 | 流程以同权重标签堆叠，难看出每步产物 | 设计四步流程图，说明原文、反证、小实验及决策，标记为流程示意，并给出证据不足的退回含义。 |
| 4 · 媒体与出处 | 缺少与创作者工作有关的图像与视频 | 加入原创 AI 生成的创作桌面场景示意图，标明性质；加入 YouTube Creators 的观看时长教学视频，列出作者、语言及原片链接，采用按需加载和不自动播放。 |
| 5 · 阅读与可达性 | 手机端可能挤压、表格不便于键盘操作 | 补充响应式规则、表格键盘焦点、视频标题、图片描述、快捷锚点、明显焦点及减少动效选项。 |

## 检查结果

- 静态结构检查：一个一级标题、10 个主要 section、没有重复 id、页内锚点均有目标；图片文件存在，图像替代文字标明为 AI 生成；视频 iframe 有标题及懒加载，原视频页面 HTTP 200。
- 原视频：YouTube Creators，[Understanding Changes in Watch Time](https://www.youtube.com/watch?v=s0HWdnIU5RA)。主题为观看时长变化与评估；视频能否播放受所在地区与网络影响。
- 未验证：尚未在发布后的真实浏览器中逐项检查桌面和 390px 移动端、键盘焦点、视频加载、放大字号和减少动效；页面是否消除了读者感受到的“AI 味”也需要真实读者判断。后续应在浏览器完成实际检查，发现问题再修改。
