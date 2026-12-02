# Antigravity Archived Conversations Plugin

[![CI](https://github.com/anchend/antigravity-archived-conversations/actions/workflows/ci.yml/badge.svg)](https://github.com/anchend/antigravity-archived-conversations/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-1.2.1-informational.svg)](./plugin.json)

> **English** | [简体中文](./README.zh-CN.md)

A native **MCP App UI plugin** for **Google Antigravity 2.0** that adds a dedicated **Archived Conversations** view to both the **left sidebar (full-page)** and the **right auxiliary side pane** — with instant search, **tag & project filtering**, **inline tag editing**, batch unarchive, Markdown export, and automatic light/dark theming.

![Antigravity Archived Conversations Preview](./assets/preview.png)

Built 100% on Antigravity's official **MCP Apps** protocol and **ConversationService** API — zero internal database hacking, zero tokens written to disk, and **zero runtime dependencies** (`dist/` is pre-bundled, so `git clone` works out of the box).

---

## Features

- **Dual Native Entrypoints**:
  - **Left Sidebar (`global`)**: Full-page archived conversations browser accessible anytime.
  - **Right Side Pane (`aux_pane`)**: Open from the `+` menu or via chat, with live one-click actions.
- **Tag & Project Filtering + Inline Tag Editing**:
  - Filter archived threads by any conversation tag (`#tag`) with live counts, by **Project / Outside of Project**, or by **Pinned**, **Starred**, and **Untagged**.
  - Edit or add tags directly inside any conversation card (with quick-add suggestions from existing tags) and sync back to `ConversationService`.
  - Click any tag or project pill on a card to filter instantly; combine freely with keyword search and sorting.
- **One-Click & Batch Restore**:
  - Unarchive single or multiple selected conversations back to the main sidebar list directly from the side pane.
  - Post clickable `conversation://` links into the active chat to jump straight into an archived thread.
- **Export & Details**:
  - Copy the currently filtered list as clean Markdown (`Copy MD`).
  - Expand any conversation to inspect its full ID, timestamps, tags, and auto-generated summary.
- **Native Look & Auto i18n**:
  - Follows Antigravity's native Light/Dark CSS theme variables (`--color-background-*`, `--color-text-*`).
  - Auto-detects host locale (English / Simplified Chinese) with a one-click language switch button.
- **Automatic Sync Hook**:
  - Ships with a lightweight `SessionStart` hook (`hooks.json`) plus a dedicated skill (`skills/archived-conversations/SKILL.md`).

---

## Quick Install (Zero Dependencies)

Requirements: **Google Antigravity 2.0** (v2.35+) and **Node.js 20+**.

Because `dist/server.mjs` and `dist/app.html` are pre-bundled as standalone files, you do **not** need to run `npm install`.

### macOS / Linux

```bash
git clone https://github.com/anchend/antigravity-archived-conversations.git \
  ~/.gemini/config/plugins/archived-conversations
```

### Windows (PowerShell)

```powershell
git clone https://github.com/anchend/antigravity-archived-conversations.git `
  "$env:USERPROFILE\.gemini\config\plugins\archived-conversations"
```

Antigravity automatically discovers plugins placed under `~/.gemini/config/plugins/`.

---

## Usage

1. **Initial Sync**: In any Antigravity chat, say:
   > *"Open the archived conversations panel and sync the latest list"*
   > (or in Chinese: *"打开已归档对话面板并同步最新列表"*)

   The bundled skill runs `scripts/manage-archived.mjs sync` against Antigravity's official local `ConversationService` and opens the side pane.

2. **Browse Anytime**:
   - Open **Archived** from the **left sidebar** for a spacious full-page view (search, filter by tags, inspect details, copy restore commands, or export Markdown).
   - Open **Archived** from the **side pane `+` menu** inside any conversation for live **Sync Latest**, **Unarchive**, **Batch Unarchive**, and **Open Link**.

---

## Architecture

```text
antigravity-archived-conversations/
├── plugin.json                        # Plugin manifest & metadata
├── mcp_config.json                    # Registers MCP App server (archived-conversations_ui)
├── hooks.json                         # Optional SessionStart cache sync hook
├── assets/logo.svg                    # Dual-theme icon
├── skills/archived-conversations/
│   └── SKILL.md                       # Connects UI actions to ConversationService
├── scripts/
│   ├── manage-archived.mjs            # Official ConversationService CLI (sync/unarchive/archive)
│   ├── build.mjs                      # Bundles dist/server.mjs + single-file dist/app.html
│   └── smoke-test.mjs                 # Standalone zero-node_modules verification test
├── src/
│   ├── server.mjs                     # MCP App server source
│   └── ui/app.js                      # Interactive frontend source (@modelcontextprotocol/ext-apps)
└── dist/
    ├── server.mjs                     # Pre-bundled standalone MCP server
    └── app.html                       # Pre-bundled single-file CSP-compliant HTML app
```

### Why a Cache + Skill Bridge?
Antigravity intentionally isolates MCP server subprocesses from `ANTIGRAVITY_CSRF_TOKEN`, while granting official access to `ConversationService` from agent shell commands. This plugin respects that security boundary:
- **Zero credentials** are ever saved to disk or passed to the iframe.
- Only sanitized conversation metadata (`id`, `title`, `summary`, `tags`, timestamps) is cached in `${PLUGIN_DATA}/archived-cache.json`.
- Interactive actions in the side pane use the official `app.sendMessage()` MCP Apps capability to trigger the plugin's skill cleanly.

### Known Limitations & Trade-offs

Because Antigravity intentionally isolates MCP server subprocesses from `ANTIGRAVITY_CSRF_TOKEN` and does not emit archive lifecycle webhooks, this plugin stays 100% within official documented APIs (no process inspection or `.pb`/`.db` hacking), which introduces two honest trade-offs:

1. **On-Demand Cache Sync (Not Millisecond Real-Time)**: Archiving a thread in Antigravity's sidebar does not push an event to plugins. Click **Sync Latest** in the side pane (or ask the assistant to sync) to refresh the cache; the UI displays a stale-cache hint after 5 minutes, and a throttled `SessionStart`/`Stop` hook refreshes automatically when the host environment permits.
2. **Chat-Mediated Write Actions**: Clicking **Unarchive** or **Save Tags** in the side pane sends a structured prompt via `app.sendMessage()` to the active conversation, runs `scripts/manage-archived.mjs`, and refreshes the pane (taking a few seconds; buttons enter a debounced pending state to prevent accidental double-clicks). In the left sidebar (`global`) full-page view, Antigravity does not expose `message` capability, so write buttons become one-click command copy buttons.

> **Tip**: If you only need instant single-thread lookup with zero latency, Antigravity's built-in **`Ctrl + K` / `Cmd + K`** search already indexes archived threads. This plugin shines when you want a **dedicated visual list**, **tag/project organization**, **batch unarchiving**, or **Markdown export**.

---

## Development

```bash
npm install
npm run build        # Rebuilds dist/server.mjs and dist/app.html
npm run test:smoke   # Runs standalone MCP protocol smoke test without node_modules
```

---

## License

[MIT](./LICENSE)
