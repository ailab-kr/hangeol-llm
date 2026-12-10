/* 3-2 층과 활성화 함수 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-3-2'] = {
  goals: [
    '뉴런 하나(직선 하나)로는 나눌 수 없는 자료가 있다는 것을 실험으로 확인한다.',
    '[[은닉층]]을 쌓아도 [[활성화 함수]]가 없으면 여전히 직선이라는 것을 계산으로 설명할 수 있다.',
    '[[ReLU]] 같은 활성화 함수가 경계를 구부려 준다는 것을 직접 보고 말할 수 있다.'
  ],
  story: {
    html: `<p>계단 아래와 위에 전등 스위치가 하나씩 있는 집이 있어요. 아래에서 켜고, 올라가서 위에서 끌 수 있죠. 규칙은 이래요. <b>두 스위치 중 딱 하나만 올라가 있으면</b> 불이 켜지고, 둘 다 올라가 있거나 둘 다 내려가 있으면 꺼져요.</p>
    <p style="margin:0">이 규칙을 그림으로 그리면 켜짐과 꺼짐이 <b>대각선으로 엇갈려</b> 놓여요. 지난 레슨의 뉴런 하나는 곧은 선 하나만 그을 수 있었죠. 자를 어떻게 대도 이 네 칸을 둘로 나눌 수 없어요. 직접 해 봐요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#efe6ff"/><rect x="40" y="20" width="140" height="130" rx="8" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M110 20v130M40 85h140" stroke="#c4cbe0" stroke-width="3"/><circle cx="75" cy="52" r="16" fill="#e5484d"/><circle cx="145" cy="118" r="16" fill="#e5484d"/><circle cx="145" cy="52" r="16" fill="#3451ff"/><circle cx="75" cy="118" r="16" fill="#3451ff"/><path d="M20 150L200 10" stroke="#14171f" stroke-width="4" stroke-dasharray="8 6"/><path d="M186 136l18 18M204 136l-18 18" stroke="#e5484d" stroke-width="5" stroke-linecap="round"/></svg>`
  },
  concept: [
    { h: '뉴런을 나란히 놓으면 층이 돼요', html: `<p>뉴런 여러 개가 같은 입력을 받아 각자 계산하면, 그 묶음을 <b>층(layer)</b>이라고 불러요. 뉴런마다 가중치가 다르니 저마다 다른 직선을 그어요. 이 계산은 <a href="#l-1-6">1-6</a>에서 배운 [[행렬]] 곱 한 번으로 한꺼번에 할 수 있어요. 그래서 [[GPU]]가 잘하죠.</p>
      <p>입력과 출력 사이에 끼어 있는 층을 [[은닉층]]이라고 해요. 바깥에서는 안 보이는 중간 계산이라는 뜻이에요. 은닉층의 출력을 다시 마지막 뉴런이 받아 최종 답을 내요.</p>` },
    { h: '그냥 쌓기만 하면 직선 그대로예요', html: `<p>그런데 함정이 있어요. 첫 층이 h = 2x + 1을 계산하고, 다음 층이 y = 3h − 4를 계산한다고 해 봐요. 이어 붙이면</p>
      <p class="eq">y = 3(2x + 1) − 4 = 6x − 1</p>
      <p>결국 직선 하나예요. "곱하고 더하기"를 몇 번 겹쳐도 "곱하고 더하기" 한 번과 같아요. 층을 100개 쌓아도 직선 하나밖에 못 그어요. 정말 그런지 실험에서 확인해 봐요.</p>` }
  ],
  lab: {
    title: '구부러진 경계 만들기', sub: '단순화한 예시 · 점 80개, 네 무리가 엇갈린 자료 · 브라우저에서 바로 학습',
    predict: { q: '은닉 뉴런을 4개 넣고 활성화 함수는 "없음"으로 두면, 학습이 끝난 경계선은 어떻게 될까요?', o: ['구부러져서 네 무리를 나눈다', '여전히 곧은 직선 하나다', '경계가 아예 사라진다'] },
    observe: `활성화 함수가 <b>없으면</b> 은닉 뉴런을 4개 넣어도 경계는 <b>곧은 직선 하나</b>예요. 정확도도 은닉층이 없을 때와 같은 50% 근처에 머물러요. 앞에서 본 6x − 1처럼, 쌓은 층이 계산 하나로 합쳐지기 때문이에요. [[ReLU]]를 켜면 경계가 <b>꺾여서</b> 네 무리를 나눠요. "숨은 뉴런의 선"을 켜 보면, 꺾인 경계가 은닉 뉴런들이 그은 직선 조각을 이어 붙인 모양이라는 게 보여요. 뉴런이 2개뿐이면 출발점에 따라 75%에 갇히기도 해요. 2-2의 [[지역 최솟값]]과 같은 일이에요.`,
    mount(el, api) {
      // data: four clusters, label 1 when both features have the same sign (XOR pattern)
      const mul = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const gs = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
      const r0 = mul(7), cl = v => Math.max(-0.97, Math.min(0.97, v)), PTS = [];
      [[-0.55, -0.55, 1], [0.55, 0.55, 1], [-0.55, 0.55, 0], [0.55, -0.55, 0]].forEach(([cx, cy, l]) => { for (let i = 0; i < 20; i++) PTS.push([cl(cx + 0.17 * gs(r0)), cl(cy + 0.17 * gs(r0)), l]); });
      const sig = z => 1 / (1 + Math.exp(-z));
      const ACT = { none: [z => z, () => 1], relu: [z => z > 0 ? z : 0, z => z > 0 ? 1 : 0], sig: [sig, z => { const s = sig(z); return s * (1 - s); }] };
      const ANAME = { none: '없음', relu: 'ReLU', sig: '시그모이드' }, STEPS = 500, LO = -1.1, HI = 1.1;
      let H = 0, act = 'relu', seed = 1, th = [], m = [], v = [], t = 0, raf = 0, lines = false, touched = false;
      el.innerHTML = `<div class="labgrid"><div class="fig plot" id="p32" style="min-height:360px"><svg role="img" aria-label="두 종류의 점과 신경망이 그은 경계"></svg></div>
      <div class="ctrls">
        <div class="row" style="gap:22px"><div><div class="bigl">정확도</div><div class="big" id="a32">-</div></div><div><div class="bigl">손실</div><div class="big" id="l32">-</div></div></div>
        <div id="st32" class="small" aria-live="polite" style="min-height:4.8em;font-weight:600"></div>
        <div><div class="bigl" id="hl32">은닉 뉴런 수</div><div class="row" role="group" aria-labelledby="hl32" id="h32"><button data-h="0">없음</button><button data-h="2">2개</button><button data-h="3">3개</button><button data-h="4">4개</button></div></div>
        <div><div class="bigl" id="al32">활성화 함수</div><div class="row" role="group" aria-labelledby="al32" id="ac32"><button data-a="none">없음</button><button data-a="relu">ReLU</button><button data-a="sig">시그모이드</button></div></div>
        <div class="row"><button class="btn pri" id="re32">다른 출발점에서 다시 학습</button><button id="ln32" aria-pressed="false">숨은 뉴런의 선 보기</button></div>
        <svg id="nn32" viewBox="0 0 260 100" role="img" aria-label="신경망 구조 그림" style="width:100%;max-width:300px;height:auto"></svg>
        <p class="small" style="margin:0">● 파란 동그라미와 ■ 빨간 네모를 나누는 문제예요. 바탕색은 신경망의 판단이고, 굵은 선이 경계(출력 0.5)예요. 설정을 바꾸면 처음부터 500걸음 학습해요.</p>
      </div></div>`;
      const box = el.querySelector('#p32'), svg = box.querySelector('svg'), nn = el.querySelector('#nn32');
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      // parameters, flat: hidden j -> [w_x, w_y, b] at 3j..3j+2, output weights at 3H..4H-1, output bias at 4H. H = 0: [w_x, w_y, b]
      const init = () => {
        const r = mul(seed * 9973 + H * 31 + (act === 'relu' ? 1 : act === 'sig' ? 2 : 3));
        th = [];
        if (!H) th = [gs(r) * 0.3, gs(r) * 0.3, 0];
        else { for (let j = 0; j < H; j++) th.push(gs(r) * 1.5, gs(r) * 1.5, gs(r) * 0.3); for (let j = 0; j < H; j++) th.push(gs(r) / Math.sqrt(H)); th.push(0); }
        m = th.map(() => 0); v = th.map(() => 0); t = 0;
      };
      const fwd = (x, y) => {
        if (!H) return { z: th[0] * x + th[1] * y + th[2] };
        const f = ACT[act][0], pre = [], h = []; let z = th[4 * H];
        for (let j = 0; j < H; j++) { pre[j] = th[3 * j] * x + th[3 * j + 1] * y + th[3 * j + 2]; h[j] = f(pre[j]); z += th[3 * H + j] * h[j]; }
        return { pre, h, z };
      };
      // one full-batch step on the mean log loss (Adam: gradient descent with a self-adjusting step size)
      const step = () => {
        const g = th.map(() => 0), df = ACT[act][1], n = PTS.length; t++;
        PTS.forEach(([x, y, l]) => {
          const o = fwd(x, y), dz = (sig(o.z) - l) / n;
          if (!H) { g[0] += dz * x; g[1] += dz * y; g[2] += dz; return; }
          g[4 * H] += dz;
          for (let j = 0; j < H; j++) { g[3 * H + j] += dz * o.h[j]; const dp = dz * th[3 * H + j] * df(o.pre[j]); g[3 * j] += dp * x; g[3 * j + 1] += dp * y; g[3 * j + 2] += dp; }
        });
        for (let i = 0; i < th.length; i++) { m[i] = 0.9 * m[i] + 0.1 * g[i]; v[i] = 0.999 * v[i] + 0.001 * g[i] * g[i]; th[i] -= 0.05 * (m[i] / (1 - 0.9 ** t)) / (Math.sqrt(v[i] / (1 - 0.999 ** t)) + 1e-8); }
      };
      const stats = () => { let acc = 0, loss = 0; PTS.forEach(([x, y, l]) => { const p = sig(fwd(x, y).z); acc += (p >= 0.5) === (l === 1); loss -= Math.log(Math.max(1e-9, l ? p : 1 - p)); }); return { acc: acc / PTS.length, loss: loss / PTS.length }; };
      const clip = (a, b, c) => { // points of a·x + b·y + c = 0 inside the square
        const P = [];
        if (Math.abs(b) > 1e-9) [LO, HI].forEach(x => { const y = -(a * x + c) / b; if (y >= LO && y <= HI) P.push([x, y]); });
        if (Math.abs(a) > 1e-9) [LO, HI].forEach(y => { const x = -(b * y + c) / a; if (x >= LO && x <= HI) P.push([x, y]); });
        return P.filter((p, i) => P.findIndex(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6) === i).slice(0, 2);
      };
      const draw = () => {
        const W = box.clientWidth, Hh = box.clientHeight; if (!W) return;
        const L = 12, R = 12, T = 12, B = 12, pw = W - L - R, ph = Hh - T - B;
        const sx = x => L + (x - LO) / (HI - LO) * pw, sy = y => T + (1 - (y - LO) / (HI - LO)) * ph;
        let g = '', d = '';
        const N = 28, cs = (HI - LO) / N; g += '<g shape-rendering="crispEdges">';
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
          const p = sig(fwd(LO + (i + 0.5) * cs, LO + (j + 0.5) * cs).z);
          g += `<rect x="${sx(LO + i * cs).toFixed(2)}" y="${sy(LO + (j + 1) * cs).toFixed(2)}" width="${(pw / N).toFixed(2)}" height="${(ph / N).toFixed(2)}" fill="${p >= 0.5 ? 'var(--blue)' : 'var(--cor)'}" opacity="${(0.05 + 0.28 * Math.abs(2 * p - 1)).toFixed(2)}"/>`;
        }
        g += `</g><rect x="${L}" y="${T}" width="${pw}" height="${ph}" fill="none" stroke="var(--line)"/><path d="M${sx(0)} ${T}V${T + ph}M${L} ${sy(0)}H${L + pw}" stroke="var(--line)" stroke-dasharray="3 4"/>`;
        if (lines && H) for (let j = 0; j < H; j++) { const P = clip(th[3 * j], th[3 * j + 1], th[3 * j + 2]); if (P.length === 2) d += `<line x1="${sx(P[0][0])}" y1="${sy(P[0][1])}" x2="${sx(P[1][0])}" y2="${sy(P[1][1])}" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="6 5"/>`; }
        // boundary p = 0.5 (z = 0) by marching squares on a grid of z values
        const n = 44, gz = [], st = (HI - LO) / n;
        for (let i = 0; i <= n; i++) { gz.push([]); for (let j = 0; j <= n; j++) gz[i].push(fwd(LO + i * st, LO + j * st).z); }
        let path = '';
        const at = (x0, y0, z0, x1, y1, z1) => { const k = z0 / (z0 - z1); return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]; };
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          const x0 = LO + i * st, y0 = LO + j * st, x1 = x0 + st, y1 = y0 + st, a = gz[i][j], b = gz[i + 1][j], c = gz[i + 1][j + 1], e = gz[i][j + 1], q = [];
          if ((a >= 0) !== (b >= 0)) q.push(at(x0, y0, a, x1, y0, b));
          if ((b >= 0) !== (c >= 0)) q.push(at(x1, y0, b, x1, y1, c));
          if ((c >= 0) !== (e >= 0)) q.push(at(x1, y1, c, x0, y1, e));
          if ((e >= 0) !== (a >= 0)) q.push(at(x0, y1, e, x0, y0, a));
          for (let k = 0; k + 1 < q.length; k += 2) path += `M${sx(q[k][0]).toFixed(1)} ${sy(q[k][1]).toFixed(1)}L${sx(q[k + 1][0]).toFixed(1)} ${sy(q[k + 1][1]).toFixed(1)}`;
        }
        if (path) d += `<path d="${path}" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
        PTS.forEach(([x, y, l]) => {
          const ok = (sig(fwd(x, y).z) >= 0.5) === (l === 1), cx = sx(x), cy = sy(y);
          if (!ok) d += `<circle cx="${cx}" cy="${cy}" r="10" fill="none" stroke="var(--yel)" stroke-width="3"/>`;
          d += l ? `<circle cx="${cx}" cy="${cy}" r="5.5" fill="var(--blue)" stroke="var(--bg)" stroke-width="1.5"/>` : `<rect x="${cx - 5}" y="${cy - 5}" width="10" height="10" rx="1.5" fill="var(--cor)" stroke="var(--bg)" stroke-width="1.5"/>`;
        });
        svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`);
        svg.innerHTML = `<defs><clipPath id="cl32"><rect x="${L}" y="${T}" width="${pw}" height="${ph}"/></clipPath></defs>` + g + `<g clip-path="url(#cl32)">${d}</g>`;
      };
      const drawNet = () => {
        const ins = [[24, 22], [24, 62]], out = [236, 42], hs = Array.from({ length: H }, (_, j) => [130, 14 + j * 56 / (H - 1)]);
        let s = '';
        const edge = (p, q) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--line)" stroke-width="2"/>`;
        if (!H) ins.forEach(p => s += edge(p, out)); else { ins.forEach(p => hs.forEach(q => s += edge(p, q))); hs.forEach(q => s += edge(q, out)); }
        ins.forEach((p, i) => s += `<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="var(--bg2)" stroke="var(--ink2)" stroke-width="2"/><text x="${p[0]}" y="${p[1] + 4}" text-anchor="middle" font-size="11" fill="var(--ink)">x${i + 1}</text>`);
        hs.forEach(q => s += `<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="${act === 'none' ? 'var(--bg2)' : 'var(--l3)'}" stroke="var(--l3)" stroke-width="2"/>`);
        s += `<circle cx="${out[0]}" cy="${out[1]}" r="12" fill="var(--ink)"/><text x="${out[0]}" y="${out[1] + 4}" text-anchor="middle" font-size="11" fill="var(--bg)">σ</text>`;
        if (H) s += `<text x="130" y="94" text-anchor="middle" font-size="11" fill="var(--ink2)">은닉층 · ${ANAME[act]}</text>`;
        nn.innerHTML = s;
        nn.setAttribute('aria-label', H ? `입력 2개, 은닉 뉴런 ${H}개(활성화 함수 ${ANAME[act]}), 출력 뉴런 1개` : '입력 2개, 출력 뉴런 1개(은닉층 없음)');
      };
      const panel = () => {
        const s = stats(), pct = Math.round(s.acc * 100), done = t >= STEPS;
        el.querySelector('#a32').textContent = pct + '%';
        el.querySelector('#l32').textContent = s.loss.toFixed(2);
        const msg = el.querySelector('#st32');
        if (!done) msg.textContent = `학습 중… (${t} / ${STEPS}걸음)`;
        else if (!H) msg.textContent = `은닉층이 없으면 3-1의 뉴런 하나예요. 곧은 선 하나로는 엇갈린 네 무리를 나눌 수 없어서 ${pct}%만 맞혀요.`;
        else if (act === 'none') msg.textContent = `뉴런을 ${H}개 넣었는데도 경계가 곧은 직선이에요! 활성화 함수가 없으면 층을 쌓아도 직선 하나와 같아요. (${pct}%)`;
        else if (s.acc >= 0.97) msg.textContent = `경계가 꺾이고 구부러져서 네 무리를 나눴어요! (${pct}%)`;
        else msg.textContent = `${pct}%에서 멈췄어요. 뉴런이 적으면 출발점에 따라 덜 좋은 골짜기에 갇힐 수 있어요. 다른 출발점을 누르거나 뉴런을 늘려 보세요.`;
        el.querySelectorAll('#h32 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.h === H));
        el.querySelectorAll('#ac32 button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.a === act); b.disabled = !H; });
        el.querySelector('#ac32').title = H ? '' : '은닉층이 없으면 활성화 함수가 들어갈 자리가 없어요';
      };
      const paint = () => {
        el.querySelectorAll('#h32 button, #ac32 button').forEach(b => { const on = b.getAttribute('aria-pressed') === 'true'; b.style.borderColor = on ? 'var(--blue)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--blue) 12%,var(--bg))' : ''; });
      };
      const frame = () => {
        raf = 0; if (!el.isConnected) return;
        for (let k = 0; k < 8 && t < STEPS; k++) step();
        draw(); panel(); paint();
        if (t < STEPS) raf = setTimeout(frame, 30);
      };
      const restart = () => {
        clearTimeout(raf); raf = 0;
        init(); drawNet();
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { while (t < STEPS) step(); draw(); panel(); paint(); }
        else { panel(); paint(); raf = setTimeout(frame, 30); }
      };
      el.querySelectorAll('#h32 button').forEach(b => b.addEventListener('click', () => { touch(); H = +b.dataset.h; seed = 1; restart(); }));
      el.querySelectorAll('#ac32 button').forEach(b => b.addEventListener('click', () => { touch(); act = b.dataset.a; seed = 1; restart(); }));
      el.querySelector('#re32').addEventListener('click', () => { touch(); seed++; restart(); });
      el.querySelector('#ln32').addEventListener('click', e => { touch(); lines = !lines; e.currentTarget.setAttribute('aria-pressed', lines); e.currentTarget.textContent = lines ? '숨은 뉴런의 선 숨기기' : '숨은 뉴런의 선 보기'; draw(); });
      api.ro(box, draw); restart();
    }
  },
  concept2: [
    { h: '활성화 함수: 선을 꺾는 장치', html: `<p>쌓은 층이 하나로 합쳐지지 않게 하려면, 층과 층 사이에 "곱하고 더하기"가 아닌 계산을 하나 끼워야 해요. 이것이 [[활성화 함수]]예요. 가장 많이 쓰는 건 아주 단순한 [[ReLU]]예요.</p>
      <p class="eq">ReLU(z) = z가 0보다 크면 z, 아니면 0</p>
      <p>음수는 0으로 자르고 양수는 그대로 둬요. 그래프로 그리면 0에서 <b>한 번 꺾인</b> 선이에요. 이 꺾임 덕분에 은닉 뉴런마다 그은 직선이 "여기까지만" 쓰이고, 그 조각들이 이어져 꺾인 경계가 돼요. 3-1의 시그모이드도 활성화 함수예요. 부드럽게 휘어서 둥근 경계를 만들어요.</p>` },
    { h: '깊이의 힘', html: `<p>은닉층을 여러 겹 쌓으면, 앞 층이 만든 꺾인 조각을 다음 층이 다시 조합해요. 그래서 층이 깊어질수록 훨씬 복잡한 모양을 적은 뉴런으로 만들 수 있어요. 레고 블록으로 벽을 만들고, 벽으로 방을 만들고, 방으로 집을 만드는 것과 비슷해요.</p>
      <p>하지만 공짜는 아니에요. 층이 늘면 계산이 늘고, 학습 자료에 비해 너무 복잡하면 <a href="#l-2-4">2-4</a>의 [[과적합]]이 생겨요. 그리고 "틀렸을 때 수많은 층의 가중치를 각각 얼마나 고쳐야 할까?"라는 새 문제가 생기는데, 그게 다음 레슨(<a href="#l-3-3">3-3</a>)의 역전파예요.</p>` }
  ],
  field: {
    title: '깊이는 학습한 그대로 써야 해요',
    html: `<p>우리 팀이 쓰는 350억 파라미터 언어 모델은 층을 <b>40개</b> 쌓은 구조예요. 16GB 그래픽카드 두 장에 나눠 올릴 때 0~19층과 20~39층으로 반씩 나눠요.</p>
      <p>어떤 공개 모델은 조금 특별해요. 같은 층 묶음을 <b>3번 반복해서</b> 통과하도록 학습됐어요. "반복을 늘리면 더 깊어지니 더 똑똑해질까?" 궁금해서, 가중치는 그대로 두고 반복 횟수만 바꿔 실제로 재 봤어요. 아래 "헷갈림 점수"는 한국어 글의 다음 조각을 얼마나 헷갈려 하는지예요(퍼플렉서티, 낮을수록 좋음).</p>
      <div class="scroll"><table><thead><tr><th>반복 횟수</th><th class="n">헷갈림 점수</th><th class="n">생성 속도(토큰/초)</th></tr></thead><tbody>
      <tr><td>2번</td><td class="n">8.45</td><td class="n">97</td></tr>
      <tr><td><b>3번 (학습한 횟수)</b></td><td class="n"><b>4.79</b></td><td class="n">72</td></tr>
      <tr><td>4번</td><td class="n">6.57</td><td class="n">56</td></tr>
      <tr><td>5번</td><td class="n">6.10</td><td class="n">47</td></tr></tbody></table></div>
      <p style="margin-top:12px">글이 제대로 나온 건 <b>3번</b>일 때뿐이었어요. 다른 횟수에서는 같은 말을 되풀이하거나 빈 답을 냈어요. 층들은 "정해진 순서와 횟수로 함께 일하도록" 학습되기 때문이에요. 깊이를 바꿔 쓰고 싶다면 학습할 때부터 반복 횟수를 바꿔 가며 가르쳐야 해요. 그리고 통과하는 층이 많을수록 속도는 거의 그 비율만큼 느려졌어요. 참고로 우리는 실험 전에 "5번은 비슷하거나 약간 나쁠 것"이라고 예측했는데, 실제로는 크게 나빴어요.</p>`,
    src: 'C-0019, R-0023, L-0122 (2026-12-10)'
  },
  quiz: [
    { q: '첫 층이 h = 2x, 다음 층이 y = 3h를 계산해요(활성화 함수 없음). 두 층을 합치면?', o: ['y = 6x, 여전히 직선', 'y = 6x², 곡선', 'y = 5x, 직선'], a: 0,
      ex: ['맞아요. 3 × (2x) = 6x. 활성화 함수 없이 쌓으면 곱하기 하나로 합쳐져요.', '제곱은 어디에도 없어요. 3 × 2x는 6x예요. 곱하고 더하기만 겹치면 곡선이 생기지 않아요.', '층을 이어 붙이면 계수끼리 곱해져요. 2 + 3이 아니라 2 × 3이에요.'] },
    { q: 'ReLU(−3)과 ReLU(2)의 값은?', o: ['0과 2', '−3과 2', '3과 2'], a: 0,
      ex: ['맞아요. 음수는 0으로 자르고, 양수는 그대로 통과시켜요.', '음수는 그대로 통과하지 못해요. ReLU는 음수를 0으로 바꿔요.', 'ReLU는 절댓값이 아니에요. 음수는 부호만 바뀌는 게 아니라 0이 돼요.'] },
    { q: '같은 층 묶음을 3번 반복하도록 학습한 모델을 5번 반복으로 돌렸어요. 현장 노하우에서 실제로 일어난 일은?', o: ['더 깊어져서 더 똑똑해졌다', '글이 망가지고 속도도 느려졌다', '아무 변화가 없었다'], a: 1,
      ex: ['예측은 그랬을 수도 있지만, 실제로는 헷갈림 점수가 4.79에서 6.10으로 나빠졌어요.', '맞아요. 헷갈림 점수가 나빠지고 되풀이·빈 답이 나왔어요. 통과하는 층이 늘어 속도도 72에서 47로 느려졌어요.', '반복 횟수만 바꿨는데도 결과가 크게 달라졌어요. 층들은 학습한 횟수에 맞춰 함께 일해요.'] }
  ],
  summary: ['뉴런 여러 개를 나란히 놓으면 층이 되고, 입력과 출력 사이의 층을 [[은닉층]]이라고 해요.', '[[활성화 함수]] 없이 층을 쌓으면 계산이 하나로 합쳐져 여전히 직선이에요.', '[[ReLU]] 같은 활성화 함수가 선을 꺾어 주고, 층을 깊이 쌓을수록 복잡한 경계를 만들 수 있어요.'],
  more: `<p style="margin-top:10px">입력 x(2칸), 은닉 뉴런 H개일 때 이 실험의 신경망은</p>
    <p style="text-align:center;font-size:18px"><code>h = ReLU(W₁x + b₁),   ŷ = σ(w₂ · h + b₂)</code></p>
    <p>W₁은 H×2 [[행렬]]이에요. 활성화 함수를 빼면 w₂ · (W₁x + b₁) + b₂ = (w₂W₁)x + (w₂ · b₁ + b₂)가 되어, 가중치 하나와 편향 하나인 뉴런과 똑같아져요. 반대로 ReLU가 있으면 은닉 뉴런 2개만으로 계단 스위치 규칙을 정확히 풀 수 있어요. 입력이 0(내림)과 1(올림)일 때 h₁ = ReLU(x₁ + x₂), h₂ = ReLU(x₁ + x₂ − 1), y = h₁ − 2h₂로 놓으면 돼요. 실험의 자료와 거꾸로 "하나만 올라가면 1"이에요.</p>
    <pre><code>import numpy as np
relu = lambda z: np.maximum(0, z)
X  = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
W1 = np.array([[1, 1], [1, 1]]); b1 = np.array([0, -1])
w2 = np.array([1, -2])
h = relu(X @ W1.T + b1)
print(h @ w2)                    # [0 1 1 0]: 하나만 올라가면 켜짐

# 활성화 함수를 빼면? 두 층이 한 층으로 합쳐져요
A = np.array([[2.0, -1.0], [0.5, 3.0]]); B = np.array([[1.0, 4.0]])
x = np.array([0.3, -0.7])
print(B @ (A @ x), (B @ A) @ x)  # 같은 값</code></pre>`
};
