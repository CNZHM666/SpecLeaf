import type { AgentMarkdownDraft } from "./agent-markdown";
import type { AgentSourceSnapshot } from "./agent-update";
import type { ProjectPage, ProjectPageKind } from "./project-pages";
import { platformName } from "./platforms";

export const LOCAL_WORKSPACE_SIGNAL = "specleaf-local-workspace-changed";
export const WORKSPACE_PROGRESS_FILENAME = "项目进展.md";
export const WORKSPACE_HTML_LIMIT = 4 * 1024 * 1024;
export const DEFAULT_AGENT_MODE_KEY = "specleaf-default-agent-mode";
export type WorkspaceAgentMode = "page" | "progress" | "both";

export function readDefaultAgentMode(): WorkspaceAgentMode {
  try {
    const value = globalThis.localStorage?.getItem(DEFAULT_AGENT_MODE_KEY);
    if (value === "page" || value === "progress" || value === "both") return value;
  } catch { /* ignore storage errors */ }
  return "page";
}

export function writeDefaultAgentMode(mode: WorkspaceAgentMode): void {
  try {
    globalThis.localStorage?.setItem(DEFAULT_AGENT_MODE_KEY, mode);
  } catch { /* ignore storage errors */ }
}

export type WorkspacePermissionState = "unsupported" | "unconfigured" | "needs_permission" | "ready";
export interface WorkspaceRootStatus { state: WorkspacePermissionState; name?: string }

export interface WorkspaceRootRecord {
  id: string;
  handle: FileSystemDirectoryHandle;
  name: string;
  updatedAt: number;
  workspaceKey: string;
}
export interface WorkspaceRootUnlinkedRecord {
  id: string;
  unlinked: true;
  updatedAt: number;
}
export interface WorkspaceConversationState { filename: string; aliases: Record<string, string>; title?: string; platform?: string }
export interface WorkspaceProjectRecord {
  id: string;
  folderName: string;
  lastSyncedAt: number;
  covered: AgentSourceSnapshot[];
  /** Exported messages processed by a Markdown or HTML revision. */
  consumedCovered?: AgentSourceSnapshot[];
  lastConsumedAt?: number;
  lastObservedDocHash?: string;
  lastDocHash?: string;
  lastDocMtime?: number;
  lastHandoffId?: string;
  /** Tracks the browser side independently of the exact bytes and marker on disk. */
  lastProjectDocHash?: string;
  workspaceKey: string;
  conversations: Record<string, WorkspaceConversationState>;
  nextAliasIndex: number;
}

export interface WorkspaceIncomingDocument {
  draft: AgentMarkdownDraft;
  mtime: number;
  hash: string;
  conflict: boolean;
}

export interface WorkspaceSyncResult {
  folderRelativePath: string;
  conversationsWritten: number;
  newMessagesCount: number;
  editedMessagesCount?: number;
  removedMessagesCount?: number;
  totalMessagesCount?: number;
  addedConversations?: Array<{ filename: string; title: string; platform: string; messageCount: number }>;
  updatedConversations?: Array<{ filename: string; title: string; platform: string; addedCount: number; editedCount: number; removedCount: number }>;
  emptyConversations?: Array<{ id: string; title: string; platform: string }>;
  imagesExported: number;
  imagesMissing?: number;
  documentUpdated: boolean;
  incomingDocument?: WorkspaceIncomingDocument;
  pages: ProjectPage[];
  skippedPages: string[];
}

export interface WorkspaceSyncOptions {
  zh: boolean;
  readPages?: boolean;
  onProgress?: (progress: WorkspaceSyncProgress) => void;
  pushDocument?: boolean;
  /** Pass the reviewed disk hash (null if absent) for an explicit overwrite tied to that revision. */
  expectedDocumentHash?: string | null;
}

export type WorkspaceSyncProgress =
  | { phase: "prepare" | "outputs" }
  | { phase: "messages"; processed: number; total: number };

export type WorkspacePageFocus = "custom" | "auto" | "product" | "study" | "notes" | "quiz" | "visual";
export type WorkspaceProgressFocus = "custom" | "auto" | "project" | "study" | "research" | "writing";

type WorkspacePromptDelta = Pick<WorkspaceSyncResult,
  "editedMessagesCount" | "removedMessagesCount" | "totalMessagesCount" | "addedConversations" | "updatedConversations">;
type PromptProject = { projectTitle: string; folderRelativePath: string; instruction?: string; zh: boolean } & WorkspacePromptDelta;
export type WorkspaceProgressPromptOptions = PromptProject & {
  newMessagesCount: number;
  focus?: WorkspaceProgressFocus;
};
export type WorkspacePagePromptOptions = PromptProject & {
  kind?: ProjectPageKind | "custom";
  focus?: WorkspacePageFocus;
  existingFilename?: string;
  hasProgressDoc?: boolean;
  newMessagesCount?: number;
};
export type WorkspaceCombinedPromptOptions = WorkspacePagePromptOptions & {
  newMessagesCount: number;
  progressFocus?: WorkspaceProgressFocus;
};

export function mapPageFocusToProgressFocus(focus: WorkspacePageFocus | undefined): WorkspaceProgressFocus {
  switch (focus) {
    case "custom": return "custom";
    case "product": return "project";
    case "study":
    case "notes":
    case "quiz": return "study";
    default: return "auto";
  }
}

function pageFocusHint(focus: WorkspacePageFocus | undefined, zh: boolean, existing: boolean): string {
  const study = zh
    ? "学习用 study（review.html）。识别 concept（默认概念跟学）、path（已有阶段路线）或 drill（真实刷题／批改）。concept／path 展示停在哪、原样尝试与批改、误解→顿悟、学习足迹图和暂不学边界。无题对话不生成选择题。drill 全量收录来源里的真实题目，保留步骤、用户原错因和原文引用。"
    : "Use study (review.html) for learning. Identify concept (default guided learning), path (a staged learning route), or drill (actual exercises or grading). In concept/path, show the stopping point, original attempts and feedback, misconceptions and breakthroughs, the learning map, and deferred topics. Create zero multiple-choice questions for a conversation without exercises. In drill, include the full set of source exercises, their solution steps, the learner's original mistakes, and citations.";
  const product = zh
    ? "项目用 product（product.html）。首版写当前基线，省略 deltaSummary 与 delta。仅当修订旧项目页有实质变动时写 deltaSummary，并用 delta 标至少一个对应条目。通过 relatedPivots 和 relatedTensions 联动架构节点、关键转向与取舍，交代证据边界、未决事项与续聊前提。"
    : "Use product (product.html) for projects. Establish the current baseline on a first draft and omit deltaSummary and delta. Add deltaSummary only for a substantive revision to an existing product page and mark at least one corresponding item with delta. Link architecture nodes to decisions and trade-offs through relatedPivots and relatedTensions, and show evidence limits, open questions, and what the reader needs to resume.";
  if (existing) return [
    zh ? "已有页面按实际模板套用对应内容规则。" : "Apply the relevant content guidance for the existing template.",
    study, product,
  ].join("\n");
  if (focus === "product") return product;
  if (focus === "study" || focus === "notes" || focus === "quiz") return study;
  return [zh ? "按对话主任务自动选择学习或项目模板。" : "Choose the learning or product template automatically from the conversation’s primary purpose.", study, product].join("\n");
}

function pageCompilerHint(zh: boolean, existing: boolean, custom: boolean): string {
  if (existing) return zh
    ? "沿用现有内置页面的模板类型和增量编译流程。"
    : "Keep the existing built-in page’s template kind and use the incremental compiler workflow.";
  if (custom) return zh
    ? "优先用 build-review.mjs 编译内置模板。仅在用户明确要求且模板无法表达所需交互时，手写单文件 HTML。"
    : "Prefer compiling a built-in template with build-review.mjs. Handwrite a single HTML file only for an explicit user request that needs an interaction the templates cannot express.";
  return zh
    ? "使用 build-review.mjs 编译对应内置模板，交付前运行 --check。"
    : "Compile the matching built-in template with build-review.mjs and run --check before delivery.";
}

function safeExistingPageTarget(existingFilename?: string): string | undefined {
  return existingFilename && !/[\\/:*?"<>|\p{Cc}]/u.test(existingFilename) && /\.html$/iu.test(existingFilename)
    ? JSON.stringify(existingFilename)
    : undefined;
}

function workspaceSkillGuide(skill: "specleaf-summarize" | "specleaf-interactive-page", zh: boolean): string {
  return `.agents/skills/${skill}/${zh ? "SKILL.md" : "SKILL.en.md"}`;
}

function pageLanguageInstruction(zh: boolean): string {
  return zh
    ? '网页正文、标题、导航、状态、题目与解析使用简体中文，模板输入设置 `"lang": "zh"`（自定义 HTML 设置 `lang="zh-CN"`）。保留引用原话及代码。'
    : 'Write page content, titles, navigation, statuses, questions, and explanations in English. Set `"lang": "en"` in the template input or `lang="en"` in custom HTML. Preserve quoted source text and code.';
}

function progressFocusHint(focus: WorkspaceProgressFocus | undefined, zh: boolean, withPage = false): string {
  const project = zh
    ? "项目用 project。「当前状态与下一步」写当前阶段、已定结论、下一步三行。只有对已有 项目进展.md 做实质修订时才写 What Changed。保留定位与边界、关键转向和已否决路线、架构与实现证据，以及续聊前提与未决问题。"
    : "Use project for project work. Write Current State & Next Steps as three short lines: current stage, settled conclusion, and next action. Include What Changed only when making a substantive revision to an existing 项目进展.md. Preserve scope, key pivots and rejected paths, architecture and implementation evidence, and the context and open questions the next AI needs.";
  const study = zh
    ? "学习用 study。概念跟学记录停在哪与遗留疑问、概念成立边界、原样尝试／代码与批改、卡壳误解→顿悟类比、暂不学边界和下次续学动作。无题对话不生成选择题。真实刷题／批改保留分步题解和用户原错因。"
    : "Use study for learning. For concept-led learning, capture where the learner stopped, open questions, concept boundaries, verbatim attempts or code with feedback, misconceptions and the analogy that unlocked understanding, deferred scope, and the next action. Create zero multiple-choice questions for conversations without exercises. For actual exercises or grading, preserve worked solution steps and the learner’s original mistakes.";
  const studyDoc = withPage ? study : study + (zh
    ? "只交付 MD 时保留全部有依据的原题及阶段测。"
    : " For Markdown-only delivery, keep every source-backed exercise and assessment.");
  if (focus === "project") return project;
  if (focus === "study") return studyDoc;
  return [zh ? "按对话主任务自动选择文档模式。" : "Choose the document profile automatically from the conversation’s primary purpose.", studyDoc, project].join("\n");
}

function customProgressInstruction(instruction: string | undefined, isCustom: boolean, zh: boolean): string | undefined {
  const trimmed = instruction?.trim();
  if (isCustom) {
    if (trimmed) {
      return zh
        ? `自由定制模式：以用户的定制要求为第一优先级自由设计文档结构与呈现方式（不必强套固定文档模式），同时严格遵守 SpecLeaf 基础底座契约（全量核对原对话、真实锚点链接、保留 handoffMarker、交付前 --check）。\n\n用户定制要求：${trimmed}`
        : `Custom mode: prioritize the user's custom instructions to design the document structure freely (no need to force a fixed profile), while keeping SpecLeaf's base contract (grounded in full conversations, real message anchors, handoffMarker, and --check verification).\n\nUser custom prompt: ${trimmed}`;
    }
  }
  return trimmed;
}

function customPageInstruction(instruction: string | undefined, isCustom: boolean, zh: boolean): string | undefined {
  const trimmed = instruction?.trim();
  if (isCustom) {
    if (trimmed) {
      return zh
        ? `自由定制模式：按用户指定的版面和交互组织内容，遵守 SpecLeaf 基础底座契约（忠实原对话、离线单文件 ≤ 4 MiB、零外链 CDN、保留 handoffMarker、亮暗主题及 [1] specleaf-cite）。\n\n用户定制要求：${trimmed}`
        : `Custom mode: follow the requested layout and interactions and keep SpecLeaf's base contract (grounded in source conversations, offline single file ≤ 4 MiB, zero external CDNs, handoffMarker, light/dark theme sync, and [1] specleaf-cite citations).\n\nUser custom prompt: ${trimmed}`;
    }
  }
  return trimmed
    ? (zh ? `补充想法：${trimmed}` : `Additional idea: ${trimmed}`)
    : undefined;
}

function workspaceDeltaHint({ zh, newMessagesCount, editedMessagesCount, removedMessagesCount, addedConversations, updatedConversations }:
  WorkspacePromptDelta & { zh: boolean; newMessagesCount?: number }): string {
  const newChats = addedConversations ?? [];
  const added = newMessagesCount === undefined ? updatedConversations?.reduce((sum, chat) => sum + chat.addedCount, 0) ?? 0
    : Math.max(0, newMessagesCount - newChats.reduce((sum, chat) => sum + chat.messageCount, 0));
  const edited = editedMessagesCount ?? updatedConversations?.reduce((sum, chat) => sum + chat.editedCount, 0) ?? 0;
  const removed = removedMessagesCount ?? updatedConversations?.reduce((sum, chat) => sum + chat.removedCount, 0) ?? 0;
  const chatLabel = (chat: { platform: string; filename: string }) =>
    `${JSON.stringify(platformName(chat.platform, zh ? "zh-CN" : "en"))} · ${JSON.stringify(chat.filename)}`;
  const hints: string[] = [];
  if (addedConversations !== undefined) {
    hints.push(zh ? `本次新并入 ${newChats.length} 条新对话。` : `${newChats.length} newly included conversations.`);
    for (const chat of newChats) hints.push(`- ${chatLabel(chat)} (${chat.messageCount} ${zh ? "条消息" : "messages"})`);
  }
  if (addedConversations !== undefined || updatedConversations !== undefined || edited || removed) {
    hints.push(zh ? `已有对话新增 ${added} 条 / 修改 ${edited} 条 / 分支移除 ${removed} 条消息。`
      : `Existing conversations: ${added} added / ${edited} edited / ${removed} removed messages.`);
    for (const chat of updatedConversations ?? []) {
      hints.push(`- ${chatLabel(chat)} (+${chat.addedCount} / ~${chat.editedCount} / −${chat.removedCount})`);
    }
  } else if (newMessagesCount && newMessagesCount > 0) {
    hints.push(zh ? `本次新增 ${newMessagesCount} 条消息。` : `This export includes ${newMessagesCount} new messages.`);
  }
  hints.push(zh
    ? "以 state.json 和 conversations/index.md 为准，按时间读跨平台讨论。区分新增对话与已有对话的 added / edited / removed，复核受修改或移除锚点影响的结论和引用。以上同步统计仅用于找来源，勿写入交付正文。"
    : "Follow the chronology in state.json and conversations/index.md. Distinguish newly included conversations from added / edited / removed messages in existing ones, then review affected claims and citations. Use these synchronizer counts to find sources and keep them out of the deliverable.");
  return hints.join("\n");
}

function pageRevisionInstruction(target: string, zh: boolean): string {
  const extract = `node "../../.agents/skills/specleaf-interactive-page/scripts/build-review.mjs" --extract-data ${target} "review-data.json"`;
  return zh
    ? `从项目目录原地修订 ${target}。对内置模板页先运行 ${extract} 提取内置 JSON，只增量合并变更，再用 build-review.mjs 重新编译到同一文件并加 --check。保留稳定 ID、未受影响的内容和有效引用，禁止从零重写。自定义页没有内置数据时，直接在原文件中增量修改。`
    : `From the project directory, revise ${target} in place. For template pages, first run ${extract} to extract embedded JSON, merge changes incrementally, then rebuild to the same file with build-review.mjs --check. Keep stable IDs, unaffected content, and valid citations. Do not rewrite from scratch. Patch custom pages without embedded data directly.`;
}

export function buildWorkspaceProgressPrompt({ projectTitle, folderRelativePath, focus, instruction, zh, ...delta }: WorkspaceProgressPromptOptions) {
  const folder = JSON.stringify(folderRelativePath), title = JSON.stringify(projectTitle);
  const isCustom = focus === "custom" && !!instruction?.trim();
  return [
    zh ? `使用 specleaf-summarize Skill，在 SpecLeaf 工作区的 ${folder} 更新 ${title} 的总结文档（同步入口文件名固定为 项目进展.md，文内标题与结构${isCustom ? "优先按用户定制要求自由编排" : "按对话类型选用对应文档模式"}）。`
      : `Use the specleaf-summarize skill to update the summary document for ${title} under ${folder} in the SpecLeaf workspace (write to the fixed sync filename 项目进展.md, ${isCustom ? "organizing headings and structure around the user's custom prompt" : "choosing the title, lead section, and structure from the matching document profile"}).`,
    zh ? `从工作区根目录读取 ${workspaceSkillGuide("specleaf-summarize", zh)}，用简体中文写正文，引用原话保留原语言。`
      : `From the workspace root, read ${workspaceSkillGuide("specleaf-summarize", zh)}. Write the document in English and preserve quotations in their source language.`,
    workspaceDeltaHint({ zh, ...delta }),
    zh ? "先读 state.json 与 conversations/index.md，并运行 md-audit.mjs --scan 获取全量轮次与截图地图，精读关键转折后更新文档。交付前运行 md-audit.mjs --check 核验引用、覆盖空白与段落长度。"
      : "Read state.json and conversations/index.md first, run md-audit.mjs --scan to map all turns and screenshots before deep-reading key pivots, preserve existing structure and valid citations, and run md-audit.mjs --check before delivery.",
    !isCustom && progressFocusHint(focus, zh),
    customProgressInstruction(instruction, isCustom, zh),
  ].filter(Boolean).join("\n\n");
}

export function buildWorkspacePagePrompt({
  projectTitle,
  folderRelativePath,
  kind,
  focus,
  existingFilename,
  hasProgressDoc = false,
  instruction,
  zh,
  ...delta
}: WorkspacePagePromptOptions) {
  const folder = JSON.stringify(folderRelativePath), title = JSON.stringify(projectTitle);
  const target = safeExistingPageTarget(existingFilename);
  const pageFocus = focus ?? (kind === "study" ? "study" : "auto");
  const isCustom = pageFocus === "custom" && !!instruction?.trim();
  const sourceGuide = hasProgressDoc
    ? (zh
      ? "先读 state.json、conversations/index.md 与 conversations/*.md 原始对话。可参考已有 项目进展.md，但必须以原始对话为全量事实依据，不要仅对 MD 做二次压缩。"
      : "Read state.json, conversations/index.md, and conversations/*.md. You may reference existing 项目进展.md, but ground all details in the full conversations rather than compressing the summary.")
    : (zh
      ? "先读 state.json、conversations/index.md 与 conversations/*.md 原始对话，直接基于原对话制作网页（当前没有 项目进展.md，无需先生成 MD）。"
      : "Read state.json, conversations/index.md, and conversations/*.md and build the page directly from the conversations (no 项目进展.md exists yet; do not generate one first).");
  return [
    zh ? `使用 specleaf-interactive-page Skill，在 SpecLeaf 工作区的 ${folder} 为项目 ${title} ${target ? "修订" : "制作"}离线互动网页。`
      : `Use the specleaf-interactive-page skill to ${target ? "revise" : "create"} an offline interactive HTML page for ${title} under ${folder} in the SpecLeaf workspace.`,
    zh ? `从工作区根目录读取 ${workspaceSkillGuide("specleaf-interactive-page", zh)}。`
      : `From the workspace root, read ${workspaceSkillGuide("specleaf-interactive-page", zh)}.`,
    pageLanguageInstruction(zh),
    sourceGuide,
    workspaceDeltaHint({ zh, ...delta }),
    zh ? "按内容特点选择最有助于理解的排版、交互与可视化，保持留白清爽；仅在关键结论旁放轻量的 [1] 静默引用角标（data-alias=\"m0001\"）供按需溯源。"
      : "Choose the clearest layout, visuals, and interactive controls for the material; keep verification as quiet [1] superscript citations (data-alias=\"m0001\") on key claims.",
    target
      ? pageRevisionInstruction(target, zh)
      : zh ? "在项目目录下保存一个命名清晰的离线单文件 .html（与 项目进展.md 同级）。" : "Save one descriptively named single-file .html in the project directory (alongside 项目进展.md).",
    pageCompilerHint(zh, !!target, isCustom),
    !isCustom && pageFocusHint(pageFocus, zh, !!target),
    customPageInstruction(instruction, isCustom, zh),
  ].filter(Boolean).join("\n\n");
}

export function buildWorkspaceCombinedPrompt({
  projectTitle,
  folderRelativePath,
  kind,
  focus,
  progressFocus,
  existingFilename,
  instruction,
  zh,
  ...delta
}: WorkspaceCombinedPromptOptions) {
  const folder = JSON.stringify(folderRelativePath), title = JSON.stringify(projectTitle);
  const target = safeExistingPageTarget(existingFilename);
  const pageFocus = focus ?? (kind === "study" ? "study" : "auto");
  const resolvedProgressFocus = progressFocus ?? mapPageFocusToProgressFocus(pageFocus);
  const isCustom = pageFocus === "custom" && !!instruction?.trim();
  const customProgress = resolvedProgressFocus === "custom" && !!instruction?.trim();
  const total = delta.totalMessagesCount;
  const longConversationHint = total === undefined || total >= 150
    ? (zh
      ? `${total === undefined ? "如果 state.json 的 totalMessagesCount 达到 150" : `当前共有 ${total} 条消息`}，按时间通扫全部对话并核对中后段转向，再分别写入两个产物。`
      : `${total === undefined ? "If totalMessagesCount in state.json is at least 150" : `This project contains ${total} messages`}, scan the full chronology and verify late turning points before writing either deliverable.`)
    : undefined;
  return [
    zh ? `在 SpecLeaf 工作区的 ${folder} 为项目 ${title} 依次完成两项产物。先通读 state.json、conversations/index.md 与相关 conversations/*.md 原始对话。`
      : `Complete two deliverables for ${title} under ${folder} in the SpecLeaf workspace. Read state.json, conversations/index.md, and the relevant conversations/*.md first.`,
    workspaceDeltaHint({ zh, ...delta }),
    longConversationHint,
    zh ? "1. 用 specleaf-summarize 生成或增量更新 项目进展.md，作为简明、可直接续聊的单一事实底稿。刷题时收录高频母题与真实错题／错因索引，完整题库交给 HTML。保留用户修改和有效引用，写前跑 md-audit.mjs --scan，写后跑 --check。"
      : "1. Use specleaf-summarize to create or update 项目进展.md as the concise, canonical factual record for the next chat. For drills, keep representative problem types and a cited index of real mistakes and their causes. Put the full question bank in HTML. Preserve user edits and valid citations, run md-audit.mjs --scan before writing, and --check afterward.",
    customProgress ? customProgressInstruction(instruction, true, zh) : progressFocusHint(resolvedProgressFocus, zh, true),
    zh ? `2. 复用刚才读过的完整原对话，使用 specleaf-interactive-page Skill ${target ? `原地修订 ${target}` : "在项目目录下制作一份离线互动网页 .html（与 项目进展.md 同级）"}，以原对话为全量事实依据，仅在关键结论旁放轻量的 [1] 静默引用角标（data-alias="m0001"）。`
      : `2. Reusing those full conversations, use the specleaf-interactive-page skill to ${target ? `revise ${target} in place` : "create an offline interactive .html in the project directory (alongside 项目进展.md)"}, grounded in the full conversations with quiet [1] citations (data-alias="m0001").`,
    zh ? "HTML 用空间关系图、个人认知／决策回放、正误／新旧对照和可步进交互呈现对话。用 MD 统一事实与状态，直接向原对话核对互动细节，避免把 MD 正文换成卡片重复展示。"
      : "Use HTML for spatial relationships, learning or decision replay, before-and-after comparisons, and step-by-step interactions. Align facts and status with Markdown, verify interactive details against the original conversations, and avoid reprising the Markdown prose as cards.",
    pageCompilerHint(zh, !!target, isCustom),
    !isCustom && pageFocusHint(pageFocus, zh, !!target),
    zh ? `从工作区根目录读取 ${workspaceSkillGuide("specleaf-summarize", zh)} 和 ${workspaceSkillGuide("specleaf-interactive-page", zh)}，总结文档正文使用简体中文。`
      : `From the workspace root, read ${workspaceSkillGuide("specleaf-summarize", zh)} and ${workspaceSkillGuide("specleaf-interactive-page", zh)}. Write the summary document in English.`,
    pageLanguageInstruction(zh),
    target && pageRevisionInstruction(target, zh),
    customPageInstruction(instruction, isCustom, zh),
  ].filter(Boolean).join("\n\n");
}
