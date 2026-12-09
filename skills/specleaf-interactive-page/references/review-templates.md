# 离线模板手册

新页面按读者的任务选 `study`（`assets/review.html`）或 `product`（`assets/product.html`），默认用 `build-review.mjs` 编译。只有用户明确要求模板无法表达的定制交互时，才手写单文件 HTML。两套壳共用主题和引用组件，各自管理本地进度。

## 共享组件

打开 [组件预览](../assets/component-preview.html) 查看两种主题、导航、结论卡、列表、时间线、引用和正文字体。视觉采用 SpecLeaf 工作台的中性底色和绿色定位状态。共用规则写入 `assets/components.css`，共用 DOM 逻辑写入 `assets/components.js`。构建器将资源内联到单个 HTML。

- 用 `.surface-card` 统一卡片外框，由具体模板控制内容布局和留白。
- 首屏使用 `.reading-focus` 呈现当前判断和主操作。长列表使用 `.reading-list` 与 `.reading-row`，以分隔线保持条目连续。
- `.reading-prose` 的衬线层仅用于长文精讲、题解和长原文。西文用内联 Newsreader，中文用本机思源宋体或 Noto Serif SC。未安装这些中文字体时回退到现代无衬线，如苹方、微软雅黑或系统无衬线。短卡片、导航、图示和界面控件统一使用无衬线，代码使用等宽字体。空间不足时构建器优先保留对话截图。
- `.outline-item` 与 `.segments` 共用导航状态。用 `SpecLeafUI.timelineStep(list, label)` 创建纵向步骤，步骤细节可通过 `.reading-disclosure` 展开。
- 按钮从 `.btn` 开始叠加 `.btn-primary`、`.btn-soft` 等变体。原生 `disabled` 和键盘焦点由共用样式处理。
- 用 `SpecLeafUI.bindTheme(toggle, translate)` 接入亮暗切换和嵌入主题同步。用 `SpecLeafUI.createCitations(translate, openSource)` 生成同页编号和来源入口，由模板的 `openSource` 接入原文抽屉或离线弹窗。

## 编译与自动校验

在目标项目目录（含 `state.json`、`conversations/`）运行 Node.js 构建脚本（无需安装 npm 包）：

```sh
node "../../.agents/skills/specleaf-interactive-page/scripts/build-review.mjs" "<临时内容文件>.json" "复习.html" --check-only
```

- 处理报告后使用 `--check`，编译写入项目目录下的 `<文件名>.html`（与 `项目进展.md` 同级）并输出 JSON 校验报告。
- `--check-only`：仅校验与打印报告，不写入文件。
- 两种检查模式都会报告输入 JSON 文本中疑似损坏的 LaTeX，包括公式里的制表符、退格或换页，以及 `\pisinh`、`iomega` 等明显粘连或丢失反斜杠的写法。报告包含字段路径、公式起始偏移和可疑记号。按提示修正转义后重编。告警不会阻止写入，也不会改写公式。
- 两种报告均包含 `images: { pageCount, contextOnlyCount, pageKiB, contextOnlyKiB }`。按成功内联的唯一文件计数，体积按 Base64 与文件名的序列化开销计算。正文 `screenshots` 指定的图片优先打包，也被引用时只计入正文。仅引用弹窗使用的图片另计，离线体积与编排建议写入 `warnings`。
- **稳定 `pageId`**：在输入 JSON 顶层填写稳定的 `pageId`（如 `"open-source-path"`），改文件名不会丢失 `localStorage` 进度；若省略且目标文件已存在，编译器会自动沿用旧文件的 `pageId`。
- **原文自动清洗与截断**：编译器会在构建期清理平台私有引用标记，并对超过 6000 字的单条原文上下文在段落边界截断（保留完整原文入口提示），避免离线文件臃肿。
- 原地修订模板页时，可从现有 HTML 的 `#review-data` 或 `#product-data` 取出 `data` 更新后编译回同一文件；语义不变的条目沿用原 ID，题意或标准答案发生实质变化时更换题目 ID。

`review.html` 会把相同 `group` 合并进同一个目录组。宽屏可展开组导航；窄屏用顶栏「目录」打开。章节名写成简短主题，卡片说明补充边界、错因或验证方法。启用学习路线时，`intro` 展示在路线首屏。

---

## 一、`study` 学习与复习（`review.html`）

### 通用顶层字段

- `kind` 使用 `"study"`。新页面用 `studyMode` 区分默认概念跟学 `concept`、阶段路线 `path` 与真实刷题 `drill`。概念跟学保留停点、用户原样尝试、卡点与顿悟，避免在无题对话中凑选择题。
- `title`：具体主题；可选 `pageId`（稳定进度标识）、`lang`（`"zh"` 默认或 `"en"`）、`intro`（阅读引导）及 `introCite`（非空消息别名数组）。
- `items[]`：每项必填唯一 `id`（字母、数字、`-`、`_`）、`title`、`cite`（真实消息别名数组）；可选 `group`（章节或模块名）与 `tags`（最多 32 字符的非空字符串数组）。
- `sources`：按被引用别名填写同对话问答配对，`correction` 可补充影响解读的消息。页面按原对话顺序显示。可选 `purposes` 为 `question`、`answer`、`correction` 标注用途，取 `attempt`、`observation`、`decision` 或 `clarification`。两套模板共用离线截图打包。
  ```json
  { "sources": { "m0002": { "question": "m0001", "answer": "m0002", "purposes": { "question": "attempt" } } } }
  ```
- **富文本与公式**。`body`、`explanation`、`front`、`back`、`prompt`、`hint`、`options`、`path.stages[].summary`、`path.stages[].goal` 支持轻量 Markdown 和以原生 MathML 渲染的 LaTeX。新写的题干、选项、解析用 `$...$` 包住行内公式，用 `$$...$$` 写独立公式。沿用这套写法可兼容 SpecLeaf 内置阅读器、离线 HTML、Obsidian 和 GitHub。直接引文及历史输入保留原格式。`questions[].formula` 是专用公式字段，填不带定界符的 LaTeX。

  例如，输入 JSON 用 `"$e^{-2i\\omega}$"`，解析后为 `$e^{-2i\omega}$`。若通过 JavaScript 生成数据，可先用 `String.raw` 保留 LaTeX 反斜杠，再用 `JSON.stringify` 写文件。

  正文 `items[].body` 和解析 `questions[].explanation` 的普通分式优先用 `\frac{}{}`，例如 `\frac{4}{\omega^2+4}`、`\frac{g(a)}{h'(a)}` 或 `\frac{1}{2\pi}`。数学式中的 `/` 只用于指数或下标，例如 `|a_n|^{1/n}`。检查模式会提示明显的写法问题并保留原输入。

### 学习内容

| kind | 内容字段 | 交互能力 |
| --- | --- | --- |
| `study` | 每项 `body` 写知识点；可选 `status` / `statusText` 标明学习状态。可选 `path`（学习路线）、`questions[]`（`id, topic, prompt, explanation, cite`，可选 `formula, hint`，客观题加 `options, correct`）与 `flashcards[]`（`id, topic, front, back, cite`） | 路线推进（可选）、精讲目录、按章/题型/未做筛选、随机 10 题快刷、题号状态矩阵、解答题分步揭晓、闪卡记忆、错题重练 |

- 带精讲或认知恢复内容的学习页默认打开「学习精讲」，包括 `studyMode: "drill"`。显式学习路线有独立首屏。设置 `resume` 后，停点卡有可用的「重练错题」和「开始练习」入口，纯自检题集的练习入口显示「开始自检」。
- `userMistake` 记录有原作答证据的错因。带此字段的题会预载入「错题」Tab，答对或自评「已掌握」后移出，重练失败会再次进入。刷题区的「原对话错题」筛选按原记录选题，已掌握后也可回看。

### `study` 学习路线模式（`path`）与学习状态词表

当对话核心是分阶段学习路线、练习和验收时，使用 `kind: "study"` 并填写 `path`。首屏用一张卡写清当前阶段、马上能做的任务与后续阶段。纵向路线默认展开当前阶段，其他阶段可展开查看验收、练习和资料。

- **学习状态词表**（可用于 `path.stages[].status` 与 `items[].status`）：
  - `planned`（待开始）
  - `next`（下一关）
  - `taught`（已讲解）
  - `practiced`（已练习）
  - `verified`（独立验收）
  - `retained`（复习通过）
  - `skipped`（暂不学）
  可用 `statusText` 补充具体说明（如「对话中已讲评，待无提示重测」）。读者可在页面上更新自己本机进度，不覆盖原对话记录。
- **`path` 字段结构**：
  - `title?`：路线名称
  - `current?`：当前所在阶段的 `id`
  - `nextAction?`：起始阶段的一句话可执行指令。完成该阶段后，首屏切换到下一未验收阶段的说明。
  - `stages[]`（必填，至少 1 项）：每项含 `id, title`，可选 `status, statusText, goal, summary, cite`，以及：
    - `nextAction?`：该阶段的动作说明。需实际作答时填 `{ "label": "做一次无提示复习", "intent": "practice" }`，并通过 `topics` 关联至少一道题。
    - `topics?: string[]`：关联的 `items[].id` 列表，自动生成跳转精讲与「练本阶段题目」按钮
    - `checks?: [{ id, label, note?, cite? }]`：可勾选的阶段验收清单（存入 `localStorage`）
    - `resources?: [{ label, note?, url?, cite? }]`：学习资料索引。有 HTTP(S) 地址时，将资料名称渲染为带下划线的链接，点击在新标签页打开。

### 关系图 `graph`（可选）

仅在存在非线性依赖、分支或因果时填写。`nodes[]` 用 `id, label`，可选 `summary, layer, topic, cite`。`edges[]` 用 `from, to`，可选 `label`。图可有 `title`。跨层连线遇到中间节点时会自动绕行，边标签以胶囊渲染。建议用 2–7 字的关系词，如「拆实虚部」「判解析域」「转留数」，较长解释放到节点详情。

### `study` + `path` 最小填充稿

```json
{
  "kind": "study",
  "studyMode": "path",
  "pageId": "python-control-path",
  "title": "自动化学生开源学习路线",
  "path": {
    "current": "stage-python",
    "nextAction": "不看笔记重写速度分类函数，再开始 NumPy 数组",
    "stages": [
      {
        "id": "stage-python",
        "title": "Python 基础与传感器练习",
        "status": "practiced",
        "statusText": "对话中已讲评，待无提示重测",
        "goal": "能独立写函数、循环、列表与字典，并核对边界值",
        "topics": ["sensor-loop"],
        "checks": [{ "id": "speed-fn", "label": "无提示重写 check_speed(speed)" }],
        "resources": [{ "label": "NumPy 官方 Learn", "url": "https://numpy.org/learn/" }],
        "cite": ["m0073"]
      }
    ]
  },
  "items": [
    { "id": "sensor-loop", "title": "列表、字典遍历与边界条件", "status": "practiced", "body": "<核心要点、边界与错因>", "cite": ["m0073"] }
  ],
  "questions": [
    { "id": "speed-check", "topic": "sensor-loop", "prompt": "<独立作答题面>", "explanation": "<预期输出与验收条件>", "cite": ["m0065"] }
  ],
  "sources": {
    "m0065": { "question": "m0064", "answer": "m0065" },
    "m0073": { "question": "m0072", "answer": "m0073" }
  }
}
```

### 长对话全量收题协议

仅用于真实刷题、阶段测或错题批改。配套 Markdown 保留简明考前讲义、高频母题与真实错题索引，完整题库由 HTML 承载：

1. 按章节分段通读项目范围内的 `conversations/*.md`，逐题登记章节、原题号/小题号、题干锚点及作答/订正/讲评锚点；一条消息含多道独立题时逐题拆出。
2. 优先保留往年真题、作业、阶段测、综合题和有作答证据的错题。当这些题源充足时，把「sup 是什么意思」这类零碎口头确认并入精讲，保留需要用上极限求收敛半径的完整题。重复讲评并入同一题，并保留改变结论的引用。条件或问法改变的变式单列。题干图片或答案缺失时标明缺口。
3. 超过 50 题时按章分批精修，**禁止**用 30 字以内一句话代替解答。每题保留 3–4 步完整推导（审题条件、公式与成立理由、关键代入化简、具体易错点）；每章精讲用 `##`/`###` 与 Markdown 表格组织核心定理、公式速查表与高频错因。
4. 计算和证明题可用 `questions[].hint` 提示入口。多步 `explanation` 用编号列表让模板逐步揭晓，分式优先用 `\frac{分子}{分母}`。对话中明确计划默写、脱稿推导或用自己的话讲清的题，优先设 `kind: "feynman"`，例如默写傅里叶性质证明。给出需要复现的推导和验收条件。闪卡覆盖高频公式与易错点。用 `--check` 核对题目、解析和公式告警。

---

## 二、`product` 产品与方案全景（`product.html`）

用于项目定位、产品规划、技术架构和项目内的方案取舍。顶层必填 `title`、`kind: "product"`，工作区中有引用时填写 `sources`。可选 `pageId`、`lang`、`subtitle`、`subtitleCite`、`badges`、`evidence`、`nextSteps`、`primaryAction`、`collapsedSections`、`pivotsDefaultOpen`。模块按材料填写。

### 对话可视化优先原则

Markdown 保留统一的事实、状态和续聊前提。HTML 呈现空间结构、决策回放、新旧对照与可步进案例，并用轻量的 `[1]` 原文角标供核对。用户已确立或持续使用正式产品／项目名时，首屏的 `data.title` 直接用该名称，例如 `"Circuit Studio"`。旧聊天名「硬件方向讨论」可保留在来源链接、副标题或元信息。

首次整理从当前基线开始，省略 `deltaSummary` 和 `delta`。只有修订已有 `product.html` 且有实质变化时才写 `deltaSummary`，以旧页为对照，概括用户可理解的变化。按变化给同页对应的 `anchors`、`pivots`、`architecture.nodes` 或 `tensions` 标注 `delta: "added" | "changed" | "resolved"`，至少标记一项以启用「本轮变动」筛选。新增、编辑、分支移除等同步统计只用于找证据。

- **单页节奏**。优先选 5–6 个高价值区块。把相近微调合并，素材充足时将 `pivots` 控制在 4–6 步，写清被推翻的旧假设、转向证据和新决策。材料少时保留真实的更少步骤。
- **主操作路径**。对话已确认新的引导流或核心流程时，使用 `architecture.routes` 或一组连续的主链路节点，写明流向与关键交接。用 `relatedPivots` 和 `relatedTensions` 对应真实转向及取舍。
- **收尾动作**。`nextSteps` 仅列读者可从当前页面着手的实际动作，例如沿已确认路径检查失败回退。省略「打开同目录的 `项目进展.md`」等文件跳转指示。

- **阅读顺序与默认折叠**：无本地截图时，`sec-journey` 会自动渲染为横向流程卡，建议通过 `sectionOrder` 将高信息密度的 `sec-anchors → sec-pivots → sec-arch → sec-matrix → sec-tensions` 排在纯文字 `sec-journey` 之前；有真实截图时可将左图右文 `sec-journey` 靠前展示。历史实验、旧版耗时或推广归档等背景参考项应放入 `sec-deep` 并配置 `collapsedSections: ["sec-deep"]` 默认折叠。
- **对比矩阵与四象限**：`matrix.columns` 优先带上具体代表产品名（如 `Mem0 / Supermemory`）；当讨论涉及清晰生态位差异时，补充 `xAxis`、`yAxis` 与 `quadrantPoints`（前端会将坐标轴与点名直接绘制在图上），并在副标题注明口径（如「按对话归纳」）。

### 题库自动进度联动（`study` 补充）

当 `study` 页面拥有完整题库（≥ 6 题）且 `path.stages` 的每个阶段都关联了题库知识点时，前端会自动隐藏手工验收复选框和状态下拉框，直接根据用户在「刷题」中的真实掌握数实时计算并展示各阶段进度，无需在数据里重复强调人工验收打卡。

### 长对话产品复盘全量扫描协议

1. 超过 50 条消息或含多张截图时，通扫全部用户轮次、含图轮次，以及最新总结、README 和状态报告。标记时间轴、用户修正和改变决定的转向，覆盖中段与末尾。
2. 精读转折前后的问答、图片与后续确认。逐条核对结论的主体、时间、适用版本、证据状态及原消息。截图支撑界面可见，测试结论要有实际结果。
3. 把可核实的元讨论纠偏或范围边界补进对应段落，保留原消息引用。发布前回查现行结论是否反映了后续修正，案例证据是否与所述路径和版本对应。

### 核心模块

| 模块 | 内容与字段 |
| --- | --- |
| `anchors[]` | 首屏核心判断与边界。填 `label, title`，可选 `status, statusText, body, bullets, cite` |
| `pivots[]` | 按讨论顺序记录转向。填 `id, title, oldAssumption, painPoint, decision`，可选 `step, takeaway, status, statusText, cite`；暂缓路线填 `detour: { label, note, cite? }` |
| `nextSteps[]` | 短小、有依据的未决事项。填写后自动启用快读分层布局 |
| `journey` | 代表案例演示。填写 `title, items`，用 `subtitle` 交代案例与项目的关系。旧输入可省略副标题。步骤卡不外显 `item.tag`，读者需要看到的证据条件请写入步骤 `note` 并附 `cite`。`flow: [{ label, detail? }]` 展示同一步内的简短因果或交接 |
| `architecture` | 仅当职责或依赖容易混淆时使用。填 `nodes`（`id, label`，可选 `sub, layer, status, statusText, summary, details, cite`）、`edges`（`from, to`，可选 `label, style: "solid" \| "dashed", cite`），可选 `title, subtitle, legend, routes` |
| `matrix` | 用简短标签或值横向比较共享维度。填 `columns: [{ id, name }]`、`rows: [{ label, values, cite? }]`（`null` 表示未核对，0–3 渲染为星点刻度，计量值用带单位文本）。可选 `title, subtitle, xAxis, yAxis, quadrantPoints, callouts` |
| `deepDives` | 深入核查专题。填 `tabs: [{ id, label, blocks, summary?, cite? }]`，可选 `title` |
| `tensions[]` | 有条件的取舍张力。填 `id, title, optionA, optionB`（各含 `label`，可选 `summary, points`），可选 `status, statusText, verdict, cite` |

对三项及以上竞品或候选方案做同口径比较时，优先使用 `matrix`，列是候选，行是共享维度。长版本证据、观测记录和历史实现移到 `deepDives` 的 `table` 或可折叠专题中的 `cards`。两组及以上核心路线取舍优先使用 `tensions`。用 `sectionOrder` 让重要对比和取舍出现在主阅读顺序。

### `product` 状态词表与快读控制

- 章节副标题只补充读表或读图所需的范围、单位、比较口径等信息。选型判据放进对比维度或结论。节点只用短标题即可识别时省略 `sub`，具体职责、条件和验证方法写进 `summary` 或 `details`。

- **状态值**：`live`（已落地）、`decided`（已决定）、`open`（待权衡或验证）、`rejected`（已放弃）。需要说明证据成熟度时，在 `statusText` 或正文沿用「已实测 / 界面可见 / 作者报告 / 已定方向 / 待核验 / 已推翻」。
- **状态筛选**。有状态标注的条目存在时，Hero 顶部的状态计数条可按状态聚焦，再点当前状态可取消，其他状态的条目会淡化。取舍区至少有三项且同时含 `open` 和其他状态时，显示「全部／仅看待决定」切换，后者只保留 `open` 取舍。把真实待拍板、待验证事项标为 `open`。
- **阅读顺序**：用 `sectionOrder` 依次列出有内容的章节 ID。未列出的章节沿用默认顺序接在后面，目录和正文同步。可用 `sectionLabels` 为目录提供简短题名，如 `{"sec-deep":"验证与依据"}`。可用 ID 有 `sec-journey`、`sec-anchors`、`sec-pivots`、`sec-next`、`sec-arch`、`sec-matrix`、`sec-deep`、`sec-tensions`。
- **快读折叠**：旧式布局有 `nextSteps` 且未设置 `sectionOrder` 时，默认折叠 `sec-arch` 与 `sec-tensions`。指定顺序时默认展开，也可用 `collapsedSections` 指定次要的案例、架构、对比、专题或取舍章节。
- **转向默认展开**：可选 `pivotsDefaultOpen: "none" | "first" | "latest"`，分别表示全部收起、展开第一条、展开时间顺序最后一条。省略时沿用模板默认行为。
- **`primaryAction`**：如 `{ "label": "查看方案对比", "section": "sec-matrix" }` 或指向 `sec-deep` 内某个 `tabId` / `blockId`。启动复习时加 `"intent": "practice"`，编译器会核对目标是否为实际练习块。目标章节默认展开。
- **架构路径**：用 `routes: [{ id, label, nodes, changes? }]` 列出每个场景的节点 ID。共享节点只定义一次，切换时展示由该路径节点构成的关系。`nodes` 的顺序决定首个节点及同层排列，`layer` 决定结构层次。窄屏保留每个节点的交接目标和关系。可用 `changes: { title, items: [{ label, before, after, cite? }] }` 展示一次有来源的修改。
- **连线标签**。点击桌面图的节点后，相关连线高亮并直接显示 `architecture.edges[].label`，桌面详情栏省略重复的上下游跳转按钮。标签写成 2–8 字的简短交接或条件，例如「缺少条件」「通过后提交」「阻断时保留」。窄屏或列表视图仍保留出向关系入口。
- **来源分层**：演进与架构节点的 `cite[0]` 显示在标题旁，其余来源按需展开；重复或补充核对材料可归入顶层 `evidence: string[]` 来源目录。

### `deepDives` 专题块类型

| `type` | 适用场景与关键字段 |
| --- | --- |
| `barChart` | 耗时/指标条形图：`title, unit, bars: [{ label, value, waitValue?, tag?, note?, cite? }]`，可选 `activeLabel, waitLabel` |
| `columnChart` | 柱状对比：`title, unit, items: [{ label, value, highlight?, note?, cite? }]` |
| `stages` | 流程/旅程阶段：`items: [{ label, note?, tag?, pct?, value?, unit?, screenshots?, cite? }]`，可选 `title, interactive`（无实测数时省略数字用等权卡片或交互切换） |
| `table` | 明细表：`headers, rows: [{ cells, cite? }]`，可选 `title` |
| `cards` | 要点卡片：`items: [{ title, badge?, status?, body?, bullets?, cite? }]`，可选 `title` |
| `checklist` | 可持久化核对清单：`id, items: [{ id, label, note?, cite? }]`，可选 `title, collapsed` |
| `versionCompare` | 两版对照：`title, before, after`（各含 `label, summary, cite?, screenshots?`） |
| `changeSet` | 逐项变化：`title, items: [{ label, before, after, cite? }]` |
| `decisionLedger` | 决策账本：`title, items: [{ title, choice, alternative, reason, revisit?, status?, statusText?, cite? }]` |
| `practice` | 产品文档内的单个校验小练：`id, title, prompt, answer, criteria, cite?`（成套学习与路线请使用 `study`） |

`screenshots` 填 `{ source, index?, caption, preview? }`（`index` 为消息内图片序号，从 0 开始，锚点须写入 `sources`），编译器优先内联本地图片。原图留白较多时可用 `preview: { x, y, width, height }` 指定百分比取景区域。点击仍打开完整原图。

截图图注用短标题。阶段状态只有会影响读者理解时才显示，正文、状态和图注各自保留独有信息。

## v2 JSON 契约

以下为在 v1 上增加的可选字段。编译器在 HTML 的 `#review-data` 或 `#product-data` 中保留原始 `payload.data`。用 `--extract-data <旧页.html> <数据.json>` 提取时字段原样往返。新增区块的可见呈现取决于所用模板支持的字段。

```ts
type Cite = string[];
type LearnStatus = "planned" | "next" | "taught" | "practiced" | "verified" | "retained" | "skipped";
type Delta = "added" | "changed" | "resolved" | "reverted"; // reverted 保留给已有数据

// kind: "study"
studyMode?: "concept" | "path" | "drill"
resume?: { whereWeLeftOff: string; openQuestions?: string[]; nextFocus?: string; cite?: Cite }
items[].aha?: { question?: string; misconception?: string; breakthrough: string; cite?: Cite }
items[].attempt?: { label?: string; before: string; after: string; reason: string; isCode?: boolean; cite?: Cite }
misconceptions?: Array<{ id: string; topic?: string; title: string; before: string; trigger: string; after: string; cite?: Cite }>
walkthroughs?: Array<{ id: string; topic?: string; title: string; subtitle?: string; steps: Array<{
  label: string; title: string; body: string; highlight?: string; code?: string; cite?: Cite
}> }>
deferred?: Array<{ label: string; reason?: string; cite?: Cite }>
graph.nodes[].status?: LearnStatus
graph.nodes[].aha?: string
questions[].userMistake?: string
questions[].kind?: "mcq" | "written" | "feynman"

// kind: "product"
deltaSummary?: { label?: string; headline: string; added?: string[]; changed?: string[]; resolved?: string[]; cite?: Cite }
anchors[].delta?: Delta
pivots[].delta?: Delta
architecture.nodes[].delta?: Delta
tensions[].delta?: Delta
architecture.nodes[].relatedPivots?: string[]
architecture.nodes[].relatedTensions?: string[]
```

`misconceptions[].topic` 和 `walkthroughs[].topic` 若填写，必须指向 `items[].id`。每个 walkthrough 至少两步。`kind: "mcq"` 必须有至少两个不重复的 `options` 与有效的从零开始的 `correct`。项目节点的 `relatedPivots` 和 `relatedTensions` 分别指向本页已有的转向、取舍 ID。所有新增 `cite` 沿用当前运行模式的别名格式。

### 跨对话来源片段

学习页仅在跨对话或标签能补充具体阶段语境时填写 `sources[alias].label`，例如「第 1 次卡壳：留数符号」。省略「复变原文」「原对话」等泛化标签，弹窗已有原对话标题。

工作区的 `sources[alias]` 继续支持 `question?`、`answer?`、`correction?` 和 `purposes?`。可补 `label?: string`。使用 `turns?: string[]` 时，至少填一个合法消息别名，可跨同一项目的对话。命名字段所指的消息也并入片段，`question` 对应用户，`answer` 对应 AI。片段须包含被引用的别名本身。`purposes` 可按命名字段或别名标注 `attempt`、`observation`、`decision`、`clarification`。同一消息有两种键时优先使用别名。无工作区时继续使用独立模式的内联摘录。

```json
{
  "sources": {
    "m0042": {
      "label": "Boundary review",
      "turns": ["m0008", "m0010", "m0042"],
      "question": "m0008",
      "purposes": { "question": "attempt", "m0042": "decision" }
    }
  }
}
```

编译器按 `state.json` 中的对话顺序及文件内消息顺序打包，保留每个片段成员的图片索引 `sourceImages[alias]`。`contexts[alias].title` 保留被引消息的对话名或平台加对话名，`contexts[alias].label` 单独承载片段摘要横幅。来源缺少标题时由模板显示通用原文标题。`contexts[alias].turns[]` 的片段记录包含 `{ field, alias, role, label, conversationTitle?, platform? }`，其中 `field` 指向当前 context 的正文属性。v1 命名字段和旧片段记录格式保留。

`--check` 和 `--check-only` 会提示疑似伪刷题、缺少个人轨迹、架构节点缺少决策关联，以及已有项目页收到新增／修改消息后缺少增量标记。没有旧页却提供变更标记，或提供 `deltaSummary` 却没有任何对应标记，也会提示。检查不改写旧数据，编译可继续。

### 历史页面兼容

既有 `comparison` 页沿用顶层 `options[]` 和各项 `values[]`（未讨论填 `null`）。既有 `procedure` 页沿用 `body`、`expected` 和可选 `branch: { when, to }`。两者仍可从 `review.html` 提取并重编译。
