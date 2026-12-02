import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  registerAppTool,
  registerAppResource,
  RESOURCE_MIME_TYPE,
} from '@modelcontextprotocol/ext-apps/server';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const APP_URI = 'ui://archived-conversations/app.html';
const DEFAULT_HTML_PATH = path.join(__dirname, 'app.html');

function resolveDataDir() {
  const arg = process.argv.find((a) => a.startsWith('--data-dir='));
  if (arg) return arg.slice('--data-dir='.length);
  if (process.env.PLUGIN_DATA) return process.env.PLUGIN_DATA;
  return path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'archived-conversations');
}

const DATA_DIR = resolveDataDir();
const CACHE_PATH = path.join(DATA_DIR, 'archived-cache.json');

function buildTagStats(conversations) {
  const counts = new Map();
  let pinnedCount = 0;
  let starredCount = 0;
  let untaggedCount = 0;

  for (const conv of conversations) {
    if (conv.pinned) pinnedCount += 1;
    if (conv.starred) starredCount += 1;
    const tags = Array.isArray(conv.tags) ? conv.tags.filter(Boolean) : [];
    if (tags.length === 0) {
      untaggedCount += 1;
    } else {
      for (const tag of tags) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
  }

  const tags = Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  return { tags, pinnedCount, starredCount, untaggedCount };
}

function normalizeProjectKey(projectId) {
  const raw = String(projectId || '').trim();
  if (!raw || raw === 'outside-of-project') return 'outside-of-project';
  return raw;
}

function buildProjectStats(conversations) {
  const counts = new Map();
  for (const conv of conversations) {
    const key = normalizeProjectKey(conv.projectId);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([id, count]) => ({
      id,
      count,
      isOutside: id === 'outside-of-project',
    }))
    .sort((a, b) => {
      if (a.isOutside !== b.isOutside) return a.isOutside ? 1 : -1;
      return b.count - a.count || a.id.localeCompare(b.id);
    });
}

function readCache() {
  try {
    if (!fs.existsSync(CACHE_PATH)) {
      return {
        version: 1,
        syncedAt: null,
        totalConversations: 0,
        archivedCount: 0,
        conversations: [],
        tagStats: { tags: [], pinnedCount: 0, starredCount: 0, untaggedCount: 0 },
        projectStats: [],
        cacheExists: false,
      };
    }
    const raw = fs.readFileSync(CACHE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const conversations = Array.isArray(parsed.conversations) ? parsed.conversations : [];
    return {
      version: parsed.version || 1,
      syncedAt: parsed.syncedAt || null,
      totalConversations:
        typeof parsed.totalConversations === 'number'
          ? parsed.totalConversations
          : conversations.length,
      archivedCount: conversations.length,
      conversations,
      tagStats: buildTagStats(conversations),
      projectStats: buildProjectStats(conversations),
      cacheExists: true,
    };
  } catch (err) {
    return {
      version: 1,
      syncedAt: null,
      totalConversations: 0,
      archivedCount: 0,
      conversations: [],
      tagStats: { tags: [], pinnedCount: 0, starredCount: 0, untaggedCount: 0 },
      projectStats: [],
      cacheExists: false,
      error: String(err?.message || err),
    };
  }
}

function readAppHtml() {
  const htmlPath = process.env.ARCHIVED_CONVERSATIONS_APP_HTML || DEFAULT_HTML_PATH;
  return fs.readFileSync(htmlPath, 'utf8');
}

const server = new McpServer({
  name: 'archived-conversations',
  version: '1.2.0',
});

registerAppResource(
  server,
  'Archived Conversations Viewer',
  APP_URI,
  {
    description:
      'Interactive viewer for archived Antigravity conversations with search, tag/project filters, and inline tag editing',
    mimeType: RESOURCE_MIME_TYPE,
    _meta: {
      ui: {
        prefersBorder: false,
      },
    },
  },
  async () => ({
    contents: [
      {
        uri: APP_URI,
        mimeType: RESOURCE_MIME_TYPE,
        text: readAppHtml(),
        _meta: {
          ui: {
            prefersBorder: false,
          },
        },
      },
    ],
  })
);

registerAppTool(
  server,
  'open',
  {
    title: 'Archived Conversations',
    description:
      'Open the Archived Conversations interactive panel to browse, search, filter by tags or projects, edit tags, and restore archived Antigravity conversations.',
    inputSchema: {
      query: z.string().optional().describe('Optional initial search keyword'),
      tag: z.string().optional().describe('Optional initial tag filter'),
      project: z.string().optional().describe('Optional initial projectId filter'),
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
      },
      'com.google.antigravity/ui': {
        entrypoints: [
          { type: 'aux_pane', title: 'Archived' },
          { type: 'global', title: 'Archived' },
        ],
      },
    },
  },
  async (args) => {
    const snapshot = readCache();
    const initialQuery = typeof args?.query === 'string' ? args.query.trim() : '';
    const initialTag = typeof args?.tag === 'string' ? args.tag.trim() : '';
    const initialProject = typeof args?.project === 'string' ? args.project.trim() : '';
    const summaryText = snapshot.cacheExists
      ? `Loaded ${snapshot.archivedCount} archived conversation(s) (last synced: ${snapshot.syncedAt || 'unknown'}).`
      : 'Archived conversation cache has not been synced yet. Run the sync script to populate it.';

    return {
      content: [{ type: 'text', text: summaryText }],
      structuredContent: {
        ...snapshot,
        initialQuery,
        initialTag,
        initialProject,
      },
    };
  }
);

registerAppTool(
  server,
  'snapshot',
  {
    title: 'Reload archived conversations cache',
    description: 'App-only tool that reloads archived-cache.json from plugin data directory.',
    inputSchema: {},
    _meta: {
      ui: {
        visibility: ['app'],
      },
    },
  },
  async () => {
    const snapshot = readCache();
    return {
      content: [{ type: 'text', text: `Loaded ${snapshot.archivedCount} archived conversation(s).` }],
      structuredContent: snapshot,
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
