/* 1-5 벡터: 뜻을 가진 숫자 목록 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-1-5'] = {
  goals: [
    '벡터가 "순서가 정해진 숫자 목록"이고, 평면 위의 화살표로 그릴 수 있음을 설명할 수 있다.',
    '두 벡터의 거리와 내적을 직접 계산할 수 있다.',
    '코사인 유사도로 "두 단어가 얼마나 닮았는지"를 읽을 수 있다.'
  ],
  story: {
    html: `<p>게임 캐릭터를 고를 때 능력치 표를 봐요. 전사는 [힘 9, 속도 3, 마법 1], 마법사는 [힘 2, 속도 4, 마법 9]. 숫자 세 개만 봐도 어떤 캐릭터인지 감이 와요.</p>
    <p style="margin:0">능력치가 비슷하면 플레이 느낌도 비슷하겠죠. 그렇다면 <b>단어</b>도 이렇게 숫자 몇 개로 적을 수 있지 않을까요? 뜻이 비슷한 단어는 숫자도 비슷하게요. AI는 실제로 이렇게 해요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/>${[['힘', 9, 2], ['속도', 3, 4], ['마법', 1, 9]].map((r, i) => `<text x="22" y="${48 + i * 40}" font-size="15" font-weight="700" fill="#14171f">${r[0]}</text><rect x="64" y="${34 + i * 40}" width="${r[1] * 14}" height="11" rx="4" fill="#3451ff"/><rect x="64" y="${47 + i * 40}" width="${r[2] * 14}" height="11" rx="4" fill="#e5484d"/>`).join('')}</svg>`
  },
  concept: [
    { h: '벡터는 순서가 정해진 숫자 목록이에요', html: `<p><b>벡터</b>는 숫자 여러 개를 정해진 순서로 묶은 것이에요. [9, 3, 1]에서 첫 칸은 힘, 둘째 칸은 속도라는 약속이 있어야 뜻이 생겨요. 칸이 몇 개든 상관없어요.</p>
      <p>이 레슨에서는 단어를 숫자 2개로 적어 볼게요. 첫 칸은 <b>크기</b>(작다 −1 ~ 크다 +1), 둘째 칸은 <b>사는 곳</b>(물 −1 ~ 땅 +1)이에요. 예를 들어 고래는 [0.95, −0.9]. 아주 크고 물에 살아요.</p>` },
    { h: '숫자 2개짜리 벡터는 화살표예요', html: `<p>[x, y]는 평면 위의 한 점이에요. 가운데 (0, 0)에서 그 점까지 화살표를 그리면 벡터가 눈에 보여요. 화살표에는 <b>길이</b>와 <b>방향</b>이 있어요.</p>
      <p class="eq">길이 = √(x² + y²)</p>
      <p>피타고라스 정리 그대로예요. [3, 4]의 길이는 √(9 + 16) = 5예요. 이제 단어들을 화살표로 그려 보고, 두 화살표가 얼마나 닮았는지 재 봐요.</p>` }
  ],
  lab: {
    title: '단어 지도', sub: '단순화한 예시 · 사람이 손으로 정한 숫자 2개',
    predict: { q: '두 단어의 화살표가 정반대 방향을 가리키면 "닮은 정도"(코사인 유사도)는 어떻게 될까요?', o: ['1에 가깝다', '0에 가깝다', '−1에 가깝다'] },
    observe: `같은 쪽을 가리키는 강아지와 고양이는 코사인 유사도가 <b>0.92</b>로 1에 가까워요. 거의 정반대를 가리키는 기린과 금붕어는 <b>−0.99</b>로 −1에 가깝고, 상어와 코끼리처럼 직각에 가까우면 <b>0</b> 근처예요. 코사인 유사도는 화살표의 <b>길이는 무시하고 방향만</b> 비교해요. 그래서 원점 가까이 있는 짧은 화살표(개구리)도 방향이 같으면 높은 점수를 받아요. '개미'를 골라 보면 방향으로는 개구리가 1등, 거리로는 햄스터가 1등이에요. 두 순위가 가끔 다른 이유예요.`,
    mount(el, api) {
      const Wd = [['강아지', -0.1, 0.9], ['고양이', -0.4, 0.7], ['햄스터', -0.75, 0.5], ['개미', -0.95, 0.2], ['개구리', -0.55, 0], ['금붕어', -0.75, -0.75], ['상어', 0.5, -0.8], ['고래', 0.95, -0.9], ['코끼리', 0.95, 0.6], ['기린', 0.65, 0.9]];
      const PRE = [[0, 1], [9, 5], [6, 8], [3, 4], [7, 6]];
      const opt = Wd.map((w, i) => `<option value="${i}">${w[0]}</option>`).join('');
      const sel = 'font:inherit;font-size:16px;min-height:44px;width:100%;padding:0 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)';
      el.innerHTML = `<div class="labgrid"><div class="fig plot" id="p15"><svg role="img" aria-label="단어 벡터 지도와 고른 두 단어의 화살표"></svg></div>
      <div class="ctrls">
        <div class="row" style="gap:12px;flex-wrap:nowrap"><div class="ctl" style="flex:1"><label for="a15" style="color:var(--blue)">단어 A</label><select id="a15" style="${sel}">${opt}</select></div>
          <div class="ctl" style="flex:1"><label for="b15" style="color:var(--cor)">단어 B</label><select id="b15" style="${sel}">${opt}</select></div></div>
        <div><div class="bigl">코사인 유사도 (닮은 정도, −1 ~ 1)</div><div class="row" style="align-items:center;gap:12px"><div class="big" id="k15">-</div><span class="tag" id="v15" style="font-size:15px;padding:6px 12px"></span></div></div>
        <div class="small" id="m15" style="font-family:var(--mono);line-height:1.7"></div>
        <button id="n15">다른 쌍 보기</button>
        <div><div class="small" id="rh15" style="font-weight:600;margin-bottom:4px"></div><table id="r15" style="font-size:14px"></table></div>
      </div></div>`;
      const box = el.querySelector('#p15'), svg = box.querySelector('svg'), A = el.querySelector('#a15'), B = el.querySelector('#b15');
      A.value = 0; B.value = 1;
      let pi = 0, touched = false;
      const len = v => Math.hypot(v[1], v[2]), dot = (a, b) => a[1] * b[1] + a[2] * b[2], cos = (a, b) => dot(a, b) / (len(a) * len(b)), dist = (a, b) => Math.hypot(a[1] - b[1], a[2] - b[2]);
      const f2 = v => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('-', '−'), par = v => v < 0 ? `(${f2(v)})` : f2(v);
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight, s = Math.min(W - 24, H - 40) / 2.3, cx = W / 2, cy = (H - 10) / 2;
        const X = v => cx + v * s, Y = v => cy - v * s, a = Wd[+A.value], b = Wd[+B.value];
        let g = `<rect x="${X(-1.1)}" y="${Y(1.1)}" width="${2.2 * s}" height="${2.2 * s}" fill="none" stroke="var(--line)"/>`;
        g += `<line x1="${X(-1.1)}" x2="${X(1.1)}" y1="${cy}" y2="${cy}" stroke="var(--line)" stroke-width="2"/><line x1="${cx}" x2="${cx}" y1="${Y(1.1)}" y2="${Y(-1.1)}" stroke="var(--line)" stroke-width="2"/>`;
        g += `<text x="${X(1.1) - 4}" y="${cy - 8}" text-anchor="end" font-size="13" fill="var(--ink2)">크다 →</text><text x="${X(-1.1) + 4}" y="${cy - 8}" font-size="13" fill="var(--ink2)">← 작다</text>`;
        g += `<text x="${X(-1.1) + 4}" y="${Y(1.1) + 16}" font-size="13" fill="var(--ink2)">↑ 땅</text><text x="${X(-1.1) + 4}" y="${Y(-1.1) - 6}" font-size="13" fill="var(--ink2)">↓ 물</text>`;
        const ta = Math.atan2(a[2], a[1]), tb = Math.atan2(b[2], b[1]);
        let d = tb - ta; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
        if (a !== b) { const r = 30; g += `<path d="M${cx + r * Math.cos(ta)} ${cy - r * Math.sin(ta)}A${r} ${r} 0 0 ${d > 0 ? 0 : 1} ${cx + r * Math.cos(tb)} ${cy - r * Math.sin(tb)}" fill="none" stroke="var(--yel)" stroke-width="5"/>`;
          g += `<line x1="${X(a[1])}" y1="${Y(a[2])}" x2="${X(b[1])}" y2="${Y(b[2])}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 4"/>`; }
        [[a, 'var(--blue)', 'a'], [b, 'var(--cor)', 'b']].forEach(q => g += `<line x1="${cx}" y1="${cy}" x2="${X(q[0][1])}" y2="${Y(q[0][2])}" stroke="${q[1]}" stroke-width="4" marker-end="url(#ar15${q[2]})"/>`);
        Wd.forEach(w => { const on = w === a || w === b, c = w === a ? 'var(--blue)' : w === b ? 'var(--cor)' : 'var(--ink2)', rt = w[1] > 0.8 || w[0] === '상어';
          g += `<circle cx="${X(w[1])}" cy="${Y(w[2])}" r="${on ? 6 : 5}" fill="${c}"/><text x="${X(w[1]) + (rt ? -9 : 9)}" y="${Y(w[2]) + (w[2] < 0 ? 16 : -7)}" text-anchor="${rt ? 'end' : 'start'}" font-size="${on ? 15 : 13}" font-weight="${on ? 700 : 500}" fill="${on ? c : 'var(--ink)'}">${w[0]}</text>`; });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.innerHTML = `<defs>${[['a', 'var(--blue)'], ['b', 'var(--cor)']].map(m => `<marker id="ar15${m[0]}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${m[1]}"/></marker>`).join('')}</defs>` + g;
      };
      const read = () => {
        const a = Wd[+A.value], b = Wd[+B.value], c = cos(a, b), deg = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, v = el.querySelector('#v15');
        el.querySelector('#k15').textContent = f2(c);
        v.textContent = a === b ? '같은 단어예요' : c > 0.8 ? '아주 닮았어요' : c > 0.3 ? '조금 닮았어요' : c > -0.3 ? '별 관계 없어요' : '반대 성질이에요';
        v.style.color = c > 0.3 ? 'var(--ok)' : c > -0.3 ? 'var(--ink2)' : 'var(--cor)';
        v.style.background = c > 0.3 ? 'color-mix(in srgb,var(--ok) 16%,transparent)' : c > -0.3 ? 'var(--bg3)' : 'color-mix(in srgb,var(--cor) 16%,transparent)';
        el.querySelector('#m15').innerHTML = `A ${a[0]} = [${f2(a[1])}, ${f2(a[2])}]<br>B ${b[0]} = [${f2(b[1])}, ${f2(b[2])}]<br>내적 = ${par(a[1])}×${par(b[1])} + ${par(a[2])}×${par(b[2])} = <b>${f2(dot(a, b))}</b><br>길이 A ${len(a).toFixed(2)} · 길이 B ${len(b).toFixed(2)}<br>코사인 = ${f2(dot(a, b))} ÷ (${len(a).toFixed(2)} × ${len(b).toFixed(2)}) = <b>${f2(c)}</b><br>사이 각도 ${deg.toFixed(0)}° · 끝점 거리 <b>${dist(a, b).toFixed(2)}</b>`;
        const others = Wd.filter(w => w !== a), byCos = [...others].sort((p, q) => cos(a, q) - cos(a, p)).slice(0, 3), byDist = [...others].sort((p, q) => dist(a, p) - dist(a, q)).slice(0, 3);
        el.querySelector('#rh15').textContent = `'${a[0]}'와 닮은 단어 순위`;
        el.querySelector('#r15').innerHTML = `<thead><tr><th></th><th>방향(코사인)</th><th>거리(가까운 순)</th></tr></thead><tbody>${[0, 1, 2].map(i => `<tr><td>${i + 1}</td><td>${byCos[i][0]} <span class="small">${f2(cos(a, byCos[i]))}</span></td><td>${byDist[i][0]} <span class="small">${dist(a, byDist[i]).toFixed(2)}</span></td></tr>`).join('')}</tbody>`;
      };
      const all = () => { draw(); read(); };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      A.addEventListener('change', () => { all(); touch(); }); B.addEventListener('change', () => { all(); touch(); });
      el.querySelector('#n15').addEventListener('click', () => { pi = (pi + 1) % PRE.length; A.value = PRE[pi][0]; B.value = PRE[pi][1]; all(); touch(); });
      api.ro(box, draw); read();
    }
  },
  concept2: [
    { h: '내적과 코사인 유사도: 닮은 정도 재기', html: `<p><b>내적</b>은 같은 칸끼리 곱해서 모두 더한 값이에요. [1, 2]와 [3, 4]의 내적은 1×3 + 2×4 = 11이에요. 두 화살표가 같은 쪽을 가리키면 크고 양수, 직각이면 0, 반대쪽이면 음수가 돼요.</p>
      <p>그런데 내적은 화살표가 길수록 커져요. 방향만 비교하고 싶으면 두 길이로 나눠요. 이것이 <b>코사인 유사도</b>예요.</p>
      <p class="eq">코사인 유사도 = 내적 ÷ (길이 A × 길이 B)</p>
      <p>값은 항상 −1에서 1 사이예요. 1이면 같은 방향, 0이면 직각, −1이면 정반대예요. 실제 AI는 단어나 문장을 숫자 수백~수천 개짜리 벡터로 바꾸고, 이 값으로 비슷한 것을 찾아요. 그 축에는 "크기", "사는 곳" 같은 이름이 없어요. 모델이 학습하면서 스스로 정해요. 이 이야기는 4-4 임베딩에서 이어져요.</p>` }
  ],
  field: {
    title: '질문과 뜻이 닮은 회사를 벡터로 찾기',
    html: `<p>우리 팀은 "이런 일을 하는 회사를 찾아 줘" 같은 질문으로 알맞은 회사 홈페이지를 찾는 검색기를 만들었어요. 질문과 회사 설명을 각각 벡터로 바꾸고, 방향이 닮은 회사를 위에서부터 보여 주는 방식이에요.</p>
      <p>미리 봉인해 둔 질문 150개로 "정답 회사가 상위 10개 안에 드는 비율"을 쟀어요. 글자 겹침과 기본 벡터를 섞었을 때 <b>0.613</b>. 우리 질문 167개로 벡터 만드는 모델을 조금 더 학습시키자 <b>0.727</b>, 합성 질문 약 2천 개를 더하자 <b>0.800</b>이 됐어요. 다만 학습 질문과 시험 질문을 같은 방식으로 만들어서, 오른 몫 일부는 질문 말투에 익숙해진 효과일 수 있다고 함께 적어 두었어요.</p>`,
    src: 'P-0047, P-0050, P-0053 (2026-11-22)'
  },
  quiz: [
    { q: '벡터 [3, 4]의 길이는?', o: ['7', '5', '12'], a: 1,
      ex: ['3 + 4를 더한 값이에요. 길이는 피타고라스 정리로 구해요.', '맞아요. √(3² + 4²) = √25 = 5예요.', '3 × 4를 곱한 값이에요. 길이는 √(x² + y²)예요.'] },
    { q: '[1, 2]와 [3, −1]의 내적은?', o: ['1', '5', '−1'], a: 0,
      ex: ['맞아요. 1×3 + 2×(−1) = 3 − 2 = 1이에요.', '−1의 부호를 빠뜨렸어요. 2×(−1) = −2예요.', '1×3 = 3을 잊지 마세요. 3 + (−2) = 1이에요.'] },
    { q: '두 단어 벡터의 코사인 유사도가 −0.95예요. 올바른 해석은?', o: ['거의 같은 방향이라 뜻이 아주 닮았다', '서로 직각이라 관계가 없다', '거의 반대 방향이라 성질이 반대에 가깝다'], a: 2,
      ex: ['같은 방향이면 1에 가까워요. −0.95는 그 반대예요.', '직각이면 0 근처예요.', '맞아요. −1에 가까울수록 정반대 방향이에요. 실험에서 기린과 금붕어처럼요.'] }
  ],
  summary: ['벡터는 순서가 정해진 숫자 목록이고, 숫자 2개짜리는 원점에서 뻗은 화살표로 그릴 수 있어요.', '내적은 같은 칸끼리 곱해 더한 값이고, 코사인 유사도는 내적을 두 길이로 나눠 방향만 비교한 값이에요.', 'AI는 단어와 문장을 벡터로 바꾸고, 방향이 닮은 것을 "뜻이 비슷하다"고 봐요.'],
  more: `<p style="margin-top:10px">n차원 벡터 a, b에 대해</p>
    <p style="text-align:center;font-size:18px"><code>a · b = Σ aᵢbᵢ</code>, &nbsp; <code>|a| = √(Σ aᵢ²)</code>, &nbsp; <code>cos θ = (a · b) / (|a| |b|)</code></p>
    <p>차원이 수천 개여도 계산 방법은 똑같아요.</p>
    <pre><code>import numpy as np
a = np.array([-0.1, 0.9])   # 강아지 (단순화한 예시)
b = np.array([-0.4, 0.7])   # 고양이
dot = a @ b                              # 내적
cos = dot / (np.linalg.norm(a) * np.linalg.norm(b))
dist = np.linalg.norm(a - b)             # 끝점 사이 거리
print(round(dot, 2), round(cos, 2), round(dist, 2))   # 0.67 0.92 0.36</code></pre>`
};
