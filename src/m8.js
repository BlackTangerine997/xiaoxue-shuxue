/* ================= 模块 8：立体图形 ================= */
(() => {
function boxFig(l, w, h, W = 440, H = 220, o = {}) {
  const s = Math.min(30, (W - 80) / ((l + w) * .866), (H - 50) / ((l + w) * .5 + h)), c = .866 * s, k = .5 * s;
  const ox = W / 2 - (l - w) * c / 2, oy = H / 2 - ((l + w) * k - h * s) / 2;
  const { g, P } = isoBox(ox, oy, l, w, h, s, o);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m1 = mid(P(0, w, 0), P(l, w, 0)), m2 = mid(P(l, 0, 0), P(l, w, 0)), m3 = mid(P(0, w, 0), P(0, w, h));
  return g + (o.labels ? tx(m1[0] - 8, m1[1] + 22, o.labels[0], 't sm') + tx(m2[0] + 14, m2[1] + 18, o.labels[1], 't sm', 'start') + tx(m3[0] - 10, m3[1] + 5, o.labels[2], 't sm', 'end') : '');
}

MODS.push({
  id: 'm8', ico: '📦', name: '立体图形：表面积与体积', grades: '五下 · 六下',
  units: ['五下 1 观察物体（三）', '五下 3 长方体和正方体', '六下 3 圆柱与圆锥'],
  fx: 'blocks', praise: ['小方块摆满，完全正确！', '展开图一看就懂', '体积单位换得准', '空间想象力满分！', '等底等高，三分之一'],
  rules: `<div class="law"><div class="t">长方体（长 a、宽 b、高 h）</div><div class="f">棱长总和 = 4(a + b + h)<br>表面积 S = 2(ab + ah + bh)<br>体积 V = abh = 底面积 × 高</div>${eg('长 5 cm、宽 4 cm、高 3 cm', '棱长总和：4 × (5 + 4 + 3) = {48}（cm）|长、宽、高各有 4 条', '表面积：2 × (20 + 15 + 12) = {94}（cm²）|三种面是 5 × 4、5 × 3、4 × 3，每种有 2 个', '体积：5 × 4 × 3 = {60}（cm³）|长 × 宽 × 高')}</div>
    <div class="law"><div class="t">正方体（棱长 a）</div><div class="f">棱长总和 12a；S = 6a²；V = a³</div>${eg('棱长 3 cm', '棱长总和：12 × 3 = {36}（cm）|12 条棱一样长', '表面积：6 × 3 × 3 = {54}（cm²）|6 个一样的正方形', '体积：3 × 3 × 3 = {27}（cm³）|a³ 就是 3 个 a 相乘')}</div>
    <div class="law"><div class="t">圆柱</div><div class="f">侧面积 = 底面周长 × 高 = 2πrh<br>表面积 = 侧面积 + 2πr²；<em>V = πr²h</em></div>${eg('底面半径 1 dm，高 5 dm', '侧面积：2 × 3.14 × 1 × 5 = {31.4}（dm²）|侧面展开是长方形：底面周长 × 高', '表面积：31.4 + 2 × 3.14 × 1 × 1 = {37.68}（dm²）|再加上、下两个圆', '体积：3.14 × 1 × 1 × 5 = {15.7}（dm³）|底面积 × 高')}</div>
    <div class="law"><div class="t">圆锥</div><div class="f">V = ${fr(1, 3)} × 底面积 × 高（与等底等高的圆柱比是 1 : 3）</div>${eg('底面积 12 cm²，高 5 cm', '12 × 5 = 60（cm³）|先算同底同高的圆柱', '60 ÷ 3 = {20}（cm³）|圆锥是它的三分之一')}</div>
    <div class="law"><div class="t">单位</div><div class="f">1 m³ = 1000 dm³，1 dm³ = 1000 cm³<br>1 L = 1 dm³，1 mL = 1 cm³，1 L = 1000 mL</div>${eg('2.5 L 是多少 mL？', '2.5 × 1000 = {2500}（mL）|1 L 有 1000 mL')}${eg('3 dm³ 是多少 cm³？', '3 × 1000 = {3000}（cm³）|1 dm³ 有 1000 cm³')}</div>
    <div class="warn">长度进率 10，面积进率 100，体积进率 1000。</div>`,
  lesson: [
    { t: '长方体和正方体', sub: '6 个面、12 条棱、8 个顶点', btn: ['box', '用小方块搭一搭'],
      life: '牛奶盒、文具盒、砖块是长方体；魔方、骰子是正方体。',
      html: `<div class="key">长方体有 <b>6 个面</b>（相对的面完全相同）、<b>12 条棱</b>（相对的棱长度相等，分成长、宽、高 3 组，每组 4 条）、<b>8 个顶点</b>。<br>正方体 6 个面都是相同的正方形，12 条棱都相等，是<b>特殊的长方体</b>。</div>
        <p>棱长总和：长方体 = (长 + 宽 + 高) × 4；正方体 = 棱长 × 12。</p>`,
      fig: () => sv(440, 220, boxFig(5, 3, 3, 440, 220, { labels: ['长', '宽', '高'] }), '长方体') },
    { t: '表面积', sub: '把盒子拆开摊平', btn: ['net', '看展开图'],
      life: '包一个礼物盒，要用多少包装纸？把盒子拆开摊平，6 个面的面积加起来就是表面积。',
      html: `<div class="key">长方体表面积 = (长 × 宽 + 长 × 高 + 宽 × 高) × 2 = <b>2(ab + ah + bh)</b>。<br>正方体表面积 = <b>6a²</b>。</div>
        <p><b>实际问题看清楚有几个面：</b>无盖的鱼缸、粉刷教室（地面不刷）少 1 个面；通风管、烟囱少上下 2 个面。</p>`,
      fig: () => sv(440, 220, (() => { const u = 22, x = 150, y = 10, l = 3, w = 2, h = 2; return rc(x, y, l * u, w * u, 'f1') + tx(x + 33, y + 26, '上', 't sm') + rc(x, y + w * u, l * u, h * u, 'f2') + tx(x + 33, y + 70, '前', 't sm') + rc(x, y + (w + h) * u, l * u, w * u, 'f1') + tx(x + 33, y + 114, '下', 't sm') + rc(x, y + (2 * w + h) * u, l * u, h * u, 'f2') + tx(x + 33, y + 158, '后', 't sm') +
        rc(x - w * u, y + w * u, w * u, h * u, 'f3') + tx(x - 22, y + 70, '左', 't sm') + rc(x + l * u, y + w * u, w * u, h * u, 'f3') + tx(x + 88, y + 70, '右', 't sm') + tx(330, 110, '6 个面', 't b') + tx(330, 136, '相对的面一样大', 't sm'); })(), '长方体展开图') },
    { t: '体积和容积', sub: '能放下多少个小方块',
      life: '往一个盒子里摆 1 cm³ 的小方块，正好能摆多少块，它的体积就是多少立方厘米。',
      html: `<div class="key">物体所占空间的大小叫<b>体积</b>；容器能容纳物体的体积叫<b>容积</b>。<br>长方体体积 = 长 × 宽 × 高 = <b>abh</b>；正方体体积 = <b>a³</b>；统一公式：<b>V = 底面积 × 高 = Sh</b>。</div>
        <p><b>单位进率 1000：</b>1 m³ = 1000 dm³，1 dm³ = 1000 cm³；<b>1 L = 1 dm³，1 mL = 1 cm³</b>。</p>
        <div class="warn2">易错：面积单位进率是 100，体积单位进率是 1000，别混了。</div>`,
      fig: () => sv(440, 220, boxFig(4, 3, 2, 440, 200, { grid: true }) + tx(220, 210, '每层 4 × 3 = 12 块，2 层共 24 块', 't sm'), '小方块搭成的长方体') },
    { t: '圆柱', sub: '侧面展开是长方形', btn: ['cyl', '看圆柱和圆锥'],
      life: '薯片罐外面那张包装纸撕下来展开，是一个长方形：长就是罐子底面一圈的长度，宽就是罐子的高。',
      html: `<div class="key"><b>侧面积</b> = 底面周长 × 高 = 2πr × h。<br><b>表面积</b> = 侧面积 + 2 个底面积 = 2πrh + 2πr²。<br><b>体积</b> = 底面积 × 高 = πr²h。</div>
        <div class="warn2">看清题目问的是“侧面积”（如烟囱、通风管、包装纸）还是“表面积”（如油桶）。</div>`,
      fig: () => sv(440, 210, cylSVG(100, 50, 50, 14, 110) + dim(50, 160, 150, 160, '2πr ← 底面一圈', 26) + arrow(170, 105, 210, 105) + rc(230, 50, 180, 110, 'f1t') + dim(230, 160, 410, 160, '长 = 底面周长', 16) + dim(410, 160, 410, 50, '宽 = 高', -16), '圆柱侧面展开') },
    { t: '圆锥', sub: '等底等高，体积是圆柱的 1/3',
      life: '沙堆、甜筒冰淇淋都是圆锥形。用圆锥形杯子装满水，倒进和它等底等高的圆柱形杯子里，倒 3 次正好装满。',
      html: `<div class="key">圆锥的体积 = <b>${fr(1, 3)} × 底面积 × 高</b> = ${fr(1, 3)}πr²h。<br>等底等高时：V圆锥 = ${fr(1, 3)} V圆柱，V圆柱 = 3 V圆锥。</div>
        <p><b>反过来：</b>等底、等体积时，圆锥的高是圆柱的 3 倍。</p>
        <div class="warn2">“÷ 3”或“× ${fr(1, 3)}”只在“等底等高”的条件下成立。</div>`,
      fig: () => sv(440, 210, cylSVG(130, 50, 60, 15, 120) + rc(70, 50 + 80, 120, 40, 'fwater') + coneSVG(320, 170, 60, 15, 120) + tx(130, 200, '圆柱', 't sm') + tx(320, 200, '圆锥', 't sm') + tx(225, 110, '× 3', 't big go'), '圆柱与圆锥') },
  ],
  lab: {
    build(stack, side) {
      stack.innerHTML = `<div class="card labcard"><h3 id="m8Title"></h3><p class="sub2" id="m8Hint"></p><div id="m8Stage"></div><div class="eqn" id="m8Eq"></div></div>`;
      const sl = (id, lab, min, max, v) => `<div class="ctl" id="w${id}"><label class="ctl-h" for="${id}"><span>${lab}</span><b id="o${id}"></b></label><input type="number" class="numin" id="${id}" min="${min}" max="${max}" value="${v}"></div>`;
      side.innerHTML = `<div class="card-h"><h3>选择</h3></div>
        <div class="seg" id="m8Mode"><button class="btn" data-m="box">长方体·小方块</button><button class="btn" data-m="net">长方体·展开图</button><button class="btn" data-m="cyl">圆柱与圆锥</button></div>
        <div id="m8Box">${sl('m8l', '长 a（cm）', 1, 6, 4)}${sl('m8w', '宽 b（cm）', 1, 5, 3)}${sl('m8h', '高 h（cm）', 1, 5, 2)}</div>
        <div id="m8Cyl">${sl('m8r', '底面半径 r（cm）', 1, 4, 2)}${sl('m8ch', '高 h（cm）', 2, 6, 5)}
          <div class="row"><button class="btn primary" id="m8Pour">🥤 用圆锥装满水倒进圆柱</button><button class="btn" id="m8Empty">倒空</button></div></div>`;
      let mode = 'box', pours = 0;
      const V = id => +$('#' + id).value;
      function draw() {
        ['m8l', 'm8w', 'm8h', 'm8r', 'm8ch'].forEach(id => $('#o' + id).textContent = V(id));
        $$('#m8Mode .btn').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
        $('#m8Box').hidden = mode === 'cyl'; $('#m8Cyl').hidden = mode !== 'cyl';
        const l = V('m8l'), w = V('m8w'), h = V('m8h');
        let g = '', eq = '', title = '', hint = '';
        if (mode === 'box') {
          title = '用 1 cm³ 的小方块搭长方体'; hint = '每个小方块是 1 cm³。改下面长、宽、高的数字，数一数一共用了多少块。';
          g = boxFig(l, w, h, 440, 300, { grid: true, labels: [`长 ${l}`, `宽 ${w}`, `高 ${h}`] });
          eq = `体积 V = ${l} × ${w} × ${h} = <b class="c1">${l * w * h} cm³</b>（共 ${l * w * h} 个小方块）<small>一层 ${l} × ${w} = ${l * w} 块，摆 ${h} 层　｜　表面积 2 × (${l}×${w} + ${l}×${h} + ${w}×${h}) = ${2 * (l * w + l * h + w * h)} cm²　｜　棱长总和 4 × (${l}+${w}+${h}) = ${4 * (l + w + h)} cm${l === w && w === h ? '　｜　这是正方体！' : ''}</small>`;
        } else if (mode === 'net') {
          title = '长方体的展开图'; hint = '相同颜色的面面积相等（相对的面完全相同）。';
          const u = Math.min(30, 400 / (l + 2 * w), 280 / (2 * w + 2 * h)), x = 220 - l * u / 2, y = (300 - (2 * w + 2 * h) * u) / 2;
          const face = (fx, fy, fw, fh, c, name) => rc(fx, fy, fw * u, fh * u, c) + tx(fx + fw * u / 2, fy + fh * u / 2 + 5, `${name} ${fw}×${fh}`, 't sm');
          g = face(x, y, l, w, 'f1', '上') + face(x, y + w * u, l, h, 'f2', '前') + face(x, y + (w + h) * u, l, w, 'f1', '下') + face(x, y + (2 * w + h) * u, l, h, 'f2', '后') + face(x - w * u, y + w * u, w, h, 'f3', '左') + face(x + l * u, y + w * u, w, h, 'f3', '右');
          eq = `表面积 = 2 × (<span class="c1">${l}×${w}</span> + <span class="c2">${l}×${h}</span> + <span class="c3">${w}×${h}</span>) = 2 × ${l * w + l * h + w * h} = <b class="c1">${2 * (l * w + l * h + w * h)} cm²</b><small>如果是无盖的盒子，要减去一个“上”面：${2 * (l * w + l * h + w * h) - l * w} cm²</small>`;
        } else {
          const r = V('m8r'), ch = V('m8ch'), u = Math.min(30, 200 / ch, 80 / r), rx = r * u, ry = rx * .28, hh = ch * u, base = 260;
          title = '等底等高的圆柱和圆锥'; hint = '圆锥装满水倒进圆柱，倒几次能装满？';
          const lev = Math.min(pours, 3) / 3;
          g = cylSVG(130, base - hh, rx, ry, hh) + (lev > 0 ? pa(`M${130 - rx},${base} L${130 - rx},${base - hh * lev} A${rx},${ry} 0 0 0 ${130 + rx},${base - hh * lev} L${130 + rx},${base} A${rx},${ry} 0 0 1 ${130 - rx},${base} Z`, 'fwater') : '') +
            coneSVG(320, base, rx, ry, hh, pours < 3 ? 'f2' : 'f0') + tx(130, base + 32, '圆柱', 't sm') + tx(320, base + 32, '圆锥', 't sm') + tx(130, base - hh - ry - 10, `已倒 ${Math.min(pours, 3)} 次`, 't b cy');
          const Sb = 3.14 * r * r;
          eq = `圆柱 V = πr²h = 3.14 × ${r}² × ${ch} = <b class="c1">${fmt(Sb * ch, 2)} cm³</b>　圆锥 V = ${fr(1, 3)}πr²h = <b class="c2">${fmt(Sb * ch / 3, 2)} cm³</b><small>${pours >= 3 ? '倒了 3 次正好装满！等底等高时，圆锥体积是圆柱的 1/3。' : '点按钮，用圆锥形杯子装满水往圆柱里倒。'}　｜　圆柱侧面积 2πrh = ${fmt(2 * 3.14 * r * ch, 2)} cm²</small>`;
        }
        $('#m8Stage').innerHTML = sv(440, 300, g, title, 'qsvg labsvg');
        $('#m8Eq').innerHTML = eq; $('#m8Title').textContent = title; $('#m8Hint').textContent = hint;
        if ($('#m8Pour')) $('#m8Pour').disabled = pours >= 3;
      }
      $$('#m8Mode .btn').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; draw(); }));
      $$('input', side).forEach(r => r.addEventListener('input', () => { if (r.id === 'm8r' || r.id === 'm8ch') pours = 0; draw(); }));
      $('#m8Pour').onclick = () => { pours++; draw(); };
      $('#m8Empty').onclick = () => { pours = 0; draw(); };
      draw();
      const go = m => { mode = m; draw(); $('#m8Stage').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
      return { box() { go('box'); }, net() { go('net'); }, cyl() { pours = 0; go('cyl'); } };
    }
  },
  qs: [
    { id: 'm8q1', tag: '长方体体积', lv: 1,
      stem: '一个长方体长 5 dm、宽 4 dm、高 3 dm，它的体积是（　）',
      opts: ['60 dm³', '94 dm³', '48 dm³', '12 dm³'], ans: 0,
      steps: ['长方体体积 = 长 × 宽 × 高。', '5 × 4 × 3 = 60（dm³）。', '94 是表面积的数值（单位应是 dm²）；48 是棱长总和（单位是 dm）；12 是长宽高相加。'],
      hints: 1, formula: 'V = abh；表面积 S = 2(ab + ah + bh)；棱长总和 = 4(a + b + h)',
      plain: '体积就是“能装下多少个 1 dm³ 的小方块”：先算底面一层能摆几个，再乘层数。',
      tip: '<b>看单位选公式：</b>问体积，单位是立方（dm³）；问表面积，是平方（dm²）；问棱长总和，是长度（dm）。三个量算出来的数常常一起出现在选项里。',
      life: '往盒子里摆 1 dm³ 的小方块：底层每排 5 个、摆 4 排，一共要摆 3 层。',
      fig: () => sv(440, 220, boxFig(5, 4, 3, 440, 220, { labels: ['5 dm', '4 dm', '3 dm'] }), '长方体') },
    { id: 'm8q2', tag: '容积单位', lv: 1,
      stem: '2.5 L = （　）mL',
      opts: ['2500', '250', '25', '25000'], ans: 0,
      steps: ['1 L = 1000 mL，升化成毫升要乘 1000。', '2.5 × 1000 = 2500（mL），小数点向右移动三位。'],
      hints: 1, formula: '1 L = 1000 mL；1 L = 1 dm³，1 mL = 1 cm³',
      plain: '大单位换成小单位，数要变大；升和毫升之间差 1000 倍。',
      tip: '<b>生活参照：</b>一瓶矿泉水大约 550 mL，一大桶食用油约 5 L。算出答案后和生活经验对一对，差得离谱就是 0 的个数错了。',
      life: '一盒牛奶 250 mL，一大瓶饮料 2.5 L。想一想，大瓶饮料能倒满几盒牛奶那么多？',
      fig: () => sv(440, 190, emo(110, 130, '🧴', 90) + tx(110, 172, '一大瓶 2.5 L', 't sm') + emo(260, 120, '🥛', 46) + emo(320, 120, '🥛', 46) + tx(380, 116, '…', 't big') + tx(300, 172, '每盒 250 mL', 't sm'), '饮料和牛奶') },
    { id: 'm8q3', tag: '表面积应用', lv: 2,
      stem: '做一个长 6 dm、宽 4 dm、高 5 dm 的<b>无盖</b>玻璃鱼缸，至少需要玻璃多少平方分米？（　）',
      opts: ['124 dm²', '148 dm²', '120 dm²', '100 dm²'], ans: 0,
      steps: ['无盖鱼缸只有 5 个面：1 个底面 + 前后 2 个面 + 左右 2 个面。', '底面 6 × 4 = 24（dm²）；前后 6 × 5 × 2 = 60（dm²）；左右 4 × 5 × 2 = 40（dm²）。', '一共 24 + 60 + 40 = 124（dm²）。148 是 6 个面都算上了；120 是体积的数值。'],
      hints: 2, formula: '无盖长方体：面积 = ab + 2ah + 2bh（少算一个顶面）',
      plain: '先想清楚有几个面需要玻璃、分别是哪几个面，再一个一个算。',
      tip: '<b>先全算再减：</b>先算 6 个面的表面积，再减去没有的那个面（本题是顶面，大小和底面一样）。',
      life: '包装纸包礼物要包 6 个面；但鱼缸顶上是空着的，用不着玻璃。',
      fig: () => sv(440, 220, boxFig(6, 4, 5, 440, 220, { open: true, top: 'f0', labels: ['6 dm', '4 dm', '5 dm'] }) + emo(70, 60, '🐟', 30), '无盖鱼缸') },
    { id: 'm8q4', tag: '圆柱侧面积', lv: 2,
      stem: '一个圆柱的底面半径是 2 cm，高是 5 cm。它的<b>侧面积</b>是（π 取 3.14）（　）',
      opts: ['62.8 cm²', '31.4 cm²', '87.92 cm²', '125.6 cm²'], ans: 0,
      steps: ['圆柱的侧面展开是一个长方形：长 = 底面周长，宽 = 高。', '底面周长 C = 2πr = 2 × 3.14 × 2 = 12.56（cm）。', '侧面积 = 12.56 × 5 = 62.8（cm²）。87.92 cm² 是又加了两个底面（那是表面积）；31.4 cm² 是把半径当成了直径。'],
      hints: 2, formula: '圆柱侧面积 = 底面周长 × 高 = 2πr × h',
      plain: '把圆柱的侧面“剪开摊平”，它就是一个长方形。这个长方形的长是什么？',
      tip: '<b>侧面积 ≠ 表面积：</b>侧面积只有“一圈”，表面积 = 侧面积 + 2 个底面积。做烟囱、通风管（没有底）只算侧面积。',
      life: '把薯片罐的包装纸撕下来展开，是一个长方形。这张纸的长，正好绕罐子一圈。',
      fig: () => sv(440, 210, cylSVG(110, 40, 46, 13, 120) + ln(110, 40, 156, 40, 'lnr') + tx(133, 20, 'r = 2', 't sm co') + dim(156, 160, 156, 40, 'h = 5', -16) + arrow(190, 100, 228, 100) + rc(240, 40, 170, 120, 'f1t') + tx(325, 106, '?', 't huge') + dim(240, 160, 410, 160, '长 = ?', 16), '圆柱侧面展开') },
    { id: 'm8q5', tag: '圆锥体积', lv: 2,
      stem: '一个圆柱和一个圆锥<b>等底等高</b>，圆柱的体积是 27 cm³。圆锥的体积是（　）',
      opts: ['9 cm³', '81 cm³', '27 cm³', '13.5 cm³'], ans: 0,
      steps: ['等底等高时，圆锥的体积是圆柱的 1/3。', '27 × 1/3 = 9（cm³）。81 是把关系弄反了（乘了 3）。'],
      hints: 1, formula: `V圆锥 = ${fr(1, 3)}Sh = ${fr(1, 3)} V圆柱（等底等高）`,
      plain: '用等底等高的圆锥装水往圆柱里倒，要倒 3 次才能装满。圆锥大还是圆柱大？',
      tip: '<b>反过来也要会：</b>等底、等体积时，圆锥的高是圆柱的 3 倍；等高、等体积时，圆锥的底面积是圆柱的 3 倍。',
      life: '甜筒和同样粗、同样高的杯子比，甜筒能装的冰淇淋少得多，是杯子的几分之几？',
      fig: () => sv(440, 210, cylSVG(130, 50, 60, 15, 120) + coneSVG(320, 170, 60, 15, 120) + tx(130, 200, '圆柱 27 cm³', 't sm') + tx(320, 200, '圆锥 ? cm³', 't sm'), '等底等高的圆柱和圆锥') },
    { id: 'm8q6', tag: '棱长变化', lv: 3,
      stem: '一个正方体的棱长扩大到原来的 2 倍，它的体积扩大到原来的（　）',
      opts: ['8 倍', '2 倍', '4 倍', '6 倍'], ans: 0,
      steps: ['设原来棱长是 a，体积是 a³。棱长扩大到 2 倍后是 2a。', '新体积 (2a)³ = 2a × 2a × 2a = 8a³，是原来的 8 倍。', '4 倍是表面积的变化：6 × (2a)² = 24a²，是 6a² 的 4 倍。'],
      hints: 1, formula: '棱长扩大到 n 倍：表面积扩大到 n² 倍，体积扩大到 n³ 倍',
      plain: '长、宽、高三个方向都变成了 2 倍，体积要把这三个“2 倍”连乘起来。',
      tip: '<b>举数验证：</b>棱长 1 cm 的正方体体积是 1 cm³；棱长 2 cm 时，用 1 cm³ 的小方块来搭，一层要几块？要搭几层？',
      life: '用小方块搭一个棱长为 1 块的正方体只要 1 块；要搭一个棱长是它 2 倍的大正方体，需要几块？',
      fig: () => sv(440, 210, (() => { const a = isoBox(110, 140, 1, 1, 1, 34, {}).g, b = isoBox(300, 120, 2, 2, 2, 34, { grid: true }).g; return a + b + tx(110, 196, '棱长 1', 't sm') + tx(300, 196, '棱长 2', 't sm'); })(), '小正方体和大正方体') },
  ]
});
})();
