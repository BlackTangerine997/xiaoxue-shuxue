/* 原理动画 2.0：数学模型。章节内进度由播放器给出，模型不读写 DOM。 */
(() => {
'use strict';
const api = window.ANIM2 ||= {};
const register = (mod, spec) => api.register ? api.register(mod, spec) : (api.pending ||= []).push([mod, spec]);
const clamp = (n, lo, hi) => Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : lo;
const unit = p => clamp(p, 0, 1);

// 选项 id 与值绑定。同一组数在重播和刷新时使用相同的排列。
function choices(v, values) {
  const items = values.map((value, i) => ({ id: 'abc'[i], value }));
  let seed = 2166136261;
  for (const c of JSON.stringify(v)) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619);
  const next = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  next();
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

register('m1', {
  id: 'm1-quotient', title: '商不变：饼干和人数一起变',
  vars: [2, 3, 5].map(k => ({ label: '× ' + k, v: { k } })),
  chapters: [
    { id: 'meet', name: '认识题目', dur: 3000 },
    { id: 'share', name: '分饼干', dur: 4000 },
    { id: 'multiply', name: '一起变多', dur: 4500 },
    { id: 'result', name: '再分一次', dur: 3500 },
    { id: 'why', name: '想一想', dur: 3000 }
  ],
  predict: {
    atChapter: 'multiply',
    choices: v => choices(v, [3, 3 * v.k, 3 / v.k]),
    answer: () => 3
  },
  model(t, { k }, input, stage, local) {
    const p = unit(local);
    const multProgress = stage === 'multiply' ? p : +(stage === 'result' || stage === 'why');
    // 以一人和三块饼干为一组取整，独立取整会破坏中间帧的商。
    const friends = Math.round(4 + 4 * (k - 1) * multProgress);
    const cookies = 3 * friends;
    const giveProgress = stage === 'share' || stage === 'result' ? p : +(stage === 'why');
    const shown = Math.floor(cookies * giveProgress);
    return { cookies, friends, each: cookies / friends, k, shown, stage, giveProgress, multProgress };
  }
});

// 每次沿长边切一排；该排起点、边长、个数均以房间的单位计。
function cuts(a, b) {
  let x = 0, y = 0;
  const list = [];
  while (x < a && y < b) {
    const w = a - x, h = b - y, size = Math.min(w, h);
    const count = Math.floor(Math.max(w, h) / size);
    list.push({ x, y, size, count });
    if (w >= h) x += count * size;
    else y += count * size;
  }
  return list;
}

register('m3', {
  id: 'm3-gcd', title: '最大公因数：铺地砖',
  vars: [[18, 12], [20, 8], [15, 9], [16, 10]].map(v => ({ label: v.join(' × '), v })),
  chapters: [
    { id: 'meet', name: '认识房间', dur: 2500 },
    { id: 'try', name: '试着铺', dur: 0, explore: true },
    { id: 'cut', name: '切正方形', dur: 6000 },
    { id: 'result', name: '看结果', dur: 3500 }
  ],
  drag: [{ id: 's', min: 1, max: v => Math.min(...v), step: 1, init: () => 1, chapter: 'try' }],
  model(t, [a, b], input, stage, local) {
    const s = Math.round(clamp(input?.s, 1, Math.min(a, b)));
    const cols = Math.floor(a / s), rows = Math.floor(b / s), tiles = cols * rows;
    const leftoverW = a % s, leftoverH = b % s;
    const list = cuts(a, b), largest = list[list.length - 1].size;
    return {
      a, b, s, fitsExactly: !leftoverW && !leftoverH, cols, rows, tiles,
      leftoverW, leftoverH, leftoverArea: a * b - tiles * s * s,
      isGcd: s === largest, gcd: stage === 'try' ? null : largest, cuts: list,
      cutProgress: stage === 'cut' ? unit(local) : +(stage === 'result'), stage
    };
  }
});

register('m7', {
  id: 'm7-circumference', title: '圆周长：车轮滚一圈',
  vars: [2, 3, 5].map((d, i) => ({ label: '小中大'[i] + '轮 d=' + d, v: { d } })),
  chapters: [
    { id: 'meet', name: '认识车轮', dur: 2500 },
    { id: 'roll', name: '滚一圈', dur: 6000 },
    { id: 'measure', name: '量一量', dur: 5000 },
    { id: 'result', name: '换个车轮', dur: 3500 }
  ],
  predict: {
    atChapter: 'roll',
    choices: v => choices(v, ['约 2 倍直径', '约 3 倍多一点', '约 4 倍']),
    answer: () => '约 3 倍多一点'
  },
  drag: [{ id: 'r', min: 1, max: 6, step: 0.5, init: v => v.d, chapter: 'result' }],
  model(t, v, input, stage, local) {
    // 手柄名 r 是契约约定的输入键，它控制直径，输出 r 才是半径。
    const d = stage === 'result' && Number.isFinite(input?.r)
      ? Math.round(clamp(input.r, 1, 6) * 2) / 2 : v.d;
    const p = unit(local), roll = stage === 'roll' ? p : +(stage !== 'meet');
    const circumference = Math.PI * d, rotation = 2 * Math.PI * roll;
    const distance = circumference * roll, ratio = circumference / d;
    const rulersFull = Math.floor(ratio), rulerRest = ratio - rulersFull;
    const measured = ratio * (stage === 'measure' ? p : +(stage === 'result'));
    const rulersLaid = Math.floor(measured), rulerPart = measured - rulersLaid;
    return { d, r: d / 2, circumference, rotation, distance, rulersFull, rulerRest,
      ratio, stage, ratioLive: distance / d, rulersLaid, rulerPart };
  }
});
})();
