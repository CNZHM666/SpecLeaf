import rawShowcaseData from "./showcase-data.json";

export type ShowcaseLocale = "zh" | "en";
export type ShowcaseKind = "product" | "study";

export interface ShowcaseTurn {
  field: "question" | "answer" | "correction";
  role: "user" | "assistant";
  label: string;
}

export interface ShowcaseContext {
  title: string;
  platform: string;
  question?: string;
  answer?: string;
  correction?: string;
  turns: ShowcaseTurn[];
}

export interface ShowcaseBundle {
  kind: ShowcaseKind;
  lang: ShowcaseLocale;
  pageId: string;
  projectId: string;
  handoffMarker: string;
  data: Record<string, unknown>;
  contexts: Record<string, ShowcaseContext>;
}

const bundles = rawShowcaseData as Record<`${ShowcaseKind}-${ShowcaseLocale}`, ShowcaseBundle>;

export function showcaseBundle(kind: ShowcaseKind, lang: ShowcaseLocale): ShowcaseBundle {
  return bundles[`${kind}-${lang}`];
}
