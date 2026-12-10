/* 1-2 기울기: 얼마나 가파른가 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-1-2'] = {
  goals: [
    '[[기울기]]를 "가로로 조금 갈 때 세로로 얼마나 변하나"로 계산할 수 있다.',
    '곡선 위 한 점의 기울기를 두 점을 점점 가깝게 해서 구하는 과정을 설명할 수 있다.',
    '기울기의 부호(+, −, 0)를 보고 오르막·내리막·꼭대기를 구별할 수 있다.'
  ],
  story: {
    html: `<p>자전거로 언덕길을 오르다 보면 "경사 10%" 표지판을 볼 때가 있어요. 가로로 100m 가는 동안 높이가 10m 오른다는 뜻이에요.</p>
    <p style="margin:0">같은 언덕이라도 어떤 곳은 숨이 차게 가파르고, 꼭대기 근처는 거의 평평해요. <b>지금 이 자리가 얼마나 가파른지</b>를 숫자 하나로 말할 수 있을까요? 그 숫자가 기울기예요. 그리고 기계가 배우는 방향도 이 숫자가 알려 줘요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#dfe6ff"/><path d="M0 150C50 150 80 60 130 50S200 90 220 100V170H0Z" fill="#00a06b"/><path d="M0 150C50 150 80 60 130 50S200 90 220 100" fill="none" stroke="#14171f" stroke-width="3"/><circle cx="84" cy="96" r="9" fill="#ffc933" stroke="#14171f" stroke-width="3"/><rect x="146" y="12" width="58" height="34" rx="5" fill="#ffc933" stroke="#14171f" stroke-width="3"/><path d="M154 38l40-18v18z" fill="#14171f"/><path d="M175 46v26" stroke="#14171f" stroke-width="4"/><text x="152" y="30" font-size="12" font-weight="700" fill="#14171f">10%</text></svg>`
  },
  concept: [
    { h: '기울기 = 세로 변화 ÷ 가로 변화', html: `<p>두 지점 사이에서 가로로 움직인 거리를 <b>Δx</b>(델타 엑스), 그동안 세로로 변한 높이를 <b>Δy</b>라고 써요. Δ는 "변화량"이라는 뜻의 기호예요.</p>
      <p class="eq">기울기 = Δy ÷ Δx = (세로 변화) ÷ (가로 변화)</p>
      <p>"경사 10%"는 10 ÷ 100 = 0.1이에요. 지난 레슨의 직선 y = 2x + 1은 x가 1 늘 때 y가 2 늘었으니 기울기가 2예요. 직선은 어디서 재도 기울기가 같아요.</p>
      <p>부호도 뜻이 있어요. 오른쪽으로 갈 때 높아지면 <b>양수(+)</b>, 낮아지면 <b>음수(−)</b>, 평평하면 <b>0</b>이에요.</p>` },
    { h: '곡선은 자리마다 기울기가 달라요', html: `<p>언덕 같은 곡선은 자리마다 가파른 정도가 달라요. 그래서 "이 점에서의 기울기"를 구하려면 꾀가 필요해요.</p>
      <ol><li>재고 싶은 점과, 오른쪽으로 Δx만큼 떨어진 점을 하나 더 잡아요.</li><li>두 점을 잇는 직선(할선)의 기울기 Δy ÷ Δx를 계산해요.</li><li>Δx를 점점 줄여요. 두 점이 거의 붙으면 할선은 곡선에 살짝 닿는 직선, <b>접선</b>이 돼요.</li></ol>
      <p>이 접선의 기울기가 그 점에서의 <b>순간 기울기</b>예요. "아주 조금 움직이면 얼마나 변하나"를 잰 값이죠. 아래 돋보기로 직접 줄여 봐요.</p>` }
  ],
  lab: {
    title: '기울기 돋보기', sub: '곡선 y = x³/12 − x + 2 · 점을 끌거나 슬라이더로 움직여요',
    predict: { q: '곡선의 봉우리 꼭대기에서 기울기는 얼마일까요?', o: ['가장 큰 양수', '0', '가장 큰 음수'] },
    observe: `Δx를 줄일수록 빨간 할선이 점선 접선에 딱 붙고, 기울기 값이 한 숫자로 모여요. 그게 그 점의 순간 기울기예요. 봉우리(x = −2)와 골짜기(x = 2)에서는 기울기가 <b>0</b>이에요. 꼭대기와 바닥은 평평하거든요. 그 왼쪽과 오른쪽에서 부호가 바뀌는 것도 봤나요? 이 성질 덕분에 기계는 "기울기가 0이 되는 골짜기"를 찾아 내려가요. 그게 <a href="#l-2-2">2-2 경사하강법</a>이에요.`,
    mount(el, api) {
      const f = x => x ** 3 / 12 - x + 2, df = x => x * x / 4 - 1;
      const XL = -4.6, XR = 4.6, YB = -0.4, YT = 5.6, DX = [1, 0.5, 0.2, 0.1, 0.01];
      el.innerHTML = `<div class="labgrid"><div class="fig plot" id="p12"><svg role="img" aria-label="곡선과 할선, 접선 그래프"></svg></div>
      <div class="ctrls">
        <div><div class="bigl" id="kl12">할선 기울기 (Δy ÷ Δx)</div><div class="big" id="k12">-</div><div class="small" id="sg12" aria-live="polite" style="font-weight:600;min-height:1.6em"></div></div>
        <div class="small" id="cal12" style="font-family:var(--mono)"></div>
        <div class="ctl"><label for="x12">점의 위치 x <output id="xo12"></output></label><input type="range" id="x12" min="-3.5" max="3.5" step="0.1" value="-3"></div>
        <div class="ctl"><label for="d12">Δx 줄이기 (두 점 사이 거리) → <output id="do12"></output></label><input type="range" id="d12" min="0" max="4" step="1" value="0" aria-valuetext="1"></div>
        <div class="row"><button id="tg12" aria-pressed="true">접선 숨기기</button><button id="z12" aria-pressed="false">기울기 0인 곳 표시</button></div>
      </div></div>`;
      const box = el.querySelector('#p12'), svg = box.querySelector('svg'), X = el.querySelector('#x12'), D = el.querySelector('#d12');
      let showTan = true, showZero = false, touched = false, drag = false, geo = null;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const sgn = v => (v <= -0.005 ? '−' : '') + Math.abs(v).toFixed(2);
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight, L = 34, R = 14, T = 14, B = 30;
        const sx = v => L + (v - XL) / (XR - XL) * (W - L - R), sy = v => T + (YT - v) / (YT - YB) * (H - T - B);
        geo = { L, R, W, ix: px => XL + (px - L) / (W - L - R) * (XR - XL) };
        const x = +X.value, h = DX[+D.value], x2 = x + h, m = (f(x2) - f(x)) / h, t = df(x);
        let g = '', d = '';
        for (let y = 0; y <= 5; y++) g += `<line x1="${L}" x2="${W - R}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(y) + 5}" text-anchor="end" font-size="13" fill="var(--ink2)">${y}</text>`;
        for (let v = -4; v <= 4; v += W < 520 ? 2 : 1) g += `<text x="${sx(v)}" y="${H - B + 20}" text-anchor="middle" font-size="13" fill="var(--ink2)">${v < 0 ? '−' + (-v) : v}</text>`;
        g += `<text x="${W - R}" y="${H - 4}" text-anchor="end" font-size="13" fill="var(--ink2)">x →</text>`;
        let p = 'M'; for (let i = 0; i <= 160; i++) { const v = XL + (XR - XL) * i / 160; p += `${sx(v).toFixed(1)} ${sy(f(v)).toFixed(1)}${i < 160 ? 'L' : ''}`; }
        d += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="3.5"/>`;
        if (showZero) [[-2, '봉우리'], [2, '골짜기']].forEach(([z, n]) => { d += `<line x1="${sx(z - 1)}" x2="${sx(z + 1)}" y1="${sy(f(z))}" y2="${sy(f(z))}" stroke="var(--ok)" stroke-width="3"/><circle cx="${sx(z)}" cy="${sy(f(z))}" r="6" fill="var(--ok)"/><text x="${sx(z)}" y="${sy(f(z)) + (z < 0 ? -14 : 24)}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ok)">${n} · 기울기 0</text>`; });
        const line = (k, c, w, dash) => `<line x1="${sx(XL)}" y1="${sy(f(x) + k * (XL - x))}" x2="${sx(XR)}" y2="${sy(f(x) + k * (XR - x))}" stroke="${c}" stroke-width="${w}"${dash ? ' stroke-dasharray="7 6"' : ''}/>`;
        if (showTan) d += line(t, 'var(--ink)', 2, true);
        d += line(m, 'var(--cor)', 3);
        if (sx(x2) - sx(x) > 26) d += `<path d="M${sx(x)} ${sy(f(x))}H${sx(x2)}V${sy(f(x2))}" fill="none" stroke="var(--ink2)" stroke-width="2"/><text x="${(sx(x) + sx(x2)) / 2}" y="${sy(f(x)) + (f(x2) > f(x) ? 18 : -8)}" text-anchor="middle" font-size="13" fill="var(--ink2)">Δx</text><text x="${sx(x2) + 6}" y="${(sy(f(x)) + sy(f(x2))) / 2 + 4}" font-size="13" fill="var(--ink2)">Δy</text>`;
        d += `<circle cx="${sx(x2)}" cy="${sy(f(x2))}" r="5" fill="var(--cor)"/>`;
        d += `<circle class="hd12" cx="${sx(x)}" cy="${sy(f(x))}" r="22" fill="transparent" style="cursor:grab;touch-action:none"/><circle cx="${sx(x)}" cy="${sy(f(x))}" r="10" fill="var(--yel)" stroke="var(--ink)" stroke-width="3" pointer-events="none"/>`;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.innerHTML = g + `<defs><clipPath id="c12"><rect x="${L}" y="${T - 4}" width="${W - L - R}" height="${H - T - B + 8}"/></clipPath></defs><g clip-path="url(#c12)">${d}</g>`;
        const k = el.querySelector('#k12'), s = el.querySelector('#sg12'), col = Math.abs(m) < 0.05 ? 'var(--ok)' : m > 0 ? 'var(--cor)' : 'var(--blue)';
        k.textContent = sgn(m); k.style.color = col; s.style.color = col;
        s.textContent = Math.abs(m) < 0.05 ? '평평해요. 기울기 ≈ 0 (봉우리나 골짜기)' : m > 0 ? '+ 오르막: 오른쪽으로 가면 높아져요' : '− 내리막: 오른쪽으로 가면 낮아져요';
        el.querySelector('#cal12').textContent = `Δy ÷ Δx = (${sgn(f(x2))} − ${sgn(f(x))}) ÷ ${h} = ${sgn(m)}` + (showTan ? ` · 접선 기울기 ${sgn(t)}` : '');
        el.querySelector('#xo12').textContent = sgn(x).replace(/0$/, '');
        el.querySelector('#do12').textContent = h; D.setAttribute('aria-valuetext', String(h));
      };
      X.addEventListener('input', () => { draw(); touch(); });
      D.addEventListener('input', () => { draw(); touch(); });
      const setFromPointer = e => { const r = svg.getBoundingClientRect(), v = geo.ix(e.clientX - r.left); X.value = Math.max(-3.5, Math.min(3.5, Math.round(v * 10) / 10)); draw(); touch(); };
      svg.addEventListener('pointerdown', e => { if (!e.target.closest('.hd12')) return; drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
      svg.addEventListener('pointermove', e => { if (drag) setFromPointer(e); });
      const end = () => { drag = false; };
      svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
      el.querySelector('#tg12').addEventListener('click', e => { showTan = !showTan; e.currentTarget.textContent = showTan ? '접선 숨기기' : '접선 보기'; e.currentTarget.setAttribute('aria-pressed', showTan); draw(); touch(); });
      el.querySelector('#z12').addEventListener('click', e => { showZero = !showZero; e.currentTarget.textContent = showZero ? '기울기 0인 곳 숨기기' : '기울기 0인 곳 표시'; e.currentTarget.setAttribute('aria-pressed', showZero); draw(); touch(); });
      api.ro(box, draw);
    }
  },
  concept2: [
    { h: '기울기가 0인 곳', html: `<p>봉우리 꼭대기와 골짜기 바닥에서는 접선이 수평이라 기울기가 0이에요. 그리고 그 양쪽에서 부호가 바뀌어요. 골짜기라면 왼쪽은 내리막(−), 오른쪽은 오르막(+)이에요.</p>
      <p>이게 왜 중요할까요? 레벨 2에서 기계가 배울 때는 "얼마나 틀렸나"(손실)를 곡선으로 그려요. 우리가 찾는 건 손실이 가장 작은 <b>골짜기</b>예요. 그런데 기울기만 알면 길을 찾을 수 있어요.</p>
      <ul><li>기울기가 <b>+</b>면 오른쪽이 오르막이니 <b>왼쪽</b>으로.</li><li>기울기가 <b>−</b>면 <b>오른쪽</b>으로.</li><li>기울기가 <b>0</b>에 가까우면 바닥 근처이니 거의 멈춰요.</li></ul>
      <p>이 규칙 하나로 공을 굴려 골짜기를 찾는 방법이 <a href="#l-2-2">2-2 경사하강법</a>이에요. 단, 0인 곳이 봉우리일 수도, 가장 깊지 않은 골짜기일 수도 있다는 점은 그때 다시 만나요.</p>` }
  ],
  field: {
    title: '기울기는 방향을, 학습률은 보폭을 정해요',
    html: `<p>실제 언어 모델을 학습시킬 때도 컴퓨터가 하는 일은 이 레슨과 같아요. 숫자(파라미터) 하나하나에 대해 "이 숫자를 아주 조금 바꾸면 틀린 정도가 얼마나 변하나", 곧 기울기를 계산해요. 다만 숫자가 수십억 개라 기울기도 수십억 개예요.</p>
      <p>기울기는 <b>방향</b>만 알려 줘요. 얼마나 크게 움직일지는 따로 정해요. 우리 팀이 350억 파라미터 모델에 문서를 가르칠 때 쓴 보폭(학습률)은 <b>0.0002</b>(2e-4)였어요. 기울기의 1만분의 2만큼만 움직인 거예요. 이미 많이 아는 모델이라 크게 움직이면 원래 알던 것을 잊기 쉽거든요.</p>`,
    src: 'C-0022 (2026-12-10)'
  },
  quiz: [
    { q: '직선 y = 3x − 1의 기울기는?', o: ['−1', '3', '2'], a: 1,
      ex: ['−1은 x = 0일 때의 y 값(절편)이에요. 직선이 세로축과 만나는 높이죠.', '맞아요. x가 1 늘 때마다 y가 3씩 늘어요.', 'x = 1일 때 y = 2이긴 하지만, 기울기는 "x가 1 늘 때 y가 얼마나 느나"예요.'] },
    { q: '할선의 Δx를 0에 아주 가깝게 줄이면 어떻게 될까요?', o: ['할선이 접선에 가까워지고, 기울기 값이 한 숫자로 모인다', '기울기가 언제나 0이 된다', '기울기가 끝없이 커진다'], a: 0,
      ex: ['맞아요. 그 숫자가 그 점에서의 순간 기울기예요.', 'Δy도 함께 작아져서 나눗셈 값은 0이 아니라 그 점의 기울기로 모여요. 0이 되는 건 봉우리·골짜기처럼 평평한 곳뿐이에요.', 'Δx가 작아지면 Δy도 같이 작아져요. 그래서 값이 폭발하지 않고 한 숫자로 모여요.'] },
    { q: '어떤 점에서 기울기가 −1.5예요. 오른쪽으로 아주 조금 가면 높이는?', o: ['높아진다', '낮아진다', '그대로다'], a: 1,
      ex: ['오른쪽으로 가서 높아지는 건 기울기가 양수일 때예요.', '맞아요. 음수 기울기는 내리막이에요. 오른쪽으로 0.1 가면 약 0.15 낮아져요.', '그대로인 건 기울기가 0일 때예요.'] }
  ],
  summary: ['[[기울기]] = 세로 변화 ÷ 가로 변화예요. 양수면 오르막, 음수면 내리막, 0이면 평평해요.', '곡선 위 한 점의 기울기는 두 점 사이 거리 Δx를 0에 가깝게 줄여 접선의 기울기로 구해요.', '봉우리와 골짜기에서는 기울기가 0이에요. 기계는 기울기를 보고 골짜기 쪽으로 움직이며 배워요.'],
  more: `<p style="margin-top:10px">점 x에서의 순간 기울기(미분, 도함수)는</p>
    <p style="text-align:center;font-size:18px"><code>f′(x) = lim<sub>Δx→0</sub> (f(x + Δx) − f(x)) / Δx</code></p>
    <p>이 실험의 곡선 f(x) = x³/12 − x + 2를 넣어 정리하면 할선 기울기는 x²/4 + x·Δx/4 + Δx²/12 − 1 이고, Δx → 0이면 <code>f′(x) = x²/4 − 1</code>이에요. f′(x) = 0을 풀면 x = −2(봉우리, 높이 약 3.33)와 x = 2(골짜기, 높이 약 0.67)가 나와요.</p>
    <pre><code>f = lambda x: x**3 / 12 - x + 2
x = 1.0
for dx in [1, 0.5, 0.2, 0.1, 0.01, 0.001]:
    print(dx, (f(x + dx) - f(x)) / dx)   # -0.5에 가까워진다
print("정확한 값:", x**2 / 4 - 1)</code></pre>`
};
