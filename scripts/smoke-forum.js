#!/usr/bin/env node
'use strict';

/**
 * 系统论坛冒烟测试（不依赖 Gogs）：
 * - 发帖/评论/@ 提及/关联工单（多选）/消息中心通知
 * - 工单检索：项目、模板、状态、指派人、关键词、#T-编号及权限隔离
 * - 论坛筛选、排序、搜索、管理员置顶/锁定/删除与权限
 *
 * 用法：node scripts/smoke-forum.js
 */

const { spawn } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.SMOKE_FORUM_PORT || 18102);
const BASE = `http://127.0.0.1:${PORT}`;
const TEMP = fs.mkdtempSync(path.join(os.tmpdir(), 'workbench-forum-'));
const DATA_DIR = path.join(TEMP, 'data');
const hash = (raw) => crypto.createHash('sha256').update(String(raw)).digest('hex');
const cookie = (raw) => `wb_session=${raw}`;
const ADMIN_RAW = 'smoke-forum-admin-token-1234567890';
const ALICE_RAW = 'smoke-forum-alice-token-1234567890';
const BOB_RAW = 'smoke-forum-bob-token-1234567890';
const OUTSIDER_RAW = 'smoke-forum-outsider-token-1234567890';

let child = null;
let logs = '';

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
function assert(condition, message) { if (!condition) throw new Error(message); }

async function waitHealth() {
  for (let i = 0; i < 80; i += 1) {
    try {
      const res = await fetch(BASE + '/api/health');
      if (res.ok) return;
    } catch {}
    await sleep(250);
  }
  throw new Error('服务未在 20 秒内启动：\n' + logs);
}

function addSession(db, raw, username, admin = 0) {
  db.prepare('INSERT INTO sessions (token, username, created_at, gogs_cookie, gogs_admin) VALUES (?, ?, ?, ?, ?)')
    .run(hash(raw), username, new Date().toISOString(), '', admin);
}

async function api(pathname, rawToken, options = {}) {
  const res = await fetch(BASE + pathname, {
    ...options,
    headers: { ...(options.headers || {}), ...(rawToken ? { Cookie: cookie(rawToken) } : {}) },
  });
  const text = await res.text();
  let body = null;
  try { body = JSON.parse(text); } catch { body = text; }
  return { res, status: res.status, body };
}

const json = (method, data) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

async function run() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  child = spawn(process.execPath, ['server/index.js'], {
    cwd: ROOT,
    env: {
      ...process.env,
      DATA_DIR,
      SYSTEM_BACKUP_DIR: path.join(TEMP, 'system-backups'),
      CERT_DIR: path.join(TEMP, 'certs'),
      PORT: String(PORT),
      HTTPS_PORT: '18444',
      GOGS_URL: 'http://127.0.0.1:9',
      ADMIN_USER: 'smoke-admin',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.on('data', (chunk) => { logs += chunk.toString(); });
  child.stderr.on('data', (chunk) => { logs += chunk.toString(); });
  await waitHealth();

  const db = new DatabaseSync(path.join(DATA_DIR, 'workbench.sqlite'));
  const now = new Date().toISOString();
  addSession(db, ADMIN_RAW, 'smoke-admin', 1);
  addSession(db, ALICE_RAW, 'smoke-alice');
  addSession(db, BOB_RAW, 'smoke-bob');
  addSession(db, OUTSIDER_RAW, 'smoke-outsider');

  const project = db.prepare('SELECT * FROM projects ORDER BY id LIMIT 1').get();
  const template = db.prepare('SELECT * FROM ticket_templates WHERE project_id = ? ORDER BY id LIMIT 1').get(project.id);
  const ticket = db.prepare('SELECT * FROM tickets WHERE project_id = ? ORDER BY id LIMIT 1').get(project.id);
  assert(project && template && ticket, '演示数据不完整（需要项目、模板、工单）');
  db.prepare('INSERT OR IGNORE INTO project_members (project_id, username, role) VALUES (?, ?, ?)')
    .run(project.id, 'smoke-alice', 'write');
  db.prepare('INSERT OR IGNORE INTO project_members (project_id, username, role) VALUES (?, ?, ?)')
    .run(project.id, 'smoke-bob', 'write');
  db.prepare('UPDATE tickets SET assignee = ?, proposer = ? WHERE id = ?').run('smoke-bob', 'smoke-alice', ticket.id);

  const p2 = db.prepare('INSERT INTO projects (name, gogs_repo, enabled, created_at) VALUES (?, ?, 1, ?)')
    .run('论坛测试项目', '', now).lastInsertRowid;
  const tpl2 = db.prepare('INSERT INTO ticket_templates (project_id, name, description, fields, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(p2, '论坛测试模板', '', '[]', now).lastInsertRowid;
  db.prepare('INSERT INTO ticket_template_projects (template_id, project_id) VALUES (?, ?)').run(tpl2, p2);
  const ticket2Id = db.prepare(`INSERT INTO tickets
    (project_id, template_id, workpiece_type, operation_id, extra_fields, status, assignee, assignees, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(p2, tpl2, 'PART-B', 'OP20', '{}', 'testing', 'smoke-alice', '[]', now).lastInsertRowid;
  db.prepare('INSERT OR IGNORE INTO project_members (project_id, username, role) VALUES (?, ?, ?)')
    .run(p2, 'smoke-alice', 'read');

  // 未登录不可访问论坛 API
  let r = await api('/api/forum/threads', '');
  assert(r.status === 401, '未登录用户可以访论坛：' + r.status);

  // 非管理员不能发公告
  r = await api('/api/forum/threads', ALICE_RAW, json('POST', {
    title: '非管理员公告', body: '应被拒绝', category: 'announcement',
  }));
  assert(r.status === 403, '非管理员发布公告未被拒绝：' + r.status);

  // 发帖：@ 提及 + 关联工单（负责人收到 linked 通知）
  r = await api('/api/forum/threads', ALICE_RAW, json('POST', {
    title: 'AIFix 夹具问题讨论',
    body: '测试一下 @smoke-admin 请看这个工单',
    category: 'discuss',
    tickets: [ticket.id],
  }));
  assert(r.status === 200 && r.body.thread && r.body.thread.id, '发帖失败：' + r.status + ' ' + JSON.stringify(r.body));
  const thread1 = r.body.thread;
  assert(thread1.tickets.length === 1 && thread1.tickets[0].id === ticket.id, '关联工单未返回：' + JSON.stringify(thread1.tickets));
  assert(thread1.mentions.includes('smoke-admin'), '@ 提及未解析：' + JSON.stringify(thread1.mentions));

  let adminMsg = db.prepare("SELECT * FROM messages WHERE username = ? AND category = 'forum' AND type = 'mention' ORDER BY id DESC LIMIT 1")
    .get('smoke-admin');
  assert(adminMsg && adminMsg.target_type === 'forum_thread' && adminMsg.target_id === String(thread1.id), '管理员未收到 @ 提及消息');
  const linkedMsg = db.prepare("SELECT * FROM messages WHERE username = ? AND category = 'forum' AND type = 'linked' ORDER BY id DESC LIMIT 1")
    .get('smoke-bob');
  assert(linkedMsg && linkedMsg.target_id === String(thread1.id), '工单负责人未收到关联工单消息');

  // 工单检索：权限、项目切换、模板/状态/指派人/关键词
  r = await api('/api/forum/tickets?page_size=30', ALICE_RAW);
  assert(r.status === 200, '工单检索失败：' + r.status);
  const tk1 = (r.body.items || []).find((x) => x.id === ticket.id);
  assert(tk1, '项目 1 工单未出现在检索结果');
  r = await api('/api/forum/tickets?project_id=' + p2 + '&status=testing&assignee=me', ALICE_RAW);
  assert(r.status === 200 && (r.body.items || []).some((x) => x.id === ticket2Id), '项目切换/状态/指派人筛选失败：' + JSON.stringify(r.body));
  r = await api('/api/forum/tickets?project_id=' + p2, BOB_RAW);
  assert(r.status === 403, '无权限用户可检索项目 2 工单：' + r.status);
  r = await api('/api/forum/tickets?q=' + encodeURIComponent(tk1.label || ('#T-' + ticket.id)), ALICE_RAW);
  assert(r.status === 200 && (r.body.items || []).some((x) => x.id === ticket.id), '工单关键词检索失败：' + JSON.stringify(r.body));
  r = await api('/api/forum/options', BOB_RAW);
  assert(r.status === 200 && !(r.body.projects || []).some((p) => p.id === p2), '无权限项目出现在选项列表');
  r = await api('/api/forum/users?q=admin', ALICE_RAW);
  assert(r.status === 200 && (r.body.items || []).some((u) => u.username === 'smoke-admin'), '用户提及搜索失败');
  assert(!(r.body.items || []).some((u) => u.username === 'smoke-alice'), '提及候选不应包含当前用户');

  // 打开帖子会将对应 forum 消息标记为已读
  r = await api('/api/forum/threads/' + thread1.id, ADMIN_RAW);
  assert(r.status === 200 && r.body.id === thread1.id, '帖子详情失败：' + r.status);
  adminMsg = db.prepare('SELECT * FROM messages WHERE id = ?').get(adminMsg.id);
  assert(adminMsg.read_at, '打开帖子后消息未标记已读');

  // 多条评论；作者收到 reply 通知；@ 提及收到 mention 通知
  r = await api('/api/forum/threads/' + thread1.id + '/replies', BOB_RAW, json('POST', { body: '第一条回复' }));
  assert(r.status === 200 && r.body.reply && r.body.thread.reply_count === 1, '第 1 条回复失败：' + JSON.stringify(r.body));
  r = await api('/api/forum/threads/' + thread1.id + '/replies', ALICE_RAW, json('POST', { body: '第二条回复 @smoke-bob' }));
  assert(r.status === 200 && r.body.thread.reply_count === 2 && r.body.thread.replies.length === 2, '第 2 条回复失败：' + JSON.stringify(r.body));
  const replyMsg = db.prepare("SELECT * FROM messages WHERE username = ? AND category = 'forum' AND type = 'reply'").get('smoke-alice');
  assert(replyMsg && replyMsg.target_id === String(thread1.id), '帖子作者未收到回复消息');
  const bobMention = db.prepare("SELECT * FROM messages WHERE username = ? AND category = 'forum' AND type = 'mention'").get('smoke-bob');
  assert(bobMention && bobMention.target_id === String(thread1.id), '回复中的 @ 提及未通知');

  // 消息中心分类包含 forum
  r = await api('/api/messages?category=forum&page_size=30', BOB_RAW);
  assert(r.status === 200 && (r.body.items || []).length >= 2 && r.body.items.every((m) => m.category === 'forum'), '消息中心 forum 分类查询失败');
  r = await api('/api/messages/counts', BOB_RAW);
  assert(r.status === 200 && r.body.counts.forum.total >= 2, '消息计数缺少 forum：' + JSON.stringify(r.body.counts));

  // 论坛搜索：标题/关联工单/筛选
  r = await api('/api/forum/threads?q=' + encodeURIComponent(tk1.label || 'AIFix'), BOB_RAW);
  assert(r.status === 200 && (r.body.items || []).some((t) => t.id === thread1.id), '论坛关联工单搜索失败：' + JSON.stringify(r.body));
  r = await api('/api/forum/threads?filter=mentioned', BOB_RAW);
  assert(r.status === 200 && (r.body.items || []).some((t) => t.id === thread1.id), '@我的筛选失败：' + JSON.stringify(r.body));
  r = await api('/api/forum/threads?filter=mine', ALICE_RAW);
  assert(r.status === 200 && (r.body.items || []).some((t) => t.id === thread1.id), '我的帖子筛选失败');
  r = await api('/api/forum/threads?sort=new', BOB_RAW);
  assert(r.status === 200 && r.body.sort === 'new', '最新发布排序失败');

  // 匿名发帖：前台作者信息隐藏；数据库保留真实作者；不能按作者名搜到
  r = await api('/api/forum/threads', ALICE_RAW, json('POST', {
    title: '匿名讨论', body: '匿名内容不应该带作者信息', category: 'discuss', anonymous: true,
  }));
  assert(r.status === 200 && r.body.thread, '匿名发帖失败：' + r.status + ' ' + JSON.stringify(r.body));
  const anonThread = r.body.thread;
  assert(anonThread.anonymous === true && anonThread.author === 'anonymous' && anonThread.author_name === '匿名用户', '匿名发帖作者未隐藏：' + JSON.stringify(anonThread));
  assert(anonThread.mine === true, '匿名发帖未出现在我的帖子');
  const anonAuthorLeak = JSON.stringify({
    author: anonThread.author,
    author_name: anonThread.author_name,
    last_reply_by: anonThread.last_reply_by,
    last_reply_by_name: anonThread.last_reply_by_name,
  });
  assert(!anonAuthorLeak.includes('smoke-alice'), '匿名发帖响应泄露作者：' + anonAuthorLeak);
  const anonThreadRow = db.prepare('SELECT author, anonymous FROM forum_threads WHERE id = ?').get(anonThread.id);
  assert(anonThreadRow.author === 'smoke-alice' && anonThreadRow.anonymous === 1, '匿名发帖未保留真实作者');
  r = await api('/api/forum/threads?filter=mine', ALICE_RAW);
  assert(r.status === 200 && (r.body.items || []).some((t) => t.id === anonThread.id), '匿名帖子不在「我的帖子」中');
  r = await api('/api/forum/threads?q=smoke-alice', BOB_RAW);
  assert(r.status === 200 && !(r.body.items || []).some((t) => t.id === anonThread.id), '按作者名搜索泄露匿名帖子');
  r = await api('/api/forum/threads/' + anonThread.id, ADMIN_RAW);
  assert(r.status === 200 && r.body.anonymous === true && r.body.author === 'anonymous' && r.body.author_name === '匿名用户', '管理员读取匿名帖子泄露作者');

  // 匿名评论：回复和帖子最后回复人隐藏；消息中心不泄露真实作者
  r = await api('/api/forum/threads', BOB_RAW, json('POST', {
    title: '普通帖子', body: '用于测试匿名评论', category: 'discuss',
  }));
  assert(r.status === 200, '创建普通帖子失败');
  const normalThread = r.body.thread;
  r = await api('/api/forum/threads/' + normalThread.id + '/replies', ALICE_RAW, json('POST', {
    body: '匿名评论内容', anonymous: true,
  }));
  assert(r.status === 200 && r.body.reply, '匿名评论失败：' + r.status + ' ' + JSON.stringify(r.body));
  assert(r.body.reply.anonymous === true && r.body.reply.author === 'anonymous' && r.body.reply.author_name === '匿名用户', '匿名评论作者未隐藏：' + JSON.stringify(r.body.reply));
  assert(r.body.thread.last_reply_by === 'anonymous' && r.body.thread.last_reply_by_name === '匿名用户', '匿名评论的最后回复人泄露：' + JSON.stringify(r.body.thread));
  const anonReplyRow = db.prepare('SELECT author, anonymous FROM forum_replies WHERE id = ?').get(r.body.reply.id);
  assert(anonReplyRow.author === 'smoke-alice' && anonReplyRow.anonymous === 1, '匿名评论未保留真实作者');
  const replyNotice = db.prepare("SELECT * FROM messages WHERE username = ? AND category = 'forum' AND type = 'reply' AND target_id = ? ORDER BY id DESC LIMIT 1")
    .get('smoke-bob', String(normalThread.id));
  assert(replyNotice && replyNotice.actor === 'anonymous' && replyNotice.body.includes('匿名用户') && !replyNotice.body.includes('smoke-alice'), '匿名评论消息通知泄露作者：' + JSON.stringify(replyNotice));
  r = await api('/api/forum/threads/' + normalThread.id + '/replies', ALICE_RAW, json('POST', {
    body: '匿名评论 @smoke-bob 请看', anonymous: true,
  }));
  assert(r.status === 200, '带 @ 的匿名评论失败：' + r.status);
  const anonMentionNotice = db.prepare("SELECT * FROM messages WHERE username = ? AND category = 'forum' AND type = 'mention' AND target_id = ? ORDER BY id DESC LIMIT 1")
    .get('smoke-bob', String(normalThread.id));
  assert(anonMentionNotice && anonMentionNotice.actor === 'anonymous' && anonMentionNotice.body.includes('匿名用户') && !anonMentionNotice.body.includes('smoke-alice'), '匿名评论 @ 通知泄露作者：' + JSON.stringify(anonMentionNotice));
  r = await api('/api/forum/threads/' + normalThread.id, BOB_RAW);
  assert(r.status === 200 && r.body.replies.every((reply) => !reply.author || !reply.author.includes('smoke-alice')), '帖子详情泄露匿名评论作者');

  // 关联第二项目工单 + 项目权限
  r = await api('/api/forum/threads', ALICE_RAW, json('POST', {
    title: '项目二工单讨论', body: '项目二工单 PART-B OP20', category: 'help', tickets: [ticket2Id],
  }));
  assert(r.status === 200, '项目二关联工单发帖失败：' + r.status + ' ' + JSON.stringify(r.body));
  const thread2 = r.body.thread;
  r = await api('/api/forum/threads', BOB_RAW, json('POST', {
    title: '越权关联', body: '应被拒绝', category: 'discuss', tickets: [ticket2Id],
  }));
  assert(r.status === 400, '无权限关联工单未被拒绝：' + r.status);
  r = await api('/api/forum/tickets?project_id=' + p2 + '&template_id=' + tpl2 + '&q=PART-B', ALICE_RAW);
  assert(r.status === 200 && (r.body.items || []).some((x) => x.id === ticket2Id), '项目二模板/关键词过滤失败');
  r = await api('/api/forum/threads/' + thread2.id, BOB_RAW);
  assert(r.status === 200 && (r.body.tickets || []).length === 0, '无权限项目的关联工单泄露到帖子详情');
  r = await api('/api/forum/threads/' + thread2.id, ALICE_RAW);
  assert(r.status === 200 && (r.body.tickets || []).some((x) => x.id === ticket2Id), '有权限用户看不到项目二关联工单');

  // 管理员置顶/锁定/解锁；普通用户不能管理
  r = await api('/api/forum/threads/' + thread2.id, ALICE_RAW, json('PATCH', { pinned: true }));
  assert(r.status === 403, '普通用户可置顶帖子：' + r.status);
  r = await api('/api/forum/threads/' + thread2.id, ADMIN_RAW, json('PATCH', { pinned: true, locked: true }));
  assert(r.status === 200 && r.body.thread.pinned === true && r.body.thread.locked === true, '管理员置顶/锁定失败：' + JSON.stringify(r.body));
  r = await api('/api/forum/threads/' + thread2.id + '/replies', ALICE_RAW, json('POST', { body: '锁定后回复' }));
  assert(r.status === 403, '锁定帖子仍可回复：' + r.status);
  r = await api('/api/forum/threads/' + thread2.id, ADMIN_RAW, json('PATCH', { pinned: false, locked: false }));
  assert(r.status === 200 && r.body.thread.pinned === false && r.body.thread.locked === false, '管理员解锁失败');

  // 普通用户不能删除；管理员删除会清理评论、关联和消息
  r = await api('/api/forum/threads/' + thread2.id, BOB_RAW, { method: 'DELETE' });
  assert(r.status === 403, '普通用户可删除帖子：' + r.status);
  r = await api('/api/forum/threads/' + thread1.id, ADMIN_RAW, { method: 'DELETE' });
  assert(r.status === 200, '管理员删除帖子失败：' + r.status);
  r = await api('/api/forum/threads/' + thread1.id, ADMIN_RAW);
  assert(r.status === 404, '删除后帖子仍可读取：' + r.status);
  const leftReplies = db.prepare('SELECT COUNT(*) AS c FROM forum_replies WHERE thread_id = ?').get(thread1.id).c;
  const leftLinks = db.prepare('SELECT COUNT(*) AS c FROM forum_thread_tickets WHERE thread_id = ?').get(thread1.id).c;
  const leftMsgs = db.prepare("SELECT COUNT(*) AS c FROM messages WHERE category = 'forum' AND target_id = ?").get(String(thread1.id)).c;
  assert(leftReplies === 0 && leftLinks === 0 && leftMsgs === 0, '删除帖子未清理关联数据');

  db.close();
  console.log('OK：论坛发帖/评论/@提及/关联工单检索/消息通知/管理员管理/权限均通过');
}

(async () => {
  try {
    await run();
  } catch (e) {
    console.error('FAIL：' + e.message);
    if (logs) console.error(logs.slice(-2500));
    process.exitCode = 1;
  } finally {
    if (child) {
      child.kill();
      await new Promise((resolve) => {
        const timer = setTimeout(resolve, 3000);
        child.once('exit', () => { clearTimeout(timer); resolve(); });
      });
    }
    try { fs.rmSync(TEMP, { recursive: true, force: true }); } catch {}
  }
})();
