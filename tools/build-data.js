/*
 * 無限邏輯之塔 — 題庫資料建置腳本
 *
 * 讀取資料夾內的關卡 .cpp 檔（Big5 / UTF-8 混合），
 * 擷取題目說明與程式碼，輸出 web/data/problems.js。
 *
 * 執行：node tools/build-data.js
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const webDir = path.join(root, 'web');
const outDir = path.join(webDir, 'data');
const outFile = path.join(outDir, 'problems.js');

// 修正／補齊後的參考解答（不覆蓋原始 .cpp）
const referencesDir = path.join(__dirname, 'references');
const referenceIndexFile = path.join(referencesDir, 'index.json');
const REFERENCE_MAP = fs.existsSync(referenceIndexFile)
  ? JSON.parse(fs.readFileSync(referenceIndexFile, 'utf8'))
  : {};

const CATEGORIES = [
  { id: 'basics',     name: '基礎與條件',       color: '#7dd3fc' },
  { id: 'loops',      name: '迴圈與圖形',       color: '#fbbf24' },
  { id: 'arrays',     name: '陣列與搜尋',       color: '#34d399' },
  { id: 'strings',    name: '字串處理',         color: '#f472b6' },
  { id: 'functions',  name: '函式與遞迴',       color: '#a78bfa' },
  { id: 'matrix',     name: '二維陣列與模擬',   color: '#fb923c' },
  { id: 'math',       name: '數學與演算法',     color: '#60a5fa' },
  { id: 'simulation', name: '模擬與遊戲',       color: '#f87171' },
];

const DIFFICULTY_BANDS = [
  { max: 6,  stars: 1, label: '入門' },
  { max: 12, stars: 2, label: '初階' },
  { max: 18, stars: 3, label: '中階' },
  { max: 24, stars: 4, label: '進階' },
  { max: 99, stars: 5, label: '大師' },
];

// 以「關卡 + 標題」指定主要類別
const CATEGORY_MAP = {
  '1|上鎖的門': 'simulation',
  '1|皇家建築師': 'loops',
  '1|質數哨塔': 'math',
  '1|戰鬥數據分析師': 'arrays',
  '1|鐵匠鋪的集體強化': 'arrays',
  '2|皇家騎士團的木頭人': 'basics',
  '2|凱薩的加密盤': 'strings',
  '2|煉金術師的庫存盤點': 'arrays',
  '2|構築「晶體護盾」': 'loops',
  '2|審判之眼': 'arrays',
  '3|公會長的傷害驗收': 'arrays',
  '3|地圖鏡像轉移': 'arrays',
  '3|崩塌之塔': 'loops',
  '3|煉金術的等價交換': 'basics',
  '3|變身擴音器': 'strings',
  '4|空間折疊': 'matrix',
  '4|皇家守衛的通關密語': 'strings',
  '4|哥布林路邊攤': 'basics',
  '4|結界術': 'loops',
  '4|雙子星的羈絆': 'arrays',
  '5|十字封印': 'loops',
  '5|命運的骰子': 'simulation',
  '5|逆轉之鏡': 'arrays',
  '5|貪婪的冒險者': 'arrays',
  '5|輸送帶': 'arrays',
  '6|心靈感應寶箱': 'math',
  '6|勇者的座標': 'arrays',
  '6|虛空棋盤': 'loops',
  '6|緊急治療': 'arrays',
  '7|推石巨人': 'matrix',
  '7|貪婪的轉蛋機': 'simulation',
  '7|虛空之眼': 'loops',
  '7|傳說武器店': 'arrays',
  '8|勇者的地下城': 'matrix',
  '8|迴旋蛇紋': 'loops',
  '8|祭司的雙重過濾': 'arrays',
  '8|隱藏的寶藏座標': 'strings',
  '9|神祕的公會密碼': 'math',
  '9|無面者軍團': 'arrays',
  '9|鏡像迴廊': 'strings',
  '9|競技場百人斬': 'math',
  '10|冒險者的鑑定報告': 'arrays',
  '10|倒立金字塔': 'loops',
  '10|無盡的死鬥': 'simulation',
  '10|黃金探測器': 'arrays',
  '11|十字封印(升級版)': 'loops',
  '11|永不打烊的黑市': 'simulation',
  '11|冒險者的背包': 'arrays',
  '11|時光神殿的刻印': 'math',
  '12|地下城戰鬥系統': 'simulation',
  '12|哥布林商人的戰利品清單': 'arrays',
  '12|商會的金幣算盤': 'strings',
  '12|虛空棋盤(升級版)': 'matrix',
  '12|星際商人的百進位條碼': 'strings',
  '13|守城戰的傷亡統計': 'arrays',
  '13|函式的覺醒': 'functions',
  '13|時空局的平移引擎': 'math',
  '13|絕對防禦結界': 'loops',
  '14|全知者的永恆星曆': 'math',
  '14|封印的牢籠': 'loops',
  '15|光棍數的點名儀式': 'math',
  '15|時之沙漏': 'loops',
  '16|平衡之秤': 'math',
  '16|喚醒水晶核心': 'loops',
  '17|迴文之鏡：結構拆解': 'math',
  '17|虛空之核': 'loops',
  '18|命運之手': 'simulation',
  '18|虛空之核的餘震': 'loops',
  '19|虛空的幾何諧振': 'loops',
  '19|搓牌之域': 'simulation',
  '20|座標之軌': 'matrix',
  '20|虛空共鳴的階梯': 'loops',
  '21|防疫圓桌的卡特蘭防線': 'math',
  '21|虛空的倒影池': 'loops',
  '22|背號掃描機': 'math',
  '22|虛空的數字沙漏 (正式版)': 'loops',
  '23|虛空的旋轉羅盤': 'loops',
  '23|數字翻轉引擎': 'math',
  '24|絕對平衡的魔力核心': 'math',
  '24|虛空的蛇行波紋': 'loops',
  '25|尋找雙魔石的「共鳴頻率」': 'math',
  '25|虛空的垂直蛇行': 'loops',
  '26|雙子連鎖法陣': 'functions',
  '27|魔石鑑定所': 'functions',
  '28|鏡像迴廊': 'arrays',
  '29|皇家尋跡羅盤': 'arrays',
  '30|秩序系魔法：氣泡排序法': 'arrays',
  '31|暗影符文探測器': 'strings',
  '32|真實之鏡': 'strings',
  '0|程式碼構築的聖誕樹': 'loops',
};

// 原始檔案沒有文字說明時，補上題目描述
const DESCRIPTION_OVERRIDES = {
  '3|公會長的傷害驗收':
    '【目標：練習 累加總和 (+=) 與 計數器 (count)】\n公會會長看著你剛剛的傷害紀錄說：「最強一擊是 63 沒錯，但你整場戰鬥總共打了多少輸出？平均一拳打多少？有沒有哪幾下是在抓癢？」\n請幫會長算出這些數據。',
  '12|商會的金幣算盤':
    '商會需要把龐大的金幣數字整理成人類好讀的格式。\n輸入一個整數，請每三位加上一個逗號；如果是負數，請用括號把整個數字包起來。\n例如：1234567 → 1,234,567；-1234567 → (1,234,567)。',
  '13|時空局的平移引擎':
    '時空局需要把日期往前或往後平移。\n輸入日期（YYYY-MM-DD）與要移動的天數 N，輸出移動後的正確日期（YYYY-MM-DD）。\n必須正確處理閏年、跨月與跨年；若輸入日期不合法，輸出 Invalid date!。',
  '14|全知者的永恆星曆':
    '全知者要查閱任意年份、月份的星曆。\n輸入「年-月」（例如 2026-12），印出該月的月曆，包含 Sun Mon Tue Wed Thr Fri Sat 標題、正確的星期起點與換行排版。',
  '15|光棍數的點名儀式':
    '「光棍數」是指每個數字最多只出現一次的整數，例如 123、407 是光棍數，而 112、100 不是。\n讀入多個整數，判斷它是不是光棍數，是的話輸出 Yes，否則輸出 No。',
  '16|平衡之秤':
    '給定一個正整數 n，判斷是否存在兩個正整數 a、b，使得 a × b = n，且 a / b ≥ 0.5（a 至少是 b 的一半）。\n如果存在，輸出 Yes；否則輸出 No。',
  '17|迴文之鏡：結構拆解':
    '給定一個正整數 n，請找出「不超過 n 的最大迴文數」。\n例如 n = 1234 時答案是 1221。需要拆解位數、取出前半部，再鏡像組回。',
  '18|命運之手':
    '撲克牌比大小。連續讀入 10 張牌，前 5 張是 A 的手牌，後 5 張是 B 的手牌。\n判斷牌型：同花順、鐵支、葫蘆、同花、順子、三條、兩對、一對、烏龍；牌型相同時比較點數。\n最後輸出 A wins、B wins 或 Tie。',
  '19|搓牌之域':
    '模擬洗牌與發牌。讀入隨機種子、52 張牌的順序與次數 n。\n每次不斷洗牌，直到最上面 5 張的牌型至少是順子，輸出洗牌次數與手牌，接著把這 5 張移到牌堆最底部。',
  '20|座標之軌':
    '給定 N 個座標點與每公里票價，建立「距離表」與「交通費表」。\n輸出上三角矩陣：距離取到小數第一位，交通費四捨五入為整數。',
  '21|防疫圓桌的卡特蘭防線':
    '計算第 n 個卡特蘭數（Catalan number）對 1,000,000,007 取餘數。\n卡特蘭數可以想成 n 對括號的合法排列數，也是圓桌上多人握手不相交的防線數。',
  '22|背號掃描機':
    '連續讀入整數，統計所有輸入的數字中，總共出現了幾次數字「2」。\n讀到 0 為止（0 本身不計入）。',
  '23|數字翻轉引擎':
    '連續讀入整數，把數字反轉後判斷是否為迴文。\n是迴文輸出 Yes，不是輸出 No；讀到 0 結束。',
  '27|魔石鑑定所':
    '讀入 5 顆魔石的數值，寫一個函式找出並輸出最大值。',
  '29|皇家尋跡羅盤':
    '讀入 n、n 個整數與目標值 target，使用線性搜尋找出 target 第一次出現的位置。\n找到時輸出「在第 X 節車廂找到目標」，找不到時輸出「並未找到目標!」。',
  '30|秩序系魔法：氣泡排序法':
    '讀入 n 與 n 個整數，使用氣泡排序法由小到大排序，最後輸出排序後的數列。',
  '32|真實之鏡':
    '讀入一個字串，判斷它是不是迴文（正著讀、反著讀都相同）。\n是的話輸出「這是一個迴文!」，否則輸出「這不是迴文!!」。',
};

// 原始說明較短時，補上一段白話提示
const HINTS = {
  '2|審判之眼': '讀入 5 個數值，找出最大值（最強者），並計算 ≥ 60 的數值有幾個（合格者）。',
  '3|煉金術的等價交換': '輸入兩個整數，把兩個變數的內容交換後再輸出。',
  '5|命運的骰子': '用 rand() 模擬每次 10～50 的攻擊力，持續攻擊直到 1000 HP 的魔王倒下，並輸出回合數。',
  '5|逆轉之鏡': '讀入 5 個整數，先正序輸出，再倒序輸出。',
  '6|心靈感應寶箱': '隨機產生 1～100 的答案，讓玩家不斷猜測；每次提示太大或太小，直到猜中並統計次數。',
  '7|貪婪的轉蛋機': '模擬 10 連抽，依隨機機率判定每抽的卡片階級並統計結果。',
  '9|無面者軍團': '讀入 5 個戰力值，計算它們的平均。',
  '10|無盡的死鬥': '每回合輸入攻擊力，對 1000 HP 的魔王造成傷害，直到魔王倒下並輸出回合數。',
  '10|黃金探測器': '讀入 5 個石頭數值；100 代表黃金。只要有 100 就輸出「發現黃金」，否則輸出「全是石頭」。',
  '11|冒險者的背包': '將 10 連抽的結果存進陣列，計算總價值並判斷這一波是賺還是賠。',
  '11|永不打烊的黑市': '建立互動式商店：顯示商品、讀取選項、扣款並顯示餘額，直到玩家離開。',
  '12|地下城戰鬥系統': '玩家 100 HP 對戰 300 HP 魔王。每回合可普通攻擊、消耗聖劍造成 200 傷害，或喝水回復 50 HP，直到一方倒下。',
  '12|哥布林商人的戰利品清單': '統計 1～5 級強化石各有多少顆；等級 0 或大於 5 的石頭視為廢料。',
  '13|函式的覺醒': '把重複的程式邏輯拆成函式，練習參數傳遞與回傳值。',
  '14|封印的牢籠': '給定 N，輸出 N×N 方陣：邊界與兩條對角線是實體，其餘保持空白。',
  '15|時之沙漏': '給定 N，輸出由兩條對角線構成的沙漏圖形（上下為實體、左右為虛空）。',
  '16|喚醒水晶核心': '給定奇數 N，輸出實心菱形。',
  '17|虛空之核': '給定 N，輸出只有邊界的空心菱形。',
  '18|虛空之核的餘震': '依震波強度輸出對稱的幾何印記（外框與中心）。',
  '19|虛空的幾何諧振': '在圖形中加入兩條對角線，形成對稱的幾何印記。',
  '20|虛空共鳴的階梯': '輸出具有規律的數字階梯圖形。',
  '21|虛空的倒影池': '將數字階梯上下鏡像，形成對稱的倒影。',
  '22|虛空的數字沙漏 (正式版)': '輸出置中對稱的數字沙漏。',
  '23|虛空的旋轉羅盤': '數字由上往下、由左往右垂直填滿，形成旋轉羅盤。',
  '24|虛空的蛇行波紋': '數字像蛇一樣在每一行變換方向（水平蛇行）。',
  '24|絕對平衡的魔力核心': '讀入整數 n；若 n 不是迴文數，就不斷加上它的反轉，直到成為迴文數。讀到 0 結束。',
  '25|尋找雙魔石的「共鳴頻率」': '讀入兩顆魔石的頻率 a、b，輸出最大公因數（GCD）；讀到 0 0 結束。',
  '25|虛空的垂直蛇行': '數字以垂直方向蛇行排列。',
  '26|雙子連鎖法陣': '使用輾轉相除法求 GCD，再以 a / GCD × b 計算最小公倍數（LCM）；讀到 0 0 結束。',
  '28|鏡像迴廊': '把陣列的順序整個頭尾對調（反轉）。',
  '31|暗影符文探測器': '讀入字串，計算小寫字母 a 出現了幾次。',
};

const KEYWORD_TAGS = [
  [/巢狀迴圈|Nested Loops/i, '巢狀迴圈'],
  [/二分搜尋|binary search/i, '二分搜尋'],
  [/氣泡排序|bubble sort/i, '排序'],
  [/排序|sort/i, '排序'],
  [/陣列|array/i, '陣列'],
  [/搜尋|search/i, '搜尋'],
  [/字串|string/i, '字串'],
  [/函式|函數|function/i, '函式'],
  [/遞迴|recursion/i, '遞迴'],
  [/質數|prime/i, '質數'],
  [/迴文|palindrome/i, '迴文'],
  [/隨機|rand|srand/i, '隨機'],
  [/地圖|map\[|2D/i, '2D 陣列'],
  [/日期|閏年|year|month|day/i, '日期'],
  [/進位|條碼/i, '進位'],
  [/switch|case/i, 'switch'],
  [/while/i, 'while'],
  [/for\s*\(/i, 'for'],
  [/指標|pointer/i, '指標'],
  [/檔案|file|fstream/i, '檔案'],
];

function decodeFile(file) {
  const buf = fs.readFileSync(path.join(root, file));
  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
    return { text, encoding: 'UTF-8' };
  } catch {
    return { text: new TextDecoder('big5').decode(buf), encoding: 'Big5' };
  }
}

function parseFileName(file) {
  const m = file.match(/^關卡(\d+)(?:-([A-Z]))?---(.+)\.cpp$/);
  if (m) return { level: Number(m[1]), variant: m[2] || '', title: m[3], bonus: false };
  const s = file.match(/^特殊節日---(.+)\.cpp$/);
  if (s) return { level: 0, variant: '', title: s[1], bonus: true };
  return null;
}

function extractComments(text) {
  const comments = [];
  let i = 0;
  while (i < text.length) {
    if (text.startsWith('/*', i)) {
      // 原始教材裡有些「大註解」中又包了 /* ... */，這裡用巢狀計數抓到最外層結尾
      let depth = 1;
      let j = i + 2;
      while (j < text.length && depth > 0) {
        if (text.startsWith('/*', j)) {
          depth += 1;
          j += 2;
        } else if (text.startsWith('*/', j)) {
          depth -= 1;
          j += 2;
        } else {
          j += 1;
        }
      }
      const end = Math.max(i + 2, j - 2);
      comments.push({ type: 'block', start: i, raw: text.slice(i + 2, end) });
      i = j;
    } else if (text.startsWith('//', i)) {
      const end = text.indexOf('\n', i);
      comments.push({ type: 'line', start: i, raw: text.slice(i + 2, end === -1 ? text.length : end) });
      i = end === -1 ? text.length : end + 1;
    } else {
      i += 1;
    }
  }
  return comments;
}

function cleanIndent(raw) {
  const lines = raw.replace(/\r/g, '').split('\n');
  let minIndent = Infinity;
  for (const line of lines) {
    if (!line.trim()) continue;
    const n = (line.match(/^\s*/) || [''])[0].length;
    if (n < minIndent) minIndent = n;
  }
  if (!Number.isFinite(minIndent)) minIndent = 0;
  return lines
    .map((line) => line.slice(Math.min(minIndent, line.length)).replace(/^\s*\*\s?/, '').trimEnd())
    .join('\n');
}

function looksLikeCode(text) {
  const lines = text.replace(/\r/g, '').split('\n').map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return true;
  if (lines.some((l) => /^#include|^#define|^using\s+namespace|^int\s+main\b/.test(l))) return true;
  const codeLines = lines.filter((l) =>
    /^(#|\/\/|\/\*)|\b(cout|cin|printf|scanf|return|for|while|if|else|switch|case|break|continue)\b|[{};]\s*$/.test(l)
  );
  return codeLines.length / lines.length >= 0.45;
}

function cleanStatement(text) {
  const lines = text
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trimEnd().replace(/\*\*/g, ''))
    .filter((l) => !/^-{5,}$/.test(l.trim()))
    .filter((l) => !/^={5,}$/.test(l.trim()))
    .filter((l) => l.trim() !== '0')
    .filter((l) => !/^全域座標判斷\s*\/\/$/.test(l.trim()));
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  return lines
    .join('\n')
    .replace(/\s*\|\s*(?=[^\n])/g, '\n')
    .replace(/。0\s*$/g, '。')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function stripTitleLine(statement, title) {
  const lines = statement.split('\n');
  const first = (lines[0] || '').trim();
  if (!first) return statement;
  const plainFirst = first.replace(/[（(].*?[)）]/g, '').replace(/^第\s*\d+\s*層\s*[-—]{1,3}\s*/, '').trim();
  const plainTitle = title.replace(/[（(].*?[)）]/g, '').trim();
  if (plainFirst === plainTitle || first === title || (first.includes(plainTitle) && first.length <= plainTitle.length + 24)) {
    lines.shift();
    while (lines.length && !lines[0].trim()) lines.shift();
  }
  return lines.join('\n').trim();
}

function getDifficulty(level) {
  return DIFFICULTY_BANDS.find((b) => level <= b.max) || DIFFICULTY_BANDS[DIFFICULTY_BANDS.length - 1];
}

function extractSolution(text) {
  const candidates = extractComments(text)
    .filter((c) => c.type === 'block')
    .map((c) => cleanIndent(c.raw).trim())
    .filter((c) => /#include\s*[<"]|int\s+main\s*\(|void\s+main\s*\(/.test(c))
    .sort((a, b) => b.length - a.length);

  if (candidates.length && candidates[0].length > 40) {
    let code = candidates[0];

    // 有些檔案把 #include 留在註解外，把缺少的引入補回參考解法
    const includes = [...text.matchAll(/^\s*#include\s*[<"][^\n]*/gm)]
      .map((m) => m[0].trim())
      .filter((line, i, arr) => arr.indexOf(line) === i);
    const missingIncludes = includes.filter((line) => !code.includes(line));
    const needsUsing = /^\s*using\s+namespace\s+std\s*;/m.test(text) && !/^\s*using\s+namespace\s+std\s*;/m.test(code);

    const prefix = [];
    if (missingIncludes.length) prefix.push(...missingIncludes);
    if (needsUsing) prefix.push('using namespace std;');

    if (prefix.length) code = `${prefix.join('\n')}\n\n${code}`;
    return { code, extracted: true };
  }

  return { code: text.replace(/\r\n/g, '\n'), extracted: false };
}

function makeSummary(statement, title) {
  const lines = statement.split('\n').map((l) => l.trim()).filter(Boolean);
  let text = lines.join(' ');
  if (!text) text = title;
  text = text.replace(/【[^】]*】/g, ' ').replace(/\s+/g, ' ').trim();
  if (text.length > 92) text = text.slice(0, 90).replace(/[，、,；;：:]\s*$/, '') + '…';
  return text;
}

function collectTags(title, statement, categoryId) {
  const haystack = `${title}\n${statement}`;
  const tags = [];
  for (const [re, tag] of KEYWORD_TAGS) {
    if (re.test(haystack) && !tags.includes(tag)) tags.push(tag);
  }
  const cat = CATEGORIES.find((c) => c.id === categoryId);
  if (cat && !tags.includes(cat.name)) tags.unshift(cat.name);
  return tags.slice(0, 4);
}

const files = fs.readdirSync(root).filter((f) => f.endsWith('.cpp'));
const problems = [];

for (const file of files) {
  const meta = parseFileName(file);
  if (!meta) continue;
  const { text, encoding } = decodeFile(file);
  const comments = extractComments(text)
    .map((c) => ({ ...c, text: cleanIndent(c.raw) }))
    .filter((c) => c.text.trim() && !looksLikeCode(c.text));

  const firstCode = text.search(/^\s*(#include|#define|using\s+namespace|int\s+main\b|typedef)\b/m);
  let beforeCode = comments.filter((c) => firstCode === -1 || c.start < firstCode);
  if (!beforeCode.length) beforeCode = comments;

  let statement = cleanStatement(beforeCode.map((c) => c.text).join('\n\n'));
  statement = stripTitleLine(statement, meta.title);

  const key = `${meta.level}|${meta.title}`;
  const override = DESCRIPTION_OVERRIDES[key];
  if (override) statement = override;

  const hint = HINTS[key] || '';
  const categoryId = CATEGORY_MAP[key] || 'basics';
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const difficulty = getDifficulty(meta.level);
  const solution = extractSolution(text);
  const reference = REFERENCE_MAP[file]
    ? fs
        .readFileSync(path.join(referencesDir, REFERENCE_MAP[file]), 'utf8')
        .replace(/\r\n/g, '\n')
        .replace(/[ \t]+$/gm, '')
        .replace(/\n+$/, '')
    : solution.code;

  const id = meta.bonus ? 'bonus' : `L${String(meta.level).padStart(2, '0')}${meta.variant ? `-${meta.variant}` : ''}`;

  problems.push({
    id,
    level: meta.level,
    variant: meta.variant,
    bonus: meta.bonus,
    title: meta.title,
    category: categoryId,
    categoryName: category ? category.name : '其他',
    categoryColor: category ? category.color : '#94a3b8',
    difficulty: difficulty.stars,
    difficultyLabel: difficulty.label,
    statement,
    hint,
    summary: makeSummary(statement || hint, meta.title),
    tags: collectTags(meta.title, `${statement}\n${hint}`, categoryId),
    code: text.replace(/\r\n/g, '\n'),
    solution: solution.code,
    reference,
    solutionExtracted: solution.extracted,
    file,
    encoding,
  });
}

problems.sort((a, b) => {
  if (a.bonus !== b.bonus) return a.bonus ? 1 : -1;
  return a.level - b.level || a.variant.localeCompare(b.variant) || a.title.localeCompare(b.title, 'zh-Hant');
});

// 排序後再給定穩定、可讀的題號
const levelCounters = new Map();
for (const p of problems) {
  if (p.bonus) {
    p.id = 'bonus-01';
    continue;
  }
  const group = `L${String(p.level).padStart(2, '0')}${p.variant ? p.variant : ''}`;
  const n = (levelCounters.get(group) || 0) + 1;
  levelCounters.set(group, n);
  p.id = `${group}-${String(n).padStart(2, '0')}`;
}

problems.forEach((p, i) => {
  p.order = i;
});

fs.mkdirSync(outDir, { recursive: true });
const payload = {
  generatedAt: new Date().toISOString(),
  categories: CATEGORIES,
  problems,
};
fs.writeFileSync(
  outFile,
  `/* 由 tools/build-data.js 自動產生，請勿手動編輯。 */\nwindow.LOGIC_TOWER_DATA = ${JSON.stringify(
    payload,
    null,
    2
  )};\n`,
  'utf8'
);

const counts = CATEGORIES.map((c) => `${c.name}: ${problems.filter((p) => p.category === c.id).length}`).join('  ');
const missing = problems.filter((p) => !p.statement).map((p) => p.file);
console.log(`✔ 已輸出 ${problems.length} 道題目 → ${path.relative(root, outFile)}`);
console.log(`  類別：${counts}`);
if (missing.length) console.log(`  ⚠ 沒有文字說明：${missing.join('、')}`);
