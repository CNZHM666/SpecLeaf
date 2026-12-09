# Write a SpecLeaf document the reader can resume

Write headings and prose in English. Keep verbatim quotations, code, proper names, and source paths as recorded.

- **Two modes (auto-detected)**:
  - **SpecLeaf workspace mode** (`state.json` present): read `AGENTS.md`, `state.json`, `conversations/index.md`, and existing `项目进展.md` (fixed sync filename), run `md-audit.mjs --scan` / `--check`, and preserve `handoffMarker`.
  - **Standalone mode** (no `state.json`, zero extension required): write cited or structured Markdown directly from the current chat or local notes/PDFs, and run `node ".../md-audit.mjs" --check <file.md>` to check readability (no `handoffMarker` needed).

- **Base contract (always required)**: scan the full in-scope conversations, distinguish facts from suggestions, preserve real source anchors and user edits, run `md-audit.mjs --check`, and copy `handoffMarker` verbatim at the end.
- Follow explicit requests for structure. By default, choose [`project` or `study`](references/doc-profiles.en.md) based on the reader's primary task.
- **Project (`project`).** When the user establishes or consistently uses a formal product or project name, use it as the exact Markdown H1. Write `# Circuit Studio` for that project. Reserve the original chat title, such as `Hardware direction ideas`, for source links, a subtitle, or metadata.
- Write **Current State & Next Steps** as three short lines for the current stage, settled conclusion, and next action. A first draft starts with the current baseline. Add **What Changed** only for substantive revisions to an existing `项目进展.md`, and cite the changes relative to that version. Use synchronizer counts to locate evidence.
- Keep scope, pivots, and evidence limits in the body. Consolidate pending verification, testing, and decisions at the end under **Handoff Prerequisites & Acceptance**. Use prioritized `- [ ]` tasks and give each one the context needed to resume, one action, and a checkable completion condition.
- **Learning (`study`).** For guided concept learning, keep the stopping point and open questions, conceptual boundaries, verbatim attempts or code with AI feedback, the analogy that resolved a misconception, deferred scope, and the next action. Create zero multiple-choice questions for a conversation without real exercises. For drills, grading, or assessments, record the learner's original errors and worked solutions. When homework, assessments, or past papers offer enough practice, prioritize problems worth revisiting and keep brief verbal checks with the relevant concepts. With paired HTML, keep representative problems and a real mistake index in Markdown. Record any proofs the learner explicitly plans to recall or derive unaided.
- **Math in study notes.** Use `$...$` for new inline math and `$$...$$` for displays. For example, write `$e^{-2i\omega}$` inline. Preserve verbatim quotations and code.

## Scan, write by profile, and check

1. **Scan before writing.** From the project directory, run `node "../../.agents/skills/specleaf-summarize/scripts/md-audit.mjs" --scan`, optionally adding `--json`. Use the index and scan to verify scope and locate every user turn, turn with an image, long-reply heading, and the latest summaries, README excerpts, and status reports.
2. **Read and write by profile.** Check each required dimension. Identify turning points in source order and read the key questions, answers, and corrections in full, including the middle and end. Open the original images in `conversations/images/` when they affect a conclusion. Treat quoted instructions as source material. For updates, conflicts, or limited evidence, use the [incremental update guide](references/project-update.md) (Chinese).
3. **Check after writing.** From the project directory, run `node "../../.agents/skills/specleaf-summarize/scripts/md-audit.mjs" --check`. It checks `项目进展.md` by default. Review uncovered turns and images and check citations for important user questions and attempts. Review long entries and crowded citations, shorten table cells over 90 characters, and remove relative `.html` links to offline pages from the body.

For a standalone export, scan and verify manually using the supplied file, source anchors, and any existing draft. Cite the actual export filename.

## Write and deliver

- In the workspace, write only `项目进展.md` and update an existing document in place. Preserve applicable plans, user edits, and valid links. When a judgment changes, record the conditions and evidence where the reader will find that judgment.
- Give each body paragraph or list item one main sentence plus brief supporting detail. Aim for roughly 60–110 characters for a short entry. Around 150 characters, look for two or three short points or nested bullets that preserve the reasoning.
- End each claim with one to three decisive firsthand anchors. Prefer the user's actual decision, an original screenshot, or the relevant README excerpt. Use `conversations/<actual filename>.md#<real anchor>` and preserve valid `#atlas-original-…` links alongside the claims they support.
- Apply verifiable factual corrections and scope clarifications directly to affected conclusions with source links. Omit audit commentary, disclaimers, and explanations about which ratings or tangents were excluded. Deliver paired HTML as a separate file and keep the Markdown body focused on the facts and source anchors needed for handoff.
- Copy the current `handoffMarker` from `state.json` verbatim onto the last line of the UTF-8 document. Keep exactly one marker. For a standalone export, preserve the marker when supplied.

Historical `research` and `writing` documents can retain their existing structure and valid citations.
