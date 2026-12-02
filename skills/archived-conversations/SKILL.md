---
name: archived-conversations
description: >-
  Sync, view, search, filter by tags, unarchive, and link archived Antigravity
  conversations using the archived-conversations UI plugin and
  ConversationService helper script. Trigger when the user wants to open the
  archived conversations panel, refresh/sync archived chats, restore (unarchive)
  archived conversations, or when the UI plugin sends a message tagged with
  [archived-conversations:...].
---

# Archived Conversations Manager

This skill connects the **Archived Conversations (`archived-conversations`)** UI
plugin to the local Antigravity `ConversationService`.

The helper script lives inside the plugin directory:
- Windows PowerShell: `node "$env:USERPROFILE\.gemini\config\plugins\archived-conversations\scripts\manage-archived.mjs"`
- macOS / Linux: `node "$HOME/.gemini/config/plugins/archived-conversations/scripts/manage-archived.mjs"`

## Workflows

### 1. Open or refresh the archived conversations panel
Triggered by user requests like "open archived conversations", "打开已归档对话面板",
or UI message `[archived-conversations:sync]`:

1. Run `manage-archived.mjs sync` via `run_command` to fetch all archived
   conversations from `ConversationService` and update the plugin cache.
2. Call the MCP tool `open` on server `archived-conversations_ui` with `{}`
   (or `{ query, tag }` if the user asked to filter by a keyword or tag) so the
   side pane opens or live-updates with the fresh list.
3. Reply briefly with the synced count.

### 2. Unarchive (restore) one or more conversations
Triggered by user requests or UI message
`[archived-conversations:unarchive] <id1> [id2 ...]`:

1. Run `manage-archived.mjs unarchive <id1> [id2 ...]` via `run_command`.
   This sets `annotations.archived = false` and automatically refreshes the cache.
2. Call `open` on `archived-conversations_ui` with `{}` to update the open side pane.
3. Confirm which conversation(s) were restored and include clickable
   `[<title>](conversation://<id>)` links.

### 3. Update tags on a conversation
Triggered by user requests or UI message
`[archived-conversations:tag] <id> <tag1,tag2,...>`:

1. Run `manage-archived.mjs tag <id> "<tag1,tag2,...>"` via `run_command`.
   This updates `annotations.tags` via `ConversationService/UpdateConversation`
   and automatically refreshes the cache.
2. Call `open` on `archived-conversations_ui` with `{}` to update the open side pane.
3. Confirm the updated tags briefly.

### 4. Open a conversation link in chat
Triggered by UI message `[archived-conversations:open-link] <id> | <title>`:

1. Reply immediately with a clickable markdown link:
   `[<title>](conversation://<id>)` so the user can open it with one click.

### 5. Permanently delete (confirmation required)
Never call `manage-archived.mjs delete` unless the user explicitly asks to
permanently delete specific conversation(s) and understands deletion cannot be
undone.
