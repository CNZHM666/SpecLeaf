# Document profiles

Choose `project` or `study` based on what the reader will do next. Organize mixed material around the primary task and prioritize details that affect later actions. Name gaps in the source and preserve who spoke, the conditions, and the applicable version.

## `project` · Projects and products

When the user establishes or consistently uses a formal product or project name, use the exact spelling as the Markdown H1, such as `# Circuit Studio`. Keep the original chat title, such as `Hardware direction ideas`, in source links, a subtitle, or metadata when it helps trace the source.

Use three short lines for **Current State & Next Steps**, one sentence each.

- **Current stage** · Where the work stands.
- **Settled conclusion** · The confirmed decision and its essential evidence.
- **Next action** · The next practical step or question to resolve.

Start a first draft with the current baseline and omit **What Changed**. Include a brief, cited list of additions, changes, resolutions, or reversals only when making a substantive revision to an existing `项目进展.md`. Keep synchronizer counts for new, edited, and removed messages as source-finding cues.

- **Positioning and scope.** Record the intended users, the problem, the operating conditions, and explicit exclusions. Include alternatives that were actually compared in the conversation.
- **Pivots and rejected paths.** Preserve the old assumption, evidence that prompted change, the user's decision, and the conditions for revisiting it in source order. Attribute proposals and confirmations and cite both sides of the turning point.
- **Architecture, implementation, and evidence.** Record the main flow, handoffs, implementation status, and version. Distinguish tested, visible in UI, author-reported, direction agreed, pending verification, and overturned. Screenshots support what was visible. Adoption needs user confirmation. Pasted suggestions remain proposals.

### Handoff Prerequisites & Acceptance

Keep the limits of evidence and applicability with each conclusion. Collect pending verification, testing, and decisions in this final section. Use standard `- [ ]` tasks in priority order. Each task carries the context needed to resume, a concrete action, a checkable completion condition, and decisive evidence when available. The opening **Next action** names the first priority briefly and the details stay in this section. Preserve the user's checkmarks when updating an existing list and use new evidence to confirm which tasks are complete.

## `study` · Resuming learning and practice

Open with **Learning Progress & Next Action**. Distinguish planned, taught, practiced, needs a retest, independently demonstrated, and deferred. Identify whether the evidence is independent work, user self-report, or feedback.

### Concept understanding, principles, or guided skill practice (default)

- **Stopping point and open questions.** Record the current topic, what was blocked, and what still needs checking.
- **Core concepts and their boundaries.** Preserve key derivation steps, formula conditions, code prerequisites, and counterexamples.
- **Verbatim attempts and feedback.** Quote the user's actual attempt, calculation, or code, including the original error. Pair it with a sourced correction and its rationale. Attribute AI suggestions and state whether the learner adopted or verified them.
- **Misconception and breakthrough.** Follow the original order from question and early hypothesis to the analogy or counterexample and the learner's response. Claim understanding only when the conversation supports it.
- **Deferred scope.** Keep explicitly deferred topics and any reason or condition for returning to them.
- **Next learning action.** Give a reproduction, reading, verification, or follow-up the reader can start immediately. Create zero multiple-choice questions for conversations without real exercises.

### Drills, graded work, or assessments

Organize real exercises and responses by chapter. Preserve the problem conditions, the formula and why it applies, decisive solution steps, the learner's original mistake, and the basis for correction. Merge duplicate feedback and keep variants whose conditions or questions change. Identify missing prompts, screenshots, or answers. For an explicitly planned recitation, unaided derivation, or explanation in the learner's own words, capture the theorem and what a successful recall includes.

- For Markdown-only delivery, retain all in-scope original exercises, mistakes, and assessments.
- With interactive HTML, use Markdown as concise exam notes and the handoff record. Include the concept/formula reference, worked representative problem types, and a cited index of real mistakes and their causes. Put the question bank in HTML. When homework, assessments, or past papers offer enough practice, keep a quick question like “What does sup mean?” in the concept notes and retain the full problem that uses the limit superior to find a convergence radius.
- Use `$...$` for inline math and `$$...$$` for longer derivations across the SpecLeaf reader, Obsidian, and GitHub. Preserve the original format of verbatim quotations and code.

## Readability and citations

Give each body paragraph or list item one main sentence with brief support, roughly 60–110 characters for a short entry. When an entry approaches 150–200 characters, split conditions, conclusions, or steps into two or three short points or nested bullets. Keep the reasoning needed to use the conclusion.

End each claim with one to three decisive firsthand anchors, such as the user's decision, an original screenshot, or the relevant README excerpt. Keep anchors for substantive user questions, attempts, corrections, and decisions. When different sources support different claims, attach them to their respective points.

Keep table cells short. Shorten a cell over 90 characters or move its evidence to a list. State the sourced conclusion directly and omit audit commentary, disclaimers, and explanations about excluded topics.

## Handoff to offline HTML

Markdown is the canonical factual record, including status and what the next chat needs. HTML verifies against the original exchanges and offers spatial structure, learning or decision replay, before-and-after comparisons, or step-by-step interactions. Deliver each file separately and omit relative `.html` links to offline pages from the Markdown body.

| Markdown profile | HTML template and handoff |
| --- | --- |
| `project` | `product` receives the current state, pivots, architecture links, and trade-offs. When revising an existing page, include evidenced changes. |
| `study` | `study` receives the learning trajectory or staged path. For drills, hand off substantive practice problems, worked solutions, and original mistakes. |

Historical `research` and `writing` documents can retain their existing structure and valid citations.
