<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo2.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/images/logo1.png">
    <img src="docs/images/logo1.png" alt="SpecLeaf" width="92">
  </picture>
</p>

<h1 align="center">SpecLeaf</h1>

<p align="center">
  <strong>Turn your scattered AI chats into lasting treasure</strong>
</p>

<p align="center">
  Transform conversations across ChatGPT, Claude, Gemini, DeepSeek, and more into living,<br>
  <b>source-cited Markdown docs</b> and <b>offline interactive pages</b>.
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <b>English</b> · <b>v0.2.0</b> · Local-First · MIT
</p>

<p align="center">
  <a href="https://cnzhm666.github.io/SpecLeaf/?lang=en"><b>🚀 Live Showcase (No Install)</b></a>
  · <a href="https://github.com/CNZHM666/SpecLeaf/releases/download/v0.2.0/SpecLeaf-extension-v0.2.0.zip"><b>⬇️ Download v0.2.0 ZIP</b></a>
  · <a href="#preview">Preview</a>
  · <a href="#install-on-chrome-or-edge">Install</a>
  · <a href="docs/en/CHANGELOG.md">Changelog</a>
  · <a href="https://github.com/CNZHM666/SpecLeaf/issues">Feedback</a>
</p>

<p align="center">
  Never lose a good discussion—and review what you learned anytime.<br>
  <strong>SpecLeaf</strong> is a local-first Chrome / Edge extension that sits quietly beside your AI chats, syncs multi-platform conversations to a local workspace, and pairs with <strong>Codex / Claude Code Skills</strong> to turn raw transcripts into traceable project docs, interactive product panoramas, and minimalist study studios.
</p>

> [!NOTE]
> **v0.2.0 · Chrome / Edge · Local-First.** Capture, local workspace sync, citation review, and offline HTML viewing all run locally with zero cloud lock-in. Pair with **Codex** or **Claude Code** using SpecLeaf's layered built-in Skills to generate and update artifacts on demand.

## What problem does it solve?

| The everyday AI chat headache | How SpecLeaf turns it into an asset |
| :--- | :--- |
| One project or course sprawls across ChatGPT, Claude, and Gemini | Native sidecar collects multi-platform chats and syncs them into one local workspace folder |
| You remember the conclusion, but not why you chose it or who proposed it | Every key point carries a `[1]` source citation that opens the exact original Q&A |
| Long walls of Markdown are tedious to revisit or study from | Compile chats into self-contained **offline interactive HTML pages** with diagrams, quadrants, quizzes, and flashcards |
| Rigid summary templates rarely fit every workflow | **Custom Mode** is selected by default on top of layered Skills—describe anything freely, or pick a built-in preset |

## What's New in v0.2.0

- **🧭 Native Sidecar + Local Workspace Sync**: Built for ChatGPT, Claude, Gemini, DeepSeek, Doubao, Kimi, and Qwen. Your chats, Markdown specs, project files, sticky notes, and generated HTML pages stay as plain local files you own.
- **✨ Default "Custom Mode" + Layered Base Skills**: Start by typing what you want in plain language (architecture review, exam drill bank, troubleshooting playbook, postmortem…), or switch to built-in presets (**Project Progress / Interactive Page / Both** and **Product Panorama / Study Review / Troubleshooting / Procedure**). Powered by layered [specleaf-summarize](skills/specleaf-summarize/SKILL.en.md) and [specleaf-interactive-page](skills/specleaf-interactive-page/SKILL.en.md) Skills.
- **🎨 Offline Interactive HTML Pages**:
  - **Product Panorama**: interactive evolution timeline, clickable system architecture graph, 2D quadrant chart with on-canvas axis labels and positioned tags, and before/after decision comparison cards.
  - **Minimalist Study Studio**: persistent two-column layout with live question matrix and chapter filter, balanced native MathML math rendering, step-by-step written reveals, flashcards, and auto-tracked learning paths.
- **🔍 Clickable `[1]` Source Provenance Everywhere**: Click any citation badge in either Markdown docs or offline interactive pages to inspect the original conversation quote and distinguish your own decisions from AI suggestions.

## Preview

**[🚀 Open the Live Interactive Showcase (No install / No API key)](https://cnzhm666.github.io/SpecLeaf/?lang=en)** — switch between three real interactive demos right in your browser:

1. **🗂️ v0.2.0 Project Workbench (LocalNote Sample)**: Try the continuous Markdown view, left sidebar (Contents / Interactive Pages / Source Conversations), right-hand original quote drawer, and 3-mode export.
2. **🧭 Product Panorama (LocalNote)**: Compiled from the same 7 cross-platform AI discussions, featuring a clickable architecture graph, on-canvas 2D quadrant, M1 benchmark chart, and architecture pivots.
3. **📐 Study Studio (Complex Analysis & Calculus Drills)**: Explore the two-column minimalist drill studio with balanced offline MathML formulas, step-by-step reveals, flashcards, and clickable `[1]` source provenance.

<p align="center">
  <img src="docs/images/workbench-preview.png" alt="SpecLeaf workbench with chapter outline, interactive HTML pages, cited Markdown, and original quote verification drawer" width="960">
</p>

## Quick start (3 steps)

1. **Collect chats right beside your AI**: Open the SpecLeaf sidecar on ChatGPT, Claude, Gemini, or DeepSeek, create or pick a project, and link a local workspace folder—SpecLeaf syncs the selected chats and built-in Skills automatically.
2. **Describe what you want to build**: Type your own goal in **Custom Mode** (e.g., *"Turn these discussions into a product panorama page with an architecture graph and 2D quadrant"* or *"Build a step-by-step calculus drill studio"*), then copy the ready-to-run prompt into **Codex** or **Claude Code**.
3. **Read, interact, and trace every claim**: Generated Markdown docs and offline HTML pages appear right inside your project. Click `[1]` anytime to inspect the original quote, and keep updating incrementally as your chats continue.

## How it works

```mermaid
flowchart LR
  A["Multi-platform AI chats"] --> B["SpecLeaf sidecar syncs to local workspace"]
  B --> C["Custom Mode / Layered Skills (Codex · Claude Code)"]
  C --> D["Cited Markdown + Single-file offline interactive HTML"]
  D --> E["Review in Sidecar & Workbench · Trace [1] quotes"]
```

- **Plain local files**: Transcripts, Markdown specs, attachments, and interactive HTML pages live in your chosen local workspace and browser storage—no hosted backend required.
- **Extension + Agent separation**: SpecLeaf handles capture, organization, provenance mapping, and interactive review while delegating synthesis to your local coding agent or optional BYOK model connection.

[Architecture](docs/en/ARCHITECTURE.md) · [AI workflow](docs/en/AI_WORKFLOWS.md) · [Privacy](docs/en/PRIVACY.md)

## Roadmap · Coming Next

- **🧩 SpecLeaf Workshop (Templates & Skills)**: Building on v0.2.0's clean separation of **Base Contract + Custom Mode + Preset Templates**, we plan to add a community workshop where users can share and import custom interactive page templates and Skills (interview prep studios, paper breakdowns, trip boards, mistake notebooks, and more).
- **🏪 Store listings**: Preparing Chrome Web Store and Edge Add-ons submissions.

## Install on Chrome or Edge

**[⬇️ Download v0.2.0 Extension (ZIP)](https://github.com/CNZHM666/SpecLeaf/releases/download/v0.2.0/SpecLeaf-extension-v0.2.0.zip)** · [View v0.2.0 release notes](https://github.com/CNZHM666/SpecLeaf/releases/tag/v0.2.0)

Chrome and Edge share the same extension ZIP.

### 🤖 Recommended: One-Prompt Install with Claude Code / Codex

> [!TIP]
> Copy and paste this prompt into **Claude Code**, **Codex**, or any AI coding agent with terminal access—it downloads, extracts, verifies `manifest.json`, and gives you the exact path to load in Chrome or Edge:

```text
Please install the SpecLeaf v0.2.0 browser extension for me:
1. Download the extension ZIP from: https://github.com/CNZHM666/SpecLeaf/releases/download/v0.2.0/SpecLeaf-extension-v0.2.0.zip
2. Extract it to a permanent folder (use %USERPROFILE%\SpecLeaf-extension on Windows, or ~/SpecLeaf-extension on macOS/Linux; replace cleanly if an older copy exists).
3. Verify that manifest.json sits directly inside that folder and its "version" is "0.2.0", then delete the temporary ZIP file.
4. Print the exact absolute folder path and give me 3 concise steps to enable Developer mode and click "Load unpacked" in Chrome (chrome://extensions) or Edge (edge://extensions).
```

### Manual Install (3 steps)

1. Download `SpecLeaf-extension-v0.2.0.zip` from the link above and extract it to a permanent folder.
2. Open `chrome://extensions` or `edge://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder that directly contains `manifest.json`. Pin **SpecLeaf** from your browser's Extensions menu.

**Upgrading from an earlier version**: Back up your data in **Settings → Local data**, overwrite the files in your extension folder with the new ZIP contents, and click reload on the Extensions page.

## Build from source

Requires **Node.js 22**.

```sh
npm ci
npm run check       # Validate and build, then load dist/ as an unpacked extension
npm run dev         # Start dev mode and load dist-dev/
npm run build:demo  # Build the live interactive showcase into dist-demo/
```

[User guide](docs/en/GETTING_STARTED.md) · [Contributing](docs/en/CONTRIBUTING.md) · [MIT license](LICENSE) · [Third-party notices](docs/THIRD_PARTY_NOTICES.md)

## Community & Contributing

Share what you build with SpecLeaf, showcase interactive pages, or propose template ideas on [LINUX DO](https://linux.do) or in [GitHub Discussions](https://github.com/CNZHM666/SpecLeaf/discussions). Bug reports, feature ideas, and PRs are always welcome—see [Contributing](docs/en/CONTRIBUTING.md). If SpecLeaf turns your chats into something useful, consider leaving a ⭐ Star!
