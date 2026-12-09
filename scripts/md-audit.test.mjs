import { afterEach, beforeEach, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";

const auditScript = path.resolve("skills/specleaf-summarize/scripts/md-audit.mjs");
const marker = "<!-- chatatlas-handoff:v1 workspace-audit-test -->";
let project;

beforeEach(() => {
  project = mkdtempSync(path.join(tmpdir(), "specleaf-md-audit-"));
  mkdirSync(path.join(project, "conversations"));
});

afterEach(() => {
  rmSync(project, { recursive: true, force: true });
});

function runAudit(...args) {
  return spawnSync(process.execPath, [auditScript, ...args], { cwd: project, encoding: "utf8" });
}

function writeConversation(filename, turns, meta = {}) {
  const md = turns
    .map(t => `### ${t.alias}\n\n${t.role}\n\n${t.body.split("\n").map(line => "> " + line).join("\n")}`)
    .join("\n\n");
  writeFileSync(path.join(project, "conversations", filename), md + "\n", "utf8");
  return { filename, added: meta.added ?? [], edited: meta.edited ?? [] };
}

it("only warns on a substantial conversation with a marked skew toward assistant citations", () => {
  const filename = "study.md";
  const id = n => "m" + String(n).padStart(4, "0");
  const turns = Array.from({ length: 9 }, (_, i) => [
    { alias: id(2 * i + 1), role: "user", body: i < 5 ? "Why does this work?" : "My attempt: " + "work ".repeat(48) },
    { alias: id(2 * i + 2), role: "assistant", body: "Walk through the conditions." },
  ]).flat();
  const conversation = writeConversation(filename, turns);
  writeFileSync(path.join(project, "state.json"), JSON.stringify({ projectId: "p", handoffMarker: marker, conversations: [conversation] }));
  const check = selected => {
    const links = selected.map(turn => `[Source](conversations/${filename}#${turn.alias})`).join("\n");
    writeFileSync(path.join(project, "项目进展.md"), "# Study\n\n" + links + "\n\n" + marker + "\n");
    const result = runAudit("--check");
    expect(result.status, result.stderr).toBe(0);
    return JSON.parse(result.stdout).warnings;
  };
  const assistants = turns.filter(turn => turn.role === "assistant");
  const users = turns.filter(turn => turn.role === "user");
  const warning = expect.stringContaining("Most cited turns in study.md are assistant replies");
  expect(check(assistants)).toContainEqual(warning);
  expect(check([...assistants, ...users.slice(0, 2)])).not.toContainEqual(warning);
  expect(check(assistants.slice(0, 4))).not.toContainEqual(warning);
});

it("scans full user turns, image-only turns, long assistant headings and delta flags", () => {
  const longAssistant = [
    "## Architecture Overview",
    "",
    "A".repeat(1600),
    "",
    "| Option | Tradeoff |",
    "| --- | --- |",
    "| One | Fast |",
    "",
    "See https://example.com/spec for details.",
  ].join("\n");
  const conv = writeConversation("01-chat-中文.md", [
    { alias: "m0001", role: "user", body: "How should we structure the module?" },
    { alias: "m0002", role: "assistant", body: longAssistant },
    { alias: "m0003", role: "user", body: "![Screen](<images/screen.png>)" },
    { alias: "m0004", role: "assistant", body: "Looks good." },
  ], { added: ["m0003", "m0004"], edited: ["m0001"] });
  writeFileSync(path.join(project, "state.json"), JSON.stringify({
    projectId: "proj-1",
    title: "Demo Project",
    handoffMarker: marker,
    conversations: [conv],
  }));

  const jsonRes = runAudit("--scan", "--json");
  expect(jsonRes.status).toBe(0);
  const report = JSON.parse(jsonRes.stdout);
  expect(report).toMatchObject({
    ok: true,
    mode: "scan",
    totalTurns: 4,
    userTurns: 2,
    imageTurns: 1,
    delta: { added: 2, edited: 1 },
  });
  const entries = report.conversations[0].entries;
  expect(entries.map(e => e.alias)).toEqual(["m0001", "m0002", "m0003"]);
  expect(entries[0]).toMatchObject({ delta: "edited" });
  expect(entries[1]).toMatchObject({ headings: ["Architecture Overview"], tableCount: 1, urlCount: 1 });
  expect(entries[2]).toMatchObject({ delta: "added", images: ["images/screen.png"], preview: "(仅图片，无文字)" });

  const textRes = runAudit("--scan");
  expect(textRes.status).toBe(0);
  expect(textRes.stdout).toContain("Demo Project");
  expect(textRes.stdout).toContain("headings: Architecture Overview");
  expect(textRes.stdout).toContain("images/screen.png");
});

it("detects coverage gaps, uncovered images, wall-of-text blocks and validates URL-encoded citations", () => {
  const turns = [];
  for (let i = 1; i <= 7; i++) {
    const u = "m" + String(i * 2 - 1).padStart(4, "0");
    const a = "m" + String(i * 2).padStart(4, "0");
    turns.push({ alias: u, role: "user", body: i === 4 ? "![Bug](<images/bug.png>)" : `Question ${i} about design` });
    turns.push({ alias: a, role: "assistant", body: `Answer ${i} explanation.` });
  }
  const conv = writeConversation("01-chat-中文.md", turns, { added: ["m0011", "m0012", "m0013", "m0014"] });
  writeFileSync(path.join(project, "state.json"), JSON.stringify({
    projectId: "proj-2",
    handoffMarker: marker,
    conversations: [conv],
  }));

  // Cite only the very first exchange (m0002), leaving exchanges 2..7 (6 consecutive user turns) uncited,
  // plus one wall-of-text paragraph (> 350 readable chars even after stripping citation link targets).
  const encodedName = encodeURIComponent("01-chat-中文.md");
  const longLine = "长段落测试内容，".repeat(50) + `[依据](conversations/${encodedName}#m0002)`;
  writeFileSync(path.join(project, "项目进展.md"), [
    "# 测试总结",
    "",
    longLine,
    "",
    marker,
  ].join("\n"), "utf8");

  const res = runAudit("--check");
  expect(res.status).toBe(0);
  const report = JSON.parse(res.stdout);
  expect(report.ok).toBe(true);
  expect(report.errors).toEqual([]);
  expect(report.coveredExchanges).toBe(1);
  expect(report.totalExchanges).toBe(7);
  expect(report.coverageGaps).toHaveLength(1);
  expect(report.coverageGaps[0]).toMatchObject({ from: "m0003", to: "m0013", count: 6 });
  expect(report.uncoveredImages).toHaveLength(1);
  expect(report.uncoveredImages[0]).toMatchObject({ alias: "m0007", imageCount: 1 });
  expect(report.longParagraphs).toEqual([{ line: 3, chars: 402 }]);
  expect(report.warnings.some(w => w.includes("Uncovered discussion span"))).toBe(true);
  expect(report.warnings.some(w => w.includes("Uncovered image turn"))).toBe(true);
  expect(report.warnings.some(w => w.includes("Long text block"))).toBe(true);
});

it("fails --check on broken citations, missing or misplaced handoffMarker", () => {
  const conv = writeConversation("chat.md", [
    { alias: "m0001", role: "user", body: "Start" },
    { alias: "m0002", role: "assistant", body: "Done" },
  ]);
  writeFileSync(path.join(project, "state.json"), JSON.stringify({
    projectId: "proj-3",
    handoffMarker: marker,
    conversations: [conv],
  }));

  writeFileSync(path.join(project, "项目进展.md"), [
    "# Broken doc",
    "",
    "Claim [bad](conversations/chat.md#m9999).",
    "",
    marker,
    "",
    "Trailing line after marker",
  ].join("\n"), "utf8");

  const res = runAudit("--check");
  expect(res.status).toBe(1);
  const report = JSON.parse(res.stdout);
  expect(report.ok).toBe(false);
  expect(report.errors.some(e => e.includes("Broken citation"))).toBe(true);
  expect(report.errors.some(e => e.includes("final non-empty line"))).toBe(true);
});

it("audits standalone markdown files without state.json", () => {
  const longBlock = "这是一段用于测试独立模式可读性校验的超长连续中文段落。".repeat(16);
  writeFileSync(path.join(project, "notes.md"), `# 独立复习笔记\n\n${longBlock}\n`, "utf8");
  const res = runAudit("--check", "notes.md");
  expect(res.status).toBe(0);
  const report = JSON.parse(res.stdout);
  expect(report.ok).toBe(true);
  expect(report.standalone).toBe(true);
  expect(report.longParagraphs.length).toBe(1);
});

it.each(["workspace", "standalone"])("warns on long table cells and relative HTML links in %s documents", mode => {
  if (mode === "workspace") {
    writeFileSync(path.join(project, "state.json"), JSON.stringify({ projectId: "p", handoffMarker: marker, conversations: [] }));
  }
  const over = "据".repeat(91);
  const limit = "界".repeat(90);
  const markdown = [
    "# 已确认的新项目名",
    "",
    "| 说明 | 状态 |",
    "| --- | :--- |",
    "| " + over + " | " + limit + " |",
    "| [短来源](https://example.test/" + "s".repeat(180) + ") | 正常 \\| 状态 |",
    "",
    "版本 | " + over,
    "--- | ---",
    "v2 | 已确认",
    "",
    '[回放](product.html) 和 [复习](<pages/review file.HTML#topic> "标题")',
    "[文件]: ./review.html?mode=offline",
    "[外部](https://example.test/product.html) [根路径](/product.html) [其他](project.md?output=product.html)",
    "行内示例 \x60[链接](ignore-inline.html)\x60",
    "<!--",
    "[注释](ignore-comment.html)",
    "-->",
    "\x60\x60\x60markdown",
    "| " + over + " |",
    "| --- |",
    "[示例](ignore-code.html)",
    "\x60\x60\x60",
  ];
  if (mode === "workspace") markdown.push("", marker);
  writeFileSync(path.join(project, "notes.md"), markdown.join("\n"));
  const result = runAudit("--check", "notes.md");
  expect(result.status, result.stderr).toBe(0);
  const { ok, warnings } = JSON.parse(result.stdout);
  expect(ok).toBe(true);
  const cells = warnings.find(warning => warning.startsWith("Long Markdown table"));
  expect(cells).toMatch(/L5 C1 \(91 chars\).*L8 C2 \(91 chars\)/);
  expect(cells).not.toMatch(/L5 C2|L6|L21/);
  const links = warnings.find(warning => warning.startsWith("Relative .html link"));
  expect(links).toMatch(/product\.html.*pages\/review file\.HTML#topic.*\.\/review\.html\?mode=offline/);
  expect(links).not.toMatch(/ignore-|example\.test|project\.md/);
});

it.each(["workspace", "standalone"])("gently flags long entries and more than three source anchors in %s Markdown", mode => {
  const aliases = ["m0001", "m0002", "m0003", "m0004"];
  const filename = mode === "workspace" ? "conversations/chat.md" : "atlas-sources.md";
  if (mode === "workspace") {
    const conversation = writeConversation("chat.md", aliases.map(alias => ({ alias, role: "user", body: "Confirmed point" })));
    writeFileSync(path.join(project, "state.json"), JSON.stringify({ projectId: "p", handoffMarker: marker, conversations: [conversation] }));
  }
  const citations = aliases.map(alias => "[出处](" + filename + "#" + alias + ")");
  const firstThree = citations.slice(0, 3).join(" ");
  const all = citations.join(" ");
  const longProse = "详".repeat(80);
  const compact = "简".repeat(70);
  const markdown = [
    "# AI Hardware Canvas",
    "",
    longProse,
    "据".repeat(70),
    "",
    "- [ ] " + "验".repeat(75),
    "  " + "据".repeat(74),
    "  - [ ] " + compact,
    "",
    "- " + compact + " " + firstThree + " [旧出处](#atlas-original-legacy)",
    "- " + compact + " " + firstThree + " [参考手册](https://example.test/guide)",
    "",
    "- " + compact + " " + citations[0] + " " + citations[1],
    "  " + citations[2] + " " + citations[3],
    "",
    "| 说明 | 来源 |",
    "| --- | --- |",
    "| 校验 | " + all + " |",
    "",
    "> " + longProse + longProse + " " + all,
    "",
    "\x60\x60\x60md",
    longProse + longProse + " " + all,
    "\x60\x60\x60",
    "",
    "- " + compact + " " + firstThree + " \x60" + citations[3] + "\x60",
  ];
  if (mode === "workspace") markdown.push("", marker);
  writeFileSync(path.join(project, "notes.md"), markdown.join("\n"));
  const result = runAudit("--check", "notes.md");
  expect(result.status, result.stderr).toBe(0);
  const report = JSON.parse(result.stdout);
  expect(report.ok).toBe(true);
  const longEntries = report.warnings.find(warning => warning.startsWith("Long Markdown list item"));
  expect(longEntries).toMatch(/: L3 \(151 chars\), L6 \(150 chars\)$/);
  const crowded = report.warnings.find(warning => warning.startsWith("Many source citations"));
  expect(crowded).toMatch(/: L10 \(4 citations\), L13 \(4 citations\)$/);
  expect(report.longParagraphs).toEqual([]);
});
