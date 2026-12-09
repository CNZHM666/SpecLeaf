import "fake-indexeddb/auto";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { ProjectPage } from "../../shared/project-pages";
import { getDatabase } from "../../storage/db";
import { PreferencesProvider } from "../preferences";
import { ProjectPageViewer } from "./ProjectPageViewer";

beforeEach(async () => {
  localStorage.setItem("atlas-locale", "zh-CN");
  const db = await getDatabase();
  for (const store of ["projectPages", "focusSessions", "conversations", "messages", "sourceVersions"] as const) {
    await db.clear(store);
  }
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("opens the matched source, navigates its conversation, and keeps other citations in the directory", async () => {
  const db = await getDatabase();
  const chatId = "gemini:arch";
  await db.put("conversations", {
    id: chatId,
    platform: "gemini",
    title: "架构演进讨论",
    url: "https://gemini.google.com/app/arch",
    updatedAt: 10,
    messageCount: 5,
    importState: "complete",
    hydrationState: "hydrated",
  });
  const turns = [
    { id: "msg-0", role: "user" as const, content: "最早的需求背景说明。" },
    { id: "msg-1", role: "assistant" as const, content: "上一条：先解释为什么旧方案会卡死。" },
    { id: "msg-2", role: "user" as const, content: "命中依据：我们决定切到路线 A 本地工作区。\n\n\\( z = -1 + \\sqrt{3}i \\)\n\n1. 先同步对话\n2. 再回读网页\n\n![改版截图](<atlas-image:sediment%3A%2F%2Ffile_demo>)" },
    { id: "msg-3", role: "assistant" as const, content: "下一条：本地目录通过 File System Access API 双向同步。" },
    { id: "msg-4", role: "user" as const, content: "更靠后的验收计划。" },
  ];
  for (const [messageIndex, turn] of turns.entries()) {
    await db.put("messages", {
      ...turn,
      conversationId: chatId,
      messageIndex,
      preview: turn.content,
      contentHash: turn.id,
      createdAt: messageIndex + 1,
      updatedAt: messageIndex + 1,
    });
  }
  const page: ProjectPage = {
    id: "workspace:review-v1",
    projectId: "proj-1",
    title: "SpecLeaf 架构演进回顾",
    filename: "SpecLeaf-架构演进回顾.html",
    origin: "workspace",
    kind: "custom",
    version: 1,
    html: '<script id="product-data" type="application/json">' + JSON.stringify({
      images: { "images/screenshot.png": "data:image/png;base64,iVBORw0KGgo=" },
      sourceImages: { m0003: ["images/screenshot.png"] },
    }) + "</script>",
    sourceMode: "conversations",
    sourceIds: [chatId],
    covered: [],
    evidence: [
      { id: "m0003", conversationId: chatId, messageId: "msg-2", title: "架构演进讨论", excerpt: "切到路线 A" },
      { id: "m0005", conversationId: chatId, messageId: "msg-4", title: "架构演进讨论", excerpt: "更靠后的验收计划" },
    ],
    createdAt: 100,
    updatedAt: 100,
  };
  await db.put("projectPages", page);

  const onOpenConversation = vi.fn();
  render(
    <PreferencesProvider>
      <ProjectPageViewer
        pageId={page.id}
        onSelectPage={vi.fn()}
        onOpenProject={vi.fn()}
        onOpenConversation={onOpenConversation}
      />
    </PreferencesProvider>,
  );

  const toggle = await screen.findByRole("button", { name: "原文依据" });
  const frame = screen.getByTitle(page.title) as HTMLIFrameElement;
  const openResource = vi.spyOn(window, "open").mockReturnValue(null);
  const url = "https://example.com/guide";
  const dispatchLink = (source: MessageEventSource, destination: string) => {
    window.dispatchEvent(new MessageEvent("message", {
      source, data: { type: "specleaf-external-link", url: destination },
    }));
  };
  dispatchLink(window, url);
  dispatchLink(frame.contentWindow!, "javascript:invalid");
  expect(openResource).not.toHaveBeenCalled();
  dispatchLink(frame.contentWindow!, url);
  expect(openResource).toHaveBeenCalledExactlyOnceWith(url, "_blank", "noopener,noreferrer");
  fireEvent.click(toggle);

  const drawer = await screen.findByRole("complementary", { name: "原对话依据" });
  expect(await within(drawer).findByText("上一条：先解释为什么旧方案会卡死。")).toBeVisible();
  expect(within(drawer).getByText("命中依据：我们决定切到路线 A 本地工作区。")).toBeVisible();
  expect(within(drawer).getByText("先同步对话")).toBeVisible();
  await waitFor(() => expect(drawer.querySelector(".katex")).not.toBeNull());
  expect(within(drawer).getByText("下一条：本地目录通过 File System Access API 双向同步。")).toBeVisible();
  expect(await within(drawer).findByRole("img", { name: "改版截图" })).toHaveAttribute("src", "data:image/png;base64,iVBORw0KGgo=");

  fireEvent.click(within(drawer).getByRole("button", { name: /展开前文/ }));
  expect(within(drawer).getByText("最早的需求背景说明。")).toBeVisible();

  fireEvent.click(within(drawer).getByRole("button", { name: /展开后文/ }));
  expect(within(drawer).getByText("更靠后的验收计划。")).toBeVisible();

  fireEvent.click(within(drawer).getByRole("button", { name: "下一条消息" }));
  expect(drawer.querySelector('[aria-current="location"]')).toHaveTextContent("本地目录通过");
  expect(within(drawer).getByText("命中依据 · m0003")).toBeVisible();
  fireEvent.click(within(drawer).getByText("来源目录"));
  fireEvent.change(within(drawer).getByLabelText("选择依据"), { target: { value: "m0005" } });
  await waitFor(() => expect(within(drawer).getByText("命中依据 · m0005")).toBeVisible());
  expect(within(drawer).getByText("命中依据 · m0005")).toBeVisible();

  fireEvent.click(within(drawer).getByRole("button", { name: "在原文阅读器中打开完整对话" }));
  expect(onOpenConversation).toHaveBeenCalledWith(chatId, "msg-4");
});

it("loads review-data offline images, expands multi-turn episodes, and copies handoff snippets from iframe", async () => {
  const db = await getDatabase();
  const chatId = "claude:study";
  await db.put("conversations", {
    id: chatId,
    platform: "claude",
    title: "理解闭包与作用域",
    url: "https://claude.ai/chat/study",
    updatedAt: 20,
    messageCount: 4,
    importState: "complete",
    hydrationState: "hydrated",
  });
  const turns = [
    { id: "s-0", role: "user" as const, content: "我以为函数执行完局部变量就销毁了。" },
    { id: "s-1", role: "assistant" as const, content: "只要内部函数引用了外层变量，词法环境就会被保留。" },
    { id: "s-2", role: "user" as const, content: "那循环里的 var 和 let 为什么表现不一样？![图解](<atlas-image:study_img_1>)" },
    { id: "s-3", role: "assistant" as const, content: "因为 let 每次迭代创建新的块级绑定。" },
  ];
  for (const [messageIndex, turn] of turns.entries()) {
    await db.put("messages", {
      ...turn,
      conversationId: chatId,
      messageIndex,
      preview: turn.content,
      contentHash: turn.id,
      createdAt: messageIndex + 1,
      updatedAt: messageIndex + 1,
    });
  }
  const page: ProjectPage = {
    id: "workspace:study-v2",
    projectId: "proj-study",
    title: "闭包学习工作台",
    filename: "闭包学习.html",
    origin: "workspace",
    kind: "study",
    version: 1,
    html: '<script type="application/json" id="review-data">' + JSON.stringify({
      images: { "images/closure.png": "data:image/png;base64,iVBORw0KGgo=" },
      sourceImages: { m0003: ["images/closure.png"] },
    }) + "</script>",
    sourceMode: "conversations",
    sourceIds: [chatId],
    covered: [],
    evidence: [
      { id: "m0001", conversationId: chatId, messageId: "s-0", title: "理解闭包与作用域", excerpt: "局部变量销毁" },
      { id: "m0003", conversationId: chatId, messageId: "s-2", title: "理解闭包与作用域", excerpt: "var 和 let" },
    ],
    createdAt: 200,
    updatedAt: 200,
  };
  await db.put("projectPages", page);

  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });

  render(
    <PreferencesProvider>
      <ProjectPageViewer
        pageId={page.id}
        onSelectPage={vi.fn()}
        onOpenProject={vi.fn()}
      />
    </PreferencesProvider>,
  );

  const frame = (await screen.findByTitle(page.title)) as HTMLIFrameElement;
  window.dispatchEvent(new MessageEvent("message", {
    source: frame.contentWindow,
    data: { type: "specleaf-cite", alias: "m0003", aliases: ["m0001", "m0003"] },
  }));

  const drawer = await screen.findByRole("complementary", { name: "原对话依据" });
  expect(await within(drawer).findByText("我以为函数执行完局部变量就销毁了。")).toBeVisible();
  expect(await within(drawer).findByRole("img", { name: "图解" })).toHaveAttribute("src", "data:image/png;base64,iVBORw0KGgo=");

  window.dispatchEvent(new MessageEvent("message", {
    source: frame.contentWindow,
    data: { type: "specleaf-copy-handoff", text: "## 续聊上下文\n\n继续讨论闭包优化" },
  }));
  await waitFor(() => expect(writeText).toHaveBeenCalledWith("## 续聊上下文\n\n继续讨论闭包优化"));
  expect(await screen.findByText(/已复制续聊上下文/)).toBeVisible();
});
