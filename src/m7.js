/* ================= 模块 7：平面图形 ================= */
(() => {
const P2 = pts => pts.map(p => F(p[0]) + ',' + F(p[1])).join(' ');
const poly = (pts, c) => `<polygon points="${P2(pts)}" class="${c}"/>`;
const rot = (p, m, th) => { const c = Math.cos(th), s = Math.sin(th), dx = p[0] - m[0], dy = p[1] - m[1]; return [m[0] + dx * c - dy * s, m[1] + dx * s + dy * c]; };
function angleArc(x, y, r, a0, a1, c = 'lng') { const p = a => [x + r * Math.cos(a), y - r * Math.sin(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return pa(`M${F(x0)},${F(y0)} A${r},${r} 0 ${a1 - a0 > PI ? 1 : 0} 0 ${F(x1)},${F(y1)}`, c); }

MODS.push({
  id: 'm7', ico: '📐', name: '平面图形：角、周长与面积', grades: '四上 · 四下 · 五上 · 六上',
  units: ['四上 3 角的度量', '四上 5 平行四边形和梯形', '四下 5 三角形', '五上 6 多边形的面积', '六上 5 圆'],
  fx: 'blocks', praise: ['面积拼满，完全正确！', '转化思想，用得漂亮', '底和高找得准', '图形高手，满分！', '角度判断稳稳的'],
  rules: `<div class="law"><div class="t">角</div><div class="f">锐角 &lt; 90° = 直角 &lt; 钝角 &lt; 180° = 平角；周角 = 360°</div>${eg('它们是什么角？', '60° → {锐角}|比 90° 小', '90° → {直角}|3 点整，时针和分针就是这样', '120° → {钝角}|比 90° 大，比 180° 小')}</div>
    <div class="law"><div class="t">三角形</div><div class="f">内角和 <em>180°</em>；任意两边之和大于第三边</div>${eg('两个角是 50° 和 60°，第三个角呢？', '50° + 60° = 110°|先把知道的两个角加起来', '180° − 110° = {70°}|三个角一共 180°')}${eg('3 cm、4 cm、8 cm 能围成三角形吗？', '3 + 4 = 7（cm）|先把两条短边接起来', '7 &lt; 8，{围不成}|接起来还没有长边长')}</div>
    <div class="law"><div class="t">面积公式</div><div class="f">长方形 S = ab　正方形 S = a²<br>平行四边形 S = ah<br>三角形 S = ah ÷ 2<br>梯形 S = (a + b)h ÷ 2</div>${eg('三角形：底 6 cm，高 4 cm', '6 × 4 = 24|先算同底同高的平行四边形', '24 ÷ 2 = {12}（cm²）|三角形是它的一半')}${eg('梯形：上底 3 cm，下底 5 cm，高 4 cm', '3 + 5 = 8|上底加下底', '8 × 4 = 32|再乘高，得到拼成的平行四边形', '32 ÷ 2 = {16}（cm²）|梯形是它的一半')}</div>
    <div class="law"><div class="t">圆</div><div class="f">d = 2r；C = πd = 2πr；<em>S = πr²</em>（π ≈ 3.14）</div>${eg('圆的半径是 2 cm', '周长：2 × 3.14 × 2 = {12.56}（cm）|绕圆一圈有多长', '面积：3.14 × 2 × 2 = {12.56}（cm²）|r² 就是 2 × 2。数字碰巧一样，单位可不同')}</div>
    <div class="law"><div class="t">面积单位</div><div class="f">1 m² = 100 dm² = 10000 cm²<br>1 公顷 = 10000 m²；1 km² = 100 公顷</div>${eg('3 m² 是多少 dm²？', '3 × 100 = {300}（dm²）|1 m² 有 100 dm²，大单位换小单位用乘')}${eg('20000 m² 是多少公顷？', '20000 ÷ 10000 = {2}（公顷）|小单位换大单位用除')}</div>
    <div class="warn">三角形、梯形的面积公式里有“÷ 2”：它们都是拼成平行四边形后的一半。</div>`,
  lesson: [
    { t: '线与角', sub: '锐角、直角、钝角、平角、周角',
      life: '钟面上 3 点整，时针和分针正好组成一个直角；6 点整，两根针连成一条直线（平角）。',
      html: `<p><b>线段</b>有两个端点，可以量长度；<b>射线</b>只有一个端点，向一端无限延伸；<b>直线</b>没有端点，向两端无限延伸。</p>
        <table><tr><th>锐角</th><th>直角</th><th>钝角</th><th>平角</th><th>周角</th></tr><tr><td>小于 90°</td><td>90°</td><td>大于 90°<br>小于 180°</td><td>180°</td><td>360°</td></tr></table>
        <p>同一平面内不相交的两条直线叫<b>平行线</b>；两条直线相交成直角，就叫<b>互相垂直</b>。</p>
        <div class="warn2">钟面一圈 360°，每一大格 30°。</div>`,
      fig: () => sv(440, 200, [[50, '锐角', 50], [90, '直角', 140], [130, '钝角', 230], [180, '平角', 330]].map(([deg, n, x]) => { const a = deg * PI / 180, y = 120; return ln(x - 30, y, x + 34, y, 'lnb') + ln(x - 30, y, x - 30 + 60 * Math.cos(a), y - 60 * Math.sin(a), 'lnb') + angleArc(x - 30, y, 16, 0, a) + tx(x, 156, n, 't b') + tx(x, 178, deg + '°', 't sm'); }).join(''), '角的分类') },
    { t: '三角形', sub: '内角和与三边关系',
      life: '自行车架、篮球架、屋顶都用三角形，因为三角形不容易变形（稳定性）。',
      html: `<div class="key"><b>内角和：</b>任意三角形三个内角的和都是 <b>180°</b>（把三个角撕下来能拼成一个平角）。<br><b>三边关系：</b>任意两边之和<b>大于</b>第三边。实用判断：两条短边的和 &gt; 最长边。</div>
        <p><b>按角分：</b>锐角三角形（三个角都是锐角）、直角三角形、钝角三角形（看最大的角）。<b>按边分：</b>等腰三角形、等边三角形（每个角 60°）。</p>`,
      fig: () => sv(440, 200, poly([[60, 160], [220, 160], [110, 50]], 'f1') + tx(76, 154, '∠1', 't sm', 'start') + tx(196, 154, '∠2', 't sm', 'end') + tx(112, 76, '∠3', 't sm') + arrow(240, 110, 280, 110) +
        sector(340, 150, 40, PI, PI + 1.0, 'f1') + sector(340, 150, 40, PI + 1.0, PI + 2.1, 'f2') + sector(340, 150, 40, PI + 2.1, TAU, 'f3') + ln(290, 150, 390, 150, 'lnb') + tx(340, 186, '拼成平角 180°', 't sm'), '内角和 180 度') },
    { t: '多边形的面积', sub: '剪一剪、拼一拼', btn: ['para', '看剪拼过程'],
      life: '切一块平行四边形的豆腐，把一边斜着切下的小三角形挪到另一边，就拼成了一块长方形。',
      html: `<div class="key"><b>平行四边形</b>：沿高剪开，平移拼成长方形 → S = 底 × 高 = <b>ah</b>。<br><b>三角形</b>：两个完全一样的三角形拼成平行四边形 → S = <b>ah ÷ 2</b>。<br><b>梯形</b>：两个完全一样的梯形拼成平行四边形，底是“上底 + 下底” → S = <b>(a + b)h ÷ 2</b>。</div>
        <div class="warn2">易错：底和高必须<b>对应</b>（高是从顶点到这条底的垂直距离），斜边不是高。</div>`,
      fig: () => sv(440, 200, poly([[60, 150], [200, 150], [240, 60], [100, 60]], 'f1') + poly([[60, 150], [100, 150], [100, 60]], 'f2') + ln(100, 60, 100, 150, 'dash') + arrow(110, 175, 230, 175, 'lnr', 'ahr') + tx(150, 194, '平移', 't sm co') +
        poly([[280, 150], [380, 150], [380, 60], [280, 60]], 'f1') + tx(330, 110, '长方形', 't b') + tx(330, 40, 'S = ah', 't big go'), '平行四边形剪拼') },
    { t: '圆的周长和面积', sub: '切成小扇形拼成“长方形”', btn: ['circle', '把圆切开拼一拼'],
      life: '自行车轮子转一圈，车子前进的路程正好是轮子一圈的长度——圆的周长。',
      html: `<div class="key">直径 d = 2r。任何圆的周长都是直径的 3 倍多一些，这个倍数叫<b>圆周率 π</b>，π ≈ 3.14。<br><b>周长：</b>C = πd = 2πr。<br><b>面积：</b>把圆平均分成很多扇形，拼成近似的长方形：长 ≈ 周长的一半 = πr，宽 = r → S = πr × r = <b>πr²</b>。</div>
        <p><b>常用：</b>3.14 × 4 = 12.56，3.14 × 9 = 28.26，3.14 × 16 = 50.24，3.14 × 25 = 78.5。<br><b>圆环面积</b> = π(R² − r²)。</p>`,
      fig: () => sv(440, 200, ci(100, 100, 70, 'f1') + ln(30, 100, 170, 100, 'lnb') + ci(100, 100, 3, 'pt') + tx(100, 92, 'd', 't it') + ln(100, 100, 152, 52, 'lnr') + tx(132, 66, 'r', 't it') +
        tx(320, 70, 'C = πd = 2πr', 't big') + tx(320, 112, 'S = πr²', 't big cy') + tx(320, 150, 'π ≈ 3.14', 't sm'), '圆的周长与面积') },
    { t: '周长与面积，面积单位', sub: '别把两件事弄混',
      life: '给花园围栅栏，买的是“周长”那么长的栅栏；给花园铺草皮，买的是“面积”那么大的草皮。',
      html: `<div class="key"><b>周长</b>是围成图形一周的长度，单位是 m、dm、cm；<b>面积</b>是图形所占平面的大小，单位是 m²、dm²、cm²。<br>长方形：C = 2(a + b)，S = ab；正方形：C = 4a，S = a²。</div>
        <p><b>面积单位进率：</b>1 m² = 100 dm²，1 dm² = 100 cm²，1 公顷 = 10000 m²，1 km² = 100 公顷。</p>
        <div class="warn2">周长相等的长方形，面积不一定相等；越接近正方形，面积越大。</div>`,
      fig: () => sv(440, 200, (() => { let g = ''; const u = 18; const box = (x, y, w, h, c) => { let s = ''; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) s += rc(x + i * u, y + j * u, u, u, c); return s; };
        return box(30, 50, 6, 2, 'f1') + tx(84, 40, '6 × 2：周长 16，面积 12', 't sm') + box(250, 30, 4, 4, 'f2') + tx(286, 120, '4 × 4：周长 16，面积 16', 't sm') + tx(220, 180, '周长一样，面积不一样', 't b'); })(), '周长相同面积不同') },
  ],
  lab: {
    build(stack, side) {
      stack.innerHTML = `<div class="card labcard"><h3>面积转化器</h3><p class="sub2" id="m7Hint"></p><div id="m7Stage"></div><div class="eqn" id="m7Eq"></div></div>`;
      const sl = (id, lab, min, max, v, st = 1) => `<div class="ctl" id="w${id}"><label class="ctl-h" for="${id}"><span>${lab}</span><b id="o${id}"></b></label><input type="number" class="numin" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}"></div>`;
      side.innerHTML = `<div class="card-h"><h3>选择图形</h3></div>
        <div class="seg" id="m7Shape"><button class="btn" data-s="para">平行四边形</button><button class="btn" data-s="tri">三角形</button><button class="btn" data-s="trap">梯形</button><button class="btn" data-s="circle">圆</button></div>
        ${sl('m7a', '底 a（下底）', 3, 10, 8)}${sl('m7b', '上底 b', 2, 8, 4)}${sl('m7h', '高 h', 2, 8, 5)}${sl('m7r', '半径 r', 2, 6, 4)}
        <div class="seg" id="m7N"><span class="note" style="margin:0 6px 0 0">切成</span><button class="btn" data-n="8">8 份</button><button class="btn" data-n="16">16 份</button><button class="btn" data-n="32">32 份</button></div>
        <div class="sep"></div>${sl('m7t', '转化进度（0～100）', 0, 100, 0)}
        <div class="row"><button class="btn primary" id="m7Play">▶ 播放转化过程</button></div>`;
      let shape = 'para', n = 16, anim = null;
      const V = id => +$('#' + id).value;
      function draw() {
        ['m7a', 'm7b', 'm7h', 'm7r'].forEach(id => $('#o' + id).textContent = V(id));
        const t = V('m7t') / 100; $('#om7t').textContent = Math.round(t * 100) + '%';
        $$('#m7Shape .btn').forEach(b => b.classList.toggle('on', b.dataset.s === shape));
        $$('#m7N .btn').forEach(b => b.classList.toggle('on', +b.dataset.n === n));
        $('#wm7b').hidden = shape !== 'trap'; $('#wm7a').hidden = $('#wm7h').hidden = shape === 'circle'; $('#wm7r').hidden = $('#m7N').hidden = shape !== 'circle';
        const a = V('m7a'), b = Math.min(V('m7b'), a), h = V('m7h'), r = V('m7r');
        const Wd = shape === 'para' ? a + 2 : shape === 'tri' ? a * 1.35 + .5 : shape === 'trap' ? a + b + 1 : 0;
        let g = '', eq = '', hint = '';
        if (shape !== 'circle') {
          const u = Math.min(26, 380 / Wd, 220 / h), x0 = (440 - Wd * u) / 2, y0 = 270;
          const S = p => [x0 + p[0] * u, y0 - p[1] * u];
          for (let i = 0; i <= Math.floor(400 / u); i++) g += ln(20 + i * u, 20, 20 + i * u, 280, 'grid');
          for (let j = 0; j <= Math.floor(260 / u); j++) g += ln(20, y0 - j * u, 420, y0 - j * u, 'grid');
          if (shape === 'para') {
            const s = 2, tri = [[0, 0], [s, 0], [s, h]].map(p => [p[0] + a * t, p[1]]);
            g += poly([[s, 0], [a, 0], [a + s, h], [s, h]].map(S), 'f1') + (t > 0 ? poly([[0, 0], [s, 0], [s, h]].map(S), 'dash') : '') + poly(tri.map(S), 'f2') + ln(...S([s, 0]), ...S([s, h]), 'dash');
            g += dim(...S([s, 0]), ...S([a + s, 0]), `底 ${a}`, 18) + dim(...S([a + s, 0]), ...S([a + s, h]), `高 ${h}`, 16);
            eq = `平行四边形面积 = 底 × 高 = ${a} × ${h} = <b class="c1">${a * h}</b><small>${t < 1 ? '把橙色三角形沿着底平移过去……' : '拼成了长方形：长 = 原来的底，宽 = 原来的高，面积没有变'}</small>`;
            hint = '沿着高剪下橙色三角形，向右平移，就拼成一个长方形。改“转化进度”的数字或点“▶ 播放转化过程”看看。';
          } else if (shape === 'tri') {
            const p = a * .35, T = [[0, 0], [a, 0], [p, h]], M = [(a + p) / 2, h / 2], cp = T.map(q => rot(q, M, PI * t));
            g += poly(T.map(S), 'f1') + poly(cp.map(S), 'f2') + ln(...S([p, 0]), ...S([p, h]), 'dash') + dim(...S([0, 0]), ...S([a, 0]), `底 ${a}`, 18) + tx(S([p, h / 2])[0] + 6, S([p, h / 2])[1], `高 ${h}`, 't sm', 'start');
            eq = `三角形面积 = 底 × 高 ÷ 2 = ${a} × ${h} ÷ 2 = <b class="c1">${fmt(a * h / 2, 1)}</b><small>${t < 1 ? '再拿一个一模一样的三角形，绕着一条边的中点旋转……' : `两个三角形拼成平行四边形（${a} × ${h} = ${a * h}），一个三角形是它的一半`}</small>`;
            hint = '复制一个一样的三角形（橙色），旋转 180° 拼上去，就得到平行四边形。改“转化进度”的数字或点“▶ 播放转化过程”看看。';
          } else {
            const q = (a - b) / 2, T = [[0, 0], [a, 0], [q + b, h], [q, h]], M = [(a + q + b) / 2, h / 2], cp = T.map(z => rot(z, M, PI * t));
            g += poly(T.map(S), 'f1') + poly(cp.map(S), 'f2') + dim(...S([0, 0]), ...S([a, 0]), `下底 ${a}`, 18) + dim(...S([q, h]), ...S([q + b, h]), `上底 ${b}`, -14) + ln(...S([q, 0]), ...S([q, h]), 'dash') + tx(S([q, h / 2])[0] - 6, S([q, h / 2])[1], `高 ${h}`, 't sm', 'end');
            eq = `梯形面积 = (上底 + 下底) × 高 ÷ 2 = (${b} + ${a}) × ${h} ÷ 2 = <b class="c1">${fmt((a + b) * h / 2, 1)}</b><small>${t < 1 ? '复制一个一样的梯形，旋转后拼上去……' : `拼成的平行四边形底 = ${a} + ${b} = ${a + b}，面积 ${(a + b) * h}，梯形是它的一半`}</small>`;
            hint = '复制一个一样的梯形（橙色），旋转 180° 拼上去，底变成“上底 + 下底”。改“转化进度”的数字或点“▶ 播放转化过程”看看。';
          }
        } else {
          const u = Math.min(24, 360 / (PI * r)), R = r * u, cx0 = 220, cy0 = 150, al = TAU / n, s = TAU * R / n, X0 = cx0 - PI * R / 2 - s / 4, Yt = cy0 - R / 2;
          for (let i = 0; i < n; i++) {
            const phi = -PI / 2 + al * (i + .5), k = Math.floor(i / 2), even = i % 2 === 0;
            const tg = even ? [X0 + s / 2 + k * s, Yt] : [X0 + s + k * s, Yt + R], tdir = even ? PI / 2 : -PI / 2;
            let d = tdir - phi; while (d > PI) d -= TAU; while (d <= -PI) d += TAU;
            const ap = [cx0 + (tg[0] - cx0) * t, cy0 + (tg[1] - cy0) * t], dir = phi + d * t;
            g += sector(ap[0], ap[1], R, dir - al / 2, dir + al / 2, i < n / 2 ? 'f1' : 'f2');
          }
          if (t > .95) g += dim(X0 + s / 4, Yt + R, X0 + s / 4 + PI * R, Yt + R, `长 ≈ πr = ${fmt(3.14 * r, 2)}`, 18) + tx(X0 - 8, Yt + R / 2 + 5, `宽 = r = ${r}`, 't sm', 'end');
          else if (t < .05) g += ln(cx0, cy0, cx0 + R, cy0, 'lnr') + tx(cx0 + R / 2, cy0 - 8, `r = ${r}`, 't sm co');
          eq = `圆的面积 = πr² = 3.14 × ${r}² = 3.14 × ${r * r} = <b class="c1">${fmt(3.14 * r * r, 2)}</b><small>${t < 1 ? `把圆平均分成 ${n} 个小扇形，交错拼起来……` : `拼成近似的长方形：长 = 周长的一半 = πr，宽 = r，所以 S = πr × r = πr²。份数越多，越像长方形。`}</small>`;
          hint = '青色是上半圆，橙色是下半圆。改“转化进度”的数字或点“播放”，看扇形怎样拼成长方形。';
        }
        $('#m7Stage').innerHTML = sv(440, 316, g, '面积转化', 'qsvg labsvg');
        $('#m7Eq').innerHTML = eq; $('#m7Hint').textContent = hint;
      }
      const stop = () => { if (anim) cancelAnimationFrame(anim); anim = null; $('#m7Play').textContent = '▶ 播放转化过程'; };
      $('#m7Play').onclick = () => {
        if (anim) return stop();
        const t0 = performance.now(), from = V('m7t') >= 100 ? 0 : V('m7t');
        $('#m7Play').textContent = '⏸ 暂停';
        const stepA = now => { if (!$('#m7Stage')) return; const v = Math.min(100, from + (now - t0) / 22); $('#m7t').value = Math.round(v); draw(); if (v < 100) anim = requestAnimationFrame(stepA); else stop(); };
        anim = requestAnimationFrame(stepA);
      };
      $$('#m7Shape .btn').forEach(b => b.addEventListener('click', () => { stop(); shape = b.dataset.s; $('#m7t').value = 0; draw(); }));
      $$('#m7N .btn').forEach(b => b.addEventListener('click', () => { n = +b.dataset.n; draw(); }));
      $$('input', side).forEach(r => r.addEventListener('input', () => { if (r.id !== 'm7t') stop(); draw(); }));
      draw();
      const go = s => { stop(); shape = s; $('#m7t').value = 0; draw(); $('#m7Stage').scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => $('#m7Play').click(), 500); };
      return { para() { go('para'); }, circle() { go('circle'); } };
    }
  },
  qs: [
    { id: 'm7q1', tag: '角的分类', lv: 1,
      stem: '钟面上 4 时整，时针和分针所成的角是（　）',
      opts: ['钝角', '锐角', '直角', '平角'], ans: 0,
      steps: ['钟面一周是 360°，12 个数字把它平均分成 12 大格，每一大格是 360° ÷ 12 = 30°。', '4 时整，分针指向 12，时针指向 4，中间隔了 4 大格：4 × 30° = 120°。', '120° 大于 90°、小于 180°，所以是钝角。'],
      hints: 2, formula: '每一大格是 30°：夹角 = 两针之间隔的大格数 × 30°',
      plain: '先算出两根针的夹角是多少度，再拿它和 90°、180° 比一比。',
      tip: '<b>记两个“标尺”：</b>3 时整是 90°，6 时整是 180°。4 时整的夹角比 3 时整大、比 6 时整小，就能判断出是哪一类角。',
      life: '3 点整，两根针像一个“L”，是直角；6 点整，两根针连成一条直线。那 4 点整呢？',
      fig: () => sv(440, 210, clockSVG(220, 105, 90, 4, 0), '4 时整的钟面') },
    { id: 'm7q2', tag: '三角形内角和', lv: 1,
      stem: '一个三角形中，∠1 = 35°，∠2 = 55°。∠3 是多少度？这是一个什么三角形？（　）',
      opts: ['90°，直角三角形', '90°，锐角三角形', '100°，钝角三角形', '80°，锐角三角形'], ans: 0,
      steps: ['三角形三个内角的和是 180°。', '∠3 = 180° − 35° − 55° = 90°。', '有一个角是直角的三角形叫直角三角形。另外两个角是锐角并不影响分类——要看最大的那个角。'],
      hints: 1, formula: '三角形内角和 = 180°；按三个角中最大的那个角来分类',
      plain: '先用 180° 减去已知的两个角，求出第三个角；再看三个角里最大的那个是什么角。',
      tip: '<b>快速判断：</b>两个已知角加起来正好 90°，第三个角就是 90°；加起来不到 90°，第三个角是钝角；超过 90°，三个角都是锐角。',
      life: '把一张三角形纸片的三个角撕下来拼在一起，正好拼成一条直线（平角 180°）。',
      fig: () => sv(440, 200, poly([[80, 160], [360, 160], [268, 30]], 'f1') + tx(98, 154, '∠1 = 35°', 't sm', 'start') + tx(332, 154, '∠2 = 55°', 't sm', 'end') + tx(268, 22, '∠3 = ?', 't b') + tx(220, 188, '三个角的和是多少？', 't sm'), '三角形') },
    { id: 'm7q3', tag: '三边关系', lv: 2,
      stem: '下面每组是三根小棒的长度，能围成三角形的一组是（　）',
      opts: ['3 cm、4 cm、5 cm', '2 cm、3 cm、5 cm', '1 cm、2 cm、4 cm', '3 cm、3 cm、7 cm'], ans: 0,
      steps: ['三角形任意两边之和大于第三边。实用方法：看两条较短边的和是否大于最长边。', '2 + 3 = 5，不大于 5，拼起来会“贴”成一条线，围不成；1 + 2 = 3 < 4；3 + 3 = 6 < 7，都围不成。', '3 + 4 = 7 > 5，可以围成三角形。'],
      hints: 1, formula: '三角形三边关系：任意两边之和大于第三边（短 + 短 > 长）',
      plain: '最长的那根小棒最“危险”：另外两根加起来必须比它长，才能“搭”起来。',
      tip: '<b>只比一次：</b>不用三组都比，只要“两条短边的和 > 最长边”就一定能围成。注意“等于”也不行。',
      life: '拿两根短吸管去接一根长吸管的两端，如果两根短的加起来还没有长的长，它们在中间根本碰不到。',
      fig: () => sv(440, 190, ln(60, 150, 380, 150, 'lnb') + ln(60, 150, 160, 80, 'lnc') + ln(380, 150, 270, 80, 'lnr') + tx(220, 175, '最长边', 't sm') + tx(220, 70, '两根短棒能碰到一起吗？', 't sm'), '小棒搭三角形') },
    { id: 'm7q4', tag: '梯形面积', lv: 2,
      stem: '一个梯形的上底是 4 cm，下底是 8 cm，高是 5 cm。它的面积是（　）',
      opts: ['30 cm²', '60 cm²', '160 cm²', '20 cm²'], ans: 0,
      steps: ['梯形面积 = (上底 + 下底) × 高 ÷ 2。', '(4 + 8) × 5 ÷ 2 = 12 × 5 ÷ 2 = 30（cm²）。', '忘记除以 2 会得到 60 cm²——两个一样的梯形才能拼成平行四边形；160 是把三个数直接相乘了。'],
      hints: 1, formula: '梯形面积 S = (a + b) × h ÷ 2',
      plain: '两个完全一样的梯形能拼成一个平行四边形，它的底是“上底 + 下底”，梯形只占其中的一半。',
      tip: '<b>“÷ 2”从哪来：</b>三角形和梯形都是“拼成平行四边形再取一半”，所以公式里都有 ÷ 2；平行四边形、长方形没有。',
      life: '两块一样的梯形饼干，一正一倒拼起来，正好拼成一块平行四边形的饼干。',
      fig: () => sv(440, 200, poly([[80, 160], [360, 160], [270, 60], [130, 60]], 'f1') + dim(80, 160, 360, 160, '下底 8 cm', 18) + dim(130, 60, 270, 60, '上底 4 cm', -14) + ln(130, 60, 130, 160, 'dash') + tx(124, 116, '高 5 cm', 't sm', 'end'), '梯形') },
    { id: 'm7q5', tag: '圆的周长与面积', lv: 2,
      stem: '一个圆形花坛的直径是 10 m。它的周长和面积分别是（π 取 3.14）（　）',
      opts: ['周长 31.4 m，面积 78.5 m²', '周长 31.4 m，面积 314 m²', '周长 62.8 m，面积 78.5 m²', '周长 15.7 m，面积 31.4 m²'], ans: 0,
      steps: ['已知直径 d = 10 m，半径 r = 10 ÷ 2 = 5 m。', '周长 C = πd = 3.14 × 10 = 31.4（m）。', '面积 S = πr² = 3.14 × 5² = 3.14 × 25 = 78.5（m²）。直接用 10² 算面积是把直径当成了半径。'],
      hints: 1, formula: 'C = πd = 2πr；S = πr²（π 取 3.14）',
      plain: '周长公式里用直径或半径都可以，面积公式里一定要用半径。',
      tip: '<b>先写出 r：</b>题目给的是直径时，第一步就写“r = d ÷ 2 = ?”，再套公式，就不会把直径当半径用。',
      life: '在操场上用一根 5 米长的绳子拴住木桩，拉直绳子绕一圈，画出的就是一个直径 10 米的圆。',
      fig: () => sv(440, 200, ci(220, 100, 80, 'f4') + ln(140, 100, 300, 100, 'lnb') + ci(220, 100, 3, 'pt') + tx(220, 90, 'd = 10 m', 't b') + emo(190, 150, '🌷', 22) + emo(250, 145, '🌼', 22), '圆形花坛') },
    { id: 'm7q6', tag: '组合图形面积', lv: 3,
      stem: '在一个边长 10 cm 的正方形里画一个最大的圆，正方形剩下部分的面积是（π 取 3.14）（　）',
      opts: ['21.5 cm²', '78.5 cm²', '68.6 cm²', '214 cm²'], ans: 0,
      steps: ['正方形里最大的圆，直径等于正方形的边长：d = 10 cm，r = 5 cm。', '正方形面积 10 × 10 = 100（cm²），圆面积 3.14 × 5² = 78.5（cm²）。', '剩下部分的面积 = 100 − 78.5 = 21.5（cm²）。78.5 是圆的面积；68.6 是错用了圆的周长。'],
      hints: 2, formula: '剩余部分面积 = 正方形面积 − 圆面积（最大的圆：直径 = 边长）',
      plain: '“剩下的部分”= 大图形减去小图形。先想清楚这个圆的半径是多少。',
      tip: '<b>“整体减空白”：</b>阴影形状不规则时，用一个规则的大图形面积减去规则的小图形面积。',
      life: '在一块正方形的布上剪下一个最大的圆做杯垫，剩下四个角的边角料，面积是多少？',
      fig: () => sv(440, 236, rc(130, 20, 180, 180, 'f2') + ci(220, 110, 90, 'f0') + ci(220, 110, 90, 'ln') + dim(130, 200, 310, 200, '10 cm', 6) + tx(220, 115, '圆', 't b'), '正方形里的圆') },
  ]
});
})();
