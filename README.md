<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo2.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/images/logo1.png">
    <img src="docs/images/logo1.png" alt="SpecLeaf" width="92">
  </picture>
</p>

<h1 align="center">SpecLeaf</h1>

<p align="center">
  <strong>把你聊过的 AI 对话变废为宝</strong>
</p>

<p align="center">
  把散落在 ChatGPT、Claude、Gemini、DeepSeek 等平台的对话，<br>
  变成持续更新的 <b>可查原话 Markdown 文档</b> 与 <b>离线交互网页</b>。
</p>

<p align="center">
  <b>简体中文</b> · <a href="README.en.md">English</a> · <b>v0.2.1</b> · Local-First · MIT
</p>

<p align="center">
  <a href="https://cnzhm666.github.io/SpecLeaf/?lang=zh"><b>🚀 在线体验（0 安装）</b></a>
  · <a href="https://github.com/CNZHM666/SpecLeaf/releases/download/v0.2.1/SpecLeaf-extension-v0.2.1.zip"><b>⬇️ 下载 v0.2.1 扩展包</b></a>
  · <a href="#效果预览">效果预览</a>
  · <a href="#安装到-chrome-或-edge">安装指南</a>
  · <a href="CHANGELOG.md">更新记录</a>
  · <a href="https://github.com/CNZHM666/SpecLeaf/issues">反馈</a>
</p>

<p align="center">
  聊过的不再沉底，学过的随时能复习。<br>
  <strong>SpecLeaf</strong> 是一款本地优先的 Chrome / Edge 扩展：它安静地待在你正在聊的 AI 旁边，将多平台对话同步到本地工作区，配合 <strong>Codex / Claude Code Skills</strong>，让零散的聊天记录生长为可追溯的项目文档、产品全景页与对话驱动的学习复习台。
</p>

> [!NOTE]
> **v0.2.1 · Chrome / Edge · 本地优先** · 原文收录、本地工作区同步、引用核对与离线交互网页查看全部在本地运行，无需配置云端服务器。搭配你手头的 **Codex** 或 **Claude Code**（内置最新 v2 Skills）即可按需整理与持续迭代。

## 解决什么痛点？

| 聊完 AI 后的真实烦恼 | SpecLeaf 的解法 |
| :--- | :--- |
| 同一个项目在 ChatGPT、Claude、Gemini 聊了十几轮，回头早就沉底了 | 原生侧边栏一键收录多平台对话，自动同步到本地工作区项目目录 |
| 记得好像拍板了某个方案，却忘了当初为什么这么定、是谁提的 | 每条结论都带 `[1]` 来源引用，点一下即可展开当时的完整问答原话 |
| 长篇大论的 Markdown 看完就忘，刷题和复盘不够直观 | 一键生成单文件**离线交互网页**：架构图、象限图、演进线、刷题矩阵与闪卡直接可点 |
| 固定整理模板总差那么点意思，想按自己的思路定制 | 侧栏默认「**自由定制**」+ Skills 分层架构：既能自由写提示词发挥，也能一键套用预设模板 |

## v0.2.1 核心亮点

- **🧭 原生侧边栏 + 本地工作区同步**：适配 ChatGPT、Claude、Gemini、DeepSeek、豆包、Kimi、通义千问等主流 AI 页面。默认工作区视觉更统一清爽，精简非必要提醒，已同步对话复制指令不再重复同步，项目文档、原始对话与资料以明文形式保存在你选定的本地目录。
- **✨ 收敛聚焦「自动 / 学习 / 项目」双场景 + 独立直用 Skills**：在侧栏用一句话描述需求，或直接切换学习/项目整理模式。内置 [specleaf-summarize](skills/specleaf-summarize/SKILL.md) 与 [specleaf-interactive-page](skills/specleaf-interactive-page/SKILL.md) 两套 v2 Skill——**既可脱离扩展独立直用**，也可配合扩展自动解锁跨平台对话同步与 `[1]` 原话溯源。
- **🎨 对话驱动的离线交互网页（v2）**：
  - **学习精讲 & 双向分屏复习台（`review.html`）**：首屏直达「上次学到这」续学卡片、带防遮挡标签的学习足迹图、误解与顿悟对比、逐步机制推演与原对话错题回溯；**支持「学习精讲 ⇄ 分屏刷题」双向分屏对照**（切题自动同步右侧知识点，不丢解析状态与阅读位置）；离线 MathML 引擎升级支持上下分式自动排版、嵌套括号等高伸缩与 `PV` 正体/高阶撇号。
  - **产品 / 项目全景页（`product.html`）**：新增本轮变化摘要（Delta）、顶部交互式状态筛选条、架构图点击节点直显连线短标签并联动关联取舍/转向、以及「仅看待决定」快速聚焦。
- **🔍 每一处结论都可追溯原话 `[1]`**：无论是 Markdown 项目文档还是离线交互网页，点击任意 `[1]` 引用编号即可核对跨对话的完整问答原话，自动清理平台冗余标记与重复横幅。

## 效果预览

**[🚀 在线交互体验馆（无需安装 / 无需 API Key）](https://cnzhm666.github.io/SpecLeaf/?lang=zh)** — 直接在浏览器里切换体验三个最新 v0.2.1 真实产物：

1. **🗂️ 项目工作台（墨匣 LocalNote 示例）**：体验连续 Markdown 正文、左侧「正文目录 / 互动网页 / 对话来源」、右侧原话核对抽屉与三模式导出。
2. **🧭 产品全景交互页（墨匣 LocalNote）**：由同一组 7 段跨平台 AI 讨论编译而成，含本轮变化摘要、顶部交互状态筛选、点击节点直显连线标注的系统架构图、四象限图与取舍筛选。
3. **📐 学习复习台（复变函数与积分变换 · 双向分屏 + 297 题）**：首屏体验「上次学到这」、学习足迹图、误解与顿悟、机制推演、**精讲 ⇄ 刷题双向分屏对照**、上下分式离线 MathML 渲染与原对话错题重练。

<p align="center">
  <img src="docs/images/workbench-preview.png" alt="SpecLeaf 工作台：左侧正文目录与互动网页，中间可追溯 Markdown 文档，右侧原话核对抽屉" width="960">
</p>

## 3 步快速上手

1. **在 AI 旁收录对话**：在 ChatGPT / Claude / Gemini / DeepSeek 等页面打开 SpecLeaf 侧边栏，新建或选择项目，绑定一个本地工作区文件夹——SpecLeaf 会把所选对话和内置 Skills 同步进去。
2. **自由描述你想生成的产物**：在侧边栏「**自由定制**」框写下你的想法（例如“把这几轮讨论整理成带架构图和四象限对比的产品全景页”，或“整理成可分步刷题的高数复习页”），一键复制指令交给本地 **Codex** 或 **Claude Code** 执行。
3. **沉浸阅读、交互复习、随时查原话**：生成的 Markdown 文档与离线交互 HTML 会自动出现在项目页中；点击任意 `[1]` 引用核对原始问答，后续继续和 AI 聊天时再按增量更新即可。

## 工作原理

```mermaid
flowchart LR
  A["多平台 AI 对话"] --> B["SpecLeaf 侧边栏同步到本地工作区"]
  B --> C["自由定制 / 内置 Skills（Codex · Claude Code）"]
  C --> D["可查原话 Markdown + 单文件离线交互网页"]
  D --> E["侧边栏与工作台沉浸复习 · 点击引用回溯原话"]
```

- **本地明文存储**：项目文档、对话快照、资料与交互网页都保存在你选定的本地工作区与浏览器存储中，无第三方托管锁定。
- **扩展与 Agent 解耦**：SpecLeaf 负责采集、组织、原话映射与阅读交互，整理与创作交给本地编码 Agent 或你配置的模型连接，充分发挥最新模型能力。

[架构说明](ARCHITECTURE.md) · [AI 工作流](AI_WORKFLOWS.md) · [隐私说明](docs/PRIVACY.md)

## 路线图 · 即将到来

- **🧩 SpecLeaf 创意工坊（Template & Skill Workshop）**：正在规划中——基于 v0.2.0 已完成解耦的「基础契约 + 自由定制 + 模板预设」分层架构，未来支持社区上传、分享与一键导入各类交互网页模板与自定义 Skills（如面试复盘台、论文精读页、旅行攻略看板、个人错题本等），把对话变成你能想象的任何知识形态。
- **🏪 浏览器扩展商店上架**：Edge Add-ons 与 Chrome Web Store 打包与上架流程准备中。

## 安装到 Chrome 或 Edge

**[⬇️ 下载 v0.2.1 扩展安装包（ZIP）](https://github.com/CNZHM666/SpecLeaf/releases/download/v0.2.1/SpecLeaf-extension-v0.2.1.zip)** · [查看 v0.2.1 发布说明](https://github.com/CNZHM666/SpecLeaf/releases/tag/v0.2.1)

Chrome 和 Edge 共用同一个扩展包；**扩展已内置全部 Skills，绑定本地工作区目录后会自动写入 `.agents/skills/`，无需手动克隆仓库或拷贝 Skill**。

### ⚡ 零扩展尝鲜：直接安装独立 Skills（10 秒上手）

如果只想先在 **Claude Code / Codex** 里把本地课件、笔记或当前对话直接编译成离线刷题网页 / Markdown（不装浏览器扩展），直接让 Agent 复制本仓库的 `skills/specleaf-interactive-page` 与 `skills/specleaf-summarize` 到你的 `.agents/skills/` 即可——`build-review.mjs` 与 `md-audit.mjs` 无 `state.json` 时会自动以 **Standalone 独立模式**运行。

### 🤖 推荐：用 Claude Code / Codex 一句话安装扩展

> [!TIP]
> 直接复制下面这段提示词发给 **Claude Code**、**Codex** 或任意具备终端能力的 AI 助手，它会自动完成下载、解压与目录校验，并告诉你浏览器里一步加载的路径：

```text
请帮我安装 SpecLeaf v0.2.1 浏览器扩展：
1. 下载扩展安装包：https://github.com/CNZHM666/SpecLeaf/releases/download/v0.2.1/SpecLeaf-extension-v0.2.1.zip
2. 解压到一个长期保留的固定目录（Windows 推荐 %USERPROFILE%\SpecLeaf-extension，macOS/Linux 推荐 ~/SpecLeaf-extension；如果目录已存在请先备份或清空后覆盖）。
3. 确认该目录根下直接包含 manifest.json，并检查其中 "version" 为 "0.2.1"；安装完成后可删除临时 zip。
4. 最后把该目录的绝对路径发给我，并用 3 步引导我在 Chrome（chrome://extensions）或 Edge（edge://extensions）中开启开发者模式并「加载已解压的扩展程序」。
```

### 手动安装（3 步）

1. 点击上方链接下载 `SpecLeaf-extension-v0.2.1.zip`，解压到一个 **长期保留** 的固定文件夹。
2. 在地址栏打开 `chrome://extensions` 或 `edge://extensions`，启用右上角「开发者模式」。
3. 点击「加载已解压的扩展程序」，选中直接包含 `manifest.json` 的文件夹。安装后可从扩展菜单固定 **SpecLeaf**。

**从旧版升级**：建议先在「设置 → 本地数据」导出一次备份，再用新版文件覆盖原安装目录，最后在扩展管理页点击 SpecLeaf 的刷新按钮。

## 从源码运行

需要 **Node.js 22**。

```sh
npm ci
npm run check       # 完整校验并构建，随后在浏览器加载 dist/
npm run dev         # 启动开发模式，在浏览器加载 dist-dev/
npm run build:demo  # 构建在线交互体验馆（输出到 dist-demo/）
```

[使用指南](docs/GETTING_STARTED.md) · [贡献指南](CONTRIBUTING.md) · [MIT 许可证](LICENSE) · [第三方声明](docs/THIRD_PARTY_NOTICES.md)

## 社区与共建

欢迎在 [LINUX DO](https://linux.do) 或 [GitHub Discussions](https://github.com/CNZHM666/SpecLeaf/discussions) 分享你用 SpecLeaf 变废为宝的作品、交互网页截图或创意模板想法，也欢迎提交 [Issues](https://github.com/CNZHM666/SpecLeaf/issues) 与 PR 一起完善它（详见[贡献指南](CONTRIBUTING.md)）。如果这个项目帮到了你，欢迎点一个 ⭐ Star 支持！
