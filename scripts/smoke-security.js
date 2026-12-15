#!/usr/bin/env node
'use strict';

/**
 * 安全冒烟测试（不依赖 Gogs）：
 * - /media/* 未登录拒绝、按项目成员/日志分享关系放行或拒绝
 * - 会话令牌以散列存储、过期会话失效、管理员会话接口不返回明文令牌、强制下线生效
 *
 * 用法：node scripts/smoke-security.js
 * 需要先 npm install（服务端依赖 express 等）。
 */

const { spawn } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.SMOKE_PORT || 18099);
const BASE = `http://127.0.0.1:${PORT}`;
const TEMP = fs.mkdtempSync(path.join(os.tmpdir(), 'workbench-smoke-'));
const DATA_DIR = path.join(TEMP, 'data');
const SYSTEM_BACKUP_DIR = path.join(TEMP, 'system-backups');

const ADMIN_RAW = 'smoke-admin-raw-token-1234567890';
const OUTSIDER_RAW = 'smoke-outsider-raw-token-1234567890';
const OWNER_RAW = 'smoke-owner-raw-token-1234567890';
const EXPIRED_RAW = 'smoke-expired-raw-token-1234567890';
const REVOKE_RAW = 'smoke-revoke-raw-token-1234567890';

const hash = (raw) => crypto.createHash('sha256').update(String(raw)).digest('hex');
const cookie = (raw) => `wb_session=${raw}`;

let child = null;
let logs = '';

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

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

async function status(pathname, rawToken) {
  const options = rawToken ? { headers: { Cookie: cookie(rawToken) } } : {};
  const res = await fetch(BASE + pathname, options);
  return res.status;
}

function addSession(db, raw, username, createdAt) {
  db.prepare('INSERT INTO sessions (token, username, created_at, gogs_cookie, gogs_admin) VALUES (?, ?, ?, ?, 0)')
    .run(hash(raw), username, createdAt, '');
}

async function run() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  child = spawn(process.execPath, ['server/index.js'], {
    cwd: ROOT,
    env: {
      ...process.env,
      DATA_DIR,
      SYSTEM_BACKUP_DIR,
      CERT_DIR: path.join(TEMP, 'certs'),
      PORT: String(PORT),
      HTTPS_PORT: '18443',
      GOGS_URL: 'http://127.0.0.1:9',
      ADMIN_USER: 'smoke-admin',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.on('data', (chunk) => { logs += chunk.toString(); });
  child.stderr.on('data', (chunk) => { logs += chunk.toString(); });

  await waitHealth();

  const db = new DatabaseSync(path.join(DATA_DIR, 'workbench.sqlite'));
  const project = db.prepare('SELECT id FROM projects ORDER BY id LIMIT 1').get();
  const ticket = db.prepare('SELECT id FROM tickets ORDER BY id LIMIT 1').get();
  assert(project && ticket, '演示数据没有生成项目和工单');

  const now = new Date().toISOString();
  const old = new Date(Date.now() - 30 * 86400000).toISOString();
  addSession(db, ADMIN_RAW, 'smoke-admin', now);
  addSession(db, OUTSIDER_RAW, 'smoke-outsider', now);
  addSession(db, OWNER_RAW, 'journalowner', now);
  addSession(db, EXPIRED_RAW, 'smoke-admin', old);
  addSession(db, REVOKE_RAW, 'smoke-admin', now);

  const ticketDir = path.join(DATA_DIR, 'tickets', String(ticket.id), 'images');
  fs.mkdirSync(ticketDir, { recursive: true });
  fs.writeFileSync(path.join(ticketDir, 'smoke.txt'), 'ticket-media');
  const worklogDir = path.join(DATA_DIR, 'worklogs', String(project.id));
  fs.mkdirSync(worklogDir, { recursive: true });
  fs.writeFileSync(path.join(worklogDir, 'smoke.txt'), 'worklog-media');

  const addJournal = (username, sharedTo) => {
    const res = db.prepare('INSERT INTO journal_entries (username, title, content, shared_to, pinned, created_at, updated_at) VALUES (?, ?, ?, ?, 0, ?, ?)')
      .run(username, 'smoke', 'smoke', JSON.stringify(sharedTo), now, now);
    const id = Number(res.lastInsertRowid);
    const dir = path.join(DATA_DIR, 'journal', String(id));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'smoke.txt'), 'journal-media');
    db.prepare('INSERT INTO journal_files (entry_id, path, created_at) VALUES (?, ?, ?)').run(id, 'journal/' + id + '/smoke.txt', now);
    return id;
  };
  const sharedJournal = addJournal('journalowner', ['smoke-admin']);
  const privateJournal = addJournal('journalowner', []);

  const checks = [
    ['/media 未登录', await status('/media/tickets/' + ticket.id + '/images/smoke.txt'), 401],
    ['工单附件 管理员', await status('/media/tickets/' + ticket.id + '/images/smoke.txt', ADMIN_RAW), 200],
    ['工单附件 项目外用户', await status('/media/tickets/' + ticket.id + '/images/smoke.txt', OUTSIDER_RAW), 403],
    ['项目日志 管理员', await status('/media/worklogs/' + project.id + '/smoke.txt', ADMIN_RAW), 200],
    ['项目日志 项目外用户', await status('/media/worklogs/' + project.id + '/smoke.txt', OUTSIDER_RAW), 403],
    ['个人日志 被分享者', await status('/media/journal/' + sharedJournal + '/smoke.txt', ADMIN_RAW), 200],
    ['个人日志 未被分享', await status('/media/journal/' + sharedJournal + '/smoke.txt', OUTSIDER_RAW), 403],
    ['个人日志 私有', await status('/media/journal/' + privateJournal + '/smoke.txt', ADMIN_RAW), 403],
    ['过期会话', await status('/api/me', EXPIRED_RAW), 401],
  ];
  for (const [name, actual, expected] of checks) {
    assert(actual === expected, name + '：期望 ' + expected + '，实际 ' + actual);
  }

  const sessionsRes = await fetch(BASE + '/api/admin/sessions', { headers: { Cookie: cookie(ADMIN_RAW) } });
  assert(sessionsRes.ok, '管理员会话接口不可用');
  const sessions = await sessionsRes.json();
  const item = (sessions.items || [])[0];
  assert(item && item.id && !('token' in item), '管理员会话接口仍返回明文 token');

  const target = (sessions.items || []).find((row) => row.id === hash(REVOKE_RAW));
  assert(target, '找不到待下线的测试会话');
  const revokeRes = await fetch(BASE + '/api/admin/sessions/revoke', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie(ADMIN_RAW) },
    body: JSON.stringify({ id: target.id }),
  });
  assert(revokeRes.ok, '强制下线接口失败');
  assert(await status('/api/me', REVOKE_RAW) === 401, '强制下线后会话仍然有效');

  const stored = db.prepare('SELECT token FROM sessions').all();
  assert(stored.every((row) => /^[0-9a-f]{64}$/.test(String(row.token))), '会话表中仍有非散列令牌');
  db.close();

  console.log('OK：媒体鉴权、会话散列/过期、管理员会话接口、强制下线均通过');
}

(async () => {
  try {
    await run();
  } catch (e) {
    console.error('FAIL：' + e.message);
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
