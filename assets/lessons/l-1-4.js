/* 1-4 로그와 지수: 아주 큰 수 다루기 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-1-4'] = {
  goals: [
    '확률을 여러 번 곱하면 왜 금방 0에 가까워지는지 설명할 수 있다.',
    '로그가 곱셈을 덧셈으로 바꿔 아주 작은 수도 다루기 쉽게 만든다는 것을 직접 확인한다.',
    '−log p를 "놀람"으로 읽고, 언어 모델의 [[손실]]에 로그가 쓰이는 이유를 말할 수 있다.'
  ],
  story: {
    html: `<p>동전을 던져 앞면이 나올 확률은 0.5예요. 두 번 연속 앞면은 0.5 × 0.5 = 0.25. 열 번 연속이면 약 <b>0.001</b>, 천 번에 한 번꼴이에요.</p>
    <p style="margin:0">그럼 쉰 번 연속은요? 약 <b>0.000000000000001</b>. 0이 열네 개나 붙어요. 챗봇이 문장 하나를 만들 때도 똑같은 일이 생겨요. 단어마다 확률이 있고, 문장 전체의 확률은 그 확률들을 <b>모두 곱한 값</b>이거든요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/>${[0, 1, 2, 3].map(i => `<circle cx="${42 + i * 46}" cy="58" r="18" fill="#ffc933" stroke="#14171f" stroke-width="3"/><text x="${42 + i * 46}" y="64" text-anchor="middle" font-size="16" font-weight="700" fill="#14171f">½</text>`).join('')}${[0, 1, 2].map(i => `<text x="${65 + i * 46}" y="63" text-anchor="middle" font-size="16" font-weight="700" fill="#14171f">×</text>`).join('')}<path d="M30 104H190" stroke="#c4cbe0" stroke-width="10" stroke-linecap="round"/><path d="M30 104H44" stroke="#1f3bd6" stroke-width="10" stroke-linecap="round"/><text x="110" y="140" text-anchor="middle" font-size="20" font-weight="700" fill="#e2412f">0.0000…</text></svg>`
  },
  concept: [
    { h: '1보다 작은 수는 곱할수록 작아져요', html: `<p>확률은 언제나 0과 1 사이예요. 1보다 작은 수를 곱하면 값이 줄어들어요. 0.5를 10번 곱하면 약 0.001, 20번이면 약 0.000001, 30번이면 약 0.000000001이에요.</p>
      <p>문제는 컴퓨터예요. 컴퓨터는 숫자 하나를 정해진 칸(비트)에 저장해요. 그래서 너무 작은 수는 표현하지 못하고 그냥 <b>0</b>으로 바꿔 버려요. 이것을 <b>언더플로</b>(underflow)라고 불러요. 긴 글의 확률을 곱하다 보면 금방 이 벽에 부딪혀요.</p>` },
    { h: '지수와 로그는 짝꿍이에요', html: `<p><b>지수</b>는 "몇 번 곱했나"예요. 10³ = 10 × 10 × 10 = 1000이죠. 작은 수도 지수로 적을 수 있어요. 0.001 = 10⁻³이에요.</p>
      <p><b>로그</b>는 그 반대 질문이에요. "1000은 10을 몇 번 곱한 수일까?" 답은 3이고, log₁₀ 1000 = 3이라고 적어요. 같은 방식으로 log₁₀ 0.001 = −3이에요. 쉽게 말해 로그는 <b>자릿수를 세는 도구</b>예요.</p>
      <p class="eq">log(가 × 나) = log 가 + log 나</p>
      <p>로그의 가장 중요한 성질이에요. 곱셈이 덧셈으로 바뀌어요. 예를 들어 0.01 × 0.001 = 0.00001인데, 로그로 보면 (−2) + (−3) = −5예요. 0이 잔뜩 붙은 수 대신 −5처럼 평범한 숫자만 더하면 돼요.</p>` }
  ],
  lab: {
    title: '확률 곱하기와 로그 눈금', sub: '단순화한 예시 · 모든 단어의 확률이 같다고 가정',
    predict: { q: '확률이 0.5인 단어 40개의 확률을 모두 곱하면 대략 얼마일까요?', o: ['0.5 근처', '0.01 근처', '0.000000000001보다 작다'] },
    observe: `0.5를 40번 곱하면 약 <b>9 × 10⁻¹³</b>, 0.000000000001보다도 작아요. 위쪽 <b>보통 눈금</b> 막대는 단어 몇 개 만에 사라지고, 점들이 모두 0에 뭉쳐요. 아래 <b>로그 눈금</b>에서는 단어가 하나 늘 때마다 점이 <b>같은 간격</b>으로 한 칸씩 움직여요. 곱셈이 덧셈이 된 거예요. 확률 0.05로 60단어를 만들면 컴퓨터가 흔히 쓰는 32비트 소수로도 0이 되지만, 로그 합 −78은 아무 문제없이 적을 수 있어요.`,
    mount(el, api) {
      const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
      const sup = k => String(k).replace(/./g, c => SUP[c] || c);
      const F16 = Math.log10(5.96e-8), F32 = Math.log10(1.4e-45), LMIN = -80;
      const fmt = l => { if (l >= -4) return String(+(10 ** l).toPrecision(3)); let k = Math.floor(l), m = 10 ** (l - k); if (m >= 9.95) { m = 1; k++; } return `${m.toFixed(1)} × 10${sup(k)}`; };
      el.innerHTML = `<div class="labgrid"><div>
        <div class="fig" id="s14" style="min-height:214px;background:var(--bg2);border-radius:12px"><svg role="img" aria-label="곱한 확률을 보통 눈금과 로그 눈금에 나타낸 그림"></svg></div>
        <div class="fig" id="c14" style="min-height:200px;background:var(--bg2);border-radius:12px;margin-top:12px"><svg role="img" aria-label="확률에 따른 놀람 −ln p 곡선"></svg></div></div>
      <div class="ctrls">
        <div><div class="bigl">모두 곱한 확률 (문장 전체)</div><div class="big" id="p14" style="font-size:clamp(30px,4.4vw,40px)">-</div><div class="small" id="z14"></div></div>
        <div id="f14" class="small" aria-live="polite" style="min-height:1.6em;font-weight:600"></div>
        <div class="row" style="gap:22px"><div><div class="bigl">로그(밑 10)를 더하면</div><div id="l14" style="font-size:28px;font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums">-</div></div><div><div class="bigl">단어 하나의 놀람</div><div id="u14" style="font-size:28px;font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums">-</div></div></div>
        <div class="small" id="e14" style="font-family:var(--mono)"></div>
        <div class="ctl"><label for="n14">단어 수 <output id="no14"></output></label><input type="range" id="n14" min="1" max="60" step="1" value="5"></div>
        <div class="ctl"><label for="q14">단어마다 확률 p <output id="qo14"></output></label><input type="range" id="q14" min="0.05" max="0.9" step="0.05" value="0.5"></div>
        <div class="row" id="pre14"><button data-n="40" data-p="0.5">0.5짜리 40개</button><button data-n="60" data-p="0.05">0.05짜리 60개</button></div>
      </div></div>`;
      const sbox = el.querySelector('#s14'), cbox = el.querySelector('#c14'), N = el.querySelector('#n14'), Q = el.querySelector('#q14');
      let touched = false;
      const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" font-size="13" fill="var(--ink2)" ${o}>${s}</text>`;
      const drawS = () => {
        const W = sbox.clientWidth, H = sbox.clientHeight, L = 18, R = 22, n = +N.value, p = +Q.value, lp = Math.log10(p), w = W - L - R;
        const lx = v => L + v / 1 * w, gx = v => L + v / LMIN * w;
        let s = T(L, 22, '보통 눈금 (0 ~ 1)', 'font-weight="600" fill="var(--ink)"');
        const P = 10 ** (n * lp);
        s += `<rect x="${L}" y="32" width="${w}" height="20" rx="6" fill="var(--bg3)"/><rect x="${L}" y="32" width="${Math.max(0, P * w)}" height="20" rx="6" fill="var(--blue)"/>`;
        for (let k = 1; k <= n; k++) s += `<circle cx="${lx(p ** k)}" cy="64" r="3" fill="var(--cor)"/>`;
        s += T(L, 86, '0', 'text-anchor="middle"') + T(W - R, 86, '1', 'text-anchor="middle"');
        if (P * w < 1) s += T(L + 18, 86, '← 막대가 너무 짧아 안 보여요', 'fill="var(--cor)"');
        const y = 162;
        s += T(L, 118, '로그 눈금 (10의 몇 제곱?)', 'font-weight="600" fill="var(--ink)"');
        s += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="2"/>`;
        for (let t = 0; t >= LMIN; t -= W < 520 ? 20 : 10) s += `<line x1="${gx(t)}" x2="${gx(t)}" y1="${y - 5}" y2="${y + 5}" stroke="var(--ink2)"/>` + T(gx(t), y + 24, t === 0 ? '1' : '10' + sup(t), 'text-anchor="middle"');
        [[F16, 'float16'], [F32, 'float32']].forEach(f => { s += `<line x1="${gx(f[0])}" x2="${gx(f[0])}" y1="${y - 30}" y2="${y + 6}" stroke="var(--cor)" stroke-width="1.5" stroke-dasharray="4 3"/>` + T(gx(f[0]) + 4, y - 20, f[1] + ' 한계', 'fill="var(--cor)"'); });
        for (let k = 1; k < n; k++) s += `<circle cx="${gx(k * lp)}" cy="${y}" r="3" fill="var(--cor)"/>`;
        s += `<circle cx="${gx(n * lp)}" cy="${y}" r="8" fill="var(--blue)" stroke="var(--bg)" stroke-width="3"/>`;
        sbox.querySelector('svg').setAttribute('viewBox', `0 0 ${W} ${H}`); sbox.querySelector('svg').innerHTML = s;
      };
      const drawC = () => {
        const W = cbox.clientWidth, H = cbox.clientHeight, L = 34, R = 16, Tp = 22, B = 34, YM = 3.2, p = +Q.value;
        const sx = v => L + v * (W - L - R), sy = v => Tp + (1 - v / YM) * (H - Tp - B);
        let s = '', d = 'M';
        for (let v = 0; v <= 3; v++) s += `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/>` + T(L - 8, sy(v) + 5, v, 'text-anchor="end"');
        [0, 0.5, 1].forEach(v => s += T(sx(v), H - B + 20, v, 'text-anchor="middle"'));
        s += T(W - R, H - 4, '단어 확률 p →', 'text-anchor="end"') + T(L + 6, Tp - 6, '놀람 −ln p');
        for (let i = 0; i <= 100; i++) { const v = 0.04 + 0.96 * i / 100; d += `${sx(v).toFixed(1)} ${sy(Math.min(-Math.log(v), YM)).toFixed(1)}${i < 100 ? 'L' : ''}`; }
        s += `<path d="${d}" fill="none" stroke="var(--blue)" stroke-width="3.5"/>`;
        const u = -Math.log(p);
        s += `<line x1="${sx(p)}" x2="${sx(p)}" y1="${sy(0)}" y2="${sy(u)}" stroke="var(--cor)" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${sx(p)}" cy="${sy(u)}" r="8" fill="var(--cor)" stroke="var(--bg)" stroke-width="3"/>`;
        s += `<text x="${sx(p) + (p > 0.6 ? -12 : 12)}" y="${u > 2.3 ? sy(u) + 20 : sy(u) - 10}" text-anchor="${p > 0.6 ? 'end' : 'start'}" font-size="14" font-weight="700" fill="var(--ink)">${u.toFixed(2)}</text>`;
        cbox.querySelector('svg').setAttribute('viewBox', `0 0 ${W} ${H}`); cbox.querySelector('svg').innerHTML = s;
      };
      const read = () => {
        const n = +N.value, p = +Q.value, lp = Math.log10(p), l = n * lp, z = -Math.floor(l) - 1, f = el.querySelector('#f14');
        el.querySelector('#p14').textContent = fmt(l);
        el.querySelector('#z14').textContent = z >= 1 ? `소수로 쓰면 "0." 뒤에 0이 ${z}개 이어져요` : '아직 소수 첫째 자리부터 숫자가 보여요';
        el.querySelector('#l14').textContent = l.toFixed(2).replace('-', '−');
        el.querySelector('#u14').textContent = (-Math.log(p)).toFixed(2);
        el.querySelector('#e14').textContent = `log₁₀ ${p.toFixed(2)} × ${n} = ${lp.toFixed(3).replace('-', '−')} × ${n} = ${l.toFixed(2).replace('-', '−')}`;
        el.querySelector('#no14').textContent = n + '개'; el.querySelector('#qo14').textContent = p.toFixed(2);
        if (l < F32) { f.textContent = '32비트 소수(float32)로도 0이 돼요. 언더플로!'; f.style.color = 'var(--cor)'; }
        else if (l < F16) { f.textContent = '16비트 소수(float16)로는 이미 0이에요. 32비트는 아직 버텨요.'; f.style.color = 'var(--cor)'; }
        else { f.textContent = '아직 컴퓨터가 잘 표현할 수 있어요.'; f.style.color = 'var(--ok)'; }
      };
      const all = () => { drawS(); drawC(); read(); };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      N.addEventListener('input', () => { all(); touch(); }); Q.addEventListener('input', () => { all(); touch(); });
      el.querySelectorAll('#pre14 button').forEach(b => b.addEventListener('click', () => { N.value = b.dataset.n; Q.value = b.dataset.p; all(); touch(); }));
      api.ro(sbox, drawS); api.ro(cbox, drawC); read();
    }
  },
  concept2: [
    { h: '손실에 로그가 쓰이는 이유', html: `<p>로그는 두 가지 일을 해 줘요. 첫째, 방금 본 것처럼 곱셈을 덧셈으로 바꿔 <b>언더플로를 막아요</b>. 그래서 컴퓨터는 확률을 곱하는 대신 로그 확률을 더해요.</p>
      <p>둘째, <b>−log p</b>는 "놀람"이라는 뜻을 가져요. 확실한 일(p = 1)이 일어나면 놀랍지 않죠. −log 1 = 0이에요. 드문 일(p = 0.01)이 일어나면 많이 놀라요. 확률이 작을수록 놀람이 커져요.</p>
      <div class="scroll"><table><thead><tr><th>정답 단어에 준 확률 p</th><th class="n">놀람 −ln p</th></tr></thead><tbody>
      <tr><td>1 (확신하고 맞힘)</td><td class="n">0</td></tr><tr><td>0.5</td><td class="n">0.69</td></tr><tr><td>0.1</td><td class="n">2.30</td></tr><tr><td>0.01 (거의 예상 못 함)</td><td class="n">4.61</td></tr></tbody></table></div>
      <p style="margin-top:12px">여기서 ln은 밑이 10이 아니라 e(약 2.718)인 <b>자연로그</b>예요. 밑만 다를 뿐 성질은 같아요. 이때 놀람의 단위를 nat(내트)이라고 불러요.</p>
      <p>언어 모델의 [[손실]]은 "정답 단어에 대한 놀람의 평균"이에요. 학습은 정답을 덜 놀라게, 즉 정답 확률을 높이는 쪽으로 [[파라미터]]를 고치는 일이에요. 이 손실의 정식 이름은 교차 엔트로피이고, 4-2에서 다시 만나요.</p>` }
  ],
  field: {
    title: '정답을 "알아보는" 것과 "꺼내는" 것은 달라요',
    html: `<p>350억 파라미터 모델에게 가상의 조직 문서를 공부시킨 뒤, 정답 문장을 보여 주고 그 정답에 얼마나 높은 확률을 주는지 쟀어요. 이것을 <b>정답 로그우도</b>라고 해요. 결과는 토큰 하나당 <b>+0.65 nat</b>. 로그를 거꾸로 풀면 토큰마다 정답 확률이 평균 약 1.9배(e<sup>0.65</sup>)가 된 셈이에요.</p>
      <p>그런데 질문만 주고 직접 답을 쓰게 하자, 공부한 사실을 거의 <b>꺼내지 못했어요</b>. 공정하게 다시 채점한 기억 효과는 0과 구별되지 않았어요. 정답을 보면 "아, 그거!" 하고 알아보지만, 빈칸에는 못 쓰는 학생과 같아요. 정답 확률이 커져도 원래 아주 작았다면 여전히 다른 답보다 작을 수 있거든요. 그래서 우리 팀은 로그우도를 보조 지표로만 쓰고, 진짜 목표는 <b>꺼내기</b>로 정했어요.</p>`,
    src: 'X-0015, C-0022 (2026-12-10)'
  },
  quiz: [
    { q: '긴 문장의 확률을 계산할 때 확률을 곱하는 대신 로그를 더하는 가장 큰 이유는?', o: ['곱하면 값이 너무 작아져 컴퓨터에서 0이 될 수 있어서', '로그를 쓰면 확률 자체가 커져서', '덧셈은 순서를 바꿔도 되지만 곱셈은 안 돼서'], a: 0,
      ex: ['맞아요. 1보다 작은 수를 수십 번 곱하면 언더플로로 0이 돼요. 로그 합은 −78 같은 평범한 숫자로 남아요.', '로그는 확률을 바꾸지 않아요. 같은 값을 다른 눈금으로 적을 뿐이에요.', '곱셈도 순서를 바꿔도 결과가 같아요. 이유는 다른 데 있어요.'] },
    { q: 'log₁₀(0.01 × 0.001)의 값은?', o: ['−5', '−6', '0.00001'], a: 0,
      ex: ['맞아요. log₁₀ 0.01 = −2, log₁₀ 0.001 = −3이고, 곱의 로그는 로그의 합이니 −2 + (−3) = −5예요.', '로그끼리는 곱하지 않고 더해요. (−2) × (−3) = 6과 헷갈리지 마세요.', '0.00001은 곱한 값 자체예요. 로그를 씌우면 −5가 돼요.'] },
    { q: '모델이 정답 단어에 확률 0.9를 줬을 때와 0.1을 줬을 때, 놀람(−log p)이 더 큰 쪽은?', o: ['0.9를 줬을 때', '0.1을 줬을 때', '둘이 같다'], a: 1,
      ex: ['거의 확신하고 맞혔으니 놀람이 작아요(−ln 0.9 ≈ 0.11).', '맞아요. 정답을 거의 예상하지 못했으니 놀람이 커요(−ln 0.1 ≈ 2.30). 손실도 그만큼 커요.', '확률이 다르면 놀람도 달라요. 확률이 작을수록 놀람이 커져요.'] }
  ],
  summary: ['1보다 작은 확률을 여러 번 곱하면 금방 0에 가까워지고, 컴퓨터에서는 0이 되어 버려요(언더플로).', '로그는 자릿수를 세는 도구예요. log(가 × 나) = log 가 + log 나라서 곱셈이 덧셈으로 바뀌어요.', '−log p는 "놀람"이에요. 언어 모델의 [[손실]]은 정답 단어에 대한 놀람의 평균이에요.'],
  more: `<p style="margin-top:10px">확률 p인 단어 n개를 모두 곱한 값과 그 로그는</p>
    <p style="text-align:center;font-size:18px"><code>log(pⁿ) = n · log p</code>, &nbsp; <code>log(p₁ · p₂ · … · pₙ) = Σ log pᵢ</code></p>
    <p>언어 모델의 손실(교차 엔트로피)은 정답 토큰 확률 pᵢ에 대해 <code>L = −(1/n) · Σ ln pᵢ</code> 예요. 파이썬으로 언더플로를 직접 볼 수 있어요.</p>
    <pre><code>import math
import numpy as np
p, n = 0.05, 60
print(p ** n)                                   # 8.67e-79 (64비트 소수라 아직 보임)
print(np.prod(np.full(n, p, dtype=np.float32))) # 0.0 → 32비트에서는 언더플로
print(n * math.log10(p))                        # -78.06 (로그 합은 멀쩡)
print(-math.log(0.5))                           # 0.693 (확률 0.5의 놀람, nat)</code></pre>`
};
