import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps';

const I18N = {
  zh: {
    appTitle: '已归档对话',
    reloadCache: '刷新缓存',
    syncLatest: '同步最新',
    syncing: '同步中…',
    exportMd: '导出 MD',
    searchPlaceholder: '搜索标题、摘要、标签、项目或 ID…',
    clearSearch: '清空搜索',
    sortNewest: '最近更新',
    sortOldest: '最早更新',
    sortTitle: '按标题排序',
    allProjects: (n) => `全部项目 (${n})`,
    outsideProject: '项目外对话',
    projectPrefix: (shortId) => `项目 ${shortId}`,
    selectAll: '全选',
    selectedCount: (n) => `已选 ${n} 条`,
    batchRestore: '批量取消归档',
    batchRestoring: '批量恢复中…',
    clearSelection: '清空选择',
    globalBanner:
      '当前为侧边栏浏览模式，可随时搜索、按标签/项目筛选和复制指令；在任意对话右侧栏打开「Archived」或发送「打开已归档对话面板」支持一键同步、打标签与恢复。',
    tagFilterAll: '全部',
    tagFilterPinned: '已置顶',
    tagFilterStarred: '已星标',
    tagFilterUntagged: '无标签',
    tagActiveHint: (label, shown, total) => `当前筛选：${label}（显示 ${shown} / ${total} 条）`,
    resetFilters: '清除筛选',
    loading: '正在加载已归档对话…',
    cacheError: '读取缓存出错',
    noCacheTitle: '还没有同步过归档缓存',
    noCacheDesc:
      '在任意对话里发送「打开已归档对话面板」，助手会自动同步最新数据并写入本地缓存。',
    emptyTitle: '当前没有已归档对话',
    emptyDesc: '所有对话目前都显示在主列表中。',
    noMatchTitle: '没有匹配的已归档对话',
    noMatchDesc: (n) => `换个关键词、标签或项目试试，或清除筛选查看全部 ${n} 条记录。`,
    syncMeta: (dt, rel, total) => `上次同步：${dt}（${rel}） | 总对话 ${total} 条`,
    staleHint: '（缓存距今较久，可点同步）',
    notSynced: '尚未同步本地对话列表',
    unknownTime: '未知时间',
    justNow: '刚刚',
    minsAgo: (m) => `${m} 分钟前`,
    hoursAgo: (h) => `${h} 小时前`,
    daysAgo: (d) => `${d} 天前`,
    pinned: '置顶',
    starred: '星标',
    restore: '恢复',
    restoring: '恢复中…',
    restoreTitle: '取消归档并恢复回左侧主列表',
    openLink: '打开链接',
    openingLink: '发送中…',
    openLinkTitle: '在当前对话中发送可点击的直达链接',
    editTags: '标签',
    savingTags: '保存中…',
    editTagsTitle: '为这条对话添加或修改标签',
    copyCmd: '复制恢复指令',
    copyCmdTitle: '复制恢复指令，粘贴到任意对话即可取消归档',
    expand: '详情',
    collapse: '收起',
    convId: '对话 ID',
    projectLabel: '所属项目',
    copy: '复制',
    createdAt: '创建时间',
    updatedAt: '更新时间',
    autoSummary: '自动摘要',
    tagsLabel: '标签',
    noTags: '无',
    tagEditorPlaceholder: '输入标签后按回车或点添加（支持逗号分隔）',
    addTagBtn: '添加',
    saveTagsBtn: '保存标签',
    copyTagCmdBtn: '复制打标指令',
    cancelBtn: '取消',
    quickTagsLabel: '常用标签：',
    tagNeedAtLeastOne: '请先添加至少 1 个标签再保存',
    toastTagSent: (tags) => `已发送标签更新请求：${tags.map((x) => `#${x}`).join(' ')}`,
    toastTagCopied: '已复制打标指令，粘贴到任意对话发送即可',
    toastReloaded: (n) => `已读取缓存（${n} 条）`,
    toastReloadErr: (e) => `读取缓存失败：${e}`,
    toastGlobalOnly: '当前为侧边栏全局视图，请在对话右侧栏使用一键操作',
    toastRejected: '发送操作请求被拒绝',
    toastSendErr: (e) => `发送失败：${e}`,
    toastCopiedId: '已复制对话 ID',
    toastCopiedCmd: '已复制恢复指令，粘贴到任意对话发送即可',
    toastCopiedMd: (n) => `已复制 ${n} 条记录为 Markdown`,
    toastCopyFail: '复制失败，请手动选中复制',
    toastSyncSent: '已请求同步最新归档列表…',
    toastRestoreSent: (title) => `已发送恢复请求：${title}`,
    toastBatchSent: (n) => `已发送批量恢复请求（${n} 条）…`,
    toastLinkSent: '已请求在聊天中生成直达链接',
    toastNoExport: '当前没有可导出的对话',
    selectThis: '选择此对话',
    clickToFilterTag: (t) => `点击按标签「${t}」筛选`,
    clickToFilterProject: (p) => `点击按项目「${p}」筛选`,
    langToggle: 'EN',
  },
  en: {
    appTitle: 'Archived Conversations',
    reloadCache: 'Reload Cache',
    syncLatest: 'Sync Latest',
    syncing: 'Syncing…',
    exportMd: 'Copy MD',
    searchPlaceholder: 'Search title, summary, tags, project, or ID…',
    clearSearch: 'Clear search',
    sortNewest: 'Recently Updated',
    sortOldest: 'Oldest Updated',
    sortTitle: 'Title A–Z',
    allProjects: (n) => `All Projects (${n})`,
    outsideProject: 'Outside of Project',
    projectPrefix: (shortId) => `Project ${shortId}`,
    selectAll: 'Select all',
    selectedCount: (n) => `${n} selected`,
    batchRestore: 'Unarchive Selected',
    batchRestoring: 'Unarchiving…',
    clearSelection: 'Clear',
    globalBanner:
      'Sidebar read-only view: search, filter by tags or project, or copy commands anytime. Open "Archived" in any chat side pane for one-click sync, tagging, and restore.',
    tagFilterAll: 'All',
    tagFilterPinned: 'Pinned',
    tagFilterStarred: 'Starred',
    tagFilterUntagged: 'Untagged',
    tagActiveHint: (label, shown, total) => `Filter: ${label} (${shown} of ${total})`,
    resetFilters: 'Reset',
    loading: 'Loading archived conversations…',
    cacheError: 'Failed to read cache',
    noCacheTitle: 'Cache not synced yet',
    noCacheDesc:
      'Ask the assistant to "Open the archived conversations panel" in any chat to sync your archived list.',
    emptyTitle: 'No archived conversations',
    emptyDesc: 'All of your conversations are currently active in the main list.',
    noMatchTitle: 'No matching conversations',
    noMatchDesc: (n) => `Try a different keyword, tag, or project, or reset filters to view all ${n} items.`,
    syncMeta: (dt, rel, total) => `Last synced: ${dt} (${rel}) | ${total} total chats`,
    staleHint: ' (may be stale)',
    notSynced: 'Not synced yet',
    unknownTime: 'Unknown',
    justNow: 'just now',
    minsAgo: (m) => `${m}m ago`,
    hoursAgo: (h) => `${h}h ago`,
    daysAgo: (d) => `${d}d ago`,
    pinned: 'Pinned',
    starred: 'Starred',
    restore: 'Unarchive',
    restoring: 'Unarchiving…',
    restoreTitle: 'Unarchive and restore to the main sidebar list',
    openLink: 'Open Link',
    openingLink: 'Sending…',
    openLinkTitle: 'Post a clickable conversation link in the current chat',
    editTags: 'Tags',
    savingTags: 'Saving…',
    editTagsTitle: 'Add or edit tags on this conversation',
    copyCmd: 'Copy Restore Cmd',
    copyCmdTitle: 'Copy restore prompt to paste into any conversation',
    expand: 'Details',
    collapse: 'Hide',
    convId: 'Conversation ID',
    projectLabel: 'Project',
    copy: 'Copy',
    createdAt: 'Created',
    updatedAt: 'Updated',
    autoSummary: 'Summary',
    tagsLabel: 'Tags',
    noTags: 'None',
    tagEditorPlaceholder: 'Type tags and press Enter (comma-separated)',
    addTagBtn: 'Add',
    saveTagsBtn: 'Save Tags',
    copyTagCmdBtn: 'Copy Tag Cmd',
    cancelBtn: 'Cancel',
    quickTagsLabel: 'Quick add:',
    tagNeedAtLeastOne: 'Add at least 1 tag before saving',
    toastTagSent: (tags) => `Requested tag update: ${tags.map((x) => `#${x}`).join(' ')}`,
    toastTagCopied: 'Tag command copied — paste into any chat',
    toastReloaded: (n) => `Cache reloaded (${n} items)`,
    toastReloadErr: (e) => `Reload failed: ${e}`,
    toastGlobalOnly: 'Use the side pane inside a chat for one-click actions',
    toastRejected: 'Action request was rejected by host',
    toastSendErr: (e) => `Send failed: ${e}`,
    toastCopiedId: 'Conversation ID copied',
    toastCopiedCmd: 'Restore prompt copied — paste into any chat',
    toastCopiedMd: (n) => `Copied ${n} conversation(s) as Markdown`,
    toastCopyFail: 'Copy failed — please copy manually',
    toastSyncSent: 'Requested live sync…',
    toastRestoreSent: (title) => `Requested unarchive: ${title}`,
    toastBatchSent: (n) => `Requested batch unarchive (${n})…`,
    toastLinkSent: 'Requested clickable link in chat',
    toastNoExport: 'Nothing to export',
    selectThis: 'Select conversation',
    clickToFilterTag: (t) => `Filter by tag "${t}"`,
    clickToFilterProject: (p) => `Filter by project "${p}"`,
    langToggle: '中文',
  },
};

function detectInitialLang(locale) {
  const raw = String(locale || navigator.language || 'en').toLowerCase();
  return raw.startsWith('zh') ? 'zh' : 'en';
}

function normalizeProjectKey(projectId) {
  const raw = String(projectId || '').trim();
  if (!raw || raw === 'outside-of-project') return 'outside-of-project';
  return raw;
}

const state = {
  lang: detectInitialLang(),
  langManual: false,
  conversations: [],
  tagStats: { tags: [], pinnedCount: 0, starredCount: 0, untaggedCount: 0 },
  projectStats: [],
  syncedAt: null,
  totalConversations: 0,
  cacheExists: false,
  error: null,
  query: '',
  activeTag: null,
  activeProject: null,
  sort: 'newest',
  selectedIds: new Set(),
  expandedIds: new Set(),
  editingTagId: null,
  tagDrafts: new Map(),
  canMessage: false,
  loading: true,
  busyAction: false,
  syncing: false,
  syncTimer: null,
  pendingIds: new Map(),
  pendingTimers: new Map(),
  toastTimer: null,
};

const app = new App({ name: 'Archived Conversations', version: '1.2.1' }, {});

function t() {
  return I18N[state.lang] || I18N.en;
}

function el(id) {
  return document.getElementById(id);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatProjectName(projectId) {
  const key = normalizeProjectKey(projectId);
  if (key === 'outside-of-project') return t().outsideProject;
  const shortId = key.length > 14 ? key.slice(0, 8) : key;
  return t().projectPrefix(shortId);
}

function formatDateTime(iso) {
  if (!iso) return t().unknownTime;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatRelative(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
  if (diffSec < 60) return t().justNow;
  if (diffSec < 3600) return t().minsAgo(Math.floor(diffSec / 60));
  if (diffSec < 86400) return t().hoursAgo(Math.floor(diffSec / 3600));
  const days = Math.floor(diffSec / 86400);
  if (days < 30) return t().daysAgo(days);
  return formatDateTime(iso).slice(0, 10);
}

function showToast(msg, isError = false) {
  const toast = el('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = `toast show${isError ? ' error' : ''}`;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    toast.className = 'toast';
  }, 2600);
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return;
    }
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(successMsg);
  } catch {
    showToast(t().toastCopyFail, true);
  }
}

function computeLocalTagStats(conversations) {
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

function computeLocalProjectStats(conversations) {
  const counts = new Map();
  for (const conv of conversations) {
    const key = normalizeProjectKey(conv.projectId);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([id, count]) => ({ id, count, isOutside: id === 'outside-of-project' }))
    .sort((a, b) => {
      if (a.isOutside !== b.isOutside) return a.isOutside ? 1 : -1;
      return b.count - a.count || a.id.localeCompare(b.id);
    });
}

function parseTagInput(raw) {
  return Array.from(
    new Set(
      String(raw || '')
        .split(/[,，\s]+/)
        .map((x) => x.trim().replace(/^#+/, ''))
        .filter(Boolean)
    )
  );
}

function markPending(ids, kind, timeoutMs = 20000) {
  for (const id of ids) {
    state.pendingIds.set(id, kind);
    clearTimeout(state.pendingTimers.get(id));
    state.pendingTimers.set(
      id,
      setTimeout(() => {
        state.pendingIds.delete(id);
        state.pendingTimers.delete(id);
        render();
      }, timeoutMs)
    );
  }
  render();
}

function clearAllPending() {
  for (const timer of state.pendingTimers.values()) clearTimeout(timer);
  state.pendingTimers.clear();
  state.pendingIds.clear();
  clearTimeout(state.syncTimer);
  state.syncTimer = null;
  state.syncing = false;
}

function isCacheStale(iso) {
  if (!iso) return true;
  const ts = new Date(iso).getTime();
  if (Number.isNaN(ts)) return false;
  return Date.now() - ts > 5 * 60 * 1000;
}

function applySnapshot(data) {
  if (!data || typeof data !== 'object') return;
  clearAllPending();
  state.conversations = Array.isArray(data.conversations) ? data.conversations : [];
  state.tagStats = data.tagStats || computeLocalTagStats(state.conversations);
  state.projectStats = Array.isArray(data.projectStats)
    ? data.projectStats
    : computeLocalProjectStats(state.conversations);
  state.syncedAt = data.syncedAt || null;
  state.totalConversations =
    typeof data.totalConversations === 'number'
      ? data.totalConversations
      : state.conversations.length;
  state.cacheExists = Boolean(data.cacheExists);
  state.error = data.error || null;

  if (typeof data.initialQuery === 'string' && data.initialQuery && !state.query) {
    state.query = data.initialQuery;
    const input = el('search-input');
    if (input) input.value = state.query;
  }
  if (typeof data.initialTag === 'string' && data.initialTag && !state.activeTag) {
    state.activeTag = data.initialTag;
  }
  if (typeof data.initialProject === 'string' && data.initialProject && !state.activeProject) {
    state.activeProject = normalizeProjectKey(data.initialProject);
  }

  const validIds = new Set(state.conversations.map((c) => c.id));
  for (const id of Array.from(state.selectedIds)) {
    if (!validIds.has(id)) state.selectedIds.delete(id);
  }
  if (state.editingTagId && !validIds.has(state.editingTagId)) {
    state.editingTagId = null;
  }
  state.loading = false;
  render();
}

function getFilteredConversations() {
  const q = state.query.trim().toLowerCase();
  let list = state.conversations;

  if (state.activeProject) {
    list = list.filter((c) => normalizeProjectKey(c.projectId) === state.activeProject);
  }

  if (state.activeTag === '__pinned__') {
    list = list.filter((c) => Boolean(c.pinned));
  } else if (state.activeTag === '__starred__') {
    list = list.filter((c) => Boolean(c.starred));
  } else if (state.activeTag === '__untagged__') {
    list = list.filter((c) => !Array.isArray(c.tags) || c.tags.length === 0);
  } else if (state.activeTag) {
    const target = state.activeTag.toLowerCase();
    list = list.filter(
      (c) => Array.isArray(c.tags) && c.tags.some((tg) => String(tg).toLowerCase() === target)
    );
  }

  if (q) {
    list = list.filter((c) => {
      const hay = [
        c.title,
        c.summary,
        c.id,
        normalizeProjectKey(c.projectId),
        formatProjectName(c.projectId),
        ...(c.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }

  const sorted = [...list];
  if (state.sort === 'newest') {
    sorted.sort((a, b) => (b.updateTime || '').localeCompare(a.updateTime || ''));
  } else if (state.sort === 'oldest') {
    sorted.sort((a, b) => (a.updateTime || '').localeCompare(b.updateTime || ''));
  } else if (state.sort === 'title') {
    sorted.sort((a, b) => (a.title || '').localeCompare(b.title || '', state.lang === 'zh' ? 'zh-CN' : 'en'));
  }
  return sorted;
}

function getActiveTagLabel() {
  if (!state.activeTag) return '';
  if (state.activeTag === '__pinned__') return t().tagFilterPinned;
  if (state.activeTag === '__starred__') return t().tagFilterStarred;
  if (state.activeTag === '__untagged__') return t().tagFilterUntagged;
  return `#${state.activeTag}`;
}

async function reloadFromCache() {
  state.busyAction = true;
  renderStaticChrome();
  try {
    const res = await app.callServerTool({
      name: 'snapshot',
      arguments: {},
    });
    if (res?.structuredContent) {
      applySnapshot(res.structuredContent);
      showToast(t().toastReloaded(state.conversations.length));
    }
  } catch (err) {
    showToast(t().toastReloadErr(err?.message || err), true);
  } finally {
    state.busyAction = false;
    renderStaticChrome();
  }
}

async function sendActionMessage(text, feedback) {
  if (!state.canMessage) {
    showToast(t().toastGlobalOnly, true);
    return;
  }
  try {
    const res = await app.sendMessage({
      role: 'user',
      content: [{ type: 'text', text }],
    });
    if (res?.isError) {
      showToast(t().toastRejected, true);
    } else {
      showToast(feedback);
    }
  } catch (err) {
    showToast(t().toastSendErr(err?.message || err), true);
  }
}

function exportFilteredMarkdown() {
  const list = getFilteredConversations();
  if (list.length === 0) {
    showToast(t().toastNoExport, true);
    return;
  }
  const lines = [
    `# ${t().appTitle} (${list.length})`,
    '',
    ...list.map((c, idx) => {
      const tagStr = (c.tags || []).length > 0 ? ` [${c.tags.map((tg) => `#${tg}`).join(' ')}]` : '';
      return `${idx + 1}. [${c.title}](conversation://${c.id}) (${formatDateTime(c.updateTime)})${tagStr}`;
    }),
  ];
  copyText(lines.join('\n'), t().toastCopiedMd(list.length));
}

function renderProjectSelect() {
  const sel = el('project-select');
  if (!sel) return;
  const projects = state.projectStats || [];
  if (state.loading || !state.cacheExists || projects.length <= 1) {
    sel.style.display = 'none';
    return;
  }
  sel.style.display = 'inline-block';
  const optionsHtml = [
    `<option value="">${escapeHtml(t().allProjects(state.conversations.length))}</option>`,
    ...projects.map((p) => {
      const label = `${formatProjectName(p.id)} (${p.count})`;
      const selected = state.activeProject === p.id ? ' selected' : '';
      return `<option value="${escapeHtml(p.id)}"${selected}>${escapeHtml(label)}</option>`;
    }),
  ];
  sel.innerHTML = optionsHtml.join('');
}

function renderStaticChrome() {
  const s = t();
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';

  const titleEl = el('app-title');
  if (titleEl) titleEl.textContent = s.appTitle;

  const reloadBtn = el('btn-reload');
  if (reloadBtn) {
    reloadBtn.textContent = s.reloadCache;
    reloadBtn.disabled = state.busyAction;
  }

  const syncBtn = el('btn-sync');
  if (syncBtn) {
    syncBtn.textContent = state.syncing ? s.syncing : s.syncLatest;
    syncBtn.style.display = state.canMessage ? 'inline-flex' : 'none';
    syncBtn.disabled = state.busyAction || state.syncing;
  }

  const exportBtn = el('btn-export');
  if (exportBtn) exportBtn.textContent = s.exportMd;

  const langBtn = el('btn-lang');
  if (langBtn) langBtn.textContent = s.langToggle;

  const globalBanner = el('global-banner');
  if (globalBanner) {
    globalBanner.style.display = state.canMessage ? 'none' : 'flex';
    const span = globalBanner.querySelector('span');
    if (span) span.textContent = s.globalBanner;
  }

  const searchInput = el('search-input');
  if (searchInput) searchInput.placeholder = s.searchPlaceholder;

  const clearBtn = el('btn-clear-search');
  if (clearBtn) {
    clearBtn.title = s.clearSearch;
    clearBtn.setAttribute('aria-label', s.clearSearch);
  }

  const sortSelect = el('sort-select');
  if (sortSelect && sortSelect.options.length >= 3) {
    sortSelect.options[0].textContent = s.sortNewest;
    sortSelect.options[1].textContent = s.sortOldest;
    sortSelect.options[2].textContent = s.sortTitle;
  }

  renderProjectSelect();

  const selectAllWrap = el('select-all-wrap');
  if (selectAllWrap) {
    selectAllWrap.style.display = state.canMessage ? 'inline-flex' : 'none';
    const labelSpan = selectAllWrap.querySelector('span');
    if (labelSpan) labelSpan.textContent = s.selectAll;
  }

  const batchRestoreBtn = el('btn-batch-unarchive');
  if (batchRestoreBtn) {
    const anySelectedPending = Array.from(state.selectedIds).some((id) => state.pendingIds.has(id));
    batchRestoreBtn.textContent = anySelectedPending ? s.batchRestoring : s.batchRestore;
    batchRestoreBtn.disabled = anySelectedPending;
  }
  const batchClearBtn = el('btn-batch-clear');
  if (batchClearBtn) batchClearBtn.textContent = s.clearSelection;
}

function renderTagBar() {
  const bar = el('tag-bar');
  if (!bar) return;

  if (state.loading || !state.cacheExists || state.conversations.length === 0) {
    bar.style.display = 'none';
    return;
  }

  const s = t();
  const stats = state.tagStats || computeLocalTagStats(state.conversations);
  const chips = [
    { key: null, label: s.tagFilterAll, count: state.conversations.length },
  ];

  if (stats.pinnedCount > 0) {
    chips.push({ key: '__pinned__', label: s.tagFilterPinned, count: stats.pinnedCount });
  }
  if (stats.starredCount > 0) {
    chips.push({ key: '__starred__', label: s.tagFilterStarred, count: stats.starredCount });
  }

  for (const tag of stats.tags || []) {
    chips.push({ key: tag.name, label: `#${tag.name}`, count: tag.count });
  }

  if ((stats.tags || []).length > 0 && stats.untaggedCount > 0) {
    chips.push({
      key: '__untagged__',
      label: s.tagFilterUntagged,
      count: stats.untaggedCount,
    });
  }

  if (chips.length <= 1) {
    bar.style.display = 'none';
    return;
  }

  bar.style.display = 'flex';
  bar.innerHTML = chips
    .map((chip) => {
      const isActive =
        chip.key === null
          ? state.activeTag === null
          : String(state.activeTag || '').toLowerCase() === String(chip.key).toLowerCase();
      const val = chip.key === null ? '' : escapeHtml(chip.key);
      return `<button type="button" class="chip${isActive ? ' active' : ''}" data-tag="${val}">
        <span class="chip-label">${escapeHtml(chip.label)}</span>
        <span class="chip-count">${chip.count}</span>
      </button>`;
    })
    .join('');
}

function renderTagEditorHtml(conv) {
  const s = t();
  const draft = state.tagDrafts.get(conv.id) || [...(conv.tags || [])];
  const existingSuggestions = (state.tagStats?.tags || [])
    .map((x) => x.name)
    .filter((name) => !draft.some((d) => d.toLowerCase() === name.toLowerCase()))
    .slice(0, 6);

  const draftChips = draft.length
    ? draft
        .map(
          (tg) =>
            `<span class="edit-chip">#${escapeHtml(tg)}<button type="button" class="edit-chip-rm" data-action="rm-draft-tag" data-id="${escapeHtml(conv.id)}" data-tag="${escapeHtml(tg)}" aria-label="Remove">×</button></span>`
        )
        .join('')
    : `<span class="edit-empty">${escapeHtml(s.noTags)}</span>`;

  const suggestHtml = existingSuggestions.length
    ? `<div class="tag-suggestions">
         <span class="suggest-label">${escapeHtml(s.quickTagsLabel)}</span>
         ${existingSuggestions
           .map(
             (tg) =>
               `<button type="button" class="tag clickable" data-action="pick-draft-tag" data-id="${escapeHtml(conv.id)}" data-tag="${escapeHtml(tg)}">+ #${escapeHtml(tg)}</button>`
           )
           .join('')}
       </div>`
    : '';

  return `
    <div class="tag-editor" data-id="${escapeHtml(conv.id)}">
      <div class="edit-chips">${draftChips}</div>
      <div class="edit-input-row">
        <input type="text" class="tag-input" data-id="${escapeHtml(conv.id)}" placeholder="${escapeHtml(s.tagEditorPlaceholder)}" autocomplete="off" />
        <button type="button" class="btn sm" data-action="add-draft-tag" data-id="${escapeHtml(conv.id)}">${escapeHtml(s.addTagBtn)}</button>
      </div>
      ${suggestHtml}
      <div class="edit-footer">
        <button type="button" class="btn primary sm" data-action="save-tags" data-id="${escapeHtml(conv.id)}">${escapeHtml(state.canMessage ? s.saveTagsBtn : s.copyTagCmdBtn)}</button>
        <button type="button" class="btn ghost sm" data-action="cancel-tags" data-id="${escapeHtml(conv.id)}">${escapeHtml(s.cancelBtn)}</button>
      </div>
    </div>`;
}

function render() {
  renderStaticChrome();
  const s = t();

  const countBadge = el('count-badge');
  if (countBadge) countBadge.textContent = String(state.conversations.length);

  const metaEl = el('sync-meta');
  if (metaEl) {
    if (state.syncedAt) {
      const base = s.syncMeta(
        formatDateTime(state.syncedAt),
        formatRelative(state.syncedAt),
        state.totalConversations
      );
      metaEl.textContent = isCacheStale(state.syncedAt) ? `${base}${s.staleHint}` : base;
    } else {
      metaEl.textContent = s.notSynced;
    }
  }

  renderTagBar();

  const filtered = getFilteredConversations();

  const clearBtn = el('btn-clear-search');
  if (clearBtn) clearBtn.style.display = state.query ? 'inline-flex' : 'none';

  const filterStatus = el('filter-status');
  if (filterStatus) {
    if (state.activeProject || state.activeTag || state.query.trim()) {
      const parts = [];
      if (state.activeProject) parts.push(formatProjectName(state.activeProject));
      if (state.activeTag) parts.push(getActiveTagLabel());
      if (state.query.trim()) parts.push(`"${state.query.trim()}"`);
      filterStatus.style.display = 'flex';
      filterStatus.innerHTML = `
        <span>${escapeHtml(s.tagActiveHint(parts.join(' + '), filtered.length, state.conversations.length))}</span>
        <button type="button" class="btn ghost xs" id="btn-reset-filters">${escapeHtml(s.resetFilters)}</button>
      `;
    } else {
      filterStatus.style.display = 'none';
    }
  }

  const selectAllCb = el('select-all-cb');
  if (selectAllCb) {
    const visibleSelected = filtered.filter((c) => state.selectedIds.has(c.id)).length;
    selectAllCb.checked = filtered.length > 0 && visibleSelected === filtered.length;
    selectAllCb.indeterminate = visibleSelected > 0 && visibleSelected < filtered.length;
  }

  const batchBar = el('batch-bar');
  const batchCount = el('batch-count');
  if (batchBar && batchCount) {
    const n = state.selectedIds.size;
    batchBar.style.display = state.canMessage && n > 0 ? 'flex' : 'none';
    batchCount.textContent = s.selectedCount(n);
  }

  const container = el('list-container');
  if (!container) return;

  if (state.loading) {
    container.innerHTML = `<div class="empty-state"><div class="empty-title">${escapeHtml(s.loading)}</div></div>`;
    return;
  }

  if (state.error) {
    container.innerHTML = `<div class="empty-state"><div class="empty-title">${escapeHtml(s.cacheError)}</div><div class="empty-desc">${escapeHtml(state.error)}</div></div>`;
    return;
  }

  if (!state.cacheExists) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-title">${escapeHtml(s.noCacheTitle)}</div>
        <div class="empty-desc">${escapeHtml(s.noCacheDesc)}</div>
      </div>`;
    return;
  }

  if (state.conversations.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-title">${escapeHtml(s.emptyTitle)}</div>
        <div class="empty-desc">${escapeHtml(s.emptyDesc)}</div>
      </div>`;
    return;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-title">${escapeHtml(s.noMatchTitle)}</div>
        <div class="empty-desc">${escapeHtml(s.noMatchDesc(state.conversations.length))}</div>
      </div>`;
    return;
  }

  const showProjectBadges = (state.projectStats || []).length > 1;

  container.innerHTML = filtered
    .map((c) => {
      const checked = state.selectedIds.has(c.id);
      const expanded = state.expandedIds.has(c.id);
      const editingTags = state.editingTagId === c.id;
      const pendingKind = state.pendingIds.get(c.id) || null;
      const isPending = Boolean(pendingKind);
      const projKey = normalizeProjectKey(c.projectId);
      const projName = formatProjectName(projKey);

      const projectBadgeHtml = showProjectBadges
        ? `<button type="button" class="tag project clickable${state.activeProject === projKey ? ' active' : ''}" data-action="filter-project" data-project="${escapeHtml(projKey)}" title="${escapeHtml(s.clickToFilterProject(projName))}">${escapeHtml(projName)}</button>`
        : '';

      const tagsHtml = (c.tags || [])
        .map((tg) => {
          const activeTag =
            state.activeTag && String(state.activeTag).toLowerCase() === String(tg).toLowerCase();
          return `<button type="button" class="tag clickable${activeTag ? ' active' : ''}" data-action="filter-tag" data-tag="${escapeHtml(tg)}" title="${escapeHtml(s.clickToFilterTag(tg))}">#${escapeHtml(tg)}</button>`;
        })
        .join('');

      const badgesHtml = [
        projectBadgeHtml,
        c.pinned
          ? `<button type="button" class="tag accent clickable" data-action="filter-tag" data-tag="__pinned__">${escapeHtml(s.pinned)}</button>`
          : '',
        c.starred
          ? `<button type="button" class="tag accent clickable" data-action="filter-tag" data-tag="__starred__">${escapeHtml(s.starred)}</button>`
          : '',
        tagsHtml,
      ].join('');

      const showSummary = c.summary && c.summary !== c.title;

      return `
        <article class="card${checked ? ' selected' : ''}${isPending ? ' pending' : ''}" data-id="${escapeHtml(c.id)}">
          <div class="card-main">
            ${
              state.canMessage
                ? `<label class="checkbox-cell" title="${escapeHtml(s.selectThis)}">
                     <input type="checkbox" class="row-cb" data-id="${escapeHtml(c.id)}" ${checked ? 'checked' : ''} ${isPending ? 'disabled' : ''} />
                   </label>`
                : ''
            }
            <div class="card-body">
              <div class="card-top">
                <h3 class="card-title" title="${escapeHtml(c.title)}">${escapeHtml(c.title)}</h3>
                <span class="card-time" title="${escapeHtml(formatDateTime(c.updateTime))}">${escapeHtml(formatRelative(c.updateTime))}</span>
              </div>
              ${showSummary ? `<p class="card-summary">${escapeHtml(c.summary)}</p>` : ''}
              <div class="card-footer">
                <div class="card-meta">
                  <span class="time-exact">${escapeHtml(formatDateTime(c.updateTime))}</span>
                  ${badgesHtml}
                </div>
                <div class="card-actions">
                  <button class="btn sm${editingTags ? ' primary' : ''}" data-action="edit-tags" data-id="${escapeHtml(c.id)}" title="${escapeHtml(s.editTagsTitle)}" ${isPending ? 'disabled' : ''}>${escapeHtml(pendingKind === 'tag' ? s.savingTags : s.editTags)}</button>
                  ${
                    state.canMessage
                      ? `<button class="btn primary sm" data-action="unarchive" data-id="${escapeHtml(c.id)}" title="${escapeHtml(s.restoreTitle)}" ${isPending ? 'disabled' : ''}>${escapeHtml(pendingKind === 'unarchive' ? s.restoring : s.restore)}</button>
                         <button class="btn sm" data-action="open-link" data-id="${escapeHtml(c.id)}" title="${escapeHtml(s.openLinkTitle)}" ${isPending ? 'disabled' : ''}>${escapeHtml(pendingKind === 'link' ? s.openingLink : s.openLink)}</button>`
                      : `<button class="btn sm" data-action="copy-cmd" data-id="${escapeHtml(c.id)}" title="${escapeHtml(s.copyCmdTitle)}">${escapeHtml(s.copyCmd)}</button>`
                  }
                  <button class="btn ghost sm" data-action="toggle-detail" data-id="${escapeHtml(c.id)}">${escapeHtml(expanded ? s.collapse : s.expand)}</button>
                </div>
              </div>
            </div>
          </div>
          ${editingTags ? renderTagEditorHtml(c) : ''}
          ${
            expanded
              ? `<div class="card-detail">
                   <div class="detail-row"><span class="detail-label">${escapeHtml(s.convId)}</span><code class="detail-code">${escapeHtml(c.id)}</code><button class="btn ghost xs" data-action="copy-id" data-id="${escapeHtml(c.id)}">${escapeHtml(s.copy)}</button></div>
                   <div class="detail-row"><span class="detail-label">${escapeHtml(s.projectLabel)}</span><code class="detail-code">${escapeHtml(projKey)}</code></div>
                   <div class="detail-row"><span class="detail-label">${escapeHtml(s.createdAt)}</span><span>${escapeHtml(formatDateTime(c.createTime))}</span></div>
                   <div class="detail-row"><span class="detail-label">${escapeHtml(s.updatedAt)}</span><span>${escapeHtml(formatDateTime(c.updateTime))}</span></div>
                   <div class="detail-row"><span class="detail-label">${escapeHtml(s.tagsLabel)}</span><span>${(c.tags || []).length ? escapeHtml(c.tags.map((tg) => `#${tg}`).join(', ')) : escapeHtml(s.noTags)}</span></div>
                   ${c.summary ? `<div class="detail-row"><span class="detail-label">${escapeHtml(s.autoSummary)}</span><span>${escapeHtml(c.summary)}</span></div>` : ''}
                 </div>`
              : ''
          }
        </article>`;
    })
    .join('');
}

function addTagsToDraft(id, rawValue) {
  const newTags = parseTagInput(rawValue);
  if (newTags.length === 0) return;
  const current = state.tagDrafts.get(id) || [];
  const merged = [...current];
  for (const tg of newTags) {
    if (!merged.some((x) => x.toLowerCase() === tg.toLowerCase())) {
      merged.push(tg);
    }
  }
  state.tagDrafts.set(id, merged);
}

function bindEvents() {
  const searchInput = el('search-input');
  searchInput?.addEventListener('input', (e) => {
    state.query = e.target.value;
    render();
  });

  el('btn-clear-search')?.addEventListener('click', () => {
    state.query = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    render();
  });

  el('project-select')?.addEventListener('change', (e) => {
    state.activeProject = e.target.value || null;
    render();
  });

  el('sort-select')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    render();
  });

  el('btn-reload')?.addEventListener('click', () => {
    reloadFromCache();
  });

  el('btn-export')?.addEventListener('click', () => {
    exportFilteredMarkdown();
  });

  el('btn-lang')?.addEventListener('click', () => {
    state.langManual = true;
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    render();
  });

  el('btn-sync')?.addEventListener('click', () => {
    if (state.syncing) return;
    state.syncing = true;
    clearTimeout(state.syncTimer);
    state.syncTimer = setTimeout(() => {
      state.syncing = false;
      renderStaticChrome();
    }, 20000);
    renderStaticChrome();
    sendActionMessage(
      '[archived-conversations:sync] Sync the latest archived conversations list and refresh the panel.',
      t().toastSyncSent
    );
  });

  el('tag-bar')?.addEventListener('click', (e) => {
    const chip = e.target.closest('button[data-tag]');
    if (!chip) return;
    const tagVal = chip.dataset.tag || null;
    state.activeTag = tagVal && state.activeTag === tagVal ? null : tagVal;
    render();
  });

  el('filter-status')?.addEventListener('click', (e) => {
    if (e.target.closest('#btn-reset-filters')) {
      state.activeTag = null;
      state.activeProject = null;
      state.query = '';
      if (searchInput) searchInput.value = '';
      render();
    }
  });

  el('select-all-cb')?.addEventListener('change', (e) => {
    const filtered = getFilteredConversations();
    if (e.target.checked) {
      filtered.forEach((c) => state.selectedIds.add(c.id));
    } else {
      filtered.forEach((c) => state.selectedIds.delete(c.id));
    }
    render();
  });

  el('btn-batch-unarchive')?.addEventListener('click', () => {
    const ids = Array.from(state.selectedIds).filter((id) => !state.pendingIds.has(id));
    if (ids.length === 0) return;
    markPending(ids, 'unarchive');
    sendActionMessage(
      `[archived-conversations:unarchive] ${ids.join(' ')}\nUnarchive these ${ids.length} conversations and refresh the panel.`,
      t().toastBatchSent(ids.length)
    );
  });

  el('btn-batch-clear')?.addEventListener('click', () => {
    state.selectedIds.clear();
    render();
  });

  el('list-container')?.addEventListener('change', (e) => {
    const cb = e.target.closest('.row-cb');
    if (!cb) return;
    const id = cb.dataset.id;
    if (cb.checked) state.selectedIds.add(id);
    else state.selectedIds.delete(id);
    render();
  });

  el('list-container')?.addEventListener('keydown', (e) => {
    const input = e.target.closest('.tag-input');
    if (!input) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      const id = input.dataset.id;
      addTagsToDraft(id, input.value);
      render();
      const nextInput = document.querySelector(`.tag-input[data-id="${CSS.escape(id)}"]`);
      if (nextInput) nextInput.focus();
    }
  });

  el('list-container')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'filter-tag') {
      const tagVal = btn.dataset.tag || null;
      state.activeTag = state.activeTag === tagVal ? null : tagVal;
      render();
      return;
    }

    if (action === 'filter-project') {
      const projVal = btn.dataset.project || null;
      state.activeProject = state.activeProject === projVal ? null : projVal;
      render();
      return;
    }

    const id = btn.dataset.id;
    const item = state.conversations.find((c) => c.id === id);
    if (!item) return;

    if (action === 'edit-tags') {
      if (state.editingTagId === id) {
        state.editingTagId = null;
      } else {
        state.editingTagId = id;
        state.tagDrafts.set(id, [...(item.tags || [])]);
      }
      render();
      if (state.editingTagId === id) {
        const input = document.querySelector(`.tag-input[data-id="${CSS.escape(id)}"]`);
        if (input) input.focus();
      }
    } else if (action === 'cancel-tags') {
      state.editingTagId = null;
      render();
    } else if (action === 'add-draft-tag') {
      const input = document.querySelector(`.tag-input[data-id="${CSS.escape(id)}"]`);
      if (input) addTagsToDraft(id, input.value);
      render();
      const nextInput = document.querySelector(`.tag-input[data-id="${CSS.escape(id)}"]`);
      if (nextInput) nextInput.focus();
    } else if (action === 'pick-draft-tag') {
      addTagsToDraft(id, btn.dataset.tag || '');
      render();
    } else if (action === 'rm-draft-tag') {
      const target = String(btn.dataset.tag || '').toLowerCase();
      const current = state.tagDrafts.get(id) || [];
      state.tagDrafts.set(
        id,
        current.filter((x) => x.toLowerCase() !== target)
      );
      render();
    } else if (action === 'save-tags') {
      const input = document.querySelector(`.tag-input[data-id="${CSS.escape(id)}"]`);
      if (input && input.value.trim()) addTagsToDraft(id, input.value);
      const finalTags = state.tagDrafts.get(id) || [];
      if (finalTags.length === 0) {
        showToast(t().tagNeedAtLeastOne, true);
        return;
      }
      const cmd = `[archived-conversations:tag] ${id} ${finalTags.join(',')}\nUpdate tags on conversation "${item.title}" and refresh the panel.`;
      state.editingTagId = null;
      if (state.canMessage) {
        if (state.pendingIds.has(id)) return;
        markPending([id], 'tag');
        sendActionMessage(cmd, t().toastTagSent(finalTags));
      } else {
        render();
        copyText(cmd, t().toastTagCopied);
      }
    } else if (action === 'toggle-detail') {
      if (state.expandedIds.has(id)) state.expandedIds.delete(id);
      else state.expandedIds.add(id);
      render();
    } else if (action === 'copy-id') {
      copyText(id, t().toastCopiedId);
    } else if (action === 'copy-cmd') {
      copyText(
        `[archived-conversations:unarchive] ${id}\nPlease unarchive conversation "${item.title}"`,
        t().toastCopiedCmd
      );
    } else if (action === 'unarchive') {
      if (state.pendingIds.has(id)) return;
      markPending([id], 'unarchive');
      sendActionMessage(
        `[archived-conversations:unarchive] ${id}\nUnarchive conversation "${item.title}" and refresh the panel.`,
        t().toastRestoreSent(item.title)
      );
    } else if (action === 'open-link') {
      if (state.pendingIds.has(id)) return;
      markPending([id], 'link', 8000);
      sendActionMessage(
        `[archived-conversations:open-link] ${id} | ${item.title}\nPost a clickable conversation link for this archived thread.`,
        t().toastLinkSent
      );
    }
  });
}

// Register handlers BEFORE connect()
app.ontoolinput = ({ arguments: args }) => {
  if (typeof args?.query === 'string' && args.query) {
    state.query = args.query;
    const input = el('search-input');
    if (input) input.value = state.query;
  }
  if (typeof args?.tag === 'string' && args.tag) {
    state.activeTag = args.tag;
  }
  if (typeof args?.project === 'string' && args.project) {
    state.activeProject = normalizeProjectKey(args.project);
  }
};

app.ontoolresult = (result) => {
  if (result?.structuredContent) {
    applySnapshot(result.structuredContent);
  }
};

app.onhostcontextchanged = (ctx) => {
  if (ctx?.theme) applyDocumentTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
  if (ctx?.locale && !state.langManual) {
    const nextLang = detectInitialLang(ctx.locale);
    if (nextLang !== state.lang) {
      state.lang = nextLang;
      render();
    }
  }
};

async function init() {
  bindEvents();
  render();
  await app.connect();

  const ctx = app.getHostContext();
  if (ctx?.theme) applyDocumentTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
  if (ctx?.locale && !state.langManual) {
    state.lang = detectInitialLang(ctx.locale);
  }

  const caps = app.getHostCapabilities();
  state.canMessage = Boolean(caps?.message);
  render();

  setTimeout(() => {
    if (state.loading) {
      reloadFromCache();
    }
  }, 350);
}

init().catch((err) => {
  state.loading = false;
  state.error = String(err?.message || err);
  render();
});
