#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

function parseArgs(argv) {
  const flags = {};
  const positional = [];
  for (const arg of argv) {
    if (arg.startsWith('--data-dir=')) {
      flags.dataDir = arg.slice('--data-dir='.length);
    } else if (arg === '--silent') {
      flags.silent = true;
    } else {
      positional.push(arg);
    }
  }
  return { command: positional[0] || 'sync', args: positional.slice(1), flags };
}

function resolveDataDir(flagDir) {
  if (flagDir) return flagDir;
  if (process.env.PLUGIN_DATA) return process.env.PLUGIN_DATA;
  return path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'archived-conversations');
}

function getServiceConfig() {
  const addr = process.env.ANTIGRAVITY_LS_ADDRESS;
  const token = process.env.ANTIGRAVITY_CSRF_TOKEN;
  if (!addr || !token) return null;
  return { addr, token };
}

async function callConversationService(cfg, method, body, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(`http://${cfg.addr}/product.v1.ConversationService/${method}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Connect-Protocol-Version': '1',
        'x-antigravity-csrf-token': cfg.token,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const text = await resp.text();
    if (!resp.ok) {
      throw new Error(`${method} HTTP ${resp.status}: ${text.slice(0, 300)}`);
    }
    return text ? JSON.parse(text) : {};
  } finally {
    clearTimeout(timer);
  }
}

function normalizeConversation(conv) {
  const ann = conv.annotations || {};
  const meta = conv.metadata || {};
  const state = conv.state || {};
  const tags = Array.from(new Set([...(meta.tags || []), ...(ann.tags || [])].filter(Boolean)));
  return {
    id: conv.id,
    title: ann.title || state.summary || '(Untitled Conversation)',
    customTitle: ann.title || '',
    summary: state.summary || '',
    updateTime: state.updateTime || meta.createTime || '',
    createTime: meta.createTime || '',
    runState: state.runState || 'RUN_STATE_IDLE',
    pinned: Boolean(ann.pinned),
    starred: Boolean(ann.starred),
    tags,
    projectId: meta.projectId || '',
  };
}

async function syncArchived(cfg, dataDir, timeoutMs = 8000) {
  const all = [];
  let pageToken = '';
  for (let page = 0; page < 50; page++) {
    const req = { pageSize: 100, includeArchived: true };
    if (pageToken) req.pageToken = pageToken;
    const res = await callConversationService(cfg, 'ListConversations', req, timeoutMs);
    const items = Array.isArray(res.conversations) ? res.conversations : [];
    all.push(...items);
    if (!res.nextPageToken) break;
    pageToken = res.nextPageToken;
  }

  const archived = all
    .filter((c) => Boolean(c?.annotations?.archived))
    .map(normalizeConversation)
    .sort((a, b) => (b.updateTime || '').localeCompare(a.updateTime || ''));

  const snapshot = {
    version: 1,
    syncedAt: new Date().toISOString(),
    totalConversations: all.length,
    archivedCount: archived.length,
    conversations: archived,
  };

  fs.mkdirSync(dataDir, { recursive: true });
  const cachePath = path.join(dataDir, 'archived-cache.json');
  const tmpPath = `${cachePath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(snapshot, null, 2), 'utf8');
  fs.renameSync(tmpPath, cachePath);

  return { snapshot, cachePath };
}

async function setArchivedFlag(cfg, ids, archived) {
  const results = [];
  for (const id of ids) {
    try {
      await callConversationService(cfg, 'UpdateConversation', {
        conversationId: id,
        annotations: { archived },
      });
      results.push({ id, ok: true });
    } catch (err) {
      results.push({ id, ok: false, error: String(err.message || err) });
    }
  }
  return results;
}

async function setConversationTags(cfg, conversationId, tags) {
  await callConversationService(cfg, 'UpdateConversation', {
    conversationId,
    annotations: { tags },
  });
}

async function deleteConversations(cfg, ids) {
  const results = [];
  for (const id of ids) {
    try {
      await callConversationService(cfg, 'DeleteConversation', { conversationId: id });
      results.push({ id, ok: true });
    } catch (err) {
      results.push({ id, ok: false, error: String(err.message || err) });
    }
  }
  return results;
}

async function main() {
  const { command, args, flags } = parseArgs(process.argv.slice(2));
  const dataDir = resolveDataDir(flags.dataDir);
  const cfg = getServiceConfig();

  if (command === 'hook-sync') {
    if (cfg) {
      try {
        const cachePath = path.join(dataDir, 'archived-cache.json');
        let shouldSync = true;
        if (fs.existsSync(cachePath)) {
          const ageMs = Date.now() - fs.statSync(cachePath).mtimeMs;
          if (ageMs < 45_000) shouldSync = false;
        }
        if (shouldSync) {
          await syncArchived(cfg, dataDir, 2500);
        }
      } catch {}
    }
    process.stdout.write('{}\n');
    return;
  }

  if (!cfg) {
    console.error(
      JSON.stringify({
        ok: false,
        error: 'ANTIGRAVITY_LS_ADDRESS or ANTIGRAVITY_CSRF_TOKEN is not set in this shell.',
      })
    );
    process.exit(1);
  }

  if (command === 'sync') {
    const { snapshot, cachePath } = await syncArchived(cfg, dataDir);
    if (!flags.silent) {
      console.log(
        JSON.stringify(
          {
            ok: true,
            action: 'sync',
            cachePath,
            syncedAt: snapshot.syncedAt,
            totalConversations: snapshot.totalConversations,
            archivedCount: snapshot.archivedCount,
          },
          null,
          2
        )
      );
    }
    return;
  }

  if (command === 'unarchive' || command === 'archive') {
    if (args.length === 0) {
      console.error(JSON.stringify({ ok: false, error: `Usage: manage-archived.mjs ${command} <conversationId...>` }));
      process.exit(1);
    }
    const results = await setArchivedFlag(cfg, args, command === 'archive');
    const { snapshot } = await syncArchived(cfg, dataDir);
    console.log(
      JSON.stringify(
        {
          ok: results.every((r) => r.ok),
          action: command,
          results,
          archivedCount: snapshot.archivedCount,
          syncedAt: snapshot.syncedAt,
        },
        null,
        2
      )
    );
    return;
  }

  if (command === 'tag') {
    const conversationId = args[0];
    const rawTags = args.slice(1).join(',');
    const tags = Array.from(
      new Set(
        rawTags
          .split(/[,，\s]+/)
          .map((t) => t.trim().replace(/^#+/, ''))
          .filter(Boolean)
      )
    );
    if (!conversationId || tags.length === 0) {
      console.error(
        JSON.stringify({
          ok: false,
          error: 'Usage: manage-archived.mjs tag <conversationId> <tag1,tag2,...>',
        })
      );
      process.exit(1);
    }
    await setConversationTags(cfg, conversationId, tags);
    const { snapshot } = await syncArchived(cfg, dataDir);
    console.log(
      JSON.stringify(
        {
          ok: true,
          action: 'tag',
          conversationId,
          tags,
          archivedCount: snapshot.archivedCount,
          syncedAt: snapshot.syncedAt,
        },
        null,
        2
      )
    );
    return;
  }

  if (command === 'delete') {
    if (args.length === 0) {
      console.error(JSON.stringify({ ok: false, error: 'Usage: manage-archived.mjs delete <conversationId...>' }));
      process.exit(1);
    }
    const results = await deleteConversations(cfg, args);
    const { snapshot } = await syncArchived(cfg, dataDir);
    console.log(
      JSON.stringify(
        {
          ok: results.every((r) => r.ok),
          action: 'delete',
          results,
          archivedCount: snapshot.archivedCount,
          syncedAt: snapshot.syncedAt,
        },
        null,
        2
      )
    );
    return;
  }

  console.error(JSON.stringify({ ok: false, error: `Unknown command: ${command}` }));
  process.exit(1);
}

main().catch((err) => {
  console.error(JSON.stringify({ ok: false, error: String(err.message || err) }));
  process.exit(1);
});
