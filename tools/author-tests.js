/*
 * 由「輸入規格」產生測資並自動抓參考解答的輸出。
 *
 *   node tools/author-tests.js tools/specs/batch1.json
 *
 * 規格檔格式：
 * {
 *   "L01-02": {
 *     "samples": [ { "name": "預設", "input": "" } ],
 *     "gen": { "type": "none" }
 *   }
 * }
 *
 * 腳本會：
 *   1. 編譯該題參考解答（reference || solution || code）。
 *   2. 對每個 sample 執行程式，把 stdout 寫進 sample.output。
 *   3. 用 gen 規格產生 5 筆隨機輸入實際跑一次，確認不逾時、不崩潰。
 *   4. 把結果合併進 web/data/tests.js，並印出摘要與輸出（供人工檢視是否合理）。
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
const crypto = require('crypto');

const root = path.resolve(__dirname, '..');
const testsFile = path.join(root, 'web', 'data', 'tests.js');
const cacheDir = path.join(os.tmpdir(), 'lt-ref-cache');
fs.mkdirSync(cacheDir, { recursive: true });

global.window = {};
require(path.join(root, 'web', 'data', 'problems.js'));
require(path.join(root, 'web', 'data', 'testgen.js'));
require(testsFile);

const problems = window.LOGIC_TOWER_DATA.problems;
const tests = Object.assign({}, window.LOGIC_TOWER_TESTS);
const gen = window.LOGIC_TOWER_TESTGEN;

const logLines = [];
function logLine(...parts) {
  logLines.push(parts.map((v) => String(v)).join(' '));
}

function flushLog() {
  const logFile = path.join(os.tmpdir(), 'opencode', 'author-log.txt');
  fs.mkdirSync(path.dirname(logFile), { recursive: true });
  fs.writeFileSync(logFile, `${logLines.join('\n')}\n`, 'utf8');
  return logFile;
}

const specFile = process.argv[2];
if (!specFile) {
  console.error('用法：node tools/author-tests.js <spec.json>');
  process.exit(1);
}
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));

function build(problem) {
  const code = problem.reference || problem.solution || problem.code;
  const hash = crypto.createHash('sha1').update(code).digest('hex').slice(0, 16);
  const exe = path.join(cacheDir, `${hash}.exe`);
  if (fs.existsSync(exe)) return { exe, error: null };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lt-build-'));
  const src = path.join(dir, 'main.cpp');
  fs.writeFileSync(src, code, 'utf8');
  const res = cp.spawnSync('g++', ['-std=c++17', '-O2', '-o', exe, src], {
    encoding: 'utf8',
    timeout: 30000,
    windowsHide: true,
  });
  fs.rmSync(dir, { recursive: true, force: true });
  return res.status === 0
    ? { exe, error: null }
    : { exe: null, error: (res.stderr || '').slice(0, 1500) };
}

function run(exe, input, timeout = 5000) {
  const res = cp.spawnSync(exe, [], { input, encoding: 'utf8', timeout, windowsHide: true });
  return {
    stdout: (res.stdout || '').replace(/\r\n/g, '\n'),
    stderr: (res.stderr || '').replace(/\r\n/g, '\n'),
    status: res.status,
    timedOut: Boolean(res.error && res.error.code === 'ETIMEDOUT'),
  };
}

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let failed = 0;
const summary = [];

for (const [id, entry] of Object.entries(spec)) {
  const problem = problems.find((p) => p.id === id);
  if (!problem) {
    logLine(`✗ ${id} 找不到題目`);
    failed += 1;
    continue;
  }
  const built = build(problem);
  if (!built.exe) {
    logLine(`✗ ${id} 編譯失敗\n${built.error}`);
    failed += 1;
    continue;
  }

  const samples = [];
  logLine(`\n===== ${id} ${problem.title} =====`);
  for (const sample of entry.samples || []) {
    const res = run(built.exe, sample.input || '');
    if (res.timedOut) {
      logLine(`✗ ${sample.name} 逾時`);
      failed += 1;
      continue;
    }
    const output = res.stdout;
    samples.push({ name: sample.name || '範例', input: sample.input || '', output });
    const shown = output.length > 700 ? `${output.slice(0, 700)}\n…（共 ${output.length} 字）` : output;
    logLine(`--- ${sample.name} (輸入 ${JSON.stringify(sample.input || '')}) ---`);
    logLine(shown.replace(/\n$/, ''));
    if (res.stderr) logLine(`[stderr] ${res.stderr.slice(0, 300)}`);
    if (res.status !== 0) {
      logLine(`✗ exit code ${res.status}`);
      failed += 1;
    }
  }

  const genSpec = entry.gen || { type: 'none' };
  let genOk = true;
  if (genSpec.type !== 'none' && genSpec.type !== 'interactive') {
    const random = rng(1234567);
    for (let i = 0; i < 5; i += 1) {
      const input = gen.make(genSpec, random);
      const res = run(built.exe, input);
      if (res.timedOut || res.status !== 0) {
        logLine(`✗ 隨機測資 #${i + 1} 異常：${JSON.stringify(input)} status=${res.status} timeout=${res.timedOut}`);
        genOk = false;
        failed += 1;
        break;
      }
    }
    logLine(`[gen] ${JSON.stringify(genSpec)} → 5 筆隨機測試 ${genOk ? 'OK' : 'FAIL'}`);
  } else {
    logLine(`[gen] ${JSON.stringify(genSpec)}`);
  }

  tests[id] = { samples, gen: genSpec };
  summary.push(`${id} ${problem.title}: ${samples.length} 範例, gen=${genSpec.type}${genOk ? '' : ' (FAIL)'}`);
}

const ordered = {};
for (const p of problems) {
  if (tests[p.id]) ordered[p.id] = tests[p.id];
}
for (const key of Object.keys(tests)) {
  if (!ordered[key]) ordered[key] = tests[key];
}

fs.writeFileSync(
  testsFile,
  `/* 每題的範例測資與隨機測資規格（由 tools/validate-tests.js 驗證）。 */\nwindow.LOGIC_TOWER_TESTS = ${JSON.stringify(
    ordered,
    null,
    2
  )};\n`,
  'utf8'
);

logLine(`\n=== 摘要 ===`);
for (const line of summary) logLine(line);
logLine(`已寫入 ${Object.keys(ordered).length} 題測資；失敗 ${failed} 項。`);
const logFile = flushLog();
console.log('log: ' + logFile + ' | ' + Object.keys(ordered).length + ' problems, failed ' + failed);
process.exit(failed ? 1 : 0);
