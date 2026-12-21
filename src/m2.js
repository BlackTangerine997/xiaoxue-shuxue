/* ================= 模块 2：小数 ================= */
(() => {
/* 竖式：小数点对齐，每个字符一格 */
function vrow(xp, y, s, c = 't big', w = 18) {
  const k = s.indexOf('.') < 0 ? s.length : s.indexOf('.');
  return [...s].map((ch, i) => ch === ' ' ? '' : tx(xp + (i - k) * w + (i > k ? -w / 2 : 0) + (ch === '.' ? -w / 4 : 0), y, ch, c)).join('');
}
const CN = '零一二三四五六七八九';
function cnInt(n) {
  if (n === 0) return '零';
  const u = ['', '十', '百', '千'], d = String(n).split('').reverse(); let s = '', zero = false;
  for (let i = d.length - 1; i >= 0; i--) { const x = +d[i]; if (x === 0) { zero = true; continue; } if (zero && s) s += '零'; zero = false; s += CN[x] + u[i]; }
  return s.replace(/^一十/, '十');
}
const readDec = (ip, fp) => cnInt(ip) + (fp ? '点' + [...fp].map(c => CN[+c]).join('') : '');
const PV = ['千位', '百位', '十位', '个位', '十分位', '百分位', '千分位', '万分位'];

MODS.push({
  id: 'm2', ico: '🔢', name: '小数的意义与四则运算', grades: '四下 · 五上',
  units: ['四下 4 小数的意义和性质', '四下 6 小数的加法和减法', '五上 1 小数乘法', '五上 3 小数除法'],
  why: '<b>和初一的关系：</b>初一的有理数里大量出现小数，物理、化学也天天用小数计算。小数点放错一位，结果就差 10 倍。',
  fx: 'blocks', praise: ['小数点稳稳落位！', '数位对齐，完全正确', '百格图满格，答对了', '小数高手，满分！', '移位准确，思路清晰'],
  rules: `<div class="law"><div class="t">小数的意义</div><div class="f">0.1 = 1/10，0.01 = 1/100，0.001 = 1/1000；相邻计数单位进率是 <em>10</em></div><div class="eg">0.37 = ${fr(37, 100)}，就是 37 个 0.01</div></div>
    <div class="law"><div class="t">小数的性质</div><div class="f">小数<em>末尾</em>添上 0 或去掉 0，大小不变</div><div class="eg">0.50 = 0.5；3 = 3.00</div></div>
    <div class="law"><div class="t">小数点移动</div><div class="f">向右移 1、2、3 位 → 乘 10、100、1000<br>向左移 1、2、3 位 → 除以 10、100、1000</div><div class="eg">0.25 × 100 = 25；36.5 ÷ 10 = 3.65</div></div>
    <div class="law"><div class="t">加减法</div><div class="f">小数点<em>对齐</em>（相同数位对齐）</div><div class="eg">12.5 + 3.75 = 16.25（把 12.5 看成 12.50，小数点对齐再算）</div></div>
    <div class="law"><div class="t">乘法</div><div class="f">先按整数乘；因数里一共几位小数，积就数出几位</div><div class="eg">1.2 × 0.3：先算 12 × 3 = 36，因数里一共 2 位小数 → 0.36</div></div>
    <div class="law"><div class="t">除法</div><div class="f">除数先变成整数，被除数小数点跟着移同样位数；商的小数点和被除数对齐</div><div class="eg">2.4 ÷ 0.6 = 24 ÷ 6 = 4（除数、被除数的小数点都向右移 1 位）</div></div>
    <div class="warn">一个数（0 除外）× 小于 1 的数 → 变小；÷ 小于 1 的数 → 变大</div>`,
  lesson: [
    { t: '小数的意义', sub: '十分之几、百分之几', btn: ['grid', '在百格图上摆一摆'],
      life: '超市价签上的“3.45 元”就是 3 元 4 角 5 分。1 角是 1 元的十分之一，1 分是 1 元的百分之一。',
      html: `<p>把 1 平均分成 10 份，每份是 <b>0.1</b>（十分之一）；平均分成 100 份，每份是 <b>0.01</b>（百分之一）；平均分成 1000 份，每份是 <b>0.001</b>。</p>
        <div class="key">小数点右边依次是 <b>十分位、百分位、千分位</b>。<br>0.36 表示 36 个 0.01，在百格图上就是涂 36 小格（3 列多 6 格）。<br>相邻两个计数单位之间的进率都是 <b>10</b>：10 个 0.01 = 0.1，10 个 0.1 = 1。</div>`,
      fig: () => sv(440, 220, grid100(30, 15, 18, 36) + tx(330, 70, '涂了 36 小格', 't') + tx(330, 100, '= 36 个 0.01', 't') + tx(330, 136, '= 0.36', 't huge cy'), '百格图表示 0.36') },
    { t: '小数的性质与比大小', sub: '末尾的 0 可以添也可以去',
      life: '量身高时，1.5 米和 1.50 米一样高；但 1.5 米和 1.05 米可差远了——0 的位置很重要。',
      html: `<div class="key"><b>小数的性质：</b>小数的<b>末尾</b>添上 0 或去掉 0，大小不变。0.5 = 0.50 = 0.500。</div>
        <p><b>比大小：</b>先比整数部分；整数部分相同，再从十分位起一位一位比。位数不一样时，可以在末尾补 0 补齐再比。</p>
        <div class="warn2">易错：“位数多的小数大”是错的。0.8 > 0.799，因为十分位 8 > 7。</div>`,
      fig: () => { const { g, X } = numLine(20, 420, 110, 1, 1.6, { step: .05, every: .1, fmt: v => v.toFixed(1) }); return sv(440, 200, g + ci(X(1.05), 110, 6, 'ptc') + tx(X(1.05), 80, '1.05', 't b co') + ci(X(1.5), 110, 6, 'ptb') + tx(X(1.5), 80, '1.5 = 1.50', 't b cy') + tx(220, 170, '数轴上越往右越大：1.5 > 1.05', 't'), '在数轴上比较 1.05 和 1.5'); } },
    { t: '小数点移动', sub: '×10 向右，÷10 向左', btn: ['x10', '在实验室里移动小数点'],
      life: '把 1.5 元换成“角”是 15 角，换成“分”是 150 分：单位变小，数就变大，小数点往右跑。',
      html: `<div class="key">小数点<b>向右</b>移动一位、两位、三位……原数就扩大到 10 倍、100 倍、1000 倍（乘 10、100、1000）。<br>小数点<b>向左</b>移动一位、两位、三位……原数就缩小到 1/10、1/100、1/1000（除以 10、100、1000）。</div>
        <p>位数不够时，用 0 补足：0.6 × 100 = 60，3.5 ÷ 100 = 0.035。</p>
        <p><b>单位换算</b>就是用这个规律：3.5 米 = 350 厘米（乘 100），250 克 = 0.25 千克（除以 1000）。</p>`,
      fig: () => sv(440, 210, tx(80, 60, '1.5 元', 't huge') + arrow(130, 52, 186, 52, 'lnc', 'ahc') + tx(158, 40, '×10', 't sm cy') + tx(240, 60, '15 角', 't huge') + arrow(285, 52, 335, 52, 'lnc', 'ahc') + tx(310, 40, '×10', 't sm cy') + tx(385, 60, '150 分', 't huge') +
        tx(220, 120, '单位每变小一级（进率 10），小数点向右移一位', 't') + tx(220, 160, '2.05 × 100 = 205　　3.5 ÷ 100 = 0.035', 't b'), '小数点移动与单位换算') },
    { t: '小数加减法', sub: '小数点对齐',
      life: '买一支 3.5 元的笔和一本 12.75 元的本子：元对元、角对角、分对分才能加。',
      html: `<div class="key">列竖式时<b>小数点对齐</b>（就是相同数位对齐），再按整数加减法计算，得数的小数点和上面的小数点对齐。</div>
        <p>位数不一样时可以在末尾补 0：12.75 + 3.50。得数末尾有 0 的，一般要去掉。</p>
        <div class="warn2">易错：把 3.5 的 5 和 12.75 的 5 对齐（末位对齐）——这是整数的对法，小数要看小数点。</div>`,
      fig: () => sv(440, 220, vrow(230, 60, '12.75') + vrow(230, 100, '3.50') + tx(140, 100, '+', 't big') + ln(130, 116, 300, 116, 'lnb') + vrow(230, 150, '16.25', 't big cy') + ln(230 - 4, 30, 230 - 4, 160, 'guide') + tx(330, 190, '小数点对齐', 't sm go'), '小数加法竖式') },
    { t: '小数乘法', sub: '先当整数乘，再点小数点',
      life: '苹果 2.5 元一斤，买 1.2 斤：先算 25 × 12 = 300；两个因数一共两位小数，所以积是 3.00，也就是 3 元。',
      html: `<div class="key">① 先按整数乘法算出积；<br>② 看因数中<b>一共</b>有几位小数，就从积的右边起数出几位，点上小数点；<br>③ 位数不够在前面补 0，末尾的 0 去掉。</div>
        <p>0.12 × 0.3：12 × 3 = 36，一共 3 位小数 → 0.036。</p>
        <div class="warn2">一个数（0 除外）乘小于 1 的数，积比原数小：5 × 0.8 = 4 < 5。</div>`,
      fig: () => sv(440, 220, vrow(240, 56, '2.5') + vrow(240, 92, '1.2') + tx(170, 92, '×', 't big') + ln(160, 106, 300, 106, 'lnb') + vrow(240, 140, '3.00', 't big cy') + tx(340, 60, '1 位', 't sm co', 'start') + tx(340, 96, '1 位', 't sm co', 'start') + tx(340, 144, '共 2 位', 't sm go', 'start') + tx(220, 196, '25 × 12 = 300 → 数出 2 位 → 3.00 = 3', 't sm'), '小数乘法') },
    { t: '小数除法', sub: '除数先变成整数',
      life: '7.5 元能买几支 2.5 元的笔？把元都换成角：75 角 ÷ 25 角 = 3 支。这就是“被除数和除数同时乘 10”。',
      html: `<div class="key">① 除数是小数时，用<b>商不变规律</b>：除数的小数点向右移几位变成整数，被除数的小数点也向右移几位（不够补 0）；<br>② 按除数是整数的除法计算，<b>商的小数点和被除数的小数点对齐</b>。</div>
        <p>除不尽时，可以按要求用“四舍五入”保留几位小数；商的小数部分重复出现的，叫<b>循环小数</b>，如 10 ÷ 3 = 3.333…</p>
        <div class="warn2">一个数（0 除外）除以小于 1 的数，商比原数大：6 ÷ 0.5 = 12。</div>`,
      fig: () => sv(440, 200, tx(120, 60, '7.5 ÷ 2.5', 't huge') + arrow(120, 80, 120, 120, 'lnc', 'ahc') + tx(132, 106, '同时 ×10', 't sm cy', 'start') + tx(120, 156, '75 ÷ 25 = 3', 't huge') + tx(330, 80, '商不变', 't big go') + tx(330, 112, '除数变整数', 't sm') + tx(330, 136, '被除数跟着移', 't sm'), '小数除法转化') },
  ],
  lab: {
    build(stack, side) {
      stack.innerHTML = `<div class="card labcard"><h3>① 数位表：小数点怎么跑</h3><p class="sub2">点下面「操作」里的按钮，乘或除以 10、100、1000，看<b>红色小数点</b>往哪边移、移几位。金色的 0 是位数不够时补上的。</p>
          <div class="pvwrap"><table class="pv"><thead><tr>${PV.map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody><tr id="m2Row"></tr></tbody></table><i class="pvdot" id="m2Dot"></i></div>
          <div class="eqn" id="m2Eq"></div></div>
        <div class="card labcard"><h3>② 百格图：小数有多大</h3><p class="sub2">一个大方块代表 1，每一小格是 0.01。在下面的框里改数字，看大方块怎么变。</p><div id="m2Grid"></div></div>`;
      side.innerHTML = `<div class="card-h"><h3>操作</h3></div>
        <div class="seg">${[['×10', 1], ['×100', 2], ['×1000', 3]].map(([s, k]) => `<button class="btn" data-k="${k}">${s}</button>`).join('')}</div>
        <div class="seg">${[['÷10', -1], ['÷100', -2], ['÷1000', -3]].map(([s, k]) => `<button class="btn" data-k="${k}">${s}</button>`).join('')}</div>
        <div class="sep"></div><div class="kv"><span>读作</span><b id="m2Read"></b><span>组成</span><b id="m2Comp"></b></div>
        <p class="note">记住：乘 → 小数点向右；除 → 小数点向左。移几位，看 10、100、1000 后面有几个 0。</p>
        <div class="card-h"><h3>改这个小数</h3></div>
        <div class="ctl"><label class="ctl-h" for="m2v"><span>选一个小数（0.01 ～ 3.99）</span><b id="m2ov"></b></label><input type="number" class="numin" id="m2v" min="0.01" max="3.99" step="0.01" value="2.05"></div>`;
      let u = 20500, busy = false;
      const P10 = k => Math.pow(10, k);
      const dig = (v, p) => Math.floor(v / P10(p + 4)) % 10;
      const shown = (v, p) => p === 0 || (p > 0 ? v >= P10(p + 4) : v % P10(p + 5) !== 0);
      const parts = v => { const s = String(v).padStart(5, '0'); return [+s.slice(0, -4), s.slice(-4).replace(/0+$/, '')]; };
      const valStr = v => { const [i, f] = parts(v); return i + (f ? '.' + f : ''); };
      function row(v, pad = []) {
        $('#m2Row').innerHTML = [3, 2, 1, 0, -1, -2, -3, -4].map(p => pad.includes(p) && !shown(v, p) ? '<td class="pad0">0</td>' : `<td>${shown(v, p) ? dig(v, p) : ''}</td>`).join('');
      }
      const setDot = (k, anim) => { const d = $('#m2Dot'); d.style.transition = anim ? '' : 'none'; d.style.left = (50 + k * 12.5) + '%'; if (!anim) void d.offsetWidth; };
      function render() {
        row(u); setDot(0, false);
        const [i, f] = parts(u);
        $('#m2ov').textContent = valStr(u); $('#m2Read').textContent = readDec(i, f);
        const comp = [3, 2, 1, 0, -1, -2, -3, -4].filter(p => dig(u, p)).map(p => `${dig(u, p)} 个 ${p >= 0 ? P10(p) : '0.' + '0'.repeat(-p - 1) + '1'}`);
        $('#m2Comp').textContent = comp.join(' + ') || '0';
        $$('[data-k]', side).forEach(b => { const k = +b.dataset.k; b.disabled = k > 0 ? u * P10(k) > 99999999 : u % P10(-k) !== 0; });
        const v = u / 10000;
        if (v >= 4) $('#m2Grid').innerHTML = `<div class="eqn">${valStr(u)} 太大了，百格图放不下 😄<small>把它除以 10 或 100 再看看吧</small></div>`;
        else {
          const whole = Math.floor(v), rest = u % 10000, hund = Math.floor(rest / 100), thou = (rest % 100) / 100, cell = 9.6; let g = '';
          for (let k = 0; k < 4; k++) {
            const x = 14 + k * 106, n = k < whole ? 100 : k === whole ? hund : 0;
            if (k > whole && k > 0) continue;
            g += grid100(x, 14, cell, n);
            if (k === whole && thou > 0) { const col = Math.floor(hund / 10), r0 = hund % 10; g += rc(x + col * cell, 14 + r0 * cell, cell, cell * thou, 'f2'); }
            g += tx(x + 48, 126, k < whole ? '1' : valStr(rest) === '0' ? '0' : '0.' + String(rest).padStart(4, '0').replace(/0+$/, ''), 't b');
          }
          $('#m2Grid').innerHTML = sv(440, 140, g, '百格图', 'qsvg labsvg') + `<p class="note">${whole ? `${whole} 个整块 + ` : ''}${hund} 小格${thou ? '，橙色是不满一格的千分位' : ''}。</p>`;
        }
        $('#m2Eq').innerHTML = `当前的数：<b class="c1">${valStr(u)}</b>`;
      }
      function shift(k) {
        if (busy) return; busy = true;
        const old = u, nu = k > 0 ? u * P10(k) : u / P10(-k);
        const pad = []; if (k > 0) for (let p = -1; p >= -k; p--) pad.push(p); else for (let p = 1; p <= -k; p++) pad.push(p);
        row(old, pad); setDot(0, false); requestAnimationFrame(() => setDot(k, true));
        $('#m2Eq').innerHTML = `${valStr(old)} ${k > 0 ? '×' : '÷'} ${P10(Math.abs(k))} = <b class="c1">${valStr(nu)}</b><small>小数点向${k > 0 ? '右' : '左'}移动 ${Math.abs(k)} 位</small>`;
        const eq = $('#m2Eq').innerHTML;
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        setTimeout(() => { busy = false; if (!$('#m2Row')) return; u = nu; render(); $('#m2Eq').innerHTML = eq; $('#m2v').value = clamp(Math.round(u / 100), 1, 399) / 100; busy = false; }, reduce ? 0 : 900);
      }
      $$('[data-k]', side).forEach(b => b.addEventListener('click', () => shift(+b.dataset.k)));
      $('#m2v').addEventListener('input', e => { u = Math.round(+e.target.value * 100) * 100; render(); });
      render();
      return {
        grid() { u = 3600; $('#m2v').value = 0.36; render(); $('#m2Grid').scrollIntoView({ behavior: 'smooth', block: 'center' }); },
        x10() { u = 20500; $('#m2v').value = 2.05; render(); $('#m2Row').scrollIntoView({ behavior: 'smooth', block: 'center' }); },
      };
    }
  },
  qs: [
    { id: 'm2q1', tag: '小数的意义', lv: 1,
      stem: '0.4 里面有（　）个 0.01。',
      opts: ['40', '4', '400', '0.04'], ans: 0,
      steps: ['0.4 表示十分之四，在百格图上就是涂满 4 列（每列 10 小格）。', '每一小格是 0.01，4 列一共 4 × 10 = 40 小格，所以 0.4 里有 40 个 0.01。'],
      hints: 1, formula: '1 个 0.1 = 10 个 0.01；相邻两个计数单位之间的进率是 10',
      plain: '0.01 是百格图里的一小格，0.1 是一整列。数一数图里一共涂了几小格。',
      tip: '<b>补 0 法：</b>把小数补成两位小数（末尾添 0 大小不变），再去掉前面的“0.”，剩下的数就是它含有几个 0.01。',
      life: '0.4 元就是 4 角。1 角 = 10 分，4 角是多少分？而 1 分正好是 0.01 元。',
      fig: () => sv(440, 220, grid100(120, 10, 18, 40) + tx(220, 210, '每一小格是 0.01', 't sm'), '百格图涂了 4 列') },
    { id: 'm2q2', tag: '小数比大小', lv: 1,
      stem: '下面四个数中，<b>最大</b>的是（　）',
      opts: ['0.8', '0.75', '0.708', '0.799'], ans: 0,
      steps: ['四个数的整数部分都是 0，就从十分位开始比，十分位大的数就大，不用再往后比。', '十分位分别是 8、7、7、7，所以 0.8 最大。补齐成三位小数也能看出来：0.800 > 0.799 > 0.750 > 0.708。'],
      hints: 0, formula: '比较小数：先比整数部分；整数部分相同，从十分位起一位一位比较',
      plain: '小数比大小不是比“谁的位数多”，而是从高位起一位一位比。',
      tip: '<b>补齐位数法：</b>在末尾添 0，把几个小数补成同样多的小数位，就能像比整数一样比大小。',
      life: '两个同学比身高，一个写着“1.8 米”，一个写着“1.799 米”。后面那个数字看起来更长，但真的更高吗？',
      fig: () => sv(440, 190, ['0.75', '0.708', '0.799', '0.8'].map((s, i) => rc(22 + i * 104, 50, 88, 70, 'f3', 12) + tx(66 + i * 104, 94, s, 't big')).join('') + tx(220, 160, '谁最大？', 't'), '四张数字卡片') },
    { id: 'm2q3', tag: '小数点移动', lv: 2,
      stem: '把 2.05 的小数点先向右移动两位，再向左移动三位，得到的数是（　）',
      opts: ['0.205', '20.5', '0.0205', '2.05'], ans: 0,
      steps: ['先向右移动两位，相当于乘 100：2.05 → 205。', '再向左移动三位，相当于除以 1000：205 → 0.205。', '也可以合起来想：右移 2 位、再左移 3 位，等于一共向左移了 1 位：2.05 ÷ 10 = 0.205。'],
      hints: 1, formula: '小数点向右移 1、2、3 位 → 乘 10、100、1000；向左移 → 除以 10、100、1000',
      plain: '小数点往右走，数变大；往左走，数变小。两次移动的位数可以“抵消”着算。',
      tip: '<b>净移动法：</b>右移记“+”，左移记“−”。本题 +2 再 −3，先算出一共往哪边移了几位，再一步写出结果。位数不够用 0 补。',
      life: '2.05 元换成“分”是 205 分（小数点右移两位）。如果再换成以“十元”为单位呢？单位越大，数越小。',
      fig: () => sv(440, 200, (() => { const n = ['百', '十', '个', '十分', '百分', '千分'], d = ['', '', '2', '0', '5', '']; let g = '';
        n.forEach((s, i) => { g += tx(70 + i * 60, 40, s, 't sm') + rc(40 + i * 60, 50, 60, 50, 'f0') + tx(70 + i * 60, 85, d[i], 't big'); });
        return g + ci(220, 98, 5, 'ptc') + arrow(222, 128, 338, 128, 'lnc', 'ahc') + tx(280, 150, '先右移 2 位', 't sm cy') + arrow(338, 168, 162, 168, 'lnr', 'ahr') + tx(250, 192, '再左移 3 位', 't sm co'); })(), '小数点移动') },
    { id: 'm2q4', tag: '小数乘法', lv: 2,
      stem: '苹果每千克 6.4 元，妈妈买了 2.5 千克，应付多少元？（　）',
      opts: ['16 元', '1.6 元', '160 元', '8.9 元'], ans: 0,
      steps: ['列式：单价 × 数量 = 6.4 × 2.5。', '先当整数算：64 × 25 = 1600。', '两个因数一共有 2 位小数，从 1600 右边数出 2 位点上小数点：16.00，去掉末尾的 0，得 16 元。8.9 元是把乘法做成了加法。'],
      hints: 2, formula: '小数乘法：先按整数乘，再看因数中一共有几位小数，就从积的右边起数出几位点上小数点',
      plain: '买 2.5 千克就是 2.5 个 6.4 元，用乘法；乘完要把小数点的位置找对。',
      tip: '<b>估算检验：</b>6.4 接近 6，2.5 千克大约要 6 × 2.5 = 15 元左右。答案比这个小很多或者大很多，一定是小数点点错了。',
      life: '1 千克 6.4 元，2 千克是 12.8 元，再加半千克大约 3 块多。这样估一估，答案大概在什么范围？',
      fig: () => sv(440, 200, emo(110, 110, '🍎', 56) + emo(160, 120, '🍎', 46) + rc(250, 50, 150, 56, 'f3', 10) + tx(325, 85, '6.4 元/千克', 't b') + tx(325, 146, '买 2.5 千克', 't big') + tx(140, 176, '应付多少元？', 't sm'), '苹果价格') },
    { id: 'm2q5', tag: '小数除法', lv: 2,
      stem: '计算 7.56 ÷ 0.36 时，先把它转化成除数是整数的除法，正确的是（　）',
      opts: ['756 ÷ 36', '75.6 ÷ 36', '7.56 ÷ 36', '756 ÷ 3.6'], ans: 0,
      steps: ['除数 0.36 是两位小数，要变成整数 36，就要乘 100（小数点向右移两位）。', '根据商不变规律，被除数也必须同时乘 100：7.56 → 756，所以 7.56 ÷ 0.36 = 756 ÷ 36（= 21）。', '只移除数、不移被除数（7.56 ÷ 36），或两个数移的位数不一样（75.6 ÷ 36），商都会变。'],
      hints: 1, formula: '商不变规律：被除数和除数同时乘或除以相同的数（0 除外），商不变',
      plain: '先让除数变成整数；除数的小数点移了几位，被除数的小数点也必须跟着移几位。',
      tip: '<b>“元换成分”法：</b>把两个数想成钱，一起换成“分”：两个数用同样的方法换算，比较的还是同一件事，商当然不变。',
      life: '7.56 元能买几块 0.36 元的橡皮？把“元”换成“分”来算，两个钱数都要一起换哦。',
      fig: () => sv(440, 200, tx(220, 50, '7.56 ÷ 0.36', 't huge') + arrow(290, 66, 290, 110, 'lnc', 'ahc') + tx(302, 94, '× 100', 't sm cy', 'start') + tx(290, 140, '36', 't big cy') + arrow(160, 66, 160, 110, 'lnr', 'ahr') + tx(148, 94, '× ?', 't sm co', 'end') + tx(160, 140, '?', 't big co') + tx(220, 184, '除数变成整数，被除数怎么办？', 't sm'), '除数变整数') },
    { id: 'm2q6', tag: '积商与原数比较', lv: 3,
      stem: '已知 a > 0。不计算，下面得数<b>大于 a</b> 的是（　）',
      opts: ['a ÷ 0.98', 'a × 0.98', 'a × 1', 'a ÷ 1.02'], ans: 0,
      steps: ['一个数（0 除外）乘一个小于 1 的数，积比原数小；乘 1 不变；乘大于 1 的数，积变大。', '一个数（0 除外）除以一个小于 1 的数，商比原数大；除以大于 1 的数，商比原数小。', '0.98 < 1，所以 a ÷ 0.98 > a；而 a × 0.98 < a，a × 1 = a，a ÷ 1.02 < a。'],
      hints: 2, formula: '和 1 比：× 小于 1 的数 → 变小，÷ 小于 1 的数 → 变大；× 大于 1 的数 → 变大，÷ 大于 1 的数 → 变小',
      plain: '先看乘、除的那个数比 1 大还是比 1 小，再想想结果是“变大”还是“变小”。',
      tip: '<b>换好算的数试一试：</b>令 a = 10，把 0.98 换成 0.5 试：10 × 0.5 = 5，10 ÷ 0.5 = 20（10 里有 20 个 0.5）。用简单的数看出规律，再回来判断。',
      life: '一根 1 米长的绳子，每段剪 0.5 米，能剪出几段？段数比 1 大还是比 1 小？“除以一个比 1 小的数”说的就是这件事。',
      fig: () => { const { g, X } = numLine(20, 420, 100, .9, 1.1, { step: .02, every: .1, fmt: v => v.toFixed(1) }); return sv(440, 180, g + ci(X(.98), 100, 6, 'ptc') + tx(X(.98), 74, '0.98', 't b co') + ci(X(1.02), 100, 6, 'ptb') + tx(X(1.02), 74, '1.02', 't b cy') + ln(X(1), 60, X(1), 112, 'dash') + tx(220, 160, '0.98 和 1.02 分别在 1 的哪一边？', 't sm'), '0.98 和 1.02 在数轴上'); } },
  ]
});
})();
