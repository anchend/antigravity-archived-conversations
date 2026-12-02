import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
fs.mkdirSync(distDir, { recursive: true });

// 1. Bundle standalone zero-dependency MCP server into dist/server.mjs
await esbuild.build({
  entryPoints: [path.join(root, 'src', 'server.mjs')],
  outfile: path.join(distDir, 'server.mjs'),
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: ['node20'],
  minify: true,
  banner: {
    js: "import { createRequire as __createRequire } from 'node:module'; const require = __createRequire(import.meta.url);",
  },
});

const serverSizeKb = (fs.statSync(path.join(distDir, 'server.mjs')).size / 1024).toFixed(1);
console.log(`Built ${path.join(distDir, 'server.mjs')} (${serverSizeKb} KB)`);

// 2. Bundle self-contained UI app into single-file dist/app.html
const bundledUi = await esbuild.build({
  entryPoints: [path.join(root, 'src', 'ui', 'app.js')],
  bundle: true,
  format: 'iife',
  target: ['es2022'],
  minify: true,
  write: false,
});

const jsCode = bundledUi.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Archived Conversations</title>
  <style>
    :root {
      color-scheme: light dark;
      --bg-1: var(--color-background-primary, #ffffff);
      --bg-2: var(--color-background-secondary, #f6f7f9);
      --bg-3: var(--color-background-tertiary, #eef0f4);
      --text-1: var(--color-text-primary, #171717);
      --text-2: var(--color-text-secondary, #525252);
      --text-3: var(--color-text-tertiary, #737373);
      --border-1: var(--color-border-primary, #e5e7eb);
      --border-2: var(--color-border-secondary, #d4d4d8);
      --accent-bg: var(--color-background-info, rgba(59, 130, 246, 0.12));
      --accent-text: var(--color-text-info, #2563eb);
      --accent-border: var(--color-border-info, rgba(59, 130, 246, 0.35));
      --ring: var(--color-ring-primary, #3b82f6);
      --danger-text: var(--color-text-danger, #dc2626);
      --font: var(--font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif);
    }

    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --bg-1: var(--color-background-primary, #141416);
        --bg-2: var(--color-background-secondary, #1c1c20);
        --bg-3: var(--color-background-tertiary, #25252b);
        --text-1: var(--color-text-primary, #f4f4f5);
        --text-2: var(--color-text-secondary, #a1a1aa);
        --text-3: var(--color-text-tertiary, #71717a);
        --border-1: var(--color-border-primary, #2c2c34);
        --border-2: var(--color-border-secondary, #3f3f4a);
        --accent-text: var(--color-text-info, #60a5fa);
      }
    }

    * { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      background: var(--bg-1);
      color: var(--text-1);
      font-family: var(--font);
      font-size: 13px;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    .app {
      max-width: 960px;
      margin: 0 auto;
      padding: 16px 18px 28px;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }

    .header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .title-group {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .title-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      color: var(--accent-text);
    }

    h1 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      letter-spacing: -0.01em;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 22px;
      height: 20px;
      padding: 0 7px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      background: var(--accent-bg);
      color: var(--accent-text);
    }

    .sync-meta {
      font-size: 12px;
      color: var(--text-3);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      flex-shrink: 0;
    }

    .banner {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 12px;
      border-radius: 8px;
      background: var(--bg-2);
      border: 1px solid var(--border-1);
      font-size: 12px;
      color: var(--text-2);
    }

    .toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .search-wrap {
      position: relative;
      flex: 1 1 200px;
      display: flex;
      align-items: center;
    }

    .search-icon {
      position: absolute;
      left: 10px;
      width: 14px;
      height: 14px;
      color: var(--text-3);
      pointer-events: none;
    }

    .search-input {
      width: 100%;
      height: 34px;
      padding: 0 30px 0 32px;
      border-radius: 8px;
      border: 1px solid var(--border-1);
      background: var(--bg-2);
      color: var(--text-1);
      font: inherit;
      outline: none;
      transition: border-color 0.15s, box-shadow 0.15s;
    }

    .search-input:focus {
      border-color: var(--ring);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--ring) 20%, transparent);
    }

    .clear-btn {
      position: absolute;
      right: 6px;
      width: 22px;
      height: 22px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--text-3);
      cursor: pointer;
      display: none;
      align-items: center;
      justify-content: center;
      font-size: 14px;
    }

    .clear-btn:hover {
      background: var(--bg-3);
      color: var(--text-1);
    }

    .sort-select {
      height: 34px;
      padding: 0 10px;
      border-radius: 8px;
      border: 1px solid var(--border-1);
      background: var(--bg-2);
      color: var(--text-1);
      font: inherit;
      cursor: pointer;
      outline: none;
    }

    .select-all-wrap {
      display: none;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      color: var(--text-2);
      cursor: pointer;
      user-select: none;
      padding: 0 4px;
    }

    .tag-bar {
      display: none;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      height: 26px;
      padding: 0 9px;
      border-radius: 999px;
      border: 1px solid var(--border-1);
      background: var(--bg-2);
      color: var(--text-2);
      font: inherit;
      font-size: 11.5px;
      cursor: pointer;
      transition: background-color 0.12s, border-color 0.12s, color 0.12s;
    }

    .chip:hover {
      background: var(--bg-3);
      border-color: var(--border-2);
      color: var(--text-1);
    }

    .chip.active {
      background: var(--accent-bg);
      border-color: var(--accent-border);
      color: var(--accent-text);
      font-weight: 600;
    }

    .chip-count {
      font-size: 10.5px;
      opacity: 0.78;
      font-variant-numeric: tabular-nums;
    }

    .filter-status {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
      color: var(--text-2);
      padding: 4px 2px;
    }

    .batch-bar {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 8px;
      background: var(--accent-bg);
      border: 1px solid var(--accent-border);
      font-size: 12px;
    }

    .batch-count {
      font-weight: 600;
      color: var(--accent-text);
    }

    .batch-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .card {
      border: 1px solid var(--border-1);
      border-radius: 10px;
      background: var(--bg-2);
      transition: border-color 0.15s, background-color 0.15s;
      overflow: hidden;
    }

    .card:hover {
      border-color: var(--border-2);
    }

    .card.selected {
      border-color: var(--ring);
      background: color-mix(in srgb, var(--accent-bg) 45%, var(--bg-2));
    }

    .card.pending {
      opacity: 0.62;
    }

    .card-main {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 11px 13px;
    }

    .checkbox-cell {
      padding-top: 2px;
      cursor: pointer;
      display: flex;
      align-items: center;
    }

    input[type="checkbox"] {
      width: 15px;
      height: 15px;
      accent-color: var(--ring);
      cursor: pointer;
      margin: 0;
    }

    .card-body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .card-top {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
    }

    .card-title {
      margin: 0;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--text-1);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .card-time {
      font-size: 11.5px;
      color: var(--text-3);
      flex-shrink: 0;
    }

    .card-summary {
      margin: 0;
      font-size: 12px;
      color: var(--text-2);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 2px;
    }

    .card-meta {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      min-width: 0;
    }

    .time-exact {
      font-size: 11px;
      color: var(--text-3);
      font-variant-numeric: tabular-nums;
    }

    .tag {
      display: inline-flex;
      align-items: center;
      padding: 1px 7px;
      border-radius: 5px;
      border: 1px solid transparent;
      font: inherit;
      font-size: 11px;
      background: var(--bg-3);
      color: var(--text-2);
    }

    .tag.clickable {
      cursor: pointer;
      transition: background-color 0.12s, border-color 0.12s, color 0.12s;
    }

    .tag.clickable:hover {
      border-color: var(--border-2);
      color: var(--text-1);
    }

    .tag.accent,
    .tag.active {
      background: var(--accent-bg);
      border-color: var(--accent-border);
      color: var(--accent-text);
    }

    .tag.project {
      background: transparent;
      border-color: var(--border-2);
      color: var(--text-2);
    }

    .tag-editor {
      border-top: 1px solid var(--border-1);
      padding: 10px 13px 12px;
      background: var(--bg-1);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .edit-chips {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .edit-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 11.5px;
      background: var(--accent-bg);
      border: 1px solid var(--accent-border);
      color: var(--accent-text);
    }

    .edit-chip-rm {
      border: none;
      background: transparent;
      color: inherit;
      cursor: pointer;
      padding: 0 2px;
      font-size: 13px;
      line-height: 1;
      opacity: 0.75;
    }

    .edit-chip-rm:hover {
      opacity: 1;
    }

    .edit-empty {
      font-size: 11.5px;
      color: var(--text-3);
    }

    .edit-input-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .tag-input {
      flex: 1;
      min-width: 0;
      height: 28px;
      padding: 0 9px;
      border-radius: 7px;
      border: 1px solid var(--border-1);
      background: var(--bg-2);
      color: var(--text-1);
      font: inherit;
      font-size: 12px;
      outline: none;
    }

    .tag-input:focus {
      border-color: var(--ring);
    }

    .tag-suggestions {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
    }

    .suggest-label {
      font-size: 11px;
      color: var(--text-3);
    }

    .edit-footer {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .card-actions {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
    }

    .card-detail {
      border-top: 1px solid var(--border-1);
      padding: 9px 13px 11px;
      background: var(--bg-1);
      display: flex;
      flex-direction: column;
      gap: 5px;
      font-size: 12px;
    }

    .detail-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .detail-label {
      color: var(--text-3);
      min-width: 64px;
      flex-shrink: 0;
    }

    .detail-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11.5px;
      padding: 1px 6px;
      border-radius: 5px;
      background: var(--bg-2);
      border: 1px solid var(--border-1);
      color: var(--text-2);
      word-break: break-all;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      height: 30px;
      padding: 0 10px;
      border-radius: 7px;
      border: 1px solid var(--border-1);
      background: var(--bg-2);
      color: var(--text-1);
      font: inherit;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.12s, border-color 0.12s, opacity 0.12s;
      white-space: nowrap;
    }

    .btn:hover:not(:disabled) {
      background: var(--bg-3);
      border-color: var(--border-2);
    }

    .btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .btn.primary {
      background: var(--accent-bg);
      border-color: var(--accent-border);
      color: var(--accent-text);
    }

    .btn.primary:hover:not(:disabled) {
      filter: brightness(0.96);
    }

    .btn.ghost {
      border-color: transparent;
      background: transparent;
      color: var(--text-2);
    }

    .btn.ghost:hover:not(:disabled) {
      background: var(--bg-3);
      color: var(--text-1);
    }

    .btn.sm {
      height: 26px;
      padding: 0 9px;
      font-size: 11.5px;
    }

    .btn.xs {
      height: 22px;
      padding: 0 7px;
      font-size: 11px;
    }

    .empty-state {
      padding: 36px 20px;
      text-align: center;
      border: 1px dashed var(--border-2);
      border-radius: 10px;
      background: var(--bg-2);
    }

    .empty-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-1);
      margin-bottom: 6px;
    }

    .empty-desc {
      font-size: 12px;
      color: var(--text-2);
      max-width: 440px;
      margin: 0 auto;
    }

    .toast {
      position: fixed;
      left: 50%;
      bottom: 16px;
      transform: translateX(-50%) translateY(14px);
      opacity: 0;
      pointer-events: none;
      padding: 7px 14px;
      border-radius: 999px;
      background: var(--text-1);
      color: var(--bg-1);
      font-size: 12px;
      font-weight: 500;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
      transition: opacity 0.18s, transform 0.18s;
      z-index: 50;
      max-width: calc(100vw - 32px);
      text-align: center;
    }

    .toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .toast.error {
      background: var(--danger-text);
      color: #ffffff;
    }
  </style>
</head>
<body>
  <div class="app">
    <header class="header">
      <div class="title-group">
        <div class="title-row">
          <svg class="title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="5" rx="1"></rect>
            <path d="M4 9v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"></path>
            <path d="M10 13h4"></path>
          </svg>
          <h1 id="app-title">Archived Conversations</h1>
          <span id="count-badge" class="badge">0</span>
        </div>
        <div id="sync-meta" class="sync-meta">Loading…</div>
      </div>
      <div class="header-actions">
        <button id="btn-export" class="btn ghost" title="Copy filtered list as Markdown">Copy MD</button>
        <button id="btn-reload" class="btn">Reload Cache</button>
        <button id="btn-sync" class="btn primary" style="display:none">Sync Latest</button>
        <button id="btn-lang" class="btn ghost" title="Switch language">EN</button>
      </div>
    </header>

    <div id="global-banner" class="banner">
      <span></span>
    </div>

    <div class="toolbar">
      <div class="search-wrap">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </svg>
        <input id="search-input" class="search-input" type="text" placeholder="Search…" autocomplete="off" />
        <button id="btn-clear-search" class="clear-btn" aria-label="Clear">×</button>
      </div>
      <select id="project-select" class="sort-select" style="display:none" aria-label="Filter by project"></select>
      <select id="sort-select" class="sort-select" aria-label="Sort">
        <option value="newest">Recently Updated</option>
        <option value="oldest">Oldest Updated</option>
        <option value="title">Title A–Z</option>
      </select>
      <label id="select-all-wrap" class="select-all-wrap">
        <input id="select-all-cb" type="checkbox" />
        <span>Select all</span>
      </label>
    </div>

    <div id="tag-bar" class="tag-bar" role="group" aria-label="Tag filters"></div>
    <div id="filter-status" class="filter-status"></div>

    <div id="batch-bar" class="batch-bar">
      <span id="batch-count" class="batch-count">0 selected</span>
      <div class="batch-actions">
        <button id="btn-batch-unarchive" class="btn primary sm">Unarchive Selected</button>
        <button id="btn-batch-clear" class="btn ghost sm">Clear</button>
      </div>
    </div>

    <main id="list-container" class="list"></main>
  </div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <script>${jsCode}</script>
</body>
</html>
`;

const outHtml = path.join(distDir, 'app.html');
fs.writeFileSync(outHtml, html, 'utf8');
const htmlSizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Built ${outHtml} (${htmlSizeKb} KB)`);
