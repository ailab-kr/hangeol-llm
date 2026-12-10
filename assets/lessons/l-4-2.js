/* 4-2 다음 토큰 예측 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-4-2'] = {
  goals: [
    '[[언어 모델]]이 다음 [[토큰]]마다 내놓는 [[확률]]표를 읽고, 정답 토큰의 확률을 찾을 수 있다.',
    '정답 확률로 손실(−ln p, 교차 엔트로피)을 계산하고, 문장 전체의 평균 [[손실]]을 구할 수 있다.',
    '로그우도와 퍼플렉서티가 무엇을 뜻하는지, 손실이 낮다는 말이 무엇을 보장하지 않는지 말할 수 있다.'
  ],
  story: {
    html: `<p>두 일기예보관이 있어요. 가 예보관은 "내일 비 올 확률 <b>90%</b>", 나 예보관은 "비 올 확률 <b>10%</b>"라고 했어요. 다음 날 비가 왔어요.</p>
    <p style="margin:0">둘 다 "비가 올 수도 있다"고는 했으니 둘 다 맞힌 걸까요? 아니죠. 가 예보관이 훨씬 잘했어요. <b>실제로 일어난 일에 확률을 얼마나 줬는지</b>로 점수를 매기면 공정해요. 언어 모델도 정확히 이렇게 채점해요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M58 70a20 20 0 0 1 38-8a15 15 0 0 1 22 13H48a11 11 0 0 1 10-5z" fill="#c4cbe0" stroke="#14171f" stroke-width="2.5"/>${[64, 80, 96, 112].map(x => `<path d="M${x} 86l-4 10" stroke="#3451ff" stroke-width="3" stroke-linecap="round"/>`).join('')}<rect x="28" y="112" width="74" height="34" rx="8" fill="#c9f0dc" stroke="#14171f" stroke-width="2.5"/><text x="65" y="135" text-anchor="middle" font-size="16" font-weight="700" fill="#14171f">가 90%</text><rect x="118" y="112" width="74" height="34" rx="8" fill="#ffd9d5" stroke="#14171f" stroke-width="2.5"/><text x="155" y="135" text-anchor="middle" font-size="16" font-weight="700" fill="#14171f">나 10%</text><text x="150" y="60" font-size="13" fill="#4a5162">실제: 비</text></svg>`
  },
  concept: [
    { h: '모델의 대답은 확률표예요', html: `<p>0-1에서 봤듯이 [[언어 모델]]은 지금까지의 글을 읽고, 다음에 올 수 있는 [[토큰]] <b>모두에</b> 확률을 매겨요. 더하면 1(100%)이에요.</p>
      <p>학습할 때는 진짜 문장이 있어요. 그래서 "실제 다음 토큰", 즉 <b>정답</b>을 알아요. 모델의 실력은 이 질문 하나로 재요.</p>
      <p class="eq">정답 토큰에 확률을 얼마나 줬나?</p>` },
    { h: '손실 = 정답에 대한 놀람', html: `<p>1-4에서 −ln p를 "놀람"이라고 불렀죠. 정답에 확률 p를 줬다면 그 자리의 [[손실]]은 <b>−ln p</b>예요. 확신하고 맞히면(p = 1) 0, 거의 예상 못 했으면(p = 0.01) 4.61이에요.</p>
      <p>이 손실의 정식 이름은 <b>교차 엔트로피</b>(cross-entropy)예요. 이름은 어렵지만 정답이 하나일 때는 그냥 "정답 확률의 −ln"이에요. 문장 하나에는 이런 자리가 여러 개 있으니, <b>모든 자리의 놀람을 평균</b> 내면 그 문장의 손실이 돼요.</p>
      <p>예를 들어 세 자리에서 정답에 준 확률이 0.5, 0.25, 0.5였다면 놀람은 0.69, 1.39, 0.69예요. 평균하면 (0.69 + 1.39 + 0.69) ÷ 3 ≈ <b>0.92</b>. 이게 이 문장의 손실이에요.</p>` }
  ],
  lab: {
    title: '다음 토큰 확률표와 손실', sub: '확률은 단순화한 예시 · 토큰은 편하게 낱말 단위로',
    predict: { q: '정답 확률이 0.9 → 0.99로 오를 때와 0.01 → 0.1로 오를 때, 손실이 더 크게 줄어드는 쪽은?', o: ['0.9 → 0.99', '0.01 → 0.1', '둘이 똑같다'] },
    observe: `0.01 → 0.1은 손실이 4.61 → 2.30으로 <b>2.3</b>이나 줄어요. 0.9 → 0.99는 0.11 → 0.01로 <b>0.1</b>쯤 줄 뿐이에요. 그래서 학습은 <b>크게 틀린 자리</b>를 고치는 데 힘을 많이 써요. 슬라이더를 올리면 확률이 낮던 "정말" 칸의 손실이 가장 많이 떨어지죠. 반대로 정답에 확률을 몰아준 뒤 다른 말이 나오면(아래 "만약…" 줄) 손실이 크게 튀어요. 확신하고 틀리면 큰 벌을 받아요.`,
    mount(el, api) {
      const ST = [
        { c: [['날씨가', .34], ['학교에', .18], ['정말', .14], ['저녁에', .10]], a: 0 },
        { c: [['맑아서', .31], ['좋아서', .27], ['추워서', .16], ['정말', .12]], a: 3 },
        { c: [['좋아서', .38], ['맑아서', .22], ['추워서', .17], ['덥다', .09]], a: 0 },
        { c: [['친구와', .26], ['공원에', .22], ['기분이', .20], ['산책을', .08]], a: 1 },
        { c: [['갔다', .45], ['놀러', .21], ['산책하러', .14], ['앉았다', .02]], a: 0 }];
      const A0 = ST.map(s => s.a);
      let cur = 1, touched = false;
      el.innerHTML = `<div class="labgrid"><div>
        <div class="bigl">문장 · 칸을 눌러 자리를 고르세요 (작은 숫자 = 그 자리의 손실)</div>
        <div class="row" id="se42" role="group" aria-label="문장의 자리" style="gap:6px;margin:4px 0 14px"></div>
        <div style="background:var(--bg2);border-radius:12px;padding:14px">
          <div id="pf42" style="font-size:19px;font-weight:700;margin-bottom:4px"></div>
          <div class="small" style="margin-bottom:10px">후보를 눌러 "정답"(실제 다음 토큰)을 바꿀 수 있어요.</div>
          <div id="tb42" role="group" aria-label="다음 토큰 후보" style="display:flex;flex-direction:column;gap:6px"></div>
        </div>
        <div class="fig" id="cv42" style="height:210px;margin-top:12px;background:var(--bg2);border-radius:12px"><svg role="img" aria-label="정답 확률에 따른 손실 곡선과 다섯 자리의 위치"></svg></div>
      </div>
      <div class="ctrls">
        <div><div class="bigl">이 자리의 손실 −ln p</div><div class="big" id="l42">-</div><div class="small" id="e42" style="font-family:var(--mono)"></div></div>
        <div class="row" style="gap:22px"><div><div class="bigl">문장 평균 손실</div><div id="m42" style="font-size:28px;font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums">-</div></div>
          <div><div class="bigl">퍼플렉서티 e<sup>손실</sup></div><div id="pp42" style="font-size:28px;font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums">-</div></div></div>
        <div class="small" id="ll42"></div>
        <div class="ctl"><label for="t42">학습 정도: 정답 쪽으로 옮긴 확률 <output id="to42"></output></label><input type="range" id="t42" min="0" max="0.99" step="0.01" value="0"></div>
        <p id="wf42" aria-live="polite" style="margin:0;font-size:16px;min-height:3.2em"></p>
        <div class="row"><button id="rs42">처음 확률로</button><button id="ex42">0.01 → 0.1 확인</button></div>
      </div></div>`;
      const q = s => el.querySelector(s), T = q('#t42'), box = q('#cv42');
      const dist = i => { const s = ST[i], t = +T.value, p = s.c.map((x, k) => (1 - t) * x[1] + (k === s.a ? t : 0)); return { p, rest: (1 - t) * (1 - s.c.reduce((u, x) => u + x[1], 0)) }; };
      const loss = i => -Math.log(dist(i).p[ST[i].a]);
      const f2 = v => v.toFixed(2);
      const drawC = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const L = 34, R = 14, Tp = 22, B = 32, YM = 4.8, sx = v => L + v * (W - L - R), sy = v => Tp + (1 - Math.min(v, YM) / YM) * (H - Tp - B);
        let s = '', d = 'M';
        for (let v = 0; v <= 4; v++) s += `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(v) + 5}" text-anchor="end" font-size="13" fill="var(--ink2)">${v}</text>`;
        [0, 0.5, 1].forEach(v => s += `<text x="${sx(v)}" y="${H - B + 20}" text-anchor="middle" font-size="13" fill="var(--ink2)">${v}</text>`);
        s += `<text x="${W - R}" y="${H - 4}" text-anchor="end" font-size="13" fill="var(--ink2)">정답 확률 p →</text><text x="${L + 6}" y="${Tp - 7}" font-size="13" fill="var(--ink2)">손실 −ln p</text>`;
        for (let k = 0; k <= 120; k++) { const v = 0.008 + 0.992 * k / 120; d += `${sx(v).toFixed(1)} ${sy(-Math.log(v)).toFixed(1)}${k < 120 ? 'L' : ''}`; }
        s += `<path d="${d}" fill="none" stroke="var(--blue)" stroke-width="3"/>`;
        ST.forEach((st, i) => { if (i === cur) return; const p = dist(i).p[st.a]; s += `<circle cx="${sx(p)}" cy="${sy(-Math.log(p))}" r="9" fill="var(--bg)" stroke="var(--ink2)" stroke-width="2"/><text x="${sx(p)}" y="${sy(-Math.log(p)) + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink2)">${i + 1}</text>`; });
        const p = dist(cur).p[ST[cur].a], y = sy(-Math.log(p));
        s += `<line x1="${sx(p)}" x2="${sx(p)}" y1="${sy(0)}" y2="${y}" stroke="var(--cor)" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${sx(p)}" cy="${y}" r="12" fill="var(--cor)" stroke="var(--bg)" stroke-width="3"/><text x="${sx(p)}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${cur + 1}</text>`;
        box.querySelector('svg').setAttribute('viewBox', `0 0 ${W} ${H}`); box.querySelector('svg').innerHTML = s;
      };
      const render = () => {
        const words = ['오늘', ...ST.map(s => s.c[s.a][0])], ls = ST.map((s, i) => loss(i)), avg = ls.reduce((u, v) => u + v, 0) / ls.length;
        q('#se42').innerHTML = `<span style="font-size:18px;font-weight:700;padding:6px 4px">${words[0]}</span>` + ST.map((s, i) => `<button data-s="${i}" aria-pressed="${i === cur}" style="flex-direction:column;gap:0;min-height:54px;padding:4px 12px;border-radius:12px;line-height:1.25;${i === cur ? 'border-color:var(--cor);border-width:2.5px;' : ''}"><span style="font-size:17px">${words[i + 1]}</span><span style="font:600 12px var(--mono);color:var(--ink2)">${f2(ls[i])}</span></button>`).join('');
        const w0 = ['오늘', ...ST.map((s, i) => s.c[A0[i]][0])];
        q('#pf42').textContent = (cur > 2 ? '… ' + w0.slice(cur - 1, cur + 1).join(' ') : w0.slice(0, cur + 1).join(' ')) + ' ___';
        const D = dist(cur), st = ST[cur];
        const rows = st.c.map((x, k) => [x[0], D.p[k], k]).concat([['그 밖의 말', D.rest, -1]]);
        q('#tb42').innerHTML = rows.map(r => { const ans = r[2] === st.a, w = Math.max(0.5, r[1] * 100); return `<div style="display:grid;grid-template-columns:6.6em minmax(0,1fr) 3.4em;gap:8px;align-items:center">${r[2] < 0 ? `<span class="small" style="padding-left:6px">${r[0]}</span>` : `<button data-k="${r[2]}" aria-pressed="${ans}" style="min-height:40px;padding:0 10px;justify-content:center;${ans ? 'background:var(--blueb);border-color:var(--blueb);color:#fff' : ''}">${r[0]}</button>`}<div style="height:18px;border-radius:6px;background:var(--bg3);overflow:hidden"><i style="display:block;height:100%;width:${w}%;background:${ans ? 'var(--blue)' : r[2] < 0 ? 'var(--line)' : 'var(--ink2)'};opacity:${ans ? 1 : .45};transition:width .15s"></i></div><b style="text-align:right;font-variant-numeric:tabular-nums;font-size:15px">${(r[1] * 100).toFixed(r[1] < 0.1 ? 1 : 0)}%</b></div>`; }).join('');
        const p = D.p[st.a];
        q('#l42').textContent = f2(-Math.log(p));
        q('#e42').textContent = `−ln ${p.toFixed(3)} = ${(-Math.log(p)).toFixed(3)}`;
        q('#m42').textContent = f2(avg); q('#pp42').textContent = Math.exp(avg).toFixed(2);
        q('#ll42').textContent = `로그우도(정답 확률의 ln을 모두 더한 값) = ${(-avg * ls.length).toFixed(2).replace('-', '−')}. 평균 손실은 이 값을 자리 수 ${ls.length}로 나누고 −를 붙인 거예요.`;
        q('#to42').textContent = Math.round(+T.value * 100) + '%';
        let ok = -1; D.p.forEach((v, k) => { if (k !== st.a && (ok < 0 || v > D.p[ok])) ok = k; });
        q('#wf42').textContent = `만약 실제 다음 말이 "${st.c[ok][0]}"였다면? 이 확률표로는 손실 ${f2(-Math.log(D.p[ok]))}${+T.value > 0.8 ? '. 정답에 확률을 몰아준 만큼, 다른 말이 나오면 크게 놀라요.' : '.'}`;
        drawC();
      };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      q('#se42').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; cur = +b.dataset.s; render(); q(`#se42 [data-s="${cur}"]`).focus(); touch(); });
      q('#tb42').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; ST[cur].a = +b.dataset.k; render(); q(`#tb42 [data-k="${b.dataset.k}"]`).focus(); touch(); });
      T.addEventListener('input', () => { render(); touch(); });
      q('#rs42').addEventListener('click', () => { T.value = 0; ST.forEach((s, i) => { s.a = A0[i]; }); render(); });
      q('#ex42').addEventListener('click', () => {
        cur = 4; ST[4].a = 3; T.value = 0; render();
        q('#wf42').textContent = '"앉았다"를 정답으로 바꿨어요. 확률 2%라 손실이 3.91이에요. 이제 슬라이더를 조금(약 10%)만 올려 보세요. 확률이 0.1을 넘으면서 손실이 2.3 아래로 뚝 떨어져요.';
        touch();
      });
      api.ro(box, drawC); render();
    }
  },
  concept2: [
    { h: '로그우도와 퍼플렉서티', html: `<p>정답 확률의 ln을 모두 더한 값을 <b>로그우도</b>(log-likelihood)라고 해요. "이 모델이 보기에 이 문장이 얼마나 그럴듯한가"예요. 확률은 1보다 작으니 로그우도는 음수이고, 0에 가까울수록 좋아요. 평균 [[손실]]은 로그우도를 토큰 수로 나누고 −를 붙인 값이에요.</p>
      <p>손실은 숫자만 봐서는 감이 잘 안 와요. 그래서 e<sup>손실</sup>을 계산한 <b>퍼플렉서티</b>(perplexity)를 함께 봐요. 퍼플렉서티가 4라면, 모델이 매번 <b>후보 4개 중 하나를 고르듯</b> 헷갈린다는 뜻이에요. 낱말 5만 개 중에서 아무렇게나 고르는 모델은 퍼플렉서티 50,000(손실 약 10.8)이에요. 학습은 이 숫자를 줄이는 일이에요.</p>
      <p>모든 자리에서 정답 확률이 1이 되면 손실은 0이에요. 하지만 이건 <b>학습 자료</b> 이야기예요. 학습 자료에서 손실이 낮아져도, 처음 보는 글이나 질문에도 잘하는지는 따로 재야 해요.</p>` }
  ],
  field: {
    title: '손실 0.37 대 1.23, 누가 더 많이 기억했을까',
    html: `<p>우리 팀은 350억 파라미터 모델을 같은 설정(3,502문항 × 3에폭 = 1,314단계)으로 두 번 학습시켰어요. 자료만 달랐어요. 마지막 손실은 한쪽이 <b>1.23</b>, 다른 쪽이 <b>0.37</b>이었어요.</p>
      <p>이 레슨에서 배운 대로 풀어 볼게요. 손실 0.37은 답 토큰마다 정답에 평균 약 <b>69%</b>(e<sup>−0.37</sup>)의 확률을 줬다는 뜻이고, 1.23은 약 <b>29%</b>(e<sup>−1.23</sup>)예요. 0.37 쪽이 훨씬 잘 외운 것 같죠?</p>
      <p>그런데 0.37 쪽 자료는 답이 짧고 형식이 정해져 있었어요. 형식이 뻔하면 다음 토큰을 맞히기 쉬워 손실이 저절로 낮아져요. 그래서 우리는 이 숫자를 기억의 근거로 쓰지 않았어요. 기억했는지는 <b>질문을 주고 직접 답하게 하는 평가</b>로 판정하기로 미리 정해 두었어요. 손실은 "이 자료를 얼마나 잘 맞히나"일 뿐이에요.</p>`,
    src: 'R-0150 (2026-12-10)'
  },
  quiz: [
    { q: '모델이 정답 토큰에 확률 0.25를 줬어요. 그 자리의 손실 −ln p는 약 얼마일까요?', o: ['약 1.39', '0.25', '약 −1.39'], a: 0,
      ex: ['맞아요. −ln 0.25 = ln 4 ≈ 1.39예요. 확률이 1/4이면 놀람은 ln 4예요.', '0.25는 확률 자체예요. 손실은 그 확률에 −ln을 씌운 값이에요.', 'ln 0.25가 −1.39이고, 앞에 −를 붙이니 +1.39예요. 손실은 0 이상이에요.'] },
    { q: '문장 평균 손실이 0이 되려면 어떻게 돼야 할까요?', o: ['정답이 매번 1등 후보이기만 하면 된다', '모든 자리에서 정답 확률이 1이어야 한다', '확률을 모든 후보에 고르게 나눠야 한다'], a: 1,
      ex: ['1등이어도 확률이 0.4라면 손실은 0.92예요. 손실은 등수가 아니라 확률로 매겨요.', '맞아요. −ln 1 = 0이니, 모든 자리에서 확신하고 맞혀야 0이에요.', '고르게 나누면 정답 확률이 작아져 손실이 오히려 커져요.'] },
    { q: '어떤 모델의 퍼플렉서티가 4예요. 가장 알맞은 해석은?', o: ['네 번에 한 번 틀린다', '평균적으로 후보 4개 중 하나를 고르듯 헷갈린다', '평균 손실이 4다'], a: 1,
      ex: ['퍼플렉서티는 정답률이 아니에요. 확률로 매긴 헷갈림의 정도예요.', '맞아요. 퍼플렉서티는 e^(손실)이라, 손실 ln 4 ≈ 1.39와 같은 뜻이에요.', '평균 손실은 ln 4 ≈ 1.39예요. 퍼플렉서티는 e^(손실)이에요.'] }
  ],
  summary: ['[[언어 모델]]은 다음 [[토큰]]마다 확률표를 내놓고, 학습 자료의 실제 다음 토큰이 정답이에요.', '한 자리의 [[손실]]은 정답 확률의 −ln(교차 엔트로피)이고, 문장의 손실은 그 평균이에요. 퍼플렉서티 e<sup>손실</sup>은 "후보 몇 개 중에서 헷갈리나"예요.', '손실이 낮다는 건 그 자료를 잘 맞힌다는 뜻일 뿐이에요. 형식이 쉬운 자료는 손실이 저절로 낮아요.'],
  more: `<p style="margin-top:10px">문장 w₁ … wₙ에서 모델이 i번째 정답 토큰에 준 확률을 q(wᵢ | w₁…wᵢ₋₁)라 하면</p>
    <p style="text-align:center;font-size:18px"><code>로그우도 = Σ ln q(wᵢ | 앞의 글)</code><br><code>손실 L = −(1/n) · Σ ln q(wᵢ | 앞의 글)</code>, &nbsp; <code>퍼플렉서티 = e^L</code></p>
    <p>정답 분포가 "정답 1, 나머지 0"일 때 교차 엔트로피 −Σ 정답ₖ · ln qₖ 는 −ln q(정답)과 같아요. 실험의 슬라이더는 q = (1 − t)·p + t·(정답 1, 나머지 0)으로 확률을 옮겼어요.</p>
    <pre><code>import math
p = [0.34, 0.12, 0.38, 0.22, 0.45]   # 다섯 자리에서 정답에 준 확률
ll = sum(math.log(x) for x in p)     # 로그우도
loss = -ll / len(p)                  # 평균 손실(교차 엔트로피)
print(round(ll, 2), round(loss, 3), round(math.exp(loss), 2))
# -6.48 1.296 3.65</code></pre>
    <p class="small">PyTorch에서는 <code>torch.nn.functional.cross_entropy(logits, targets)</code>가 같은 계산을 해요. 확률 대신 softmax 전의 점수(logits)를 받아요.</p>`
};
