/*
 * 用參考解答跑一筆測資。
 *
 *   node tools/run-ref.js L07-03 "5"
 *   node tools/run-ref.js L07-03 --file input.txt
 *   node tools/run-ref.js L07-03 --stdin < input.txt
 *
 * 輸出：直接印出程式 stdout（含提示文字）；編譯失敗則印出錯誤並以 1 結束。
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');

const root = path.resolve(__dirname, '..');
global.window = {};
require(path.join(root, 'web', 'data', 'problems.js'));
const problems = window.LOGIC_TOWER_DATA.problems;

const args = process.argv.slice(2);
const id = args[0];
const problem = problems.find((p) => p.id === id);
if (!problem) {
  console.error(`找不到題目：${id}`);
  process.exit(1);
}

let stdin = '';
const fileIndex = args.indexOf('--file');
if (fileIndex !== -1 && args[fileIndex + 1]) {
  stdin = fs.readFileSync(args[fileIndex + 1], 'utf8');
} else if (args.includes('--stdin')) {
  stdin = fs.readFileSync(0, 'utf8');
} else {
  stdin = args.slice(1).join(' ').replace(/\\n/g, '\n');
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lt-ref-'));
const src = path.join(dir, 'main.cpp');
const exe = path.join(dir, 'main.exe');
fs.writeFileSync(src, problem.reference || problem.solution || problem.code, 'utf8');

const compile = cp.spawnSync('g++', ['-std=c++17', '-O2', '-o', exe, src], {
  encoding: 'utf8',
  timeout: 30000,
  windowsHide: true,
});
if (compile.status !== 0) {
  console.error('編譯失敗：');
  console.error(compile.stderr);
  fs.rmSync(dir, { recursive: true, force: true });
  process.exit(1);
}

const run = cp.spawnSync(exe, [], {
  input: stdin,
  encoding: 'utf8',
  timeout: 5000,
  windowsHide: true,
});

if (run.error && run.error.code === 'ETIMEDOUT') {
  console.error('執行逾時（5 秒）。');
  fs.rmSync(dir, { recursive: true, force: true });
  process.exit(2);
}

if (run.stdout) {
  if (args.includes('--json')) process.stdout.write(JSON.stringify(run.stdout));
  else process.stdout.write(run.stdout);
}
if (run.stderr) process.stderr.write(run.stderr);
fs.rmSync(dir, { recursive: true, force: true });
process.exit(run.status === null ? 1 : run.status);
