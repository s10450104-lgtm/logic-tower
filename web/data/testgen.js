/* 測試資料產生器：把 tests.js 裡的規格轉成 stdin 字串。 */
(function () {
  'use strict';

  function int(rand, min, max) {
    const lo = Math.ceil(Math.min(min, max));
    const hi = Math.floor(Math.max(min, max));
    return lo + Math.floor(rand() * (hi - lo + 1));
  }

  function pick(rand, list) {
    return list[Math.floor(rand() * list.length)];
  }

  function word(rand, min, max, alphabet) {
    const pool = alphabet || 'abcdefghijklmnopqrstuvwxyz';
    const length = int(rand, min, max);
    let out = '';
    for (let i = 0; i < length; i += 1) out += pool[Math.floor(rand() * pool.length)];
    return out;
  }

  function date(rand, yearMin, yearMax) {
    const y = int(rand, yearMin || 2000, yearMax || 2030);
    const m = int(rand, 1, 12);
    const d = int(rand, 1, 28);
    const pad = (v) => String(v).padStart(2, '0');
    return `${y}-${pad(m)}-${pad(d)}`;
  }

  function once(spec, rand) {
    switch (spec.type) {
      case 'none':
        return '';

      case 'choice':
        return `${pick(rand, spec.values)}\n`;

      case 'int':
        return `${int(rand, spec.min, spec.max)}\n`;

      case 'ints':
        return `${spec.fields.map((f) => int(rand, f.min, f.max)).join(spec.sep || ' ')}\n`;

      case 'array': {
        const n = int(rand, spec.nMin, spec.nMax);
        const values = [];
        for (let i = 0; i < n; i += 1) values.push(int(rand, spec.min, spec.max));
        return `${n}\n${values.join(spec.sep || ' ')}\n`;
      }

      case 'pairs': {
        const n = int(rand, spec.nMin, spec.nMax);
        let out = `${n}\n`;
        for (let i = 0; i < n; i += 1) {
          out += `${int(rand, spec.min, spec.max)} ${int(rand, spec.min, spec.max)}\n`;
        }
        return out;
      }

      case 'fixed': {
        const values = [];
        for (let i = 0; i < spec.count; i += 1) values.push(int(rand, spec.min, spec.max));
        return `${values.join(spec.sep || ' ')}\n`;
      }

      case 'permutation': {
        const values = [];
        for (let i = 1; i <= spec.max; i += 1) values.push(i);
        for (let i = values.length - 1; i > 0; i -= 1) {
          const j = Math.floor(rand() * (i + 1));
          [values[i], values[j]] = [values[j], values[i]];
        }
        return `${values.join(' ')}\n`;
      }

      case 'word':
        return `${word(rand, spec.lenMin, spec.lenMax, spec.alphabet)}\n`;

      case 'palindromeWord': {
        const alphabet = spec.alphabet || 'abcde';
        const len = int(rand, spec.lenMin || 1, spec.lenMax || 8);
        const half = Math.ceil(len / 2);
        let left = '';
        for (let i = 0; i < half; i += 1) left += alphabet[Math.floor(rand() * alphabet.length)];
        let result = left + left.slice(0, Math.floor(len / 2)).split('').reverse().join('');
        if (rand() < (spec.nonChance === undefined ? 0.35 : spec.nonChance)) {
          let replacement = alphabet[Math.floor(rand() * alphabet.length)];
          while (replacement === result[0] && alphabet.length > 1) {
            replacement = alphabet[Math.floor(rand() * alphabet.length)];
          }
          result = replacement + result.slice(1);
        }
        return `${result}\n`;
      }

      case 'words': {
        const n = int(rand, spec.nMin, spec.nMax);
        const list = [];
        for (let i = 0; i < n; i += 1) list.push(word(rand, spec.lenMin, spec.lenMax, spec.alphabet));
        return `${n}\n${list.join('\n')}\n`;
      }

      case 'wordsFixed': {
        const list = [];
        for (let i = 0; i < spec.count; i += 1) list.push(int(rand, spec.min, spec.max));
        return `${list.join(spec.sep || ' ')}\n`;
      }

      case 'yearMonth': {
        const y = int(rand, spec.yearMin || 2000, spec.yearMax || 2030);
        const m = int(rand, 1, 12);
        return `${y}-${String(m).padStart(2, '0')}\n`;
      }

      case 'dateMove': {
        const d = date(rand, spec.yearMin, spec.yearMax);
        const move = int(rand, spec.min, spec.max);
        return `${d} ${move}\n`;
      }

      case 'datePairNums': {
        const parts = (d) => d.split('-').map((v) => String(Number(v)));
        const a = parts(date(rand, spec.yearMin || 2000, spec.yearMax || 2030));
        const b = parts(date(rand, spec.yearMin || 2000, spec.yearMax || 2030));
        return `${a.join(' ')} ${b.join(' ')}\n`;
      }

      case 'pokerCards': {
        const suits = 'SHDC';
        const ranks = '23456789TJQKA';
        const deck = [];
        for (const suit of suits) for (const rank of ranks) deck.push(suit + rank);
        for (let i = deck.length - 1; i > 0; i -= 1) {
          const j = Math.floor(rand() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        const rounds = spec.rounds || 1;
        const out = [];
        for (let r = 0; r < rounds; r += 1) {
          const hand = [];
          for (let i = 0; i < 10; i += 1) hand.push(deck[r * 10 + i]);
          out.push(hand.join(' '));
        }
        return `${out.join('\n')}\n`;
      }

      case 'pokerDeck': {
        const suits = 'SHDC';
        const ranks = '23456789TJQKA';
        const deck = [];
        for (const suit of suits) for (const rank of ranks) deck.push(suit + rank);
        for (let i = deck.length - 1; i > 0; i -= 1) {
          const j = Math.floor(rand() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        const seed = int(rand, 1, 1000000);
        const n = int(rand, 1, 3);
        return `${seed}\n${deck.join(' ')}\n${n}\n`;
      }

      case 'pointCases': {
        const cases = int(rand, spec.casesMin || 1, spec.casesMax || 2);
        const blocks = [];
        for (let c = 0; c < cases; c += 1) {
          const n = int(rand, spec.nMin || 2, spec.nMax || 5);
          const lines = [String(n)];
          for (let i = 0; i < n; i += 1) {
            lines.push(`${int(rand, spec.min || 0, spec.max || 20)} ${int(rand, spec.min || 0, spec.max || 20)}`);
          }
          lines.push(((int(rand, 10, 60)) / 10).toFixed(1));
          blocks.push(lines.join('\n'));
        }
        return `${blocks.join('\n')}\n`;
      }

      case 'untilZero': {
        const count = int(rand, spec.nMin || 1, spec.nMax || 6);
        const values = [];
        for (let i = 0; i < count; i += 1) values.push(int(rand, spec.min || 1, spec.max || 9999));
        values.push(0);
        return `${values.join(spec.sep || ' ')}\n`;
      }

      case 'pairsUntilZero': {
        const count = int(rand, spec.nMin || 1, spec.nMax || 5);
        const lines = [];
        for (let i = 0; i < count; i += 1) {
          lines.push(`${int(rand, spec.min || 1, spec.max || 100)} ${int(rand, spec.min || 1, spec.max || 100)}`);
        }
        lines.push('0 0');
        return `${lines.join('\n')}\n`;
      }

      case 'searchTarget': {
        const n = int(rand, spec.nMin || 1, spec.nMax || 10);
        const values = [];
        for (let i = 0; i < n; i += 1) values.push(int(rand, spec.min || 0, spec.max || 100));
        let target;
        if (rand() < (spec.hitChance === undefined ? 0.7 : spec.hitChance)) {
          target = values[Math.floor(rand() * n)];
        } else {
          target = int(rand, (spec.max || 100) + 1, (spec.max || 100) + 50);
        }
        return `${n}\n${values.join(' ')}\n${target}\n`;
      }

      case 'dates': {
        const list = [];
        for (let i = 0; i < spec.count; i += 1) list.push(date(rand, spec.yearMin, spec.yearMax));
        return `${list.join('\n')}\n`;
      }

      case 'calendar': {
        return `${int(rand, 1, 12)} ${int(rand, 1, 31)}\n`;
      }

      default:
        return '';
    }
  }

  function make(spec, rand) {
    if (!spec || spec.type === 'none' || spec.type === 'interactive') return '';

    const random = typeof rand === 'function' ? rand : Math.random;

    if (spec.type === 'int' && spec.odd) {
      const value = int(random, spec.min, spec.max);
      return `${value % 2 === 0 ? value + 1 : value}\n`;
    }

    if (!spec.repeat) return once(spec, random);

    const lines = [];
    const count = int(random, spec.repeat.min, spec.repeat.max);
    for (let i = 0; i < count; i += 1) lines.push(once(spec, random).replace(/\n$/, ''));
    return `${lines.join('\n')}\n`;
  }

  window.LOGIC_TOWER_TESTGEN = { make };
})();
