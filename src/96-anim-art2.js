/* ================= 原理动画 2.0 · 第二批画面（9 个）=================
   数学量全部来自 state（models2），这里只管角色、场景、版式、说明文案。
   版式约定：画布 480×270；内容区 x<395、y 44~232；婷菲站在右下 (438,172)；底部 y≈256 是算式条。 */
(() => {
const { A, V, INK, fx, tx, rr, cl, NAME, bubble, chip, eqBar, cheerGen, kid, FPAL } = window.ANIM2.h;
const girl = (mood = 'happy', arm = 0, x = 440) => V().vGirl ? V().vGirl(x, 172, { k: 1, mood, arm }) : '';
const bg = (c1, floor) => `<rect width="480" height="270" fill="${c1}"/>${floor ? `<rect y="${floor}" width="480" height="${270 - floor}" fill="rgba(0,0,0,.05)"/>` : ''}`;
const fr = (x, y, n, d, size = 18, col = INK) => { const w = Math.max(String(n).length, String(d).length) * size * .58 + 6; return `<g>${tx(x, y - 3, n, size, col, 800)}<line x1="${x - w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y}" stroke="${col}" stroke-width="2"/>${tx(x, y + size * .95, d, size, col, 800)}</g>`; };
const fwidth = (n, d, size) => Math.max(String(n).length, String(d).length) * size * .58 + 10;
// 一行“算式条”，items: {n,d} 分数 | {s} 文字，fill 可选
const frow = (y, items, size = 17) => { const hasF = items.some(p => p.d != null); y -= hasF ? 12 : 4; const ws = items.map(p => p.d != null ? fwidth(p.n, p.d, size) : Math.max(size * 1.1, String(p.s).replace(/<[^>]+>/g, '').length * size * .95)), gap = 8, total = ws.reduce((a, b) => a + b + gap, -gap) + 26; let x = 240 - total / 2 + 13, g = rr(240 - total / 2, y - size - (hasF ? 5 : 2), total, hasF ? size * 2.75 : size * 2.1, '#fff', '#e2d6c4', 14, .96);
  items.forEach((p, i) => { const cx = x + ws[i] / 2; g += p.d != null ? fr(cx, y + 2, p.n, p.d, size, p.col || INK) : tx(cx, y + size * .42, p.s, size, p.col || INK, 800); x += ws[i] + gap; }); return g; };
// 横向滑块（手柄可拖）；found 里的刻度打绿点
const slider = ({ id, x0, x1, y, min, max, val, label, found = [], aria = '', tickEvery = 1, lab = '', step = 1 }) => {
  const pos = m => x0 + (m - min) / Math.max(1e-9, max - min) * (x1 - x0), hx = pos(val); let g = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#b9c7cc" stroke-width="8" stroke-linecap="round"/>`;
  for (let m = min; m <= max; m += step) { const ok = found.includes(m); g += `<circle cx="${pos(m)}" cy="${y}" r="${ok ? 6 : 2.6}" fill="${ok ? '#2fb673' : '#8aa0a8'}"/>${tickEvery > 0 && (m - min) % tickEvery === 0 && m !== val ? tx(pos(m), y + 21, m, 11, '#6b7b82', 600) : ''}`; }
  g += `<g class="ahandle" data-drag="${id}" data-x0="${x0}" data-x1="${x1}" tabindex="0" role="slider" aria-valuemin="${min}" aria-valuemax="${max}" aria-valuenow="${val}" aria-label="${aria || label}" style="cursor:grab"><circle cx="${hx}" cy="${y}" r="15" fill="#ff7a45" stroke="#fff" stroke-width="3"/>${tx(hx, y + 5, lab === '' ? val : lab, 13, '#fff', 900)}</g>`;
  if (label) g += tx(x0 - 12, y + 5, label, 13, '#6b7b82', 700, 'end');
  return g; };
const grp = (n, f) => { let s = ''; for (let i = 0; i < n; i++) s += f(i); return s; };
const ceilDiv = (a, b) => Math.ceil(a / b);

/* ============ 1. 小数加法：小数点要对齐 ============ */
const GC = '#5fb0e8', GP = '#ff8fb0';
// 一个 10×10 的百格方块；cellsA 蓝、cellsB 粉（按列填，从左到右）
const hundred = (x, y, S, ca, cb, ghost = 0) => { let g = rr(x - 2, y - 2, S + 4, S + 4, '#fff', '#c9d6df', 4), c = S / 10;
  for (let i = 0; i < 100; i++) { const col = Math.floor(i / 10), row = i % 10, fill = i < ca ? GC : i < ca + cb ? GP : null; g += `<rect x="${x + col * c + .6}" y="${y + row * c + .6}" width="${c - 1.2}" height="${c - 1.2}" rx="1" fill="${fill || '#f1f5f8'}"/>`; }
  return g; };
const gridsOf = (cells, x, y, S, gap, color2) => { let g = ''; const k = Math.max(1, Math.ceil(cells / 100)); for (let i = 0; i < k; i++) { const n = Math.min(100, Math.max(0, cells - i * 100)); g += hundred(x + i * (S + gap), y, S, color2 ? 0 : n, color2 ? n : 0); } return { g, w: k * S + (k - 1) * gap }; };
const slotX = (i, x0 = 118, w = 44) => x0 + i * w + w / 2;
A['m2-decimal-add'] = {
  draw(s, c) {
    const st = s.stage, S = (Math.ceil(s.aCells / 100) + Math.ceil(s.bCells / 100)) <= 2 ? 88 : (Math.ceil(s.aCells / 100) + Math.ceil(s.bCells / 100)) === 3 ? 72 : 58; let g = bg('#eef6ff', 230) + girl(st === 'add' || st === 'why' ? 'happy' : 'think');
    const say = { meet: '一格 = 0.01', try: '拖一拖下面的数字', add: '位对齐，从右往左加', why: '格子合起来，数一数！' }[st];
    if (say) g += bubble(200, 26, say, 1);
    if (st === 'meet') {
      const a = gridsOf(s.aCells, 0, 0, S, 8), b = gridsOf(s.bCells, 0, 0, S, 8, true), tot = a.w + b.w + 40, x0 = 195 - tot / 2;
      g += gridsOf(s.aCells, x0, 56, S, 8).g + tx(x0 + a.w + 20, 56 + S / 2 + 8, '＋', 26, INK, 900) + gridsOf(s.bCells, x0 + a.w + 40, 56, S, 8, true).g;
      g += tx(x0 + a.w / 2, 56 + S + 26, `${s.aText} = ${s.aCells} 格`, 15, '#2c7fb8', 800) + tx(x0 + a.w + 40 + b.w / 2, 56 + S + 26, `${s.bText} = ${s.bCells} 格`, 15, '#d6336c', 800);
      g += tx(195, 56 + S + 56, '大方块有 100 小格，每一小格就是 0.01', 14, '#6b7b82', 700);
    } else if (st === 'try') {
      const aT = String(s.aText), bT = String(s.bText), sh = s.shift || 0, y1 = 82, y2 = 130, hdr = ['个位', '', '十分位', '百分位'];
      hdr.forEach((h, i) => { g += h ? tx(slotX(i), 54, h, 12, '#6b7b82', 700) : ''; });
      for (let i = 0; i < 6; i++) g += rr(slotX(i) - 20, 62, 40, 100, i < 4 ? '#fff' : 'rgba(255,255,255,.55)', '#d6e2ea', 8);
      [...aT].forEach((ch, i) => { g += tx(slotX(i), y1 + 14, ch, 30, '#2c7fb8', 900); });
      g += tx(66, y1 + 12, '加数 1', 12, '#6b7b82', 700) + tx(66, y2 + 12, '加数 2', 12, '#6b7b82', 700);
      const hx0 = slotX(1.5), hx1 = slotX(1.5 + 2);
      g += `<g class="ahandle" data-drag="shift" data-x0="${hx0}" data-x1="${hx1}" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="2" aria-valuenow="${sh}" aria-label="把第二个数向右错开几位" style="cursor:grab">${rr(slotX(1.5 + sh) - 2 * 44 + 2, y2 - 22, 4 * 44 - 4, 44, 'rgba(255,143,176,.28)', '#ff7a45', 10)}`;
      [...bT].forEach((ch, i) => { g += tx(slotX(i + sh), y2 + 14, ch, 30, '#d6336c', 900); });
      g += `<text x="${slotX(3 + sh) + 34}" y="${y2 + 12}" style="font-size:20px;fill:#ff7a45">⇆</text></g>`;
      g += `<line x1="${slotX(1)}" y1="62" x2="${slotX(1)}" y2="162" stroke="${s.aligned ? '#2fb673' : '#e5484d'}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
      g += s.aligned ? tx(200, 196, '✔ 小数点对齐了！同样大的格子才能相加', 15, '#1f8f5a', 800) : tx(200, 196, `这样加会得到 ${s.wrongText}？小数点没对齐！`, 15, '#c92a2a', 800);
    } else if (st === 'add') {
      const cols = s.columns || [], n = cols.length, w = 48, x0 = 195 - n * w / 2, rows = [78, 120, 168], dotAfter = cols.findIndex(c => c.place === '个位');
      cols.forEach((col, i) => { const cx = x0 + w * (i + .5); g += tx(cx, 56, col.place, 11, '#6b7b82', 700) + tx(cx, rows[0] + 24, col.aDigit ?? '', 30, '#2c7fb8', 900) + tx(cx, rows[1] + 24, col.bDigit ?? '', 30, '#d6336c', 900); });
      g += `<line x1="${x0 - 8}" y1="${rows[2] - 6}" x2="${x0 + n * w + 8}" y2="${rows[2] - 6}" stroke="${INK}" stroke-width="3"/>` + tx(x0 - 16, rows[1] + 22, '＋', 26, INK, 900, 'end');
      if (dotAfter >= 0) { const dx = x0 + w * (dotAfter + 1); g += [rows[0] + 24, rows[1] + 24, rows[2] + 26].map(y => tx(dx, y, '·', 30, INK, 900)).join(''); }
      const shown = Math.floor(cl(s.addProgress) * n + .001);
      cols.forEach((col, i) => { const k = n - 1 - i, cx = x0 + w * (i + .5); if (k < shown) { g += tx(cx, rows[2] + 26, col.sumDigit ?? '', 30, '#1f8f5a', 900); if (col.carryOut && i > 0) g += tx(x0 + w * (i - .5), rows[0] - 2, col.carryOut, 14, '#ff7a45', 900); } });
      if (shown >= n) g += tx(195, 214, `${s.aText} + ${s.bText} = ${s.sumText}`, 16, '#1f8f5a', 900);
    } else {
      const k = cl(s.mergeProgress), tot = s.sumCells, a = Math.min(s.aCells, tot), b = Math.round(s.bCells * k), S2 = tot > 200 ? 60 : tot > 100 ? 80 : 96, gg = Math.max(1, Math.ceil(tot / 100)), W = gg * S2 + (gg - 1) * 10, x0 = 195 - W / 2;
      for (let i = 0; i < gg; i++) g += hundred(x0 + i * (S2 + 10), 62, S2, Math.min(100, Math.max(0, a - i * 100)), Math.min(100 - Math.min(100, Math.max(0, a - i * 100)), Math.max(0, a + b - i * 100 - Math.min(100, Math.max(0, a - i * 100)))));
      g += tx(195, 62 + S2 + 28, `${s.aCells} ＋ ${b} ＝ ${a + b} 小格`, 17, INK, 800) + (k >= 1 ? tx(195, 62 + S2 + 56, `${a + b} 小格 ＝ ${s.sumText}`, 20, '#1f8f5a', 900) : '');
    }
    g += eqBar(256, [{ s: s.aText, fill: '#e3f2fd' }, { s: '＋' }, { s: s.bText, fill: '#ffe3ec' }, { s: '＝' }, { s: st === 'meet' || st === 'try' ? '？' : s.sumText, fill: '#fff3b8' }], 16);
    return g;
  },
  cap(s) { return ({ meet: `一个大方块分成 <b>100 小格</b>，每格是 <b>0.01</b>。${s.aText} 是 <b>${s.aCells}</b> 格，${s.bText} 是 <b>${s.bCells}</b> 格。`, try: `把第二个数<b>左右拖一拖</b>，看小数点什么时候对上。${s.aligned ? '<b>对上啦！</b>十分位对十分位、百分位对百分位。' : '现在它们的格子大小不一样，不能硬加。'}`, add: `数位对齐，<b>从右往左</b>一位一位加，满 10 就向前一位进 1。`, why: `${s.aCells} 格＋${s.bCells} 格…数一数：一共 <b>${s.sumCells}</b> 小格，就是 <b>${s.sumText}</b>。<b>小数点对齐</b>，就是让同样大的格子在一起加。` })[s.stage] || ''; },
  hint: () => `准备算<b>第一个数＋第二个数</b>了。先猜一猜：它们的和是多少？`,
  cheer: (ok, t) => cheerGen(ok, t, '对齐了就不会错！')
};

/* ============ 2. 通分：切成一样大的份 ============ */
const wedge = (cx, cy, r, a0, a1) => { const p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)], [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1} Z`; };
const TOP = -Math.PI / 2;
// 披萨：m 份切线，frac 填色（分子/分母的精确分数）
const pizza = (cx, cy, r, slices, num, den, col, o = {}) => { const f = num / den, a1 = TOP + Math.min(1, f) * 2 * Math.PI; let g = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff0c9" stroke="#d49a4a" stroke-width="4"/>`;
  if (f >= 1) g += `<circle cx="${cx}" cy="${cy}" r="${r - 2}" fill="${col}" opacity=".9"/>`; else if (f > 0) g += `<path d="${wedge(cx, cy, r - 2, TOP, a1)}" fill="${col}" opacity=".9"/>`;
  const k = o.cut == null ? 1 : o.cut, n = Math.max(1, slices);
  for (let i = 0; i < n; i++) { const a = TOP + i * 2 * Math.PI / n, kk = cl(k * n - i); if (n > 1 && kk > 0) g += `<line x1="${cx}" y1="${cy}" x2="${cx + r * Math.cos(a) * kk}" y2="${cy + r * Math.sin(a) * kk}" stroke="${o.bad ? '#e5484d' : '#fff'}" stroke-width="${o.bad ? 2.4 : 2.6}" ${o.bad ? 'stroke-dasharray="4 3"' : ''}/>`; }
  return g; };
A['m4-common-denominator'] = {
  draw(s, c) {
    const st = s.stage, r = 50, p1 = [95, 98], p2 = [265, 98]; let g = bg('#fff6ee', 232) + girl(st === 'result' ? 'happy' : 'think');
    const say = { meet: '切法不一样，怎么加？', try: '拖滑块：都切成几份？', merge: '切成一样大，就能数啦！', result: '同样大的份，直接数！' }[st]; if (say) g += bubble(190, 26, say, 1);
    const m = s.m, cutK = st === 'merge' ? cl(s.cutProgress) : 1;
    if (st === 'meet') g += pizza(...p1, r, s.b, s.a, s.b, '#ff8a65') + pizza(...p2, r, s.d, s.c, s.d, '#ffca28');
    else g += pizza(...p1, r, m, s.a, s.b, '#ff8a65', { cut: cutK, bad: st === 'try' && !s.aFits }) + pizza(...p2, r, m, s.c, s.d, '#ffca28', { cut: cutK, bad: st === 'try' && !s.cFits });
    g += tx(180, 108, '＋', 28, INK, 900);
    g += fr(p1[0], 176, s.a, s.b, 16, '#d84315') + fr(p2[0], 176, s.c, s.d, 16, '#b8860b');
    if (st === 'try') {
      const found = (c.input && c.input.found) || [];
      g += `<text x="195" y="214" text-anchor="middle" style="font-size:14px;font-weight:800;fill:${s.bothFit ? '#1f8f5a' : '#c92a2a'}">${s.bothFit ? `✔ 都切成 ${m} 份，刚好切齐！` : `✘ 切成 ${m} 份，有的地方切不齐`}</text>`;
      g += slider({ id: 'm', x0: 70, x1: 300, y: 238, min: 2, max: 24, val: m, found, aria: '每块披萨切成几份', label: '', tickEvery: 2 });
    }
    if (st === 'merge') {
      const nA = s.aSlices || 0, nC = s.cSlices || 0, shown = Math.round(cl(s.countProgress) * (nA + nC));
      if (m > 12) g += tx(180, 190 + 22, `一份一份数：已数 ${Math.min(shown, nA + nC)} 份`, 14, '#6b7b82', 800);
      for (let i = 0; m <= 12 && i < nA && i < shown; i++) { const a = TOP + (i + .5) * 2 * Math.PI / m; g += tx(p1[0] + r * .62 * Math.cos(a), p1[1] + r * .62 * Math.sin(a) + 5, i + 1, 14, '#fff', 900); }
      for (let i = 0; m <= 12 && i < nC && nA + i < shown; i++) { const a = TOP + (i + .5) * 2 * Math.PI / m; g += tx(p2[0] + r * .62 * Math.cos(a), p2[1] + r * .62 * Math.sin(a) + 5, nA + i + 1, 14, INK, 900); }
    }
    if (st === 'merge') g += frow(256, [{ n: s.a, d: s.b }, { s: '＋' }, { n: s.c, d: s.d }, { s: '＝' }, { n: s.aSlices ?? '?', d: m }, { s: '＋' }, { n: s.cSlices ?? '?', d: m }], 14);
    else if (st === 'result') g += frow(256, [{ n: s.sumNum, d: s.sumDen }, ...(s.simpDen !== s.sumDen ? [{ s: '＝' }, { n: s.simpNum, d: s.simpDen, col: '#1f8f5a' }] : [])], 17);
    else if (st === 'meet') g += frow(256, [{ n: s.a, d: s.b }, { s: '＋' }, { n: s.c, d: s.d }, { s: '＝' }, { s: '？', col: '#c92a2a' }], 16);
    return g;
  },
  cap(s) { return ({ meet: `一块披萨切成 <b>${s.b}</b> 份，另一块切成 <b>${s.d}</b> 份——份的大小不一样，没法直接数。`, try: `拖滑块，让<b>两块披萨切成同样多的份</b>。${s.bothFit ? `切成 <b>${s.m}</b> 份，两块都切得齐！试试能不能更少？` : `切成 ${s.m} 份，有的切线对不上（红虚线）。`}`, merge: `两块都切成 <b>${s.m}</b> 份：${s.aSlices} 份＋${s.cSlices} 份，一共 <b>${s.sumNum}</b> 份。`, result: `同样大的份才能数！${s.simpDen !== s.sumDen ? `约分后是 <b>${s.simpNum}/${s.simpDen}</b>。` : ''}最少切成 <b>${s.lcm}</b> 份，这就是<b>最小公分母</b>。` })[s.stage] || ''; },
  hint: () => `把<b>两个分数的分子分母直接相加</b>（分子加分子、分母加分母），行不行？`,
  cheer: (ok, t) => cheerGen(ok, t, '不一样大的份，不能直接数！')
};

/* ============ 3. 除以分数：切开再数 ============ */
const wed = (cx, cy, r, i, m, fill, o = 1) => `<path d="${wedge(cx, cy, r, TOP + i * 2 * Math.PI / m + .02, TOP + (i + 1) * 2 * Math.PI / m - .02)}" fill="${fill}" stroke="#d49a4a" stroke-width="1.6" style="opacity:${o}"/>`;
A['m4-divide-fraction'] = {
  draw(s, c) {
    const st = s.stage, n = s.n, m = s.m, r = n <= 3 ? 36 : 30, gx = n <= 3 ? 70 : 52; let g = bg('#f3f8ee', 232) + girl(st === 'why' ? 'happy' : 'think', st === 'serve' ? .5 : 0);
    const say = { meet: `每人只分 1/${m} 张！`, cut: `每张饼切成 ${m} 份`, serve: '一份一份发给小朋友', why: '÷ 一个分数＝× 它的倒数' }[st]; if (say) g += bubble(190, 26, say, 1);
    const cutCount = st === 'meet' ? 0 : st === 'cut' ? (s.cutCount || 0) : n, part = st === 'cut' ? cl(s.cutPartial || 0) : 0, served = st === 'serve' || st === 'why' ? (st === 'why' ? s.pieces : s.served || 0) : 0;
    const px = i => 40 + r + i * (2 * r + 14) + (n <= 3 ? 20 : 0);
    for (let i = 0; i < n; i++) {
      const cx = px(i), cy = 92;
      if (i < cutCount) { for (let j = 0; j < m; j++) { const idx = i * m + j; g += idx < served ? `<path d="${wedge(cx, cy, r, TOP + j * 2 * Math.PI / m, TOP + (j + 1) * 2 * Math.PI / m)}" fill="none" stroke="#d9c9a6" stroke-width="1.4" stroke-dasharray="3 3"/>` : wed(cx, cy, r, j, m, '#ffe3a3'); } }
      else if (i === cutCount && part > 0) { g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe3a3" stroke="#d49a4a" stroke-width="3"/>` + grp(m, j => { const kk = cl(part * m - j); return kk > 0 ? `<line x1="${cx}" y1="${cy}" x2="${cx + r * Math.cos(TOP + j * 2 * Math.PI / m) * kk}" y2="${cy + r * Math.sin(TOP + j * 2 * Math.PI / m) * kk}" stroke="#fff" stroke-width="2.6"/>` : ''; }); }
      else g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe3a3" stroke="#d49a4a" stroke-width="3"/>`;
    }
    // 小朋友
    const kids = st === 'meet' ? 1 : s.pieces, kw = Math.min(34, 340 / Math.max(1, kids)), kx = i => 200 + (i - (kids - 1) / 2) * kw - (st === 'meet' ? 0 : 5);
    for (let i = 0; i < kids; i++) { const got = i < served; g += `<g>${kid(kx(i), 154, Math.min(13, kw * .4), FPAL[i % FPAL.length], got ? 'smile' : 'wow')}${got ? `<path d="${wedge(kx(i), 182, 9, TOP, TOP + 2 * Math.PI / m)}" fill="#ffe3a3" stroke="#d49a4a" stroke-width="1.4"/>` : ''}</g>`; }
    if (st === 'meet') g += `<g>${tx(250, 158, '每人分到', 15, INK, 700, 'start')}${fr(330, 154, 1, m, 17)}${tx(354, 158, '张', 15, INK, 700, 'start')}</g>`;
    if (st === 'serve' || st === 'why') g += tx(200, 208, `${st === 'why' ? s.pieces : s.served} / ${s.pieces} 份 · ${s.served >= s.pieces || st === 'why' ? `共 ${s.kids} 个小朋友` : '继续发…'}`, 14, '#6b7b82', 700);
    g += st === 'why' ? frow(256, [{ s: n }, { s: '÷' }, { n: 1, d: m }, { s: '＝' }, { s: n }, { s: '×' }, { s: m }, { s: '＝' }, { s: s.kids, col: '#1f8f5a' }], 15)
      : frow(256, [{ s: n }, { s: '÷' }, { n: 1, d: m }, { s: '＝' }, { s: st === 'serve' ? s.kids : '？', col: st === 'serve' ? '#1f8f5a' : '#c92a2a' }], 16);
    return g;
  },
  cap(s) { return ({ meet: `<b>${s.n}</b> 张大饼，每个小朋友分 <b>1/${s.m}</b> 张，能分给几个小朋友？`, cut: `每张饼都切成 <b>${s.m}</b> 份，每一份就是 1/${s.m} 张。`, serve: `一份一份发：<b>${s.n}</b> 张饼，每张 ${s.m} 份，一共 <b>${s.pieces}</b> 份。`, why: `${s.n} 张饼切成 ${s.n}×${s.m}＝<b>${s.pieces}</b> 份，所以能分给 <b>${s.kids}</b> 个小朋友。<b>除以一个分数，就是乘它的倒数。</b>` })[s.stage] || ''; },
  hint: () => `每张饼切成小份，每人只分<b>一小份</b>。先猜：一共能分给几个小朋友？`,
  cheer: (ok, t) => cheerGen(ok, t, '切开数一数，就知道啦！')
};

/* ============ 4. 反比例：面积固定的菜地 ============ */
A['m5-inverse'] = {
  draw(s, c) {
    const st = s.stage, area = s.area, maxW = Math.min(area, 12), u = Math.min(150 / maxW, 140 / area), L = 78, B = 196; let g = bg('#f1f8e9', 232) + girl(st === 'result' ? 'happy' : 'think');
    const niceW = (() => { let b = 1, best = 1e9; for (let k = 1; k <= maxW; k++) if (area % k === 0 && Math.abs(k - Math.sqrt(area)) < best) { best = Math.abs(k - Math.sqrt(area)); b = k; } return b; })(), demo = st === 'meet' || st === 'table', w = demo ? niceW : s.w, lT = demo ? String(area / niceW) : s.lText, uu = demo ? Math.min(150 / w, 125 / (area / niceW)) : u, pw = w * uu, ph = (demo ? area / niceW : (s.lNum != null ? s.lNum / s.lDen : area / w)) * uu, say = { meet: `面积是 ${area}，固定不变！`, try: '拖右边的圆点，变宽', table: '宽×长 总是一样！', result: '宽×2，长就÷2' }[st]; if (say) g += bubble(190, 26, say, 1);
    // 菜地：绿色田垄
    g += `<rect x="${L}" y="${B - ph}" width="${pw}" height="${ph}" fill="#9ccc65" stroke="#558b2f" stroke-width="3" rx="3"/>`;
    for (let i = 1; i < Math.min(ph / 10, 30); i++) g += `<line x1="${L + 3}" y1="${B - ph + i * 10}" x2="${L + pw - 3}" y2="${B - ph + i * 10}" stroke="#7cb342" stroke-width="2" opacity=".55"/>`;
    g += tx(L + pw / 2, B + 17, `宽 ${w}`, 14, '#33691e', 800) + tx(L - 8, B - ph / 2 + 5, `长 ${lT}`, 14, '#33691e', 800, 'end');
    g += tx(L + 40, B + 36, `面积（宽×长）一直是 ${area}`, 12, '#6b7b82', 700, 'start');
    if (st === 'try') {
      const found = (c.input && c.input.found) || [];
      g += `<g class="ahandle" data-drag="w" data-x0="${L + u}" data-x1="${L + maxW * u}" tabindex="0" role="slider" aria-valuemin="1" aria-valuemax="${maxW}" aria-valuenow="${w}" aria-label="菜地的宽，左右拖动" style="cursor:grab"><circle cx="${L + pw}" cy="${B - ph / 2}" r="15" fill="#ff7a45" stroke="#fff" stroke-width="3"/>${tx(L + pw, B - ph / 2 + 5, '⇔', 15, '#fff', 900)}</g>`;
      g += tx(300, 70, '凑出整齐的长方形：', 13, '#6b7b82', 700, 'middle') + tx(300, 94, found.length ? found.map(x => `宽${x}`).join('、') : '还没找到…', 14, '#2e7d32', 800);
    }
    if (st === 'table') {
      const rows = s.table || [], x0 = 238, shown = Math.min(rows.length, Math.floor(cl(s.tableProgress) * (rows.length + 1)));
      g += rr(x0, 44, 156, 24, '#fff', '#c5e1a5', 8) + tx(x0 + 26, 61, '宽', 13, '#6b7b82', 800) + tx(x0 + 78, 61, '长', 13, '#6b7b82', 800) + tx(x0 + 130, 61, '宽×长', 13, '#6b7b82', 800);
      rows.slice(0, shown).forEach((r, i) => { const y = 84 + i * 22; g += tx(x0 + 26, y, r.w, 14, INK, 800) + tx(x0 + 78, y, r.l, 14, INK, 800) + tx(x0 + 130, y, `＝ ${area}`, 14, '#1f8f5a', 900); });
    }
    if (st === 'result') {
      const gx = 248, gy = 204, gw = 140, gh = 112, cv = s.curve || [], mw = Math.max(...cv.map(p => p.w), 1), ml = Math.max(...cv.map(p => p.l), 1);
      const P = p => [gx + p.w / mw * gw, gy - p.l / ml * gh];
      g += tx(318, 70, '宽变大，长变小（曲线往下弯）', 13, '#6b7b82', 700) + `<line x1="${gx}" y1="${gy}" x2="${gx + gw + 6}" y2="${gy}" stroke="#889" stroke-width="2"/><line x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy - gh - 6}" stroke="#889" stroke-width="2"/>` + tx(gx + gw, gy + 14, '宽', 11, '#6b7b82', 700) + tx(gx - 10, gy - gh, '长', 11, '#6b7b82', 700);
      g += `<polyline points="${cv.map(p => P(p).join(',')).join(' ')}" fill="none" stroke="#e8590c" stroke-width="3"/>` + cv.map(p => `<circle cx="${P(p)[0]}" cy="${P(p)[1]}" r="3.2" fill="#e8590c"/>`).join('');
      g += `<circle cx="${P({ w: s.w, l: area / s.w })[0]}" cy="${P({ w: s.w, l: area / s.w })[1]}" r="6" fill="#2fb673" stroke="#fff" stroke-width="2"/>`;
    }
    g += frow(256, [{ s: `宽 ${w}` }, { s: '×' }, { s: `长 ${lT}` }, { s: '＝' }, { s: `面积 ${area}`, fill: '#fff3b8', col: '#33691e' }], 15);
    return g;
  },
  cap(s) { return ({ meet: `婷菲家有一块<b>面积固定是 ${s.area}</b> 的长方形菜地。宽变了，长怎么变，面积才不变？`, try: `拖右边的橙色圆点改变<b>宽</b>，看<b>长</b>怎么变。凑出<b>整齐</b>的长方形，就记一笔。`, table: `把试过的整齐长方形记下来：宽和长<b>相乘，总是 ${s.area}</b>。`, result: `宽变成 2 倍，长变成<b>一半</b>；宽变成一半，长变成 2 倍。<b>乘积一定</b>，这样的两个量叫<b>成反比例</b>。点连起来是一条<b>往下弯的曲线</b>。` })[s.stage] || ''; },
  hint: () => `菜地<b>面积不变</b>。如果宽变成原来的 <b>2 倍</b>，长会怎样？`,
  cheer: (ok, t) => cheerGen(ok, t, '一个变大，另一个就变小！')
};

/* ============ 5. 字母表示规律：搭火柴 ============ */
const POLY = {
  '正方形': (i, L, x0, y0) => { const x = x0 + i * L; return [[x, y0], [x + L, y0], [x + L, y0 + L], [x, y0 + L]]; },
  '三角形': (i, L, x0, y0) => { const h = L * .866, B = j => [x0 + j * L, y0 + h], T = j => [x0 + L / 2 + j * L, y0]; return i % 2 === 0 ? [B(i / 2), B(i / 2 + 1), T(i / 2)] : [T((i - 1) / 2), T((i + 1) / 2), B((i + 1) / 2)]; },
  '六边形': (i, L, x0, y0) => { const cx = x0 + 0.866 * L + i * 1.732 * L, cy = y0 + L; return grp0(6, k => [cx + L * Math.cos(-Math.PI / 2 + k * Math.PI / 3), cy + L * Math.sin(-Math.PI / 2 + k * Math.PI / 3)]); }
};
const grp0 = (n, f) => { const a = []; for (let i = 0; i < n; i++) a.push(f(i)); return a; };
const matchGeom = (shape, n) => { const key = ['正方形', '三角形', '六边形'].find(k => String(shape).includes(k.slice(0, 2))) || '正方形';
  const wUnits = key === '正方形' ? n : key === '三角形' ? n / 2 + .5 : 1.732 * n + .3, L = Math.min(key === '六边形' ? 40 : key === '三角形' ? 64 : 60, 330 / wUnits), W = wUnits * L, hh = key === '正方形' ? L : key === '三角形' ? L * .866 : 2 * L, x0 = 30 + (350 - W) / 2, y0 = 112 - hh / 2;
  const seen = new Set(), sticks = []; for (let i = 0; i < n; i++) { const pts = POLY[key](i, L, x0, y0); pts.forEach((p, j) => { const q = pts[(j + 1) % pts.length], k = [p, q].map(z => z.map(v => Math.round(v)).join(',')).sort().join('|'); if (!seen.has(k)) { seen.add(k); sticks.push({ p, q, u: i }); } }); }
  return sticks; };
A['m6-matchsticks'] = {
  draw(s, c) {
    const st = s.stage, n = Math.max(1, s.n || 1); let g = bg('#fffaf0', 232) + girl(st === 'result' ? 'happy' : 'think');
    const say = { meet: '先搭 1 个看看', build: `每多 1 个，多 ${s.step} 根`, rule: '发现规律啦！', try: '拖滑块：搭几个？', result: '用字母 n 表示' }[st]; if (say) g += bubble(190, 26, say, 1);
    const sticks = matchGeom(s.shape, n);
    sticks.forEach(k => { const hi = st === 'build' && k.u === n - 1 && n > 1; g += `<line x1="${k.p[0]}" y1="${k.p[1]}" x2="${k.q[0]}" y2="${k.q[1]}" stroke="${hi ? '#ff7a45' : '#d9a85b'}" stroke-width="${hi ? 6 : 5}" stroke-linecap="round"/><circle cx="${k.p[0]}" cy="${k.p[1]}" r="3.4" fill="${hi ? '#e5484d' : '#c0392b'}"/>`; });
    if (st === 'build') g += tx(200, 196, n === 1 ? `第 1 个：${s.first} 根` : `第 ${n} 个：又添 ${s.step} 根（橙色）`, 15, '#c2410c', 800);
    if (st === 'build' || st === 'rule') { const rows = (s.steps || []).slice(0, st === 'build' ? n : 4); g += rows.map((r, i) => chip(60 + i * 84, 226, `${r.n}个:${r.sticks}根`, { size: 13, fill: '#fff' })).join(''); }
    if (st === 'rule') g += tx(200, 190, `每多 1 个，多 ${s.step} 根： ${s.formulaText}`, 16, '#c2410c', 900);
    if (st === 'try') g += slider({ id: 'n', x0: 60, x1: 330, y: 206, min: 1, max: 12, val: s.n, found: (c.input && c.input.found) || [], aria: '搭几个图形' });
    if (st === 'try') g += tx(200, 172, `${s.n} 个要 ${s.sticks} 根`, 16, '#c2410c', 900);
    g += st === 'meet' ? frow(256, [{ s: '1 个' }, { s: '＝' }, { s: `${s.first} 根`, fill: '#fff3b8' }], 16)
      : frow(256, [{ s: `n 个` }, { s: '＝' }, { s: `${s.formulaText} 根`, fill: '#fff3b8', col: '#c2410c' }], 16);
    return g;
  },
  cap(s) { return ({ meet: `用火柴棒搭<b>${s.shape}</b>：搭 1 个要 <b>${s.first}</b> 根。搭 2 个、3 个……要几根？`, build: `一个一个往后搭，数一数：每多搭 1 个，只多 <b>${s.step}</b> 根（相邻的图形<b>共用</b>一根）。`, rule: `1 个 ${s.first} 根，每多 1 个多 ${s.step} 根。所以 n 个要 <b>${s.formulaText}</b> 根。`, try: `拖滑块试试：搭 <b>${s.n}</b> 个，要 <b>${s.sticks}</b> 根。用公式 ${s.formulaText} 算一算，对不对？`, result: `不管搭多少个，都能用 <b>${s.formulaText}</b>！<b>字母 n</b> 就是“任意多个”，一个式子管所有情况。` })[s.stage] || ''; },
  hint: () => `已经发现规律啦！先猜：搭 <b>10 个</b>要几根火柴？`,
  cheer: (ok, t) => cheerGen(ok, t, '有规律，就不用一根根数！')
};

/* ============ 6. 三角形内角和：撕角拼一拼 ============ */
const ANG = ['#e5484d', '#2f9e44', '#1c7ed6'];
A['m7-triangle-angles'] = {
  draw(s, c) {
    const st = s.stage, Ad = s.A, Bd = s.B, Cd = s.C, rad = d => d * Math.PI / 180, norm = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
    let g = bg('#f4f0ff', 232) + girl(st === 'result' ? 'happy' : 'think');
    const say = { meet: '三个角加起来是多少？', tear: '把三个角撕下来！', join: '拼在一起…', result: '拼成一条直线！' }[st]; if (say) g += bubble(190, 26, say, 1);
    // 三角形：A 在左下、B 在右下、C 在顶；按角度算出顶点，缩放进 [44,200]×[56,196]
    const L0 = 100, h = L0 * Math.sin(rad(Bd)) / Math.sin(rad(Cd)); let P = [[0, 0], [L0, 0], [h * Math.cos(rad(Ad)), -h * Math.sin(rad(Ad))]];
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), sc = Math.min(150 / (Math.max(...xs) - Math.min(...xs)), 112 / (Math.max(...ys) - Math.min(...ys)), 2.2);
    const ox = 146 - (Math.max(...xs) + Math.min(...xs)) / 2 * sc, oy = 196 - Math.max(...ys) * sc; P = P.map(p => [p[0] * sc + ox, p[1] * sc + oy]);
    const angs = [Ad, Bd, Cd], R = 28, tear = st === 'tear' ? cl(s.tearProgress) : st === 'meet' ? 0 : 1, join = st === 'join' ? cl(s.joinProgress) : st === 'result' ? 1 : 0, je = join * join * (3 - 2 * join);
    const cen = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
    const wp = i => { const p = P[i], q1 = P[(i + 1) % 3], q2 = P[(i + 2) % 3], a1 = Math.atan2(q1[1] - p[1], q1[0] - p[0]), a2 = Math.atan2(q2[1] - p[1], q2[0] - p[0]); return norm(a2 - a1) > 0 ? [a1, a1 + norm(a2 - a1)] : [a2, a2 + norm(a1 - a2)]; };
    g += join > 0 ? `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#fff" stroke="#6741d9" stroke-width="2" stroke-dasharray="5 4" opacity=".45"/>` : `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#fff" stroke="#6741d9" stroke-width="3" stroke-linejoin="round"/>`;
    // 拼接目标：一条直线上从左到右依次放 A、C、B（方向从 -180° 顺时针转到 0°）
    const T = [310, 168], RR = 52; let start = -Math.PI; const place = {}; [0, 2, 1].forEach(i => { place[i] = [start, start + rad(angs[i])]; start += rad(angs[i]); });
    if (join > 0) g += `<line x1="${T[0] - 100}" y1="${T[1]}" x2="${T[0] + 100}" y2="${T[1]}" stroke="#6741d9" stroke-width="3" opacity="${je}"/>`;
    for (let i = 0; i < 3; i++) {
      const [a1, a2] = wp(i), mid = (a1 + a2) / 2, out = Math.atan2(P[i][1] - cen[1], P[i][0] - cen[0]);
      const ex = P[i][0] + Math.cos(out) * 14 * tear, ey = P[i][1] + Math.sin(out) * 14 * tear, [b1, b2] = place[i], rot = norm((b1 + b2) / 2 - mid) * 180 / Math.PI;
      const px = ex + (T[0] - ex) * je, py = ey + (T[1] - ey) * je, rr0 = R + (RR - R) * je, lr = join === 0 ? R + 17 : rr0 + (angs[i] < 45 ? 24 : angs[i] > 90 ? 2 : 15), ld = join === 0 ? out : mid;   // 没拼之前，角度文字放在三角形外面，不挤在小角里
      g += `<g transform="translate(${px} ${py}) rotate(${rot * je})"><path d="${wedge(0, 0, rr0, a1, a2)}" fill="${ANG[i]}" opacity=".9" stroke="#fff" stroke-width="2"/>` + (je > 0 && je < 1 ? '' : `<text transform="translate(${Math.cos(ld) * lr} ${Math.sin(ld) * lr + 5}) rotate(${-rot * je})" text-anchor="middle" style="font-size:14px;font-weight:900;fill:${ANG[i]}">${angs[i]}°</text>`) + `</g>`;
    }
    if (st === 'result') {
      g += `<path d="M${T[0] - 96} ${T[1]} A96 96 0 0 1 ${T[0] + 96} ${T[1]}" fill="none" stroke="#6741d9" stroke-width="2" stroke-dasharray="4 4"/>` + tx(T[0], T[1] + 22, '一条直线 ＝ 180°', 15, '#6741d9', 900);
      g += slider({ id: 'a', x0: 100, x1: 300, y: 214, min: 20, max: 170 - ((c.v && c.v.b) || 60), val: Ad, step: 5, aria: '拖动改变第一个角的度数', tickEvery: 20 });
      g += tx(60, 218, '改第一个角', 12, '#6b7b82', 700, 'middle');
    }
    g += frow(256, [{ s: `${Ad}°`, col: ANG[0] }, { s: '＋' }, { s: `${Bd}°`, col: ANG[1] }, { s: '＋' }, { s: `${Cd}°`, col: ANG[2] }, { s: '＝' }, { s: st === 'meet' || st === 'tear' ? '？' : `${s.sum}°`, fill: '#fff3b8' }], 15);
    return g;
  },
  cap(s) { return ({ meet: `这个三角形的三个角是 <b>${s.A}°</b>、<b>${s.B}°</b>、<b>${s.C}°</b>。把它们<b>撕下来拼在一起</b>，会拼成什么？`, tear: `沿着角的边，把三个角<b>撕下来</b>。`, join: `三个角的尖尖都放在同一点，紧紧挨在一起……`, result: `拼成了一条<b>直线</b>！所以三个角的和是 <b>${s.sum}°</b>。拖动下面的滑块，换个三角形再试：${s.A}°＋${s.B}°＋${s.C}°＝<b>${s.sum}°</b>，永远不变。` })[s.stage] || ''; },
  hint: () => `把三角形的<b>三个角撕下来</b>拼在一起。先猜：它们加起来是多少度？`,
  cheer: (ok, t) => cheerGen(ok, t, '拼成一个平角，正好 180°！')
};

/* ============ 7. 圆柱体积：圆片叠起来 ============ */
A['m8-cylinder'] = {
  draw(s, c) {
    const st = s.stage, r = s.r, u = r <= 3 ? 15 : 11, rx = r * u, ry = rx * .32, tH = 9, cx = 118, base = 206; let g = bg('#eef5ff', 232) + girl(st === 'result' ? 'happy' : 'think');
    const say = { meet: '一张圆片', stack: '一片一片叠起来', formula: '体积＝底面积×高', try: '拖圆柱顶，变高变矮', result: '体积＝底面积×高' }[st]; if (say) g += bubble(190, 26, say, 1);
    const layers = st === 'meet' ? 1 : st === 'stack' ? Math.max(0, s.layers || 0) : s.h, drop = st === 'stack' ? cl((cl(s.stackProgress) * 8) - (s.layers || 0)) : 0;
    g += `<ellipse cx="${cx}" cy="${base + 6}" rx="${rx + 10}" ry="${ry + 5}" fill="rgba(0,0,0,.08)"/>`;
    for (let i = 0; i < layers; i++) { const y = base - i * tH, col = i % 2 ? '#8ec5ff' : '#74b4f5'; g += `<path d="M${cx - rx} ${y} L${cx - rx} ${y - tH} A${rx} ${ry} 0 0 1 ${cx + rx} ${y - tH} L${cx + rx} ${y} A${rx} ${ry} 0 0 1 ${cx - rx} ${y} Z" fill="${col}" stroke="#3b82c4" stroke-width="1.4"/>`; }
    const top = base - layers * tH;
    if (layers > 0 || st === 'meet') g += `<ellipse cx="${cx}" cy="${top - (st === 'meet' ? 0 : 0)}" rx="${rx}" ry="${ry}" fill="#bfe0ff" stroke="#3b82c4" stroke-width="2"/>`;
    if (st === 'stack' && drop > 0 && drop < 1) { const y = top - 70 * (1 - drop) - tH; g += `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="#ffd54f" stroke="#c28f00" stroke-width="2"/>`; }
    g += `<ellipse cx="${cx}" cy="${top}" rx="${rx * .86}" ry="${ry * .86}" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"/>`;
    if (layers > 0) g += `<line x1="${cx + rx + 16}" y1="${base}" x2="${cx + rx + 16}" y2="${top}" stroke="#e8590c" stroke-width="3"/><line x1="${cx + rx + 10}" y1="${base}" x2="${cx + rx + 22}" y2="${base}" stroke="#e8590c" stroke-width="3"/><line x1="${cx + rx + 10}" y1="${top}" x2="${cx + rx + 22}" y2="${top}" stroke="#e8590c" stroke-width="3"/>` + tx(cx + rx + 30, (base + top) / 2 + 5, `高 ${layers} 片`, 14, '#e8590c', 800, 'start');
    // 右侧：底面积、体积
    const X = 262;
    if (st !== 'meet' || true) g += rr(X, 54, 128, 30, '#fff', '#c9d6df', 10) + tx(X + 64, 74, `底面积 ${s.baseAreaText || s.baseArea}`, 14, '#2c7fb8', 800);
    if (st === 'formula' || st === 'try' || st === 'result') g += rr(X, 96, 128, 30, '#fff', '#c9d6df', 10) + tx(X + 64, 116, `高 ${s.h} 片`, 14, '#e8590c', 800) + rr(X, 138, 128, 34, '#fff3b8', '#e0c36a', 10) + tx(X + 64, 160, `体积 ${s.volumeText || s.volume}`, 15, '#1f8f5a', 900);
    if (st === 'try') {
      const y0 = base - 1 * tH, y1 = base - 10 * tH, hy = base - s.h * tH;
      g += `<g class="ahandle" data-drag="h" data-y0="${y0}" data-y1="${y1}" tabindex="0" role="slider" aria-valuemin="1" aria-valuemax="10" aria-valuenow="${s.h}" aria-label="圆柱的高，上下拖动" style="cursor:grab"><circle cx="${cx}" cy="${hy}" r="14" fill="#ff7a45" stroke="#fff" stroke-width="3"/>${tx(cx, hy + 5, '⇕', 15, '#fff', 900)}</g>`;
    }
    g += st === 'meet' || st === 'stack' ? frow(256, [{ s: '一片的面积' }, { s: '＝' }, { s: `底面积 ${s.baseAreaText || s.baseArea}`, fill: '#e3f2fd' }], 15)
      : frow(256, [{ s: `底面积 ${s.baseAreaText || s.baseArea}`, fill: '#e3f2fd' }, { s: '×' }, { s: `高 ${s.h}` }, { s: '＝' }, { s: s.volumeText || s.volume, fill: '#fff3b8' }], 14);
    return g;
  },
  cap(s) { return ({ meet: `一张<b>半径 ${s.r}</b> 的圆形纸片，它的面积就是<b>底面积</b>。`, stack: `把<b>一样大</b>的圆纸片一片片叠起来，就叠成了圆柱。叠了 <b>${s.layers || 0}</b> 片。`, formula: `每片的面积一样，叠 <b>${s.h}</b> 片，就是<b>${s.h} 个底面积</b>：<b>体积＝底面积×高</b>。（这里把每片的厚度当作 1，π 取 3.14）`, try: `拖橙色圆点改变<b>高</b>：${s.h} 片的体积是 <b>${s.volumeText || s.volume}</b>。高变成 2 倍，体积也是 2 倍。`, result: `圆柱的体积＝<b>底面积×高</b>。算一算：${s.baseAreaText || s.baseArea} × ${s.h} ＝ <b>${s.volumeText || s.volume}</b>。` })[s.stage] || ''; },
  hint: () => `圆片叠高。如果<b>叠到 2 倍高</b>，圆柱的体积会变成原来的几倍？`,
  cheer: (ok, t) => cheerGen(ok, t, '片数翻倍，体积跟着翻倍！')
};

/* ============ 8. 平均数：移多补少 ============ */
A['m9-average'] = {
  draw(s, c) {
    const st = s.stage, vals = s.values || [], n = vals.length, cw = 56, x0 = 30 + (350 - n * cw) / 2, B = 194, cu = Math.min(14, 96 / (Math.max(...vals, 1) + 2)), ry = cu * .46; let g = bg('#fffbe6', 232) + girl(st === 'result' ? 'happy' : 'think');
    const say = { meet: '每人罐里的硬币不一样多', try: '拖横线：大家一样多是几？', move: '多的匀给少的', result: `平均每人 ${s.mean} 枚！` }[st]; if (say) g += bubble(190, 26, say, 1);
    let cur = (st === 'move' || st === 'result') && s.current ? s.current.slice() : vals.slice(), fly = null;
    if (st === 'move') { const mv = s.moves || [], p = cl(s.moveProgress) * mv.length, idx = s.moveCount || 0; if (idx < mv.length && p - idx > 0.001) fly = { m: mv[idx], k: cl(p - idx) }; }
    const colX = i => x0 + cw * (i + .5), coinY = j => B - cu * (j + .5);
    cur.forEach((v, i) => {
      const hiding = fly && fly.m.from === i ? 1 : 0;
      for (let j = 0; j < v - hiding; j++) { const over = st === 'try' && j >= s.level, out = st === 'try' && over; g += `<ellipse cx="${colX(i)}" cy="${coinY(j)}" rx="19" ry="${ry}" fill="${out ? '#ff9f43' : '#ffd43b'}" stroke="#c28f00" stroke-width="1.6"/>`; }
      if (st === 'try') for (let j = v; j < s.level; j++) g += `<ellipse cx="${colX(i)}" cy="${coinY(j)}" rx="19" ry="${ry}" fill="none" stroke="#1c7ed6" stroke-width="1.8" stroke-dasharray="3 3"/>`;
      g += kid(colX(i), B + 22, 10, FPAL[i % FPAL.length]);
    });
    if (fly) { const a = [colX(fly.m.from), coinY(cur[fly.m.from] - 1)], b = [colX(fly.m.to), coinY(cur[fly.m.to])], k = fly.k, x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * 40; g += `<ellipse cx="${x}" cy="${y}" rx="19" ry="${ry}" fill="#ffd43b" stroke="#e8590c" stroke-width="2.4"/>`; }
    if (st === 'try') {
      const ly = B - s.level * cu, y0 = B, y1 = B - (Math.max(...vals) + 2) * cu, col = s.balanced ? '#2fb673' : '#e5484d';
      g += `<line x1="22" y1="${ly}" x2="${x0 + n * cw + 4}" y2="${ly}" stroke="${col}" stroke-width="3" stroke-dasharray="7 5"/>`;
      g += `<g class="ahandle" data-drag="level" data-y0="${y0}" data-y1="${y1}" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="${Math.max(...vals) + 2}" aria-valuenow="${s.level}" aria-label="横线高度，上下拖动" style="cursor:grab"><circle cx="${x0 + n * cw + 22}" cy="${ly}" r="15" fill="#ff7a45" stroke="#fff" stroke-width="3"/>${tx(x0 + n * cw + 22, ly + 5, s.level, 13, '#fff', 900)}</g>`;
      g += tx(115, 58, `多出来 ${s.above} 枚（橙）`, 13, '#e8590c', 800) + tx(275, 58, `还缺 ${s.below} 枚（蓝虚线）`, 13, '#1c7ed6', 800);
      if (s.balanced) g += tx(195, 78, '✔ 多的刚好补上缺的！', 15, '#1f8f5a', 900);
    }
    g += frow(256, st === 'result' || st === 'move' ? [{ s: `总数 ${s.total}` }, { s: '÷' }, { s: `${s.count} 人` }, { s: '＝' }, { s: `平均 ${st === 'result' ? s.mean : '？'}`, fill: '#fff3b8' }] : [{ s: vals.join('、') }, { s: '→' }, { s: '平均数？', col: '#c92a2a' }], 15);
    return g;
  },
  cap(s) { return ({ meet: `${s.count} 个小朋友的存钱罐：<b>${(s.values || []).join('、')}</b> 枚。怎样才能<b>一样多</b>？`, try: `上下拖横线：横线<b>上面多出来的</b>（橙），刚好能补<b>下面缺的</b>（蓝）时，横线的高度就是<b>平均数</b>。`, move: `<b>移多补少</b>：每次从最多的罐里拿 1 枚，放进最少的罐里。`, result: `最后大家都是 <b>${s.mean}</b> 枚！总数 ${s.total} ÷ ${s.count} 人＝<b>${s.mean}</b>，这个数叫<b>平均数</b>。` })[s.stage] || ''; },
  hint: () => `把多的匀给少的，最后大家会<b>一样多</b>。先猜：每个人会有几枚？`,
  cheer: (ok, t) => cheerGen(ok, t, '多的补给少的，大家一样多！')
};

/* ============ 9. 抽屉原理：鸽子进笼 ============ */
const bird = (x, y, col = '#74c0fc', k = 1, flip = 1) => `<g transform="translate(${x} ${y}) scale(${k * flip} ${k})"><ellipse rx="9" ry="6.5" fill="${col}" stroke="#3b82c4" stroke-width="1.4"/><circle cx="8" cy="-5" r="4.6" fill="${col}" stroke="#3b82c4" stroke-width="1.4"/><path d="M12 -5 l5 1.6 l-5 1.6z" fill="#ffa94d"/><circle cx="9.4" cy="-5.8" r="1" fill="#234"/><path d="M-3 -1 q-4 -8 -9 -5 q3 3 4 7z" fill="#a5d8ff" stroke="#3b82c4" stroke-width="1"/></g>`;
A['m9-pigeon'] = {
  draw(s, c) {
    const st = s.stage, n = s.n, m = s.m, cwid = Math.min(78, 330 / m - 8), cx0 = 30 + (350 - m * (cwid + 8) + 8) / 2, cy = 108, ch = 70; let g = bg('#eef9ff', 232) + girl(st === 'why' ? 'happy' : 'think');
    const say = { meet: `${n} 只鸽子，${m} 个笼子`, spread: '先一笼一只，飞满！', try: '换一种放法试试', why: '总有一个笼子挤着！' }[st]; if (say) g += bubble(190, 26, say, 1);
    const cageX = i => cx0 + i * (cwid + 8);
    for (let i = 0; i < m; i++) g += `<rect x="${cageX(i)}" y="${cy}" width="${cwid}" height="${ch}" rx="8" fill="#fff8e6" stroke="#b08968" stroke-width="3"/>` + grp(5, j => `<line x1="${cageX(i) + 8 + j * (cwid - 16) / 4}" y1="${cy + 4}" x2="${cageX(i) + 8 + j * (cwid - 16) / 4}" y2="${cy + ch - 4}" stroke="#d8c3a5" stroke-width="1.4"/>`);
    // 鸽子位置：笼内按个数排成 3 列
    const slot = (i, j) => [cageX(i) + cwid / 2 + ((j % 3) - 1) * Math.min(22, cwid / 3.4), cy + ch - 18 - Math.floor(j / 3) * 20];
    const wire = j => [50 + j * (330 / Math.max(1, n)) + 10, 56];
    if (st === 'try' || st === 'why') {
      const cnt = s.counts || [], mx = s.maxCount;
      cnt.forEach((k, i) => { for (let j = 0; j < k; j++) { const p = slot(i, j); g += bird(p[0], p[1], k === mx && mx >= s.ceil ? '#ffa8a8' : '#74c0fc', .9); } if (k === mx) g += `<rect x="${cageX(i) - 3}" y="${cy - 3}" width="${cwid + 6}" height="${ch + 6}" rx="10" fill="none" stroke="#e5484d" stroke-width="3"/>` + tx(cageX(i) + cwid / 2, cy + ch + 20, `${k} 只`, 14, '#c92a2a', 900); else g += tx(cageX(i) + cwid / 2, cy + ch + 20, `${k} 只`, 13, '#6b7b82', 700); });
    } else {
      const placed = st === 'meet' ? 0 : s.spreadFull || 0, frac = st === 'spread' ? cl(cl(s.spreadProgress) * n - placed) : 0;
      g += `<line x1="40" y1="62" x2="390" y2="62" stroke="#8d6e63" stroke-width="3"/>`;
      for (let j = 0; j < n; j++) { if (j < placed) { const p = slot(j % m, Math.floor(j / m)); g += bird(p[0], p[1], '#74c0fc', .9); } else if (j === placed && frac > 0) { const a = wire(j), b = slot(j % m, Math.floor(j / m)); g += bird(a[0] + (b[0] - a[0]) * frac, a[1] + (b[1] - a[1]) * frac - Math.sin(frac * Math.PI) * 24, '#74c0fc', .9); } else { const p = wire(j); g += bird(p[0], p[1] - 2, '#74c0fc', .9); } }
    }
    if (st === 'try') g += slider({ id: 'arr', x0: 70, x1: 330, y: 218, min: 0, max: Math.max(1, s.K - 1), val: s.arr, found: (c.input && c.input.found) || [], aria: '换一种放法', tickEvery: 0, lab: s.arr + 1 });
    if (st === 'why') g += tx(200, 224, `每笼最多放 ${s.ceil - 1} 只 → ${m} 个笼子最多 ${m * (s.ceil - 1)} 只，装不下 ${n} 只！`, 13, '#c92a2a', 800);
    g += frow(256, [{ s: `${n} 只` }, { s: '÷' }, { s: `${m} 笼` }, { s: '→' }, { s: `至少 ${st === 'meet' ? '？' : s.ceil} 只`, fill: '#fff3b8', col: '#c92a2a' }], 15);
    return g;
  },
  cap(s) { return ({ meet: `<b>${s.n}</b> 只鸽子飞进 <b>${s.m}</b> 个笼子，不管怎么飞……`, spread: `先让每个笼子<b>各进 1 只</b>，飞满了；剩下的鸽子，<b>只能挤进</b>已经有鸽子的笼子。`, try: `拖滑块换一种放法：最挤的笼子（红框）有 <b>${s.maxCount}</b> 只。不管怎么放，最挤的笼子<b>至少有 ${s.ceil} 只</b>。`, why: `如果每个笼子最多只有 ${s.ceil - 1} 只，${s.m} 个笼子最多放 ${s.m * (s.ceil - 1)} 只，装不下 ${s.n} 只。所以<b>总有一个笼子至少有 ${s.ceil} 只</b>。这就是<b>抽屉原理</b>。` })[s.stage] || ''; },
  hint: () => `鸽子飞进笼子，不管怎么飞，<b>最挤的笼子</b>里<b>至少</b>有几只？`,
  cheer: (ok, t) => cheerGen(ok, t, '平均分了还有剩，剩下的就得挤！')
};
})();
