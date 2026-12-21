/* ================= 原理动画 2.0 · 前端画面（角色、场景、说明文案） =================
   后端（引擎+数学模型）在 96-anim-engine.js / 96-anim-models.js；这里只管“好不好看、好不好懂”。
   约定：ANIM2.art[id] = { draw(state, ctx) -> SVG 内层, cap(state, ctx) -> HTML, hint(v) -> HTML, cheer(ok, tries) -> HTML }
   画布 480 × 270。所有数字都来自 state，不在这里算数学。 */
(() => {
const A = (window.ANIM2 = window.ANIM2 || {}).art = (window.ANIM2.art || {});
const V = () => window.VART || {};
const INK = '#2b2f3a';
const fx = (n, d = 2) => Number(n).toFixed(d);
const tx = (x, y, s, size = 16, col = INK, w = 700, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" style="font-size:${size}px;font-weight:${w};fill:${col}">${s}</text>`;
const rr = (x, y, w, h, fill, stroke = 'none', r = 8, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" style="fill:${fill};stroke:${stroke};stroke-width:2;opacity:${o}"/>`;
const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const NAME = '婷菲';
const bubble = (x, y, s, o = 1) => V().vBubble ? V().vBubble(x, y, s, o) : '';
const chip = (x, y, s, o = {}) => { const { fill = '#fff', col = INK, size = 17 } = o, w = Math.max(40, String(s).replace(/<[^>]+>/g, '').length * size * .62 + 22); return `<g>${rr(x - w / 2, y - size, w, size * 1.75, fill, '#e2d6c4', 12)}${tx(x, y + size * .32, s, size, col, 800)}</g>`; };
const eqBar = (y, parts, size = 17) => { let w = 0; const ws = parts.map(p => { const t = String(p.s).replace(/<[^>]+>/g, ''); return Math.max(26, t.length * size * .95 + 18); }); ws.forEach(x => w += x + 8); let x = 240 - w / 2, g = ''; parts.forEach((p, i) => { g += chip(x + ws[i] / 2, y, p.s, { fill: p.fill || '#fff', col: p.col || INK, size }); x += ws[i] + 8; }); return g; };
const cheerOk = ['答对啦！', '漂亮！', '一猜就中！', '脑子转得真快！'], cheerNo = ['差一点点，再想想～', '嘿嘿，不是这个，再试一次！', '别急，想想刚才的画面～'];
const cheerOk2 = ['答对啦，想明白啦！', '这回对啦！', '终于猜中啦！'];
const cheerGen = (ok, tries, extra = '') => ok ? `🎉 ${(tries > 1 ? cheerOk2 : cheerOk)[(tries || 0) % (tries > 1 ? cheerOk2 : cheerOk).length]}${NAME}真厉害！${extra}` : `🤔 ${cheerNo[(tries || 0) % cheerNo.length]}`;

/* ============ A. 商不变：分饼干 ============ */
const FPAL = ['#ff9eb5', '#8ecae6', '#ffd166', '#a7e08e', '#c8b7e6', '#ffb38a', '#7fd8be', '#f4a8d6'];
const cookie = (x, y, r, o = 1) => `<g style="opacity:${o}"><circle cx="${x}" cy="${y}" r="${r}" fill="#e8a24a" stroke="#a86b1f" stroke-width="${Math.max(1, r / 4)}"/><circle cx="${x - r * .3}" cy="${y - r * .25}" r="${r * .17}" fill="#6b3a12"/><circle cx="${x + r * .35}" cy="${y + r * .1}" r="${r * .17}" fill="#6b3a12"/><circle cx="${x - r * .05}" cy="${y + r * .4}" r="${r * .17}" fill="#6b3a12"/></g>`;
const kid = (x, y, r, col, mood = 'smile') => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><circle cx="${x - r * .35}" cy="${y - r * .15}" r="${r * .13}" fill="#234"/><circle cx="${x + r * .35}" cy="${y - r * .15}" r="${r * .13}" fill="#234"/>${mood === 'wow' ? `<ellipse cx="${x}" cy="${y + r * .38}" rx="${r * .14}" ry="${r * .2}" fill="#7a3b2e"/>` : `<path d="M${x - r * .3} ${y + r * .25} Q${x} ${y + r * .6} ${x + r * .3} ${y + r * .25}" stroke="#7a3b2e" stroke-width="${Math.max(1.4, r * .1)}" fill="none" stroke-linecap="round"/>`}<circle cx="${x - r * .62}" cy="${y + r * .25}" r="${r * .17}" fill="#ff7a8a" opacity=".45"/><circle cx="${x + r * .62}" cy="${y + r * .25}" r="${r * .17}" fill="#ff7a8a" opacity=".45"/></g>`;
window.ANIM2.h = { A, V, INK, fx, tx, rr, cl, NAME, bubble, chip, eqBar, cheerGen, kid, cookie, FPAL };
A['m1-quotient'] = {
  draw(s, c) {
    const { cookies = 12, friends = 4, each, shown = 0, stage, k = 2, multProgress = 0 } = s, v = V();
    let g = `<rect width="480" height="270" fill="#fff6e4"/><rect y="212" width="480" height="58" fill="#f0d9b5"/><rect y="208" width="480" height="6" fill="#e3c291"/>`;
    // 小伙伴方阵
    const cols = friends <= 4 ? 4 : friends <= 8 ? 4 : friends <= 12 ? 6 : 10, rows = Math.ceil(friends / cols), cw = 320 / cols, chh = rows === 1 ? 118 : 84, rad = Math.min(21, cw * .36), x0 = 150, y0 = rows === 1 ? 78 : 56;
    const pile = stage === 'multiply' || stage === 'meet';
    const got = i => stage === 'meet' || stage === 'multiply' ? 0 : Math.max(0, Math.floor((shown + friends - 1 - i) / friends));
    for (let i = 0; i < friends; i++) {
      const cx = x0 + cw * (i % cols + .5), cy = y0 + chh * Math.floor(i / cols), pop = 1;
      if (pop <= 0) continue;
      const n = got(i), cr = Math.min(7.5, cw * .14), y2 = cy + rad + cr + 4;
      g += `<g style="opacity:${pop}">${kid(cx, cy, rad * (.7 + .3 * pop), FPAL[i % FPAL.length], n >= each && each ? 'smile' : 'smile')}`;
      for (let j = 0; j < Math.min(n, 8); j++) g += cookie(cx + (j - (Math.min(n, 8) - 1) / 2) * (cr * 2.15), y2, cr);
      g += `</g>`;
    }
    // 婷菲：发饼干
    const giving = stage === 'share' || stage === 'result';
    g += v.vGirl ? v.vGirl(38, 178, { k: 1.25, mood: stage === 'multiply' ? 'shock' : 'happy', arm: giving ? .5 + .5 * Math.abs(Math.sin(shown * 1.7)) : 0 }) : '';
    // 饼干堆（还没发完的）
    const left = pile ? cookies : cookies - shown;
    const pr = left > 30 ? 3.6 : left > 14 ? 4.4 : 5.6, per = 8;
    for (let i = 0; i < Math.min(left, 64); i++) g += cookie(80 + (i % per) * (pr * 2 + 1) + pr + ((Math.floor(i / per) % 2) ? pr * .5 : 0), 232 - Math.floor(i / per) * (pr * 1.7), pr);
    // 气泡
    const say = { meet: `${cookies} 块饼干，分给 ${friends} 个小伙伴～`, share: '一人一块，轮着发！', multiply: `饼干 ×${k}，小伙伴也 ×${k}！`, result: `再发一遍：每人还是 ${each} 块！`, why: '份数和总数一起变，每份不变！' }[stage];
    if (say) g += bubble(262, 28, say, 1);
    if (stage === 'multiply') g += (v.vBurst ? v.vBurst(66, 82, multProgress, '#ff7a45', 14, 34) : '') + tx(66, 92, `×${k}`, 40 + 8 * Math.sin(multProgress * 3.14), '#e5484d', 900);
    // 等式条
    const eq = `${cookies} ÷ ${friends} = ${each == null ? '？' : each}`;
    g += eqBar(256, [{ s: `🍪 ${cookies} 块` }, { s: '÷' }, { s: `👦 ${friends} 人` }, { s: '=' }, { s: `每人 ${each == null ? '？' : each} 块`, fill: '#fff3b8' }]);
    return g;
  },
  cap(s, c) {
    const { cookies = 12, friends = 4, each, k = 2 } = s;
    return ({ meet: `${NAME}有 <b>${cookies}</b> 块饼干，要分给 <b>${friends}</b> 个小伙伴，每人分得一样多。`, share: `一人一块、轮着发，发完正好：每人 <b>${each}</b> 块。`, multiply: `现在，饼干变成原来的 <b>${k} 倍</b>，小伙伴也变成原来的 <b>${k} 倍</b>！`, result: `${cookies} 块分给 ${friends} 人，每人还是 <b>${each}</b> 块——一块都没变！`, why: `被分的总数和份数<b>同时乘同一个不为 0 的数</b>，每份的大小<b>不变</b>。这就是<b>商不变</b>。` })[s.stage] || '';
  },
  hint: v => `饼干和小伙伴<b>同时变成 ${v.k} 倍</b>——先别急着看，猜猜：每个小伙伴能分到几块？`,
  cheer: (ok, tries) => cheerGen(ok, tries, '睁大眼睛看看是不是！')
};

/* ============ B. 最大公因数：装修猫铺地砖 ============ */
A['m3-gcd'] = {
  draw(s, c) {
    const { a, b } = s, S = s.s, v = V(), stage = s.stage, input = c.input || {}, found = input.found || [];
    const u = Math.min(300 / a, 150 / b), rx = 150, ry = 22, w = a * u, h = b * u;
    let g = `<rect width="480" height="270" fill="#eaf4f4"/><rect x="${rx - 8}" y="${ry - 8}" width="${w + 16}" height="${h + 16}" rx="6" fill="#b88a5a"/><rect x="${rx}" y="${ry}" width="${w}" height="${h}" fill="#f6efe2"/>`;
    const sq = (x, y, z, i, j) => `<rect x="${rx + x * u + .8}" y="${ry + y * u + .8}" width="${z * u - 1.6}" height="${z * u - 1.6}" rx="2" fill="${(i + j) % 2 ? '#7fc4d1' : '#5fb0c0'}" stroke="#2f8a9a" stroke-width="1"/>`;
    if (stage === 'try') {
      for (let j = 0; j < s.rows; j++) for (let i = 0; i < s.cols; i++) g += sq(i * S, j * S, S, i, j);
      if (s.leftoverArea > 0) {   // 铺不下的地方打红色斜线
        g += `<defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#ffe3e3"/><line x1="0" y1="0" x2="0" y2="7" stroke="#e5484d" stroke-width="2.4"/></pattern></defs>`;
        if (s.cols * S < a) g += `<rect x="${rx + s.cols * S * u}" y="${ry}" width="${(a - s.cols * S) * u}" height="${h}" fill="url(#hatch)"/>`;
        if (s.rows * S < b) g += `<rect x="${rx}" y="${ry + s.rows * S * u}" width="${s.cols * S * u}" height="${(b - s.rows * S) * u}" fill="url(#hatch)"/>`;
      }
      if (S * u > 20) g += tx(rx + S * u / 2, ry + S * u / 2 + 6, S, 18, '#fff', 900);
    } else if (stage === 'cut' || stage === 'result') {
      const sqs = [];   // 模型给的是“一整排”，这里展开成每一块
      for (const { x, y, size, count } of (s.cuts || [])) { const horizontal = a - x >= b - y; for (let i = 0; i < count; i++) sqs.push({ x: x + (horizontal ? i * size : 0), y: y + (horizontal ? 0 : i * size), z: size }); }
      const sizes = [...new Set(sqs.map(q => q.z))], pal = ['#ffd166', '#a7e08e', '#c8b7e6', '#ffb38a'], cp = s.cutProgress == null ? 1 : s.cutProgress;
      sqs.forEach((q, idx) => {
        const k = cl((cp * (sqs.length + 1) - idx) * 1.4), col = pal[sizes.indexOf(q.z) % 4];
        g += `<g style="opacity:${k}"><rect x="${rx + q.x * u + .8}" y="${ry + q.y * u + .8}" width="${q.z * u - 1.6}" height="${q.z * u - 1.6}" rx="2" fill="${col}" stroke="#8a6a1f" stroke-width="1"/>${q.z * u > 24 ? tx(rx + (q.x + q.z / 2) * u, ry + (q.y + q.z / 2) * u + 6, q.z, 18, INK, 900) : ''}</g>`;
      });
    }
    // 尺寸标注
    g += tx(rx + w / 2, ry + h + 22, `${a} 格`, 15, '#4a5568', 700) + tx(rx - 22, ry + h / 2 + 5, `${b}`, 15, '#4a5568', 700, 'middle');
    // 装修猫
    const mood = stage === 'try' ? (s.fitsExactly ? 'smile' : 'think') : 'smile';
    g += v.vCat ? v.vCat(60, 150, { k: 1.4, mood: mood === 'think' ? 'think' : 'smile', hat: true }) : '';
    const say = stage === 'meet' ? '砖要一样大！' : stage === 'try' ? (S === 1 ? '拖滑块试试！' : s.fitsExactly ? '刚好铺满！' : `剩 ${s.leftoverArea} 格…`) : stage === 'cut' ? '先切最大的！' : `最大是 ${s.gcd} 格！`;
    g += bubble(62, 74, say, 1);
    // 滑块（try 章）
    if (stage === 'try') {
      const x0 = 150, x1 = 150 + w, y = 230, max = Math.min(a, b), hx = x0 + (S - 1) / Math.max(1, max - 1) * (x1 - x0);
      g += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#b9c7cc" stroke-width="8" stroke-linecap="round"/>`;
      for (let m = 1; m <= max; m++) { const mx = x0 + (m - 1) / Math.max(1, max - 1) * (x1 - x0), ok = a % m === 0 && b % m === 0; g += `<circle cx="${mx}" cy="${y}" r="${found.includes(m) ? 6 : 2.6}" fill="${found.includes(m) ? '#2fb673' : '#8aa0a8'}"/>${(m % 2 === 0 || max < 13) && m !== S ? tx(mx, y + 19, m, 11, '#6b7b82', 600) : ''}`; }
      g += `<g class="ahandle" data-drag="s" data-x0="${x0}" data-x1="${x1}" tabindex="0" role="slider" aria-valuemin="1" aria-valuemax="${max}" aria-valuenow="${S}" aria-label="地砖边长，拖动或用左右键" style="cursor:grab"><circle cx="${hx}" cy="${y}" r="16" fill="#ff7a45" stroke="#fff" stroke-width="3"/>${tx(hx, y + 6, S, 16, '#fff', 900)}</g>`;
      g += tx(30, y + 5, '边长', 13, '#6b7b82', 700, 'start');
    }
    if (stage === 'result') g += eqBar(256, [{ s: `${a} 和 ${b} 的最大公因数` }, { s: `= ${s.gcd}`, fill: '#fff3b8' }]);
    return g;
  },
  cap(s, c) {
    const { a, b, stage } = s, S = s.s;
    if (stage === 'meet') return `装修猫要给 <b>${a} × ${b}</b> 的房间铺<b>同样大小的正方形</b>地砖，不能切碎。想想：砖的边长可以是几？`;
    if (stage === 'try') return s.fitsExactly && S > 1 ? `边长 <b>${S}</b>：横着 ${s.cols} 块、竖着 ${s.rows} 块，共 <b>${s.tiles}</b> 块，<b>刚好铺满</b>！它是 ${a} 和 ${b} 的<b>公因数</b>。${s.isGcd ? '再大就铺不满了，这就是<b>最大</b>的！' : '试试更大的？'}` : S === 1 ? `边长 1 当然能铺满，可太小了。拖动滑块，找找<b>最大</b>的、还能刚好铺满的砖。` : `边长 <b>${S}</b>：只能铺 ${s.tiles} 块，红色斜线的地方铺不下（还剩 <b>${s.leftoverArea}</b> 格），要切碎，不行。`;
    if (stage === 'cut') return `换个办法：先切最大的正方形，剩下的小长方形再切最大的正方形……一直切到<b>没有剩下</b>。最后一种正方形，就是最大的砖。`;
    return `最后切出的正方形边长是 <b>${s.gcd}</b>，所以 ${a} 和 ${b} 的<b>最大公因数</b>是 <b>${s.gcd}</b>。${NAME}，你拖滑块找到的是不是同一个？`;
  },
  hint: () => '', cheer: (ok, t) => cheerGen(ok, t)
};

/* ============ C. 圆周长：车轮滚一圈 ============ */
A['m7-circumference'] = {
  draw(s, c) {
    const { d, circumference, rotation, distance, stage } = s, v = V(), PI = Math.PI;
    const u = 14, gx = 54, gy = 172, r = d / 2 * u, rollP = circumference ? distance / circumference : 0;
    let g = `<rect width="480" height="270" fill="#eaf6ff"/><rect y="${gy}" width="480" height="98" fill="#d6c4a0"/><rect y="${gy - 4}" width="480" height="8" fill="#8a7a58"/>`;
    // 出发线
    g += `<line x1="${gx}" y1="${gy - 30}" x2="${gx}" y2="${gy + 6}" stroke="#e5484d" stroke-width="3"/><path d="M${gx} ${gy - 30} l20 6 l-20 6 z" fill="#e5484d"/>${stage === 'meet' || stage === 'roll' ? tx(gx, gy + 28, '出发', 13, '#7a5b2e', 700) : ''}`;
    // 走过的路（橙色）
    if (distance > 0) g += `<line x1="${gx}" y1="${gy}" x2="${gx + distance * u}" y2="${gy}" stroke="#ff7a45" stroke-width="7" stroke-linecap="round"/>`;
    // 车轮
    const cx = gx + distance * u, cy = gy - r;
    let spokes = ''; for (let i = 0; i < 6; i++) { const a = rotation + i * PI / 3; spokes += `<line x1="${cx}" y1="${cy}" x2="${cx - Math.sin(a) * r}" y2="${cy + Math.cos(a) * r}" stroke="#2f8a9a" stroke-width="2" opacity=".55"/>`; }
    const dotX = cx - Math.sin(rotation) * r, dotY = cy + Math.cos(rotation) * r;
    g += `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="#cfeef3" stroke="#2f8a9a" stroke-width="4"/>${spokes}<circle cx="${cx}" cy="${cy}" r="${Math.max(3, r * .12)}" fill="#2f8a9a"/><circle cx="${dotX}" cy="${dotY}" r="${Math.max(4, r * .13)}" fill="#e5484d" stroke="#fff" stroke-width="2"/></g>`;
    if (stage === 'roll' && distance > 0) g += tx(Math.min(Math.max(cx, 90), 390), cy - r - 10, '红点贴地的那一刻，是起点', 12, '#e5484d', 700);
    // 直径尺
    const rl = d * u;
    if (stage === 'measure' || stage === 'result') {
      const full = s.rulersLaid != null ? s.rulersLaid : (s.rulersFull || 0), part = s.rulerPart || 0;
      for (let i = 0; i < full; i++) g += `<g><rect x="${gx + i * rl + 1}" y="${gy + 14}" width="${rl - 2}" height="24" rx="5" fill="${i % 2 ? '#ffd166' : '#ffb347'}" stroke="#c98a00" stroke-width="2"/>${tx(gx + i * rl + rl / 2, gy + 31, rl < 60 ? `${i + 1}` : `直径 ${i + 1}`, rl < 60 ? 12 : 13, INK, 800)}</g>`;
      if (part > 0.001) g += `<g><rect x="${gx + full * rl + 1}" y="${gy + 14}" width="${Math.max(2, part * rl - 2)}" height="24" rx="5" fill="#ff8fab" stroke="#d6336c" stroke-width="2"/>${part * rl > 30 ? tx(gx + full * rl + part * rl / 2, gy + 31, '小半截', 12, INK, 800) : ''}</g>`;
    }
    // 婷菲
    g += v.vGirl ? v.vGirl(432, 120, { k: 1.1, flip: -1, mood: stage === 'result' ? 'happy' : 'think', arm: stage === 'result' ? .8 : 0 }) : '';
    const say = { meet: '车轮滚一圈，走多远？', roll: '看红点，滚一整圈！', measure: '拿“直径”当尺子，一把一把量！', result: `量了 3 把多一点！≈ ${fx(s.ratio)} 把` }[stage];
    if (say) g += bubble(342, 50, say, 1);
    // 底部
    if (stage === 'result') {
      g += eqBar(230, [{ s: `路长 ${fx(circumference)}` }, { s: '÷' }, { s: `直径 ${d}` }, { s: '≈' }, { s: fx(s.ratio), fill: '#fff3b8' }], 14);
      const x0 = 150, x1 = 330, y = 257, hx = x0 + (d - 1) / 5 * (x1 - x0);
      g += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#b9c7cc" stroke-width="7" stroke-linecap="round"/>${tx(30, y + 5, '轮子大小', 12, '#6b7b82', 700, 'start')}<g class="ahandle" data-drag="r" data-x0="${x0}" data-x1="${x1}" tabindex="0" role="slider" aria-valuemin="1" aria-valuemax="6" aria-valuenow="${d}" aria-label="轮子直径，拖动或用左右键" style="cursor:grab"><circle cx="${hx}" cy="${y}" r="12" fill="#ff7a45" stroke="#fff" stroke-width="3"/>${tx(hx, y + 5, d, 12, '#fff', 900)}</g>`;
    }
    return g;
  },
  cap(s, c) {
    const { d, stage } = s;
    return ({ meet: `一个<b>直径 ${d}</b> 的车轮，在地上滚一整圈，走过的路有多长？`, roll: `轮子上贴一个红点，红点贴地时出发，再次贴地就是<b>滚了一整圈</b>。橙色线就是走过的路。`, measure: `用轮子的<b>直径</b>当尺子，去量这段路：1 把、2 把、3 把……还剩<b>一小截</b>。`, result: `路长是直径的 <b>3 倍多一点</b>，约 <b>${fx(s.ratio)}</b> 倍——这个数叫<b>圆周率</b> π。拖动下面的滑块换个大小：${NAME}，比值变了吗？` })[stage] || '';
  },
  hint: v => `直径 ${v.d} 的轮子滚一圈，走过的路大约是直径的多少倍？先猜！`,
  cheer: (ok, t) => cheerGen(ok, t, '这个倍数是个“神奇的数”，下面马上揭晓。')
};
})();
