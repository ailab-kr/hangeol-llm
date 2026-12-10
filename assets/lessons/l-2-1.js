/* 2-1 예측과 오차 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-2-1'] = {
  goals: [
    '모델이 내놓는 [[예측]]과 정답의 차이인 [[오차]]를 설명할 수 있다.',
    '오차를 하나의 숫자로 모은 [[손실]]([[평균 제곱 오차]])을 계산할 수 있다.',
    '"학습 = 손실이 가장 작은 [[파라미터]] 찾기"라는 말을 직접 확인한다.'
  ],
  story: {
    html: `<p>담임 선생님이 반 학생 13명의 <b>공부 시간</b>과 <b>시험 점수</b>를 표로 정리했어요. 다음 학기에 "4시간 공부하면 몇 점쯤 나올까?"를 미리 말해 주고 싶대요.</p>
    <p style="margin:0">점들 사이로 자를 하나 대고 선을 그으면 될 것 같은데, <b>어떤 선이 제일 좋은 선</b>일까요? 사람마다 다르게 그을 텐데, 누구 선이 더 나은지 숫자로 정할 수 있어야 해요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M30 140H196M30 140V24" stroke="#14171f" stroke-width="3"/>${[[45,120],[60,112],[72,116],[84,100],[100,98],[112,86],[124,90],[140,80],[152,66],[164,70],[180,52]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#1f3bd6"/>`).join('')}<rect x="26" y="112" width="172" height="12" rx="3" transform="rotate(-21 112 118)" fill="#ffc933" stroke="#14171f" stroke-width="2.5"/></svg>`
  },
  concept: [
    { h: '모델은 예측하는 함수예요', html: `<p>"공부 시간을 넣으면 점수를 내놓는 규칙"을 <b>모델</b>이라고 불러요. 가장 단순한 모델은 직선이에요.</p>
      <p class="eq">예측 점수 = 기울기 × 공부 시간 + 절편</p>
      <p>여기서 <b>기울기</b>와 <b>절편</b>은 우리가 정해야 하는 숫자, 즉 [[파라미터]]예요. 기울기 6이면 "1시간 더 공부하면 6점 오른다"는 뜻이죠. 지금 ChatGPT 같은 거대 모델도 원리는 같아요. 다만 파라미터가 2개가 아니라 수십억 개일 뿐이에요.</p>` },
    { h: '오차와 손실: 틀린 정도를 숫자로', html: `<p>어떤 학생의 실제 점수가 62점인데 직선이 58점이라고 예측했다면 [[오차]]는 4점이에요. 학생 13명 모두의 오차를 하나로 모아야 "이 직선이 얼마나 틀렸나"를 비교할 수 있어요.</p>
      <p>그냥 더하면 +4와 −4가 서로 지워져 버려요. 그래서 <b>오차를 제곱해서 평균</b>을 냅니다. 이것이 [[평균 제곱 오차]], 줄여서 MSE이고, 이렇게 틀린 정도를 모은 숫자를 [[손실]]이라고 불러요. 제곱을 하면 큰 실수(오차 10 → 100)가 작은 실수(오차 2 → 4)보다 훨씬 크게 벌을 받아요.</p>` }
  ],
  lab: {
    title: '가장 좋은 직선 찾기', sub: '단순화한 예시 자료 · 13명',
    predict: { q: '점들을 가장 잘 지나는 직선의 기울기(1시간 더 공부할 때 오르는 점수)는 대략 얼마일까요?', o: ['약 2점', '약 6점', '약 12점'] },
    observe: `가장 좋은 기울기는 <b>약 6점</b>이에요. 슬라이더로 손실이 가장 작아지는 곳을 찾았다면, 방금 여러분이 한 일이 바로 <b>학습</b>이에요. 노란 네모의 넓이 평균이 손실이고, 네모가 작아질수록 좋은 직선입니다. 기계는 이 일을 손 대신 계산으로 해요. 그 방법이 다음 레슨의 [[경사하강법]]입니다.`,
    mount(el, api) {
      const X = [1, 2, 2.5, 3, 4, 4.5, 5, 6, 6.5, 7, 8, 9, 9.5], Y = [33, 43, 39, 49, 50, 58, 57, 62, 71, 69, 78, 82, 90];
      const n = X.length, mx = X.reduce((a, b) => a + b) / n, my = Y.reduce((a, b) => a + b) / n;
      const BA = X.reduce((s, x, i) => s + (x - mx) * (Y[i] - my), 0) / X.reduce((s, x) => s + (x - mx) ** 2, 0), BB = my - BA * mx;
      const mse = (a, b) => X.reduce((s, x, i) => s + (Y[i] - (a * x + b)) ** 2, 0) / n, best = mse(BA, BB);
      el.innerHTML = `<div class="labgrid"><div class="fig plot" id="p21"><svg role="img" aria-label="공부 시간과 점수 산점도와 직선"></svg></div>
      <div class="ctrls"><div><div class="bigl">손실 (평균 제곱 오차)</div><div class="big" id="m21">-</div><div class="small" id="g21"></div></div>
      <div class="bar21" style="height:12px;border-radius:999px;background:var(--bg3);overflow:hidden"><i id="b21" style="display:block;height:100%;background:var(--cor);width:50%;transition:width .15s"></i></div>
      <div class="ctl"><label for="a21">기울기 <output id="ao21"></output></label><input type="range" id="a21" min="0" max="12" step="0.1" value="2"></div>
      <div class="ctl"><label for="b21i">절편 <output id="bo21"></output></label><input type="range" id="b21i" min="0" max="70" step="1" value="50"></div>
      <div class="row"><button id="sq21" aria-pressed="true">오차 네모 숨기기</button><button id="best21">정답 직선 보기</button></div></div></div>`;
      const box = el.querySelector('#p21'), svg = box.querySelector('svg'), A = el.querySelector('#a21'), B = el.querySelector('#b21i');
      let showSq = true, touched = false;
      const draw2 = () => {
        const W = box.clientWidth, H = box.clientHeight, L = 44, R = 14, T = 14, Bm = 38;
        const sx = x => L + x / 10 * (W - L - R), sy = y => T + (1 - y / 100) * (H - T - Bm), a = +A.value, b = +B.value, uy = (H - T - Bm) / 100;
        let g = '', d = '';
        for (let y = 0; y <= 100; y += 20) g += `<line x1="${L}" x2="${W - R}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(y) + 5}" text-anchor="end" font-size="13" fill="var(--ink2)">${y}</text>`;
        for (let x = 0; x <= 10; x += W < 520 ? 5 : 2) g += `<text x="${sx(x)}" y="${H - Bm + 20}" text-anchor="middle" font-size="13" fill="var(--ink2)">${x}</text>`;
        g += `<text x="${W - R}" y="${H - 4}" text-anchor="end" font-size="13" fill="var(--ink2)">공부 시간(시간) →</text><text x="${L + 6}" y="${T + 14}" font-size="13" fill="var(--ink2)">점수</text>`;
        X.forEach((x, i) => { const p = a * x + b, px = Math.abs(Y[i] - p) * uy; if (showSq) d += `<rect x="${sx(x)}" y="${sy(Math.max(Y[i], p))}" width="${px}" height="${px}" fill="var(--yel)" opacity=".4"/>`; });
        X.forEach((x, i) => { const p = a * x + b; d += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${sy(Y[i])}" y2="${sy(p)}" stroke="var(--cor)" stroke-width="2"/>`; });
        d += `<line x1="${sx(0)}" y1="${sy(b)}" x2="${sx(10)}" y2="${sy(a * 10 + b)}" stroke="var(--blue)" stroke-width="4" stroke-linecap="round"/>`;
        X.forEach((x, i) => d += `<circle cx="${sx(x)}" cy="${sy(Y[i])}" r="6" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`);
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.innerHTML = g + `<defs><clipPath id="c21"><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - Bm}"/></clipPath></defs><g clip-path="url(#c21)">${d}</g>`;
        const m = mse(a, b);
        el.querySelector('#m21').textContent = m.toFixed(1);
        el.querySelector('#g21').textContent = m - best < 0.6 ? '거의 최고의 직선이에요!' : `가장 좋은 직선보다 ${(m - best).toFixed(1)} 더 커요`;
        el.querySelector('#b21').style.width = Math.min(100, Math.sqrt(m) / Math.sqrt(1200) * 100) + '%';
        el.querySelector('#ao21').textContent = a.toFixed(1) + '점/시간'; el.querySelector('#bo21').textContent = b + '점';
      };
      const inp = () => { draw2(); if (!touched) { touched = true; api.reveal(); } };
      A.addEventListener('input', inp); B.addEventListener('input', inp);
      el.querySelector('#sq21').addEventListener('click', e => { showSq = !showSq; e.currentTarget.textContent = showSq ? '오차 네모 숨기기' : '오차 네모 보기'; e.currentTarget.setAttribute('aria-pressed', showSq); draw2(); });
      el.querySelector('#best21').addEventListener('click', () => {
        const a0 = +A.value, b0 = +B.value, t0 = performance.now(), dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 700;
        const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3; A.value = a0 + (BA - a0) * e; B.value = Math.round(b0 + (BB - b0) * e); draw2(); if (k < 1 && el.isConnected) requestAnimationFrame(step); else { A.value = BA.toFixed(1); B.value = Math.round(BB); draw2(); } };
        requestAnimationFrame(step); if (!touched) { touched = true; api.reveal(); }
      });
      api.ro(box, draw2);
    }
  },
  concept2: [
    { h: '학습이란, 손실이 가장 작은 파라미터를 찾는 일', html: `<p>방금 실험을 정리하면 이래요.</p>
      <ol><li>모델의 모양을 정한다 (여기서는 직선).</li><li>파라미터(기울기, 절편)를 아무렇게나 정한다.</li><li>손실을 잰다.</li><li>손실이 줄어드는 쪽으로 파라미터를 고친다. 3~4를 반복한다.</li></ol>
      <p>거대 언어 모델의 학습도 이 네 줄과 같아요. 다른 점은 파라미터 수, 자료의 양, 그리고 "어느 쪽으로 고칠지"를 자동으로 알아내는 방법이에요.</p>` }
  ],
  field: {
    title: '손실이 낮다고 기억한 건 아니에요',
    html: `<p>실제로 350억 파라미터 언어 모델에게 같은 문서들을 두 가지 방식의 문제로 공부시켰어요. 학습이 끝났을 때 손실은 한쪽이 <b>1.23</b>, 다른 쪽이 <b>0.37</b>이었어요.</p>
      <p>0.37 쪽이 훨씬 잘 배운 걸까요? 그렇게 단정할 수 없었어요. 그쪽 문제는 답이 짧고 형식이 정해져 있어서 원래 맞히기 쉬웠거든요. 손실은 "<b>그 자료</b>를 얼마나 잘 맞히나"일 뿐이에요. 새 질문에도 답할 수 있는지는 따로 시험해야 해요. 그 방법은 레벨 6에서 배워요.</p>`,
    src: 'R-0150 (2026-12-10)'
  },
  quiz: [
    { q: '오차를 그냥 더하지 않고 제곱해서 평균 내는 이유로 가장 알맞은 것은?', o: ['계산이 더 빨라서', '+와 −가 서로 지워지지 않고, 큰 실수에 더 큰 벌을 주려고', '점수를 크게 보이게 하려고'], a: 1,
      ex: ['제곱은 오히려 계산이 하나 더 늘어요. 이유는 다른 데 있어요.', '맞아요. +4와 −4를 그냥 더하면 0이 되어 "안 틀린 것"처럼 보여요. 제곱하면 모두 양수가 되고, 큰 오차일수록 훨씬 커져요.', '점수의 크기는 중요하지 않아요. 비교가 공정해지는 게 목적이에요.'] },
    { q: '학습 자료에서 손실이 0이 되었어요. 무엇을 확실히 말할 수 있을까요?', o: ['학습 자료는 모두 정확히 맞힌다', '처음 보는 문제도 반드시 맞힌다', '모델이 고장 났다'], a: 0,
      ex: ['맞아요. 다만 그것뿐이에요. 자료를 통째로 외웠을 수도 있어요(과적합, 2-4에서 배워요).', '처음 보는 문제는 따로 시험해야 알 수 있어요. 현장 노하우의 사례처럼요.', '고장은 아니에요. 다만 너무 완벽하면 외웠는지 의심해 봐야 해요.'] },
    { q: '직선 모델에서 "학습으로 정해지는 숫자(파라미터)"는?', o: ['공부 시간과 시험 점수', '기울기와 절편', '학생 수'], a: 1,
      ex: ['공부 시간과 점수는 주어진 자료예요. 모델이 바꿀 수 없어요.', '맞아요. 슬라이더로 바꾼 두 숫자가 파라미터예요.', '학생 수는 자료의 크기예요.'] }
  ],
  summary: ['모델은 입력을 받아 예측을 내는 함수이고, 그 안의 숫자가 [[파라미터]]예요.', '[[오차]]를 제곱해 평균 낸 [[평균 제곱 오차]]가 대표적인 [[손실]]이에요.', '학습은 손실이 가장 작아지는 파라미터를 찾는 과정이에요. 하지만 손실이 낮다고 새 문제를 잘 푸는 건 아니에요.'],
  more: `<p style="margin-top:10px">n개의 자료 (x<sub>i</sub>, y<sub>i</sub>)에 대해 직선 ŷ = a·x + b의 손실은</p>
    <p style="text-align:center;font-size:18px"><code>MSE(a, b) = (1/n) · Σ (y<sub>i</sub> − (a·x<sub>i</sub> + b))²</code></p>
    <p>파이썬으로 직접 계산해 볼 수 있어요.</p>
    <pre><code>import numpy as np
x = np.array([1, 2, 2.5, 3, 4, 4.5, 5, 6, 6.5, 7, 8, 9, 9.5])
y = np.array([33, 43, 39, 49, 50, 58, 57, 62, 71, 69, 78, 82, 90])
def mse(a, b):
    return np.mean((y - (a * x + b)) ** 2)
a, b = np.polyfit(x, y, 1)   # 손실이 가장 작은 직선
print(round(a, 2), round(b, 2), round(mse(a, b), 1))</code></pre>`
};
