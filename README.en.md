<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo2.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/images/logo1.png">
    <img src="docs/images/logo1.png" alt="SpecLeaf" width="88">
  </picture>
</p>

<h1 align="center">SpecLeaf</h1>

<p align="center">
  <strong>Turn multi-turn AI chats into a living, source-cited <code>SPEC.md</code> for Vibe Coding</strong>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <b>English</b> · <b>v0.1.8 Alpha</b> · Local-First · MIT
</p>

<p align="center">
  <a href="https://cnzhm666.github.io/SpecLeaf/?lang=en#/overview"><b>🚀 Live Demo (No Install)</b></a>
  · <a href="https://github.com/CNZHM666/SpecLeaf/releases/download/v0.1.8/SpecLeaf-extension-v0.1.8.zip"><b>⬇️ Download v0.1.8 ZIP</b></a>
  · <a href="#preview">Preview</a>
  · <a href="#install-on-chrome-or-edge">Install</a>
  · <a href="docs/en/CHANGELOG.md">Changelog</a>
  · <a href="https://github.com/CNZHM666/SpecLeaf/issues">Feedback</a>
</p>

<p align="center">
  30 turns in, 3 architecture pivots later — where did your real decisions go?<br>
  <strong>SpecLeaf</strong> is a local-first Chrome / Edge extension beside ChatGPT, DeepSeek, Claude, Gemini, Doubao, Kimi, and Qwen. As your discussion evolves, it builds one <strong>project wiki with verifiable citations</strong> so you can export Markdown straight to <strong>Cursor</strong>, <strong>Codex</strong>, <strong>Claude Code</strong>, or teammates.
</p>

> [!NOTE]
> **Alpha · Chrome / Edge (Edge Add-ons listing coming soon).** Local reading, keyword search, project files, sticky notes, and Markdown export require no AI key. Wiki generation and incremental updates use your own model API (BYOK, direct to provider). Verify key conclusions against inline citations and back up your data before upgrading.

## What problem does it solve?

| Pain point in long AI chats | How SpecLeaf handles it |
| :--- | :--- |
| You pivot architecture (e.g. Electron → Tauri) or change limits at turn 25, leaving stale specs buried across screens | **Incremental diff & review**: extracts new/changed points as Markdown review cards (replace, merge, add, or create a new chapter) and cleans up superseded open questions |
| Handing a discussed spec to Cursor / Codex / Claude Code means copy-pasting fragments from chat history | **3-mode Markdown export**: switch between **Brief**, **Handoff**, and **Audit** Markdown in one click (copy or download `.md`) without regenerating |
| Hard to trust an AI summary without knowing whether a line was your decision or an AI suggestion | **Verifiable source citations**: separates **Your Decisions** vs **AI Suggestions** vs **Open Questions**; click any citation to inspect the original quote and surrounding context |
| Switching AI platforms breaks your working notes and reference files | **Sidebar Files & bidirectional Sticky Notes**: drop/paste files once, drag selected chat text into Sticky Notes, and drag notes or files back into any AI composer |

## Why use SpecLeaf?

- **Native sidebar workspace beside your AI chats.** Create projects, generate a first wiki in the background, review incremental updates (replace old paragraphs, target subsections, or create a new chapter inline), read chapters with an in-chapter outline and source markers, and keep **Files** and **Sticky Notes** right next to the chat—separate from formal wiki prose.
- **Full Workbench for deep review and traceability.** Browse the one-page project **Overview**, filter **Your Decisions** vs **AI Suggestions** in the **Knowledge Ledger**, and inspect every claim side by side with the original conversation message and surrounding context.
- **Three Markdown export modes (copy or download).** Switch between **Brief** (clean reading & quick context), **Handoff** (technical specs, confirmed decisions, and compact locators for Cursor / Codex / Claude Code), and **Audit** (full overview, attribution marks, excerpts, and check details) in both the Workbench and the sidebar—without regenerating.
- **Local-first, with BYOK AI on demand.** Conversations, the knowledge ledger, wiki versions, files, and notes stay in your browser's IndexedDB. Reading, keyword search, and export run locally. When you generate or update a wiki, only the selected material is sent directly to your configured provider.

## Preview

**[🚀 Try the English live demo (No install / No API key)](https://cnzhm666.github.io/SpecLeaf/?lang=en#/overview)** · Explore the project overview, Knowledge Ledger, side-by-side citations, and 3-mode Markdown export.

<p align="center">
  <img src="docs/images/project-overview.png" alt="Project overview with one-page chapter cards, confirmed decisions, and open review items" width="920">
  <br><sub>Project overview: one-page chapter cards, confirmed decisions, and items awaiting review</sub>
</p>

<p align="center">
  <img src="docs/images/evidence-review.png" alt="Review a wiki chapter side by side with the original conversation quote and surrounding context" width="920">
  <br><sub>Evidence review: inspect attribution marks alongside the original message and surrounding context</sub>
</p>

<p align="center">
  <img src="docs/images/sidecar-project.png" alt="SpecLeaf native sidebar beside ChatGPT with Document, Files, and Sticky Notes tabs" width="920">
  <br><sub>Native sidebar: Document, Files, and Sticky Notes tabs, writing mode selector, incremental update, and Markdown export</sub>
</p>

<details>
<summary>More screenshots: Workbench home, Knowledge Ledger, and Sidebar chapter reading</summary>

| Project Workbench | Knowledge Ledger |
|:---:|:---:|
| ![Project Workbench home](docs/images/workbench-home.png) | ![Knowledge Ledger filtering decisions and AI suggestions](docs/images/knowledge-ledger.png) |
| **Sidebar chapter reading & source marks** | **Multi-platform sidebar workspace** |
| ![Sidebar chapter reading with source marks](docs/images/sidecar-chapter.png) | ![Native sidebar project view](docs/images/sidecar-project.png) |

</details>

## Quick start (3 steps)

1. **Start a project.** Open the SpecLeaf side panel on any supported AI site and click **New** (or organize existing conversations from the **Project Workbench**). Configure your own model API in **Settings → AI settings** when ready to generate or update.
2. **Evolve the doc as you chat.** Generate a first wiki in the background; as the conversation grows, review extracted additions and replacements with verbatim quotes before saving (or route items straight into a new chapter).
3. **Hand off or reuse.** Export **Brief**, **Handoff**, or **Audit** Markdown to **Cursor / Codex / Claude Code** in one click, and drag files or sticky notes directly into any AI composer.

## Supported platforms and sources

| Source | File import | Automatic web capture & sidebar |
| :--- | :--- | :--- |
| **ChatGPT** | ✅ Official export | ✅ Supported, with dedicated history sync |
| **Claude** | ✅ Official export | 🧪 Experimental (with native history sync) |
| **Gemini** | ✅ Google Takeout JSON | 🧪 Experimental (with native history sync) |
| **DeepSeek** | ✅ Official export | 🧪 Experimental (with native history sync) |
| **Doubao** | — | 🧪 Experimental (with native history sync) |
| **Kimi** | — | 🧪 Experimental (with native history sync) |
| **Qwen (including Qwen Intl)** | — | 🧪 Experimental (with native history sync) |
| **Generic Markdown / JSON** | ✅ Compatible conversation files | — |

Web capture runs by default once the browser grants access to a supported site. You can toggle site access per host in your browser's extension settings. Experimental capture only saves messages currently loaded on the page, so older history may be incomplete (you can also trigger native history sync from the sidebar).

## How it works

```mermaid
flowchart LR
  A["Create or open project in sidebar"] --> B["Sync & review chat updates"]
  B --> C["Save decisions & citations to ledger"]
  C --> D["Read, check sources & manage versions in Workbench"]
  C --> E["Export Brief / Handoff / Audit Markdown"]
```

- **Source material and generated prose stay separate.** Original messages, source versions, knowledge units, generated chapters, personal edits, project files, and sticky notes are stored as distinct records. Every confirmation records its question, answer, and source quote.
- **Updates protect personal edits.** Manually edited chapters are never silently overwritten; incremental updates preview every proposed addition or revision before writing, with one-click undo.
- **BYOK requests go directly to your provider.** API keys stay in your browser. Generation, incremental previews, optional semantic search, and connection tests talk directly to the provider you configure.

[Architecture](docs/en/ARCHITECTURE.md) · [AI workflow](docs/en/AI_WORKFLOWS.md) · [Privacy](docs/en/PRIVACY.md)

## Install on Chrome or Edge

**[⬇️ Download v0.1.8 Alpha (ZIP)](https://github.com/CNZHM666/SpecLeaf/releases/download/v0.1.8/SpecLeaf-extension-v0.1.8.zip)** · [Release notes](https://github.com/CNZHM666/SpecLeaf/releases/tag/v0.1.8)

Chrome and Edge share the same ZIP (Edge Add-ons store listing coming soon). Manual install:

1. Download the ZIP and extract it to a permanent folder.
2. Open `chrome://extensions` or `edge://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder that directly contains `manifest.json`. You can open or pin **SpecLeaf** from the browser's Extensions menu.

<details>
<summary>Download & unpack with Claude Code / Codex</summary>

Paste this prompt into an AI coding agent with terminal access, then load the folder it returns in your browser.

```text
Download the SpecLeaf v0.1.8 Alpha extension ZIP from this URL.
https://github.com/CNZHM666/SpecLeaf/releases/download/v0.1.8/SpecLeaf-extension-v0.1.8.zip
Extract it to a folder I can keep. Verify that the folder directly contains manifest.json, then give me its absolute path and the steps to load it in Chrome or Edge.
```

</details>

**Upgrading an existing install.** Back up your data in **Settings → Local data**, replace the files in your existing extension folder, and click reload on the Extensions page.

## Build from source

Requires **Node.js 22**.

```sh
npm ci
npm run check   # Validate and build, then load dist/ as an unpacked extension
npm run dev     # Start dev mode and load dist-dev/
```

[User guide](docs/en/GETTING_STARTED.md) · [Contributing](docs/en/CONTRIBUTING.md) · [MIT license](LICENSE) · [Third-party notices](docs/THIRD_PARTY_NOTICES.md)

## Community & Contributing

Share your workflow, generated wikis, and feedback on [LINUX DO](https://linux.do) or in [GitHub Discussions](https://github.com/CNZHM666/SpecLeaf/discussions). Bug reports, feature ideas, and PRs are all welcome—see [Contributing](docs/en/CONTRIBUTING.md) to get started. If SpecLeaf helps your workflow, consider leaving a ⭐ Star!
