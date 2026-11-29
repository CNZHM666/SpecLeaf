<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo2.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/images/logo1.png">
    <img src="docs/images/logo1.png" alt="SpecLeaf" width="88">
  </picture>
</p>

<h1 align="center">SpecLeaf</h1>

<p align="center">
  <strong>One living project summary from your AI chats, with links back to the original messages</strong>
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
  Come back to a project after a few days and remember where you left off.<br>
  <strong>SpecLeaf</strong> is a local-first extension for Chrome and Edge. Bring together AI chats about the same project to see <strong>where things stand, what you decided, and what’s still open</strong>. Review changes as you keep chatting, and open the original messages to see how you reached a decision.
</p>

> [!NOTE]
> **Alpha · Chrome / Edge (Edge Add-ons listing coming soon).** Local reading, keyword search, project files, sticky notes, and Markdown export require no AI key. Generating and updating summaries uses your own model API (BYOK, direct to provider). Verify key conclusions against inline citations and back up your data before upgrading.

## What problem does it solve?

| The problem | How SpecLeaf helps |
| :--- | :--- |
| One project sprawls across several AI chats | Bring selected conversations into one project and see its progress, decisions, and open questions in one overview |
| A decision changes and the old version is still in the chat | Preview additions, merges, and replacements before saving them to the relevant chapter |
| You remember the decision but forget why you made it | See your decisions, AI suggestions, and open questions separately, then follow a citation to the original message and its context |

## Why use SpecLeaf?

- **Organize as you chat in the sidebar.** Start a project, generate its first summary, and review what changed. Files and sticky notes stay within reach for reuse in chat.
- **Review the whole project in the Workbench.** Open chapters from the overview, filter knowledge points by status, and read the original conversation beside the summary.
- **Export Markdown for reuse.** Copy or download Brief, Handoff, or Audit from the sidebar or Workbench to keep a copy, share it with someone, or continue the discussion in another AI tool.
- **Local-first, with BYOK AI on demand.** Conversations, the knowledge ledger, wiki versions, files, and notes stay in your browser's IndexedDB. Reading, keyword search, and export run locally. When you generate or update a summary, the selected material is sent directly to your configured provider.

## Preview

**[🚀 Try the English live demo (No install / No API key)](https://cnzhm666.github.io/SpecLeaf/?lang=en#/overview)** · See where a sample project stands, then open a decision’s original conversation.

<p align="center">
  <img src="docs/images/demo.gif" alt="Organize and update a project summary beside an AI chat, verify original quotes, and export Markdown" width="920">
</p>

## Quick start (3 steps)

1. **Start a project.** Open the SpecLeaf side panel on any supported AI site and click **New** (or organize existing conversations from the **Project Workbench**). Configure your own model API in **Settings → AI settings** when ready to generate or update.
2. **Generate and update the summary.** Click **Update** for the first summary. As the discussion continues, open the preview and confirm what to save.
3. **Pick up where you left off.** Open the overview to check progress and open questions, then follow citations from the chapters if you need the original wording. Copy or download Markdown when you want to use the summary elsewhere.

## How it works

```mermaid
flowchart LR
  A["Create or open project in sidebar"] --> B["Sync & review chat updates"]
  B --> C["Save decisions & citations to ledger"]
  C --> D["Review progress, original messages & versions"]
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
