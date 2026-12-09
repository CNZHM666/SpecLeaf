---
name: specleaf-interactive-page
description: 将 SpecLeaf 的学习与项目对话整理成可追溯的离线互动 HTML。 Create or revise cited offline study and product pages from SpecLeaf conversations.
---

# 把对话做成读者下次会用的网页

For English output, follow [the English guide](SKILL.en.md). 中文任务使用以下指南，模板输入设置 `"lang": "zh"`，自定义 HTML 设置 `lang="zh-CN"`。标题、控件、题目和解析使用简体中文，直接引用保留原文。

- **两种运行模式（自动识别）**：
  - **SpecLeaf 工作区模式**（项目目录含 `state.json`）：先读 `AGENTS.md`、`state.json`、`conversations/index.md` 和已有的 `项目进展.md`，再通读 `conversations/*.md`；保持真实 `m0001` 锚点与 `handoffMarker`。
  - **Standalone 独立模式**（无 `state.json`，无需浏览器扩展）：可直接基于当前 Agent 对话或本地任意 PDF / Markdown / 笔记资料生成离线网页；`build-review.mjs` 会自动进入独立模式（或显式加 `--standalone`），此时无需 `handoffMarker`，`cite` 与 `sources` 均为可选（也可在 `sources` 中写 `{ "s1": { "title": "教材第 3 章 p.12", "excerpt": "..." } }` 保留点击 `[1]` 弹出依据）。

动笔前先用一句话确定「读者下次打开页面要完成什么事」，并用它决定首屏和主操作。这句话用于设计，无需写成页面口号。

## 一、默认编译内置模板

1. **基础底座契约（所有模式通用，必须遵守）**：
   - **事实与读数**：从 `state.json`、`conversations/index.md` 和 `conversations/*.md` 核对全量原对话，区分建议、作者报告与实测，不编造事实、不静默丢弃用户纠偏；
   - **离线与主题**：在项目目录下输出单个 UTF-8 的 `<文件名>.html`（与 `项目进展.md` 同级，≤ 4 MiB），零外链 CDN 或远程字体，逐字保留 `handoffMarker`，支持亮暗主题切换及嵌入态 `specleaf-theme` 同步；
   - **静默引用协议**：关键结论旁使用 `[1]` 上标按钮（`data-alias="m0001"`）并接入下方 `specleaf-cite` 点击路径；界面克制留白，无多余核对打卡或标星控件，适配桌面与窄屏（含 420px 原文抽屉）。
2. **呈现方式**。默认用 `build-review.mjs` 编译 `review.html` 或 `product.html`。仅当用户明确要求模板无法表达的定制交互时，才手写单文件 HTML，并遵守上面的基础契约。

| 读者下次打开要做什么 | 选用预设 |
| --- | --- |
| 找回概念、原样尝试、卡点到顿悟 | `study` / `studyMode: "concept"`（默认学习模式，`review.html`） |
| 按阶段路线续学 | `study` / `studyMode: "path"`，填写 `path`（`review.html`） |
| 刷真实原题、复盘作业批改和阶段测 | `study` / `studyMode: "drill"`（`review.html`） |
| 恢复项目变化、系统架构、选型演进与关键取舍 | `product`（`product.html`） |

- 侧栏偏好说明读者想做什么。依据用户要求和材料选择模板及模块。混合讨论先服务首要任务，确有价值的背景可放入按需展开的专题。
- 模板字段、学习路线 `path` 结构、`product` 各模块细节，以及长对话的全量收题和产品复盘协议均见 [离线模板手册](references/review-templates.md)。
- 生成或调整图表、流程图和关系图时，读 [可视化范式](references/visual-patterns.md) 的选图、来源、布局与验收规则。需要定制交互时，再读 [交互积木](references/interactive-blocks.md)。
- 配套交付时，Markdown 是单一事实底稿和续聊文本。HTML 验证细节时回到原对话，用空间结构、认知或决策回放、正误或新旧对照、可步进操作提供阅读价值。避免把 Markdown 正文换成卡片重复展示。

### v2 JSON

- 两种模板共用 `sources[alias].turns` 和 `label`。一个片段可包含同一项目的多个对话，按导出顺序打包。`label` 是原文弹窗中的片段横幅，标题沿用被引消息的对话名或平台加对话名。保留 v1 的 `question`、`answer`、`correction`，`purposes` 也可按消息别名标注。
- `study` 可写 `studyMode`、`resume`、`misconceptions`、`walkthroughs` 和 `deferred`。知识点可补 `aha` 和 `attempt`，学习状态支持 `skipped`，图节点支持 `status` 和 `aha`，题目支持 `kind` 和 `userMistake`。
- `product` 首次整理省略 `deltaSummary` 与 `delta`。仅在修订已有 `product.html` 且实际内容有变化时写本轮摘要，按变化给同页对应的 `anchors`、`pivots`、`architecture.nodes` 或 `tensions` 标记 `delta: "added" | "changed" | "resolved"`，至少标记一项以启用「本轮变动」筛选。同步器计数只供查找原文。架构节点用 `relatedPivots`、`relatedTensions` 指向真实条目 ID。
- 新字段均可选。字段结构、用例与渲染对接见[模板手册的 v2 契约](references/review-templates.md#v2-json-契约)。`--extract-data` 保留这些字段。

## 二、两条防错红线

1. **保留能影响任务的讨论**：关于整理方法、工具或排版的对话，只有属于用户指定范围且改变了判断、操作或复习方式时，才进入正文。其余可用于指导写法。
2. **禁止装饰性架构图**：线性学习路线、顺序操作步骤不需要画架构图。只在存在分支、回流、多方职责或容易混淆的依赖时才使用 `architecture` 或 `graph`。

## 三、四条体验底线

1. **首屏交代当前状态、关键判断或下一步操作**：需要跳到后文或启动任务时，保留一个用短动词命名的主操作。案例已在首屏时直接展示。界面文字须帮助读者理解结论、采取行动、处理实际异常或核对依据。省略页面自我介绍、模板说明、操作复述、套话与预防式免责声明。影响判断的条件紧贴对应结论，较长原话放入引用。已有 `项目进展.md` 时，用它找关键判断和用户补充。结论有冲突时回到相关原话、日期和适用条件核对。
2. **关键判断旁放静默溯源**：用轻量上标按钮 `<sup><button type="button" data-alias="m0001" aria-label="查看来源 1">[1]</button></sup>`（模板会自动生成），同来源复用编号，且仅在正文依赖该依据时标注。
3. **一次操作留下可续用进度**：用 `localStorage` 保存真实进度（错题、闪卡、阶段掌握、勾选清单），命名空间包含稳定的 `projectId` 与 `pageId`（在 JSON 中设置固定 `pageId`，改文件名不丢进度）。存储被禁用时降级为内存运行并提示。
4. **守住证据与离线契约**：所有事实、数值、案例、题解都须在当前材料中可核对；明确区分建议、已执行、作者报告、已验证与仍存疑。在项目目录下输出单个 UTF-8 的 `<文件名>.html`（与 `项目进展.md` 同级，≤ 4 MiB），零 CDN、外链请求或远程字体；逐字保留 `state.json` 中的 `handoffMarker`；支持亮暗主题切换及嵌入态 `specleaf-theme` 消息同步。

资料名使用带下划线的 HTTP(S) 文字链接，点击打开原网页。自定义页面使用 `data-specleaf-external`、`target="_blank"` 和 `rel="noopener noreferrer"` 接入查看器。页面加载和站内练习离线运行，访问资料时由读者主动点击链接。

## 四、长对话专项要点

- **产品与方案复盘**：先摘出读者要恢复的当前路径、改变结论的转向、关键分支和各自的依据。按说话角色、时间、版本和适用条件核对采用状态。截图证明界面可见，开发记录支持作者报告，实测结论需要对应结果。遇到冲突时保留原前提和待确认项。逐一检查主输入、交接、失败与恢复、当前能力和未决边界，避免摘要把关键分支压进泛化的节点说明。
- **正式标题**。用户已确立或持续使用正式产品／项目名时，`data.title` 直接写该名称，例如 `"Circuit Studio"`。旧聊天名「硬件方向讨论」仅用于来源链接、副标题或元信息。
- **产品页的阅读节奏**。首屏用一句定位，随后优先选 5–6 个高价值区块。合并 `pivots` 中相近的微调，素材充足时归纳为 4–6 步，突出推翻旧假设的关键转向。已确认的新操作路径优先画成 `architecture.routes` 或连续的主流程节点。用 `matrix` 横比短标签和共用维度，长篇版本证据与历史实现放入 `deepDives` 的表格或折叠卡片。`nextSteps` 用可从当前页着手的实际动作收尾，例如验证首次导入的空态。省略要求打开同目录 Markdown 的指示。
- **长对话产品复盘全量扫描**：先通扫所有用户轮次、含图轮次与最新 README 或状态报告，标出时间轴与转向。精读影响结论的前后问答，核对每条判断的时效、适用版本和证据状态。案例中的输入、截图和结果须属同一上下文，跨版本材料写明范围。发现遗漏转向、证据缺口或主体混淆时，回到对应段落修正。 面对超长或含多图的对话，可先从项目目录运行 `node "../../.agents/skills/specleaf-summarize/scripts/md-audit.mjs" --scan`，获取全部用户轮次、截图位置与长回复标题地图，再按转折点精读。
- **概念与路线**。保留用户停点、原样尝试与批改、误解到顿悟、学习足迹与暂不学边界。没有真实题目的对话不凑选择题。
- **真实刷题**。按章保留有复练价值的原题、作业、错题与阶段测。已有充足题源时，把零碎口头确认合入概念说明。用户明确要默写、脱稿推导或用自己的话讲清的题优先用 `kind: "feynman"`。配套 MD 保留高频母题、真实错题索引与考前要点。见[长对话收题协议](references/review-templates.md#长对话全量收题协议)。
- **学习页公式与关系图。** 题干、选项和解析的行内公式统一用 `$...$`，长式用 `$$...$$`。例如 `$e^{-2i\omega}$`。在 JSON 源文件中写 `"$e^{-2i\\omega}$"`。图的关系标签用 2–7 字，如「拆实虚部」「判解析域」「转留数」。
- **学习页分式。** 正文 `items[].body` 和解析 `questions[].explanation` 的普通分式优先用 `\frac{分子}{分母}`，例如 `\frac{4}{\omega^2+4}`、`\frac{g(a)}{h'(a)}` 或 `\frac{1}{2\pi}`。数学式中的 `/` 只用于指数或下标，例如 `|a_n|^{1/n}`。JSON 里的反斜杠写两次。
- **学习页来源标签。** `sources[alias].label` 只在跨对话或能补充具体学习阶段时填写，例如「第 1 次卡壳：留数符号」。「复变原文」「原对话」等通用标签直接省略，弹窗标题会提供原对话名。
- **窄屏目录**：章节多时按主题折叠，长标题可换行。窄屏默认收起目录，保留可从顶栏打开的入口。SpecLeaf 查看器右侧会展开约 420px 的原文抽屉；编排时给正文和原文留出宽度。

## 五、引用协议与交付检查

自定义 HTML 必须遵守以下统一点击路径（模板已内置）：

```js
function openCitation(button) {
  const { alias } = button.dataset;
  if (!alias) return;
  if (window.parent !== window) {
    window.parent.postMessage({ type: "specleaf-cite", alias }, "*");
    return;
  }
  showCitationDialog(alias);
}
```

使用模板编译时，先用 `--check-only` 查看报告并处理有影响的告警，确认后改用 `--check` 写入网页：

```sh
node "../../.agents/skills/specleaf-interactive-page/scripts/build-review.mjs" "<临时内容文件>.json" "<输出文件名>.html" --check-only
```

从首屏实际完成一次读者的主要任务。学习页有精讲或停点时，验证能从「学习精讲」进入错题或练习。发现 LaTeX 告警时，按字段路径和片段偏移修正分式或转义，再重编。练习应能找到完整题面和验收条件。比较应能找到决定性约束与未知项。操作步骤应保留材料明确给出的前置条件和成功信号。用 `sources` 标出有意义的证据角色，例如作答或观察结果。

交付前抽查关键结论的引用、桌面与约 390px 窄屏可读性、亮暗主题和刷新后的进度。

## 原地增量修订与多对话更新

当用户补充了新对话、在原有对话中续聊或修改了消息，并要求原地修订已有 `.html` 时：

1. **先解出已有数据，严禁从零重写**：先运行 `node "../../.agents/skills/specleaf-interactive-page/scripts/build-review.mjs" --extract-data "<现有文件名>.html" "existing-data.json"`（或读取该 `.html` 中 `<script id="review-data">` / `<script id="product-data">` 的 `data` 字段），拿到上一版完整的结构化数据。
2. **只按增量打补丁**：对照 `state.json` 与 `conversations/index.md` 中的新增对话、新增/修改/移除锚点（`added` / `edited` / `removed`），在原 JSON 上增量补充、修订或替换受影响的卡片、题目、架构节点与转向记录；保留稳定 `pageId`、已有条目 ID、未受影响的内容与有效引用，不得因小增量把上一版打磨好的题库或模块重写丢掉。
3. **跨平台多对话来源清晰**：当 `conversations/` 包含多个 AI 平台对话时，按时间脉络整合不同平台的方案演进与纠偏，保留各自原锚点；重新运行 `build-review.mjs ... --check` 原地覆盖输出。

历史兼容：`comparison` 与 `procedure` 仍可提取和编译已有页面。
