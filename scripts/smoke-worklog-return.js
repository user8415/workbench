#!/usr/bin/env node
'use strict';

/**
 * 回归测试：项目日志里打开关联工单抽屉 → 查看详情 → 返回，必须回到日志页，
 * 而不是工单列表。
 *
 * 用法：node scripts/smoke-worklog-return.js
 */

const { spawn } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.SMOKE_NAV_PORT || 18104);
const BASE = `http://127.0.0.1:${PORT}`;
const TEMP = fs.mkdtempSync(path.join(os.tmpdir(), 'workbench-nav-'));
const DATA_DIR = path.join(TEMP, 'data');
const RAW_TOKEN = 'smoke-nav-admin-token-1234567890';
const hash = (raw) => crypto.createHash('sha256').update(String(raw)).digest('hex');

let child = null;
let logs = '';
let browser = null;

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
function assert(condition, message) { if (!condition) throw new Error(message); }

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p));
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

async function run() {
  const puppeteer = require('puppeteer-core');
  const chrome = findChrome();
  assert(chrome, '未找到 Chrome/Edge 可执行文件，请设置 CHROME_PATH');

  fs.mkdirSync(DATA_DIR, { recursive: true });
  child = spawn(process.execPath, ['server/index.js'], {
    cwd: ROOT,
    env: {
      ...process.env,
      DATA_DIR,
      SYSTEM_BACKUP_DIR: path.join(TEMP, 'system-backups'),
      CERT_DIR: path.join(TEMP, 'certs'),
      PORT: String(PORT),
      HTTPS_PORT: '18464',
      GOGS_URL: 'http://127.0.0.1:9',
      ADMIN_USER: 'smoke-nav-admin',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.on('data', (chunk) => { logs += chunk.toString(); });
  child.stderr.on('data', (chunk) => { logs += chunk.toString(); });
  await waitHealth();

  const db = new DatabaseSync(path.join(DATA_DIR, 'workbench.sqlite'));
  db.prepare('INSERT INTO sessions (token, username, created_at, gogs_cookie, gogs_admin) VALUES (?, ?, ?, ?, ?)')
    .run(hash(RAW_TOKEN), 'smoke-nav-admin', new Date().toISOString(), '', 1);
  db.close();

  browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--window-size=1600,950'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 950 });
  await page.setCookie({ name: 'wb_session', value: RAW_TOKEN, domain: '127.0.0.1', path: '/' });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => {
    const el = document.querySelector('#app');
    return !!(el && el._vnode && el._vnode.component && el._vnode.component.proxy);
  });

  const opened = await page.evaluate(async () => {
    const app = document.querySelector('#app')._vnode.component.proxy;
    const pid = app.projects[0].id;
    await app.selectProject(pid);
    await app.loadTickets();
    const ticket = app.tickets[0];
    if (!ticket) return { error: 'no ticket seeded' };
    app.view = 'worklog';
    app.openTicketDrawer(ticket);
    return { ticketId: ticket.id };
  });
  assert(!opened.error, opened.error || '无法准备测试数据');

  await page.waitForSelector('.drawer-actions button', { timeout: 10000 });
  const clicked = await page.evaluate(() => {
    const button = [...document.querySelectorAll('.drawer-actions button')]
      .find((el) => el.textContent.includes('查看详情'));
    if (!button) return false;
    button.click();
    return true;
  });
  assert(clicked, '抽屉中没有「查看详情」按钮');
  await page.waitForFunction(() => {
    const el = document.querySelector('#app');
    return el && el._vnode && el._vnode.component && el._vnode.component.proxy.view === 'detail';
  }, { timeout: 10000 });

  const state = await page.evaluate(() => {
    const app = document.querySelector('#app')._vnode.component.proxy;
    const back = document.querySelector('.crumbs .linkbtn');
    return {
      detailFrom: app.detailFrom,
      backText: back ? back.textContent.trim() : '',
      headBackText: document.querySelector('.phead-r .btn.ghost')?.textContent.trim() || '',
    };
  });
  assert(state.detailFrom === 'worklog', '从日志进入详情后 detailFrom 应为 worklog，实际为 ' + state.detailFrom);
  assert(state.backText.includes('返回日志'), '面包屑返回按钮未显示「返回日志」：' + state.backText);
  assert(state.headBackText.includes('返回日志'), '头部返回按钮未显示「返回日志」：' + state.headBackText);

  await page.click('.crumbs .linkbtn');
  await page.waitForFunction(() => {
    const el = document.querySelector('#app');
    return el && el._vnode && el._vnode.component && el._vnode.component.proxy.view !== 'detail';
  }, { timeout: 10000 });
  const after = await page.evaluate(() => {
    const app = document.querySelector('#app')._vnode.component.proxy;
    return { view: app.view, detailFrom: app.detailFrom };
  });
  assert(after.view === 'worklog', '返回后应回到日志页 worklog，实际为 ' + after.view);
  assert(!errors.length, '页面存在错误：' + errors.join(' | '));
  console.log('OK：日志关联工单详情返回日志页通过');
}

(async () => {
  try {
    await run();
  } catch (e) {
    console.error('FAIL：' + (e && e.message ? e.message : e));
    if (logs) console.error('--- 服务日志（尾部）---\n' + logs.slice(-4000));
    process.exitCode = 1;
  } finally {
    try { if (browser) await browser.close(); } catch {}
    try { if (child) child.kill(); } catch {}
    await sleep(300);
    try { fs.rmSync(TEMP, { recursive: true, force: true }); } catch {}
  }
})();