/* =========================================================
   無限邏輯之塔 · The Logic Tower
   題庫介面邏輯
   ========================================================= */

(() => {
  'use strict';

  const DATA = window.LOGIC_TOWER_DATA;
  if (!DATA || !Array.isArray(DATA.problems)) {
    document.body.innerHTML =
      '<div style="padding:48px;font-family:system-ui;color:#e8eefc;background:#060913;min-height:100vh">' +
      '<h1>題庫資料載入失敗</h1><p>請先執行 <code>node tools/build-data.js</code> 產生 <code>web/data/problems.js</code>。</p></div>';
    return;
  }

  const problems = DATA.problems;
  const categories = DATA.categories;
  const total = problems.length;
  const VALID_IDS = new Set(problems.map((p) => p.id));
  const TESTS = window.LOGIC_TOWER_TESTS || {};
  const TESTGEN = window.LOGIC_TOWER_TESTGEN;

  const STORAGE = {
    progress: 'logic-tower-progress-v1',
    favorites: 'logic-tower-favorites-v1',
    code: 'logic-tower-code-v1',
    stdin: 'logic-tower-stdin-v1',
  };

  const DEFAULT_CODE = `#include <iostream>
using namespace std;

int main()
{
\t
\treturn 0;
}
`;

  const state = {
    search: '',
    category: 'all',
    difficulty: 'all',
    sort: 'level-asc',
    favoritesOnly: false,
    incompleteOnly: false,
    completed: sanitizeSet(loadSet(STORAGE.progress)),
    favorites: sanitizeSet(loadSet(STORAGE.favorites)),
  };

  let activeModalId = null;
  let lastFocused = null;
  let toastTimer = 0;
  let codeTab = 'reference';
  let activeSample = -1;
  let activeSampleOutput = '';
  let suppressStdinReset = false;

  let runAvailable = false;
  let running = false;
  let codeSaveTimer = 0;
  let compilerBanner = '';
  let ptyAvailable = false;
  let terminalStarting = false;
  let term = null;
  let termFit = null;
  let termSource = null;
  let termSession = null;
  const codeStore = loadMap(STORAGE.code);
  const stdinStore = loadMap(STORAGE.stdin);

  const $ = (sel) => document.querySelector(sel);

  const els = {
    statTotal: $('#stat-total'),
    statCategories: $('#stat-categories'),
    statLevels: $('#stat-levels'),
    statProgress: $('#stat-progress'),
    progressBar: $('#progress-bar'),
    categoryChips: $('#category-chips'),
    search: $('#search-input'),
    difficulty: $('#difficulty-select'),
    sort: $('#sort-select'),
    favoriteFilter: $('#favorite-filter'),
    incompleteFilter: $('#incomplete-filter'),
    resultsCount: $('#results-count'),
    clearFilters: $('#clear-filters'),
    list: $('#problem-list'),
    empty: $('#empty-state'),
    emptyReset: $('#empty-reset'),
    random: $('#random-btn'),
    modal: $('#problem-modal'),
    modalLevel: $('#modal-level'),
    modalMeta: $('#modal-meta'),
    modalTitle: $('#modal-title'),
    modalSub: $('#modal-sub'),
    modalStatement: $('#modal-statement'),
    modalHint: $('#modal-hint'),
    modalHintText: $('#modal-hint-text'),
    modalTags: $('#modal-tags'),
    modalCode: $('#modal-code'),
    codeWrap: $('#code-wrap'),
    codeSource: $('#code-source'),
    codeTabs: $('#code-tabs'),
    toggleCode: $('#toggle-code'),
    copyCode: $('#copy-code'),
    loadCode: $('#load-code'),
    downloadOriginal: $('#download-original'),
    importCode: $('#import-code'),
    importFile: $('#import-file'),
    editor: $('#code-editor'),
    editorGutter: $('#editor-gutter'),
    stdinInput: $('#stdin-input'),
    testSamples: $('#test-samples'),
    testsNote: $('#tests-note'),
    randomTest: $('#random-test'),
    clearTest: $('#clear-test'),
    testVerdict: $('#test-verdict'),
    expectedBox: $('#expected-box'),
    expectedOutput: $('#expected-output'),
    runCode: $('#run-code'),
    runInteractive: $('#run-interactive'),
    runLabel: $('#run-label'),
    runHint: $('#run-hint'),
    terminalPanel: $('#terminal-panel'),
    terminalMount: $('#terminal-mount'),
    terminalStatus: $('#terminal-status'),
    terminalStop: $('#terminal-stop'),
    downloadCode: $('#download-code'),
    clearCode: $('#clear-code'),
    output: $('#output'),
    outputBody: $('#output-body'),
    outputMeta: $('#output-meta'),
    clearOutput: $('#clear-output'),
    markDone: $('#mark-done'),
    markFavorite: $('#mark-favorite'),
    modalFootNote: $('#modal-foot-note'),
    toast: $('#toast'),
    footerTotal: $('#footer-total'),
  };

  /* ---------- 工具 ---------- */

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify([...set]));
    } catch {
      /* 在部分 file:// 環境下 localStorage 可能不可用，忽略即可 */
    }
  }

  function sanitizeSet(set) {
    return new Set([...set].filter((id) => VALID_IDS.has(id)));
  }

  function loadMap(key) {
    try {
      const raw = localStorage.getItem(key);
      const data = raw ? JSON.parse(raw) : {};
      return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
    } catch {
      return {};
    }
  }

  function saveMap(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      /* 在部分 file:// 環境下 localStorage 可能不可用，忽略即可 */
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function levelLabel(p) {
    return p.bonus ? 'SPECIAL' : `Lv.${pad2(p.level)}${p.variant ? `-${p.variant}` : ''}`;
  }

  function groupLabel(p) {
    return p.bonus ? '節慶特別關卡' : `第 ${pad2(p.level)}${p.variant ? `-${p.variant}` : ''} 層`;
  }

  function starsHTML(n) {
    return `<span class="on">${'★'.repeat(n)}</span><span class="off">${'☆'.repeat(5 - n)}</span>`;
  }

  function toast(message) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove('is-visible');
    }, 2200);
  }

  const STAR_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"></path></svg>';
  const CHECK_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="m8.5 12 2.3 2.3 4.7-4.7"></path></svg>';

  /* ---------- 初始化 ---------- */

  function init() {
    els.statTotal.textContent = total;
    els.statCategories.textContent = categories.length;
    els.statLevels.textContent = Math.max(...problems.filter((p) => !p.bonus).map((p) => p.level));
    els.footerTotal.textContent = total;

    buildCategoryChips();
    bindEvents();
    updateProgress();
    render(true);
    initRunAvailability();

    // 支援 #L01-01 這類直接開啟題目的連結
    const hash = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (hash) {
      const target = problems.find((p) => p.id === hash);
      if (target) window.setTimeout(() => openModal(target.id), 120);
    }
  }

  function buildCategoryChips() {
    const allCount = total;
    const allChip = `
      <button class="chip is-active" type="button" data-category="all" aria-pressed="true" style="--chip-color:#e8c66a">
        <span class="chip__dot"></span>
        全部題目
        <span class="chip__count">${allCount}</span>
      </button>`;

    const categoryChips = categories.map((cat) => {
      const count = problems.filter((p) => p.category === cat.id).length;
      return `
        <button class="chip" type="button" data-category="${escapeHTML(cat.id)}" aria-pressed="false" style="--chip-color:${escapeHTML(cat.color)}">
          <span class="chip__dot"></span>
          ${escapeHTML(cat.name)}
          <span class="chip__count">${count}</span>
        </button>`;
    }).join('');

    els.categoryChips.innerHTML = allChip + categoryChips;
  }

  function syncChips() {
    els.categoryChips.querySelectorAll('.chip').forEach((chip) => {
      const active = chip.dataset.category === state.category;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
  }

  /* ---------- 篩選與排序 ---------- */

  function getFiltered() {
    const q = state.search.trim().toLowerCase();

    const filtered = problems.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.difficulty !== 'all' && String(p.difficulty) !== state.difficulty) return false;
      if (state.favoritesOnly && !state.favorites.has(p.id)) return false;
      if (state.incompleteOnly && state.completed.has(p.id)) return false;

      if (q) {
        const haystack = [
          p.title,
          p.statement,
          p.hint,
          p.categoryName,
          p.tags.join(' '),
          p.file,
          p.id,
          p.variant,
          `level ${p.level}`,
          `lv.${p.level}`,
          `lv.${pad2(p.level)}`,
          `第${p.level}層`,
          `第 ${p.level} 層`,
          p.level === 0 ? '特別關卡 節慶' : '',
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return sortProblems(filtered);
  }

  function sortProblems(list) {
    const copy = [...list];
    if (state.sort === 'title-asc') {
      copy.sort((a, b) => a.title.localeCompare(b.title, 'zh-Hant'));
      return copy;
    }

    const direction = state.sort === 'level-desc' ? -1 : 1;
    copy.sort((a, b) => {
      if (a.bonus !== b.bonus) return a.bonus ? 1 : -1;
      if (a.level !== b.level) return (a.level - b.level) * direction;
      return a.order - b.order;
    });
    return copy;
  }

  function hasActiveFilters() {
    return Boolean(
      state.search.trim() ||
      state.category !== 'all' ||
      state.difficulty !== 'all' ||
      state.favoritesOnly ||
      state.incompleteOnly ||
      state.sort !== 'level-asc'
    );
  }

  /* ---------- 畫面渲染 ---------- */

  function render(animate = true) {
    const filtered = getFiltered();
    const active = hasActiveFilters();

    els.resultsCount.innerHTML = active
      ? `找到 <strong>${filtered.length}</strong> 道符合條件的題目`
      : `共 <strong>${filtered.length}</strong> 道題目，依關卡由淺入深排列`;
    els.clearFilters.hidden = !active;

    els.empty.hidden = filtered.length !== 0;
    els.list.hidden = filtered.length === 0;
    els.list.classList.toggle('no-motion', !animate);

    if (!filtered.length) {
      els.list.innerHTML = '';
      return;
    }

    if (state.sort === 'level-asc' || state.sort === 'level-desc') {
      renderGrouped(filtered);
    } else {
      renderFlat(filtered);
    }

    syncChips();
    updateProgress();
  }

  function renderGrouped(filtered) {
    const groups = new Map();
    for (const p of filtered) {
      const key = p.bonus ? 'bonus' : `${p.level}${p.variant || ''}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(p);
    }

    const fragment = document.createDocumentFragment();
    let cardIndex = 0;

    for (const group of groups.values()) {
      const first = group[0];
      const section = document.createElement('section');
      section.className = 'level-group';
      section.setAttribute('aria-label', groupLabel(first));

      const header = document.createElement('div');
      header.className = 'level-group__head';
      header.innerHTML = `
        <span class="level-group__number">${first.bonus ? 'SPECIAL' : 'LEVEL'} <b>${first.bonus ? '★' : `${pad2(first.level)}${first.variant ? `-${first.variant}` : ''}`}</b></span>
        <span class="level-group__label">${escapeHTML(first.bonus ? '節慶限定' : first.difficultyLabel)}</span>
        <span class="level-group__line"></span>
        <span class="level-group__count">${group.length} 題</span>`;

      const grid = document.createElement('div');
      grid.className = 'card-grid';

      for (const p of group) {
        grid.appendChild(createCard(p, cardIndex));
        cardIndex += 1;
      }

      section.appendChild(header);
      section.appendChild(grid);
      fragment.appendChild(section);
    }

    els.list.replaceChildren(fragment);
  }

  function renderFlat(filtered) {
    const section = document.createElement('section');
    section.className = 'level-group';
    section.setAttribute('aria-label', '題目列表');

    const grid = document.createElement('div');
    grid.className = 'card-grid';
    filtered.forEach((p, i) => grid.appendChild(createCard(p, i)));

    section.appendChild(grid);
    els.list.replaceChildren(section);
  }

  function createCard(p, index) {
    const isDone = state.completed.has(p.id);
    const isFav = state.favorites.has(p.id);

    const card = document.createElement('article');
    card.className = `card${isDone ? ' card--done' : ''}`;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${groupLabel(p)}，${p.title}，${p.categoryName}，難度 ${p.difficulty} 星${isDone ? '，已完成' : ''}`);
    card.dataset.id = p.id;
    card.style.setProperty('--i', String(Math.min(index, 12)));

    const tags = p.tags
      .slice(0, 3)
      .map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`)
      .join('');

    card.innerHTML = `
      <div class="card__top">
        <span class="card__level"><span class="dot"></span>${levelLabel(p)}</span>
        <button class="card__fav${isFav ? ' is-favorite' : ''}" type="button" data-fav="${escapeHTML(p.id)}"
          aria-label="${isFav ? '移除收藏' : '加入收藏'}：${escapeHTML(p.title)}" aria-pressed="${isFav}">
          ${STAR_ICON}
        </button>
      </div>
      <h3 class="card__title">${escapeHTML(p.title)}</h3>
      <p class="card__summary">${escapeHTML(p.summary)}</p>
      <div class="card__bottom">
        <div class="card__tags">${tags}</div>
        <div class="card__footer">
          <span class="card__category" style="--cat-color:${escapeHTML(p.categoryColor)}">
            <span class="dot"></span>${escapeHTML(p.categoryName)}
          </span>
          <span class="card__difficulty" title="難度 ${p.difficulty} / 5">
            <span class="card__stars">${starsHTML(p.difficulty)}</span>
          </span>
        </div>
      </div>
      ${isDone ? `<span class="card__done-badge">${CHECK_ICON} 已完成</span>` : ''}`;

    return card;
  }

  function updateProgress() {
    const done = state.completed.size;
    const percent = total ? Math.min(100, Math.round((done / total) * 100)) : 0;
    els.statProgress.textContent = `${percent}%`;
    els.progressBar.style.width = `${percent}%`;
    els.modalFootNote.textContent = `已完成 ${done} / ${total} 道題目`;
  }

  /* ---------- 詳情視窗 ---------- */

  function openModal(id) {
    const p = problems.find((item) => item.id === id);
    if (!p) return;

    activeModalId = p.id;
    lastFocused = document.activeElement;

    els.modalLevel.textContent = p.bonus ? '★' : `Lv.${pad2(p.level)}${p.variant ? `-${p.variant}` : ''}`;
    els.modalMeta.innerHTML = `
      <span class="pill pill--cat" style="--cat-color:${escapeHTML(p.categoryColor)}">
        <span class="dot" style="width:5px;height:5px;border-radius:50%;background:currentColor"></span>
        ${escapeHTML(p.categoryName)}
      </span>
      <span class="pill"><span class="stars">${starsHTML(p.difficulty)}</span> ${escapeHTML(p.difficultyLabel)}</span>
      <span class="pill">${p.bonus ? '節慶特別關卡' : `第 ${pad2(p.level)}${p.variant ? `-${p.variant}` : ''} 層`}</span>`;
    els.modalTitle.textContent = p.title;
    els.modalSub.textContent = `原始檔：${p.file}`;

    els.modalStatement.textContent = p.statement || '（這個關卡沒有留下文字說明，請參考下方的參考程式碼。）';

    if (p.hint) {
      els.modalHint.hidden = false;
      els.modalHintText.textContent = p.hint;
    } else {
      els.modalHint.hidden = true;
      els.modalHintText.textContent = '';
    }

    els.modalTags.innerHTML = p.tags
      .map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`)
      .join('');

    // 程式碼區（參考解答／原始檔）
    codeTab = 'reference';
    els.codeWrap.hidden = true;
    els.toggleCode.setAttribute('aria-expanded', 'false');
    els.toggleCode.textContent = '顯示程式碼';
    els.copyCode.hidden = true;
    els.modalCode.innerHTML = '';
    delete els.modalCode.dataset.highlighted;

    loadDraft(p);
    renderTests(p);
    renderCode(p);

    syncModalActions(p);

    els.modal.hidden = false;
    document.body.style.overflow = 'hidden';

    try {
      history.replaceState(null, '', `#${encodeURIComponent(p.id)}`);
    } catch {
      /* file:// 下少數瀏覽器可能限制 history，忽略即可 */
    }

    window.setTimeout(() => {
      els.modal.querySelector('.modal__close').focus();
    }, 30);
  }

  function closeModal() {
    if (els.modal.hidden) return;
    stopTerminal(true);
    saveDraftNow();
    els.modal.hidden = true;
    document.body.style.overflow = '';
    activeModalId = null;

    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch {
      /* ignore */
    }

    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function syncModalActions(p) {
    const isDone = state.completed.has(p.id);
    const isFav = state.favorites.has(p.id);

    els.markDone.classList.toggle('is-done', isDone);
    els.markDone.setAttribute('aria-pressed', String(isDone));
    els.markDone.querySelector('span').textContent = isDone ? '已完成（點擊取消）' : '標記為完成';

    els.markFavorite.classList.toggle('is-favorite', isFav);
    els.markFavorite.setAttribute('aria-pressed', String(isFav));
    els.markFavorite.querySelector('span').textContent = isFav ? '已加入收藏' : '加入收藏';

    updateProgress();
  }

  function toggleDone(id) {
    const p = problems.find((item) => item.id === id);
    if (!p) return;

    if (state.completed.has(id)) {
      state.completed.delete(id);
      toast('已取消完成標記');
    } else {
      state.completed.add(id);
      toast('已標記完成，繼續往上爬！');
    }
    saveSet(STORAGE.progress, state.completed);

    if (activeModalId === id) syncModalActions(p);
    updateCardDone(id);
    updateProgress();

    if (state.incompleteOnly) render(false);
  }

  function toggleFavorite(id) {
    const p = problems.find((item) => item.id === id);
    if (!p) return;

    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      toast('已從收藏移除');
    } else {
      state.favorites.add(id);
      toast('已加入收藏');
    }
    saveSet(STORAGE.favorites, state.favorites);

    if (activeModalId === id) syncModalActions(p);
    updateCardFavorite(id);

    if (state.favoritesOnly) render(false);
  }

  function updateCardDone(id) {
    const card = els.list.querySelector(`.card[data-id="${cssEscape(id)}"]`);
    if (!card) return;

    const done = state.completed.has(id);
    card.classList.toggle('card--done', done);
    const existing = card.querySelector('.card__done-badge');
    if (done && !existing) {
      const badge = document.createElement('span');
      badge.className = 'card__done-badge';
      badge.innerHTML = `${CHECK_ICON} 已完成`;
      card.appendChild(badge);
    } else if (!done && existing) {
      existing.remove();
    }
    card.setAttribute(
      'aria-label',
      `${card.getAttribute('aria-label').replace(/，已完成$/, '')}${done ? '，已完成' : ''}`
    );
  }

  function updateCardFavorite(id) {
    const card = els.list.querySelector(`.card[data-id="${cssEscape(id)}"]`);
    if (!card) return;
    const button = card.querySelector('[data-fav]');
    if (!button) return;

    const fav = state.favorites.has(id);
    button.classList.toggle('is-favorite', fav);
    button.setAttribute('aria-pressed', String(fav));
    const title = button.getAttribute('aria-label').split('：').slice(1).join('：') || '';
    button.setAttribute('aria-label', `${fav ? '移除收藏' : '加入收藏'}：${title}`);
  }

  function cssEscape(value) {
    if (window.CSS && typeof window.CSS.escape === 'function') return window.CSS.escape(value);
    return String(value).replace(/["\\]/g, '\\$&');
  }

  /* ---------- C++ 語法著色 ---------- */

  const CPP_KEYWORDS = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue',
    'return', 'goto', 'try', 'catch', 'throw', 'new', 'delete', 'sizeof', 'this',
    'namespace', 'using', 'public', 'private', 'protected', 'class', 'struct', 'enum',
    'template', 'typename', 'operator', 'const', 'static', 'inline', 'virtual', 'override',
    'true', 'false', 'nullptr', 'NULL',
  ]);

  const CPP_TYPES = new Set([
    'int', 'double', 'float', 'char', 'bool', 'void', 'long', 'short', 'unsigned', 'signed',
    'string', 'size_t', 'auto', 'uint', 'ULL', 'vector', 'pair', 'map',
  ]);

  function highlightCpp(source) {
    let out = '';
    let i = 0;
    const n = source.length;

    const span = (cls, text) => `<span class="${cls}">${escapeHTML(text)}</span>`;

    while (i < n) {
      const c = source[i];

      if (c === '/' && source[i + 1] === '/') {
        let end = source.indexOf('\n', i);
        if (end === -1) end = n;
        out += span('tok-comment', source.slice(i, end));
        i = end;
        continue;
      }

      if (c === '/' && source[i + 1] === '*') {
        let end = source.indexOf('*/', i + 2);
        end = end === -1 ? n : end + 2;
        out += span('tok-comment', source.slice(i, end));
        i = end;
        continue;
      }

      if (c === '"') {
        let end = i + 1;
        while (end < n) {
          if (source[end] === '\\') end += 2;
          else if (source[end] === '"') { end += 1; break; }
          else end += 1;
        }
        out += span('tok-string', source.slice(i, end));
        i = end;
        continue;
      }

      if (c === "'") {
        let end = i + 1;
        while (end < n) {
          if (source[end] === '\\') end += 2;
          else if (source[end] === "'") { end += 1; break; }
          else end += 1;
        }
        out += span('tok-string', source.slice(i, end));
        i = end;
        continue;
      }

      if (c === '#' && (i === 0 || source[i - 1] === '\n')) {
        let end = source.indexOf('\n', i);
        if (end === -1) end = n;
        out += span('tok-pre', source.slice(i, end));
        i = end;
        continue;
      }

      if (/[A-Za-z_]/.test(c)) {
        let end = i + 1;
        while (end < n && /[A-Za-z0-9_]/.test(source[end])) end += 1;
        const word = source.slice(i, end);
        if (CPP_KEYWORDS.has(word)) out += span('tok-keyword', word);
        else if (CPP_TYPES.has(word)) out += span('tok-type', word);
        else if (source[end] === '(') out += span('tok-func', word);
        else out += escapeHTML(word);
        i = end;
        continue;
      }

      if (/[0-9]/.test(c)) {
        let end = i + 1;
        while (end < n && /[0-9a-fA-FxX.]/.test(source[end])) end += 1;
        out += span('tok-number', source.slice(i, end));
        i = end;
        continue;
      }

      out += escapeHTML(c);
      i += 1;
    }

    return out;
  }

  /* ---------- 練習區 ---------- */

  function activeProblem() {
    return problems.find((item) => item.id === activeModalId) || null;
  }

  function updateGutter() {
    const lines = els.editor.value.split('\n').length;
    let text = '';
    for (let i = 1; i <= lines; i += 1) text += `${i}\n`;
    els.editorGutter.textContent = text;
  }

  function syncGutterScroll() {
    els.editorGutter.style.transform = `translateY(${-els.editor.scrollTop}px)`;
  }

  function loadDraft(p) {
    if (termSession || termSource) stopTerminal(true);
    if (term) {
      try {
        term.reset();
      } catch {
        /* ignore */
      }
    }
    if (els.terminalPanel) {
      els.terminalPanel.hidden = true;
      els.terminalStatus.textContent = '未啟動';
      els.terminalStop.hidden = true;
    }

    const saved = codeStore[p.id];
    els.editor.value = typeof saved === 'string' ? saved : DEFAULT_CODE;

    const savedStdin = stdinStore[p.id];
    els.stdinInput.value = typeof savedStdin === 'string' ? savedStdin : '';

    activeSample = -1;
    activeSampleOutput = '';
    els.testVerdict.hidden = true;
    els.expectedBox.hidden = true;
    els.expectedBox.open = false;
    els.expectedOutput.textContent = '';

    els.editor.scrollTop = 0;
    updateGutter();
    syncGutterScroll();
    resetOutput();
  }

  function saveDraftNow() {
    if (!activeModalId) return;
    codeStore[activeModalId] = els.editor.value;
    stdinStore[activeModalId] = els.stdinInput.value;
    saveMap(STORAGE.code, codeStore);
    saveMap(STORAGE.stdin, stdinStore);
  }

  function saveDraftLater() {
    window.clearTimeout(codeSaveTimer);
    codeSaveTimer = window.setTimeout(saveDraftNow, 250);
  }

  /* ---------- 測資與程式碼來源 ---------- */

  function currentCodeText(p) {
    if (!p) return '';
    return codeTab === 'reference' ? p.reference || p.solution || p.code : p.code;
  }

  function normalizeOutput(text) {
    return String(text || '')
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map((line) => line.replace(/[ \t]+$/g, ''))
      .join('\n')
      .replace(/\n+$/g, '');
  }

  function renderTests(p) {
    const entry = TESTS[p.id] || null;
    const samples = (entry && Array.isArray(entry.samples) && entry.samples) || [];
    const gen = entry && entry.gen;
    const interactive = needsInteractive(p.reference || p.solution || p.code);

    els.testSamples.innerHTML = '';
    els.testSamples.hidden = !samples.length;

    samples.forEach((sample, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'test-chip';
      button.dataset.sample = String(index);
      button.textContent = sample.name || `範例 ${index + 1}`;
      els.testSamples.appendChild(button);
    });

    const canRandom = Boolean(
      gen && gen.type !== 'none' && gen.type !== 'interactive' && TESTGEN && !interactive
    );
    els.randomTest.disabled = !canRandom;

    let note = '';
    if (interactive) {
      note = '這題是即時互動遊戲，請按「互動執行」用鍵盤玩，不適用一般測資。';
    } else if (!samples.length && !canRandom) {
      note = '這題目前沒有預設測資，可以直接在下方輸入自訂測資。';
    }
    els.testsNote.textContent = note;
    els.testsNote.hidden = !note;

    els.testVerdict.hidden = true;
    els.expectedBox.hidden = true;
    els.expectedBox.open = false;
    els.expectedOutput.textContent = '';
    activeSample = -1;
    activeSampleOutput = '';
  }

  function updateSampleChips() {
    els.testSamples.querySelectorAll('[data-sample]').forEach((chip) => {
      chip.classList.toggle('is-active', Number(chip.dataset.sample) === activeSample);
    });
  }

  function applySample(index) {
    const p = activeProblem();
    const entry = p && TESTS[p.id];
    const sample = entry && entry.samples && entry.samples[index];
    if (!sample) return;

    activeSample = index;
    activeSampleOutput = sample.output || '';
    suppressStdinReset = true;
    els.stdinInput.value = sample.input || '';
    suppressStdinReset = false;

    updateSampleChips();
    saveDraftLater();
    els.testVerdict.hidden = true;

    if (activeSampleOutput) {
      els.expectedOutput.textContent = activeSampleOutput.replace(/\r\n/g, '\n');
      els.expectedBox.hidden = false;
      els.expectedBox.open = false;
    } else {
      els.expectedBox.hidden = true;
    }
  }

  function randomTest() {
    const p = activeProblem();
    const entry = p && TESTS[p.id];
    const spec = entry && entry.gen;
    if (!p || !spec || !TESTGEN || spec.type === 'none' || spec.type === 'interactive') return;

    const input = TESTGEN.make(spec, Math.random);
    activeSample = -1;
    activeSampleOutput = '';
    suppressStdinReset = true;
    els.stdinInput.value = input;
    suppressStdinReset = false;

    updateSampleChips();
    saveDraftLater();
    els.testVerdict.hidden = true;
    els.expectedBox.hidden = true;
    els.expectedBox.open = false;
    toast('已產生隨機測資');
  }

  function clearTest() {
    activeSample = -1;
    activeSampleOutput = '';
    els.stdinInput.value = '';
    updateSampleChips();
    els.testVerdict.hidden = true;
    els.expectedBox.hidden = true;
    els.expectedBox.open = false;
    els.expectedOutput.textContent = '';
    saveDraftLater();
    els.stdinInput.focus();
  }

  function showVerdict(actualOutput) {
    if (activeSample < 0 || !activeSampleOutput) {
      els.testVerdict.hidden = true;
      return;
    }
    const pass = normalizeOutput(actualOutput) === normalizeOutput(activeSampleOutput);
    els.testVerdict.hidden = false;
    els.testVerdict.className = `tests__verdict ${pass ? 'is-pass' : 'is-fail'}`;
    els.testVerdict.textContent = pass
      ? '✓ 與範例輸出相符'
      : '✗ 輸出與範例不同，請對照下方的預期輸出';
  }

  function renderCode(p) {
    const reference = codeTab === 'reference';
    const text = currentCodeText(p);
    const lines = text.split('\n').length;

    els.codeSource.textContent = reference
      ? `參考解答 · ${lines} 行${p.solutionExtracted ? ' · 已整理原始檔' : ''}`
      : `你原本繳交的檔案：${p.file} · ${p.encoding} 編碼 · ${lines} 行`;

    els.loadCode.textContent = reference ? '載入參考解答' : '載入原始檔';
    els.downloadOriginal.hidden = reference;

    els.codeTabs.querySelectorAll('[data-code-tab]').forEach((tab) => {
      const active = tab.dataset.codeTab === codeTab;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    els.modalCode.innerHTML = '';
    delete els.modalCode.dataset.highlighted;
    if (!els.codeWrap.hidden) {
      els.modalCode.innerHTML = highlightCpp(text);
      els.modalCode.dataset.highlighted = '1';
    }
  }

  function loadCodeIntoEditor() {
    const p = activeProblem();
    if (!p) return;

    const current = els.editor.value.trim();
    if (current && current !== DEFAULT_CODE.trim()) {
      const label = codeTab === 'reference' ? '參考解答' : '你原本的檔案';
      if (!window.confirm(`要用${label}覆蓋你目前寫的程式碼嗎？`)) return;
    }

    els.editor.value = currentCodeText(p);
    els.editor.scrollTop = 0;
    updateGutter();
    syncGutterScroll();
    saveDraftNow();
    toast(codeTab === 'reference' ? '已載入參考解答' : '已載入你原本的檔案');
  }

  function downloadOriginal() {
    const p = activeProblem();
    if (!p) return;
    const safeTitle = p.title.replace(/[\\/:*?"<>|\s]+/g, '_');
    downloadText(`${p.id}_原始檔_${safeTitle}.cpp`, p.code);
  }

  function importCodeFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      els.editor.value = String(reader.result || '');
      els.editor.scrollTop = 0;
      updateGutter();
      syncGutterScroll();
      saveDraftNow();
      toast(`已匯入 ${file.name}`);
    };
    reader.onerror = () => toast('讀取檔案失敗');
    reader.readAsText(file, 'utf-8');
  }


  async function initRunAvailability() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') {
      setRunAvailability(
        false,
        '目前是直接開啟檔案，只能寫程式與下載 .cpp。用「啟動無限邏輯之塔.bat」開啟即可直接執行。'
      );
      return;
    }

    if (/(^|\.)github\.io$/.test(location.hostname)) {
      setRunAvailability(
        false,
        '線上展示版：可看題目、寫程式與下載 .cpp。要直接執行，請在本機用「啟動無限邏輯之塔.bat」開啟。'
      );
      return;
    }

    try {
      const response = await fetch('/api/health', { cache: 'no-store' });
      const info = await response.json();
      if (info && info.ok) {
        compilerBanner = info.compiler || 'g++';
        ptyAvailable = Boolean(info.pty) && terminalSupported();
        setRunAvailability(true, `已連上本機編譯器：${compilerBanner}`);
      } else {
        setRunAvailability(false, '找不到 g++ 編譯器，仍可寫程式與下載 .cpp。');
      }
    } catch {
      setRunAvailability(
        false,
        '沒有連上本機編譯伺服器。請確認「啟動無限邏輯之塔.bat」的視窗還開著；若用手機連線，請確認和電腦在同一個 Wi-Fi。'
      );
    }
  }

  function terminalSupported() {
    return (
      typeof window.Terminal === 'function' &&
      typeof window.FitAddon !== 'undefined' &&
      typeof window.FitAddon.FitAddon === 'function'
    );
  }

  function setRunAvailability(ok, message) {
    runAvailable = Boolean(ok);
    els.runCode.disabled = !runAvailable || running || terminalStarting;
    els.runInteractive.disabled = !runAvailable || !ptyAvailable || terminalStarting;
    els.runInteractive.title = !runAvailable
      ? '需要本機編譯伺服器才能執行'
      : !ptyAvailable
        ? '互動終端機元件未載入'
        : '開啟真正的終端機，可直接用鍵盤操作（支援 conio.h 的 _getch、system("cls")）';
    els.runHint.textContent = message;
    els.runHint.classList.toggle('is-ok', runAvailable);
  }

  function resetOutput() {
    els.output.hidden = true;
    els.outputBody.innerHTML = '';
    els.outputMeta.textContent = '';
  }

  function outputBlock(label, text, variant = '') {
    return (
      `<div class="output__block${variant ? ` output__block--${variant}` : ''}">` +
      `<span class="output__label">${escapeHTML(label)}</span>` +
      `<pre>${escapeHTML(text)}</pre>` +
      '</div>'
    );
  }

  function showOutput(html) {
    els.output.hidden = false;
    els.outputBody.innerHTML = html;
  }

  function revealOutput() {
    try {
      els.output.scrollIntoView({ block: 'end', behavior: 'smooth' });
    } catch {
      /* 舊瀏覽器忽略 */
    }
  }

  function revealTerminal() {
    try {
      els.terminalPanel.scrollIntoView({ block: 'end', behavior: 'smooth' });
    } catch {
      /* 舊瀏覽器忽略 */
    }
  }

  function renderRunResult(result) {
    els.testVerdict.hidden = true;
    if (!result || typeof result !== 'object') {
      showOutput(outputBlock('錯誤', '收到無法辨識的回應。', 'error'));
      els.outputMeta.textContent = '';
      return;
    }

    if (result.stage === 'input' || result.stage === 'server') {
      els.outputMeta.textContent = '無法執行';
      showOutput(outputBlock('錯誤', result.error || '執行失敗。', 'error'));
      return;
    }

    if (!result.ok) {
      els.outputMeta.textContent = '編譯失敗';
      showOutput(
        (result.error ? outputBlock('錯誤', result.error, 'error') : '') +
          (result.compileOutput
            ? outputBlock('編譯訊息', result.compileOutput, 'error')
            : '')
      );
      return;
    }

    els.outputMeta.textContent = result.timedOut
      ? '執行逾時'
      : `執行完成 · ${result.timeMs} ms`;

    let html = '';
    if (result.compileOutput) {
      html += outputBlock('編譯訊息', result.compileOutput, 'warn');
    }
    if (result.timedOut) {
      html += outputBlock(
        '逾時',
        '程式執行超過 6 秒，已強制停止。可能是有無窮迴圈，或程式正在等待輸入（記得把測試輸入填在下方）。',
        'error'
      );
    }
    if (result.stdout) {
      html += outputBlock('程式輸出', result.stdout, 'stdout');
    }
    if (result.stderr) {
      html += outputBlock('錯誤輸出 (stderr)', result.stderr, 'warn');
    }
    if (!html) {
      html = outputBlock(
        '程式輸出',
        result.timedOut ? '（沒有輸出）' : '（程式執行完成，但沒有任何輸出）',
        'muted'
      );
    }
    showOutput(html);
    showVerdict(result.stdout);
  }

  async function runCode() {
    if (!runAvailable || running) return;

    const p = activeProblem();
    if (!p) return;

    if (!els.editor.value.trim()) {
      toast('先寫一點程式再執行吧');
      return;
    }

    if (needsInteractive(els.editor.value)) {
      toast('這段程式需要即時鍵盤，已改用互動終端機執行。');
      runInteractive();
      return;
    }

    if (termSession) stopTerminal(true);

    const runId = p.id;

    saveDraftNow();
    running = true;
    window.clearTimeout(codeSaveTimer);
    els.runCode.disabled = true;
    els.runLabel.textContent = '執行中…';
    els.runHint.textContent = '正在用 g++ 編譯並執行…';
    els.output.hidden = false;
    els.outputBody.innerHTML = '<p class="output__pending">編譯中，請稍候…</p>';
    els.outputMeta.textContent = '';
    revealOutput();

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 45000);

    try {
      const response = await fetch('/api/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: els.editor.value, stdin: els.stdinInput.value }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (activeModalId === runId) {
        renderRunResult(result);
        revealOutput();
      }
    } catch {
      if (activeModalId === runId) {
        els.outputMeta.textContent = '無法執行';
        els.outputBody.innerHTML = outputBlock(
          '錯誤',
          '無法連上本機編譯伺服器。請確認「啟動無限邏輯之塔.bat」的視窗還開著，然後重新整理頁面。',
          'error'
        );
      }
    } finally {
      window.clearTimeout(timer);
      running = false;
      els.runCode.disabled = !runAvailable;
      els.runLabel.textContent = '執行';
      if (runAvailable) {
        els.runHint.textContent = compilerBanner
          ? `已連上本機編譯器：${compilerBanner}`
          : '已連上本機編譯器';
      }
    }
  }

  /* ---------- 互動終端機 ---------- */

  function needsInteractive(code) {
    return /#\s*include\s*[<"]conio\.h[>"]|_getch\s*\(|_kbhit\s*\(|\bgetch\s*\(|system\s*\(\s*"cls"\s*\)/.test(
      code
    );
  }

  function ensureTerminal() {
    if (term) return;
    term = new window.Terminal({
      fontFamily: '"Cascadia Code", "JetBrains Mono", Consolas, monospace',
      fontSize: 13,
      lineHeight: 1.25,
      cursorBlink: true,
      scrollback: 1000,
      theme: {
        background: '#050810',
        foreground: '#d6e0f5',
        cursor: '#f5d98b',
        selectionBackground: 'rgba(232, 198, 106, 0.25)',
        black: '#0b1020',
        red: '#fb7185',
        green: '#43d9b5',
        yellow: '#e8c66a',
        blue: '#67c7e8',
        magenta: '#8b7cf6',
        cyan: '#5eead4',
        white: '#e8eefc',
        brightBlack: '#7c89a8',
        brightRed: '#ff9aac',
        brightGreen: '#7ef0d5',
        brightYellow: '#f5d98b',
        brightBlue: '#9bdcf5',
        brightMagenta: '#b3a8ff',
        brightCyan: '#9af5e7',
        brightWhite: '#ffffff',
      },
    });
    termFit = new window.FitAddon.FitAddon();
    term.loadAddon(termFit);
    term.open(els.terminalMount);

    term.onData((data) => {
      if (!termSession) return;
      fetch(`/api/terminal/${termSession}/input`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data }),
      }).catch(() => {});
    });

    term.onResize(({ cols, rows }) => {
      if (!termSession) return;
      fetch(`/api/terminal/${termSession}/resize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cols, rows }),
      }).catch(() => {});
    });
  }

  function fitTerminal() {
    if (!term || !termFit || els.terminalPanel.hidden) return;
    try {
      termFit.fit();
    } catch {
      /* 版面尚未完成 */
    }
  }

  function connectTerminalStream(id) {
    if (termSource) {
      try {
        termSource.close();
      } catch {
        /* ignore */
      }
    }

    const source = new EventSource(`/api/terminal/${id}/stream`);
    termSource = source;

    source.onmessage = (event) => {
      let message;
      try {
        message = JSON.parse(event.data);
      } catch {
        return;
      }

      if (message.type === 'data' || message.type === 'notice') {
        term.write(message.data);
        return;
      }

      if (message.type === 'exit') {
        const code = message.exitCode;
        term.write(`\r\n\x1b[90m[程式結束，exit code ${code}]\x1b[0m\r\n`);
        els.terminalStatus.textContent = `已結束（exit ${code}）`;
        els.terminalStop.hidden = true;
        if (termSession === id) termSession = null;
        source.close();
        if (termSource === source) termSource = null;
      }
    };

    source.onerror = () => {
      if (termSession === id) {
        els.terminalStatus.textContent = '連線中斷';
        termSession = null;
      }
      source.close();
      if (termSource === source) termSource = null;
    };
  }

  async function stopTerminal(silent = false) {
    if (termSource) {
      try {
        termSource.close();
      } catch {
        /* ignore */
      }
      termSource = null;
    }

    const id = termSession;
    termSession = null;

    if (id) {
      try {
        await fetch(`/api/terminal/${id}/stop`, { method: 'POST' });
      } catch {
        /* 伺服器已停止 */
      }
      if (!silent && term) {
        term.write('\r\n\x1b[90m[已停止]\x1b[0m\r\n');
      }
    }

    if (els.terminalStop) els.terminalStop.hidden = true;
    if (!silent && !els.terminalPanel.hidden) {
      els.terminalStatus.textContent = '已停止';
    }
  }

  async function runInteractive() {
    if (!runAvailable || terminalStarting) return;
    if (ptyAvailable === false || !terminalSupported()) {
      toast('互動終端機元件尚未載入，請重新開啟頁面。');
      return;
    }

    const p = activeProblem();
    if (!p) return;

    if (!els.editor.value.trim()) {
      toast('先寫一點程式再執行吧');
      return;
    }

    await stopTerminal(true);
    saveDraftNow();

    terminalStarting = true;
    els.runCode.disabled = true;
    els.runInteractive.disabled = true;
    els.terminalPanel.hidden = false;
    els.terminalStatus.textContent = '正在編譯…';
    els.terminalStop.hidden = true;

    ensureTerminal();
    term.reset();
    fitTerminal();
    term.write('\x1b[90m正在編譯，請稍候…\x1b[0m\r\n');
    revealTerminal();

    try {
      const response = await fetch('/api/terminal/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: els.editor.value,
          cols: term.cols || 100,
          rows: term.rows || 30,
        }),
      });
      const data = await response.json();

      if (!data.ok) {
        els.terminalStatus.textContent = '無法啟動';
        revealTerminal();
        if (data.compileOutput) {
          term.write(`\x1b[31m${data.error || '編譯失敗'}\x1b[0m\r\n`);
          els.output.hidden = false;
          els.outputMeta.textContent = '編譯失敗';
          els.outputBody.innerHTML = outputBlock('編譯訊息', data.compileOutput, 'error');
          revealOutput();
        } else {
          term.write(`\x1b[31m${data.error || '無法啟動程式'}\x1b[0m\r\n`);
        }
        return;
      }

      termSession = data.sessionId;
      els.terminalStatus.textContent = '執行中';
      els.terminalStop.hidden = false;
      connectTerminalStream(termSession);
      fitTerminal();
      term.focus();
    } catch {
      els.terminalStatus.textContent = '連線失敗';
      term.write('\x1b[31m無法連上本機伺服器。請確認啟動視窗還開著。\x1b[0m\r\n');
    } finally {
      terminalStarting = false;
      els.runCode.disabled = !runAvailable;
      els.runInteractive.disabled = !runAvailable || !ptyAvailable;
    }
  }

  function insertIndent(event) {
    const editor = els.editor;
    const { selectionStart, selectionEnd, value } = editor;

    if (!event.shiftKey) {
      event.preventDefault();
      editor.setRangeText('\t', selectionStart, selectionEnd, 'end');
      editor.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }

    // Shift+Tab：把游標所在行（或選取範圍的每一行）往前縮一格
    event.preventDefault();
    const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
    const lineEnd = value.indexOf('\n', selectionEnd);
    const rangeEnd = lineEnd === -1 ? value.length : lineEnd;
    const block = value.slice(lineStart, rangeEnd);
    const outdented = block.replace(/^\t|^ {1,4}/gm, '');
    editor.setRangeText(outdented, lineStart, rangeEnd, 'preserve');
    editor.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function clearEditor() {
    if (els.editor.value.trim() && !window.confirm('確定要清空編輯區嗎？')) return;
    els.editor.value = '';
    updateGutter();
    saveDraftNow();
    els.editor.focus();
  }

  function downloadText(filename, text) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function downloadEditorCode() {
    const p = activeProblem();
    if (!p) return;

    const safeTitle = p.title.replace(/[\\/:*?"<>|\s]+/g, '_');
    const filename = `${p.id}_${safeTitle}.cpp`;
    downloadText(filename, els.editor.value);
    toast(`已下載 ${filename}`);
  }

  /* ---------- 事件 ---------- */

  function bindEvents() {
    els.search.addEventListener('input', (event) => {
      state.search = event.target.value;
      render(false);
    });

    els.categoryChips.addEventListener('click', (event) => {
      const chip = event.target.closest('[data-category]');
      if (!chip) return;
      state.category = chip.dataset.category;
      syncChips();
      render(true);
    });

    els.difficulty.addEventListener('change', (event) => {
      state.difficulty = event.target.value;
      render(true);
    });

    els.sort.addEventListener('change', (event) => {
      state.sort = event.target.value;
      render(true);
    });

    els.favoriteFilter.addEventListener('click', () => {
      state.favoritesOnly = !state.favoritesOnly;
      els.favoriteFilter.setAttribute('aria-pressed', String(state.favoritesOnly));
      render(true);
    });

    els.incompleteFilter.addEventListener('click', () => {
      state.incompleteOnly = !state.incompleteOnly;
      els.incompleteFilter.setAttribute('aria-pressed', String(state.incompleteOnly));
      render(true);
    });

    els.clearFilters.addEventListener('click', clearFilters);
    els.emptyReset.addEventListener('click', clearFilters);

    els.random.addEventListener('click', () => {
      const pool = getFiltered();
      const source = pool.length ? pool : problems;
      if (!source.length) return;
      const pick = source[Math.floor(Math.random() * source.length)];
      toast(pool.length ? '命運為你挑選了一道題目…' : '目前沒有符合篩選的題目，從全部題庫抽一題。');
      openModal(pick.id);
    });

    els.list.addEventListener('click', (event) => {
      const favButton = event.target.closest('[data-fav]');
      if (favButton) {
        event.stopPropagation();
        toggleFavorite(favButton.dataset.fav);
        return;
      }

      const card = event.target.closest('.card');
      if (card) openModal(card.dataset.id);
    });

    els.list.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (event.target.closest('button')) return;
      const card = event.target.closest('.card');
      if (!card) return;
      event.preventDefault();
      openModal(card.dataset.id);
    });

    els.modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-close-modal]')) closeModal();
    });

    els.toggleCode.addEventListener('click', () => {
      const p = problems.find((item) => item.id === activeModalId);
      if (!p) return;

      const opening = els.codeWrap.hidden;
      if (opening && !els.modalCode.dataset.highlighted) {
        els.modalCode.innerHTML = highlightCpp(currentCodeText(p));
        els.modalCode.dataset.highlighted = '1';
      }

      els.codeWrap.hidden = !opening;
      els.toggleCode.setAttribute('aria-expanded', String(opening));
      els.toggleCode.textContent = opening ? '收合程式碼' : '顯示程式碼';
      els.copyCode.hidden = !opening;
    });

    els.copyCode.addEventListener('click', async () => {
      const p = problems.find((item) => item.id === activeModalId);
      if (!p) return;

      const displayCode = currentCodeText(p);
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(displayCode);
        } else {
          const area = document.createElement('textarea');
          area.value = displayCode;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          area.remove();
        }
        toast('程式碼已複製到剪貼簿');
      } catch {
        toast('複製失敗，請手動選取程式碼');
      }
    });

    els.markDone.addEventListener('click', () => {
      if (activeModalId) toggleDone(activeModalId);
    });

    els.markFavorite.addEventListener('click', () => {
      if (activeModalId) toggleFavorite(activeModalId);
    });

    els.editor.addEventListener('input', () => {
      updateGutter();
      saveDraftLater();
    });

    els.editor.addEventListener('scroll', syncGutterScroll);

    els.editor.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') {
        insertIndent(event);
        return;
      }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        runCode();
      }
    });

    els.stdinInput.addEventListener('input', () => {
      saveDraftLater();
      if (suppressStdinReset) return;
      if (activeSample !== -1 || activeSampleOutput) {
        activeSample = -1;
        activeSampleOutput = '';
        updateSampleChips();
        els.testVerdict.hidden = true;
        els.expectedBox.hidden = true;
        els.expectedBox.open = false;
      }
    });

    els.testSamples.addEventListener('click', (event) => {
      const chip = event.target.closest('[data-sample]');
      if (!chip) return;
      applySample(Number(chip.dataset.sample));
    });
    els.randomTest.addEventListener('click', randomTest);
    els.clearTest.addEventListener('click', clearTest);

    els.runCode.addEventListener('click', runCode);
    els.runInteractive.addEventListener('click', runInteractive);
    els.terminalStop.addEventListener('click', () => stopTerminal(false));
    window.addEventListener('resize', fitTerminal);
    els.clearCode.addEventListener('click', clearEditor);
    els.downloadCode.addEventListener('click', downloadEditorCode);
    els.downloadOriginal.addEventListener('click', downloadOriginal);
    els.clearOutput.addEventListener('click', resetOutput);

    els.loadCode.addEventListener('click', loadCodeIntoEditor);
    els.codeTabs.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-code-tab]');
      if (!tab) return;
      codeTab = tab.dataset.codeTab === 'original' ? 'original' : 'reference';
      const p = activeProblem();
      if (p) renderCode(p);
    });

    els.importCode.addEventListener('click', () => els.importFile.click());
    els.importFile.addEventListener('change', () => {
      const file = els.importFile.files && els.importFile.files[0];
      importCodeFile(file);
      els.importFile.value = '';
    });

    document.addEventListener('keydown', (event) => {
      const tag = (event.target.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || event.target.isContentEditable;

      if (event.key === '/' && !typing && els.modal.hidden) {
        event.preventDefault();
        els.search.focus();
        return;
      }

      if (event.key === 'Escape' && !els.modal.hidden) {
        closeModal();
        return;
      }

      // 簡單的焦點圈限，避免 Tab 跑到背景頁面
      if (event.key === 'Tab' && !els.modal.hidden) {
        const focusables = [...els.modal.querySelectorAll(
          'button:not([disabled]):not([hidden]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )].filter((el) => el.offsetParent !== null && !el.closest('[hidden]'));
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  function clearFilters() {
    state.search = '';
    state.category = 'all';
    state.difficulty = 'all';
    state.sort = 'level-asc';
    state.favoritesOnly = false;
    state.incompleteOnly = false;

    els.search.value = '';
    els.difficulty.value = 'all';
    els.sort.value = 'level-asc';
    els.favoriteFilter.setAttribute('aria-pressed', 'false');
    els.incompleteFilter.setAttribute('aria-pressed', 'false');
    syncChips();
    render(true);
  }

  init();
})();
