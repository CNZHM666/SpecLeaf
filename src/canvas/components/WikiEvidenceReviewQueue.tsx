import { useState } from "react";
import { reanchorWikiUnit, wikiUnitAssertionIssues } from "../../ai/wiki-unit-fidelity";
import type { FocusSession } from "../../shared/focus-session";
import type { ConversationMessage } from "../../shared/types";
import { sourceMessageSignature } from "../../shared/source-signature";
import type { WikiKnowledgeUnit } from "../../shared/wiki-knowledge";
import { wikiEvidenceReviewReason, type WikiCoverageItem } from "../../shared/wiki-coverage-notices";
import "./wiki-evidence-review.css";

type OmitEvidence = (unit: WikiKnowledgeUnit, omit: boolean) => Promise<void>;

export function WikiEvidenceReviewQueue({ items, session, zh, originals, onOmit, onReadWritten }: {
  items: WikiCoverageItem[]; session: FocusSession; zh: boolean; originals?: readonly ConversationMessage[];
  onOmit?: OmitEvidence; onReadWritten?: () => void;
}) {
  if (!items.length) return null;
  return <section className="wiki-evidence-review" aria-label={zh ? "待核对知识点" : "Knowledge awaiting review"}>
    <ul>{items.map(item => <EvidenceReviewRow key={item.unit.id} item={item} session={session} zh={zh} originals={originals} onOmit={onOmit}/>)}</ul>
    {onReadWritten && <button type="button" onClick={onReadWritten}>{zh ? "核对正文引用" : "Check citations in the text"}</button>}
  </section>;
}

function EvidenceReviewRow({ item, session, zh, originals, onOmit }: {
  item: WikiCoverageItem; session: FocusSession; zh: boolean; originals?: readonly ConversationMessage[]; onOmit?: OmitEvidence;
}) {
  const { unit, label, omitted } = item, { evidence } = unit;
  const isOriginal = (message: ConversationMessage) => message.id === evidence.messageId && message.conversationId === evidence.conversationId
    && message.role === evidence.role && (!evidence.sourceSignature || sourceMessageSignature(message.content) === evidence.sourceSignature);
  const initial = originals?.find(isOriginal);
  const [message, setMessage] = useState<ConversationMessage | null | undefined>(initial);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);
  const reason = wikiEvidenceReviewReason(item.evidenceReasons ?? wikiUnitAssertionIssues(unit), zh);
  const openOriginal = async () => {
    setLoading(true);
    try {
      const { readSessionSource } = await import("../../storage/source-versions");
      const messages = await readSessionSource(session, evidence.conversationId, evidence.messageId, evidence.sourceVersionId);
      setMessage(messages.find(isOriginal) ?? null);
    } catch { setMessage(null); }
    finally { setLoading(false); }
  };
  const keepOmitted = async () => {
    if (!onOmit) return;
    setSaving(true); setError(false);
    try { await onOmit(unit, !omitted); }
    catch { setError(true); }
    finally { setSaving(false); }
  };
  const source = session.wikiKnowledge?.sources?.[evidence.conversationId]?.title;
  const order = evidence.messageIndex < 0 ? "" : zh ? "第 " + (evidence.messageIndex + 1) + " 条消息" : "Message " + (evidence.messageIndex + 1);
  const role = evidence.role === "user" ? zh ? "用户" : "User" : "AI";
  const candidate = message ? reanchorWikiUnit(unit, message.content) : unit;
  return <li><details>
    <summary>{[label, unit.facet, omitted ? zh ? "已保留省略" : "Omission kept" : undefined].filter(Boolean).join(" · ")}</summary>
    <div className="wiki-evidence-review-item">
      <p><strong>{zh ? "待核对的陈述" : "Assertion to check"}</strong> {unit.statement}</p>
      <p>{reason}</p>
      <p><strong>{[source, role, order, evidence.section].filter(Boolean).join(" · ")}</strong></p>
      {evidence.quote && <blockquote>{evidence.quote}</blockquote>}
      {message ? <details className="wiki-evidence-review-original" open={!initial}>
        <summary>{zh ? "原始消息" : "Original message"}</summary><div>{message.content}</div>
      </details> : <button type="button" onClick={() => void openOriginal()} disabled={loading}>
        {loading ? zh ? "正在读取…" : "Loading…" : zh ? "查看原始消息" : "View original message"}
      </button>}
      {candidate !== unit && <div>
        <p><strong>{zh ? "找到可能支持此条目的原文" : "Possible supporting passage"}</strong></p>
        <blockquote>{candidate.evidence.quote}</blockquote>
      </div>}
      {message === null && <p role="status">{zh ? "原消息版本暂不可用，可核对上方保留的摘录。" : "The original version is unavailable. Review the retained excerpt above."}</p>}
      {onOmit && <button type="button" onClick={() => void keepOmitted()} disabled={saving}>
        {omitted ? zh ? "恢复核对" : "Reopen review" : zh ? "保留省略" : "Keep omitted"}
      </button>}
      {error && <p role="alert">{zh ? "选择未能保存，请重试。" : "Could not save your choice. Try again."}</p>}
    </div>
  </details></li>;
}
