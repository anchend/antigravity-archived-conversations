import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

// Copy dist/server.mjs and dist/app.html into an isolated temp dir with NO node_modules
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-archived-smoke-'));
const dataDir = path.join(tmpDir, 'data');
fs.mkdirSync(dataDir, { recursive: true });
fs.copyFileSync(path.join(root, 'dist', 'server.mjs'), path.join(tmpDir, 'server.mjs'));
fs.copyFileSync(path.join(root, 'dist', 'app.html'), path.join(tmpDir, 'app.html'));

const fixture = {
  version: 1,
  syncedAt: '2026-12-02T04:00:00.000Z',
  totalConversations: 12,
  archivedCount: 2,
  conversations: [
    {
      id: '11111111-1111-1111-1111-111111111111',
      title: 'Nightly CI Triage',
      summary: 'Investigated flaky integration tests',
      updateTime: '2026-12-02T03:00:00.000Z',
      createTime: '2026-12-02T02:00:00.000Z',
      runState: 'RUN_STATE_IDLE',
      pinned: true,
      starred: false,
      tags: ['automation', 'ci'],
      projectId: 'proj-alpha-001',
    },
    {
      id: '22222222-2222-2222-2222-222222222222',
      title: 'Design Token Audit',
      summary: 'Checked light/dark theme contrast',
      updateTime: '2026-12-01T10:00:00.000Z',
      createTime: '2026-12-01T09:00:00.000Z',
      runState: 'RUN_STATE_IDLE',
      pinned: false,
      starred: true,
      tags: ['ui'],
      projectId: 'outside-of-project',
    },
  ],
};
fs.writeFileSync(path.join(dataDir, 'archived-cache.json'), JSON.stringify(fixture, null, 2), 'utf8');

const child = spawn(
  process.execPath,
  [path.join(tmpDir, 'server.mjs'), `--data-dir=${dataDir}`],
  { cwd: tmpDir, stdio: ['pipe', 'pipe', 'pipe'] }
);

let stdout = '';
let stderr = '';
child.stdout.on('data', (chunk) => {
  stdout += chunk.toString('utf8');
});
child.stderr.on('data', (chunk) => {
  stderr += chunk.toString('utf8');
});

const requests = [
  {
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'smoke', version: '1.0' } },
  },
  { jsonrpc: '2.0', method: 'notifications/initialized' },
  { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
  { jsonrpc: '2.0', id: 3, method: 'resources/list', params: {} },
  { jsonrpc: '2.0', id: 4, method: 'resources/read', params: { uri: 'ui://archived-conversations/app.html' } },
  { jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'open', arguments: { tag: 'ci', project: 'proj-alpha-001' } } },
  { jsonrpc: '2.0', id: 6, method: 'tools/call', params: { name: 'snapshot', arguments: {} } },
];

for (const req of requests) {
  child.stdin.write(JSON.stringify(req) + '\n');
}

const exitPromise = new Promise((resolve) => child.once('exit', resolve));
await new Promise((resolve) => setTimeout(resolve, 1000));
child.kill();
await exitPromise;
try {
  fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
} catch {}

assert.equal(stderr.trim(), '', `Unexpected stderr: ${stderr}`);
const responses = new Map(
  stdout
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => JSON.parse(line))
    .map((msg) => [msg.id, msg])
);

const tools = responses.get(2)?.result?.tools || [];
assert.equal(tools.length, 2, 'Expected 2 MCP tools');
const openTool = tools.find((t) => t.name === 'open');
assert.ok(openTool, 'Expected open tool');
assert.equal(openTool._meta?.ui?.resourceUri, 'ui://archived-conversations/app.html');
assert.equal(openTool._meta?.['com.google.antigravity/ui']?.entrypoints?.length, 2);

const htmlContent = responses.get(4)?.result?.contents?.[0];
assert.equal(htmlContent?.mimeType, 'text/html;profile=mcp-app');
assert.ok(htmlContent?.text?.includes('<!DOCTYPE html>'), 'Expected full HTML');

const openRes = responses.get(5)?.result?.structuredContent;
assert.equal(openRes?.archivedCount, 2);
assert.equal(openRes?.initialTag, 'ci');
assert.equal(openRes?.initialProject, 'proj-alpha-001');
assert.equal(openRes?.tagStats?.tags?.length, 3);
assert.equal(openRes?.tagStats?.pinnedCount, 1);
assert.equal(openRes?.tagStats?.starredCount, 1);
assert.equal(openRes?.projectStats?.length, 2);
assert.equal(openRes?.projectStats?.[0]?.id, 'proj-alpha-001');
assert.equal(openRes?.projectStats?.[1]?.isOutside, true);

const snapRes = responses.get(6)?.result?.structuredContent;
assert.equal(snapRes?.archivedCount, 2);

console.log('SMOKE TEST PASSED (standalone zero-node_modules execution verified)');
