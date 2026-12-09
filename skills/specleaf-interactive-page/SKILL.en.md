# Create a cited offline SpecLeaf page

- **Two modes (auto-detected)**:
  - **SpecLeaf workspace mode** (`state.json` present): read `AGENTS.md`, `state.json`, `conversations/index.md`, existing `项目进展.md`, and full `conversations/*.md`; enforce `m0001` citations and `handoffMarker`.
  - **Standalone mode** (no `state.json` or `--standalone`, zero browser extension required): build offline interactive HTML directly from the current agent conversation or local PDF/Markdown/note files; `handoffMarker` is not required and `cite` / `sources` are optional (or supply inline `{ "s1": { "title": "Chapter 3 p.12", "excerpt": "..." } }` entries in `sources` for clickable `[1]` popups).

Write titles, navigation, status descriptions, questions, and explanations in English. Preserve code, proper names, and verbatim quotations as recorded. Set `"lang": "en"` for a template or `lang="en"` in custom HTML.

## Compile a built-in template by default

1. **Base contract (always required)**: ground every claim in `state.json` and full `conversations/*.md`; output one self-contained UTF-8 `<filename>.html` (≤ 4 MiB, zero external CDNs or remote fonts) alongside `项目进展.md`; preserve `handoffMarker` verbatim; support light/dark theme switching (`specleaf-theme`) and quiet `[1]` `specleaf-cite` citations; keep layout clean without redundant audit or starring buttons.
2. **Rendering.** Use `build-review.mjs` with `review.html` or `product.html` by default. Handwrite a single HTML file only when the user explicitly asks for a custom interaction that the templates cannot express. Keep the base contract.

| Task | Format |
| --- | --- |
| Recover concepts, original attempts, and breakthroughs | `study` with `studyMode: "concept"` (default for learning, `review.html`) |
| Resume a staged plan | `study` with `studyMode: "path"` and `path` (`review.html`) |
| Practice real exercises or review assessed work | `study` with `studyMode: "drill"` (`review.html`) |
| Recover project changes, decisions, architecture, and trade-offs | `product` (`product.html`) |

Use the [English template guide](references/review-templates.en.md) for preset fields, visualization, and verification.

When delivering both formats, Markdown is the canonical factual record and handoff text. HTML uses original exchanges to verify details and provides spatial structure, learning or decision replay, before-and-after comparison, and step-by-step interaction. Avoid repeating Markdown prose as cards.

### v2 JSON

- Both templates accept `sources[alias].turns` and `label`. An episode can span conversations in the same project and follows export order. The citation uses the cited conversation's title, with its platform when available, and displays `label` as the episode banner. The v1 `question`, `answer`, and `correction` fields still work. `purposes` can also use message aliases.
- In `study`, use `studyMode`, `resume`, `misconceptions`, `walkthroughs`, or `deferred`. Items can have `aha` and `attempt`, learning statuses include `skipped`, graph nodes can carry `status` and `aha`, and questions can carry `kind` and `userMistake`.
- On a first `product` draft, omit `deltaSummary` and `delta`. Add the summary only for a substantive revision to an existing `product.html`. Mark at least one corresponding anchor, pivot, architecture node, or tension with `delta: "added" | "changed" | "resolved"` so the Changed filter can find it. Use synchronizer counts to locate sources and keep them out of the page. Use `relatedPivots` and `relatedTensions` on nodes to reference valid IDs.
- All additions are optional and survive `--extract-data`. See the [v2 contract](references/review-templates.en.md#v2-json-contract) for precise shapes and renderer integration.

## Write and verify

- Lead with the current conclusion, next action, or unresolved condition. Use one short action when readers need to start a task or jump farther down. Show an opening example directly when it already follows the title. Place decision criteria and exceptions beside the claim they qualify. Omit repeated instructions, generic introductions, and precautionary disclaimers.
- Use a quiet numbered citation beside key claims. Preserve message IDs and the order of the source exchange. Distinguish proposed actions, reported results, and independent verification. Preserve the original questions, corrections, and substantive reasoning for long learning conversations.
- For concept learning and staged paths, keep the stopping point, verbatim attempts and feedback, misconception and breakthrough, learning map, and deferred scope. Create zero multiple-choice questions for conversations without real exercises.
- For real drills, keep substantive source exercises, homework, assessments, past-paper questions, and the learner's original mistakes with worked solutions. When those sources supply enough practice, fold quick verbal checks into the concept notes. Prefer `kind: "feynman"` for proofs the learner explicitly plans to recall, derive unaided, or explain in their own words. Paired Markdown holds representative problems, a cited mistake index, and exam notes.
- Use `$...$` for inline math in prompts, options, and explanations and `$$...$$` for displays. For example, the inline formula `$e^{-2i\omega}$` is `"$e^{-2i\\omega}$"` in JSON. Keep study-graph edge labels to two to seven Chinese characters or a short English phrase.
- Prefer `\frac{numerator}{denominator}` for ordinary fractions in study notes (`items[].body`) and explanations (`questions[].explanation`), such as `\frac{4}{\omega^2+4}`, `\frac{g(a)}{h'(a)}`, or `\frac{1}{2\pi}`. Reserve `/` in math for exponents and subscripts, as in `|a_n|^{1/n}`. Double backslashes in JSON strings.
- Set `sources[alias].label` only to connect conversations or identify a specific learning stage, such as “First stumbling block: the residue sign.” Omit generic labels such as “Complex analysis source” or “Original conversation.” The citation heading identifies the source conversation.
- For a product review, extract the current path, decisions that changed it, consequential branches, and their evidence before choosing sections. Check who made each decision, its version and scope, handoffs, failure and recovery, and unresolved conditions. Screenshots establish what was visible. Development reports and test results support different claims. Fix substantive gaps and citation errors at the affected passage before publishing.
- Use the exact formal product or project name the user established or consistently uses as `data.title`, such as `"Circuit Studio"`. Reserve the original chat title, such as `Hardware direction ideas`, for source links, a subtitle, or metadata.
- Give the hero a one-sentence positioning line. Choose about five or six high-value sections. Merge small related revisions into four to six consequential pivots when the sources support that many, and show which prior assumptions changed. Visualize an agreed new workflow with `architecture.routes` or a clear chain of main-flow nodes. Keep `matrix` to short labels on shared dimensions. Move detailed version evidence or implementation history into a `deepDives` table or collapsible card. End with `nextSteps` only when there is a real action the reader can start from the page. Omit directions to open a sibling Markdown file.
- For long product conversations, scan every user and screenshot turn and the latest README or status reports. Mark the timeline and turning points, then read the surrounding exchanges in full. Check each conclusion's recency, applicable version, and evidence status. Keep an example's inputs, screenshots, and outcomes in the same context, and identify evidence from a different version. See the full-scan protocol in the [English template guide](references/review-templates.en.md#full-scan-protocol-for-long-product-reviews). For very long conversations or sources with multiple screenshots, you can first run `node "../../.agents/skills/specleaf-summarize/scripts/md-audit.mjs" --scan` from the project directory to map all user turns, screenshot locations, and long-reply headings, then read the exchanges at each turning point in full.
- Use a timeline for changes over time and a diagram for real branches, dependencies, or feedback. Use numeric charts when the source has comparable values and units. Review the diagram at its rendered size for overlapping lines, obscured arrows, and narrow-screen readability.
- Render HTTP(S) resources as underlined links using the resource title. In custom HTML, use `data-specleaf-external`, `target="_blank"`, and `rel="noopener noreferrer"` to open the destination from the viewer. Keep the page, fonts, and exercises self-contained for offline use.
- Preserve the existing `pageId`, unchanged item IDs, and any user edits when revising. Keep `localStorage` progress scoped to the project and page. Use in-memory progress if local storage is unavailable.

Use the builder's `--check-only` report, fix actionable warnings, then use `--check` to write `<filename>.html` in the project directory (alongside `项目进展.md`). Use each LaTeX warning's field path and fragment offset to fix fraction notation or escaping and rebuild. Preserve `state.json`'s handoff marker exactly. Open the output and complete its primary task. On study pages with notes or a stopping point, check the shortcut from Study Notes to practice or mistake review. Check the English interface, citations, links, light and dark modes, and layout at about 390px.

Custom pages must remain under 4 MiB and support the same citation contract. Clicks on numbered citations send `{ type: "specleaf-cite", alias }` to the parent in the viewer and open the local citation dialog in standalone mode. Listen for `specleaf-theme` from the parent for embedded theme changes.

## In-Place Incremental Revision & Multi-Conversation Updates

When revising an existing `.html` after adding new conversations or updating/editing messages:

1. **Extract existing data first—never rewrite from scratch**: run `node "../../.agents/skills/specleaf-interactive-page/scripts/build-review.mjs" --extract-data "<existing>.html" "existing-data.json"` (or read the embedded `data` JSON from `<script id="review-data">` / `<script id="product-data">`) to load the current structured payload.
2. **Patch only what changed**: check `state.json` and `conversations/index.md` for newly added conversations and `added` / `edited` / `removed` message aliases. Merge updates into the extracted JSON while preserving `pageId`, stable item IDs, unaffected sections/questions, and valid citations.
3. **Preserve cross-platform provenance**: when `conversations/` spans multiple AI platforms, respect chronological progression and cross-platform trade-offs, keep original message aliases, and rebuild in place with `build-review.mjs ... --check`.

Historical `comparison` and `procedure` pages still support extraction and compilation.
