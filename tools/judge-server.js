#!/usr/bin/env node
/* =========================================================
   無限邏輯之塔 · 本機練習伺服器
   ---------------------------------------------------------
   用途：
   1. 提供 web/ 下的靜態檔案
   2. POST /api/run            用本機 g++ 編譯並執行（一次性輸出）
   3. POST /api/terminal/*     用 ConPTY 開啟真正的互動終端機
                              （支援 conio.h 的 _getch / _kbhit、system("cls")）

   只綁定 127.0.0.1，不會對外開放。
   ========================================================= */

'use strict';

const http = require('http');
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { spawn } = require('child_process');

const WEB_ROOT = path.resolve(__dirname, '..', 'web');
const LAN_MODE = process.argv.includes('--lan');
const HOST = LAN_MODE ? '0.0.0.0' : process.env.HOST || '127.0.0.1';
const BASE_PORT = Number(process.env.PORT) || 47200;
const MAX_PORT = BASE_PORT + 40;

const LIMITS = {
  code: 200 * 1024,
  stdin: 200 * 1024,
  input: 16 * 1024,
  compileMs: 20000,
  runMs: 6000,
  sessions: 3,
  sessionMs: 10 * 60 * 1000,
  sessionIdleMs: 30 * 1000,
  sessionKeepFinishedMs: 5 * 1000,
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
};

/* ---------- 編碼 ---------- */

function decode(buffer) {
  if (!buffer || buffer.length === 0) return '';
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
  } catch {
    try {
      return new TextDecoder('big5').decode(buffer);
    } catch {
      return buffer.toString('latin1');
    }
  }
}

function clampInt(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

/* ---------- node-pty（互動終端機） ---------- */

let ptyLib = null;
let ptyChecked = false;

function getPty() {
  if (ptyChecked) return ptyLib;
  ptyChecked = true;
  try {
    ptyLib = require('node-pty');
  } catch (error) {
    ptyLib = null;
    console.warn(`  （互動終端機停用：${error.message}）`);
  }
  return ptyLib;
}

/* ---------- 執行外部程式 ---------- */

function killTree(child) {
  if (!child || child.exitCode !== null) return;
  try {
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
        windowsHide: true,
        stdio: 'ignore',
      });
    } else {
      child.kill('SIGKILL');
    }
  } catch {
    /* ignore */
  }
}

function runProcess(cmd, args, options = {}) {
  const { cwd, input, timeoutMs = 10000 } = options;

  return new Promise((resolve, reject) => {
    let child;
    try {
      child = spawn(cmd, args, { cwd, windowsHide: true, env: process.env });
    } catch (error) {
      reject(error);
      return;
    }

    const out = [];
    const err = [];
    let timedOut = false;
    let settled = false;
    let timer = null;

    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      fn(value);
    };

    child.stdout.on('data', (chunk) => out.push(chunk));
    child.stderr.on('data', (chunk) => err.push(chunk));

    child.on('error', (error) => finish(reject, error));
    child.on('close', (code) =>
      finish(resolve, {
        stdout: Buffer.concat(out),
        stderr: Buffer.concat(err),
        code,
        timedOut,
      })
    );

    try {
      if (input) child.stdin.end(input);
      else child.stdin.end();
    } catch {
      /* 程式提早結束時可能出現 EPIPE，忽略 */
    }

    timer = setTimeout(() => {
      timedOut = true;
      killTree(child);
    }, timeoutMs);
  });
}

/* ---------- 尋找編譯器 ---------- */

let compiler = null;
let compilerChecked = false;

async function getCompiler() {
  if (compilerChecked) return compiler;
  compilerChecked = true;

  const candidates = process.platform === 'win32' ? ['g++', 'g++.exe'] : ['g++', 'c++'];

  for (const cmd of candidates) {
    try {
      const result = await runProcess(cmd, ['--version'], { timeoutMs: 8000 });
      if (result.code === 0) {
        const banner = decode(result.stdout).split(/\r?\n/)[0].trim();
        compiler = { cmd, banner };
        return compiler;
      }
    } catch {
      /* 換下一個候選 */
    }
  }

  compiler = null;
  return compiler;
}

/* ---------- 編譯 ---------- */

const COMPILE_ARGS = ['-std=c++17', '-O2', '-pipe', '-fdiagnostics-color=never', '-o'];

async function prepareProgram(code) {
  const gpp = await getCompiler();
  if (!gpp) {
    return {
      ok: false,
      stage: 'server',
      error:
        '找不到 g++ 編譯器。請確認已安裝 MinGW / g++ 並加入 PATH，然後重新開啟伺服器。',
    };
  }

  const workDir = await fsp.mkdtemp(path.join(os.tmpdir(), 'logic-tower-'));
  const exeName = process.platform === 'win32' ? 'main.exe' : 'main';

  try {
    await fsp.writeFile(path.join(workDir, 'main.cpp'), code, 'utf8');

    const compileStart = Date.now();
    const compile = await runProcess(
      gpp.cmd,
      [...COMPILE_ARGS, exeName, 'main.cpp'],
      { cwd: workDir, timeoutMs: LIMITS.compileMs }
    );
    const compileMs = Date.now() - compileStart;
    const compileOutput = `${decode(compile.stdout)}${decode(compile.stderr)}`.trim();

    if (compile.timedOut) {
      await fsp.rm(workDir, { recursive: true, force: true }).catch(() => {});
      return {
        ok: false,
        stage: 'compile',
        error: '編譯逾時（超過 20 秒）。請檢查是否有語法問題。',
        compileOutput,
        compileMs,
      };
    }

    if (compile.code !== 0) {
      await fsp.rm(workDir, { recursive: true, force: true }).catch(() => {});
      return {
        ok: false,
        stage: 'compile',
        error: '編譯失敗，請看下方的編譯訊息。',
        compileOutput: compileOutput || '（編譯器沒有輸出訊息）',
        compileMs,
      };
    }

    return {
      ok: true,
      workDir,
      exeName,
      compileMs,
      compileOutput,
      compiler: gpp,
    };
  } catch (error) {
    await fsp.rm(workDir, { recursive: true, force: true }).catch(() => {});
    return {
      ok: false,
      stage: 'server',
      error: `執行時發生錯誤：${error && error.message ? error.message : error}`,
    };
  }
}

/* ---------- 一次性執行 ---------- */

async function compileAndRun(code, stdin) {
  const prepared = await prepareProgram(code);
  if (!prepared.ok) return prepared;

  try {
    const runStart = Date.now();
    const run = await runProcess(path.join(prepared.workDir, prepared.exeName), [], {
      cwd: prepared.workDir,
      input: stdin ? Buffer.from(stdin, 'utf8') : null,
      timeoutMs: LIMITS.runMs,
    });
    const runMs = Date.now() - runStart;

    return {
      ok: true,
      stage: 'run',
      compiled: true,
      timedOut: run.timedOut,
      exitCode: run.code,
      timeMs: runMs,
      compileMs: prepared.compileMs,
      compileOutput: prepared.compileOutput,
      stdout: decode(run.stdout),
      stderr: decode(run.stderr),
    };
  } finally {
    await fsp.rm(prepared.workDir, { recursive: true, force: true }).catch(() => {});
  }
}

/* ---------- 互動終端機工作階段 ---------- */

const sessions = new Map();

function writeEvent(res, message) {
  try {
    res.write(`data: ${JSON.stringify(message)}\n\n`);
  } catch {
    /* 連線已關閉 */
  }
}

function broadcast(session, message) {
  if (message.type === 'data') {
    session.buffer += message.data;
    if (session.buffer.length > 1_000_000) {
      session.buffer = session.buffer.slice(-500_000);
    }
  }
  for (const res of session.streams) writeEvent(res, message);
}

function killSession(session) {
  if (!session || session.exited) return;
  try {
    session.child.kill();
  } catch {
    /* 已結束 */
  }
}

function cleanupSession(session) {
  if (!session || session.cleaned) return;
  session.cleaned = true;
  clearTimeout(session.maxTimer);
  clearTimeout(session.idleTimer);
  if (sessions.get(session.id) === session) sessions.delete(session.id);
  for (const res of session.streams) {
    try {
      res.end();
    } catch {
      /* ignore */
    }
  }
  session.streams.clear();
  fsp.rm(session.workDir, { recursive: true, force: true }).catch(() => {});
}

function scheduleIdleCleanup(session) {
  clearTimeout(session.idleTimer);
  if (session.streams.size || session.exited) return;
  session.idleTimer = setTimeout(() => {
    if (!session.streams.size && !session.exited) killSession(session);
  }, LIMITS.sessionIdleMs);
}

async function startTerminal(code, cols, rows) {
  const pty = getPty();
  if (!pty) {
    return {
      ok: false,
      stage: 'server',
      error:
        '找不到互動終端機元件（node-pty）。請在 tools 資料夾執行 npm install 後再試。',
    };
  }

  if (sessions.size >= LIMITS.sessions) {
    return {
      ok: false,
      stage: 'server',
      error: `同時最多開啟 ${LIMITS.sessions} 個互動程式，請先停止其他程式。`,
    };
  }

  const prepared = await prepareProgram(code);
  if (!prepared.ok) return prepared;

  let child;
  try {
    const isWindows = process.platform === 'win32';
    const shell = isWindows ? process.env.ComSpec || 'cmd.exe' : '/bin/sh';
    const command = isWindows
      ? `chcp 65001 >nul & ${prepared.exeName}`
      : `./${prepared.exeName}`;
    const args = isWindows ? ['/d', '/s', '/c', command] : ['-c', command];

    child = pty.spawn(shell, args, {
      name: 'xterm-256color',
      cols: clampInt(cols, 20, 400, 100),
      rows: clampInt(rows, 5, 200, 30),
      cwd: prepared.workDir,
      env: { ...process.env, TERM: 'xterm-256color' },
      // 使用 node-pty 內附的 conpty.dll，避免停止程式時噴出
      // conpty_console_list_agent 的 AttachConsole 錯誤訊息。
      useConptyDll: true,
    });
  } catch (error) {
    await fsp.rm(prepared.workDir, { recursive: true, force: true }).catch(() => {});
    return {
      ok: false,
      stage: 'server',
      error: `無法啟動互動終端機：${error && error.message ? error.message : error}`,
    };
  }

  const session = {
    id: crypto.randomBytes(12).toString('hex'),
    child,
    workDir: prepared.workDir,
    streams: new Set(),
    buffer: '',
    exited: false,
    exitCode: null,
    cleaned: false,
    idleTimer: null,
    maxTimer: null,
  };

  sessions.set(session.id, session);

  child.onData((data) => broadcast(session, { type: 'data', data }));
  child.onExit(({ exitCode }) => {
    session.exited = true;
    session.exitCode = exitCode;
    clearTimeout(session.idleTimer);
    broadcast(session, { type: 'exit', exitCode });
    setTimeout(() => cleanupSession(session), LIMITS.sessionKeepFinishedMs);
  });

  session.maxTimer = setTimeout(() => {
    if (session.exited) return;
    broadcast(session, {
      type: 'notice',
      data: '\r\n\x1b[33m[已達 10 分鐘上限，程式已停止]\x1b[0m\r\n',
    });
    killSession(session);
  }, LIMITS.sessionMs);

  scheduleIdleCleanup(session);

  return {
    ok: true,
    stage: 'terminal',
    sessionId: session.id,
    compileMs: prepared.compileMs,
    compileOutput: prepared.compileOutput,
  };
}

/* ---------- HTTP ---------- */

function sendJson(res, status, payload) {
  if (res.writableEnded) return;
  const body = JSON.stringify(payload);
  try {
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Length': Buffer.byteLength(body),
    });
    res.end(body);
  } catch {
    /* 連線已關閉 */
  }
}

function sendText(res, status, text, type = 'text/plain; charset=utf-8') {
  if (res.writableEnded) return;
  try {
    res.writeHead(status, {
      'Content-Type': type,
      'Cache-Control': 'no-store',
    });
    res.end(text);
  } catch {
    /* 連線已關閉 */
  }
}

function readJsonBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('要求內容過大'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('無法解析 JSON'));
      }
    });

    req.on('error', reject);
  });
}

async function serveStatic(req, res, pathname) {
  let relative;
  try {
    relative = decodeURIComponent(pathname);
  } catch {
    sendText(res, 400, 'Bad Request');
    return;
  }

  if (relative === '/' || relative === '') relative = '/index.html';

  const filePath = path.resolve(WEB_ROOT, `.${relative}`);
  if (filePath !== WEB_ROOT && !filePath.startsWith(WEB_ROOT + path.sep)) {
    sendText(res, 403, 'Forbidden');
    return;
  }

  try {
    const stat = await fsp.stat(filePath);
    if (stat.isDirectory()) {
      sendText(res, 404, 'Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'Content-Length': stat.size,
    });
    fs.createReadStream(filePath).pipe(res);
  } catch {
    sendText(res, 404, 'Not Found');
  }
}

/* ---------- 路由 ---------- */

const server = http.createServer(async (req, res) => {
  const pathname = (req.url || '/').split('?')[0];

  if (pathname === '/api/health') {
    const gpp = await getCompiler();
    sendJson(res, 200, {
      ok: Boolean(gpp),
      compiler: gpp ? gpp.banner : null,
      pty: Boolean(getPty()),
      platform: process.platform,
    });
    return;
  }

  if (pathname === '/api/run') {
    if (req.method !== 'POST') {
      sendJson(res, 405, { ok: false, error: '請使用 POST' });
      return;
    }

    let payload;
    try {
      payload = await readJsonBody(req, LIMITS.code + LIMITS.stdin + 8192);
    } catch (error) {
      sendJson(res, 400, { ok: false, stage: 'input', error: error.message });
      return;
    }

    const code = typeof payload.code === 'string' ? payload.code : '';
    const stdin = typeof payload.stdin === 'string' ? payload.stdin : '';

    if (!code.trim()) {
      sendJson(res, 400, { ok: false, stage: 'input', error: '程式碼是空的。' });
      return;
    }

    if (code.length > LIMITS.code || stdin.length > LIMITS.stdin) {
      sendJson(res, 413, { ok: false, stage: 'input', error: '程式碼或輸入內容過大。' });
      return;
    }

    const result = await compileAndRun(code, stdin);
    sendJson(res, 200, result);
    return;
  }

  if (pathname === '/api/terminal/start') {
    if (req.method !== 'POST') {
      sendJson(res, 405, { ok: false, error: '請使用 POST' });
      return;
    }

    let payload;
    try {
      payload = await readJsonBody(req, LIMITS.code + 8192);
    } catch (error) {
      sendJson(res, 400, { ok: false, stage: 'input', error: error.message });
      return;
    }

    const code = typeof payload.code === 'string' ? payload.code : '';
    if (!code.trim()) {
      sendJson(res, 400, { ok: false, stage: 'input', error: '程式碼是空的。' });
      return;
    }
    if (code.length > LIMITS.code) {
      sendJson(res, 413, { ok: false, stage: 'input', error: '程式碼過大。' });
      return;
    }

    const result = await startTerminal(code, payload.cols, payload.rows);
    sendJson(res, 200, result);
    return;
  }

  const terminalMatch = pathname.match(
    /^\/api\/terminal\/([0-9a-f]{24})\/(stream|input|resize|stop)$/
  );

  if (terminalMatch) {
    const session = sessions.get(terminalMatch[1]);
    const action = terminalMatch[2];

    if (!session) {
      sendJson(res, 404, { ok: false, error: '互動工作階段不存在或已結束。' });
      return;
    }

    if (action === 'stream') {
      if (req.method !== 'GET') {
        sendJson(res, 405, { ok: false, error: '請使用 GET' });
        return;
      }

      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      });
      if (typeof res.flushHeaders === 'function') res.flushHeaders();
      if (res.socket) res.socket.setNoDelay(true);

      res.write(': connected\n\n');
      clearTimeout(session.idleTimer);
      session.streams.add(res);

      if (session.buffer) {
        writeEvent(res, { type: 'data', data: session.buffer });
        session.buffer = '';
      }
      if (session.exited) {
        writeEvent(res, { type: 'exit', exitCode: session.exitCode });
        res.end();
        session.streams.delete(res);
        return;
      }

      const ping = setInterval(() => {
        try {
          res.write(': ping\n\n');
        } catch {
          /* ignore */
        }
      }, 15000);

      const detach = () => {
        clearInterval(ping);
        session.streams.delete(res);
        scheduleIdleCleanup(session);
      };

      req.on('close', detach);
      res.on('error', detach);
      return;
    }

    if (action === 'stop') {
      killSession(session);
      sendJson(res, 200, { ok: true });
      return;
    }

    let payload;
    try {
      payload = await readJsonBody(req, LIMITS.input + 4096);
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error.message });
      return;
    }

    if (session.exited) {
      sendJson(res, 410, { ok: false, error: '程式已結束。' });
      return;
    }

    if (action === 'input') {
      const data = typeof payload.data === 'string' ? payload.data : '';
      if (data.length > LIMITS.input) {
        sendJson(res, 413, { ok: false, error: '輸入過大。' });
        return;
      }
      try {
        session.child.write(data);
      } catch {
        /* 程式剛結束 */
      }
      sendJson(res, 200, { ok: true });
      return;
    }

    // resize
    try {
      session.child.resize(
        clampInt(payload.cols, 20, 400, 100),
        clampInt(payload.rows, 5, 200, 30)
      );
    } catch {
      /* 程式剛結束 */
    }
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
    return;
  }

  await serveStatic(req, res, pathname);
});

/* ---------- 啟動 ---------- */

function listenOn(port) {
  return new Promise((resolve, reject) => {
    const onError = (error) => {
      server.removeListener('listening', onListening);
      reject(error);
    };
    const onListening = () => {
      server.removeListener('error', onError);
      resolve(port);
    };
    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port, HOST);
  });
}

function openBrowser(url) {
  if (process.platform === 'win32') {
    spawn('cmd', ['/c', 'start', '', url], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    }).unref();
  } else if (process.platform === 'darwin') {
    spawn('open', [url], { detached: true, stdio: 'ignore' }).unref();
  } else {
    spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
  }
}

function getLanAddresses() {
  const list = [];
  const interfaces = os.networkInterfaces();
  for (const [name, entries] of Object.entries(interfaces)) {
    for (const entry of entries || []) {
      if (entry.family === 'IPv4' && !entry.internal) {
        list.push({ name, address: entry.address });
      }
    }
  }
  return list;
}

async function start() {
  let port = BASE_PORT;

  for (; port <= MAX_PORT; port += 1) {
    try {
      await listenOn(port);
      break;
    } catch (error) {
      if (error.code !== 'EADDRINUSE') {
        console.error(`\n無法啟動伺服器：${error.message}`);
        process.exit(1);
      }
    }
  }

  if (port > MAX_PORT) {
    console.error(`\n連接埠 ${BASE_PORT}～${MAX_PORT} 都被佔用，請關閉其他程式後再試。`);
    process.exit(1);
  }

  const url = `http://127.0.0.1:${port}/`;
  const gpp = await getCompiler();
  const pty = getPty();

  console.log('');
  console.log('  ┌──────────────────────────────────────────────┐');
  console.log('  │        無限邏輯之塔 · 練習模式已啟動         │');
  console.log('  └──────────────────────────────────────────────┘');
  console.log('');
  console.log(`  本機網址：${url}`);
  if (LAN_MODE) {
    const addresses = getLanAddresses();
    if (addresses.length) {
      console.log('  區域網路（同一 Wi-Fi 的其他裝置可用）：');
      for (const item of addresses) {
        console.log(`    http://${item.address}:${port}/   （${item.name}）`);
      }
      console.log('  通常家用的 Wi-Fi 是 192.168.x.x 那一組。');
    } else {
      console.log('  區域網路：找不到可用的 IPv4 位址');
    }
    console.log('  若 Windows 防火牆詢問，請允許 Node.js 的私人網路存取。');
  }
  console.log(`  編譯器：${gpp ? gpp.banner : '找不到 g++（只能寫程式，無法執行）'}`);
  console.log(`  互動終端機：${pty ? '可用（支援 _getch / cls）' : '不可用'}`);
  console.log('');
  console.log('  這個視窗要開著，關掉就會停止伺服器。');
  console.log('');

  if (process.argv.includes('--open')) {
    openBrowser(url);
  }

  const shutdown = () => {
    for (const session of sessions.values()) killSession(session);
    console.log('\n伺服器已停止。');
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start();
