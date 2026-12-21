/* 原理动画 2.0 第二批。进度只由章节和 local 决定，跳章和回放不依赖上一帧。 */
(() => {
'use strict';
const api = window.ANIM2 ||= {};
const register = (mod, spec) => api.register ? api.register(mod, spec) : (api.pending ||= []).push([mod, spec]);
const chapter = (id, name, dur) => ({ id, name, dur });
const trial = name => ({ id: 'try', name, dur: 0, explore: true });
const drag = (id, min, max, init, step = 1, chapter = 'try') =>
  [{ id, min, max, init: typeof init === 'function' ? init : () => init, step, chapter }];
const unit = n => n > 0 ? Math.min(n, 1) : 0;
const integer = (n, lo, hi, init = lo) => Math.max(lo, Math.min(hi, Number.isFinite(n) ? Math.round(n) : init));
const range = n => Array.from({ length: n }, (_, i) => i + 1);
const sum = a => a.reduce((x, y) => x + y, 0);
function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
function decimal(n, places = 2) {
  const digits = String(n).padStart(places + 1, '0');
  return digits.slice(0, -places) + '.' + digits.slice(-places);
}
function randomFor(v) {
  let seed = 2166136261;
  for (const c of JSON.stringify(v)) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619);
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function predict(atChapter, answer, distractors) {
  return { atChapter, answer, choices(v) {
    const values = [...new Set([answer(v), ...distractors(v)])];
    const items = values.map((value, i) => ({ id: String.fromCharCode(97 + i), value }));
    const random = randomFor(v);
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  } };
}

register('m2', {
  id: 'm2-decimal-add', title: '小数加法：为什么小数点要对齐',
  vars: [[70, 25], [150, 38], [60, 45], [230, 7]].map(([a, b]) =>
    ({ label: decimal(a).slice(0, -1) + ' + ' + decimal(b), v: { a, b } })),
  chapters: [chapter('meet', '数格子', 3000), trial('对一对'), chapter('add', '列竖式', 5000), chapter('why', '合格子', 3000)],
  // 末位对齐会把 a 的十分位当作百分位；这和手柄把 b 右移是两种错误。
  predict: predict('add', v => (v.a + v.b) / 100, v => [(v.a / 10 + v.b) / 100, (v.a + v.b) / 10]),
  drag: drag('shift', 0, 2, 2),
  explore: { goal: s => s.aligned },
  model(t, { a, b }, input, stage, local) {
    const shift = stage === 'try' ? integer(input?.shift, 0, 2) : 0;
    const scale = 10 ** shift, wrong = a * scale + b, aligned = shift === 0;
    const sum = a + b, columns = [];
    let carry = 0, divisor = 1;
    for (const place of ['百分位', '十分位', '个位', '十位']) {
      const aDigit = Math.floor(a / divisor) % 10, bDigit = Math.floor(b / divisor) % 10;
      const value = aDigit + bDigit + carry;
      columns.unshift({ place, aDigit, bDigit, sumDigit: value % 10, carryIn: carry, carryOut: Math.floor(value / 10) });
      carry = Math.floor(value / 10);
      divisor *= 10;
    }
    return { a, b, aText: decimal(a), bText: decimal(b), sum, sumText: decimal(sum), shift, aligned,
      wrongValue: wrong / (100 * scale), wrongText: decimal(wrong, 2 + shift),
      aCells: a, bCells: b, sumCells: sum, carries: columns.map(c => c.carryIn), columns, stage,
      addProgress: stage === 'add' ? unit(local) : +(stage === 'why'),
      mergeProgress: stage === 'why' ? unit(local) : 0, mark: aligned ? 1 : null };
  }
});

register('m4', {
  id: 'm4-common-denominator', title: '通分：切成一样大的份',
  vars: [[1, 2, 1, 3], [1, 4, 1, 6], [2, 3, 1, 4], [1, 2, 1, 4]].map(([a, b, c, d]) =>
    ({ label: a + '/' + b + ' + ' + c + '/' + d, v: { a, b, c, d } })),
  chapters: [chapter('meet', '看披萨', 2500), trial('试着切'), chapter('merge', '切好合并', 5000), chapter('result', '约分', 3500)],
  predict: predict('merge', () => '不能，要先切成一样大的份', () => ['能，直接加', '要看情况']),
  drag: drag('m', 2, 24, 2),
  explore: { goal: s => s.bothFit && s.isLcm },
  model(t, { a, b, c, d }, input, stage, local) {
    const common = b / gcd(b, d) * d, reveal = stage === 'merge' || stage === 'result';
    const selected = integer(input?.m, 2, 24);
    // 提前按完成时只替换不能通分的选择。12、18 等非最小公倍数原样保留。
    const m = reveal && selected % common ? common : selected;
    const aFits = m % b === 0, cFits = m % d === 0, bothFit = aFits && cFits;
    const aSlices = bothFit ? a * (m / b) : null, cSlices = bothFit ? c * (m / d) : null;
    const sumNum = bothFit ? aSlices + cSlices : null, factor = bothFit ? gcd(sumNum, m) : 1;
    const p = stage === 'merge' ? unit(local) : +(stage === 'result');
    return { a, b, c, d, m, bothFit, aFits, cFits, aSlices, cSlices, lcm: reveal ? common : null,
      isLcm: m === common, naiveNum: a + c, naiveDen: b + d, sumNum, sumDen: bothFit ? m : null,
      simpNum: bothFit ? sumNum / factor : null, simpDen: bothFit ? m / factor : null,
      stage, cutProgress: unit(2 * p), countProgress: unit(2 * p - 1), mark: bothFit ? m : null };
  }
});

register('m4', {
  id: 'm4-divide-fraction', title: '除以一个分数，为什么变成乘',
  vars: [[3, 2], [2, 3], [2, 4], [4, 3]].map(([n, m]) => ({ label: n + ' ÷ 1/' + m, v: { n, m } })),
  chapters: [chapter('meet', '分饼', 2500), chapter('cut', '切一切', 4500), chapter('serve', '发一发', 5000), chapter('why', '写算式', 3500)],
  predict: predict('cut', v => v.n * v.m, ({ n, m }) => [m === 3 ? n + '/' + m : n / m, n + m]),
  drag: [],
  model(t, { n, m }, input, stage, local) {
    const pieces = n * m;
    const cutProgress = stage === 'cut' ? unit(local) : +(stage !== 'meet');
    const serveProgress = stage === 'serve' ? unit(local) : +(stage === 'why');
    const cutCount = Math.floor(n * cutProgress);
    return { n, m, pieces, served: Math.floor(pieces * serveProgress), kids: pieces, cutProgress, serveProgress,
      cutCount, cutPartial: n * cutProgress - cutCount, pieSliced: range(n).map(i => unit(n * cutProgress - (i - 1))), stage };
  }
});

const maxWidth = v => Math.min(v.area, 12);
register('m5', {
  id: 'm5-inverse', title: '反比例：面积固定的菜地',
  vars: [16, 12, 24].map(area => ({ label: '面积 ' + area, v: { area } })),
  chapters: [chapter('meet', '看菜地', 2500), trial('改宽度'), chapter('table', '记表格', 4500), chapter('result', '看曲线', 3500)],
  predict: predict('try', () => '变成一半', () => ['变成 2 倍', '不变', '变成 1/4']),
  drag: drag('w', 1, maxWidth, 1),
  explore: { goal: (s, input) => input.found.length >= 3 },
  model(t, v, input, stage, local) {
    const { area } = v, max = maxWidth(v), w = integer(input?.w, 1, max);
    const g = gcd(area, w), lNum = area / g, lDen = w / g, isWhole = lDen === 1;
    const curve = range(max).map(w => ({ w, l: area / w }));
    const table = curve.filter(p => Number.isInteger(p.l) && input?.found?.includes(p.w));
    const tableProgress = stage === 'table' ? unit(local) : +(stage === 'result');
    return { area, w, l: lNum / lDen, lNum, lDen, lText: isWhole ? String(lNum) : lNum + '/' + lDen,
      isWhole, table, ratioW: w, ratioL: 1 / w, curve, tableProgress, tableCount: Math.floor(table.length * tableProgress),
      stage, mark: isWhole ? w : null };
  }
});

register('m6', {
  id: 'm6-matchsticks', title: '用字母表示规律：搭火柴',
  vars: [['正方形', 4], ['三角形', 3], ['六边形', 6]].map(([shape, first]) =>
    ({ label: shape, v: { shape, first, step: first - 1 } })),
  chapters: [chapter('meet', '搭一个', 2500), chapter('build', '接着搭', 5000), chapter('rule', '找规律', 4000),
    trial('换个数'), chapter('result', '看结果', 3000)],
  predict: predict('rule', v => v.step * 10 + 1, v => [v.first * 10, (v.first + v.step) * 10]),
  drag: drag('n', 1, 12, 1),
  explore: { goal: (s, input) => input.found.length >= 4, doneLabel: '做好了' },
  model(t, { shape, first, step }, input, stage, local) {
    const buildProgress = stage === 'build' ? unit(local) : +(stage !== 'meet');
    const buildCount = 1 + Math.floor(buildProgress * 3);
    const n = stage === 'try' || stage === 'result' ? integer(input?.n, 1, 12) : buildCount;
    const steps = range(n).map(n => ({ n, sticks: step * n + 1, delta: n === 1 ? first : step }));
    return { shape, n, first, step, sticks: step * n + 1, formulaText: step + '×n+1',
      steps, buildCount, buildProgress, stage, mark: n };
  }
});

register('m7', {
  id: 'm7-triangle-angles', title: '三角形内角和：撕下三个角拼一拼',
  vars: [[50, 60], [35, 55], [70, 40], [30, 40]].map(([a, b]) => ({ label: a + '°、' + b + '°', v: { a, b } })),
  chapters: [chapter('meet', '看三角形', 2500), chapter('tear', '撕下三个角', 4500), chapter('join', '拼一拼', 5000),
    chapter('result', '换个角度', 3500)],
  predict: predict('tear', () => 180, () => [90, 360, 270]),
  drag: drag('a', () => 20, v => 170 - v.b, v => v.a, 5, 'result'),
  model(t, { a, b }, input, stage, local) {
    const A = stage === 'result' ? 5 * integer(input?.a / 5, 4, (170 - b) / 5, a / 5) : a;
    const B = b, C = 180 - A - B;
    const tearProgress = stage === 'tear' ? unit(local) : +(stage !== 'meet');
    const joinProgress = stage === 'join' ? unit(local) : +(stage === 'result');
    return { A, B, C, sum: A + B + C, tearProgress, joinProgress, straight: joinProgress === 1, stage };
  }
});

register('m8', {
  id: 'm8-cylinder', title: '圆柱体积：圆片叠起来',
  vars: [3, 5].map(r => ({ label: r === 3 ? '小圆片' : '大圆片', v: { r } })),
  chapters: [chapter('meet', '看圆片', 2500), chapter('stack', '叠起来', 6000), chapter('formula', '写公式', 4000),
    trial('调高度'), chapter('result', '看体积', 3000)],
  predict: predict('stack', () => '2 倍', () => ['4 倍', '一样', '1/2']),
  drag: drag('h', 1, 10, 2),
  explore: { goal: (s, input) => input.found.length >= 3, doneLabel: '做好了' },
  model(t, { r }, input, stage, local) {
    const stackProgress = stage === 'stack' ? unit(local) : +(stage !== 'meet');
    const layers = stage === 'try' || stage === 'result' ? integer(input?.h, 1, 10, 2) : Math.floor(8 * stackProgress);
    const h = layers, baseAreaPi = r * r, volumePi = baseAreaPi * h;
    const baseArea = baseAreaPi * 314 / 100, volume = volumePi * 314 / 100;
    return { r, h, layers, baseAreaPi, baseArea, volumePi, volume, baseAreaText: decimal(baseAreaPi * 314),
      volumeText: decimal(volumePi * 314), stackProgress, stage, perLayer: baseArea, mark: h };
  }
});

const maxLevel = v => Math.max(...v.values) + 2;
register('m9', {
  id: 'm9-average', title: '平均数：移多补少',
  vars: [[3, 7, 4, 6], [2, 4, 9], [1, 9, 3, 7], [5, 8, 2, 9, 6]].map(values =>
    ({ label: values.join('、'), v: { values } })),
  chapters: [chapter('meet', '数硬币', 2500), trial('试着平分'), chapter('move', '移多补少', 6000), chapter('result', '算平均数', 3500)],
  predict: predict('move', v => sum(v.values) / v.values.length,
    ({ values }) => [Math.max(...values), Math.min(...values), sum(values)]),
  drag: drag('level', 0, maxLevel, 0),
  explore: { goal: s => s.balanced },
  model(t, v, input, stage, local) {
    const values = v.values.slice(), count = values.length, total = sum(values), mean = total / count;
    const level = integer(input?.level, 0, maxLevel(v));
    const above = sum(values.map(x => Math.max(0, x - level))), below = sum(values.map(x => Math.max(0, level - x)));
    const balanced = above === below, moves = [], work = values.slice();
    // 每次转移恰好消去一枚超出平均数的硬币，并列取最左边。
    const excess = sum(values.map(x => Math.max(0, x - mean)));
    for (let i = 0; i < excess; i++) {
      const from = work.indexOf(Math.max(...work)), to = work.indexOf(Math.min(...work));
      moves.push({ from, to });
      work[from]--;
      work[to]++;
    }
    const moveProgress = stage === 'move' ? unit(local) : +(stage === 'result');
    const moveCount = Math.floor(moves.length * moveProgress), current = values.slice();
    for (const { from, to } of moves.slice(0, moveCount)) { current[from]--; current[to]++; }
    return { values, count, total, mean, level, above, below, balanced, moves, moveCount, moveProgress, current,
      stage, mark: balanced ? level : null };
  }
});

// 每组预生成，模型只取副本。0 号轮流分，1 号全进第一笼。
function arrangements(n, m) {
  const list = [range(m).map(i => Math.floor(n / m) + +(i <= n % m)), [n, ...Array(m - 1).fill(0)]];
  const random = randomFor([n, m]);
  for (let attempt = 0; attempt < 100 && list.length < 12; attempt++) {
    const counts = Array(m).fill(0);
    for (let i = 0; i < n; i++) counts[Math.floor(random() * m)]++;
    if (!list.some(row => row.every((x, i) => x === counts[i]))) list.push(counts);
  }
  return list;
}
const pigeonPairs = [[5, 4], [7, 3], [9, 4]];
const layouts = new Map(pigeonPairs.map(([n, m]) => [n + '/' + m, arrangements(n, m)]));
register('m9', {
  id: 'm9-pigeon', title: '抽屉原理：最挤的笼子',
  vars: pigeonPairs.map(([n, m]) => ({ label: n + ' 只 → ' + m + ' 笼', v: { n, m } })),
  chapters: [chapter('meet', '数鸽子', 2500), chapter('spread', '轮流飞', 4500), trial('换个放法'), chapter('why', '想一想', 3500)],
  predict: predict('spread', v => Math.ceil(v.n / v.m), ({ n, m }) => {
    const ceil = Math.ceil(n / m);
    return [...new Set([1, Math.floor(n / m), n - m + 1, ceil + 1, n])].filter(x => x !== ceil).slice(0, 3);
  }),
  drag: drag('arr', 0, v => layouts.get(v.n + '/' + v.m).length - 1, 0),
  explore: { goal: (s, input) => input.found.length >= 4, doneLabel: '做好了' },
  model(t, { n, m }, input, stage, local) {
    const list = layouts.get(n + '/' + m), K = list.length;
    const arr = stage === 'try' || stage === 'why' ? integer(input?.arr, 0, K - 1) : 0;
    const ceil = Math.ceil(n / m), floor = Math.floor(n / m), counts = list[arr].slice();
    const spreadProgress = stage === 'spread' ? unit(local) : +(stage !== 'meet');
    return { n, m, ceil, floor, counts, maxCount: Math.max(...counts), minMaxPossible: ceil,
      spreadFull: Math.floor(n * spreadProgress), spreadProgress, arr, K, stage, mark: arr };
  }
});
})();
