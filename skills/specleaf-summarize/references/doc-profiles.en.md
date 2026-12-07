# Document profiles

For Chinese output, use the [Chinese profile guide](doc-profiles.md).

Choose the primary profile by what the reader will need to do next. For a mixed conversation, build the opening and document around that task and borrow other profiles for relevant sections. A short exchange may need only the opening block and its sources.

Check each coverage item for the chosen profile. Include every substantive point discussed in scope and allocate detail by its effect on later decisions or action. State source gaps and preserve who said what, under which conditions, and for which version.

## `project` · Projects and products

Use this profile to recover product positioning, hand off the current implementation, or trace milestones and decisions.

**Opening block** `## Current State & Next Steps`. Give the current judgment, decisive evidence, next action, and success signal.

**Evidence labels** Tested / Visible in UI / Author-reported / Direction agreed / Pending verification / Overturned.

- **Tested** requires a run or test with a result observed in the applicable setting. **Visible in UI** covers what a screenshot or demo showed at the time.
- **Author-reported** comes from an author message, README, or development record. **Direction agreed** requires explicit user confirmation for the relevant scope. Forwarded suggestions remain proposals.
- **Pending verification** covers missing or conflicting evidence or a hypothesis. **Overturned** retains the original judgment and the later evidence or correction that invalidated it.

**Coverage checklist**

- Positioning, audience, and differences from commercial and open-source alternatives (title should reflect the current product name and positioning rather than an outdated early thread title; include a link to any companion offline HTML page).
- Current implementation, limits of the evidence, and capabilities still to verify (preserve distinctive user product metaphors, interaction concepts, and real funnel/traffic numbers).
- Turning points, rejected directions, and the evidence that changed a judgment (connect early seeds/ideas to later structural splits).
- Evolution by phase, such as V1–V6, with conditions and status for each phase; condense archived historical schemas/code into 1–2 concise lessons so they do not overshadow current architecture.
- Technology stack, core workflows, and significant handoffs.
- Executable next steps, prerequisites, and acceptance criteria (keep validation checklist items crisp: 1-sentence action + 1-sentence check with 2–3 decisive anchors per item).

## `study` · Learning and practice

Use this profile for concepts, derivations, practice reviews, or resuming a staged learning plan.

**Opening block** `## Learning Progress & Next Practice`. Give the current topic, evidence of mastery, and an exercise the reader can start immediately.

**Learning labels** Not started / Explained / Practiced / Error-prone, retest needed / Independently mastered.

- **Not started** has no work recorded. **Explained** has an explanation in the source. **Practiced** has an attempt or practice record.
- **Error-prone, retest needed** identifies a documented mistake that still needs a follow-up attempt. **Independently mastered** requires an independent answer or application. Identify instructor feedback, self-report, and independent performance where applicable.

**Coverage checklist**

- Current learning stage, mastery, and where the learner got stuck.
- Core concepts, a formula reference table, and conditions for using each formula.
- Key derivation steps, mistakes, and the evidence behind corrections (keep 2–3 decisive citations per entry rather than long chains).
- Representative exercises, missed questions, and step-by-step solutions; when paired with an interactive study HTML page, let MD stay concise and complementary instead of duplicating a massive exercise bank.
- Learning-resource links and exercises ready for the next session. Preserve the prompt, inputs, constraints, success criteria, and sources.

**Division of labor with interactive study HTML**

1. **Small sets (≤ 30 exercises) or MD-only projects**: capture every original exercise, missed question, and checkpoint in scope with step-by-step reasoning, conditions, formulas, and likely errors.
2. **Large banks (> 30 exercises) paired with an interactive study HTML page**: put the **full exercise bank in `specleaf-interactive-page`**; keep `项目进展.md` a fast, readable study handbook covering progress & next practice, complete formula quick-reference tables, a misconception/checklist table, and **3–5 representative archetypes plus actual missed/stuck questions per chapter** (pointing readers to the interactive page for full drills).
3. Merge repeated reviews of one exercise, keep changed variants separate, and flag missing prompts, images, or answers. Never compress kept worked examples into one-sentence summaries.

## `troubleshooting` · Diagnosis and repair

Use this profile to investigate a fault, review a repair, or resume from the last useful observation.

**Opening block** `## Diagnosis & Fix Status`. Give the affected system, diagnosis, scope of retesting, and next check.

**Troubleshooting labels** Identified / Fixed and verified / Ruled out / Pending reproduction.

- **Identified** has observations or reproduction that support the cause. **Fixed and verified** requires a retest and its result after the fix.
- **Ruled out** names the hypothesis, evidence, and applicable environment. **Pending reproduction** names the missing condition, record, or retest result.

**Coverage checklist**

- Exact symptoms, errors, environment, configuration, and versions.
- Full investigation sequence, including each attempt, observation, and ruled-out explanation, plus hypotheses still in play.
- Root cause, remaining hypotheses, and evidence that would distinguish them.
- Fix steps, necessary parameters, expected signals, and observed retest results.

## `research` · Research and comparison

Use this profile to organize findings, compare alternatives, identify decisive constraints, or preserve disagreements.

**Opening block** `## Key Findings & Open Questions`. Give the central question, current judgment, and evidence that could change it.

**Research labels** Confirmed / Holds under stated conditions / Disputed / Needs verification.

- **Confirmed** has evidence that supports the claim. **Holds under stated conditions** names the assumptions and applicable scope.
- **Disputed** keeps the evidence on each side. **Needs verification** identifies a gap and what to check.

**Coverage checklist**

- Central question, decisive constraints, and trade-offs that would change the choice.
- A table comparing alternatives on shared dimensions. Write “Not discussed” for missing source entries.
- Key evidence, applicable conditions, and limits.
- Unresolved disagreements, missing evidence, and conditions for revisiting the decision.

## `writing` · Writing and ideation

Use this profile for intent, candidates, and feedback from writing, naming, brainstorming, or preference discussions.

**Opening block** `## Intent & Selection Criteria`. Give the goal, constraints, current favorite, and what to refine next.

**Selection labels** Selected / Alternative / Deferred / Dropped.

- **Selected** has an explicit basis for adoption. **Alternative** remains worth comparing. **Deferred** records when to reconsider. **Dropped** preserves the decision and rationale.

**Coverage checklist**

- Goal, intended audience, and boundaries the user explicitly set.
- Candidate directions, trade-offs, and reasons for changes in preference.
- Distinctive quotations and the corresponding feedback. Keep the original language of each quote.
- Current favorite, next refinements, and choices still open.

## Readability and citations

- Cover the full scope with detail proportional to its value. Aim for short paragraphs of about 120 characters or 3–4 lines. Break up any continuous block of 350 characters or more. Use step lists for long solutions so the reasoning stays intact.
- Prefer compact tables or nested lists for three or more parallel dimensions. Group long lists by chapter, phase, or topic.
- Put citations beside the relevant claim, table row, or step. Attach support to each distinct point and avoid accumulating links at the end of a long paragraph.

## Handoff to offline HTML

Carry over the opening conclusions, conditions, status labels, next actions, and original message anchors. Choose the HTML template for the reader's task and trace conclusions back to the source exchanges.

| Markdown profile | HTML template and handoff |
| --- | --- |
| `project` | Use `product` for the current state, milestones, turning points, and architecture. Use `procedure` for a verified workflow that can be repeated on its own. |
| `study` | Use `study` for the complete exercise set, step-by-step solutions, and resources. Add `path` for staged learning and carry over the current position, entry conditions, and next exercise. |
| `troubleshooting` | Use `troubleshooting` for the environment, investigation, cause, and retest. Use `procedure` to repeat verified repair steps. |
| `research` | Use `comparison` for shared dimensions, evidence, and unresolved items. Use `product` when the main task is recovering product context or the evolution of a selection. |
| `writing` | Use `comparison` to evaluate candidates side by side. Use `procedure` when the source contains a verified writing workflow to repeat. |
