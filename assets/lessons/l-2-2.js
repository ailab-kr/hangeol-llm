/* 2-2 경사하강법: 공 굴리기 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-2-2'] = {
  goals: [
    '[[기울기]]가 "어느 쪽으로 가야 손실이 줄어드는지" 알려 준다는 것을 설명할 수 있다.',
    '[[학습률]]이 너무 작거나 너무 클 때 생기는 일을 직접 보고 말할 수 있다.',
    '[[지역 최솟값]]이 무엇이고 왜 문제가 되는지 안다.'
  ],
  story: {
    html: `<p>짙은 안개 낀 산 위에 서 있다고 상상해 봐요. 앞이 전혀 안 보이는데 가장 낮은 골짜기까지 내려가야 해요.</p>
    <p style="margin:0">방법은 하나예요. <b>발밑의 경사</b>를 느끼고, 내리막 쪽으로 <b>한 걸음</b> 내딛기. 그리고 다시 경사를 느끼고 한 걸음. 기계가 손실을 줄이는 방법도 정확히 이거예요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#dfe6ff"/><path d="M0 120C40 40 70 30 100 80S150 150 220 60V170H0Z" fill="#1f3bd6"/><path d="M0 140C50 90 90 100 120 130S180 160 220 110V170H0Z" fill="#14171f" opacity=".85"/><circle cx="78" cy="44" r="11" fill="#ffc933" stroke="#14171f" stroke-width="3"/><path d="M92 50l18 14" stroke="#ff5a4e" stroke-width="4" stroke-linecap="round"/><path d="M106 66l6 -9l-10 2z" fill="#ff5a4e"/></svg>`
  },
  concept: [
    { h: '기울기는 방향을 알려 줘요', html: `<p>지난 레슨에서 손실은 파라미터에 따라 달라졌어요. 파라미터를 가로축, 손실을 세로축에 그리면 산과 골짜기 모양이 나와요. 우리가 원하는 곳은 가장 낮은 골짜기예요.</p>
      <p>[[기울기]]는 "지금 자리에서 오른쪽으로 조금 가면 손실이 얼마나 오르나"예요. 기울기가 <b>양수</b>면 오른쪽이 오르막이니 <b>왼쪽</b>으로, <b>음수</b>면 <b>오른쪽</b>으로 가면 돼요. 그래서 규칙은 단 한 줄이에요.</p>
      <p class="eq">새 위치 = 지금 위치 − 학습률 × 기울기</p>` },
    { h: '학습률: 한 걸음의 크기', html: `<p>[[학습률]]은 한 번에 얼마나 크게 움직일지 정하는 숫자예요. 같은 기울기라도 학습률이 크면 크게, 작으면 조금 움직여요. 이 숫자 하나가 학습을 살리기도 망치기도 해요. 아래 실험에서 직접 확인해 봐요.</p>` }
  ],
  lab: {
    title: '공 굴리기', sub: '손실 곡선 위에서 경사하강법 한 걸음씩',
    predict: { q: '학습률(한 걸음 크기)을 아주 크게 하면 어떻게 될까요?', o: ['더 빨리 바닥에 도착한다', '바닥을 지나쳐 이리저리 튄다', '아무 차이가 없다'] },
    observe: `학습률이 <b>너무 작으면</b> 공이 거의 움직이지 않아 수백 걸음이 걸려요. <b>너무 크면</b> 골짜기를 지나쳐 반대편으로 튀어요. 또 오른쪽 끝에서 출발하면 공이 <b>오른쪽의 얕은 골짜기</b>에 멈추는데, 사실 더 깊은 골짜기가 왼쪽에 있어요. 이게 [[지역 최솟값]]이에요. 출발점을 바꾸면 결과가 달라진다는 것도 기억해 두세요.`,
    mount(el, api) {
      const f = x => 0.08 * x ** 4 - 0.6 * x ** 2 + 0.3 * x + 2, df = x => 0.32 * x ** 3 - 1.2 * x + 0.3;
      const XL = -3.6, XR = 3.6, YT = 5.8;
      el.innerHTML = `<div class="labgrid"><div class="fig plot" id="p22"><svg role="img" aria-label="손실 곡선과 굴러가는 공"></svg></div>
      <div class="ctrls">
        <div class="row" style="gap:22px"><div><div class="bigl">걸음 수</div><div class="big" id="n22">0</div></div><div><div class="bigl">지금 손실</div><div class="big" id="l22">-</div></div></div>
        <div id="st22" class="small" aria-live="polite" style="min-height:1.6em;font-weight:600"></div>
        <div class="ctl"><label for="lr22">학습률 <output id="lro22"></output></label><input type="range" id="lr22" min="0.01" max="1.2" step="0.01" value="0.15"></div>
        <div class="row" id="pre22"><button data-v="0.02">너무 작게</button><button data-v="0.15">적당히</button><button data-v="0.9">너무 크게</button></div>
        <div class="ctl"><label for="x022">출발 위치 <output id="xo22"></output></label><input type="range" id="x022" min="-3.2" max="3.2" step="0.1" value="2.8"></div>
        <div class="row"><button class="btn pri" id="s22">한 걸음</button><button id="r22">자동 20걸음</button><button id="z22">처음으로</button></div>
      </div></div>`;
      const box = el.querySelector('#p22'), svg = box.querySelector('svg'), LR = el.querySelector('#lr22'), X0 = el.querySelector('#x022');
      let x = +X0.value, trail = [x], timer = null, touched = false;
      const status = () => {
        const s = el.querySelector('#st22');
        if (Math.abs(x) > XR) return s.textContent = '공이 화면 밖으로 튕겨 나갔어요! 학습률이 너무 커요.', 'out';
        if (trail.length > 1 && Math.abs(df(x)) < 0.03) return s.textContent = x > 0 ? '멈췄어요. 그런데 여기가 가장 깊은 골짜기일까요?' : '가장 깊은 골짜기에 도착했어요!', 'stop';
        if (trail.length > 3) { const a = trail[trail.length - 1] - trail[trail.length - 2], b = trail[trail.length - 2] - trail[trail.length - 3]; if (a * b < 0 && Math.abs(a) > 0.3) return s.textContent = '골짜기를 지나쳐 왔다 갔다 해요.', 'bounce'; }
        s.textContent = trail.length > 1 ? '내려가는 중…' : '버튼을 눌러 한 걸음 내디뎌 보세요.';
      };
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight, L = 16, R = 16, T = 18, B = 30;
        const sx = v => L + (v - XL) / (XR - XL) * (W - L - R), sy = v => T + (1 - v / YT) * (H - T - B);
        let p = '', d = 'M';
        for (let i = 0; i <= 160; i++) { const v = XL + (XR - XL) * i / 160; d += `${sx(v).toFixed(1)} ${sy(Math.min(f(v), YT + 1)).toFixed(1)}${i < 160 ? 'L' : ''}`; }
        p += `<path d="${d}L${W - R} ${H - B}L${L} ${H - B}Z" fill="color-mix(in srgb,var(--blue) 14%,transparent)"/><path d="${d}" fill="none" stroke="var(--blue)" stroke-width="3.5"/>`;
        p += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="var(--line)"/><text x="${W - R}" y="${H - 8}" text-anchor="end" font-size="13" fill="var(--ink2)">파라미터 →</text><text x="${L + 4}" y="${T + 2}" font-size="13" fill="var(--ink2)">손실</text>`;
        const vis = trail.filter(v => Math.abs(v) <= XR);
        vis.forEach((v, i) => { if (i) { const u = vis[i - 1]; p += `<path d="M${sx(u)} ${sy(f(u)) - 8}Q${(sx(u) + sx(v)) / 2} ${Math.min(sy(f(u)), sy(f(v))) - 34} ${sx(v)} ${sy(f(v)) - 8}" fill="none" stroke="var(--cor)" stroke-width="2" stroke-dasharray="4 4"/>`; } p += `<circle cx="${sx(v)}" cy="${sy(f(v))}" r="4" fill="var(--cor)"/>`; });
        if (Math.abs(x) <= XR) { const g = df(x), ax = sx(x), ay = sy(f(x)) - 30, dir = g > 0 ? -1 : 1, len = Math.min(60, 10 + Math.abs(g) * 14);
          p += `<circle cx="${ax}" cy="${sy(f(x)) - 13}" r="13" fill="var(--yel)" stroke="var(--ink)" stroke-width="3"/>`;
          if (Math.abs(g) > 0.03) p += `<path d="M${ax} ${ay}h${dir * len}" stroke="var(--ink)" stroke-width="3" marker-end="url(#ar22)"/><text x="${ax + dir * len / 2}" y="${ay - 8}" text-anchor="middle" font-size="13" fill="var(--ink)">내리막</text>`; }
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.innerHTML = `<defs><marker id="ar22" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker><clipPath id="cl22"><rect x="0" y="${T - 6}" width="${W}" height="${H - T + 6}"/></clipPath></defs><g clip-path="url(#cl22)">` + p + '</g>';
        el.querySelector('#n22').textContent = trail.length - 1;
        el.querySelector('#l22').textContent = Math.abs(x) <= XR ? f(x).toFixed(2) : '∞';
        el.querySelector('#lro22').textContent = (+LR.value).toFixed(2); el.querySelector('#xo22').textContent = (+X0.value).toFixed(1);
        status();
      };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const step = () => { if (Math.abs(x) > XR) return false; x = x - +LR.value * df(x); trail.push(x); draw(); touch(); const s = status(); return !(s === 'out' || s === 'stop'); };
      const stop = () => { clearInterval(timer); timer = null; el.querySelector('#r22').textContent = '자동 20걸음'; };
      const reset = () => { stop(); x = +X0.value; trail = [x]; draw(); };
      el.querySelector('#s22').addEventListener('click', () => { stop(); step(); });
      el.querySelector('#r22').addEventListener('click', e => {
        if (timer) return stop();
        let k = 0; e.currentTarget.textContent = '멈추기';
        timer = setInterval(() => { if (!el.isConnected || ++k > 20 || !step()) stop(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 30 : 220);
      });
      el.querySelector('#z22').addEventListener('click', reset);
      X0.addEventListener('input', reset);
      LR.addEventListener('input', () => { draw(); });
      el.querySelectorAll('#pre22 button').forEach(b => b.addEventListener('click', () => { LR.value = b.dataset.v; reset(); }));
      api.ro(box, draw);
    }
  },
  concept2: [
    { h: '골짜기가 여러 개라면', html: `<p>실험에서 봤듯이 경사하강법은 <b>가까운 골짜기</b>로 내려갈 뿐, 그게 가장 깊은 곳인지는 몰라요. 실제 신경망의 손실 지형은 파라미터가 수십억 개인 아주 높은 차원이라, 산 모양을 그릴 수조차 없어요.</p>
      <p>그래도 실전에서 잘 되는 이유는 여러 가지예요. 차원이 높으면 완전히 갇히는 골짜기가 드물고, 자료를 조금씩 나눠 보며(배치, 2-3에서 배워요) 생기는 흔들림이 얕은 골짜기를 빠져나오게 돕기도 해요. 학습률을 처음엔 키우고 나중엔 줄이는 일정(스케줄)도 흔히 써요.</p>` }
  ],
  lab2: {
    title: '3D 손실 지형', sub: '파라미터 2개 · 끌어서 돌리고, 지형을 눌러 출발점 고르기',
    lead: '실제 모델은 파라미터가 하나가 아니에요. 두 개만 돼도 손실은 <b>선</b>이 아니라 <b>지형</b>이 돼요. 가로·세로가 두 파라미터, 높이가 손실이에요. 공은 매 걸음 가장 가파른 내리막 쪽으로 움직여요.',
    observe: '출발점에 따라 공이 <b>다른 골짜기</b>로 가죠? 오른쪽 위 넓은 골짜기와 왼쪽 아래 좁은 골짜기 중 어디가 더 깊은지는 공이 알 수 없어요. 학습률을 크게 하면 골짜기 벽을 오가며 지그재그로 흔들려요. 수십억 차원에서도 같은 일이 일어나요. 그래서 실제 학습은 출발점(초기값)과 학습률 일정을 신중하게 정해요.',
    mount(el, api) {
      el.innerHTML = `<div class="labgrid"><div class="fig land" id="land22"></div>
      <div class="ctrls">
        <div class="row" style="gap:22px"><div><div class="bigl">걸음 수</div><div class="big" id="ln22">0</div></div><div><div class="bigl">지금 손실</div><div class="big" id="ll22">-</div></div></div>
        <div class="small" id="lp22" style="font-variant-numeric:tabular-nums"></div>
        <div class="ctl"><label for="llr22">학습률 <output id="llro22"></output></label><input type="range" id="llr22" min="0.05" max="1.6" step="0.05" value="0.3"></div>
        <div class="row" id="lpre22"><button data-s="1.9,-1.9">오른쪽 아래에서</button><button data-s="-0.4,-2.1">가운데 아래에서</button><button data-s="-2.2,1.8">왼쪽 위에서</button></div>
        <div class="row"><button class="btn pri" id="ls22">한 걸음</button><button id="la22">자동 30걸음</button><button id="lz22">처음으로</button></div>
        <div class="row"><button id="lrl22" aria-label="왼쪽으로 돌리기">◀ 돌리기</button><button id="lrr22" aria-label="오른쪽으로 돌리기">돌리기 ▶</button><button id="ltu22" aria-label="위에서 보기">위에서</button></div>
      </div></div>`;
      const LR = el.querySelector('#llr22'); let sx = 1.9, sy = -1.9, timer = null, touched = false;
      const out = st => { el.querySelector('#ln22').textContent = st.path.length - 1; el.querySelector('#ll22').textContent = L ? L(st.x, st.y).toFixed(3) : '-'; el.querySelector('#lp22').textContent = `파라미터 (${st.x.toFixed(2)}, ${st.y.toFixed(2)})`; el.querySelector('#llro22').textContent = (+LR.value).toFixed(2); };
      let L = null;
      const land = window.HG3D && HG3D.landscape(el.querySelector('#land22'), { x0: () => sx, y0: () => sy, lr: () => +LR.value, out, setStart: (x, y) => { sx = Math.max(-2.4, Math.min(2.4, x)); sy = Math.max(-2.4, Math.min(2.4, y)); touch(); } });
      if (!land) { el.innerHTML = '<p class="small">이 기기에서는 3D 그래픽(WebGL)을 쓸 수 없어요. 위의 공 굴리기 실험으로 같은 원리를 볼 수 있어요.</p>'; return; }
      L = land.L; land.reset();
      function touch() { if (!touched) { touched = true; api.reveal(); } }
      const stop = () => { clearInterval(timer); timer = null; el.querySelector('#la22').textContent = '자동 30걸음'; };
      el.querySelector('#ls22').addEventListener('click', () => { stop(); land.step(); touch(); });
      el.querySelector('#la22').addEventListener('click', e => { if (timer) return stop(); let k = 0; e.currentTarget.textContent = '멈추기'; touch(); timer = setInterval(() => { if (!el.isConnected || ++k > 30 || !land.step()) stop(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 20 : 160); });
      el.querySelector('#lz22').addEventListener('click', () => { stop(); land.reset(); });
      LR.addEventListener('input', () => { el.querySelector('#llro22').textContent = (+LR.value).toFixed(2); });
      el.querySelectorAll('#lpre22 button').forEach(b => b.addEventListener('click', () => { stop(); [sx, sy] = b.dataset.s.split(',').map(Number); land.reset(); touch(); }));
      el.querySelector('#lrl22').addEventListener('click', () => land.view(0.35));
      el.querySelector('#lrr22').addEventListener('click', () => land.view(-0.35));
      el.querySelector('#ltu22').addEventListener('click', () => land.tilt(0.5));
    }
  },
  field: {
    title: '거대 모델은 아주 작은 보폭으로, 닻을 내리고 걸어요',
    html: `<p>350억 파라미터 모델에 조직 문서를 가르칠 때 학습률은 <b>0.0002</b>였어요. 이미 똑똑한 모델이라 크게 움직이면 원래 알던 것을 잊어버리기 쉽거든요.</p>
      <p>여기에 <b>닻(앵커)</b>도 달았어요. 학습하면서 모델의 답 분포가 원래 모델에서 너무 멀어지면 손실에 벌점을 더하는 장치예요. 실제 학습 내내 닻 값은 0.004~0.009로 작게 유지됐고, 일반 능력이 잘 지켜졌어요. 보폭(학습률)과 닻, 두 가지로 "새것은 배우되 원래 것은 잊지 않게" 조절한 거예요.</p>`,
    src: 'C-0022, R-0150 (2026-12-10)'
  },
  quiz: [
    { q: '지금 위치에서 기울기가 +2예요. 손실을 줄이려면 파라미터를 어떻게 바꿔야 할까요?', o: ['키운다 (오른쪽으로)', '줄인다 (왼쪽으로)', '그대로 둔다'], a: 1,
      ex: ['기울기가 양수면 오른쪽이 오르막이에요. 그쪽으로 가면 손실이 커져요.', '맞아요. "새 위치 = 지금 − 학습률 × 기울기"이니, 기울기가 양수면 값이 줄어요.', '기울기가 0이 아니니 아직 더 내려갈 곳이 있어요.'] },
    { q: '학습률을 0.02처럼 아주 작게 하면?', o: ['바닥을 지나쳐 튄다', '안정적이지만 아주 느리게 내려간다', '반드시 가장 깊은 골짜기를 찾는다'], a: 1,
      ex: ['튀는 건 학습률이 너무 클 때예요.', '맞아요. 안전하지만 수백 걸음이 걸려요. 시간과 계산이 그만큼 더 들어요.', '학습률이 작아도 가까운 골짜기에 멈출 수 있어요. 출발점이 더 중요해요.'] },
    { q: '오른쪽 끝에서 출발한 공이 얕은 골짜기에서 멈췄어요. 이 골짜기를 뭐라고 부를까요?', o: ['지역 최솟값', '전역 최댓값', '과적합'], a: 0,
      ex: ['맞아요. 주변보다는 낮지만 전체에서 가장 낮은 곳은 아닌 골짜기예요.', '최댓값은 봉우리예요. 공은 골짜기에 있어요.', '과적합은 학습 자료만 외운 상태예요(2-4).'] }
  ],
  summary: ['[[기울기]]는 손실이 오르는 방향을 알려 주므로, 그 반대로 움직이면 손실이 줄어요.', '[[학습률]]이 너무 작으면 느리고, 너무 크면 튕겨요. 거대 모델은 아주 작은 학습률을 써요.', '[[경사하강법]]은 가까운 골짜기로 갈 뿐이라 [[지역 최솟값]]에 멈출 수 있어요. 출발점과 학습률 일정이 중요해요.'],
  more: `<p style="margin-top:10px">파라미터 θ, 손실 L(θ), 학습률 η에 대해 한 걸음은</p>
    <p style="text-align:center;font-size:18px"><code>θ ← θ − η · dL/dθ</code></p>
    <p>이 실험의 손실 곡선은 L(x) = 0.08x⁴ − 0.6x² + 0.3x + 2 이고, 기울기는 L'(x) = 0.32x³ − 1.2x + 0.3 이에요.</p>
    <pre><code>f  = lambda x: 0.08*x**4 - 0.6*x**2 + 0.3*x + 2
df = lambda x: 0.32*x**3 - 1.2*x + 0.3
x, lr = 2.8, 0.15
for step in range(20):
    x = x - lr * df(x)
    print(step + 1, round(x, 3), round(f(x), 3))</code></pre>`
};
