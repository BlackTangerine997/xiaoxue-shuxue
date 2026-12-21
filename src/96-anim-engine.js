/* 原理动画 2.0：独立播放器。foldLab 会搬走卡片子节点，所有监听都挂在子树内。 */
(() => {
'use strict';
const api = window.ANIM2 ||= {};
api.art ||= {};
const specs = api.specs = Object.create(null);
const modules = new Map();
api.register = (mod, spec) => {
  if (specs[spec.id]) throw new Error('重复动画 id ' + spec.id);
  specs[spec.id] = spec;
  if (!modules.has(mod)) modules.set(mod, []);
  modules.get(mod).push(spec);
};
for (const pair of api.pending || []) api.register(...pair);
delete api.pending;
api.cards = mod => (modules.get(mod) || []).flatMap(spec => {
  const art = api.art[spec.id];
  return art?.draw && art.cap ? [makeCard(spec, art)] : [];
});

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const bound = (n, min, max) => Math.max(min, Math.min(max, n));
function snap(n, { min, max, step }) {
  const count = Math.round((bound(n, min, max) - min) / step);
  return Number(bound(min + count * step, min, max).toFixed(6));
}
function button(parent, cls, label, click) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn ' + cls;
  b.textContent = label;
  b.onclick = click;
  parent.append(b);
  return b;
}

function makeCard(spec, art) {
  const { chapters, vars, predict } = spec;
  const W = art.W || 480, H = art.H || 270;
  const starts = [];
  let total = 0;
  for (const c of chapters) { starts.push(total); total += c.dur; }
  const last = chapters.length - 1;
  const gate = chapters.findIndex(c => c.id === predict?.atChapter);
  const trial = chapters.findIndex(c => c.explore);
  const card = document.createElement('div');
  card.className = 'card labcard animcard anim2';
  card.innerHTML = `<h3></h3><div class="aplayer">
    <div class="seg avars" role="group" aria-label="换一组数字"></div>
    <div class="seg achap" role="group" aria-label="选择章节"></div>
    <div class="astage"><svg xmlns="http://www.w3.org/2000/svg" class="qsvg labsvg" viewBox="0 0 ${W} ${H}" role="group"></svg></div>
    <div class="acap" role="status"></div>
    <div class="apred" hidden><strong>猜一猜</strong><div class="ahint"></div>
      <div class="seg achoices"></div></div>
    <div class="afeedback" role="status"></div>
    <button type="button" class="btn primary afound" hidden></button>
    <div class="actl">
      <div class="row">
        <button type="button" class="btn aprev">上一步</button>
        <button type="button" class="btn primary aplay"></button>
        <button type="button" class="btn anext">下一步</button>
      </div>
      <input class="aseek" type="range" min="0" max="${total}" step="1" value="0" aria-label="播放进度">
      <div class="row">
        <button type="button" class="btn areset">↺ 重播</button>
        <div class="seg aspeed" role="group" aria-label="播放速度"></div>
      </div>
    </div>
  </div>`;
  const get = selector => card.querySelector(selector);
  get('h3').textContent = '🎬 原理动画：' + (art.title || spec.title);
  const root = get('.aplayer'), stage = get('.astage'), svg = get('svg'), cap = get('.acap');
  const seek = get('.aseek'), play = get('.aplay'), prev = get('.aprev'), next = get('.anext');
  const panel = get('.apred'), hint = get('.ahint'), options = get('.achoices');
  const feedback = get('.afeedback'), found = get('.afound');
  found.textContent = spec.explore?.doneLabel ?? '我找到了';
  root.dataset.anim = spec.id;
  svg.setAttribute('aria-label', art.title || spec.title);

  let variant, v, input, controls, index, elapsed, ctx, state, speed = 1;
  let waiting, answered, attempts, explored, pointer;
  let visible = false, playing = false, raf = 0, stamp = 0, timer = 0;
  const variants = vars.map(({ label }, i) => button(get('.avars'), 'avar', label, () => reset(i, !reduced())));
  const steps = chapters.map((c, i) => button(get('.achap'), 'astep', c.name, () => jump(i)));
  const speeds = [0.5, 1, 1.5].map((n, i) => button(get('.aspeed'), '', n + '×', () => {
    speed = n;
    select(speeds, i);
  }));
  function select(list, active) {
    list.forEach((b, i) => {
      b.classList.toggle('on', i === active);
      b.setAttribute('aria-pressed', i === active);
    });
  }
  select(speeds, 1);

  function render() {
    const { id: chapterId, dur } = chapters[index];
    const local = dur ? elapsed / dur : 0;
    const t = (starts[index] + elapsed) / total;
    ctx = { t, v, input, chapterId, local, W, H };
    state = spec.model(t, v, input, chapterId, local);
    if (index === trial && !waiting) {
      // 试点铺砖模型没有 mark，仍只记录大于 1 的公因数。
      const mark = 'mark' in state ? state.mark : state.fitsExactly && state.s > 1 ? state.s : null;
      if (Number.isFinite(mark) && !input.found.includes(mark)) {
        input.found.push(mark);
        input.found.sort((a, b) => a - b);
        state = spec.model(t, v, input, chapterId, local);
      }
    }
    // svg 根节点保留指针捕获，重绘后按 id 恢复键盘焦点。
    const focus = svg.contains(document.activeElement) && document.activeElement.dataset.drag;
    svg.innerHTML = art.draw(state, ctx);
    for (const el of svg.querySelectorAll('[data-drag]')) {
      const d = activeControl(el);
      if (!d) { el.setAttribute('tabindex', '-1'); el.setAttribute('aria-disabled', 'true'); continue; }
      el.style.touchAction = 'none';
      el.setAttribute('aria-valuemin', d.min);
      el.setAttribute('aria-valuemax', d.max);
      el.setAttribute('aria-valuenow', input[d.id]);
      if (focus === d.id) el.focus({ preventScroll: true });
    }
    const html = art.cap(state, ctx);
    if (html !== cap.innerHTML) cap.innerHTML = html;
    seek.value = starts[index] + elapsed;
    const entered = root.dataset.chapter !== chapterId;
    if (entered) {
      root.dataset.chapter = chapterId;
      stage.classList.remove('achap-in');
      if (!reduced()) {
        void stage.offsetWidth;
        stage.classList.add('achap-in');
      }
    }
    if (entered || ended() !== steps[last].classList.contains('done')) {
      steps.forEach((b, i) => {
        const done = i < index || ended();
        b.textContent = (done ? '✓ ' : '') + chapters[i].name;
        b.classList.toggle('done', done);
        b.classList.toggle('on', i === index);
        if (i === index) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
    }
  }

  const ended = () => index === last && elapsed === chapters[last].dur;
  const onScreen = () => visible && root.isConnected && !root.closest('details:not([open])');
  function sync() {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    prev.disabled = index === 0 && !waiting;
    next.disabled = waiting || index === last || index === trial;
    play.disabled = waiting || index === trial;
    play.textContent = playing ? '⏸ 暂停' : ended() ? '▶ 再看一遍' : '▶ 播放';
    panel.hidden = !waiting;
    found.hidden = waiting || index !== trial;
    if (!onScreen()) return;
    if (playing) {
      stamp = performance.now();
      raf = requestAnimationFrame(tick);
    } else if (!waiting && index === trial) {
      if (spec.explore?.goal ? spec.explore.goal(state, input) : state.isGcd) {
        timer = setTimeout(() => { if (onScreen()) finishTrial(); }, 1000);
      } else if (!reduced() && !pointer) {
        timer = setTimeout(() => {
          if (onScreen()) svg.querySelector('.ahandle:not([aria-disabled="true"])')?.classList.add('anudge');
        }, 5000);
      }
    }
  }
  function tick(now) {
    if (!playing || !onScreen()) return;
    const dt = Math.max(0, now - stamp);
    stamp = Math.max(now, stamp);
    elapsed += dt * speed;
    if (elapsed >= chapters[index].dur) {
      // 不能让掉帧或后台计时跨过猜题和自由操作。
      if (index < last) jump(index + 1, true);
      else { elapsed = chapters[index].dur; playing = false; render(); sync(); }
    } else {
      render();
      raf = requestAnimationFrame(tick);
    }
  }

  function ask() {
    waiting = true;
    index = gate - 1;
    elapsed = chapters[index].dur;
    playing = false;
    render(); // 留在上一章最后一帧，不能提前画出答案。
    hint.innerHTML = art.hint?.(v, ctx) || '';
    options.replaceChildren();
    for (const item of predict.choices(v)) {
      const b = button(options, 'achoice', item.label ?? item.value, () => {
        if (!waiting) return;
        const ok = item.value === predict.answer(v);
        attempts++;
        feedback.innerHTML = art.cheer?.(ok, attempts) || '';
        if (!ok && attempts < 3) { b.classList.add('nope'); return; }
        // 揭晓时不再保留“再试一次”之类的文案。
        if (!ok) feedback.textContent = '答案：' + predict.answer(v);
        answered = true;
        jump(gate, true, 0, true);
        (index === trial ? found : play).focus({ preventScroll: true });
      });
      b.dataset.choice = item.id;
    }
    sync();
  }
  function jump(i, run = playing, ms = 0, keepFeedback = false) {
    release();
    if (!keepFeedback) feedback.replaceChildren();
    // 先截到最早的未完成章节。猜题恰在探索章之前时仍须先答题。
    if (trial >= 0 && i > trial && !explored) { i = trial; ms = 0; }
    if (gate >= 0 && i >= gate && !answered) return ask();
    waiting = false;
    index = i;
    elapsed = bound(ms, 0, chapters[i].dur);
    playing = run && i !== trial && !ended();
    render();
    sync();
  }
  function reset(i, run) {
    variant = i;
    v = vars[i].v;
    select(variants, i);
    input = trial >= 0 ? { found: [] } : {};
    controls = (spec.drag || []).map(d => {
      const min = typeof d.min === 'function' ? d.min(v) : d.min;
      const max = typeof d.max === 'function' ? d.max(v) : d.max;
      const control = { ...d, min, max };
      input[d.id] = snap(d.init(v), control);
      return control;
    });
    answered = explored = false;
    attempts = 0;
    jump(0, run);
  }
  function finishTrial() {
    if (waiting || index !== trial) return;
    explored = true;
    jump(trial + 1, true);
  }
  found.onclick = finishTrial;
  prev.onclick = () => jump(waiting ? index : index - 1);
  next.onclick = () => jump(index + 1);
  play.onclick = () => {
    if (ended()) reset(variant, true);
    else { playing = !playing; sync(); }
  };
  get('.areset').onclick = () => reset(variant, true);
  seek.oninput = () => {
    const ms = seek.valueAsNumber;
    let i = last;
    while (i > 0 && ms < starts[i]) i--;
    jump(i, false, ms - starts[i]);
  };

  function activeControl(el) {
    if (waiting) return;
    return controls.find(d => d.id === el?.dataset.drag && (!d.chapter || d.chapter === ctx.chapterId));
  }
  function change(d, n) {
    if (!Number.isFinite(n)) return;
    svg.querySelector('.anudge')?.classList.remove('anudge');
    const value = snap(n, d);
    if (value === input[d.id]) {
      if (!pointer && index === trial) sync();
      return;
    }
    input[d.id] = value;
    render();
    sync();
  }
  // 抓取点可能在刻度范围外，计算偏移前不能取整或限幅。
  function rawValue(e, { d, axis, from, to }) {
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    if (d.map) return d.map(p.x, p.y, ctx);
    if (from !== to) return d.min + (d.max - d.min) * (p[axis] - from) / (to - from);
  }
  function move(e) {
    if (!pointer || pointer.id !== e.pointerId) return;
    const raw = rawValue(e, pointer);
    if (Number.isFinite(raw)) change(pointer.d, raw + pointer.offset);
  }
  function release(e) {
    if (!pointer || (e && pointer.id !== e.pointerId)) return;
    const { id } = pointer;
    pointer = null;
    if (svg.hasPointerCapture(id)) svg.releasePointerCapture(id);
    if (e && index === trial) sync();
  }
  // 部分浏览器对 SVG g 的 touch-action 处理不一致，会把横拖当成后退手势。
  // 只拦截启用手柄上的原生手势，舞台其余区域仍能正常滚动。
  svg.addEventListener('touchstart', e => {
    if (e.cancelable && activeControl(e.target.closest('[data-drag]'))) e.preventDefault();
  }, { passive: false });
  svg.onpointerdown = e => {
    const el = e.target.closest('[data-drag]');
    const d = activeControl(el);
    if (!d || pointer || e.button !== 0) return;
    const axis = el.hasAttribute('data-y0') ? 'y' : 'x';
    const drag = { id: e.pointerId, d, axis, from: +el.dataset[axis + '0'], to: +el.dataset[axis + '1'] };
    const raw = rawValue(e, drag);
    if (!Number.isFinite(raw)) return;
    pointer = { ...drag, offset: input[d.id] - raw };
    svg.setPointerCapture(e.pointerId);
    el.focus({ preventScroll: true });
    el.classList.remove('anudge');
    sync();
  };
  svg.onpointermove = move;
  svg.onpointerup = svg.onpointercancel = svg.onlostpointercapture = release;
  svg.onkeydown = e => {
    const d = activeControl(e.target);
    if (!d) return;
    const delta = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
    if (!delta && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    change(d, delta ? input[d.id] + delta * d.step : e.key === 'Home' ? d.min : d.max);
  };

  reset(0, !reduced());
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      if (!visible) release();
      sync();
      if (!root.isConnected) observer.disconnect();
    });
    observer.observe(stage);
  } else {
    visible = true;
    // 旧浏览器没有可见性观察器时，仍可在展开后手动播放。
    playing = false;
    sync();
  }
  return card;
}
})();
