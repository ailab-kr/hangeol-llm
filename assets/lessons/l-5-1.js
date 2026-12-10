/* 5-1 사전학습과 미세조정 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-5-1'] = {
  goals: [
    '[[사전학습]]과 [[미세조정]]이 어디서 출발하고, 무엇을 얼마나 읽는지 비교해 설명할 수 있다.',
    '"계산량 ≈ 6 × [[파라미터]] 수 × [[토큰]] 수"로 두 방법의 비용 차이를 어림할 수 있다.',
    '하고 싶은 일에 따라 프롬프트, 미세조정, 사전학습 중 무엇을 먼저 할지 고를 수 있다.'
  ],
  story: {
    html: `<p>요리를 전혀 모르는 사람을 요리사로 키우려면 몇 년이 걸려요. 칼질, 불 조절, 간 맞추기를 수천 번 반복해야 하거든요. 그런데 <b>이미 요리를 잘하는 사람</b>에게 우리 식당의 새 메뉴를 가르치는 건 며칠이면 충분해요.</p>
    <p style="margin:0">언어 모델도 똑같아요. 글 자체를 처음부터 배우는 <b>사전학습</b>은 엄청나게 비싸요. 이미 배운 모델을 우리 일에 맞게 조금 고치는 <b>미세조정</b>은 훨씬 싸요. 이번 레슨에서 "얼마나" 차이 나는지 직접 계산해 봐요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#f4f5f7"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${22 + (i % 2) * 4}" y="${138 - i * 13}" width="${78 - (i % 3) * 6}" height="11" rx="2.5" fill="${i % 4 === 3 ? '#3451ff' : '#0e1116'}" opacity="${0.92 - (i % 3) * 0.12}"/>`).join('')}<text x="56" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#5b6270">처음부터</text><rect x="138" y="112" width="58" height="38" rx="6" fill="#fff"/><path d="M146 124h40M146 133h30M146 142h22" stroke="#3451ff" stroke-width="3" stroke-linecap="round"/><text x="167" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#5b6270">조금 고치기</text></svg>`
  },
  concept: [
    { h: '사전학습: 세상의 글을 읽는 단계', html: `<p>막 만든 모델의 [[파라미터]]는 아무렇게나 정한 숫자예요. 이 모델에게 책, 기사, 코드처럼 엄청난 양의 글을 보여 주고 다음 [[토큰]] 맞히기(<a href="#l-4-2">4-2</a>)를 시켜요. 이 단계를 [[사전학습]]이라고 해요.</p>
      <p>사전학습이 끝난 모델을 <b>기반 모델</b>이라고 불러요. 문법과 상식, 글의 흐름을 알아서 글을 자연스럽게 이어 써요. 하지만 아직 "질문에 친절히 답하는 법"은 따로 배우지 않았어요.</p>
      <p>비용은 두 숫자로 정해져요. 모델이 <b>얼마나 큰지</b>(파라미터 수)와 <b>얼마나 많이 읽는지</b>(토큰 수)예요. 토큰 하나를 읽을 때 파라미터 하나마다 앞으로 계산 약 2번, 거꾸로([[역전파]]) 약 4번을 해서 계산이 이렇게 어림돼요.</p>
      <p class="eq">계산량 ≈ 6 × 파라미터 수 × 읽은 토큰 수</p>` },
    { h: '미세조정: 이미 배운 모델을 조금 고치기', html: `<p>[[미세조정]]은 무작위 숫자가 아니라 <b>사전학습이 끝난 파라미터에서 출발</b>해요. 그리고 우리가 원하는 일의 예시(수백~수만 개)로 [[경사하강법]]을 몇 걸음 더 해요. 방법은 사전학습과 같고, 출발점과 자료의 양만 달라요.</p>
      <p>우리가 쓰는 대화형 AI도 기반 모델을 "질문 → 좋은 답" 예시로 미세조정한 거예요. 이미 많이 아는 모델이라, 크게 움직이면 원래 알던 것을 잊을 수 있어요. 그래서 보폭([[학습률]])을 아주 작게 잡아요(<a href="#l-2-2">2-2</a> 현장 노하우).</p>
      <p class="eq">미세조정 = 사전학습된 파라미터에서 출발 + 작은 자료로 몇 걸음 더</p>` }
  ],
  lab: {
    title: '처음부터 vs 조금만 고치기', sub: '계산량 어림 · 우리 0.1B 실측 속도로 GPU 시간 환산',
    predict: { q: '1B 모델을 처음부터 제대로(200억 토큰) 학습하는 비용은, 같은 모델을 400만 토큰으로 미세조정하는 비용의 몇 배쯤일까요?', o: ['2~3배', '수십 배', '수천 배 이상'] },
    observe: `1B 모델이라면 처음부터는 GPU 1장으로 <b>한 달 넘게</b>, 미세조정은 <b>10분 정도</b>예요. 약 <b>5,000배</b> 차이예요. 계산량이 파라미터 수와 토큰 수의 <b>곱</b>이라서, 읽는 양이 5,000배 적으면 비용도 5,000배 적어요. 모델을 70B로 키우면 처음부터는 GPU 1장으로 <b>수백 년</b>이 걸려요. 그래서 큰 모델은 GPU 수천 장으로 학습하고, 우리 같은 작은 팀은 공개된 기반 모델을 <b>미세조정</b>해서 써요. 35B MoE는 토큰마다 일부 전문가만 계산해서(<a href="#l-4-6">4-6</a>) 크기에 비해 계산이 적다는 것도 눈여겨보세요.`,
    mount(el, api) {
      // 우리 0.1B 사전학습 실측(R-0001): 76억 토큰을 GPU 30시간에 → GPU 1장의 실효 계산 속도
      const F = 6 * 0.1e9 * 7.6e9 / (30 * 3600);
      const M = [['0.1B', 0.1e9, 0.1e9, '0.1B'], ['1B', 1e9, 1e9, '1B'], ['8B', 8e9, 8e9, '8B'], ['35B MoE', 35e9, 3e9, '35B MoE (활성 3B)'], ['70B', 70e9, 70e9, '70B']];
      const REAL = [['1', 30,'0.1B 사전학습 이어 하기 · 76억 토큰 · GPU 30시간', 'R-0001'],
        ['2', 11.2, '1B MoE 처음부터 · 9억 토큰 · GPU 11.2시간', 'R-0003'],
        ['3', 1.14, '35B MoE 미세조정 · 약 400만 토큰 · GPU 1장 68분', 'R-0095'],
        ['4', 2 * 3557 / 3600, '35B MoE 미세조정 · 1,314걸음 · GPU 2장 59분', 'R-0150']];
      const TICKS = [[1 / 60, '1분'], [1, '1시간'], [24, '1일'], [720, '1달'], [8760, '1년'], [876000, '100년'], [87600000, '1만년']];
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="p51" style="height:270px;background:var(--bg);border-radius:12px"><svg role="img" aria-label="처음부터 학습과 미세조정에 걸리는 시간을 로그 눈금 위에 비교한 그림"></svg></div>
          <ol id="rl51" class="small" style="margin:10px 0 0;padding-left:0;list-style:none;display:grid;gap:3px"></ol>
        </div>
        <div class="ctrls">
          <div><div class="small" style="font-weight:600;margin-bottom:6px">모델 크기 (파라미터 수)</div><div class="row" id="m51" role="group" aria-label="모델 크기 고르기">${M.map((m, i) => `<button data-m="${i}" aria-pressed="false" style="padding:0 14px">${m[0]}</button>`).join('')}</div></div>
          <div class="ctl"><label for="pt51">처음부터: 읽을 글 <output id="pto51"></output></label><input type="range" id="pt51" min="9" max="13.5" step="0.05" value="10.3"></div>
          <button id="ch51" style="align-self:flex-start">권장 어림값: 파라미터 × 20</button>
          <div class="ctl"><label for="ft51">미세조정: 읽을 글 <output id="fto51"></output></label><input type="range" id="ft51" min="5" max="9" step="0.05" value="6.6"></div>
          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">
            <div><div class="bigl">처음부터 (GPU 1장)</div><div class="big" id="a51">-</div><div class="small" id="as51"></div></div>
            <div><div class="bigl">미세조정 (GPU 1장)</div><div class="big" id="b51" style="color:var(--blue)">-</div><div class="small" id="bs51"></div></div>
          </div>
          <div id="r51" aria-live="polite" style="background:var(--bg);border-radius:12px;padding:12px 14px;font-size:16px"></div>
        </div></div>`;
      const $ = q => el.querySelector(q), box = $('#p51'), svg = box.querySelector('svg'), PT = $('#pt51'), FT = $('#ft51');
      let mi = 1, touched = false;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const kor = n => { const f = (v, u) => (v < 10 ? v.toFixed(1).replace(/\.0$/, '') : Math.round(v).toLocaleString('ko-KR')) + u; return n >= 1e12 ? f(n / 1e12, '조') : n >= 1e8 ? f(n / 1e8, '억') : n >= 1e4 ? f(n / 1e4, '만') : Math.round(n) + ''; };
      const dur = h => { const r = (v, u) => (v < 10 ? v.toFixed(1).replace(/\.0$/, '') : Math.round(v).toLocaleString('ko-KR')) + u;
        return h < 1 / 60 ? '1분 미만' : h < 1 ? r(h * 60, '분') : h < 48 ? r(h, '시간') : h < 24 * 60 ? r(h / 24, '일') : h < 8760 * 2 ? r(h / 720, '개월') : h < 8760 * 1e4 ? r(h / 8760, '년') : r(h / 8760 / 1e4, '만 년'); };
      const hours = (act, tok) => 6 * act * tok / F / 3600;
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const m = M[mi], dp = 10 ** +PT.value, df = 10 ** +FT.value, hp = hours(m[2], dp), hf = hours(m[2], df);
        const L = 18, R = 18, lo = Math.log10(1 / 60), hi = Math.log10(1e8), sx = h => L + (Math.log10(Math.max(h, 1 / 120)) - lo) / (hi - lo) * (W - L - R), ay = Math.round(H * 0.52);
        let g = `<line x1="${L}" x2="${W - R}" y1="${ay}" y2="${ay}" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/>`;
        TICKS.forEach(([h, t], i) => { const x = sx(h), show = W >= 460 || i % 2 === 0 || i === TICKS.length - 1;
          g += `<line x1="${x}" x2="${x}" y1="${ay - 5}" y2="${ay + 5}" stroke="var(--ink2)"/>` + (show ? `<text x="${x}" y="${ay + 22}" text-anchor="middle" font-size="12" fill="var(--ink2)">${t}</text>` : ''); });
        REAL.forEach(([n, h], i) => { const x = sx(h), y = ay + (i % 2 ? 68 : 44); g += `<line x1="${x}" x2="${x}" y1="${ay + 6}" y2="${y - 9}" stroke="var(--bg3)" stroke-width="2"/><circle cx="${x}" cy="${y}" r="9" fill="var(--bg3)"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink2)">${n}</text>`; });
        const xp = sx(hp), xf = sx(hf), mid = (xp + xf) / 2, close = Math.abs(xp - xf) < 100;
        g += `<path d="M${xf} ${ay - 16}Q${mid} ${ay - 70} ${xp} ${ay - 16}" fill="none" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="4 4"/>`;
        const ratio = hp / hf, rt = ratio >= 1e4 ? kor(ratio) : Number(ratio.toPrecision(2)).toLocaleString('ko-KR');
        if (!close) g += `<text x="${mid}" y="${ay - 48}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" paint-order="stroke" stroke="var(--bg)" stroke-width="5">× ${rt}</text>`;
        const pin = (x, c, t, y) => `<circle cx="${x}" cy="${ay}" r="9" fill="${c}" stroke="var(--bg)" stroke-width="3"/><text x="${Math.max(30, Math.min(W - 30, x))}" y="${y}" text-anchor="middle" font-size="13" font-weight="700" fill="${c}" paint-order="stroke" stroke="var(--bg)" stroke-width="5">${t}</text>`;
        g += pin(xf, 'var(--blue)', '미세조정', ay - 22) + pin(xp, 'var(--ink)', '처음부터', close ? ay - 44 : ay - 22);
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
        $('#pto51').textContent = kor(dp) + ' 토큰'; $('#fto51').textContent = kor(df) + ' 토큰';
        $('#a51').textContent = dur(hp); $('#b51').textContent = dur(hf);
        $('#as51').textContent = `${kor(hp)} GPU시간 · 책 약 ${kor(dp / 1e5)}권 분량(한 권 ≈ 10만 토큰)`;
        $('#bs51').textContent = `${hf < 1 ? hf.toFixed(2) : kor(hf)} GPU시간 · 책 약 ${kor(Math.max(1, df / 1e5))}권 분량`;
        $('#r51').innerHTML = `처음부터는 미세조정의 <b>약 ${rt}배</b>예요. GPU 1,000장을 한꺼번에 써도 처음부터는 <b>${dur(hp / 1000)}</b> 걸려요.${m[1] !== m[2] ? ' MoE라서 계산은 활성 파라미터(3B)만큼만 했어요.' : ''}`;
        el.querySelectorAll('#m51 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === mi));
        $('#ch51').textContent = `권장 어림값: 파라미터 × 20 = ${kor(m[1] * 20)} 토큰`;
      };
      $('#rl51').innerHTML = REAL.map(r => `<li style="display:grid;grid-template-columns:1.6em minmax(0,1fr) auto;gap:6px"><b style="color:var(--ink)">${r[0]}</b><span>우리 실측: ${r[2]}</span><span style="font-family:var(--mono);font-size:12px">${r[3]}</span></li>`).join('');
      el.querySelectorAll('#m51 button').forEach(b => b.addEventListener('click', () => { mi = +b.dataset.m; PT.value = Math.log10(M[mi][1] * 20).toFixed(2); draw(); touch(); }));
      $('#ch51').addEventListener('click', () => { PT.value = Math.log10(M[mi][1] * 20).toFixed(2); draw(); touch(); });
      PT.addEventListener('input', () => { draw(); touch(); });
      FT.addEventListener('input', () => { draw(); touch(); });
      api.ro(box, draw);
    }
  },
  concept2: [
    { h: '언제 무엇을 쓸까', html: `<p>미세조정이 싸다고 늘 정답은 아니에요. 하고 싶은 일에 따라 가장 싼 방법부터 시도해요.</p>
      <div class="scroll"><table><thead><tr><th>하고 싶은 일</th><th>먼저 해 볼 것</th></tr></thead><tbody>
      <tr><td>답의 말투·형식을 바꾸기</td><td>지시문(프롬프트) 고치기 → 부족하면 미세조정</td></tr>
      <tr><td>우리 문서 내용으로 답하기</td><td>문서를 찾아 질문과 함께 넣어 주기. 미세조정만으로 사실을 넣기는 어려워요(<a href="#l-6-3">6-3</a>)</td></tr>
      <tr><td>한 가지 일을 작은 모델로 빠르게</td><td>작은 모델을 그 일의 예시로 미세조정</td></tr>
      <tr><td>새 언어나 새 분야의 글을 아주 많이</td><td>기반 모델에 이어서 사전학습</td></tr>
      <tr><td>완전히 새로운 구조의 모델</td><td>처음부터 사전학습</td></tr></tbody></table></div>
      <p style="margin-top:12px">미세조정에는 함정도 있어요. 새 자료에 맞추느라 원래 능력을 잊을 수 있거든요. 이를 막는 방법(작은 메모 붙이기, 닻 내리기)은 다음 레슨 <a href="#l-5-2">5-2 LoRA</a>에서 배워요.</p>` }
  ],
  field: {
    title: '더 큰 모델도 덜 읽으면 지고, 작은 미세조정은 형식을 크게 바꿔요',
    html: `<p>우리 팀은 작은 모델을 직접 사전학습해 봤어요. 약 1억(0.1B) 파라미터 모델은 토큰 <b>100억 개</b>를 읽었고, 마지막 이어 하기에만 GPU 30시간이 들었어요. 10배 큰 1B MoE 모델은 처음부터 <b>9억 토큰</b>만 읽혔어요(GPU 11.2시간). 한국어 검증 손실은 0.1B가 <b>3.055</b>, 1B가 <b>3.195</b>. 큰 모델이 오히려 졌어요. 우리 기록의 결론도 "학습량이 가장 큰 변수"예요.</p>
      <p>미세조정은 훨씬 쌌어요. 35B MoE 모델을 문서 작성 예시 342건으로 미세조정하는 데 GPU 약 1.4시간. 자동 검사 통과가 <b>13/80 → 46/80</b>으로 올랐고, 형식 오류는 거의 사라졌어요. 반대로 코드 고치기 예시로 미세조정(GPU 1.14시간)했을 때는 해결 과제가 <b>23 → 24/50</b>으로 잡음 수준이었어요. 행동은 바뀌었지만 실력은 그대로였죠. 미세조정은 <b>형식과 습관</b>을 바꾸는 데 특히 강해요.</p>`,
    src: 'R-0001, R-0003, L-0001, R-0091, R-0092, R-0095, R-0096'
  },
  quiz: [
    { q: '사전학습과 미세조정의 가장 큰 차이는?', o: ['사전학습은 무작위 숫자에서 시작해 아주 많은 글을 읽고, 미세조정은 이미 배운 모델에서 시작해 적은 자료로 조금 고친다', '사전학습은 경사하강법을 쓰고, 미세조정은 다른 방법을 쓴다', '미세조정이 사전학습보다 더 많은 글을 읽는다'], a: 0,
      ex: ['맞아요. 학습 방법은 같고, 출발점과 자료의 양이 달라요.', '둘 다 경사하강법으로 손실을 줄여요. 다른 건 출발점과 자료의 양이에요.', '반대예요. 사전학습은 수십억~수조 토큰, 미세조정은 보통 수백만 토큰 정도예요.'] },
    { q: '계산량 ≈ 6 × 파라미터 수 × 토큰 수예요. 1B 모델이 200억 토큰으로 사전학습할 때와 비교하면, 400만 토큰으로 미세조정할 때 계산량은?', o: ['약 5분의 1', '약 5,000분의 1', '거의 같다'], a: 1,
      ex: ['파라미터 수는 같으니 토큰 수의 비율만 보면 돼요. 200억 ÷ 400만을 계산해 보세요.', '맞아요. 200억 ÷ 400만 = 5,000이에요. 실험에서 본 그 차이예요.', '모델이 같아도 읽는 양이 크게 달라서 계산량도 크게 달라요.'] },
    { q: '0.1B 모델(100억 토큰)이 1B 모델(9억 토큰)보다 한국어 검증 손실이 낮았어요. 가장 알맞은 해석은?', o: ['작은 모델이 항상 더 좋다', '읽은 양이 너무 적으면 큰 모델도 제 실력을 못 낸다', '1B 모델은 한국어를 배울 수 없다'], a: 1,
      ex: ['크기가 같은 조건에서 더 읽히면 보통 큰 모델이 이겨요. 이 비교는 읽은 양이 11배나 달랐어요.', '맞아요. 큰 그릇도 채워야 쓸모가 있어요. 그래서 모델 크기에 맞는 학습량(어림값: 파라미터 × 20)을 따져요.', '9억 토큰만으로도 손실은 꾸준히 내려갔어요. 읽은 양이 부족했을 뿐이에요.'] }
  ],
  summary: ['[[사전학습]]은 무작위 숫자에서 시작해 아주 많은 글로 다음 토큰 맞히기를 익히는 단계로, 기반 모델을 만들어요.', '[[미세조정]]은 기반 모델에서 출발해 적은 예시로 조금 고쳐요. 계산량이 파라미터 수 × 토큰 수에 비례해서, 비용이 수천 배 이상 싸요.', '말투·형식은 미세조정이 잘 바꾸지만, 새 사실을 넣거나 실력을 키우는 건 어려워요. 가장 싼 방법(프롬프트, 문서 넣기)부터 시도해요.'],
  more: `<p style="margin-top:10px">파라미터 N개, 학습 토큰 D개일 때 학습 계산량(FLOP, 곱셈·덧셈 횟수)은 대략</p>
    <p style="text-align:center;font-size:18px"><code>C ≈ 6 · N · D</code> &nbsp;(앞으로 2ND + 역전파 4ND)</p>
    <p>GPU 한 장이 1초에 실제로 해내는 계산을 F라 하면 걸리는 시간은 <code>C ÷ F</code>예요. 이 실험의 F는 우리 0.1B 사전학습 기록(76억 토큰, GPU 30시간)에서 거꾸로 구했어요. MoE는 N 대신 토큰마다 쓰는 활성 파라미터를 넣어요. "D ≈ 20 · N"은 공개 연구에서 나온, 정해진 계산량으로 가장 좋은 모델을 얻는 대략의 비율이에요. 실제로는 이보다 훨씬 많이 읽히는 경우도 많아요.</p>
    <pre><code>F = 6 * 0.1e9 * 7.6e9 / (30 * 3600)      # 우리 0.1B 실측으로 구한 GPU 1장 속도(FLOP/s)
def gpu_hours(n_active, tokens):
    return 6 * n_active * tokens / F / 3600

pre = gpu_hours(1e9, 20 * 1e9)             # 1B, 처음부터 200억 토큰
ft  = gpu_hours(1e9, 4e6)                  # 1B, 미세조정 400만 토큰
print(f"처음부터 {pre:,.0f} GPU시간, 미세조정 {ft*60:.0f}분, {pre/ft:,.0f}배")</code></pre>`
};
