# Antigravity 已归档对话插件（Archived Conversations）

[![CI](https://github.com/anchend/antigravity-archived-conversations/actions/workflows/ci.yml/badge.svg)](https://github.com/anchend/antigravity-archived-conversations/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-1.2.1-informational.svg)](./plugin.json)

> [English](./README.md) | **简体中文**

专为 **Google Antigravity 2.0 桌面端**开发的原生 **MCP App UI 插件**，在**左侧边栏（全屏视图）**与**右侧辅助面板**中提供专属的「已归档对话」浏览与管理界面，支持实时搜索、**按标签与项目筛选**、**面板内直接打标签**、批量取消归档、导出 Markdown 以及深浅色主题自适应。

![Antigravity 已归档对话插件预览](./assets/preview.png)

100% 基于 Antigravity 官方 **MCP Apps** 协议与 **ConversationService** 接口实现，不触碰底层 `.pb`/`.db` 文件、不在磁盘保存任何令牌，且已完成零依赖打包（**克隆即用，无需 `npm install`**）。

---

## 核心特性

- **双入口原生集成**：
  - **左侧边栏（`global`）**：随时点击全屏浏览所有已归档对话。
  - **右侧辅助面板（`aux_pane`）**：从任意对话右侧 `+` 菜单或聊天呼出，支持一键实时操作。
- **按标签 / 项目筛选 + 面板内直接打标签**：
  - 自动汇总所有已归档对话的标签（`#tag`）与所属项目（支持区分具体项目与「项目外对话」），同时支持按 **已置顶**、**已星标**、**无标签** 快速过滤。
  - 点击卡片上的「标签」按钮即可直接在面板内增删标签（支持已有标签一键快选），并同步写回官方 `ConversationService`。
  - 点击任意卡片上的标签或项目徽章即可立即筛选，可与关键词搜索和排序自由组合。
- **一键恢复与批量取消归档**：
  - 在右侧辅助面板支持单条恢复、多选**批量取消归档**，让对话立刻回到左侧主列表。
  - 点击「打开链接」可将可点击的 `conversation://` 直达链接发送到当前对话中。
- **导出与详情查看**：
  - 一键将当前筛选结果复制为 Markdown 清单（含直达链接、时间与标签）。
  - 展开卡片即可查看完整对话 ID、创建时间、更新时间、标签和自动摘要。
- **原生主题 + 中英双语**：
  - 自动跟随 Antigravity 深色 / 浅色主题变量，融为一体。
  - 自动识别宿主语言（简体中文 / English），并支持右上角一键切换。
- **自动同步 Hook**：
  - 内置轻量 `SessionStart` Hook 与配套 Skill，保持本地缓存及时更新。

---

## 快速安装（零依赖开箱即用）

前置条件：**Google Antigravity 2.0**（v2.35+）与 **Node.js 20+**。

由于 `dist/server.mjs` 和 `dist/app.html` 已预先打包为独立单文件，安装后**不需要运行 `npm install`**。

### Windows (PowerShell)

```powershell
git clone https://github.com/anchend/antigravity-archived-conversations.git `
  "$env:USERPROFILE\.gemini\config\plugins\archived-conversations"
```

### macOS / Linux

```bash
git clone https://github.com/anchend/antigravity-archived-conversations.git \
  ~/.gemini/config/plugins/archived-conversations
```

Antigravity 会自动发现 `~/.gemini/config/plugins/` 目录下的插件，无需手动注册。

---

## 使用方式

1. **首次同步数据**：在任意 Antigravity 对话中发送：
   > 「打开已归档对话面板并同步最新列表」

   配套 Skill 会调用官方本地 `ConversationService` 同步所有已归档对话到插件数据目录，并自动弹出右侧面板。

2. **日常查看与管理**：
   - **左侧边栏**：点击 **Archived** 全屏查看，支持搜索、按标签筛选、复制恢复指令、导出 Markdown。
   - **右侧辅助面板**：在任意对话里点右侧 `+` → **Archived**，支持点击 **同步最新**、**恢复**、**批量取消归档** 和 **打开链接**。

---

## 工作原理与安全性

Antigravity 默认不会把 `ANTIGRAVITY_CSRF_TOKEN` 注入给 MCP 子进程，而是在 Agent Shell 环境中官方提供 `ConversationService` 访问能力。本插件严格遵循这一安全边界：
- **绝不保存任何凭证或 Token** 到磁盘或前端页面；
- 插件数据目录（`${PLUGIN_DATA}/archived-cache.json`）仅缓存脱敏后的对话元信息（ID、标题、摘要、标签、时间戳）；
- 右侧辅助面板内的操作按钮通过官方 MCP Apps 的 `app.sendMessage()` 与配套 Skill 联动执行。

### 已知限制与权衡（坦诚说明）

为了 100% 遵循 Antigravity 官方安全边界（不读取宿主进程内存、不破解底层 `.pb`/`.db` 文件），本插件受限于目前开放的官方接口，存在两点客观权衡：

1. **缓存按需同步（非毫秒级实时）**：在 Antigravity 侧边栏归档新对话时，客户端不会向插件发事件通知，且 MCP 子进程拿不到 `ANTIGRAVITY_CSRF_TOKEN`。因此刚归档完需要点一下右侧栏的 **「同步最新」**（缓存超过 5 分钟界面会主动提示），同时内置了带节流的 `SessionStart` / `Stop` Hook 在条件允许时自动刷新。
2. **写操作需经对话转手**：在右侧辅助面板点 **「恢复」** 或 **「保存标签」** 时，会通过官方 `app.sendMessage()` 向当前对话发一条简短指令，由脚本写回后再自动刷新面板（耗时约数秒；v1.2.1 已为所有按钮加上防抖与「处理中…」禁用态，防止误连点）。左侧边栏（`global`）全屏视图下宿主不提供 `message` 能力，因此只读浏览并提供一键复制指令。

> **小提示**：如果只是想零延迟临时找某一条归档对话，直接按 Antigravity 原生 **`Ctrl + K` / `Cmd + K`** 搜索是最快的；本插件更适合用来做**集中可视化浏览、按项目/标签整理、批量取消归档和导出 Markdown 清单**。

---

## 本地开发与构建

```bash
npm install
npm run build        # 重新打包零依赖 dist/server.mjs 和单文件 dist/app.html
npm run test:smoke   # 在无 node_modules 的临时目录中验证独立运行与 MCP 协议
```

---

## 开源协议

[MIT](./LICENSE)
