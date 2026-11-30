import { BookOpen, ChevronDown, Pause, Play, ScrollText } from "lucide-react";
import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { DecisionSteps } from "../canvas/components/DecisionSteps";
import { WikiChapterBody } from "../canvas/components/WikiChapterOverview";
import { wikiCoverageItems, wikiCoverageNotices, withWikiEvidenceOmitted } from "../shared/wiki-coverage-notices";
import { WikiEvidenceReviewQueue } from "../canvas/components/WikiEvidenceReviewQueue";
import type { WikiKnowledgeLedger, WikiKnowledgeUnit } from "../shared/wiki-knowledge";
import type { FocusSession } from "../shared/focus-session";
import { discardSidecarDraft, sidecarFirstRunActive, saveSidecarDraft, updateSidecarFirstRun, type SidecarUpdateDraft } from "../storage/sidecar-update-drafts";
import { commandFirstWiki, wikiStageLabel } from "./first-wiki-client";
import type { ProjectUpdateLogEntry } from "./project-update-log";
import { ProjectUpdateLog } from "./ProjectUpdateLog";
import { projectUpdateIssue } from "./project-update-state";
import { applySidecarFirstDocument } from "./project-save";
import "./first-wiki-progress.css";

export function FirstWikiPanel({ draft, zh, actionsHost, saving, stale, extraLog, onSave, onSaved, onSettings }: {
  draft: SidecarUpdateDraft; zh: boolean; actionsHost?: HTMLElement | null; saving?: boolean; stale?: boolean;
  extraLog?: ProjectUpdateLogEntry[];
  onSave?: () => void; onSaved?: (session: FocusSession) => void; onSettings: () => void;
}) {
  const [chapterId, setChapterId] = useState<string>();
  const [logOpen, setLogOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [error, setError] = useState("");
  const initial = draft.initialRun;
  const ready = draft.initialDocument;
  const active = sidecarFirstRunActive(draft);
  const t = (cn: string, en: string) => zh ? cn : en;
  const progress = initial?.progress;
  const document = ready?.document ?? initial?.partial;
  const coverage = wikiCoverageNotices(ready?.document.wikiKnowledge, zh, undefined, false);
  const evidenceQueue = wikiCoverageItems(ready?.document.wikiKnowledge).filter(item => item.reason === "evidence");
  const omitEvidence = async (unit: WikiKnowledgeUnit, omit: boolean) => {
    if (!ready?.document.wikiKnowledge) return;
    const wikiKnowledge = withWikiEvidenceOmitted(ready.document.wikiKnowledge, unit, omit);
    await saveSidecarDraft({ ...draft, revision: crypto.randomUUID(), updatedAt: Date.now(),
      initialDocument: { ...ready, document: { ...ready.document, wikiKnowledge } } }, draft.revision);
    void chrome.runtime.sendMessage({ type: "ATLAS_FIRST_WIKI_CHANGED", projectId: draft.projectId }).catch(() => undefined);
  };
  const controlId = useId();
  const locked = busy || saving;
  const label = ready ? t("首版文档待保存", "First document ready to save") : initial?.state === "confirming" && active ? t("等待写作前确认", "Waiting for confirmation")
    : !active ? t("首版整理已暂停", "First document paused") : progress ? wikiStageLabel[progress.stage][zh ? 0 : 1] : t("正在准备首版文档…", "Preparing the first document…");
  const decide = async (apply: (ledger: WikiKnowledgeLedger) => WikiKnowledgeLedger) => {
    if (!initial) return;
    try {
      await updateSidecarFirstRun(draft.id, initial.id, run => {
        if (run.state !== "confirming" || run.confirmed || !run.ledger) return {};
        return { initialRun: { ...run, ledger: apply(run.ledger), confirmed: true } };
      });
      void chrome.runtime.sendMessage({ type: "ATLAS_FIRST_WIKI_CHANGED", projectId: draft.projectId }).catch(() => undefined);
    } catch { setError(t("回答未保存，请重试。", "Could not save the answer. Try again.")); }
  };
  const runAction = async (action: "start" | "pause" | "save" | "discard") => {
    setBusy(true); setError("");
    try {
      if (action === "save") {
        const saved = await applySidecarFirstDocument(draft, zh, new AbortController().signal);
        onSaved?.(saved);
        void chrome.runtime.sendMessage({ type: "ATLAS_FIRST_WIKI_CHANGED", projectId: draft.projectId, savedSessionId: saved.id }).catch(() => undefined);
      } else if (action === "discard") {
        await discardSidecarDraft(draft);
        void chrome.runtime.sendMessage({ type: "ATLAS_FIRST_WIKI_CHANGED", projectId: draft.projectId }).catch(() => undefined);
      } else await commandFirstWiki(draft.id, action === "pause");
    } catch (failure) {
      const issue = projectUpdateIssue(failure, action === "save" ? "saving" : "analyzing", zh);
      setError(action === "discard" ? t("草稿已有变化，请重试。", "The draft changed. Try again.") : issue.message);
      if (issue.action === "settings") onSettings();
    } finally { setBusy(false); }
  };
  const footerActions = !active && (confirmDiscard ? <>
    <button type="button" disabled={locked} onClick={() => setConfirmDiscard(false)}>{t("取消", "Cancel")}</button>
    <button type="button" disabled={locked} onClick={() => void runAction("discard")}>{t("确认丢弃", "Discard draft")}</button>
  </> : <>
    <button type="button" disabled={locked} onClick={() => setConfirmDiscard(true)}>{t("丢弃草稿", "Discard draft")}</button>
    {ready ? <button className="primary" type="button" disabled={locked || stale}
      onClick={onSave ?? (() => void runAction("save"))}>{locked ? t("正在保存…", "Saving…") : t("保存首版", "Save first document")}</button>
      : initial?.input && <button type="button" className="primary" disabled={locked} onClick={() => void runAction("start")}>
        <Play size={14} aria-hidden="true"/>{t("继续整理", "Resume generation")}
      </button>}
  </>);
  const logEntries = extraLog?.length
    ? [...draft.initialLog ?? [], ...extraLog].sort((a, b) => a.at - b.at)
    : draft.initialLog ?? [];
  return <section className="first-wiki-progress" aria-label={ready ? t("首版文档预览", "First document preview") : t("首版整理进度", "First document progress")}>
    <header>
      <span className="first-wiki-icon" aria-hidden="true"><BookOpen size={14}/></span><strong>{label}</strong>
      {active && initial?.input && <button type="button" disabled={locked} className="first-wiki-pause" aria-label={t("暂停整理", "Pause generation")}
        title={t("暂停整理", "Pause generation")} onClick={() => void runAction("pause")}>
        <Pause size={14} aria-hidden="true"/><span>{t("暂停整理", "Pause generation")}</span>
      </button>}
      <button type="button" className="first-wiki-log-btn" aria-label={t("生成日志", "Generation log")} title={t("生成日志", "Generation log")} aria-expanded={logOpen}
        aria-controls={logOpen ? controlId + "-log" : undefined} onClick={() => setLogOpen(value => !value)}><ScrollText size={15} aria-hidden="true"/></button>
    </header>
    {active && initial?.state !== "confirming" && <div className="first-wiki-meter">
      <progress value={progress?.total ? progress.done : undefined} max={progress?.total || undefined} aria-label={label}/>
      {progress && progress.total > 0 && <small>{progress.done} / {progress.total}</small>}
    </div>}
    {error || initial?.error ? <p role="alert">{error || initial?.error}</p> : null}
    {coverage.length > 0 && <p role="status">{coverage.join(" · ")}</p>}
    {ready && evidenceQueue.length > 0 && <details>
      <summary>{t("核对依据", "Check evidence")} · {evidenceQueue.filter(item => !item.omitted).length}</summary>
      <WikiEvidenceReviewQueue items={evidenceQueue} session={ready.document} originals={ready.version.messages} zh={zh} onOmit={omitEvidence}/>
    </details>}
    {stale && <p role="status">{t("项目有新版本，首版草稿已保留。", "The project has a newer version. This draft is kept.")}</p>}
    {initial?.state === "confirming" && active && !initial.confirmed && initial.ledger && <DecisionSteps key={initial.id} ledger={initial.ledger} zh={zh} onDone={(_counts, apply) => void decide(apply)}/>}
    {logOpen && <ProjectUpdateLog entries={logEntries} zh={zh} id={controlId + "-log"}/>}
    {document && document.sections.length > 0 && <div className="first-wiki-chapters">
      <h3>{t("已写章节", "Written chapters")} <small>{document.sections.length}</small></h3>
      <ul>{document.sections.map((section, index) => {
        const expanded = section.id === chapterId;
        const id = `${controlId}-chapter-${index}`;
        const title = section.wikiDisplayTitle || section.title;
        const evidenceIds = expanded ? new Set([...section.evidenceIds, ...(section.claims ?? []).flatMap(claim => claim.evidenceIds)]) : undefined;
        const sources = evidenceIds ? document.evidence.filter(ref => evidenceIds.has(ref.id)) : [];
        return <li key={section.id}>
          <button type="button" className="first-wiki-chapter-toggle" aria-expanded={expanded} aria-controls={id}
            onClick={() => setChapterId(expanded ? undefined : section.id)}>
            <span>{title}</span><ChevronDown size={15} aria-hidden="true"/>
          </button>
          <div id={id} className="first-wiki-chapter sidecar-reading-content" hidden={!expanded}>
            {expanded && <WikiChapterBody section={section} zh={zh} hideProposalStatus statusInHeading hideVersionCards sourceTexts={sources.map(ref => ref.excerpt)}/>}
          </div>
        </li>;
      })}</ul>
    </div>}
    {footerActions && (actionsHost === undefined ? <footer className="first-wiki-actions">{footerActions}</footer>
      : actionsHost && createPortal(footerActions, actionsHost))}
  </section>;
}
