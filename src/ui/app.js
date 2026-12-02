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
    exportMd: '导出 MD',
    searchPlaceholder: '搜索标题、摘要、标签或 ID…',
    clearSearch: '清空搜索',
    sortNewest: '最近更新',
    sortOldest: '最早更新',
    sortTitle: '按标题排序',
    selectAll: '全选',
    selectedCount: (n) => `已选 ${n} 条`,
    batchRestore: '批量取消归档',
    clearSelection: '清空选择',
    globalBanner:
      '当前为侧边栏浏览模式，可随时搜索、按标签筛选和复制恢复指令；在任意对话右侧栏打开「Archived」或发送「打开已归档对话面板」支持一键同步与恢复。',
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
    noMatchDesc: (n) => `换个关键词或标签试试，或清除筛选查看全部 ${n} 条记录。`,
    syncMeta: (dt, rel, total) => `上次同步：${dt}（${rel}） | 总对话 ${total} 条`,
    notSynced: '尚未同步本地对话列表',
    unknownTime: '未知时间',
    justNow: '刚刚',
    minsAgo: (m) => `${m} 分钟前`,
    hoursAgo: (h) => `${h} 小时前`,
    daysAgo: (d) => `${d} 天前`,
    pinned: '置顶',
    starred: '星标',
    restore: '恢复',
    restoreTitle: '取消归档并恢复回左侧主列表',
    openLink: '打开链接',
    openLinkTitle: '在当前对话中发送可点击的直达链接',
    copyCmd: '复制恢复指令',
    copyCmdTitle: '复制恢复指令，粘贴到任意对话即可取消归档',
    expand: '详情',
    collapse: '收起',
    convId: '对话 ID',
    copy: '复制',
    createdAt: '创建时间',
    updatedAt: '更新时间',
    autoSummary: '自动摘要',
    tagsLabel: '标签',
    noTags: '无',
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
    langToggle: 'EN',
  },
  en: {
    appTitle: 'Archived Conversations',
    reloadCache: 'Reload Cache',
    syncLatest: 'Sync Latest',
    exportMd: 'Copy MD',
    searchPlaceholder: 'Search title, summary, tags, or ID…',
    clearSearch: 'Clear search',
    sortNewest: 'Recently Updated',
    sortOldest: 'Oldest Updated',
    sortTitle: 'Title A–Z',
    selectAll: 'Select all',
    selectedCount: (n) => `${n} selected`,
    batchRestore: 'Unarchive Selected',
    clearSelection: 'Clear',
    globalBanner:
      'Sidebar read-only view: search, filter by tags, or copy restore prompts anytime. Open "Archived" in the side pane of any chat for one-click sync and restore.',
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
    noMatchDesc: (n) => `Try a different keyword or tag, or reset filters to view all ${n} archived items.`,
    syncMeta: (dt, rel, total) => `Last synced: ${dt} (${rel}) | ${total} total chats`,
    notSynced: 'Not synced yet',
    unknownTime: 'Unknown',
    justNow: 'just now',
    minsAgo: (m) => `${m}m ago`,
    hoursAgo: (h) => `${h}h ago`,
    daysAgo: (d) => `${d}d ago`,
    pinned: 'Pinned',
    starred: 'Starred',
    restore: 'Unarchive',
    restoreTitle: 'Unarchive and restore to the main sidebar list',
    openLink: 'Open Link',
    openLinkTitle: 'Post a clickable conversation link in the current chat',
    copyCmd: 'Copy Restore Cmd',
    copyCmdTitle: 'Copy restore prompt to paste into any conversation',
    expand: 'Details',
    collapse: 'Hide',
    convId: 'Conversation ID',
    copy: 'Copy',
    createdAt: 'Created',
    updatedAt: 'Updated',
    autoSummary: 'Summary',
    tagsLabel: 'Tags',
    noTags: 'None',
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
    langToggle: '中文',
  },
};

function detectInitialLang(locale) {
  const raw = String(locale || navigator.language || 'en').toLowerCase();
  return raw.startsWith('zh') ? 'zh' : 'en';
}

const state = {
  lang: detectInitialLang(),
  langManual: false,
  conversations: [],
  tagStats: { tags: [], pinnedCount: 0, starredCount: 0, untaggedCount: 0 },
  syncedAt: null,
  totalConversations: 0,
  cacheExists: false,
  error: null,
  query: '',
  // activeTag: null (all) | '__pinned__' | '__starred__' | '__untagged__' | '<tagName>'
  activeTag: null,
  sort: 'newest',
  selectedIds: new Set(),
  expandedIds: new Set(),
  canMessage: false,
  loading: true,
  busyAction: false,
  toastTimer: null,
};

const app = new App({ name: 'Archived Conversations', version: '1.1.0' }, {});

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

function applySnapshot(data) {
  if (!data || typeof data !== 'object') return;
  state.conversations = Array.isArray(data.conversations) ? data.conversations : [];
  state.tagStats = data.tagStats || computeLocalTagStats(state.conversations);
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

  // Drop selected IDs that are no longer archived
  const validIds = new Set(state.conversations.map((c) => c.id));
  for (const id of Array.from(state.selectedIds)) {
    if (!validIds.has(id)) state.selectedIds.delete(id);
  }
  state.loading = false;
  render();
}

function getFilteredConversations() {
  const q = state.query.trim().toLowerCase();
  let list = state.conversations;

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
      const hay = [c.title, c.summary, c.id, ...(c.tags || [])].join(' ').toLowerCase();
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
    syncBtn.textContent = s.syncLatest;
    syncBtn.style.display = state.canMessage ? 'inline-flex' : 'none';
    syncBtn.disabled = state.busyAction;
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

  const selectAllWrap = el('select-all-wrap');
  if (selectAllWrap) {
    selectAllWrap.style.display = state.canMessage ? 'inline-flex' : 'none';
    const labelSpan = selectAllWrap.querySelector('span');
    if (labelSpan) labelSpan.textContent = s.selectAll;
  }

  const batchRestoreBtn = el('btn-batch-unarchive');
  if (batchRestoreBtn) batchRestoreBtn.textContent = s.batchRestore;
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
    { key: null, label: s.tagFilterAll, count: state.conversations.length, kind: 'system' },
  ];

  if (stats.pinnedCount > 0) {
    chips.push({ key: '__pinned__', label: s.tagFilterPinned, count: stats.pinnedCount, kind: 'status' });
  }
  if (stats.starredCount > 0) {
    chips.push({ key: '__starred__', label: s.tagFilterStarred, count: stats.starredCount, kind: 'status' });
  }

  for (const tag of stats.tags || []) {
    chips.push({ key: tag.name, label: `#${tag.name}`, count: tag.count, kind: 'tag' });
  }

  // Show Untagged chip when there are custom tags so users can separate tagged vs untagged
  if ((stats.tags || []).length > 0 && stats.untaggedCount > 0) {
    chips.push({
      key: '__untagged__',
      label: s.tagFilterUntagged,
      count: stats.untaggedCount,
      kind: 'status',
    });
  }

  // Always show the bar if there are at least 2 chips (All + at least one tag/status)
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

function render() {
  renderStaticChrome();
  const s = t();

  const countBadge = el('count-badge');
  if (countBadge) countBadge.textContent = String(state.conversations.length);

  const metaEl = el('sync-meta');
  if (metaEl) {
    if (state.syncedAt) {
      metaEl.textContent = s.syncMeta(
        formatDateTime(state.syncedAt),
        formatRelative(state.syncedAt),
        state.totalConversations
      );
    } else {
      metaEl.textContent = s.notSynced;
    }
  }

  renderTagBar();

  const filtered = getFilteredConversations();

  const clearBtn = el('btn-clear-search');
  if (clearBtn) clearBtn.style.display = state.query ? 'inline-flex' : 'none';

  // Active filter summary strip
  const filterStatus = el('filter-status');
  if (filterStatus) {
    if (state.activeTag || state.query.trim()) {
      const parts = [];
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

  // Select all checkbox state
  const selectAllCb = el('select-all-cb');
  if (selectAllCb) {
    const visibleSelected = filtered.filter((c) => state.selectedIds.has(c.id)).length;
    selectAllCb.checked = filtered.length > 0 && visibleSelected === filtered.length;
    selectAllCb.indeterminate = visibleSelected > 0 && visibleSelected < filtered.length;
  }

  // Batch bar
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

  container.innerHTML = filtered
    .map((c) => {
      const checked = state.selectedIds.has(c.id);
      const expanded = state.expandedIds.has(c.id);
      const tagsHtml = (c.tags || [])
        .map((tg) => {
          const activeTag =
            state.activeTag && String(state.activeTag).toLowerCase() === String(tg).toLowerCase();
          return `<button type="button" class="tag clickable${activeTag ? ' active' : ''}" data-action="filter-tag" data-tag="${escapeHtml(tg)}" title="${escapeHtml(s.clickToFilterTag(tg))}">#${escapeHtml(tg)}</button>`;
        })
        .join('');
      const badgesHtml = [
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
        <article class="card${checked ? ' selected' : ''}" data-id="${escapeHtml(c.id)}">
          <div class="card-main">
            ${
              state.canMessage
                ? `<label class="checkbox-cell" title="${escapeHtml(s.selectThis)}">
                     <input type="checkbox" class="row-cb" data-id="${escapeHtml(c.id)}" ${checked ? 'checked' : ''} />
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
                  ${
                    state.canMessage
                      ? `<button class="btn primary sm" data-action="unarchive" data-id="${escapeHtml(c.id)}" title="${escapeHtml(s.restoreTitle)}">${escapeHtml(s.restore)}</button>
                         <button class="btn sm" data-action="open-link" data-id="${escapeHtml(c.id)}" title="${escapeHtml(s.openLinkTitle)}">${escapeHtml(s.openLink)}</button>`
                      : `<button class="btn sm" data-action="copy-cmd" data-id="${escapeHtml(c.id)}" title="${escapeHtml(s.copyCmdTitle)}">${escapeHtml(s.copyCmd)}</button>`
                  }
                  <button class="btn ghost sm" data-action="toggle-detail" data-id="${escapeHtml(c.id)}">${escapeHtml(expanded ? s.collapse : s.expand)}</button>
                </div>
              </div>
            </div>
          </div>
          ${
            expanded
              ? `<div class="card-detail">
                   <div class="detail-row"><span class="detail-label">${escapeHtml(s.convId)}</span><code class="detail-code">${escapeHtml(c.id)}</code><button class="btn ghost xs" data-action="copy-id" data-id="${escapeHtml(c.id)}">${escapeHtml(s.copy)}</button></div>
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
    const ids = Array.from(state.selectedIds);
    if (ids.length === 0) return;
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

    const id = btn.dataset.id;
    const item = state.conversations.find((c) => c.id === id);
    if (!item) return;

    if (action === 'toggle-detail') {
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
      sendActionMessage(
        `[archived-conversations:unarchive] ${id}\nUnarchive conversation "${item.title}" and refresh the panel.`,
        t().toastRestoreSent(item.title)
      );
    } else if (action === 'open-link') {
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
