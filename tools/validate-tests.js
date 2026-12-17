/*
 * 驗證 web/data/tests.js：
 *   1. 每個範例測資跑參考解答，輸出必須與預期一致（忽略 CRLF、行尾空白、結尾換行）。
 *   2. 每個隨機測資規格產生 5 筆，參考解答必須正常結束（不崩潰、不逾時）。
 *
 *   node tools/validate-tests.js
 *   node tools/validate-tests.js --only L07-03,L11-01
 *   node tools/validate-tests.js --missing
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
const crypto = require('crypto');

const root = path.resolve(__dirname, '..');
global.window = {};
require(path.join(root, 'web', 'data', 'problems.js'));
require(path.join(root, 'web', 'data', 'testgen.js'));
require(path.join(root, 'web', 'data', 'tests.js'));

const problems = window.LOGIC_TOWER_DATA.problems;
const tests = window.LOGIC_TOWER_TESTS || {};
const gen = window.LOGIC_TOWER_TESTGEN;

const args = process.argv.slice(2);
const onlyIndex = args.indexOf('--only');
const only = onlyIndex !== -1 && args[onlyIndex + 1]
  ? new Set(args[onlyIndex + 1].split(',').map((s) => s.trim()))
  : null;

const cacheDir = path.join(os.tmpdir(), 'lt-ref-cache');
fs.mkdirSync(cacheDir, { recursive: true });

function normalize(text) {
  return String(text || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n+$/g, '');
}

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
  if (res.status !== 0) return { exe: null, error: (res.stderr || '').slice(0, 2000) };
  return { exe, error: null };
}

function runExe(exe, input, timeout = 5000) {
  const started = Date.now();
  const res = cp.spawnSync(exe, [], {
    input,
    encoding: 'utf8',
    timeout,
    windowsHide: true,
  });
  return {
    stdout: res.stdout || '',
    stderr: res.stderr || '',
    status: res.status,
    timedOut: Boolean(res.error && res.error.code === 'ETIMEDOUT'),
    ms: Date.now() - started,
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

const missing = [];
const mismatches = [];
const crashes = [];
const passed = [];
let sampleCount = 0;

for (const problem of problems) {
  if (only && !only.has(problem.id)) continue;

  const entry = tests[problem.id];
  if (!entry) {
    missing.push(problem.id);
    continue;
  }

  const built = build(problem);
  if (!built.exe) {
    crashes.push({ id: problem.id, kind: 'compile', detail: built.error });
    continue;
  }

  let ok = true;

  for (const sample of entry.samples || []) {
    sampleCount += 1;
    const result = runExe(built.exe, sample.input || '');
    if (result.timedOut) {
      ok = false;
      mismatches.push({ id: problem.id, name: sample.name, kind: 'timeout' });
      continue;
    }
    const actual = normalize(result.stdout);
    const expected = normalize(sample.output);
    if (actual !== expected) {
      ok = false;
      mismatches.push({
        id: problem.id,
        name: sample.name,
        kind: 'output',
        expected,
        actual,
      });
    }
  }

  if (entry.gen && entry.gen.type !== 'none' && entry.gen.type !== 'interactive') {
    const random = rng(
      [...problem.id].reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0, 7)
    );
    for (let i = 0; i < 5; i += 1) {
      const input = gen.make(entry.gen, random);
      const result = runExe(built.exe, input);
      if (result.timedOut || result.status !== 0) {
        ok = false;
        crashes.push({
          id: problem.id,
          kind: result.timedOut ? 'gen-timeout' : 'gen-crash',
          input,
          status: result.status,
          stderr: (result.stderr || '').slice(0, 500),
        });
        break;
      }
    }
  }

  if (ok) passed.push(problem.id);
}

const interactive = problems.filter((p) => {
  const code = p.reference || p.solution || p.code;
  return /_getch|_kbhit|conio\.h|system\s*\(\s*"cls"/.test(code);
});

console.log(`範例測資：${sampleCount} 筆`);
console.log(`通過：${passed.length} 題`);
console.log(`尚未提供測資：${missing.length} 題${missing.length ? `（${missing.join(', ')}）` : ''}`);
console.log(`輸出不符：${mismatches.length} 筆`);
for (const m of mismatches) {
  console.log(`\n✗ ${m.id} ${m.name} (${m.kind})`);
  if (m.kind === 'output') {
    console.log(`  預期：${JSON.stringify(m.expected).slice(0, 300)}`);
    console.log(`  實際：${JSON.stringify(m.actual).slice(0, 300)}`);
  }
}
console.log(`\n隨機測資異常：${crashes.length} 筆`);
for (const c of crashes) {
  console.log(`\n✗ ${c.id} (${c.kind})`);
  if (c.input) console.log(`  輸入：${JSON.stringify(c.input)}`);
  if (c.status !== undefined) console.log(`  status：${c.status}`);
  if (c.stderr) console.log(`  stderr：${c.stderr}`);
  if (c.detail) console.log(`  detail：${c.detail}`);
}

console.log(`\n互動題（需要『互動執行』，不適合自動測資）：${interactive.length} 題`);
console.log(interactive.map((p) => p.id).join(', '));

process.exit(mismatches.length || crashes.length ? 1 : 0);
