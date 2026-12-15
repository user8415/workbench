/* 项目代码贡献统计：直接读取 Gogs 裸仓库，git log --numstat，按成员聚合。
   默认按后缀统计（默认 .py）；项目可维护“文件白名单”，白名单文件不受后缀/测试/排除限制。
   支持按自然日（date=YYYY-MM-DD）查看当天代码量。test 代码默认单独统计但不进入主口径。 */
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const path = require('node:path');
const fs = require('node:fs');

const execFileAsync = promisify(execFile);
const REPO_ROOT = process.env.GOGS_REPO_ROOT || '/home/git/gogs-repositories';
const GIT_BIN = process.env.GIT_BIN || 'git';
const DAY_MS = 86400000;
const CACHE_TTL = 120000;
const RANGES = new Set([1, 7, 30, 90, 180, 365, 730]);
const cache = new Map();

const pad2 = (n) => String(n).padStart(2, '0');
const dateKey = (ts) => {
  const d = new Date(ts);
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
};
const shortDate = (ts) => {
  const d = new Date(ts);
  return pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
};
const shortDateTime = (ts) => {
  const d = new Date(ts);
  return shortDate(ts) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
};
const normalizeAuthor = (name) => String(name || '').trim().toLowerCase().replace(/\s+/g, ' ') || '未知';

function normalizeExt(value) {
  const s = String(value || '').trim().toLowerCase().replace(/^\./, '');
  return /^[a-z0-9+_-]{1,12}$/.test(s) ? s : 'py';
}

function normalizeFile(value) {
  const s = String(value || '').trim().replace(/\\/g, '/').replace(/^\/+/, '');
  if (!s || s.includes('..') || s.length > 500) return '';
  return s;
}

// 自然日：按服务器本地时区解析，返回当天 00:00 到次日 00:00 的时间戳区间
function normalizeDate(value) {
  const s = String(value || '').trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const start = new Date(y, mo - 1, d);
  if (start.getFullYear() !== y || start.getMonth() !== mo - 1 || start.getDate() !== d) return null;
  const end = new Date(y, mo - 1, d + 1);
  return { key: s, start: start.getTime(), end: end.getTime() };
}

// 文件名排除子串：支持逗号/空白分隔，允许写成 *test*，去掉首尾星号后按子串匹配
function normalizeExcludes(value) {
  const raw = Array.isArray(value) ? value.join(',') : String(value || '');
  const terms = raw.split(/[,，;；\s]+/)
    .map((s) => s.trim().replace(/^\*+|\*+$/g, '').toLowerCase())
    .filter(Boolean);
  return [...new Set(terms)].slice(0, 10);
}

function isExcludedFile(file, excludes) {
  if (!excludes || !excludes.length) return false;
  const base = String(file || '').replace(/\\/g, '/').split('/').pop().toLowerCase();
  return excludes.some((term) => base.includes(term));
}

function isTestPath(file) {
  const p = String(file || '').replace(/\\/g, '/');
  return /(^|\/)(test|tests|__tests__|spec|specs)\//i.test(p)
    || /(^|\/)test_[^/]*\.[a-z0-9]+$/i.test(p)
    || /(^|\/)conftest\.py$/i.test(p)
    || /(^|\/)[^/]*_test\.[a-z0-9]+$/i.test(p)
    || /\.(test|spec)\.[a-z0-9]+$/i.test(p);
}

function moduleLabel(file) {
  const parts = String(file || '').replace(/\\/g, '/').split('/').filter(Boolean);
  if (parts.length > 1) parts.pop(); // 去掉文件名，只保留文件夹
  if (!parts.length) return '根目录';
  const shorten = (s) => String(s).replace(/^fixture_/i, '').replace(/_subsystem$/i, '');
  const first = shorten(parts[0]);
  const second = parts[1] ? shorten(parts[1]) : '';
  const label = second ? first + '/' + second : first;
  return label || '其他';
}

function resolveRepo(gogsRepo) {
  const raw = String(gogsRepo || '').trim();
  if (!raw || !raw.includes('/')) return '';
  const parts = raw.split('/');
  if (parts.length !== 2) return '';
  const [owner, name] = parts;
  if (!owner || !name) return '';
  if (owner.includes('..') || name.includes('..') || /[\\/]/.test(owner + name)) return '';
  const candidates = [
    path.join(REPO_ROOT, owner, name + '.git'),
    path.join(REPO_ROOT, owner.toLowerCase(), name.toLowerCase() + '.git'),
    path.join(REPO_ROOT, owner.toLowerCase(), name + '.git'),
  ];
  for (const p of candidates) {
    try {
      if (fs.existsSync(path.join(p, 'HEAD'))) return p;
    } catch {}
  }
  return '';
}

async function runGit(repo, args) {
  const { stdout } = await execFileAsync(
    GIT_BIN,
    ['-c', 'safe.directory=' + repo, '--git-dir', repo, ...args],
    { maxBuffer: 64 * 1024 * 1024, timeout: 60000 },
  );
  return stdout;
}

// HEAD 可能指向尚未提交的默认分支（如 master），而实际提交在 main 上。
async function resolveRepoRef(repo) {
  let branch = '';
  try {
    branch = (await runGit(repo, ['symbolic-ref', '--short', 'HEAD'])).trim();
  } catch {}
  try {
    await runGit(repo, ['rev-parse', '--verify', '--quiet', 'HEAD']);
    return { ref: 'HEAD', branch, error: '' };
  } catch {
    let fallback = '';
    try {
      const out = await runGit(repo, ['for-each-ref', '--sort=-committerdate', '--format=%(refname:short)', 'refs/heads']);
      fallback = out.trim().split(/\r?\n/).filter(Boolean)[0] || '';
    } catch {}
    if (!fallback) {
      try {
        const out = await runGit(repo, ['for-each-ref', '--sort=-creatordate', '--format=%(refname:short)', 'refs/tags']);
        fallback = out.trim().split(/\r?\n/).filter(Boolean)[0] || '';
      } catch {}
    }
    if (!fallback) return { ref: '', branch: '', error: '仓库还没有任何提交（默认分支为空）' };
    return { ref: fallback, branch: fallback, error: '' };
  }
}

function parseCommitLine(line) {
  if (!line.startsWith('COMMIT\t')) return null;
  const parts = line.split('\t');
  if (parts.length < 6) return null;
  const ts = Date.parse(parts[4]);
  if (!Number.isFinite(ts)) return null;
  return {
    sha: parts[1] || '',
    name: parts[2] || '未知',
    email: parts[3] || '',
    date: parts[4],
    ts,
    subject: parts.slice(5).join('\t'),
  };
}

function parseCommitLog(text) {
  const out = [];
  for (const line of text.split('\n')) {
    const c = parseCommitLine(line);
    if (c) out.push(c);
  }
  return out;
}

function parseCodeLog(text, { excludeTests = true, excludes = [], whitelist = new Set(), collectFiles = false } = {}) {
  const out = [];
  let cur = null;
  for (const line of text.split('\n')) {
    if (line.startsWith('COMMIT\t')) {
      cur = { ...parseCommitLine(line), kept: false, add: 0, del: 0, testAdd: 0, testDel: 0, files: 0, testFiles: 0, excludedFiles: 0, modules: {}, fileStats: [] };
      if (cur.sha) out.push(cur);
      continue;
    }
    if (!cur || !line) continue;
    const parts = line.split('\t');
    if (parts.length < 3) continue;
    const add = Number(parts[0]);
    const del = Number(parts[1]);
    if (!Number.isFinite(add) || !Number.isFinite(del)) continue;
    const file = parts.slice(2).join('\t');
    if (!file) continue;
    const whitelisted = whitelist.has(file);
    if (!whitelisted && isExcludedFile(file, excludes)) {
      cur.excludedFiles += 1;
      continue;
    }
    const testFile = isTestPath(file);
    if (collectFiles) cur.fileStats.push({ path: file, add, del, test: testFile && !whitelisted, whitelisted });
    if (excludeTests && testFile && !whitelisted) {
      cur.testAdd += add;
      cur.testDel += del;
      cur.testFiles += 1;
    } else {
      cur.kept = true;
      cur.add += add;
      cur.del += del;
      cur.files += 1;
      const m = moduleLabel(file);
      cur.modules[m] = (cur.modules[m] || 0) + add;
    }
  }
  return out;
}

function makePlan(days, now, dateRange = null) {
  if (dateRange) {
    const buckets = [];
    for (let i = 0; i < 24; i++) {
      const s = dateRange.start + i * 3600000;
      buckets.push({
        start: s,
        end: s + 3600000,
        label: pad2(new Date(s).getHours()) + ':00',
        commits: 0,
        add: 0,
        del: 0,
      });
    }
    return { kind: 'fixed', start: dateRange.start, size: 3600000, buckets };
  }
  if (days === 365 || days === 730) {
    const first = new Date(now - days * DAY_MS);
    first.setDate(1);
    first.setHours(0, 0, 0, 0);
    const nowD = new Date(now);
    const buckets = [];
    const cur = new Date(first.getFullYear(), first.getMonth(), 1);
    const last = new Date(nowD.getFullYear(), nowD.getMonth(), 1);
    while (cur.getTime() <= last.getTime()) {
      const end = new Date(cur.getFullYear(), cur.getMonth() + 1, 1);
      buckets.push({
        start: cur.getTime(),
        end: end.getTime(),
        label: String(cur.getFullYear()).slice(2) + '-' + pad2(cur.getMonth() + 1),
        commits: 0,
        add: 0,
        del: 0,
      });
      cur.setMonth(cur.getMonth() + 1);
    }
    return { kind: 'month', buckets };
  }
  const cfg = {
    1: [24, 3600000],
    7: [7, DAY_MS],
    30: [10, 3 * DAY_MS],
    90: [13, 7 * DAY_MS],
    180: [13, 14 * DAY_MS],
  }[days] || [10, 3 * DAY_MS];
  const count = cfg[0];
  const size = cfg[1];
  const start = now - count * size;
  const buckets = [];
  for (let i = 0; i < count; i++) {
    const s = start + i * size;
    buckets.push({
      start: s,
      end: s + size,
      label: days === 1 ? pad2(new Date(s).getHours()) + ':00' : shortDate(s),
      commits: 0,
      add: 0,
      del: 0,
    });
  }
  return { kind: 'fixed', start, size, buckets };
}

function bucketIndex(plan, ts) {
  if (plan.kind === 'month') {
    for (let i = 0; i < plan.buckets.length; i++) {
      const b = plan.buckets[i];
      if (ts >= b.start && ts < b.end) return i;
    }
    return -1;
  }
  const idx = Math.floor((ts - plan.start) / plan.size);
  return idx >= 0 && idx < plan.buckets.length ? idx : -1;
}

function memberResolver(members, displayNames, aliases) {
  const byUser = new Map(members.map((m) => [String(m.username).toLowerCase(), m.username]));
  const byDisplay = new Map();
  for (const [username, display] of Object.entries(displayNames || {})) {
    if (display) byDisplay.set(String(display).trim().toLowerCase(), username);
  }
  const aliasMap = new Map((aliases || []).map((r) => [r.author_key, r.username]));
  return (identity) => {
    const key = identity.key;
    const alias = aliasMap.get(key);
    if (alias !== undefined) {
      if (!alias) return '';
      if (byUser.has(String(alias).toLowerCase())) return byUser.get(String(alias).toLowerCase());
      return '';
    }
    if (byUser.has(key)) return byUser.get(key);
    for (const email of identity.emails) {
      const local = String(email).split('@')[0].toLowerCase();
      if (byUser.has(local)) return byUser.get(local);
    }
    const displayUser = byDisplay.get(key);
    if (displayUser && byUser.has(String(displayUser).toLowerCase())) return byUser.get(String(displayUser).toLowerCase());
    return '';
  };
}

async function getCodeStats({ db, project, days = 30, gogsUrl = '', force = false, ext: rawExt = 'py', file: rawFile = '', exclude: rawExclude = '', date: rawDate = '' }) {
  const ext = normalizeExt(rawExt);
  const file = normalizeFile(rawFile);
  const excludes = normalizeExcludes(rawExclude);
  const dateRange = normalizeDate(rawDate);
  const range = RANGES.has(Number(days)) ? Number(days) : 30;
  const repo = resolveRepo(project.gogs_repo);
  const whitelist = db.prepare('SELECT path FROM project_code_files WHERE project_id = ? ORDER BY path').all(project.id)
    .map((row) => normalizeFile(row.path)).filter(Boolean);
  const whitelistSet = new Set(whitelist);
  const key = project.id + '|' + project.gogs_repo + '|' + range + '|' + ext + '|' + file + '|' + excludes.join(',')
    + '|' + (dateRange ? dateRange.key : '') + '|' + whitelist.join(',');
  const hit = cache.get(key);
  if (!force && hit && Date.now() - hit.at < CACHE_TTL) return hit.data;
  if (!repo) {
    return {
      available: false,
      reason: '未找到 Gogs 裸仓库：' + (project.gogs_repo || '未配置仓库'),
      days: range,
      repo: project.gogs_repo || '',
      ext,
      file,
      exclude: excludes,
      date: dateRange ? dateRange.key : '',
      whitelist,
    };
  }
  const started = Date.now();
  const now = Date.now();
  const windowStart = dateRange ? dateRange.start : now - range * DAY_MS;
  const windowEnd = dateRange ? dateRange.end : 0;
  // git --since/--until 按提交者时间过滤；日期视图多取前后两天，再按作者时间精确归日
  const since = new Date(dateRange ? dateRange.start - 2 * DAY_MS : windowStart).toISOString();
  const fmt = 'COMMIT%x09%H%x09%an%x09%ae%x09%aI%x09%s';
  const members = db.prepare('SELECT username, role FROM project_members WHERE project_id = ? ORDER BY username').all(project.id);
  const displayNames = {};
  for (const row of db.prepare('SELECT username, display_name FROM user_names').all()) {
    if (row.display_name) displayNames[row.username] = row.display_name;
  }
  const aliases = db.prepare('SELECT author_key, username FROM project_git_aliases WHERE project_id = ?').all(project.id);

  const resolved = await resolveRepoRef(repo);
  if (resolved.error) {
    return { available: false, reason: resolved.error, days: range, repo: project.gogs_repo || '', ext, file, exclude: excludes, date: dateRange ? dateRange.key : '', whitelist };
  }
  const ref = resolved.ref;
  const branch = resolved.branch;
  const specs = file
    ? [':(literal)' + file]
    : [...new Set(['*.' + ext, ...whitelist.map((p) => ':(literal)' + p)])];
  const pathspec = ['--', ...specs];
  const excludeTests = !file;
  const gitArgs = ['log', ref, '--since=' + since, '--no-merges', '--numstat', '--format=' + fmt, ...pathspec];
  if (dateRange) gitArgs.splice(3, 0, '--until=' + new Date(dateRange.end + 2 * DAY_MS).toISOString());

  let pyText = '';
  try {
    pyText = await runGit(repo, gitArgs);
  } catch (e) {
    const msg = e && e.code === 'ENOENT'
      ? '服务器未安装 git，无法统计代码贡献'
      : '读取 Git 历史失败：' + ((e && e.message) || '未知错误');
    console.error('[code-stats]', project.id, msg);
    return { available: false, reason: msg, days: range, repo: project.gogs_repo, branch, ext, file, exclude: excludes, date: dateRange ? dateRange.key : '', whitelist };
  }

  const pyCommits = parseCodeLog(pyText, { excludeTests, excludes, whitelist: whitelistSet, collectFiles: !!dateRange })
    .filter((c) => c.ts >= windowStart && (!dateRange || c.ts < windowEnd));
  // 只统计至少包含一个「未被排除文件」的 commit
  const commits = pyCommits.filter((c) => c.kept);
  const identities = new Map();
  const identity = (name, email) => {
    const k = normalizeAuthor(name);
    let x = identities.get(k);
    if (!x) {
      x = {
        key: k, author: String(name || '未知'), emails: new Set(),
        commits: 0, add: 0, del: 0, testAdd: 0, testDel: 0,
        files: 0, testFiles: 0, activeDays: new Set(), lastTs: 0, modules: {},
      };
      identities.set(k, x);
    }
    if (email) x.emails.add(email);
    return x;
  };
  for (const c of commits) {
    const x = identity(c.name, c.email);
    x.commits += 1;
    x.activeDays.add(dateKey(c.ts));
    if (c.ts > x.lastTs) x.lastTs = c.ts;
  }
  for (const c of pyCommits) {
    const x = identity(c.name, c.email);
    x.add += c.add;
    x.del += c.del;
    x.testAdd += c.testAdd;
    x.testDel += c.testDel;
    x.files += c.files;
    x.testFiles += c.testFiles;
    for (const [m, v] of Object.entries(c.modules || {})) x.modules[m] = (x.modules[m] || 0) + v;
  }

  const resolve = memberResolver(members, displayNames, aliases);
  const byUser = new Map();
  const unmatched = [];
  for (const x of identities.values()) {
    if (!(x.commits || x.add || x.del)) continue;
    const username = resolve(x);
    if (!username) {
      unmatched.push({
        author: x.author,
        emails: [...x.emails],
        commits: x.commits,
        pyAdd: x.add,
        pyDel: x.del,
        pyNet: x.add - x.del,
        testAdd: x.testAdd,
        testDel: x.testDel,
        activeDays: x.activeDays.size,
        lastTs: x.lastTs,
      });
      continue;
    }
    let a = byUser.get(username);
    if (!a) {
      a = {
        username, display_name: displayNames[username] || username, member: true,
        emails: new Set(), commits: 0, pyAdd: 0, pyDel: 0, testAdd: 0, testDel: 0,
        activeDays: new Set(), lastTs: 0, modules: {},
      };
      byUser.set(username, a);
    }
    a.commits += x.commits;
    a.pyAdd += x.add;
    a.pyDel += x.del;
    a.testAdd += x.testAdd;
    a.testDel += x.testDel;
    for (const e of x.emails) a.emails.add(e);
    for (const d of x.activeDays) a.activeDays.add(d);
    if (x.lastTs > a.lastTs) a.lastTs = x.lastTs;
    for (const [m, v] of Object.entries(x.modules || {})) a.modules[m] = (a.modules[m] || 0) + v;
  }

  const totalAdd = [...byUser.values()].reduce((s, a) => s + a.pyAdd, 0) + unmatched.reduce((s, a) => s + a.pyAdd, 0);
  const totalDel = [...byUser.values()].reduce((s, a) => s + a.pyDel, 0) + unmatched.reduce((s, a) => s + a.pyDel, 0);
  const testAdd = pyCommits.reduce((s, c) => s + (c.testAdd || 0), 0);
  const testDel = pyCommits.reduce((s, c) => s + (c.testDel || 0), 0);

  const authors = [...byUser.values()].map((a) => {
    const net = a.pyAdd - a.pyDel;
    return {
      username: a.username,
      display_name: a.display_name,
      member: a.member,
      emails: [...a.emails],
      commits: a.commits,
      pyAdd: a.pyAdd,
      pyDel: a.pyDel,
      pyNet: net,
      testAdd: a.testAdd,
      testDel: a.testDel,
      share: totalAdd ? Number(((a.pyAdd / totalAdd) * 100).toFixed(1)) : 0,
      activeDays: a.activeDays.size,
      lastTs: a.lastTs,
      lastCommit: a.lastTs ? new Date(a.lastTs).toISOString() : '',
      modules: Object.entries(a.modules || {}).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([name]) => name),
      structure: net < 0 ? 'refactor' : (a.pyAdd || a.pyDel ? 'grow' : 'none'),
    };
  }).sort((a, b) => (b.pyAdd - a.pyAdd) || (b.commits - a.commits));

  unmatched.sort((a, b) => (b.pyAdd - a.pyAdd) || (b.commits - a.commits));
  const top = authors.slice(0, 3).reduce((s, a) => s + a.pyAdd, 0);
  const top1 = authors[0] ? authors[0].pyAdd : 0;
  const plan = makePlan(range, now, dateRange);
  const trendMap = plan.buckets.map(() => ({ commits: 0, add: 0, del: 0 }));
  for (const c of commits) {
    const i = bucketIndex(plan, c.ts);
    if (i >= 0) trendMap[i].commits += 1;
  }
  for (const c of pyCommits) {
    const i = bucketIndex(plan, c.ts);
    if (i >= 0) {
      trendMap[i].add += c.add;
      trendMap[i].del += c.del;
    }
  }
  const trend = plan.buckets.map((b, i) => ({
    key: String(b.start),
    label: b.label,
    commits: trendMap[i].commits,
    add: trendMap[i].add,
    del: trendMap[i].del,
  }));

  // 按自然日统计：提交数、非 test 新增/删除、净增、涉及作者数
  const dailyMap = new Map();
  const dayEntry = (ts) => {
    const k = dateKey(ts);
    let d = dailyMap.get(k);
    if (!d) {
      d = { date: k, commits: 0, add: 0, del: 0, testAdd: 0, testDel: 0, authors: new Set() };
      dailyMap.set(k, d);
    }
    return d;
  };
  for (const c of commits) {
    const d = dayEntry(c.ts);
    d.commits += 1;
    d.authors.add(normalizeAuthor(c.name));
  }
  for (const c of pyCommits) {
    const d = dayEntry(c.ts);
    d.add += c.add;
    d.del += c.del;
    d.testAdd += c.testAdd;
    d.testDel += c.testDel;
  }
  const daily = [...dailyMap.values()]
    .map((d) => ({
      date: d.date,
      commits: d.commits,
      add: d.add,
      del: d.del,
      net: d.add - d.del,
      testAdd: d.testAdd,
      testDel: d.testDel,
      authors: d.authors.size,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));

  // 指定自然日时返回当天文件明细（含白名单/其它后缀），按改动量排序
  const fileMap = new Map();
  if (dateRange) {
    for (const c of pyCommits) {
      for (const f of c.fileStats || []) {
        let entry = fileMap.get(f.path);
        if (!entry) {
          entry = { path: f.path, add: 0, del: 0, commits: 0, test: false, whitelisted: false };
          fileMap.set(f.path, entry);
        }
        entry.add += f.add;
        entry.del += f.del;
        entry.commits += 1;
        entry.test = entry.test || !!f.test;
        entry.whitelisted = entry.whitelisted || !!f.whitelisted;
      }
    }
  }
  const files = [...fileMap.values()]
    .map((f) => ({
      path: f.path,
      module: moduleLabel(f.path),
      add: f.add,
      del: f.del,
      net: f.add - f.del,
      commits: f.commits,
      test: f.test,
      whitelisted: f.whitelisted,
    }))
    .sort((a, b) => (b.add + b.del) - (a.add + a.del) || b.add - a.add)
    .slice(0, 300);

  const recent = commits
    .slice()
    .sort((a, b) => b.ts - a.ts)
    .slice(0, 5)
    .map((c) => {
      const username = resolve(identities.get(normalizeAuthor(c.name)) || { key: normalizeAuthor(c.name), emails: new Set() });
      return {
        sha: c.sha.slice(0, 8),
        subject: c.subject,
        author: c.name,
        username: username || '',
        display_name: username ? (displayNames[username] || username) : c.name,
        date: c.date,
        ts: c.ts,
        url: gogsUrl && project.gogs_repo ? gogsUrl.replace(/\/$/, '') + '/' + project.gogs_repo + '/commit/' + c.sha : '',
      };
    });

  const activeDays = new Set(commits.map((c) => dateKey(c.ts))).size;
  const result = {
    available: true,
    repo: project.gogs_repo,
    branch: branch || '',
    ext,
    file,
    exclude: excludes,
    days: range,
    date: dateRange ? dateRange.key : '',
    whitelist,
    files,
    generated_at: new Date().toISOString(),
    duration_ms: Date.now() - started,
    totals: {
      commits: commits.length,
      pyAdd: totalAdd,
      pyDel: totalDel,
      pyNet: totalAdd - totalDel,
      testAdd,
      testDel,
      testPct: totalAdd ? Number(((testAdd / totalAdd) * 100).toFixed(1)) : 0,
      authors: byUser.size,
      identities: identities.size,
      members: members.length,
      activeDays,
    },
    authors,
    unmatched,
    identities: [...identities.values()].filter((x) => x.commits || x.add || x.del).map((x) => {
      const username = resolve(x);
      return {
        author: x.author,
        emails: [...x.emails],
        username: username || '',
        display_name: username ? (displayNames[username] || username) : '',
        matched: !!username,
        commits: x.commits,
        pyAdd: x.add,
        pyDel: x.del,
        pyNet: x.add - x.del,
      };
    }).sort((a, b) => (b.commits - a.commits) || (b.pyAdd - a.pyAdd)),
    trend,
    daily,
    concentration: {
      top1: totalAdd ? Number(((top1 / totalAdd) * 100).toFixed(1)) : 0,
      top3: totalAdd ? Number(((top / totalAdd) * 100).toFixed(1)) : 0,
    },
    recent,
  };
  cache.set(key, { at: Date.now(), data: result });
  return result;
}

function invalidateCodeStats(projectId) {
  const prefix = String(projectId) + '|';
  for (const key of cache.keys()) if (key.startsWith(prefix)) cache.delete(key);
}

const fileListCache = new Map();
async function listCodeFiles({ project, ext = 'py', q = '', limit = 60, exclude = '', all = false }) {
  const codeExt = normalizeExt(ext);
  const excludes = normalizeExcludes(exclude);
  const repo = resolveRepo(project.gogs_repo);
  if (!repo) return { available: false, reason: '未找到 Gogs 裸仓库', ext: codeExt, all: !!all, files: [], total: 0 };
  const resolved = await resolveRepoRef(repo);
  if (resolved.error) return { available: false, reason: resolved.error, ext: codeExt, all: !!all, files: [], total: 0 };
  const key = repo + '|' + resolved.ref;
  let hit = fileListCache.get(key);
  if (!hit || Date.now() - hit.at > 300000) {
    try {
      const out = await runGit(repo, ['ls-tree', '-r', '--name-only', resolved.ref]);
      const files = out.split(/\r?\n/).filter(Boolean);
      hit = { at: Date.now(), files };
      fileListCache.set(key, hit);
    } catch (e) {
      return { available: false, reason: '读取仓库文件列表失败：' + ((e && e.message) || '未知错误'), ext: codeExt, all: !!all, files: [], total: 0 };
    }
  }
  const suffix = '.' + codeExt;
  const byExt = all
    ? hit.files.slice()
    : hit.files.filter((p) => p.toLowerCase().endsWith(suffix) && !isExcludedFile(p, excludes));
  const query = String(q || '').trim().toLowerCase();
  const matched = query ? byExt.filter((p) => p.toLowerCase().includes(query)) : byExt;
  const n = Math.min(200, Math.max(1, Number(limit) || 60));
  return {
    available: true,
    branch: resolved.branch,
    ext: codeExt,
    all: !!all,
    total: matched.length,
    files: matched.slice(0, n),
  };
}

module.exports = { getCodeStats, invalidateCodeStats, listCodeFiles, normalizeExt, normalizeFile, RANGES };
