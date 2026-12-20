/* ================= 原理动画：把课本里最难懂的“为什么”演出来 =================
   每个动画 = 一个小故事 + 一段会动的图 + 随进度变化的说明，可播放、暂停、拖进度条一步步看。 */
(() => {
const cl01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const seg = (t, a, b) => cl01((t - a) / (b - a));
const eio = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const lp = (a, b, k) => a + (b - a) * k;
const op = (k, inner) => k >= 1 ? inner : k <= 0 ? '' : `<g opacity="${k.toFixed(2)}">${inner}</g>`;
const reduceMo = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const wrapA = d => { while (d > PI) d -= TAU; while (d <= -PI) d += TAU; return d; };

function animCard(a) {
  const el = document.createElement('div'); el.className = 'card labcard animcard';
  const v0 = a.vars ? a.vars[0].v : null, storyOf = v => typeof a.story === 'function' ? a.story(v) : a.story;
  el.innerHTML = `<h3>🎬 原理动画：${a.title}</h3><p class="sub2">${storyOf(v0)}</p>
    ${a.vars ? `<div class="seg avars" role="group" aria-label="换一组数字">${a.vars.map((v, i) => `<button class="btn${i ? '' : ' on'}" data-i="${i}">${v.label}</button>`).join('')}</div>` : ''}
    <div class="astage"></div><div class="acap" role="status"></div>
    <div class="row actl"><button class="btn primary aplay">▶ 播放</button><input type="range" class="aseek" min="0" max="1000" value="0" aria-label="拖动进度条，一步一步地看"><button class="btn areset">↺ 重播</button></div>`;
  const stage = $('.astage', el), cap = $('.acap', el), seek = $('.aseek', el), play = $('.aplay', el);
  let t = 0, v = v0, run = false, last = 0, started = false, raf = 0, wasRun = false;
  const render = () => {
    t = Math.min(1, Math.max(0, t));
    stage.innerHTML = sv(a.w || 440, a.h || 230, a.draw(t, v), a.title, 'qsvg labsvg');
    cap.innerHTML = a.cap(t, v); seek.value = Math.round(t * 1000);
    play.textContent = run ? '⏸ 暂停' : t >= 1 ? '▶ 再看一遍' : t > 0 ? '▶ 继续' : '▶ 播放';
  };
  const loop = now => {
    if (!run) return;
    if (!stage.isConnected) { run = false; return; }
    t = Math.min(1, Math.max(0, t + Math.max(0, now - last) / a.dur)); last = now;  // rAF 时间戳可能比 last 早，差值不能为负
    if (t >= 1) run = false;
    render(); if (run) raf = requestAnimationFrame(loop);
  };
  const go = () => { if (t >= 1) t = 0; cancelAnimationFrame(raf); run = true; last = performance.now(); render(); raf = requestAnimationFrame(loop); };
  play.onclick = () => { if (run) { run = false; render(); } else go(); };
  $('.areset', el).onclick = () => { t = 0; go(); };
  seek.oninput = () => { run = false; t = seek.value / 1000; render(); };
  const vbtns = $$('.avars .btn', el), sub = $('.sub2', el);   // 折叠后 el 会被掏空，所以先把要用的节点存下来
  vbtns.forEach(b => b.onclick = () => { vbtns.forEach(x => x.classList.toggle('on', x === b)); v = a.vars[+b.dataset.i].v; sub.innerHTML = storyOf(v); t = 0; reduceMo() ? render() : go(); });
  render();
  if ('IntersectionObserver' in window) {   // 卡片被收起、切到别的页面时先暂停，回来接着播
    new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) { if (run) { run = false; wasRun = true; cancelAnimationFrame(raf); render(); } }
      else if (wasRun) { wasRun = false; go(); }
    })).observe(stage);
  }
  if (!reduceMo() && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (!started && es.some(e => e.isIntersecting)) { started = true; io.disconnect(); setTimeout(() => { if (stage.isConnected && t === 0) go(); }, 500); } }, { threshold: .45 });
    io.observe(stage);
  }
  return el;
}

const A = {};
const add = (mod, a) => (A[mod] = A[mod] || []).push(a);

/* ---------- 模块 1：商不变（分饼干） ---------- */
add('m1', {
  title: '商不变：饼干翻倍，人数不变', dur: 10000, h: 230,
  story: '12 块饼干，每人分 4 块，刚好分给 3 个小朋友。如果饼干和“每人分的块数”<b>同时变成 2 倍</b>，还能分给几个人？',
  draw(t) {
    const e = eio(seg(t, .3, .62)), cols = 2 + 2 * e, bw = 12 + cols * 22, total = 3 * bw + 40, x0 = (440 - total) / 2;
    let g = '';
    for (let b = 0; b < 3; b++) {
      const bx = x0 + b * (bw + 20);
      g += emo(bx + bw / 2, 66, '🧒', 26) + rc(bx, 76, bw, 62, 'f0', 10);
      for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) {
        const cx = bx + 12 + c * 22 + 11, cy = 76 + 12 + r * 24 + 11;
        if (c < 2) g += ci(cx, cy, 9, 'f3');
        else g += op(seg(t, .38, .62), ci(cx, cy, 9, 'f2'));
      }
    }
    g += op(seg(t, .3, .4), tx(220, 28, '饼干 ×2，每人分的块数也 ×2', 't b co'));
    g += tx(220, 162, t < .5 ? '一共 12 块' : '一共 24 块', 't sm');
    g += op(1 - seg(t, .45, .6), tx(220, 205, '12 ÷ 4 = 3', 't huge')) + op(seg(t, .62, .8), tx(220, 205, '24 ÷ 8 = 3', 't huge'));
    return g;
  },
  cap: t => t < .3 ? '12 块饼干，每人 4 块，正好分给 <b>3 个</b>小朋友：12 ÷ 4 = 3。' : t < .62 ? '饼干变成了 24 块，每人也多分一倍，变成 8 块……' : '还是正好分给 <b>3 个</b>小朋友！所以被除数和除数<b>同时乘（或除以）相同的数（0 除外），商不变</b>。'
});

/* ---------- 模块 2：小数加法为什么要“小数点对齐” ---------- */
add('m2', {
  title: '小数加法：为什么小数点要对齐', dur: 11000, h: 230,
  story: '一个大方块分成 100 小格，每格是 0.01。0.7 是几格？0.25 又是几格？它们加起来，数位为什么必须<b>对齐</b>？',
  draw(t) {
    const n1 = Math.floor(70 * seg(t, .02, .3)), n2 = Math.floor(25 * seg(t, .36, .64));
    let g = '';
    for (let i = 0; i < 100; i++) {
      const col = Math.floor(i / 10), row = i % 10;
      g += rc(20 + col * 18, 24 + row * 18, 18, 18, i < n1 ? 'f1s' : i >= 70 && i < 70 + n2 ? 'f2' : 'f0');
    }
    g += rc(20, 24, 180, 180, 'ln') + tx(110, 222, '一个大方块 = 1，每小格 = 0.01', 't sm');
    g += op(seg(t, .08, .2), tx(232, 40, '0.7 = 0.70（70 小格）', 't b', 'start'));
    g += op(seg(t, .38, .5), tx(232, 66, '0.25（25 小格）', 't b', 'start'));
    const nx = 352;
    g += op(seg(t, .5, .62), tx(nx, 112, '0.70', 't huge', 'end') + tx(236, 142, '+', 't huge', 'start') + tx(nx, 142, '0.25', 't huge', 'end') + ln(232, 152, nx + 4, 152, 'lnb'));
    g += op(seg(t, .72, .86), tx(nx, 184, '0.95', 't huge co', 'end'));
    g += op(seg(t, .6, .75), tx(232, 96, '十分位对十分位 ↓', 't sm', 'start'));
    return g;
  },
  cap: t => t < .3 ? '先涂 0.7：每一列 10 格是 0.1，7 列就是 <b>70 小格</b>，所以 0.7 = 0.70。' : t < .64 ? '再涂 0.25：它是 <b>25 小格</b>（2 个十分位 + 5 个百分位）。' : t < .86 ? '竖着写：十分位对十分位，百分位对百分位，<b>小数点对齐</b>，才能把“同样大小的小格”加在一起。' : '70 + 25 = 95 小格 = <b>0.95</b>。小数点对齐 = 把计数单位相同的数放在同一列。'
});

/* ---------- 模块 3：最大公因数（切正方形瓷砖） ---------- */
function cuts(a, b) {
  let x = 0, y = 0, w = a, h = b; const out = [];
  while (w > 0 && h > 0) {
    if (w >= h) { const n = Math.floor(w / h); for (let i = 0; i < n; i++) out.push({ x: x + i * h, y, s: h }); x += n * h; w -= n * h; }
    else { const n = Math.floor(h / w); for (let i = 0; i < n; i++) out.push({ x, y: y + i * w, s: w }); y += n * w; h -= n * w; }
  }
  return out;
}
add('m3', {
  title: '最大公因数：切地砖', dur: 10000, h: 250,
  story: ([a, b]) => `一间 ${a} × ${b} 的房间要铺<b>最大的正方形地砖</b>，不能切碎。先切最大的正方形，剩下的再切……最后把大的也切成同样大的小砖。`,
  vars: [{ label: '18 × 12', v: [18, 12] }, { label: '20 × 8', v: [20, 8] }, { label: '15 × 9', v: [15, 9] }, { label: '16 × 10', v: [16, 10] }],
  draw(t, [a, b]) {
    const list = cuts(a, b), u = Math.min(340 / a, 170 / b), x0 = (440 - a * u) / 2 + 18, y0 = 14, sizes = [...new Set(list.map(q => q.s))], cls = ['f1', 'f2', 'f3', 'f4'], s = list[list.length - 1].s;
    let g = rc(x0, y0, a * u, b * u, 'f0');
    const cx = (q, i) => x0 + (q.x + (i + .5) * s) * u;
    list.forEach((q, i) => {
      const st = .08 + .6 * i / list.length, big = q.s > s;
      g += op(seg(t, st, st + .06), rc(x0 + q.x * u, y0 + q.y * u, q.s * u, q.s * u, cls[sizes.indexOf(q.s) % 4]) + (q.s * u > 24 && (!big || t < .74) ? tx(x0 + (q.x + q.s / 2) * u, y0 + (q.y + q.s / 2) * u + 5, q.s, 't b') : ''));
      if (big) {   // 大正方形再切成边长 s 的小砖
        const sp = seg(t, .74, .86); let h = '', lab = '';
        for (let m = 1; m < q.s / s; m++) h += ln(x0 + (q.x + m * s) * u, y0 + q.y * u, x0 + (q.x + m * s) * u, y0 + (q.y + q.s) * u, 'lnc') + ln(x0 + q.x * u, y0 + (q.y + m * s) * u, x0 + (q.x + q.s) * u, y0 + (q.y + m * s) * u, 'lnc');
        if (s * u > 24) for (let i2 = 0; i2 < q.s / s; i2++) for (let j2 = 0; j2 < q.s / s; j2++) lab += tx(cx(q, i2), y0 + (q.y + (j2 + .5) * s) * u + 5, s, 't b');
        g += op(sp, h) + op(seg(t, .8, .88), lab);
      }
    });
    g += dim(x0, y0 + b * u, x0 + a * u, y0 + b * u, a, 14) + dim(x0, y0, x0, y0 + b * u, b, 16);
    g += op(seg(t, .88, .96), tx(220, 238, `同样大的最大地砖：边长 ${s}，所以 ${a} 和 ${b} 的最大公因数是 ${s}`, 't b co'));
    return g;
  },
  cap(t, [a, b]) {
    const list = cuts(a, b), first = list[0].s, n1 = list.filter(q => q.s === first).length, s = list[list.length - 1].s;
    return t < .1 ? `房间 ${a} × ${b}。想想看：边长多大的正方形，才能不剩下、不切碎地铺满？` : t < .72 ? `先切最大的正方形（边长 ${first}）${n1 > 1 ? `，能切 ${n1} 块` : ''}。剩下的小长方形再切<b>最大的正方形</b>……一直切到<b>没有剩下</b>。` : t < .88 ? `最后一种正方形边长是 <b>${s}</b>。把前面切出的大正方形也按 ${s} 切开，整间房就铺满了同样大的 ${s} × ${s} 地砖。` : `能用同一种正方形铺满 ${a} × ${b} 时，最大的边长是 <b>${s}</b>——这就是<b>最大公因数</b>。`;
  }
});

/* ---------- 模块 4：通分加法 ---------- */
add('m4', {
  title: '通分：把不同的“切法”变成同一种', dur: 11000, h: 250,
  story: ([a, b, c, d]) => `${a}/${b} 块披萨加 ${c}/${d} 块，切法不一样，没法直接数。把两块都切成<b>同样大的小份</b>，就能数了！`,
  vars: [{ label: '1/2 + 1/3', v: [1, 2, 1, 3] }, { label: '1/4 + 1/6', v: [1, 4, 1, 6] }, { label: '2/3 + 1/4', v: [2, 3, 1, 4] }, { label: '1/2 + 1/4', v: [1, 2, 1, 4] }],
  draw(t, [a, b, c, d]) {
    const L = lcm(b, d), W = 300, X = 90, w = W / L, pa = a * L / b, pb = c * L / d, yA = 24, yB = 84, yC = 178, H = 36;
    const mv = eio(seg(t, .55, .88)), cut = seg(t, .22, .42);
    let g = '';
    const orig = (y, n, dd, cls) => barF(X, y, W, H, dd, n, cls);
    if (t < .55) g += orig(yA, a, b, 'f1') + orig(yB, c, d, 'f2');
    else g += rc(X, yA, W, H, 'f0') + rc(X, yB, W, H, 'f0');
    g += tx(48, yA + 24, `${a}/${b}`, 't b') + tx(48, yB + 24, `${c}/${d}`, 't b');
    if (cut > 0 && t < .55) for (let i = 1; i < L; i++) { const xx = X + i * w; g += op(cut, ln(xx, yA, xx, yA + H, 'dash') + ln(xx, yB, xx, yB + H, 'dash')); }
    g += rc(X, yC, W, H, 'f0') + tx(48, yC + 24, '合起来', 't b');
    if (t >= .55) {
      for (let i = 0; i < pa; i++) g += rc(X + i * w, lp(yA, yC, mv), w, H, 'f1');
      for (let i = 0; i < pb; i++) g += rc(X + lp(i * w, (pa + i) * w, mv), lp(yB, yC, mv), w, H, 'f2');
    }
    for (let i = 1; i < L; i++) g += op(seg(t, .55, .7), ln(X + i * w, yC, X + i * w, yC + H, 'guide'));
    g += op(seg(t, .22, .4), tx(X + W + 4, yA + 24, `${L} 份`, 't sm', 'start') + tx(X + W + 4, yB + 24, `${L} 份`, 't sm', 'start'));
    const sum = pa + pb, gg = gcd(sum, L);
    g += op(seg(t, .88, .98), tx(220, 238, `${a}/${b} + ${c}/${d} = ${pa}/${L} + ${pb}/${L} = ${sum}/${L}${gg > 1 ? ` = ${sum / gg}/${L / gg}` : ''}`, 't b co'));
    return g;
  },
  cap(t, [a, b, c, d]) {
    const L = lcm(b, d);
    return t < .2 ? `两块披萨：一块切成 ${b} 份，另一块切成 ${d} 份，<b>份的大小不同</b>，没法直接加。` : t < .55 ? `找一个两种切法都能整除的数：${b} 和 ${d} 的最小公倍数 <b>${L}</b>。把两块都切成 <b>${L} 份</b>（这就是通分）。` : t < .88 ? '现在每一份一样大了，把青色的小份和橙色的小份<b>拼在一起数</b>。' : `一共 ${a * L / b + c * L / d} 份，每份是 1/${L}。通分后<b>分母不变，分子相加</b>。`;
  }
});
add('m4', {
  title: '除以一个分数，为什么变成乘', dur: 10000, h: 240,
  story: ([n, m]) => `${n} 张大饼，每个小朋友分 <b>${m === 2 ? '半张' : '1/' + m + ' 张'}</b>，能分给几个小朋友？看看“÷ 分数”到底发生了什么。`,
  vars: [{ label: '3 ÷ 1/2', v: [3, 2] }, { label: '2 ÷ 1/3', v: [2, 3] }, { label: '2 ÷ 1/4', v: [2, 4] }],
  draw(t, [n, d]) {
    const bw = 84, gap = 14, total = n * bw + (n - 1) * gap, x0 = (440 - total) / 2, tot = n * d, pw = Math.min(34, 380 / tot - 4);
    let g = '';
    for (let i = 0; i < n; i++) {
      const bx = x0 + i * (bw + gap);
      g += rc(bx, 24, bw, 34, 'f1', 8);
      for (let k = 1; k < d; k++) g += op(seg(t, .22, .42), ln(bx + k * bw / d, 24, bx + k * bw / d, 58, 'lnr'));
    }
    g += op(seg(t, .05, .15), tx(220, 16, `${n} 张大饼`, 't b'));
    g += op(seg(t, .22, .4), tx(220, 78, `每张切成 ${d} 份（每份是 1/${d} 张）`, 't sm'));
    let cnt = 0;
    for (let i = 0; i < tot; i++) {
      const s0 = .45 + .4 * i / tot, k = eio(seg(t, s0, s0 + .1)), tx0 = 20 + (i + .5) * 400 / tot, bi = Math.floor(i / d), si = i % d;
      const fromX = x0 + bi * (bw + gap) + (si + .5) * bw / d;
      if (k > 0) { g += rc(lp(fromX, tx0, k) - pw / 2, lp(41, 118, k) - 9, pw, 18, 'f1'); }
      if (k >= 1) { cnt++; g += emo(tx0, 160, '🙂', Math.min(24, pw + 4)); }
    }
    g += op(seg(t, .45, .55), tx(220, 205, `够 ${cnt} 个小朋友`, 't b'));
    g += op(seg(t, .88, .98), tx(220, 232, `${n} ÷ 1/${d} = ${n} × ${d} = ${tot}`, 't huge co'));
    return g;
  },
  cap(t, [n, d]) {
    return t < .2 ? `${n} 张大饼，每人只分 1/${d} 张。问：能分给几个人？就是算 ${n} ÷ 1/${d}。` : t < .45 ? `每张饼都能切成 <b>${d} 份</b>（每份刚好是 1/${d} 张）。` : t < .88 ? `一份分给一个人：每张饼能分给 ${d} 人，${n} 张就是 ${n} × ${d} = <b>${n * d}</b> 人。` : `所以 ${n} ÷ 1/${d} = ${n} × ${d}：<b>除以一个分数，等于乘它的倒数</b>（1/${d} 的倒数是 ${d}）。`;
  }
});

/* ---------- 模块 5：反比例（面积固定的长方形菜地） ---------- */
add('m5', {
  title: '反比例：面积不变，宽变大长就变小', dur: 12000, h: 235,
  story: '婷菲家有一块<b>面积固定是 16</b> 的长方形菜地。宽变宽了，长要怎么变，面积才不变？',
  draw(t) {
    const W = [1, 2, 4, 8, 16], s = t / .94 * W.length, k = Math.min(W.length - 1, Math.floor(s)), w = W[k], h = 16 / w, u = 10, X = 62, Y = 184;
    let g = '';
    for (let i = 0; i <= w; i++) g += ln(X + i * u, Y - h * u, X + i * u, Y, 'grid');
    for (let j = 0; j <= h; j++) g += ln(X, Y - j * u, X + w * u, Y - j * u, 'grid');
    g += rc(X, Y - h * u, w * u, h * u, 'f1') + dim(X, Y, X + w * u, Y, `宽 ${w}`, 14) + dim(X, Y - h * u, X, Y, `长 ${h}`, 14);
    g += tx(150, 24, `${w} × ${h} = 16`, 't b co');
    const gx = x => 282 + x * 9.5, gy = y => 184 - y * 10;
    g += ln(282, 184, 282, 20, 'ax') + ln(282, 184, 436, 184, 'ax') + tx(436, 200, '宽', 't sm', 'end') + tx(288, 22, '长', 't sm', 'start');
    g += pa(fnPath(px => gy(16 / ((px - 282) / 9.5)), gx(1), gx(16)), 'guide');
    for (let i = 0; i <= k; i++) g += ci(gx(W[i]), gy(16 / W[i]), i === k ? 6 : 4.5, i === k ? 'ptc' : 'ptb');
    return g;
  },
  cap(t) {
    const W = [1, 2, 4, 8, 16], k = Math.min(W.length - 1, Math.floor(t / .94 * W.length));
    if (t >= .94) return '宽变成几倍，长就变成原来的几分之一，<b>乘积（面积）始终是 16</b>。像这样“积一定”的两个量，叫做<b>成反比例</b>，图像是一条往下弯的曲线。';
    return k === 0 ? '先看宽 1、长 16 的细长菜地：1 × 16 = 16。' : `宽从 ${W[k - 1]} 变成 ${W[k]}（<b>×2</b>），长要<b>÷2</b>，变成 ${16 / W[k]}，面积才不变。`;
  }
});

/* ---------- 模块 6：用字母表示规律（搭火柴正方形） ---------- */
add('m6', {
  title: '字母表示规律：搭正方形用多少根火柴', dur: 12000, h: 215,
  story: '用火柴棒搭一排正方形：1 个要 4 根，2 个要几根？n 个要几根？看看<b>每多一个，多几根</b>。',
  draw(t) {
    const s = 44, X = 18, Y = 66;
    let g = tx(150, 30, '火柴棒搭正方形：n 个要几根？', 't b'), done = 0;
    for (let k = 0; k < 6; k++) {
      const p = seg(t, .04 + .14 * k, .04 + .14 * k + .1), last = seg(t, .04 + .14 * (k + 1), .04 + .14 * (k + 1) + .05) < 1;
      if (p <= 0) continue;
      const x = X + k * s, cls = (p < 1 || last) ? 'lnr' : 'lnb';
      const sticks = [[x, Y, x + s, Y], [x, Y + s, x + s, Y + s], [x + s, Y, x + s, Y + s]];
      if (k === 0) sticks.push([x, Y, x, Y + s]);
      sticks.forEach(([x1, y1, x2, y2], j) => { const q = cl01(p * sticks.length - j); if (q > 0) g += ln(x1, y1, lp(x1, x2, q), lp(y1, y2, q), cls); });
      if (p >= 1) done = k + 1;
    }
    for (let k = 0; k < done; k++) g += tx(322, 36 + k * 22, `${k + 1} 个 → ${4 + 3 * k} 根`, 't', 'start');
    g += op(seg(t, .86, .96), tx(150, 170, '每多 1 个正方形，多 3 根', 't b') + tx(150, 196, '根数 = 3 × n + 1', 't huge co'));
    return g;
  },
  cap(t) {
    return t < .1 ? '第一个正方形要 <b>4 根</b>。' : t < .85 ? '再接一个：左边那根<b>是共用的</b>，所以只要再摆 <b>3 根</b>（橙色是新加的）。' : '第 n 个：4 + 3 × (n − 1) = <b>3n + 1</b>。字母 n 可以代表任何个数，用一个式子就能算出所有情况。';
  }
});

/* ---------- 模块 7：三角形内角和；圆周长 ---------- */
add('m7', {
  title: '三角形内角和：撕下三个角拼一拼', dur: 12000, h: 240,
  story: '把三角形的三个角撕下来，拼在一起，会拼成什么？不管三角形是尖的、扁的，结果都一样！',
  vars: [{ label: '50°、60°', v: [50, 60] }, { label: '35°、55°', v: [35, 55] }, { label: '70°、40°', v: [70, 40] }, { label: '30°、40°', v: [30, 40] }],
  draw(t, [al, be]) {
    const ga = 180 - al - be, a = al * PI / 180, b = be * PI / 180, L = 190, A = [30, 190], B = [A[0] + L, A[1]], bl = L * Math.sin(b) / Math.sin(a + b), C = [A[0] + bl * Math.cos(a), A[1] - bl * Math.sin(a)];
    const P = [350, 166], r = 30, deg = [al, be, ga], V = [A, B, C], nb = [[B, C], [C, A], [A, B]];
    const ws = V.map((p, i) => {
      const t1 = Math.atan2(nb[i][0][1] - p[1], nb[i][0][0] - p[0]), t2 = Math.atan2(nb[i][1][1] - p[1], nb[i][1][0] - p[0]), d = wrapA(t2 - t1);
      return { o: d > 0 ? t1 : t2, span: Math.abs(d) };
    });
    let g = pg([A, B, C], 'f0');
    const cls = ['f1', 'f2', 'f3'];
    g += op(seg(t, .12, .28), ln(P[0] - 96, P[1], P[0] + 90, P[1], 'lnb'));
    let acc = -PI, parts = '';
    ws.forEach((w, i) => {
      const e = eio(seg(t, .26 + .12 * i, .6 + .12 * i)), s = acc, dlt = wrapA(s - w.o), a0 = w.o + dlt * e, cx = lp(V[i][0], P[0], e), cy = lp(V[i][1], P[1], e), rr = lp(r, 40, e);
      if (e > 0) parts += sector(V[i][0], V[i][1], r, w.o, w.o + w.span, 'f0');
      parts += sector(cx, cy, rr, a0, a0 + w.span, cls[i]);
      const mid = a0 + w.span / 2, lr = rr + 15 + (e < 1 ? 6 : 6);
      parts += op(e < .02 ? seg(t, .02, .1) : seg(t, .75, .88), tx(cx + lr * Math.cos(mid), cy + lr * Math.sin(mid) + 4, `${deg[i]}°`, 't b'));
      acc += w.span;
    });
    g += parts;
    g += op(seg(t, .88, .98), tx(220, 228, `${al}° + ${be}° + ${ga}° = 180°（拼成了平角）`, 't b co'));
    return g;
  },
  cap(t, [al, be]) {
    return t < .24 ? `这个三角形的三个角分别是 ${al}°、${be}° 和 ${180 - al - be}°。` : t < .75 ? '把三个角依次撕下来，<b>尖角对着同一个点</b>，一个挨着一个摆在直线上……' : `三个角刚好<b>拼成一条直线</b>（平角 = 180°）。所以<b>三角形的内角和是 180°</b>。`;
  }
});
add('m7', {
  title: '圆周长：车轮滚一圈有多长', dur: 11000, h: 225,
  story: '把一个圆片竖在地上，从一个点出发<b>滚一整圈</b>，走过的路有多长？拿直径去量一量，看看是直径的几倍。',
  vars: [{ label: '小圆片', v: 50 }, { label: '大圆片', v: 74 }],
  draw(t, d) {
    const r = d / 2, x0 = 34, gy = 140, D = PI * d * eio(seg(t, .06, .52)), cx = x0 + D, cy = gy - r, th = D / r;
    let g = ln(20, gy, 430, gy, 'lnb') + tx(x0, gy + 16, '出发', 't sm');
    if (D > 0) g += ln(x0, gy, cx, gy, 'lnr');
    g += ci(cx, cy, r, 'f1') + ln(cx, cy, cx - r * Math.sin(th), cy + r * Math.cos(th), 'lnr') + ci(cx - r * Math.sin(th), cy + r * Math.cos(th), 4.5, 'ptc') + ci(cx, cy, 2.5, 'pt');
    const y = gy + 36;
    for (let i = 0; i < 3; i++) g += op(seg(t, .58 + .07 * i, .65 + .07 * i), rc(x0 + i * d, y, d, 16, i % 2 ? 'f2' : 'f1') + tx(x0 + (i + .5) * d, y + 12, '直径', 't sm'));
    g += op(seg(t, .8, .88), rc(x0 + 3 * d, y, .14 * d, 16, 'f3') + tx(x0 + 3.14 * d + 4, y + 13, '← 还差一小截 ≈ 0.14 个直径', 't sm', 'start'));
    g += op(seg(t, .9, .98), tx(220, 218, '周长 ≈ 3.14 个直径，C = πd', 't huge co'));
    return g;
  },
  cap(t) { return t < .55 ? '圆上的<b>红点</b>先碰到地面，圆滚一圈，红点又回到地面——滚过的路就是<b>圆的周长</b>。' : t < .9 ? '拿直径（青、橙色的尺子）去量这段路：量了 3 个，还剩一小截。' : '周长总是直径的 <b>3 倍多一点（约 3.14 倍）</b>。这个“3.14……”就是<b>圆周率 π</b>，所以 C = πd。'; }
});

/* ---------- 模块 8：圆柱体积（圆片叠起来） ---------- */
add('m8', {
  title: '圆柱体积：把圆片一片片叠起来', dur: 11000, h: 235,
  story: '把许多张<b>一样大的圆纸片</b>叠起来，就叠出了一个圆柱。每一片的面积是“底面积”，每片一样厚，所有圆片的厚度加起来，就是“高”。',
  draw(t) {
    const N = 12, th = 9, rx = 62, ry = 17, cx = 130, base = 198, shown = t / .78 * N;
    let g = '', topY = base, topK = 0;
    for (let j = 0; j < N; j++) {
      const k = cl01(shown - j); if (k <= 0) continue;
      const yy = base - j * th - (1 - eio(k)) * 36, a = eio(k);
      const layer = (j === 0 ? `<ellipse cx="${cx}" cy="${F(yy)}" rx="${rx}" ry="${ry}" class="f1d"/>` : '') + rc(cx - rx, yy - th, rx * 2, th, 'fwater') + pa(`M${cx - rx},${F(yy)} A${rx},${ry} 0 0 0 ${cx + rx},${F(yy)}`, 'lnc') + ln(cx - rx, yy - th, cx - rx, yy, 'lnc') + ln(cx + rx, yy - th, cx + rx, yy, 'lnc');
      g += k >= 1 ? layer : `<g opacity="${a.toFixed(2)}">${layer}</g>`;
      topY = yy - th; topK = k;
    }
    if (topK > 0) g += op(eio(topK), `<ellipse cx="${cx}" cy="${F(topY)}" rx="${rx}" ry="${ry}" class="f1"/>`);
    const top = base - N * th, nLay = Math.min(N, Math.floor(shown));
    g += op(seg(t, .78, .86), tx(cx, top - ry + 4, '底面积 S', 't b') + dim(cx + rx + 18, top, cx + rx + 18, base, '高 h', -6));
    g += tx(300, 50, nLay ? `已经叠了 ${nLay} 层` : '准备叠……', 't b', 'start');
    g += op(seg(t, .08, .2), tx(300, 80, '每一层的面积都是 S', 't sm', 'start'));
    g += op(seg(t, .85, .95), tx(300, 130, '体积 V', 't b', 'start') + tx(300, 158, '= 底面积 × 高', 't b co', 'start') + tx(300, 184, '= S × h', 't huge co', 'start'));
    return g;
  },
  cap(t) { return t < .78 ? '一层一层往上叠：每多一层，体积就多一个“<b>一层的体积</b>”（底面积 × 薄薄的厚度）。' : '叠了好多层，总高就是<b>高 h</b>。所以圆柱的体积 = <b>底面积 × 高</b>，V = πr² × h。'; }
});

/* ---------- 模块 9：平均数（移多补少）；抽屉原理 ---------- */
add('m9', {
  title: '平均数：移多补少', dur: 11000, h: 250,
  story: '几个小朋友存钱罐里的硬币数不一样多。把多的<b>匀一些给少的</b>，最后大家一样多——这个数就是<b>平均数</b>。',
  vars: [{ label: '3、7、4、6', v: [3, 7, 4, 6] }, { label: '2、4、9', v: [2, 4, 9] }, { label: '1、9、3、7', v: [1, 9, 3, 7] }],
  draw(t, hs) {
    const n = hs.length, m = hs.reduce((x, y) => x + y, 0) / n, bs = 18, bw = 52, gap = 22, X = (440 - (n * bw + (n - 1) * gap)) / 2, base = 214;
    const bx = i => X + i * (bw + gap), by = l => base - (l + 1) * bs;
    const src = [], dst = [];
    hs.forEach((h, i) => { for (let l = h - 1; l >= m; l--) src.push([i, l]); for (let l = h; l < m; l++) dst.push([i, l]); });
    let g = '';
    hs.forEach((h, i) => { for (let l = 0; l < Math.min(h, m); l++) g += rc(bx(i), by(l), bw, bs, 'f1'); });
    const M = src.length;
    src.forEach(([i, l], k) => {
      const s0 = .12 + .72 * k / M, e = eio(seg(t, s0, s0 + .72 / M * .9)), [j, l2] = dst[k];
      if (t < s0) g += rc(bx(i), by(l), bw, bs, 'f1');
      else if (e < 1) g += rc(lp(bx(i), bx(j), e), lp(by(l), by(l2), e) - Math.sin(e * PI) * 34, bw, bs, 'f3');
      else g += rc(bx(j), by(l2), bw, bs, 'f2');
    });
    const cur = hs.slice();   // 数字随已经搬完的方块实时变化
    src.forEach(([i], k) => { if (seg(t, .12 + .72 * k / M, .12 + .72 * k / M + .72 / M * .9) >= 1) { cur[i]--; cur[dst[k][0]]++; } });
    hs.forEach((h, i) => { g += tx(bx(i) + bw / 2, base + 18, cur[i], 't b'); });
    g += op(seg(t, .88, .96), ln(X - 10, by(m - 1), X + n * (bw + gap) - gap + 10, by(m - 1), 'dash') + tx(X - 4, by(m - 1) - 5, `平均数 ${m}`, 't b co', 'start'));
    g += op(seg(t, .92, 1), tx(220, 244, `(${hs.join(' + ')}) ÷ ${n} = ${m}`, 't b'));
    return g;
  },
  cap: (t, hs) => t < .1 ? `每人罐里的硬币数：${hs.join('、')} 枚，高矮不一。` : t < .86 ? '把<b>高出来的</b>（金色）移给<b>矮的</b>，一枚一枚地匀过去……' : `匀完了，每人都是 <b>${hs.reduce((x, y) => x + y, 0) / hs.length}</b> 枚。平均数 = 总数 ÷ 份数，而且它一定在最大数和最小数之间。`
});
add('m9', {
  title: '抽屉原理：总有一个笼子挤得下', dur: 12000, h: 250,
  story: ([n, m]) => `${n} 只鸽子飞进 ${m} 个笼子，不管怎么飞，<b>总有一个笼子至少有 ${Math.ceil(n / m)} 只</b>。为什么？看一看就明白。`,
  vars: [{ label: '5 只 → 4 笼', v: [5, 4] }, { label: '7 只 → 3 笼', v: [7, 3] }, { label: '9 只 → 4 笼', v: [9, 4] }],
  draw(t, [n, m]) {
    const cw = 82, ch = 112, gap = 14, X = (440 - (m * cw + (m - 1) * gap)) / 2, Y = 104, cnt = Array(m).fill(0);
    let g = '';
    const q = Math.ceil(n / m);
    for (let j = 0; j < m; j++) g += rc(X + j * (cw + gap), Y, cw, ch, 'f0', 8);
    const bx = j => X + j * (cw + gap);
    const fin = t > .88;
    if (fin) for (let j = 0; j < m; j++) if (Math.ceil((n - j) / m) === q) g += rc(bx(j), Y, cw, ch, 'f3', 8);
    for (let i = 0; i < n; i++) {
      const j = i % m, slot = cnt[j]++, s0 = .05 + .78 * i / n, e = eio(seg(t, s0, s0 + .78 / n * .9));
      const fx = 30 + (i + .5) * 380 / n, fy = 40, tx0 = bx(j) + 22 + (slot % 2) * 38, ty = Y + ch - 24 - Math.floor(slot / 2) * 36;
      if (t >= s0) g += emo(lp(fx, tx0, e), lp(fy, ty, e) - Math.sin(e * PI) * 16, '🐦', 26);
    }
    g += op(seg(t, .88, .96), tx(220, 234, `${n} ÷ ${m} = ${Math.floor(n / m)} …… ${n % m}，所以总有一个笼子至少住 ${q} 只`, 't b co'));
    return g;
  },
  cap: (t, [n, m]) => t < .1 ? `${n} 只鸽子，${m} 个笼子，鸽子可以随便飞。` : t < .86 ? `先<b>平均</b>分：每个笼子先住一只，再住第二只……最“公平”的分法也躲不掉。` : `就算分得再平均，${n} ÷ ${m} 还<b>${n % m ? '有余数' : '正好分完'}</b>：总有一个笼子至少住 <b>${Math.ceil(n / m)}</b> 只（金色笼子）。这就是<b>抽屉原理</b>。`
});

Object.assign(ANIMS, A);
window.mkAnimCards = id => (ANIMS[id] || []).map(animCard);
})();
