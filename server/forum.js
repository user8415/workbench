'use strict';

// 系统论坛：纯文本帖子、评论、@ 提及、关联工单（多选）、管理员置顶/锁定/删除。
// 路由由 server/index.js 在全局 /api 鉴权中间件之后挂载。
module.exports = function registerForum(app, deps) {
  const {
    db,
    nowIso,
    isAdminReq,
    canRead,
    projectActive,
    templateById,
    ticketKeyLabel,
    parseJsonObject,
    parseStringArray,
    knownUsernames,
    displayNameFor,
    insertMessage,
    messageById,
    pushUserEvent,
    auditLog,
    STATUS_LABELS,
  } = deps;

  const CATEGORY_LABELS = { announcement: '公告', discuss: '讨论', help: '求助', share: '分享' };
  const FORUM_CATEGORY_KEYS = Object.keys(CATEGORY_LABELS);
  const MAX_LINKED_TICKETS = 10;
  const MENTION_RE = /@([A-Za-z0-9_][A-Za-z0-9_.-]{0,63})/g;

  db.exec(`
    CREATE TABLE IF NOT EXISTS forum_threads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      body TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'discuss',
      author TEXT NOT NULL,
      anonymous INTEGER NOT NULL DEFAULT 0,
      mentions TEXT NOT NULL DEFAULT '[]',
      pinned INTEGER NOT NULL DEFAULT 0,
      locked INTEGER NOT NULL DEFAULT 0,
      reply_count INTEGER NOT NULL DEFAULT 0,
      last_reply_at TEXT,
      last_reply_by TEXT NOT NULL DEFAULT '',
      last_reply_anonymous INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS forum_replies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      thread_id INTEGER NOT NULL,
      author TEXT NOT NULL,
      anonymous INTEGER NOT NULL DEFAULT 0,
      body TEXT NOT NULL DEFAULT '',
      mentions TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS forum_thread_tickets (
      thread_id INTEGER NOT NULL,
      ticket_id INTEGER NOT NULL,
      project_id INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      PRIMARY KEY (thread_id, ticket_id)
    );
    CREATE INDEX IF NOT EXISTS idx_forum_threads_created ON forum_threads(created_at DESC, id DESC);
    CREATE INDEX IF NOT EXISTS idx_forum_threads_reply ON forum_threads(last_reply_at DESC, id DESC);
    CREATE INDEX IF NOT EXISTS idx_forum_replies_thread ON forum_replies(thread_id, created_at ASC, id ASC);
    CREATE INDEX IF NOT EXISTS idx_forum_replies_author ON forum_replies(author, thread_id);
    CREATE INDEX IF NOT EXISTS idx_forum_thread_tickets_thread ON forum_thread_tickets(thread_id);
    CREATE INDEX IF NOT EXISTS idx_forum_thread_tickets_ticket ON forum_thread_tickets(ticket_id);
  `);
  const ensureColumn = (table, column, ddl) => {
    const columns = db.prepare(`PRAGMA table_info(${table})`).all();
    if (!columns.some((row) => row.name === column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${ddl}`);
  };
  ensureColumn('forum_threads', 'anonymous', 'anonymous INTEGER NOT NULL DEFAULT 0');
  ensureColumn('forum_threads', 'last_reply_anonymous', 'last_reply_anonymous INTEGER NOT NULL DEFAULT 0');
  ensureColumn('forum_replies', 'anonymous', 'anonymous INTEGER NOT NULL DEFAULT 0');

  const cleanText = (value, max) => String(value == null ? '' : value)
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .trim()
    .slice(0, max);
  const escapeLike = (value) => String(value || '').replace(/[!%_]/g, '!$&');
  const compact = (value) => String(value || '').toLowerCase().replace(/[\s·\-_/]/g, '');
  const parseId = (value) => {
    const n = Number(value);
    return Number.isInteger(n) && n > 0 ? n : 0;
  };
  const boolFlag = (value) => value === true || value === 1 || value === '1' || value === 'true';
  const deny = (res, message = '没有权限') => res.status(403).json({ error: message });
  const jsonArray = (text) => {
    try {
      const value = JSON.parse(text || '[]');
      return Array.isArray(value) ? value.map(String).filter(Boolean) : [];
    } catch {
      return [];
    }
  };
  const categoryLabel = (key) => CATEGORY_LABELS[key] || key;
  const categoryView = (key) => ({ key, label: categoryLabel(key) });

  function accessibleProjects(req) {
    return db.prepare('SELECT id, name, enabled FROM projects ORDER BY id').all()
      .filter((p) => isAdminReq(req) || (p.enabled !== 0 && canRead(p.id, req.user)))
      .map((p) => ({ id: p.id, name: p.name, enabled: p.enabled }));
  }

  function mentionUsernames(text) {
    const known = new Set(knownUsernames());
    const out = [];
    let match;
    MENTION_RE.lastIndex = 0;
    while ((match = MENTION_RE.exec(String(text || '')))) {
      const username = match[1].replace(/\.+$/, '');
      if (known.has(username) && !out.includes(username)) out.push(username);
      if (out.length >= 30) break;
    }
    return out;
  }

  function threadTickets(threadId, req) {
    const rows = db.prepare(`
      SELECT ft.ticket_id, ft.project_id, p.name AS project_name,
        t.template_id, t.workpiece_type, t.operation_id, t.extra_fields, t.status,
        t.assignee, t.assignees, t.last_tested_at, t.created_at
      FROM forum_thread_tickets ft
      JOIN tickets t ON t.id = ft.ticket_id
      JOIN projects p ON p.id = t.project_id
      WHERE ft.thread_id = ?
      ORDER BY ft.created_at ASC, ft.ticket_id ASC
    `).all(Number(threadId));
    const admin = isAdminReq(req);
    return rows.filter((row) => admin || (projectActive(row.project_id) && canRead(row.project_id, req.user)))
      .map((row) => {
        const tpl = templateById(row.template_id);
        const assignees = parseStringArray(row.assignees);
        if (row.assignee && !assignees.includes(row.assignee)) assignees.unshift(row.assignee);
        return {
          id: row.ticket_id,
          project_id: row.project_id,
          project_name: row.project_name,
          template_id: row.template_id,
          template_name: tpl ? tpl.name : '',
          label: ticketKeyLabel(row, tpl),
          status: row.status || '',
          status_label: STATUS_LABELS[row.status] || row.status || '',
          assignee: row.assignee || '',
          assignees,
          last_tested_at: row.last_tested_at || '',
        };
      });
  }

  function firstLinkedTicket(threadId, req) {
    return threadTickets(threadId, req)[0] || null;
  }

  function threadBrief(row, user) {
    const mentions = jsonArray(row.mentions);
    const excerpt = String(row.body || '').replace(/\s+/g, ' ').trim().slice(0, 150);
    const anonymous = !!row.anonymous;
    const lastReplyAnonymous = !!row.last_reply_anonymous;
    return {
      id: row.id,
      title: row.title,
      excerpt,
      category: row.category,
      category_label: categoryLabel(row.category),
      author: anonymous ? 'anonymous' : row.author,
      author_name: anonymous ? '匿名用户' : displayNameFor(row.author),
      anonymous,
      mentions,
      pinned: !!row.pinned,
      locked: !!row.locked,
      reply_count: row.reply_count || 0,
      last_reply_at: row.last_reply_at || '',
      last_reply_by: lastReplyAnonymous ? 'anonymous' : (row.last_reply_by || ''),
      last_reply_by_name: lastReplyAnonymous ? '匿名用户' : (row.last_reply_by ? displayNameFor(row.last_reply_by) : ''),
      created_at: row.created_at,
      mine: row.author === user,
    };
  }

  function replyView(row, user) {
    const anonymous = !!row.anonymous;
    return {
      id: row.id,
      author: anonymous ? 'anonymous' : row.author,
      author_name: anonymous ? '匿名用户' : displayNameFor(row.author),
      anonymous,
      body: row.body || '',
      mentions: jsonArray(row.mentions),
      created_at: row.created_at,
      mine: row.author === user,
    };
  }

  function threadDetail(row, req) {
    const tickets = threadTickets(row.id, req);
    const replies = db.prepare('SELECT * FROM forum_replies WHERE thread_id = ? ORDER BY created_at ASC, id ASC').all(row.id)
      .map((reply) => replyView(reply, req.user));
    return {
      ...threadBrief(row, req.user),
      body: row.body || '',
      tickets,
      ticket_count: tickets.length,
      replies,
      can_manage: isAdminReq(req),
    };
  }

  function notifyForum(username, options) {
    if (!username || username === options.actor) return;
    const now = options.created_at || nowIso();
    const key = options.source_key || ['forum', options.type || 'forum', options.thread_id, options.reply_id || '0', username].join(':');
    const r = insertMessage({
      username,
      category: 'forum',
      actor: options.actor || '',
      title: options.title || ('系统论坛 · ' + (options.thread_title || '新帖子')),
      body: options.body || '',
      target_type: 'forum_thread',
      target_id: String(options.thread_id),
      path: options.path || '',
      project_id: options.project_id ?? null,
      ticket_id: options.ticket_id ?? null,
      type: options.type || '',
      created_at: now,
      read_at: null,
      source_key: key,
    });
    if (r && r.lastInsertRowid) {
      const message = messageById(Number(r.lastInsertRowid), username);
      if (message) pushUserEvent(username, 'message', { category: 'forum', message });
    }
  }

  function linkTarget(row) {
    return { project_id: row.project_id ?? null, ticket_id: row.ticket_id ?? 0 };
  }

  function notifyThreadAudience(threadRow, req, linkedRows, extra = {}) {
    const actor = req.user;
    const anonymous = extra.anonymous !== undefined ? !!extra.anonymous : !!threadRow.anonymous;
    const actorName = anonymous ? '匿名用户' : displayNameFor(actor);
    const messageActor = anonymous ? 'anonymous' : actor;
    const target = linkTarget(firstLinkedTicket(threadRow.id, req) || {});
    const title = '系统论坛 · ' + String(threadRow.title).slice(0, 100);
    const notified = new Set();
    const mentions = extra.mentions || jsonArray(threadRow.mentions);
    const bodyText = extra.body ?? threadRow.body;
    for (const username of mentions) {
      if (username === actor || notified.has(username)) continue;
      notified.add(username);
      notifyForum(username, {
        actor: messageActor,
        type: 'mention',
        title,
        body: `${actorName} 在帖子《${threadRow.title}》${extra.reply ? '的回复' : ''}中提到了你：${String(bodyText || '').replace(/\s+/g, ' ').slice(0, 160)}`,
        thread_id: threadRow.id,
        thread_title: threadRow.title,
        path: threadRow.title,
        ...target,
        created_at: extra.created_at,
        source_key: extra.reply
          ? `forum:reply:${extra.reply_id}:mention:${username}`
          : `forum:thread:${threadRow.id}:mention:${username}`,
      });
    }
    if (extra.reply) {
      // 作者通知与 @ 通知去重；帖子作者本人回复不通知。
      if (threadRow.author !== actor && !notified.has(threadRow.author)) {
        notified.add(threadRow.author);
        notifyForum(threadRow.author, {
          actor: messageActor,
          type: 'reply',
          title,
          body: `${actorName} 回复了你的帖子《${threadRow.title}》：${String(bodyText || '').replace(/\s+/g, ' ').slice(0, 160)}`,
          thread_id: threadRow.id,
          thread_title: threadRow.title,
          path: threadRow.title,
          ...target,
          created_at: extra.created_at,
          source_key: `forum:reply:${extra.reply_id}:author:${threadRow.author}`,
        });
      }
    } else {
      // 新帖关联工单时通知工单负责人；同一人只发一条。
      const byUser = new Map();
      for (const row of linkedRows) {
        const recipients = new Set();
        if (row.assignee) recipients.add(row.assignee);
        for (const u of parseStringArray(row.assignees)) recipients.add(u);
        if (row.proposer) recipients.add(row.proposer);
        for (const username of recipients) {
          if (!username || username === actor) continue;
          const tpl = templateById(row.template_id);
          const label = ticketKeyLabel(row, tpl);
          const list = byUser.get(username) || [];
          list.push(`#T-${String(row.id).padStart(3, '0')} ${label}`);
          byUser.set(username, list);
        }
      }
      for (const [username, labels] of byUser) {
        if (notified.has(username)) continue;
        notified.add(username);
        notifyForum(username, {
          actor: messageActor,
          type: 'linked',
          title,
          body: `${actorName} 发布了帖子《${threadRow.title}》，关联了你负责或提出的工单：${labels.slice(0, 3).join('、')}`,
          thread_id: threadRow.id,
          thread_title: threadRow.title,
          path: threadRow.title,
          ...target,
          created_at: extra.created_at,
          source_key: `forum:thread:${threadRow.id}:linked:${username}`,
        });
      }
    }
  }

  function canUseTicket(ticket, req) {
    if (!ticket) return false;
    if (isAdminReq(req)) return true;
    return projectActive(ticket.project_id) && canRead(ticket.project_id, req.user);
  }

  function resolveLinkedTickets(input, req) {
    let list = [];
    if (Array.isArray(input)) list = input;
    else if (typeof input === 'string') list = input.split(',');
    const ids = [];
    for (const item of list) {
      const raw = item && typeof item === 'object' ? item.ticket_id ?? item.id : item;
      const id = parseId(raw);
      if (id && !ids.includes(id)) ids.push(id);
      if (ids.length >= MAX_LINKED_TICKETS) break;
    }
    if (!ids.length) return [];
    const placeholders = ids.map(() => '?').join(',');
    const rows = db.prepare(`SELECT id, project_id, template_id, workpiece_type, operation_id, extra_fields, status, assignee, assignees, proposer FROM tickets WHERE id IN (${placeholders})`).all(...ids);
    const map = new Map(rows.map((row) => [row.id, row]));
    const out = [];
    for (const id of ids) {
      const ticket = map.get(id);
      if (!canUseTicket(ticket, req)) return null;
      out.push(ticket);
    }
    return out;
  }

  function countMentionedThreadIds(user) {
    return new Set(db.prepare(`SELECT DISTINCT target_id FROM messages
      WHERE username = ? AND category = 'forum' AND type = 'mention' AND target_type = 'forum_thread'`)
      .all(user).map((row) => parseId(row.target_id)).filter(Boolean));
  }

  function forumCounts(user) {
    const rows = db.prepare('SELECT id, category, author FROM forum_threads').all();
    const replied = new Set(db.prepare('SELECT DISTINCT thread_id FROM forum_replies WHERE author = ?').all(user).map((r) => r.thread_id));
    const mentioned = countMentionedThreadIds(user);
    const counts = { all: rows.length, announcement: 0, discuss: 0, help: 0, share: 0, mine: 0, replied: 0, mentioned: 0 };
    for (const row of rows) {
      if (Object.prototype.hasOwnProperty.call(counts, row.category)) counts[row.category] += 1;
      if (row.author === user) counts.mine += 1;
      if (replied.has(row.id)) counts.replied += 1;
      if (mentioned.has(row.id)) counts.mentioned += 1;
    }
    return counts;
  }

  function matchingThreadIdsByTicket(keyword, req) {
    const tokens = String(keyword || '').split(/\s+/).map(compact).filter(Boolean).slice(0, 6);
    if (!tokens.length) return [];
    const projects = accessibleProjects(req);
    if (!projects.length) return [];
    const projectIds = projects.map((p) => p.id);
    const placeholders = projectIds.map(() => '?').join(',');
    const rows = db.prepare(`SELECT ft.thread_id, t.id, t.template_id, t.workpiece_type, t.operation_id, t.extra_fields
      FROM forum_thread_tickets ft
      JOIN tickets t ON t.id = ft.ticket_id
      WHERE t.project_id IN (${placeholders})`).all(...projectIds);
    const tplCache = new Map();
    const ids = new Set();
    for (const row of rows) {
      if (!tplCache.has(row.template_id)) tplCache.set(row.template_id, templateById(row.template_id));
      const label = ticketKeyLabel(row, tplCache.get(row.template_id));
      const hay = compact(label + ' · #T-' + String(row.id).padStart(3, '0'));
      if (tokens.every((token) => hay.includes(token))) ids.add(row.thread_id);
    }
    return [...ids];
  }

  function sqlIn(ids) {
    if (!ids.length) return { sql: '', args: [] };
    // 保守截断，避免 SQLite 变量数上限；页面级列表通常远低于此值。
    const safe = ids.slice(0, 500);
    return { sql: safe.map(() => '?').join(','), args: safe };
  }

  app.get('/api/forum/threads', (req, res) => {
    const category = String(req.query.category || 'all');
    const filter = String(req.query.filter || 'all');
    if (category !== 'all' && !CATEGORY_LABELS[category]) return res.status(400).json({ error: '板块不合法' });
    if (!['all', 'mine', 'replied', 'mentioned'].includes(filter)) return res.status(400).json({ error: '筛选条件不合法' });
    const sort = ['latest', 'new', 'hot'].includes(String(req.query.sort || '')) ? String(req.query.sort) : 'latest';
    const q = cleanText(req.query.q, 100);
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(50, Math.max(5, Number(req.query.page_size) || 15));
    const where = [];
    const args = [];
    if (category !== 'all') { where.push('t.category = ?'); args.push(category); }
    if (filter === 'mine') { where.push('t.author = ?'); args.push(req.user); }
    else if (filter === 'replied') {
      where.push('EXISTS (SELECT 1 FROM forum_replies fr WHERE fr.thread_id = t.id AND fr.author = ?)');
      args.push(req.user);
    } else if (filter === 'mentioned') {
      where.push("EXISTS (SELECT 1 FROM messages fm WHERE fm.username = ? AND fm.category = 'forum' AND fm.type = 'mention' AND fm.target_type = 'forum_thread' AND fm.target_id = CAST(t.id AS TEXT))");
      args.push(req.user);
    }
    if (q) {
      const like = '%' + escapeLike(q) + '%';
      const ticketThreadIds = matchingThreadIdsByTicket(q, req);
      const inSql = sqlIn(ticketThreadIds);
      let condition = `t.title LIKE ? ESCAPE '!' OR t.body LIKE ? ESCAPE '!'
        OR (t.anonymous = 0 AND (t.author LIKE ? ESCAPE '!'
          OR EXISTS (SELECT 1 FROM user_names un WHERE un.username = t.author AND un.display_name LIKE ? ESCAPE '!')))
        OR EXISTS (SELECT 1 FROM forum_replies fr WHERE fr.thread_id = t.id AND fr.body LIKE ? ESCAPE '!')`;
      args.push(like, like, like, like, like);
      if (inSql.sql) {
        condition += ` OR t.id IN (${inSql.sql})`;
        args.push(...inSql.args);
      }
      where.push('(' + condition + ')');
    }
    const whereSql = where.length ? 'WHERE ' + where.join(' AND ') : '';
    let order = 't.pinned DESC, COALESCE(t.last_reply_at, t.created_at) DESC, t.id DESC';
    if (sort === 'new') order = 't.pinned DESC, t.created_at DESC, t.id DESC';
    else if (sort === 'hot') order = 't.pinned DESC, t.reply_count DESC, COALESCE(t.last_reply_at, t.created_at) DESC, t.id DESC';
    const total = db.prepare('SELECT COUNT(*) AS c FROM forum_threads t ' + whereSql).get(...args).c;
    const rows = db.prepare(`SELECT t.* FROM forum_threads t ${whereSql} ORDER BY ${order} LIMIT ? OFFSET ?`)
      .all(...args, pageSize, (page - 1) * pageSize);
    const items = rows.map((row) => {
      const brief = threadBrief(row, req.user);
      const tickets = threadTickets(row.id, req);
      return { ...brief, tickets, ticket_count: tickets.length };
    });
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      items,
      total,
      page,
      page_size: pageSize,
      sort,
      category,
      filter,
      q,
      counts: forumCounts(req.user),
    });
  });

  app.get('/api/forum/threads/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ error: '帖子 ID 不合法' });
    const row = db.prepare('SELECT * FROM forum_threads WHERE id = ?').get(id);
    if (!row) return res.status(404).json({ error: '帖子不存在' });
    if (String(req.query.mark_read || '1') !== '0') {
      const changed = db.prepare(`UPDATE messages SET read_at = COALESCE(read_at, ?)
        WHERE username = ? AND category = 'forum' AND target_type = 'forum_thread'
          AND target_id = ? AND read_at IS NULL`).run(nowIso(), req.user, String(id));
      if (changed.changes > 0) pushUserEvent(req.user, 'message-read', { thread: id });
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json(threadDetail(row, req));
  });

  app.post('/api/forum/threads', (req, res) => {
    const title = cleanText(req.body?.title, 120);
    const body = cleanText(req.body?.body, 20000);
    const category = String(req.body?.category || 'discuss');
    if (!title) return res.status(400).json({ error: '请填写帖子标题' });
    if (!body) return res.status(400).json({ error: '请填写帖子内容' });
    if (!CATEGORY_LABELS[category]) return res.status(400).json({ error: '板块不合法' });
    if (category === 'announcement' && !isAdminReq(req)) return deny(res, '只有管理员可以发布公告');
    const linkedRows = resolveLinkedTickets(req.body?.tickets ?? req.body?.ticket_ids, req);
    if (linkedRows === null) return res.status(400).json({ error: '关联工单不存在或没有权限' });
    const mentions = mentionUsernames(title + '\n' + body);
    const anonymous = boolFlag(req.body?.anonymous);
    const now = nowIso();
    let threadId = 0;
    try {
      db.exec('BEGIN');
      const r = db.prepare(`INSERT INTO forum_threads
        (title, body, category, author, anonymous, mentions, pinned, locked, reply_count, last_reply_at, last_reply_by, last_reply_anonymous, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 0, 0, 0, ?, ?, ?, ?)`)
        .run(title, body, category, req.user, anonymous ? 1 : 0, JSON.stringify(mentions), now,
          anonymous ? 'anonymous' : req.user, anonymous ? 1 : 0, now);
      threadId = Number(r.lastInsertRowid);
      const insertLink = db.prepare('INSERT INTO forum_thread_tickets (thread_id, ticket_id, project_id, created_at) VALUES (?, ?, ?, ?)');
      for (const ticket of linkedRows) insertLink.run(threadId, ticket.id, ticket.project_id, now);
      db.exec('COMMIT');
    } catch (e) {
      try { db.exec('ROLLBACK'); } catch {}
      console.error('[forum thread]', e);
      return res.status(500).json({ error: '发布帖子失败' });
    }
    const row = db.prepare('SELECT * FROM forum_threads WHERE id = ?').get(threadId);
    auditLog(req, 'forum.thread.create', { detail: '帖子 #' + threadId + ' · ' + title });
    notifyThreadAudience(row, req, linkedRows, { mentions, created_at: now, anonymous });
    res.json({ ok: true, thread: threadDetail(row, req) });
  });

  app.post('/api/forum/threads/:id/replies', (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ error: '帖子 ID 不合法' });
    const row = db.prepare('SELECT * FROM forum_threads WHERE id = ?').get(id);
    if (!row) return res.status(404).json({ error: '帖子不存在' });
    if (row.locked) return res.status(403).json({ error: '帖子已锁定，不能回复' });
    const body = cleanText(req.body?.body, 10000);
    if (!body) return res.status(400).json({ error: '请输入回复内容' });
    const mentions = mentionUsernames(body);
    const anonymous = boolFlag(req.body?.anonymous);
    const now = nowIso();
    let replyId = 0;
    try {
      db.exec('BEGIN');
      const r = db.prepare('INSERT INTO forum_replies (thread_id, author, anonymous, body, mentions, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(id, req.user, anonymous ? 1 : 0, body, JSON.stringify(mentions), now);
      replyId = Number(r.lastInsertRowid);
      db.prepare('UPDATE forum_threads SET reply_count = reply_count + 1, last_reply_at = ?, last_reply_by = ?, last_reply_anonymous = ? WHERE id = ?')
        .run(now, anonymous ? 'anonymous' : req.user, anonymous ? 1 : 0, id);
      db.exec('COMMIT');
    } catch (e) {
      try { db.exec('ROLLBACK'); } catch {}
      console.error('[forum reply]', e);
      return res.status(500).json({ error: '回复失败' });
    }
    const fresh = db.prepare('SELECT * FROM forum_threads WHERE id = ?').get(id);
    const reply = db.prepare('SELECT * FROM forum_replies WHERE id = ?').get(replyId);
    auditLog(req, 'forum.reply.create', { detail: '帖子 #' + id + ' · 回复 #' + replyId });
    notifyThreadAudience(fresh, req, [], { reply: true, reply_id: replyId, mentions, body: reply.body, created_at: now, anonymous });
    res.json({ ok: true, reply: replyView(reply, req.user), thread: threadDetail(fresh, req) });
  });

  app.patch('/api/forum/threads/:id', (req, res) => {
    if (!isAdminReq(req)) return deny(res, '只有管理员可以管理帖子');
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ error: '帖子 ID 不合法' });
    const row = db.prepare('SELECT * FROM forum_threads WHERE id = ?').get(id);
    if (!row) return res.status(404).json({ error: '帖子不存在' });
    const hasPinned = typeof req.body?.pinned === 'boolean';
    const hasLocked = typeof req.body?.locked === 'boolean';
    if (!hasPinned && !hasLocked) return res.status(400).json({ error: '没有需要更新的内容' });
    if (hasPinned) db.prepare('UPDATE forum_threads SET pinned = ? WHERE id = ?').run(req.body.pinned ? 1 : 0, id);
    if (hasLocked) db.prepare('UPDATE forum_threads SET locked = ? WHERE id = ?').run(req.body.locked ? 1 : 0, id);
    const fresh = db.prepare('SELECT * FROM forum_threads WHERE id = ?').get(id);
    const detail = [];
    if (hasPinned && !!fresh.pinned !== !!row.pinned) detail.push(fresh.pinned ? '置顶' : '取消置顶');
    if (hasLocked && !!fresh.locked !== !!row.locked) detail.push(fresh.locked ? '锁定' : '取消锁定');
    if (detail.length) auditLog(req, 'forum.thread.update', { detail: '帖子 #' + id + ' · ' + detail.join('、') });
    res.json({ ok: true, thread: threadDetail(fresh, req) });
  });

  app.delete('/api/forum/threads/:id', (req, res) => {
    if (!isAdminReq(req)) return deny(res, '只有管理员可以删除帖子');
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ error: '帖子 ID 不合法' });
    const row = db.prepare('SELECT * FROM forum_threads WHERE id = ?').get(id);
    if (!row) return res.status(404).json({ error: '帖子不存在' });
    const affected = db.prepare(`SELECT DISTINCT username FROM messages
      WHERE category = 'forum' AND target_type = 'forum_thread' AND target_id = ?`).all(String(id))
      .map((r) => r.username);
    try {
      db.exec('BEGIN');
      db.prepare('DELETE FROM forum_replies WHERE thread_id = ?').run(id);
      db.prepare('DELETE FROM forum_thread_tickets WHERE thread_id = ?').run(id);
      db.prepare('DELETE FROM forum_threads WHERE id = ?').run(id);
      db.prepare(`DELETE FROM messages WHERE category = 'forum' AND target_type = 'forum_thread' AND target_id = ?`).run(String(id));
      db.exec('COMMIT');
    } catch (e) {
      try { db.exec('ROLLBACK'); } catch {}
      console.error('[forum delete]', e);
      return res.status(500).json({ error: '删除帖子失败' });
    }
    for (const username of affected) {
      if (username === req.user) continue;
      pushUserEvent(username, 'message', { category: 'forum', removed: true });
    }
    auditLog(req, 'forum.thread.delete', { detail: '帖子 #' + id + ' · ' + row.title });
    res.json({ ok: true });
  });

  app.get('/api/forum/users', (req, res) => {
    const q = cleanText(req.query.q, 50).toLowerCase();
    const names = knownUsernames().filter((username) => username && username !== req.user);
    const rows = names.map((username) => ({ username, display_name: displayNameFor(username) }))
      .filter((row) => !q || row.username.toLowerCase().includes(q) || String(row.display_name).toLowerCase().includes(q))
      .sort((a, b) => {
        const aPrefix = a.username.toLowerCase().startsWith(q) ? 0 : 1;
        const bPrefix = b.username.toLowerCase().startsWith(q) ? 0 : 1;
        return aPrefix - bPrefix || a.username.localeCompare(b.username);
      })
      .slice(0, 20);
    res.setHeader('Cache-Control', 'no-store');
    res.json({ items: rows });
  });

  app.get('/api/forum/options', (req, res) => {
    const projects = accessibleProjects(req);
    const projectIds = projects.map((p) => p.id);
    const result = { projects, templates: [], members: [], workpiece_types: [], operation_ids: [] };
    if (!projectIds.length) return res.json(result);
    const placeholders = projectIds.map(() => '?').join(',');
    result.templates = db.prepare(`SELECT DISTINCT tt.id, tt.name, tp.project_id
      FROM ticket_templates tt JOIN ticket_template_projects tp ON tp.template_id = tt.id
      WHERE tp.project_id IN (${placeholders}) ORDER BY tp.project_id, tt.name`)
      .all(...projectIds);
    const memberRows = db.prepare(`SELECT DISTINCT project_id, username FROM project_members
      WHERE project_id IN (${placeholders}) ORDER BY project_id, username`).all(...projectIds);
    result.members = memberRows.map((row) => ({
      project_id: row.project_id,
      username: row.username,
      display_name: displayNameFor(row.username),
    }));
    result.workpiece_types = db.prepare(`SELECT DISTINCT workpiece_type FROM tickets
      WHERE project_id IN (${placeholders}) AND workpiece_type <> '' ORDER BY workpiece_type`).all(...projectIds)
      .map((row) => row.workpiece_type);
    result.operation_ids = db.prepare(`SELECT DISTINCT operation_id FROM tickets
      WHERE project_id IN (${placeholders}) AND operation_id <> '' ORDER BY operation_id`).all(...projectIds)
      .map((row) => row.operation_id);
    res.setHeader('Cache-Control', 'no-store');
    res.json(result);
  });

  app.get('/api/forum/tickets', (req, res) => {
    const projects = accessibleProjects(req);
    const projectIds = projects.map((p) => p.id);
    let projectId = parseId(req.query.project_id);
    if (req.query.project_id && !projectId) return res.status(400).json({ error: '项目 ID 不合法' });
    if (projectId && !projectIds.includes(projectId)) return deny(res, '没有权限查看该项目');
    if (!projectIds.length) {
      return res.json({ items: [], total: 0, page: 1, page_size: 10, sort: 'recent' });
    }
    const where = [];
    const args = [];
    if (projectId) { where.push('t.project_id = ?'); args.push(projectId); }
    else {
      where.push(`t.project_id IN (${projectIds.map(() => '?').join(',')})`);
      args.push(...projectIds);
    }
    const templateId = parseId(req.query.template_id);
    if (req.query.template_id && !templateId) return res.status(400).json({ error: '模板 ID 不合法' });
    if (templateId) { where.push('t.template_id = ?'); args.push(templateId); }
    const status = String(req.query.status || '');
    if (status && status !== 'all') {
      if (status === 'rework') where.push("t.status LIKE 'rework_%'");
      else if (STATUS_LABELS[status]) { where.push('t.status = ?'); args.push(status); }
      else return res.status(400).json({ error: '状态不合法' });
    }
    const assignee = cleanText(req.query.assignee, 64);
    const workpieceType = cleanText(req.query.workpiece_type, 120);
    const operationId = cleanText(req.query.operation_id, 120);
    if (workpieceType) { where.push('t.workpiece_type = ?'); args.push(workpieceType); }
    if (operationId) { where.push('t.operation_id = ?'); args.push(operationId); }
    const q = cleanText(req.query.q, 100);
    const tokens = q.split(/\s+/).map(compact).filter(Boolean).slice(0, 6);
    const sort = ['recent', 'created', 'mine'].includes(String(req.query.sort || '')) ? String(req.query.sort) : 'recent';
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(30, Math.max(5, Number(req.query.page_size) || 10));
    const tplMap = new Map(db.prepare('SELECT * FROM ticket_templates').all().map((row) => [row.id, templateById(row.id)]));
    const projectName = new Map(projects.map((p) => [p.id, p.name]));
    const rows = db.prepare(`SELECT t.id, t.project_id, t.template_id, t.workpiece_type, t.operation_id,
      t.extra_fields, t.status, t.assignee, t.assignees, t.last_tested_at, t.created_at
      FROM tickets t WHERE ${where.join(' AND ')} ORDER BY COALESCE(t.last_tested_at, '') DESC, t.id DESC`).all(...args);
    const items = [];
    for (const row of rows) {
      const tpl = tplMap.get(row.template_id) || null;
      const label = ticketKeyLabel(row, tpl);
      const assignees = parseStringArray(row.assignees);
      if (row.assignee && !assignees.includes(row.assignee)) assignees.unshift(row.assignee);
      const mine = row.assignee === req.user || assignees.includes(req.user);
      if (assignee === 'me' && !mine) continue;
      if (assignee === 'unassigned' && (row.assignee || assignees.length)) continue;
      if (assignee && assignee !== 'me' && assignee !== 'unassigned' && row.assignee !== assignee && !assignees.includes(assignee)) continue;
      if (tokens.length) {
        const hay = compact(label + ' · #T-' + String(row.id).padStart(3, '0'));
        if (!tokens.every((token) => hay.includes(token))) continue;
      }
      items.push({
        id: row.id,
        project_id: row.project_id,
        project_name: projectName.get(row.project_id) || '',
        template_id: row.template_id,
        template_name: tpl ? tpl.name : '',
        label,
        status: row.status,
        status_label: STATUS_LABELS[row.status] || row.status,
        assignee: row.assignee || '',
        assignees,
        workpiece_type: row.workpiece_type || '',
        operation_id: row.operation_id || '',
        last_tested_at: row.last_tested_at || '',
        created_at: row.created_at || '',
        mine,
      });
    }
    if (sort === 'created') {
      items.sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')) || b.id - a.id);
    } else if (sort === 'mine') {
      items.sort((a, b) => (b.mine ? 1 : 0) - (a.mine ? 1 : 0)
        || String(b.last_tested_at || '').localeCompare(String(a.last_tested_at || '')) || b.id - a.id);
    }
    const total = items.length;
    const start = (page - 1) * pageSize;
    res.setHeader('Cache-Control', 'no-store');
    res.json({ items: items.slice(start, start + pageSize), total, page, page_size: pageSize, sort });
  });
};
