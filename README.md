<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo2.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/images/logo1.png">
    <img src="docs/images/logo1.png" alt="SpecLeaf" width="88">
  </picture>
</p>

<h1 align="center">SpecLeaf</h1>

<p align="center">
  <strong>把散落在不同 AI 对话里的讨论，整理成一份持续更新、可查原话的项目总结</strong>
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
  同一个项目聊了好几轮，过几天回来，还记得最后定了什么吗？<br>
  <strong>SpecLeaf</strong> 是一款本地优先的 Chrome / Edge 扩展。把同一项目的多段 AI 对话整理在一起，随时看清<strong>目前进展、已定事项和待决问题</strong>。继续聊时，核对本轮变化再更新总结。想知道当初为什么这么定，可以点开出处看原话。
</p>

> [!NOTE]
> **Alpha 测试版 · Chrome / Edge（Edge Add-ons 上架准备中）** · 本地阅读、关键词搜索、项目资料、便利贴与导出均无需 AI Key；文档生成与增量更新采用 BYOK（自带模型 API，直连服务商）。关键结论可随时点开原话出处核对，升级前建议先备份本地数据。

## 解决什么痛点？

| 遇到的问题 | SpecLeaf 的做法 |
| :--- | :--- |
| 同一个项目分在几个 AI 对话里，回来时要重新翻一遍 | 把选中的对话整理到同一个项目，一页看清进展、已定事项和待决问题 |
| 同一件事改过几次，翻到了旧方案，分不清哪个还有效 | 预览本轮要新增、合并或替换的内容，确认后写入对应章节 |
| 记得结论，却想不起为什么这么定 | 区分你的决定、AI 的建议和仍在讨论的事项，点出处查看原话与前后文 |

## 为什么用 SpecLeaf

- **侧栏边聊边整理。** 新建项目、生成首版总结，或核对这一轮的变更。资料和便利贴各有自己的位置，随时可在聊天中复用。
- **工作台回顾整个项目。** 从总览进入章节，按状态筛选知识点，或并排核对项目总结和原始对话。
- **按用途导出 Markdown。** 侧栏和工作台都能复制或下载精简、开发、审计三个版本，方便自己留档、分享给队友或在另一款 AI 里继续讨论。[查看 Markdown 模板](docs/examples/project-context-template.md)
- **本地优先，隐私可控。** 原始对话、知识点账本、Wiki 版本、项目资料与便利贴均保存在本地浏览器 IndexedDB；阅读、搜索与导出完全离线运行。仅在你主动生成或更新时，将所选材料直连发往你配置的模型服务商。

## 效果预览

**[🚀 在线体验中文示例（无需安装 / 无需 API Key）](https://cnzhm666.github.io/SpecLeaf/?lang=zh#/overview)** · 先看一个项目聊到了哪一步，再点开结论查看原话。

<p align="center">
  <img src="docs/images/demo.gif" alt="在 AI 对话旁整理和更新项目总结，核对原话并导出 Markdown" width="920">
</p>

## 3 步快速上手

1. **创建项目**。在 AI 网页的 SpecLeaf 侧栏点「新建」，也可以在工作台选择已有对话。首次生成前，到「设置 → AI 设置」配置模型 API。
2. **生成并更新总结**。点击「更新」生成首版。接着聊时，打开预览，确认这一轮要写入的内容。
3. **回顾项目**。打开总览查看进展和待决事项，从章节里的出处回到原话。想把总结带到别处时，可复制或下载 Markdown。

## 工作原理与架构

```mermaid
flowchart LR
  A["在侧栏创建或打开项目"] --> B["同步并核对本轮对话增量"]
  B --> C["确认决定并带引用写入账本"]
  C --> D["回顾项目进展、核对原话与查看版本"]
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
