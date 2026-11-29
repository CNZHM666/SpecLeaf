<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo2.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/images/logo1.png">
    <img src="docs/images/logo1.png" alt="SpecLeaf" width="88">
  </picture>
</p>

<h1 align="center">SpecLeaf</h1>

<p align="center">
  <strong>Vibe Coding 前的 Spec 沉淀器：边和 AI 聊需求，边长出一份可核对原话的 <code>SPEC.md</code></strong>
</p>

<p align="center">
  <b>简体中文</b> · <a href="README.en.md">English</a> · <b>v0.1.8 Alpha</b> · Local-First · MIT
</p>

<p align="center">
  <a href="https://cnzhm666.github.io/SpecLeaf/?lang=zh#/overview"><b>🚀 在线体验（0 安装）</b></a>
  · <a href="https://github.com/CNZHM666/SpecLeaf/releases/download/v0.1.8/SpecLeaf-extension-v0.1.8.zip"><b>⬇️ 下载 v0.1.8 扩展包</b></a>
  · <a href="#效果预览">效果预览</a>
  · <a href="#安装到-chrome-或-edge">安装指南</a>
  · <a href="CHANGELOG.md">更新记录</a>
  · <a href="https://github.com/CNZHM666/SpecLeaf/issues">反馈</a>
</p>

<p align="center">
  聊了 30 轮、改了 3 次架构，前面定好的结论全沉底？<br>
  <strong>SpecLeaf</strong> 是一款本地优先的 Chrome / Edge 浏览器扩展：挂在 ChatGPT、DeepSeek、Claude、Gemini、豆包、Kimi、通义千问 旁，<strong>边聊边把多轮讨论沉淀为一份持续更新、每句可核对原话的项目规格书 / Wiki</strong>，一键导出 Markdown 交给 <strong>Cursor</strong>、<strong>Codex</strong>、<strong>Claude Code</strong> 或队友开工。
</p>

> [!NOTE]
> **Alpha 测试版 · Chrome / Edge（Edge Add-ons 上架准备中）** · 本地阅读、关键词搜索、项目资料、便利贴与导出均无需 AI Key；文档生成与增量更新采用 BYOK（自带模型 API，直连服务商）。关键结论可随时点开原话出处核对，升级前建议先备份本地数据。

## 解决什么痛点？

| 传统长对话痛点 | SpecLeaf 的做法 |
| :--- | :--- |
| 聊到第 25 轮才改架构（如 Electron → Tauri）或改参数，旧结论散落在几十屏聊天里 | **增量预览与审校**：自动识别本轮新增/变更，标出「替换旧段落 / 合并 / 新增」，联动清理过期旧待决，确认后再写入 |
| 想把讨论好的需求交给 Cursor / Codex / Claude Code，只能手动翻聊天记录拼提示词 | **三模式一键导出**：随时切换 **精简 / 开发 / 审计** 三种 Markdown，一键复制或下载 `.md`，直接作为 `SPEC.md` 交接 |
| AI 总结完怕它瞎编、漏条件，或者忘了当初为什么这么定 | **每条结论可回溯原话**：区分「你的决定 / AI 建议 / 仍在讨论」，点击任意出处标记即可并排查看原消息与上下文 |
| 换一个 AI 平台继续聊，参考资料和零散灵感全断层 | **原生侧栏资料区 + 双向便利贴**：跨平台共用同一份项目文档、资料文件与可拖拽便利贴，随时拖进任意 AI 输入框 |

## 为什么用 SpecLeaf

- **挂在 AI 对话旁的原生侧栏。** 边聊边在侧栏新建项目、后台生成首版、核对本轮对话增量（支持替换旧段落、指定小节或直接「+ 新建章节」）；内置独立的 **资料**（拖入 / 粘贴常用文件，随时拖进 AI 输入框）与 **便利贴**（支持从对话划词拖入保存、置顶、折叠，也可直接拖回输入框）。
- **工作台提供完整阅读、账本与来源核对。** 一页总览快速把握项目全貌与待决事项；在 **知识点账本** 中按「你的决定 / AI 建议 / 仍在讨论 / 早期方案」清晰筛选；点开任意出处标记即可并排对照原话与前后文。
- **精简 / 开发 / 审计三种 Markdown 导出（复制与下载）。** 在侧栏和工作台均可直接切换 **精简**（Brief）、**开发**（Handoff）和 **审计**（Audit）模式，一键复制 Markdown 或下载 `.md`，无需重新生成。[查看 Markdown 模板 →](docs/examples/project-context-template.md)
- **本地优先，隐私可控。** 原始对话、知识点账本、Wiki 版本、项目资料与便利贴均保存在本地浏览器 IndexedDB；阅读、搜索与导出完全离线运行。仅在你主动生成或更新时，将所选材料直连发往你配置的模型服务商。

## 效果预览

**[🚀 在线体验中文示例（无需安装 / 无需 API Key）](https://cnzhm666.github.io/SpecLeaf/?lang=zh#/overview)** · 直接体验项目总览、知识点账本、原话并排核对与三模式 Markdown 导出。

<p align="center">
  <img src="docs/images/project-overview.png" alt="项目文档总览：一页速览章节卡片、已定关键决定与待核对状态" width="920">
  <br><sub>项目文档总览：一页速览章节卡片、已定决策数量与待核对提醒</sub>
</p>

<p align="center">
  <img src="docs/images/evidence-review.png" alt="在 Wiki 章节右侧并排核对原话与对话前后文" width="920">
  <br><sub>来源核对：正文归属标注与右侧原始对话摘录、前后文并排对照</sub>
</p>

<p align="center">
  <img src="docs/images/sidecar-project.png" alt="ChatGPT 旁的 SpecLeaf 原生侧边栏，包含文档、资料与便利贴三个标签页" width="920">
  <br><sub>原生侧边栏：文档 / 资料 / 便利贴三标签、写作模式切换、增量更新与三模式导出</sub>
</p>

<details>
<summary>查看更多界面截图：工作台首页、知识点账本与侧栏章节阅读</summary>

| 项目工作台首页 | 知识点账本 |
|:---:|:---:|
| ![项目工作台首页](docs/images/workbench-home.png) | ![知识点账本：区分你的决定与 AI 建议](docs/images/knowledge-ledger.png) |
| **侧栏章节阅读与出处标注** | **侧栏项目与资料工作区** |
| ![侧栏章节阅读与出处标注](docs/images/sidecar-chapter.png) | ![原生侧边栏项目视图](docs/images/sidecar-project.png) |

</details>

## 3 步快速上手

1. **创建项目**：在任意支持的 AI 网页打开 SpecLeaf 原生侧栏点「新建」（或在 **项目工作台** 选择已有对话）。首次生成前在「设置 → AI 设置」填入你自己的模型 API。
2. **边聊边沉淀**：点击更新按钮即可后台生成首版文档；继续聊几轮后，侧栏会按你设置的频率提示更新，打开审核卡片勾选替换/新增（可自由指定章节或新建章节）后写入。
3. **一键交接或复用**：点「导出」切换 **精简 / 开发 / 审计** 模式，一键复制或下载 `.md` 喂给 **Cursor / Codex / Claude Code**；零散提示词与参考文件随时在「资料 / 便利贴」里双向拖拽复用。

## 支持的平台与来源

| 来源 | 文件导入 | 网页自动保存与原生侧栏 |
| :--- | :--- | :--- |
| **ChatGPT** | ✅ 官方导出 | ✅ 支持，另有专用历史同步 |
| **Claude** | ✅ 官方导出 | 🧪 试用（含原生历史同步） |
| **Gemini** | ✅ Google Takeout JSON | 🧪 试用（含原生历史同步） |
| **DeepSeek** | ✅ 官方导出 | 🧪 试用（含原生历史同步） |
| **豆包** | — | 🧪 试用（含原生历史同步） |
| **Kimi** | — | 🧪 试用（含原生历史同步） |
| **通义千问（含 Qwen 国际站）** | — | 🧪 试用（含原生历史同步） |
| **通用 Markdown / JSON** | ✅ 兼容的对话文件 | — |

浏览器授予对应网站权限后，网页采集默认启用；可在浏览器扩展权限里按网站随时开关。标注「试用」的平台网页采集仅保存当前已加载的消息，更早的历史可能尚未加载（可在侧栏触发原生历史同步补全）。

## 工作原理与架构

```mermaid
flowchart LR
  A["在侧栏创建或打开项目"] --> B["同步并核对本轮对话增量"]
  B --> C["确认决定并带引用写入账本"]
  C --> D["在工作台完整阅读、核对来源与管理版本"]
  C --> E["导出精简 / 开发 / 审计版 Markdown"]
```

- **原文、整理结果与个人维护隔离存储。** 原始消息与来源版本、知识点账本、生成章节、手动编辑、项目资料和便利贴分别保存；每条确认记录完整绑定原问题、选择与依据原话。
- **更新保护个人编辑。** 手动改过的章节不会被静默覆盖；增量更新先预览、后写入，支持一键撤销上次写入。
- **BYOK 请求直连服务商。** API 密钥仅保存在本地浏览器；生成、增量预览、可选语义增强和连接测试由浏览器直接发往你配置的服务商。

[架构说明](ARCHITECTURE.md) · [AI 工作流](AI_WORKFLOWS.md) · [隐私说明](docs/PRIVACY.md)

## 安装到 Chrome 或 Edge

**[⬇️ 下载 v0.1.8 Alpha 安装包（ZIP）](https://github.com/CNZHM666/SpecLeaf/releases/download/v0.1.8/SpecLeaf-extension-v0.1.8.zip)** · [查看发布说明](https://github.com/CNZHM666/SpecLeaf/releases/tag/v0.1.8)

Chrome 和 Edge 共用同一个 ZIP（Edge Add-ons 商店版正在准备上架）。手动加载步骤：

1. 下载并解压 ZIP 到一个 **长期保留** 的固定文件夹。
2. 在地址栏打开 `chrome://extensions` 或 `edge://extensions`，启用「开发者模式」。
3. 点击「加载已解压的扩展程序」，选中直接包含 `manifest.json` 的文件夹。安装后可从浏览器的扩展菜单打开或固定 **SpecLeaf**。

<details>
<summary>使用 Claude Code / Codex 一句话辅助下载与解压</summary>

将下面这段提示词发给具备终端能力的 AI 助手，再按其返回的路径在浏览器中加载即可。

```text
请从以下地址下载 SpecLeaf v0.1.8 Alpha 的扩展安装包。
https://github.com/CNZHM666/SpecLeaf/releases/download/v0.1.8/SpecLeaf-extension-v0.1.8.zip
解压到一个长期保留的固定文件夹里，确认目录内直接包含 manifest.json，然后告诉我该文件夹的绝对路径并引导我在 Chrome 或 Edge 中加载。
```

</details>

**升级旧版**：先在「设置 → 本地数据」导出备份，再用新版文件替换原安装目录中的文件，最后在扩展管理页刷新 SpecLeaf。

## 从源码运行

需要 **Node.js 22**。

```sh
npm ci
npm run check   # 检查并构建，随后在浏览器加载 dist/
npm run dev     # 启动开发模式，在浏览器加载 dist-dev/
```

[使用指南](docs/GETTING_STARTED.md) · [贡献指南](CONTRIBUTING.md) · [MIT 许可证](LICENSE) · [第三方声明](docs/THIRD_PARTY_NOTICES.md)

## 社区与共建

欢迎在 [LINUX DO](https://linux.do) 或 [GitHub Discussions](https://github.com/CNZHM666/SpecLeaf/discussions) 分享使用体验、整理出的 Wiki 或改进建议，也欢迎提交 [Issues](https://github.com/CNZHM666/SpecLeaf/issues) 与 PR 一起完善这个项目（详见[贡献指南](CONTRIBUTING.md)）。如果觉得有帮助，欢迎点一个 ⭐ Star 支持！
