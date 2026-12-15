#!/usr/bin/env node
'use strict';

/**
 * 结果模型预览冒烟测试（不依赖 Gogs）：
 * - 模板 result_model_path 保存/归一化/非法路径拒绝
 * - zip 上传解压到任务目录（不再保存 zip）
 * - 文件夹上传补丁落盘
 * - 最新任务结果模型解析：FCStd 优先（含颜色文件）、无 FCStd 回退 STP、无模型提示
 * - run 文件 inline 输出、跨项目/未登录拒绝
 *
 * 用法：node scripts/smoke-result-model.js
 * 需要先 npm install（服务端依赖 express、yazl 等）。
 */

const { spawn } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const yazl = require('yazl');
const { DatabaseSync } = require('node:sqlite');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.SMOKE_PORT || 18101);
const BASE = `http://127.0.0.1:${PORT}`;
const TEMP = fs.mkdtempSync(path.join(os.tmpdir(), 'workbench-result-model-'));
const DATA_DIR = path.join(TEMP, 'data');
const SYSTEM_BACKUP_DIR = path.join(TEMP, 'system-backups');

const ADMIN_RAW = 'smoke-result-admin-token-1234567890';
const OUTSIDER_RAW = 'smoke-result-outsider-token-1234567890';
const hash = (raw) => crypto.createHash('sha256').update(String(raw)).digest('hex');
const cookie = (raw) => `wb_session=${raw}`;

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

function addSession(db, raw, username) {
  db.prepare('INSERT INTO sessions (token, username, created_at, gogs_cookie, gogs_admin) VALUES (?, ?, ?, ?, 0)')
    .run(hash(raw), username, new Date().toISOString(), '');
}

function makeZip(files) {
  return new Promise((resolve, reject) => {
    const zip = new yazl.ZipFile();
    for (const [name, content] of Object.entries(files)) zip.addBuffer(Buffer.from(content), name);
    zip.end();
    const chunks = [];
    zip.outputStream.on('data', (chunk) => chunks.push(chunk));
    zip.outputStream.on('end', () => resolve(Buffer.concat(chunks)));
    zip.outputStream.on('error', reject);
  });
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
  const ticket = db.prepare('SELECT * FROM tickets ORDER BY id LIMIT 1').get();
  assert(project && ticket, '演示数据没有生成项目和工单');
  const template = ticket.template_id
    ? db.prepare('SELECT * FROM ticket_templates WHERE id = ?').get(ticket.template_id)
    : db.prepare('SELECT * FROM ticket_templates WHERE project_id = ? ORDER BY id LIMIT 1').get(project.id);
  assert(template, '演示数据没有生成工单模板');
  addSession(db, ADMIN_RAW, 'smoke-admin');
  addSession(db, OUTSIDER_RAW, 'smoke-outsider');

  // 模板相对路径：反斜杠归一化 + 非法路径拒绝
  let r = await api('/api/templates/' + template.id, ADMIN_RAW, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ result_model_path: '..\\outside.FCStd' }),
  });
  assert(r.status === 400, '非法相对路径未被拒绝：' + r.status);
  r = await api('/api/templates/' + template.id, ADMIN_RAW, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ result_model_path: 'complete\\complete.FCStd' }),
  });
  assert(r.status === 200, '模板保存失败：' + r.status + ' ' + JSON.stringify(r.body));
  assert(r.body.result_model_path === 'complete/complete.FCStd', '模板路径未归一化：' + r.body.result_model_path);

  // zip 上传：FCStd 与 STP 同时存在，结果模型应优先 FCStd
  const zip = await makeZip({
    'complete/complete.FCStd': 'PK\u0003\u0004 FCStd',
    'complete/complete.stp': 'ISO-10303-21;',
    'complete/complete.preview.ShapeAppearance': 'shape-appearance',
    'Document.xml': '<Document/>',
  });
  r = await api('/api/tickets/' + ticket.id + '/runs/upload?name=result.zip', ADMIN_RAW, {
    method: 'POST',
    headers: { 'Content-Type': 'application/zip' },
    body: zip,
  });
  assert(r.status === 200, 'zip 上传失败：' + r.status + ' ' + JSON.stringify(r.body));
  const run1 = db.prepare('SELECT * FROM runs WHERE ticket_id = ? ORDER BY id DESC LIMIT 1').get(ticket.id);
  assert(run1, '上传后没有 runs 记录');
  const runDir = path.join(DATA_DIR, run1.dir);
  assert(fs.existsSync(path.join(runDir, 'complete', 'complete.FCStd')), 'zip 未解压为任务文件夹');
  assert(fs.existsSync(path.join(runDir, 'complete', 'complete.stp')), 'zip 内 STP 缺失');
  assert(!fs.existsSync(path.join(runDir, 'result.zip')), '任务文件夹内仍保存了 zip');

  r = await api('/api/tickets/' + ticket.id + '/result-model', ADMIN_RAW);
  assert(r.status === 200 && r.body.available === true, 'zip 任务结果模型不可用：' + JSON.stringify(r.body));
  assert(r.body.kind === 'fcstd' && r.body.path === 'complete/complete.FCStd', '优先 FCStd 失败：' + JSON.stringify(r.body));
  assert(r.body.run_id === run1.id && r.body.name === 'complete.FCStd', '结果模型 run/name 不正确：' + JSON.stringify(r.body));

  r = await api('/api/runs/' + run1.id + '/file?path=complete/complete.FCStd&inline=1', ADMIN_RAW);
  assert(r.status === 200, 'run 文件内联读取失败：' + r.status);
  assert(/^inline;/.test(r.res.headers.get('content-disposition') || ''), 'inline 模式 Content-Disposition 不正确');
  assert(r.res.headers.get('x-content-type-options') === 'nosniff', '缺少 nosniff 响应头');

  // 文件夹上传：只上传 STP，最新任务应回退 STP
  r = await api('/api/projects/' + project.id + '/tickets/folder/init', ADMIN_RAW, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ticket_id: ticket.id, name: 'folder-task', tested_at: '2026-12-15T12:00' }),
  });
  assert(r.status === 200 && r.body.run_id, 'folder/init 失败：' + JSON.stringify(r.body));
  const runId2 = r.body.run_id;
  r = await api('/api/runs/' + runId2 + '/files?path=complete/complete.stp', ADMIN_RAW, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/octet-stream' },
    body: Buffer.from('ISO-10303-21;'),
  });
  assert(r.status === 200, '文件夹上传落盘失败：' + r.status + ' ' + JSON.stringify(r.body));
  r = await api('/api/runs/' + runId2 + '/finalize', ADMIN_RAW, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ task_name: 'folder-task' }),
  });
  assert(r.status === 200, 'finalize 失败：' + r.status + ' ' + JSON.stringify(r.body));

  r = await api('/api/tickets/' + ticket.id + '/result-model', ADMIN_RAW);
  assert(r.body.available === true && r.body.kind === 'stp' && r.body.path === 'complete/complete.stp', 'STP 回退失败：' + JSON.stringify(r.body));

  // 任务文件夹多包一层时，配置路径 complete/complete.FCStd 仍应在任务目录内找到，且 FCStd 优先
  r = await api('/api/projects/' + project.id + '/tickets/folder/init', ADMIN_RAW, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ticket_id: ticket.id, name: 'nested-task', tested_at: '2026-12-15T12:30' }),
  });
  assert(r.status === 200 && r.body.run_id, 'nested folder/init 失败：' + JSON.stringify(r.body));
  const runId3 = r.body.run_id;
  r = await api('/api/runs/' + runId3 + '/files?path=task-folder/complete/complete.FCStd', ADMIN_RAW, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/octet-stream' },
    body: Buffer.from('PK\u0003\u0004 FCStd'),
  });
  assert(r.status === 200, 'nested FCStd 写入失败：' + r.status);
  r = await api('/api/runs/' + runId3 + '/files?path=task-folder/complete/complete.stp', ADMIN_RAW, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/octet-stream' },
    body: Buffer.from('ISO-10303-21;'),
  });
  assert(r.status === 200, 'nested STP 写入失败：' + r.status);
  r = await api('/api/runs/' + runId3 + '/finalize', ADMIN_RAW, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ task_name: 'nested-task' }),
  });
  assert(r.status === 200, 'nested finalize 失败：' + r.status);
  r = await api('/api/tickets/' + ticket.id + '/result-model', ADMIN_RAW);
  assert(r.body.available === true && r.body.kind === 'fcstd' && r.body.path === 'task-folder/complete/complete.FCStd', '嵌套任务文件夹解析失败：' + JSON.stringify(r.body));

  // 最新任务没有模型（且不含 FCStd/STP）
  const zip2 = await makeZip({ 'complete/readme.txt': 'no model' });
  r = await api('/api/tickets/' + ticket.id + '/runs/upload?name=none.zip', ADMIN_RAW, {
    method: 'POST',
    headers: { 'Content-Type': 'application/zip' },
    body: zip2,
  });
  assert(r.status === 200, '无模型 zip 上传失败：' + r.status);
  r = await api('/api/tickets/' + ticket.id + '/result-model', ADMIN_RAW);
  assert(r.status === 200 && r.body.available === false, '无模型任务仍返回可用：' + JSON.stringify(r.body));
  assert(/没有找到结果模型/.test(r.body.reason || ''), '无模型提示不正确：' + JSON.stringify(r.body));

  r = await api('/api/tickets/' + ticket.id + '/result-model', OUTSIDER_RAW);
  assert(r.status === 403, '项目外用户可读取结果模型：' + r.status);
  r = await api('/api/tickets/' + ticket.id + '/result-model');
  assert(r.status === 401, '未登录用户可读取结果模型：' + r.status);

  // 模板未配置时提示
  r = await api('/api/templates/' + template.id, ADMIN_RAW, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ result_model_path: '' }),
  });
  assert(r.status === 200, '清空模板路径失败：' + r.status);
  r = await api('/api/tickets/' + ticket.id + '/result-model', ADMIN_RAW);
  assert(r.body.available === false && /未配置结果模型相对路径/.test(r.body.reason || ''), '未配置提示不正确：' + JSON.stringify(r.body));

  db.close();
  console.log('OK：模板路径、zip 解压存储、文件夹上传、结果模型 FCStd 优先/STP 回退/缺失提示、权限均通过');
}

(async () => {
  try {
    await run();
  } catch (e) {
    console.error('FAIL：' + e.message);
    if (logs) console.error(logs.slice(-2000));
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
