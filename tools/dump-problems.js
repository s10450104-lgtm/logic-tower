/* 印出指定題目的說明與參考程式碼，方便人工檢查／撰寫測資。
 *
 *   node tools/dump-problems.js L01-02 L01-04 ...
 *
 * 內容會寫到系統暫存資料夾，並印出檔案路徑。
 */
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = path.resolve(__dirname, '..');
global.window = {};
require(path.join(root, 'web', 'data', 'problems.js'));
require(path.join(root, 'web', 'data', 'tests.js'));

const ids = process.argv.slice(2);
if (!ids.length) {
  console.error('用法：node tools/dump-problems.js <id> [id...]');
  process.exit(1);
}

const problems = window.LOGIC_TOWER_DATA.problems;
const tests = window.LOGIC_TOWER_TESTS || {};
const lines = [];

for (const id of ids) {
  const p = problems.find((item) => item.id === id);
  if (!p) {
    lines.push(`## ${id}\n\n（找不到題目）\n`);
    continue;
  }
  const code = p.reference || p.solution || p.code;
  const interactive = /_getch|_kbhit|conio\.h|system\s*\(\s*"cls"/.test(code);
  lines.push(`# ${p.id} · ${p.title}`);
  lines.push('');
  lines.push(`- 關卡：第 ${p.level} 層${p.variant ? `-${p.variant}` : ''}`);
  lines.push(`- 類別：${p.categoryName}／難度 ${p.difficulty}`);
  lines.push(`- 即時互動：${interactive ? '是（不適合 stdin 測資）' : '否'}`);
  lines.push('');
  lines.push('## 題目說明');
  lines.push('');
  lines.push(p.statement || '（沒有文字說明）');
  lines.push('');
  if (p.hint) {
    lines.push('## 提示');
    lines.push('');
    lines.push(p.hint);
    lines.push('');
  }
  lines.push('## 參考程式碼');
  lines.push('');
  lines.push('```cpp');
  lines.push(code.replace(/\s+$/, ''));
  lines.push('```');
  lines.push('');
  if (tests[p.id]) {
    lines.push('## 目前測資');
    lines.push('');
    lines.push('```json');
    lines.push(JSON.stringify(tests[p.id], null, 2));
    lines.push('```');
    lines.push('');
  }
  lines.push('---');
  lines.push('');
}

const outDir = path.join(os.tmpdir(), 'lt-dumps');
fs.mkdirSync(outDir, { recursive: true });
const name = `problems-${Date.now()}.md`;
const file = path.join(outDir, name);
fs.writeFileSync(file, lines.join('\n'), 'utf8');
console.log(file);
