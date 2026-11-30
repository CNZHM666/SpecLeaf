import type { FocusSession } from "../shared/focus-session";
import { notifyProjectChange } from "../shared/project-change-notification";
import { projectIdentity } from "../shared/project-continuation";
import { compactWikiSourceBlocks } from "../shared/wiki-knowledge";
import { sidecarWritingMode } from "../shared/wiki-writing-modes";
import { getDatabase } from "../storage/db";
import { focusEditSignature } from "../storage/focus-sessions";
import { isDeletedProject } from "../storage/project-deletion";
import { sidecarProjectHead } from "../storage/sidecar-projects";
import type { SidecarUpdateDraft } from "../storage/sidecar-update-drafts";
import { sourceVersion, type SourceVersion } from "../storage/source-versions";
import { isCurrentHydrationComplete } from "../sync/import-state";

const saveStores = ["focusSessions", "canvases", "conversations", "sourceVersions", "sidecarUpdateDrafts"] as const;

/** Apply a sidebar proposal against the project head and captured source atomically. */
export async function commitSidecarWiki(project: FocusSession, version: SourceVersion, zh: boolean,
  prepare: (current: FocusSession, now: number) => FocusSession, signal?: AbortSignal, draft?: SidecarUpdateDraft,
  sourceMode: "current" | "snapshot" = "current"): Promise<FocusSession> {
  signal?.throwIfAborted();
  const db = await getDatabase();
  signal?.throwIfAborted();
  const tx = db.transaction(sourceMode === "current" ? [...saveStores, "messages"] as const : saveStores, "readwrite");
  const sessions = tx.objectStore("focusSessions"), canvases = tx.objectStore("canvases");
  const drafts = tx.objectStore("sidecarUpdateDrafts"), versions = tx.objectStore("sourceVersions");
  const projectId = projectIdentity(project);
  try {
    const [canvasSessions, legacySessions, rootSession, canvas, source, messages, storedDraftId, retainedVersionId] = await Promise.all([
      sessions.index("by-canvas").getAll(projectId), sessions.index("by-root-session").getAll(projectId), sessions.get(projectId),
      project.canvasId ? canvases.get(project.canvasId) : undefined,
      tx.objectStore("conversations").get(version.conversationId),
      sourceMode === "current" ? tx.objectStore("messages").index("by-conversation").getAll(version.conversationId) : undefined,
      draft ? drafts.index("by-revision").getKey([draft.id, draft.revision]) : undefined,
      versions.getKey(version.id),
    ]);
    signal?.throwIfAborted();
    if (draft && storedDraftId !== draft.id) {
      throw Object.assign(new Error("Sidecar draft changed"), { code: "SIDECAR_DRAFT_CHANGED" });
    }
    const candidates = [...new Map([...canvasSessions, ...legacySessions, ...(rootSession ? [rootSession] : [])]
      .map(session => [session.id, session])).values()];
    // Preserve the primary-key tie break used by the previous full-store read.
    candidates.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    const current = sidecarProjectHead(candidates, project);
    if (!current || current.id !== project.id || current.updatedAt !== project.updatedAt || sidecarWritingMode(current) !== sidecarWritingMode(project)
      || focusEditSignature(current) !== focusEditSignature(project) || project.canvasId && (!canvas || isDeletedProject(canvas))
      || !source || !isCurrentHydrationComplete(source) || messages && sourceVersion(version.conversationId, messages, 0).id !== version.id) {
      throw Object.assign(new Error(zh ? "项目或对话已有变化，请重新查看更新。" : "The project or chat changed. Review the update again."),
        { code: "SIDECAR_PREVIEW_STALE" });
    }
    const now = Math.max(Date.now(), current.updatedAt + 1, current.createdAt + 1);
    const next = prepare(current, now);
    if (next === current) {
      await tx.done;
      return current;
    }
    const stored = next.wikiKnowledge ? { ...next, wikiKnowledge: compactWikiSourceBlocks(next.wikiKnowledge) } : next;
    await Promise.all([
      retainedVersionId === undefined ? versions.add(version) : undefined,
      canvas ? canvases.put({ ...canvas, sourceConversationIds: [...new Set([...(canvas.sourceConversationIds ?? []), ...next.sourceConversationIds])], updatedAt: now }) : undefined,
      sessions.put(stored), draft ? drafts.delete(draft.id) : undefined, tx.done,
    ]);
    notifyProjectChange({ type: "ATLAS_PROJECT_VERSION_SAVED" });
    return next;
  } catch (error) {
    try { tx.abort(); } catch { /* The transaction may have already failed. */ }
    await tx.done.catch(() => undefined);
    throw error;
  }
}

export function applySidecarFirstDocument(draft: SidecarUpdateDraft, zh: boolean, signal: AbortSignal): Promise<FocusSession> {
  const initial = draft.initialDocument;
  if (!initial) throw new Error("Missing first document draft");
  const { project, version, document } = initial;
  return commitSidecarWiki(project, version, zh, (current, now) => ({
    ...document, id: crypto.randomUUID(), title: current.title, goal: current.goal || document.goal, status: "ready",
    canvasId: current.canvasId, rootSessionId: current.rootSessionId ?? current.id, previousSessionId: current.id,
    livingProject: current.livingProject, sidecarWritingMode: current.sidecarWritingMode, sidecarConversationIds: current.sidecarConversationIds,
    sidecarGenerationLog: draft.initialLog,
    createdAt: now, updatedAt: now, continuationUpdate: { at: now, conversationId: version.conversationId, sectionIds: document.sections.map(section => section.id) },
  }), signal, draft, "snapshot");
}
