# Offline template guide

Choose `study` (`review.html`) or `product` (`product.html`) and compile with `build-review.mjs` by default. Handwrite HTML only for an explicit request for a custom interaction that the templates cannot express. Run the builder in the target project directory alongside `state.json` and `conversations/`. It writes `<filename>.html` alongside `项目进展.md`.

```sh
node "../../.agents/skills/specleaf-interactive-page/scripts/build-review.mjs" "content.json" "Review.html" --check-only
```

`--check-only` reports validation results without writing a page. Use `--check` to write it. Set `lang: "en"` in the JSON. On revision, retain the `pageId` and item IDs for unchanged material. Recover existing input from the page's `#review-data` or `#product-data` JSON element.

Both reports include `images: { pageCount, contextOnlyCount, pageKiB, contextOnlyKiB }`. Counts cover unique files successfully embedded. Sizes count the serialized Base64 data and filename. Images named by `screenshots` pack first and count as page images even when cited elsewhere. Images used only in source dialogs count separately. Offline size and review layout tips appear in `warnings`.

Both check modes also report probable LaTeX damage in input JSON text. The warning gives the field path, formula offset, and suspicious token, such as an embedded tab, backspace, form feed, `\pisinh`, or `iomega`. Fix the escaping in the input and rebuild. Warnings allow the build to continue and leave the source formulas intact.

## Shared content

Use a specific `title` and `kind`. Assign stable IDs made of letters, digits, hyphens, or underscores. The `sources` mapping pairs each cited alias with the related `question`, `answer`, and optional `correction` aliases. When useful, set `purposes` for those roles to `attempt`, `observation`, `decision`, or `clarification`. The builder retrieves excerpts and local screenshots from the exported conversations.

```json
{ "sources": { "m0002": { "question": "m0001", "answer": "m0002" } } }
```

Place each `cite` next to the claim it supports. Resource links use `[Resource title](https://example.com)` in rich text or `url` in a resource entry. Use light Markdown for headings, lists, code, and tables. Review pages also render LaTeX with MathML. For specialized schema details, check the validators in `scripts/build-review.mjs`.

Reserve serif `.reading-prose` styling for long explanations, worked solutions, and extended source text. Use embedded Newsreader for Latin text and locally installed Source Han Serif SC or Noto Serif SC for Chinese text. If neither Chinese serif font is installed, fall back to a modern sans-serif font such as PingFang SC, Microsoft YaHei, or the system sans-serif. Use sans-serif for short cards, navigation, diagram labels, and controls, and monospace for code. If the page nears the offline size limit, the builder gives screenshots priority over embedded fonts.

## Study and review

Use `kind: "study"` and `items[]` with `id, title, cite` and optional `group, tags`. Add `intro` and `introCite` when opening context matters. Choose `studyMode: "concept"` for guided learning by default, `"path"` for a staged route, and `"drill"` for real exercises. Concept learning preserves where the learner stopped, verbatim attempts, and breakthroughs. A conversation without real exercises needs zero multiple-choice questions.

| Kind | Main fields |
| --- | --- |
| `study` | Item `body`; optional `status, statusText`. `questions[]` take `id, topic, prompt, explanation, cite`; optional `hint, formula`, plus `options, correct` for multiple choice. `flashcards[]` take `id, topic, front, back, cite`. |

Use `$...$` for new inline formulas in prompts, options, and explanations, and `$$...$$` for displays. This format works across the SpecLeaf reader, offline HTML, Obsidian, and GitHub. The dedicated `questions[].formula` field takes raw LaTeX without delimiters. For example, `"$e^{-2i\\omega}$"` in JSON decodes to `$e^{-2i\omega}$`. When writing JSON from JavaScript, `String.raw` can preserve command backslashes before `JSON.stringify`.

In study notes (`items[].body`) and explanations (`questions[].explanation`), use `\frac{numerator}{denominator}` for ordinary fractions such as `\frac{4}{\omega^2+4}`, `\frac{g(a)}{h'(a)}`, and `\frac{1}{2\pi}`. Reserve `/` in math for exponents and subscripts, as in `|a_n|^{1/n}`. The check modes flag likely issues and preserve the input.

Pages with study notes or learning context open in **Study Notes**, including pages with `studyMode: "drill"`. An explicit learning path can open in its route view. A `resume` card offers **Review mistakes** when there are mistakes and **Practice** when there are exercises. A self-check set uses **Self-check** for the practice action.

Questions with a sourced `userMistake` start in the **Mistakes** tab. A correct answer or a **Mastered** self-rating clears them from that tab, and a failed retry adds them back. The quiz's **Chat mistakes** filter follows the original chat record, so mastered questions remain available there.

For a learning route, use `path: { title?, current?, nextAction?, stages }`. Each stage has `id, title`, optional `status, statusText, goal, summary, cite, topics` and optional `checks: [{ id, label, note?, cite? }]` and `resources: [{ label, note?, url?, cite? }]`. A practice action uses `nextAction: { label, intent: "practice" }` and requires at least one question across the stage's topics. Study statuses are `planned`, `next`, `taught`, `practiced`, `verified`, `retained`, and `skipped` (deferred). The stage marked current opens by default.

For real drills or assessments, inventory the full source and prioritize past-paper questions, homework, assessments, multi-step problems, and documented mistakes. When these sources offer enough practice, fold quick verbal checks like “What does sup mean?” into the notes. Keep the full convergence-radius exercise that uses the limit superior. Group repeated feedback, keep variants whose conditions change, and flag incomplete prompts or answers. Put a sourced original mistake in `userMistake`. Use numbered explanation steps for written solutions. Prefer `kind: "feynman"` for any theorem or proof the learner explicitly plans to recall, derive unaided, or explain in their own words, such as a Fourier property proof. Specify what a successful explanation includes. Paired Markdown holds concise exam notes, representative problems, and a cited mistake index.

Use optional `graph` for meaningful dependencies, branches, or causation. Nodes take `id, label, summary?, layer?, topic?, cite?` and edges take `from, to, label?`. The graph routes cross-layer edges around intervening nodes when needed and renders edge labels as pills. Use two to seven Chinese characters or a short English phrase such as “Check domain” or “Use residues”. Put longer explanations in node details.

## Product review

Optional `subtitle` and `subtitleCite` can state the opening conclusion. `anchors[]` capture the current state using `label, title, body?, bullets?, status?, statusText?, cite?`. Statuses are `live`, `decided`, `open`, and `rejected`.

Markdown is the canonical factual record and handoff. HTML supports spatial exploration, decision replay, before-and-after comparisons, and step-by-step walkthroughs with source citations. Use the exact formal product or project name the user established or consistently uses as `data.title`, such as `"Circuit Studio"`. Keep the original chat title, such as `Hardware direction ideas`, in source links, a subtitle, or metadata.

Start a first draft with the current baseline and omit `deltaSummary` and `delta`. Add `deltaSummary` only when a substantive change revises an existing `product.html`. Compare with the previous page and describe changes the reader can understand. Mark at least one corresponding item in `anchors`, `pivots`, `architecture.nodes`, or `tensions` with `delta: "added" | "changed" | "resolved"` to enable the Changed filter. Keep synchronizer counts for added, edited, and removed messages as cues for finding evidence.

### Visual-first conversation layout

- **Pace.** Choose about five or six high-value sections. Merge related minor edits and aim for four to six consequential `pivots` when the evidence supports that many. Highlight the assumption each pivot overturned, what triggered it, and the new decision.
- **Main flow.** Use `architecture.routes` or a clear chain of nodes for a confirmed onboarding or core workflow. Show direction and handoffs. Connect nodes to the decisions and trade-offs through `relatedPivots` and `relatedTensions`.
- **Closing action.** Use `nextSteps` for practical actions a reader can start from the page, such as checking the failure path in the agreed workflow. Omit directions to open the sibling `项目进展.md`. Keep evidence qualifiers from the conversation and add quiet `[1]` citations to key claims.

- **Ordering & default folding**: `sec-journey` renders as a left-image/right-text stepper when screenshots are present and automatically adapts to horizontal flow cards when text-only. For text-only reviews, use `sectionOrder` to lead with high-signal visual modules (`sec-anchors → sec-pivots → sec-arch → sec-matrix → sec-tensions`) ahead of `sec-journey`, and fold archival metrics/outreach logs via `collapsedSections: ["sec-deep"]`.
- **Concrete competitors & quadrant**: Name concrete representative products in `matrix.columns`, and supply concise `xAxis`, `yAxis`, and `quadrantPoints` whenever positioning matters (the shell renders coordinates and point labels directly on the chart).
- **Auto-tracked study paths**: When a `study` page has a full question bank (≥ 6 questions) linked across all `path.stages`, the shell automatically hides manual checklists and status dropdowns and computes stage completion directly from live quiz mastery.

### Full-scan protocol for long product reviews

1. With more than 50 messages or multiple screenshots, scan every user turn and every image-bearing turn, plus the latest summaries, README excerpts, and status reports. Mark the timeline, user corrections, and turning points, including the middle and end of the source.
2. Read the surrounding exchanges and screenshots at each turning point. Check the subject, version, recency, evidence status, and original message for each conclusion. Screenshots establish what was visible. Test claims need observed results.
3. Apply verifiable factual and scope corrections from discussions about prior summaries to the relevant passage. Cite the original messages. Before publishing, check that current conclusions include later corrections and that screenshots and outcomes belong to the stated case and version.

### Modules

| Module | Main fields |
| --- | --- |
| `journey` | Featured example using `title, items`, with a short `subtitle` connecting the example to the project. Older inputs can omit the subtitle. Step cards omit `item.tag`. Put evidence conditions the reader needs in the step's `note` with a `cite`. Use `flow: [{ label, detail? }]` for a short chain within one step. |
| `pivots[]` | `id, title, oldAssumption, painPoint, decision`, plus optional `step, takeaway, status, statusText, cite, detour: { label, note, cite? }`. Use discussion order. |
| `architecture` | `nodes: [{ id, label, layer?, sub?, summary?, details?, status?, statusText?, cite? }]`, `edges: [{ from, to, label?, style?, cite? }]`, optional `title, subtitle, legend, routes`. Use `solid` for forward relationships and `dashed` for returns when that meaning fits. |
| `matrix` | Compare shared dimensions using short labels and values. `columns: [{ id, name }]`, `rows: [{ label, values, cite? }]`, optional `title, subtitle, xAxis, yAxis, quadrantPoints, callouts`. Use `null` for unverified items and strings with units for measured values. |
| `deepDives` | `tabs: [{ id, label, blocks, summary?, cite? }]`, optional `title`. |
| `tensions[]` | `id, title, optionA, optionB` with each option's `label, summary?, points?`. Optional `status, statusText, verdict, cite`. |

Prefer `matrix` for three or more competitors or candidates compared on shared criteria. Its columns are the candidates and its rows are the criteria. Move detailed version evidence, observations, and implementation history into a `deepDives` table or cards in a collapsible topic. Prefer `tensions` for two or more core trade-offs. Bring consequential comparisons and trade-offs into the main reading order.

Use `nextSteps` for actionable open items. `primaryAction: { label, section, tabId?, blockId?, intent? }` can target the appropriate section or practice block. Use `sectionOrder` to list populated sections in reading order and `sectionLabels` to set concise navigation labels. The section IDs are `sec-journey`, `sec-anchors`, `sec-pivots`, `sec-next`, `sec-arch`, `sec-matrix`, `sec-deep`, and `sec-tensions`. Unlisted sections follow in their default order. When `sectionOrder` is present, sections open by default unless specified in `collapsedSections`. The legacy layout with `nextSteps` still collapses secondary architecture and trade-off sections by default.

Optional top-level `pivotsDefaultOpen: "none" | "first" | "latest"` keeps all pivots closed, opens the first chronologically, or opens the last chronologically. Omitting it uses the template default.

The Hero status counts are clickable whenever status-tagged items exist. Select a status to emphasize matching items and dim other tagged items. Select the active status again to clear it. When there are at least three trade-offs and a mix of `open` and other entries, `tensions` offers **All / Open only**. Set `status: "open"` for decisions still pending or issues that still need verification.

For multiple scenarios over the same system, use `architecture.routes: [{ id, label, nodes, changes? }]`. Each route lists node IDs from the shared architecture and shows the edges between them. Route order selects the starting node and orders nodes within a layer. The narrow layout includes outgoing targets and relationship labels. `changes` uses the same schema as a `changeSet` block.

In the desktop diagram, selecting a node highlights its connected edges and shows `architecture.edges[].label` directly on those lines. The desktop inspector omits duplicate upstream and downstream jump buttons. Use a short action or condition, ideally two to eight Chinese characters or a similarly short phrase in English, such as `缺少条件` (Missing input), `通过后提交` (Submit on pass), or `阻断时保留` (Keep on block). Narrow or list views retain outgoing links.

Supported topical blocks include `barChart` (`title, unit, bars`), `columnChart` (`title, unit, items`), `stages` (`items, interactive?`), `table` (`headers, rows`), `cards` (`items`), `checklist` (`id, items, collapsed?`), `versionCompare` (`title, before, after`), `changeSet` (`title, items: [{ label, before, after, cite? }]`), `decisionLedger` (`title, items`), and `practice` (`id, title, prompt, answer, criteria, cite`). Match screenshots with `{ source, index?, caption, preview? }` from the same export. A `preview` rectangle gives `x, y, width, height` as percentages. Clicking still opens the full image. Use a short caption and show a stage status only when it changes how the reader interprets the content.

## Visualization and reader checks

Use timelines for changes in reasoning, tables for shared decision criteria, swimlanes for handoffs, and graphs for actual feedback or branching. Keep forward and return edges visually distinct. Check paths for node intersections and overlapping arrows. Keep chart units and comparison scope visible, and trace values back to the source. Use the same node data and detail in narrow layouts. Use native controls, visible focus, and project/page-scoped progress.

Open the generated page, complete its main task with the keyboard, verify its sources and outbound links, and check both themes and a 390px viewport. Offline pages use local or inlined assets. HTTP(S) links open on the reader's click.

## v2 JSON contract

These optional fields extend v1. The builder retains the original `payload.data` in `#review-data` or `#product-data`. Use `--extract-data <existing.html> <data.json>` to round-trip it without dropping fields. Visible presentation of new blocks depends on which fields the template supports.

```ts
type Cite = string[];
type LearnStatus = "planned" | "next" | "taught" | "practiced" | "verified" | "retained" | "skipped";
type Delta = "added" | "changed" | "resolved" | "reverted"; // reverted is retained for existing data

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

When present, `misconceptions[].topic` and `walkthroughs[].topic` must point to an `items[].id`. Each walkthrough needs at least two steps. An `mcq` requires at least two distinct `options` and a valid zero-based `correct` index. Node `relatedPivots` and `relatedTensions` must point to existing pivot and tension IDs on the page. All new citation arrays use the current mode's alias format.

### Cross-conversation source episodes

On study pages, set `sources[alias].label` only to connect conversations or identify a specific learning stage, such as “First stumbling block: the residue sign.” Omit generic labels such as “Complex analysis source” or “Original conversation.” The citation heading identifies the source conversation.

In a workspace, `sources[alias]` still accepts `question?`, `answer?`, `correction?`, and `purposes?`. Add `label?: string` for a short episode title. Supply one or more valid message aliases in `turns?: string[]`. Members may come from different conversations in the project. Any named fields also contribute to the episode. A `question` points to a user turn and an `answer` to an assistant turn. The episode must include the cited alias. Set `purposes` by field name or message alias using `attempt`, `observation`, `decision`, or `clarification`. Alias keys take precedence. Standalone mode continues to use inline excerpts.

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

The compiler follows conversation order in `state.json` and then turn order in each file. It keeps each member's images in `sourceImages[alias]`. The cited conversation's name, with the platform when available, goes in `contexts[alias].title`. The custom episode summary goes in `contexts[alias].label` for the banner. If the source has no title, the template uses its generic citation heading. Episode records in `contexts[alias].turns[]` carry `{ field, alias, role, label, conversationTitle?, platform? }`. The `field` identifies the body property on that context. Existing v1 named fields and turn records retain their shape.

`--check` and `--check-only` flag question banks sourced almost entirely from AI replies, missing personal learning history, architecture with no decision links, and existing product pages updated after added or edited messages without delta markers. They also flag supplied deltas without an earlier page or a `deltaSummary` without any item markers. The checks preserve existing data and allow compilation to continue.

### Historical page compatibility

Existing `comparison` pages retain top-level `options[]` and item `values[]`, with `null` for undiscussed values. Existing `procedure` pages retain `body`, `expected`, and optional `branch: { when, to }`. Both still support extraction and recompilation through `review.html`.
