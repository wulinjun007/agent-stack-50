# GitHub 设计系统与组件：Top 50 检索记录

- 检索日期：2026-12-13（中国标准时间）；数据为查询当时的快照。
- 数据源：GitHub REST API 搜索仓库；查询 `topic:design-system archived:false`，排序 `stars` 降序，每页 50 个，取第一页。
- [复现查询](https://api.github.com/search/repositories?q=topic%3Adesign-system%20archived%3Afalse&sort=stars&order=desc&per_page=50)；[完整原始 JSON](../assets/data/design-system-top50-2026-12-13.json)。
- 返回匹配总数 **10,597**，`incomplete_results` 为 `false`。排名和 Stars 随时间变化。
- **范围限制：**这是仓库自行标注的主题下的热度排序，覆盖不全、类别混杂，既不是全球设计系统质量前 50，也不是逐项实测结果。榜单包括系统架构教程、资源集合、设计技能、组件库与工具；本次逐项检查的是搜索 API 返回的仓库名称、说明、链接、Stars、许可等元数据，未对前 50 做逐项运行验证。

## 参考方向

- [Primer CSS](https://github.com/primer/css) 与 [Primer React](https://github.com/primer/react)：GitHub 设计系统的 CSS 和 React 实现，可查控件与交互规范；不意味着本站已引入它们。
- [Carbon](https://github.com/carbon-design-system/carbon)：IBM 设计系统，可参考复杂信息的层级和组件文档。
- [Base UI](https://github.com/mui/base-ui) 与 [Ark UI](https://github.com/chakra-ui/ark)：无样式组件库，可研究键盘操作、焦点及控件行为；具体实现须单独核查。
- [Apple 设计原则](https://developer.apple.com/design/human-interface-guidelines/design-principles/)强调清晰的信息层级和精炼的语言；[文字规范](https://developer.apple.com/design/human-interface-guidelines/typography)强调可读、放大时的布局适应与减少截断；[动效规范](https://developer.apple.com/design/human-interface-guidelines/motion)建议有目的、简短、可取消，并为减弱动效提供选择。
- 网站验收建议：检查窄屏和文字放大后的换行、键盘焦点、文字对比度及 `prefers-reduced-motion`；独立用户测试才能评价易用性。

## 搜索结果快照

Stars 仅代表 GitHub 受欢迎程度，不代表适配性、可访问性或质量。

| 排名 | 仓库 | Stars | API 返回的仓库简介 |
| ---: | --- | ---: | --- |
| 1 | [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | 380,238 | Learn how to design large-scale systems. Prep for the system design interview.  Includes Anki flashcards. |
| 2 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,861 | A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI. |
| 3 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,812 | Agent skills that give coding agents taste: art direction, reference images and a browser check instead of generic AI pages |
| 4 | [mui/material-ui](https://github.com/mui/material-ui) | 99,484 | Material UI: Comprehensive React component library that implements Google's Material Design. Free forever. |
| 5 | [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43,192 | 🌼 🌼 🌼 🌼 🌼  The most popular, free and open-source Tailwind CSS component library |
| 6 | [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | 40,796 | Chakra UI is a component system for building SaaS products with speed ⚡️ |
| 7 | [onlook-dev/onlook](https://github.com/onlook-dev/onlook) | 28,300 | The Developer Tool for Designers • An Open-Source AI-First Design tool • Visually build, style, and edit your code with AI • World's best, top-most agent recommended #1 Developer tool for Designers and Visual Engineers to design with Real Code. |
| 8 | [gztchan/awesome-design](https://github.com/gztchan/awesome-design) | 17,899 | 🌟 Curated design resources from all over the world. |
| 9 | [stenciljs/core](https://github.com/stenciljs/core) | 13,168 | A toolchain for building scalable, enterprise-ready component systems on top of TypeScript and Web Component standards. Stencil components can be distributed natively to React, Angular, Vue, (+ more) and traditional web applications from a single, framework-agnostic codebase. |
| 10 | [primer/css](https://github.com/primer/css) | 13,068 | Primer is GitHub's design system. This is the CSS implementation |
| 11 | [markmead/hyperui](https://github.com/markmead/hyperui) | 12,294 | Free Tailwind CSS v4 components for your next project, designed to enhance your web development with the latest features and styles 🚀 |
| 12 | [jdan/98.css](https://github.com/jdan/98.css) | 11,670 | A design system for building faithful recreations of old UIs |
| 13 | [mui/base-ui](https://github.com/mui/base-ui) | 11,629 | Unstyled UI components for building accessible web apps and design systems. From the creators of Radix, Floating UI, and Material UI. |
| 14 | [material-components/material-web](https://github.com/material-components/material-web) | 11,537 | Material Design Web Components |
| 15 | [DouyinFE/semi-design](https://github.com/DouyinFE/semi-design) | 10,714 | 🚀A modern, comprehensive, flexible design system and React UI library, AI-friendly built-in.🎨Provide 3000+ Design Tokens, easy to build your design system. Make Semi Design to Any Design.🧑🏻‍💻 Design to Code in one click |
| 16 | [akveo/react-native-ui-kitten](https://github.com/akveo/react-native-ui-kitten) | 10,670 | React Native UI library built on the Eva Design System: 30+ themeable, accessible components for iOS, Android and web. TypeScript, React 19 / RN 0.81, Eva and Material themes with runtime light/dark switching, on-demand style compilation. |
| 17 | [carbon-design-system/carbon](https://github.com/carbon-design-system/carbon) | 9,691 | A design system built by IBM |
| 18 | [themesberg/flowbite](https://github.com/themesberg/flowbite) | 9,415 | Open-source UI component library and front-end development framework based on Tailwind CSS |
| 19 | [nuejs/nue](https://github.com/nuejs/nue) | 8,799 | Fastest way to build modern websites |
| 20 | [grommet/grommet](https://github.com/grommet/grommet) | 8,350 | a react-based framework that provides accessibility, modularity, responsiveness, and theming in a tidy package |
| 21 | [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) | 8,026 | Cross-platform UI/UX design reviewer based on Apple HIG. Works with Flutter, Tauri, Electron, React Native. Compatible with Claude Code, Cursor, Codex. |
| 22 | [rebassjs/rebass](https://github.com/rebassjs/rebass) | 7,896 | :atom_symbol: React primitive UI components built with styled-system. |
| 23 | [react95-io/React95](https://github.com/react95-io/React95) | 7,310 | 🌈🕹  Windows 95 style UI component library for React |
| 24 | [unovue/reka-ui](https://github.com/unovue/reka-ui) | 7,005 | An open-source UI component library for building high-quality, accessible design systems and web apps for Vue. Previously Radix Vue |
| 25 | [elastic/eui](https://github.com/elastic/eui) | 6,388 | Elastic UI Framework 🙌 |
| 26 | [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) | 6,322 | An agent skill for building premium, immersive, scroll-driven websites. Works with Codex, Claude Code, and other coding agents. Also available as a Claude Code plugin. |
| 27 | [chakra-ui/panda](https://github.com/chakra-ui/panda) | 6,273 | 🐼 Universal, Type-Safe, CSS-in-JS Framework for Design Systems ⚡️ |
| 28 | [Appllama/appllama-skills](https://github.com/Appllama/appllama-skills) | 6,105 | A builder, not just a researcher. Agent skills that turn top-grossing app patterns into native-quality mobile screens. |
| 29 | [skeletonlabs/skeleton](https://github.com/skeletonlabs/skeleton) | 6,100 | Skeleton is an adaptive design system powered by Tailwind CSS. |
| 30 | [basscss/basscss](https://github.com/basscss/basscss) | 5,895 | Low-level CSS Toolkit – the original Functional/Utility/Atomic CSS library |
| 31 | [arco-design/arco-design](https://github.com/arco-design/arco-design) | 5,789 | A comprehensive React UI components library based on Arco Design |
| 32 | [chakra-ui/ark](https://github.com/chakra-ui/ark) | 5,510 | Unstyled, accessible UI components for your design System. Works in React, Vue, Solid, and Svelte. |
| 33 | [system-ui/theme-ui](https://github.com/system-ui/theme-ui) | 5,411 | Build consistent, themeable React apps based on constraint-based design principles |
| 34 | [gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui) | 5,388 | React & React Native Components & Patterns (copy-paste components & patterns crafted with Tailwind CSS (NativeWind)) |
| 35 | [Manavarya09/design-extract](https://github.com/Manavarya09/design-extract) | 5,317 | Extract any website's complete design system with one command. DTCG tokens, semantic+primitive+composite, MCP server for Claude Code/Cursor/Windsurf, multi-platform emitters (iOS SwiftUI, Android Compose, Flutter, WordPress), Tailwind v4, Figma variables, shadcn/ui, CSS health audit, WCAG remediation, Chrome extension. MIT, Playwright, Node 20+. |
| 36 | [VoltAgent/awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design) | 4,847 | Awesome Claude Design: 68 ready-to-use design system inspirations in DESIGN.md format. Drop one in, scaffold a full UI in one shot. |
| 37 | [alibaba-fusion/next](https://github.com/alibaba-fusion/next) | 4,680 | 🦍 A configurable component library for web built on React.  |
| 38 | [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) | 4,575 | UI design skill for Claude Code, Codex and other AI agents: explore distinct directions, compare them side by side, refine against real screenshots. 给 AI Agent 用的 UI 设计 Skill。 |
| 39 | [pinterest/gestalt](https://github.com/pinterest/gestalt) | 4,388 | A set of React UI components that supports Pinterest’s design language |
| 40 | [dembrandt/dembrandt](https://github.com/dembrandt/dembrandt) | 4,186 | Extract any website’s design system into tokens in seconds: logo, colors, typography, borders & more. One command. |
| 41 | [bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills) | 4,035 | List of 67 awesome DESIGN.md and SKILL.md design skill files for agentic tools like Claude Design, Google Stitch, Codex, Cursor, and other AI tools |
| 42 | [sakofchit/system.css](https://github.com/sakofchit/system.css) | 3,955 | A design system for building retro Apple interfaces |
| 43 | [primer/react](https://github.com/primer/react) | 3,954 | An implementation of GitHub's Primer Design System using React |
| 44 | [youneslaaroussi/ui-buttons](https://github.com/youneslaaroussi/ui-buttons) | 3,879 | 100 Modern CSS Buttons. Every style that you can imagine. |
| 45 | [shadcn-ui/lint](https://github.com/shadcn-ui/lint) | 3,853 | An agent-first linter for Tailwind design systems. Write design system rules that agents can verify. |
| 46 | [React95/React95](https://github.com/React95/React95) | 3,851 | A React components library with Win95 UI |
| 47 | [heroui-inc/heroui-native](https://github.com/heroui-inc/heroui-native) | 3,735 | 📱Beautiful, fast and modern React Native UI library |
| 48 | [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills) | 3,689 | Designer Skills Collection: agentic skills, commands, and plugins for design — from research to systems, UI, interaction, and delivery. |
| 49 | [puncsky/system-design-and-architecture](https://github.com/puncsky/system-design-and-architecture) | 3,660 | Learn how to design large-scale systems. Prep for the system design interview. |
| 50 | [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills) | 3,307 | Design-system skills for Claude Code, Codex, Cursor, Copilot and Gemini CLI: DTCG tokens, WCAG 2.2 AA to AAA, 2,144 design systems, 26 skills, any-framework code, and 52 gates that fail the build instead of taking the agent's word for it. |
