/* ================= 模块 3：因数与倍数 ================= */
(() => {
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const factors = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
/* 方块阵：rows × cols */
function arr(x, y, r, c, s, cls = 'f1') { let g = ''; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) g += rc(x + j * s, y + i * s, s - 2, s - 2, cls, 2); return g; }
function hundred(x0, y0, s, cls) { let g = ''; for (let n = 1; n <= 100; n++) { const i = (n - 1) % 10, j = Math.floor((n - 1) / 10); g += rc(x0 + i * s, y0 + j * s, s - 2, s - 2, cls(n), 4) + tx(x0 + i * s + s / 2 - 1, y0 + j * s + s / 2 + 4, n, 't sm'); } return g; }

MODS.push({
  id: 'm3', ico: '🔗', name: '因数与倍数', grades: '五下',
  units: ['五下 2 因数与倍数', '五下 4 分数的意义和性质（最大公因数、最小公倍数）'],
  why: '<b>和初一的关系：</b>约分、通分全靠最大公因数和最小公倍数；初一学有理数运算、解方程去分母，都离不开它们。',
  fx: 'blocks', praise: ['方块拼成长方形，正好！', '因数倍数，一清二楚', '公倍数找得又快又准', '质数合数分得清，满分！', '短除法高手'],
  rules: `<div class="law"><div class="t">因数与倍数</div><div class="f">a × b = c（都是非 0 自然数）→ a、b 是 c 的<em>因数</em>，c 是 a、b 的<em>倍数</em></div><div class="eg">3 × 4 = 12 → 3 和 4 是 12 的因数，12 是 3 和 4 的倍数</div></div>
    <div class="law"><div class="t">倍数特征</div><div class="f">2：个位 0、2、4、6、8<br>5：个位 0 或 5<br>3：各位数字之和是 3 的倍数</div><div class="eg">126：个位是 6 → 是 2 的倍数；1 + 2 + 6 = 9 → 是 3 的倍数；个位不是 0 或 5 → 不是 5 的倍数</div></div>
    <div class="law"><div class="t">质数 / 合数</div><div class="f">质数只有 1 和本身两个因数；合数的因数多于两个；<em>1 既不是质数也不是合数</em></div><div class="eg">7 的因数只有 1、7 → 质数；9 的因数有 1、3、9 → 合数</div></div>
    <div class="law"><div class="t">最大公因数（约分用）</div><div class="f">两数成倍数关系 → 较小数；互质 → 1</div><div class="eg">4 和 12 → 4；8 和 9 → 1；12 和 18 → 6</div></div>
    <div class="law"><div class="t">最小公倍数（通分用）</div><div class="f">两数成倍数关系 → 较大数；互质 → 两数乘积</div><div class="eg">4 和 12 → 12；3 和 4 → 12；6 和 8 → 24</div></div>
    <div class="warn">20 以内的质数：2、3、5、7、11、13、17、19（2 是唯一的偶质数）</div>`,
  lesson: [
    { t: '因数和倍数', sub: '12 = 3 × 4', btn: ['factor', '在百数表里找因数'],
      life: '12 块巧克力摆成整齐的长方形：可以摆 1 行 12 块、2 行 6 块、3 行 4 块……能摆成几行，几就是 12 的因数。',
      html: `<p>3 × 4 = 12，我们说 <b>3 和 4 是 12 的因数</b>，<b>12 是 3 和 4 的倍数</b>。（这里说的都是不为 0 的自然数。）</p>
        <div class="key"><b>成对找因数：</b>12 = 1 × 12 = 2 × 6 = 3 × 4，所以 12 的因数是 1、2、3、4、6、12。<br>一个数的因数个数是<b>有限</b>的，最小是 1，最大是它本身；倍数的个数是<b>无限</b>的，最小是它本身。</div>`,
      fig: () => sv(440, 220, arr(20, 30, 1, 12, 17) + tx(120, 22, '1 × 12', 't sm') + arr(20, 90, 2, 6, 17) + tx(70, 82, '2 × 6', 't sm') + arr(190, 90, 3, 4, 17) + tx(225, 82, '3 × 4', 't sm') + tx(220, 196, '12 的因数：1、2、3、4、6、12', 't b'), '12 块巧克力摆成长方形') },
    { t: '2、5、3 的倍数特征', sub: '看个位、加数字',
      life: '分组活动时两两配对，全班正好配完，说明人数是 2 的倍数（偶数）；如果总多出一个人，就是奇数。',
      html: `<table><tr><th>倍数</th><th>特征</th><th>例子</th></tr><tr><td>2</td><td>个位是 0、2、4、6、8</td><td>36、170</td></tr><tr><td>5</td><td>个位是 0 或 5</td><td>45、170</td></tr><tr><td>3</td><td>各位数字之和是 3 的倍数</td><td>261：2+6+1=9</td></tr></table>
        <div class="key">是 2 的倍数的数叫<b>偶数</b>，不是 2 的倍数的数叫<b>奇数</b>。<br>同时是 2 和 5 的倍数 → 个位一定是 <b>0</b>。</div>`,
      fig: () => sv(440, 200, [['36', '2 ✓　3 ✓'], ['45', '5 ✓　3 ✓'], ['170', '2 ✓　5 ✓'], ['261', '3 ✓']].map(([n, s], i) => rc(18 + i * 104, 40, 92, 110, 'f3', 12) + tx(64 + i * 104, 90, n, 't huge') + tx(64 + i * 104, 130, s, 't sm')).join('') + tx(220, 184, '数字之和：3+6=9，4+5=9，2+6+1=9', 't sm'), '倍数特征') },
    { t: '质数和合数', sub: '只能摆成一长条的数', btn: ['prime', '用筛子筛出质数'],
      life: '有些数量的巧克力，怎么摆都只能摆成一长条：比如 7 块，只能 1 行 7 块。这样的数就是质数。',
      html: `<div class="key">一个数只有 <b>1 和它本身</b>两个因数，叫<b>质数</b>（素数）；因数多于两个的叫<b>合数</b>。<br><b>1 既不是质数，也不是合数。</b>2 是唯一的偶质数。</div>
        <p>20 以内的质数：2、3、5、7、11、13、17、19。</p>
        <p><b>拓展（初一常用）：</b>把一个合数写成几个质数相乘，叫<b>分解质因数</b>：12 = 2 × 2 × 3，18 = 2 × 3 × 3。</p>`,
      fig: () => sv(440, 230, hundred(20, 12, 40, n => isPrime(n) ? 'f1' : 'f0').replace(/<rect([^>]*)\/><text[^>]*>(\d+)<\/text>/g, (m, a, n) => +n <= 30 ? m : '') + tx(330, 170, '青色：30 以内的质数', 't sm'), '30 以内质数') },
    { t: '最大公因数', sub: '约分要用它',
      life: '两根彩带长 12 米和 18 米，要剪成同样长的小段，而且都不能剩下，每段最长能剪多长？',
      html: `<p>12 的因数：1、2、3、4、<b>6</b>、12；18 的因数：1、2、3、<b>6</b>、9、18。</p>
        <div class="key">两个数公有的因数叫<b>公因数</b>，其中最大的叫<b>最大公因数</b>。12 和 18 的最大公因数是 <b>6</b>。<br>特殊情况：两数是倍数关系（如 4 和 12）→ 较小的数；两数互质（如 8 和 9）→ 1。</div>
        <p>约分时用最大公因数一次约到最简：12/18 = 2/3（分子分母同时除以 6）。</p>`,
      fig: () => sv(440, 200, (() => { let g = rc(30, 40, 192, 22, 'f1', 4) + rc(30, 110, 288, 22, 'f2', 4); for (let k = 1; k < 2; k++) g += ln(30 + 96 * k, 36, 30 + 96 * k, 66, 'lnb'); for (let k = 1; k < 3; k++) g += ln(30 + 96 * k, 106, 30 + 96 * k, 136, 'lnb');
        return g + tx(240, 56, '12 米', 't b', 'start') + tx(330, 126, '18 米', 't b', 'start') + tx(220, 180, '每段 6 米：12 米剪 2 段，18 米剪 3 段，都不剩', 't sm'); })(), '剪彩带') },
    { t: '最小公倍数', sub: '通分要用它', btn: ['lcm', '看两个数的公倍数'],
      life: '一路公交车 6 分钟一班，另一路 8 分钟一班，早上同时发车。下一次同时发车要等几分钟？',
      html: `<p>6 的倍数：6、12、18、<b>24</b>、30、36、42、<b>48</b>……；8 的倍数：8、16、<b>24</b>、32、40、<b>48</b>……</p>
        <div class="key">两个数公有的倍数叫<b>公倍数</b>，其中最小的叫<b>最小公倍数</b>。6 和 8 的最小公倍数是 <b>24</b>。<br>特殊情况：两数是倍数关系 → 较大的数；两数互质 → 两数的乘积。</div>
        <p><b>关键词：</b>“正好分完、最大/最长” → 最大公因数；“同时、再一次、最少” → 最小公倍数。</p>`,
      fig: () => { const { g, X } = numLine(20, 420, 100, 0, 48, { step: 2, every: 8, labels: true }); let m = ''; for (let v = 6; v <= 48; v += 6) m += ci(X(v), 86, 5, 'ptb'); for (let v = 8; v <= 48; v += 8) m += ci(X(v), 114, 5, 'ptc');
        return sv(440, 200, g + m + tx(30, 60, '● 6 的倍数', 't sm cy', 'start') + tx(30, 160, '● 8 的倍数', 't sm co', 'start') + tx(300, 170, '两个点重合：24、48', 't b'), '6 和 8 的倍数'); } },
  ],
  lab: {
    build(stack, side) {
      stack.innerHTML = `<div class="card labcard"><h3>百数表：倍数、因数、质数</h3><p class="sub2" id="m3Hint"></p><div id="m3Board"></div><div class="eqn" id="m3Info"></div></div>`;
      side.innerHTML = `<div class="card-h"><h3>选择玩法</h3></div>
        <div class="seg" id="m3Mode"><button class="btn" data-m="mult">找倍数</button><button class="btn" data-m="factor">找因数</button><button class="btn" data-m="prime">筛质数</button></div>
        <div id="m3Ctl"></div>`;
      let mode = 'mult', a = 6, b = 8, n = 36, sieve = 0, timer = null;
      const ctl = () => {
        clearInterval(timer);
        $$('#m3Mode .btn').forEach(x => x.classList.toggle('on', x.dataset.m === mode));
        $('#m3Ctl').innerHTML = mode === 'mult' ? `<div class="ctl"><label class="ctl-h" for="m3a"><span>第一个数（青色）</span><b id="m3oa"></b></label><input type="number" class="numin" id="m3a" min="2" max="15" value="${a}"></div>
            <div class="ctl"><label class="ctl-h" for="m3b"><span>第二个数（橙色，0 = 不用）</span><b id="m3ob"></b></label><input type="number" class="numin" id="m3b" min="0" max="15" value="${b}"></div><p class="note">两种颜色都有的格子（金色）就是公倍数，第一个金色格子是最小公倍数。</p>`
          : mode === 'factor' ? `<div class="ctl"><label class="ctl-h" for="m3n"><span>要找因数的数</span><b id="m3on"></b></label><input type="number" class="numin" id="m3n" min="1" max="100" value="${n}"></div><p class="note">也可以直接点百数表里的格子。因数是成对出现的。</p>`
          : `<div class="row"><button class="btn primary" id="m3Go">▶ 开始筛</button><button class="btn" id="m3All">一下筛完</button></div><p class="note">先划掉 1；再留下 2，划掉 2 的其他倍数；留下 3，划掉 3 的其他倍数……剩下的就是质数。</p>`;
        if (mode === 'mult') { $('#m3a').oninput = e => { a = +e.target.value; draw(); }; $('#m3b').oninput = e => { b = +e.target.value; draw(); }; }
        if (mode === 'factor') $('#m3n').oninput = e => { n = +e.target.value; draw(); };
        if (mode === 'prime') {
          sieve = 0;
          $('#m3Go').onclick = () => { clearInterval(timer); sieve = 1; draw(); timer = setInterval(() => { if (!$('#m3Board')) return clearInterval(timer); sieve++; draw(); if (sieve > 5) clearInterval(timer); }, 1100); };
          $('#m3All').onclick = () => { clearInterval(timer); sieve = 6; draw(); };
        }
        draw();
      };
      const PR = [2, 3, 5, 7];
      function draw() {
        let cls, info, hint;
        if (mode === 'mult') {
          $('#m3oa').textContent = a; $('#m3ob').textContent = b || '不用';
          cls = k => { const A = k % a === 0, B = b && k % b === 0; return A && B ? 'f3' : A ? 'f1' : B ? 'f2' : 'f0'; };
          const ma = [], mb = []; for (let k = a; k <= 100; k += a) ma.push(k); if (b) for (let k = b; k <= 100; k += b) mb.push(k);
          const com = ma.filter(k => b && k % b === 0);
          hint = '每隔几格涂一格，就是在数倍数。倍数的个数是无限的，这里只画到 100。';
          info = b ? `${a} 和 ${b} 的最小公倍数：<b class="c3">${lcm(a, b) <= 100 ? lcm(a, b) : lcm(a, b) + '（超出 100）'}</b><small>100 以内的公倍数：${com.join('、') || '没有'}　｜　最大公因数：${gcd(a, b)}</small>` : `${a} 的倍数（100 以内）有 ${ma.length} 个<small>${ma.join('、')}</small>`;
        } else if (mode === 'factor') {
          $('#m3on').textContent = n;
          const f = factors(n); cls = k => n % k === 0 ? (k === n || k === 1 ? 'f3' : 'f1') : 'f0';
          const pairs = f.filter(x => x * x <= n).map(x => `${x} × ${n / x}`);
          hint = '点任意一个格子，看看它有哪些因数。';
          info = `${n} 的因数有 ${f.length} 个：<b class="c1">${f.join('、')}</b><small>成对找：${pairs.join('，')}　→　${n === 1 ? '1 既不是质数也不是合数' : f.length === 2 ? `${n} 是<b>质数</b>` : `${n} 是<b>合数</b>`}</small>`;
        } else {
          const cut = k => k === 1 || PR.slice(0, Math.min(sieve - 1, 4)).some(p => k !== p && k % p === 0);
          cls = k => sieve === 0 ? 'f0' : cut(k) ? 'f2' : (PR.slice(0, sieve - 1).includes(k) || sieve > 5) ? 'f1' : 'f0';
          const steps = ['点“开始筛”', '划掉 1（它不是质数）', '留下 2，划掉 2 的倍数', '留下 3，划掉 3 的倍数', '留下 5，划掉 5 的倍数', '留下 7，划掉 7 的倍数', '剩下的全是质数！'];
          hint = '橙色 = 被划掉的合数（和 1），青色 = 质数。';
          info = `${steps[Math.min(sieve, 6)]}${sieve > 5 ? `<small>100 以内共有 25 个质数：${Array.from({ length: 100 }, (_, i) => i + 1).filter(isPrime).join('、')}</small>` : ''}`;
        }
        $('#m3Hint').textContent = hint;
        $('#m3Board').innerHTML = sv(440, 440, hundred(1, 1, 43.8, cls), '百数表', 'qsvg labsvg');
        $('#m3Info').innerHTML = info;
        $$('#m3Board rect').forEach((r, i) => { r.style.cursor = 'pointer'; r.addEventListener('click', () => { if (mode !== 'factor') return; n = i + 1; ctl(); }); });
      }
      $$('#m3Mode .btn').forEach(x => x.addEventListener('click', () => { mode = x.dataset.m; ctl(); }));
      ctl();
      const go = m => { mode = m; ctl(); $('#m3Board').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
      return { factor() { n = 12; go('factor'); }, prime() { go('prime'); }, lcm() { a = 6; b = 8; go('mult'); } };
    }
  },
  qs: [
    { id: 'm3q1', tag: '质数与合数', lv: 1,
      stem: '下面说法正确的是（　）',
      opts: ['2 是偶数，也是质数', '1 是质数', '所有的奇数都是质数', '9 是质数'], ans: 0,
      steps: ['质数只有 1 和它本身两个因数。1 只有一个因数（它自己），所以 1 既不是质数也不是合数。', '9 = 3 × 3，除了 1 和 9 还有因数 3，是合数；所以“所有奇数都是质数”也不对（9、15、21 都是奇数，却是合数）。', '2 的因数只有 1 和 2，是质数；它又是偶数。2 是唯一的偶质数。'],
      hints: 1, formula: '质数：只有 1 和它本身两个因数；合数：因数多于两个；1 既不是质数也不是合数',
      plain: '判断质数就数因数的个数：恰好 2 个是质数，多于 2 个是合数，只有 1 个因数的“1”两边都不算。',
      tip: '<b>找反例：</b>“所有……都……”这种说法，只要找到一个反例就能否定它。比如找一个奇数，它能写成两个比 1 大的数相乘。',
      life: '用小方块摆长方形：9 块能摆成 3 行 3 列，7 块却只能摆成一长条。只能摆成一长条的数才是质数。',
      fig: () => sv(440, 200, (() => { let g = ''; for (let k = 1; k <= 20; k++) { const i = (k - 1) % 10, j = Math.floor((k - 1) / 10); g += rc(20 + i * 40, 50 + j * 50, 36, 42, 'f0', 6) + tx(38 + i * 40, 78 + j * 50, k, 't b'); } return g + tx(220, 30, '1 ～ 20', 't sm') + tx(220, 180, '哪些是质数？', 't sm'); })(), '1 到 20') },
    { id: 'm3q2', tag: '倍数特征', lv: 1,
      stem: '同时是 2、3、5 的倍数的<b>最小三位数</b>是（　）',
      opts: ['120', '100', '105', '150'], ans: 0,
      steps: ['同时是 2 和 5 的倍数，个位必须是 0。', '从最小的三位数开始试：100（数字和 1）、110（数字和 2）都不是 3 的倍数。', '下一个个位是 0 的数，数字和是 3，是 3 的倍数，就是答案 120（它也是 30 的倍数）。105 个位是 5，不是 2 的倍数；150 不是最小的。'],
      hints: 2, formula: '2 的倍数：个位 0、2、4、6、8；5 的倍数：个位 0 或 5；3 的倍数：各位数字之和是 3 的倍数',
      plain: '先用“个位”同时满足 2 和 5，再用“各位数字之和”检查 3，从最小的三位数往上试。',
      tip: '<b>合并成一个数：</b>同时是 2、3、5 的倍数，就是 30 的倍数。从 30、60、90 往上数，找到第一个三位数即可。',
      life: '一盒糖果要能平均分给 2 人、3 人、5 人都正好分完，糖的数量要同时满足三个条件，而且是三位数里最少的。',
      fig: () => sv(440, 200, [['÷2', '个位 0,2,4,6,8'], ['÷3', '数字和是 3 的倍数'], ['÷5', '个位 0 或 5']].map(([a, s], i) => rc(20 + i * 140, 40, 124, 90, ['f1', 'f3', 'f2'][i], 12) + tx(82 + i * 140, 80, a, 't huge') + tx(82 + i * 140, 112, s, 't sm')).join('') + tx(220, 170, '三道关都要通过的最小三位数', 't'), '三个条件') },
    { id: 'm3q3', tag: '公因数与公倍数', lv: 2,
      stem: '12 和 18 的最大公因数和最小公倍数分别是（　）',
      opts: ['6 和 36', '3 和 36', '6 和 216', '2 和 18'], ans: 0,
      steps: ['12 的因数：1、2、3、4、6、12；18 的因数：1、2、3、6、9、18。公因数是 1、2、3、6，最大的是 6。', '12 的倍数：12、24、36、48……；18 的倍数：18、36、54……第一个相同的是 36。', '所以最大公因数是 6，最小公倍数是 36。12 × 18 = 216 只是一个公倍数，不是最小的。'],
      hints: 1, formula: '最大公因数：公有因数中最大的；最小公倍数：公有倍数中最小的（列举法 / 短除法）',
      plain: '“公因数”是两个数都能被它整除的数；“公倍数”是能同时被两个数整除的数。分别列出来，找共同的。',
      tip: '<b>检验关系：</b>两个数的最大公因数 × 最小公倍数 = 这两个数的乘积。找到答案后，用 12 × 18 检验一下。',
      life: '12 个苹果和 18 个梨分别装袋，每袋个数一样多且都正好装完，每袋最多装几个？要找两个数都能“分得开”的最大数。',
      fig: () => sv(440, 190, (() => { let g = ''; for (let k = 0; k < 12; k++) g += emo(30 + k * 26, 64, '🍎', 20); for (let k = 0; k < 18; k++) g += emo(30 + (k % 15) * 26, 112 + Math.floor(k / 15) * 30, '🍐', 20); return g + tx(380, 64, '12 个', 't b', 'start') + tx(220, 180, '18 个', 't b'); })(), '12 个苹果和 18 个梨') },
    { id: 'm3q4', tag: '最大公因数应用', lv: 2,
      stem: '有两根绳子，分别长 24 米和 36 米。要把它们剪成同样长的小段，而且都没有剩余，每段<b>最长</b>是多少米？（　）',
      opts: ['12 米', '6 米', '72 米', '4 米'], ans: 0,
      steps: ['“剪成同样长、都没有剩余”：每段的长度必须同时是 24 和 36 的因数，也就是公因数。', '24 和 36 的公因数有 1、2、3、4、6、12；要“最长”，就取最大公因数：12 米。', '6 米、4 米也能剪完，但不是最长；72 米是最小公倍数，比绳子还长，不可能。'],
      hints: 1, formula: '“平均分、没有剩余、最大（最长）” → 找最大公因数',
      plain: '每段的长度要把两根绳子都“正好剪完”，所以它必须能同时整除 24 和 36。',
      tip: '<b>关键词判断：</b>“最多 / 最长 + 正好分完”用最大公因数；“最少 / 最早 + 同时”用最小公倍数。',
      life: '用同一把尺子量两根绳子，要都能量“整数次”、一点不剩，这把尺子最长能是多长？',
      fig: () => sv(440, 180, rc(30, 50, 240, 18, 'f1', 6) + tx(280, 64, '24 米', 't b', 'start') + rc(30, 110, 360, 18, 'f2', 6) + tx(220, 156, '36 米', 't b') + tx(220, 30, '剪成同样长的小段，都不剩', 't sm'), '两根绳子') },
    { id: 'm3q5', tag: '最小公倍数应用', lv: 2,
      stem: '1 路公交车每 6 分钟发一班，2 路每 8 分钟发一班。早上 7:00 两路车同时发车，下一次同时发车是（　）',
      opts: ['7:24', '7:48', '7:14', '7:02'], ans: 0,
      steps: ['再次同时发车的时间，既要是 6 分钟的倍数，又要是 8 分钟的倍数——找最小公倍数。', '6 的倍数：6、12、18、24……；8 的倍数：8、16、24……，最小公倍数是 24。', '7:00 过 24 分钟是 7:24。7:48 是第二次同时发车；7:14 是把 6 + 8 当成了答案。'],
      hints: 1, formula: '“同时出发，下一次再同时” → 找最小公倍数',
      plain: '下一次同时发车时，两路车都刚好发了整数趟，所以等的时间要同时是 6 和 8 的倍数。',
      tip: '<b>从大数的倍数里找：</b>只列 8 的倍数 8、16、24……，逐个看能不能被 6 整除，第一个能整除的就是最小公倍数，比两边都列更快。',
      life: '你每 6 天去一次图书馆，同桌每 8 天去一次。今天你们在图书馆碰到了，下一次碰面要等几天？',
      fig: () => { const { g, X } = numLine(20, 420, 100, 0, 48, { step: 2, every: 10, fmt: v => `7:${String(v).padStart(2, '0')}` }); return sv(440, 180, g + emo(X(0), 70, '🚌', 26) + tx(220, 40, '1 路：每 6 分钟　2 路：每 8 分钟', 't sm') + tx(220, 160, '7:00 同时发车，下一次呢？', 't sm'), '发车时间轴'); } },
    { id: 'm3q6', tag: '因数倍数综合', lv: 3,
      stem: '一个数既是 36 的因数，又是 4 的倍数。这个数可能是（　）',
      opts: ['4、12、36', '4、8、12、36', '12、36', '4、12、24、36'], ans: 0,
      steps: ['先成对列出 36 的因数：1 × 36、2 × 18、3 × 12、4 × 9、6 × 6，即 1、2、3、4、6、9、12、18、36。', '从中挑出 4 的倍数：4、12、36。8 和 24 不是 36 的因数；18 ÷ 4 不能整除，也不行。'],
      hints: 1, formula: '先列出 36 的全部因数（成对找），再从中筛选出 4 的倍数',
      plain: '这个数要同时满足两个条件：能整除 36，又能被 4 整除。先列一个条件的所有数，再用另一个条件筛。',
      tip: '<b>成对找因数不漏：</b>从 1 开始试，1 × □、2 × □、3 × □……当两个数越来越接近、要“碰头”时就找完了。',
      life: '36 个同学排队做操，每排人数相同、正好排完；老师还要求每排人数是 4 的倍数。每排可以有多少人？',
      fig: () => sv(440, 190, (() => { let g = ''; for (let i = 0; i < 36; i++) g += emo(52 + (i % 12) * 30, 58 + Math.floor(i / 12) * 38, '🧒', 22); return g + tx(220, 176, '36 人排队，每排人数相同', 't sm'); })(), '36 人排队') },
  ]
});
})();
