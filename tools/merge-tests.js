/* 把一批 JSON 測資合併進 web/data/tests.js。
 *
 *   node tools/merge-tests.js batch1.json batch2.json ...
 *
 * 每個 JSON 檔的格式：
 *   { "L01-02": { "samples": [...], "gen": {...} }, ... }
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const testsFile = path.join(root, 'web', 'data', 'tests.js');

global.window = {};
require(testsFile);
const merged = Object.assign({}, window.LOGIC_TOWER_TESTS);

const files = process.argv.slice(2);
if (!files.length) {
  console.error('用法：node tools/merge-tests.js <json...>');
  process.exit(1);
}

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [id, entry] of Object.entries(data)) {
    if (!entry || typeof entry !== 'object') continue;
    merged[id] = {
      samples: Array.isArray(entry.samples) ? entry.samples : [],
      gen: entry.gen || { type: 'none' },
    };
  }
}

fs.writeFileSync(
  testsFile,
  `/* 每題的範例測資與隨機測資規格（由 tools/validate-tests.js 驗證）。 */\nwindow.LOGIC_TOWER_TESTS = ${JSON.stringify(
    merged,
    null,
    2
  )};\n`,
  'utf8'
);

console.log(`已合併 ${files.length} 個檔案，共 ${Object.keys(merged).length} 題測資。`);
