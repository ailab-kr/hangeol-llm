/* 0-2 이 여정의 지도와 공부법 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-0-2'] = {
  goals: [
    '노선도에서 레벨과 레슨의 순서, 지금 내 위치를 읽을 수 있다.',
    '"[[예측]] 먼저 → 해보기 → 확인" 순서로 공부하는 법을 설명할 수 있다.',
    '막혔을 때 돌아갈 레슨을 스스로 찾을 수 있다.'
  ],
  story: {
    html: `<p>처음 가 보는 도시에서 지하철을 탄다고 해 봐요. 노선도를 보면 지금 어디 있는지, 몇 정거장 남았는지, 어디서 갈아타는지 알 수 있어요.</p>
    <p style="margin:0">이 사이트도 노선도예요. <b>레벨은 색이 다른 노선, 레슨은 역</b>이에요. 모든 역에 다 내릴 필요는 없어요. 가려는 곳에 따라 타는 구간이 달라져요. 오늘은 내 목적지와 타는 법을 정해 봐요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="4" y="4" width="212" height="162" rx="14" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M30 44H190" stroke="#8a94a6" stroke-width="8" stroke-linecap="round"/><path d="M190 44A21 21 0 0 1 190 86" stroke="#8a94a6" stroke-width="8" fill="none" opacity=".55"/><path d="M190 86H30" stroke="#00a06b" stroke-width="8" stroke-linecap="round"/><path d="M30 86A21 21 0 0 0 30 128" stroke="#00a06b" stroke-width="8" fill="none" opacity=".55"/><path d="M30 128H190" stroke="#3451ff" stroke-width="8" stroke-linecap="round"/>${[60, 110, 160].map(x => `<circle cx="${x}" cy="44" r="9" fill="#8a94a6" stroke="#8a94a6" stroke-width="4"/>`).join('')}<circle cx="160" cy="86" r="9" fill="#00a06b" stroke="#00a06b" stroke-width="4"/><circle cx="110" cy="86" r="15" fill="#f5c542" opacity=".5"/><circle cx="110" cy="86" r="10" fill="#fff" stroke="#00a06b" stroke-width="4"/><circle cx="60" cy="86" r="9" fill="#fff" stroke="#00a06b" stroke-width="4"/>${[60, 110, 160].map(x => `<circle cx="${x}" cy="128" r="9" fill="#fff" stroke="#3451ff" stroke-width="4"/>`).join('')}</svg>`
  },
  concept: [
    { h: '노선도 읽는 법', html: `<p>홈 화면의 노선도에서 <b>채워진 역</b>은 마친 레슨, <b>가운데 점이 있는 역</b>은 지금 공부할 수 있는 레슨이에요. <b>깜빡이는 역</b>이 다음 걸음이에요. 레슨마다 시간(분)과 난이도(●○○)가 적혀 있어요.</p>
      <ul><li><b>레벨 0~3</b>: 기초. 수학 감각, 기계가 배우는 원리, 신경망.</li>
      <li><b>레벨 4~5</b>: 언어 모델이 글을 다루는 법, 큰 모델을 작은 PC에서 다루는 실무.</li>
      <li><b>레벨 6</b>: 결과를 믿어도 되는지 확인하는 법. 이 사이트에서 가장 중요한 노선이에요.</li>
      <li><b>레벨 7</b>: 작은 모델을 직접 학습시키고 정직하게 평가해요.</li></ul>` },
    { h: '"예측 먼저" 공부법', html: `<p>모든 레슨의 직접 해보기는 같은 순서로 진행돼요.</p>
      <p class="eq">예측 → 해보기 → 확인 → (틀렸다면) 왜?</p>
      <ol><li><b>예측</b>: 결과를 보기 전에 "이렇게 될 것 같다"를 골라요.</li><li><b>해보기</b>: 버튼과 슬라이더로 직접 움직여요.</li><li><b>확인</b>: 내 [[예측]]과 결과를 비교해요. 틀렸다면 어디서 생각이 어긋났는지 찾아요.</li></ol>
      <p>결과를 먼저 보면 "원래 알았어"라고 느끼기 쉬워요. 미리 골라 두면 내가 무엇을 몰랐는지 정확히 보여요. <b>틀린 예측은 실패가 아니라 가장 좋은 공부 재료</b>예요. 과학자들도 같은 방법을 써요. 이것을 [[사전 등록]]이라고 해요(6-1에서 배워요).</p>` }
  ],
  lab: {
    title: '나만의 노선 짜기', sub: '노선도 자료로 계산 · 기간은 대략적인 추정',
    predict: { q: '일주일에 2시간씩 공부해서 레벨 7까지 모두 마치려면 얼마나 걸릴까요?', o: ['약 한 달', '약 서너 달', '1년 넘게'] },
    observe: `이 계산기는 노선도 자료(레슨별 시간)를 그대로 읽어서 계산해요. "실무" 경로를 주 2시간으로 하면 <b>넉 달쯤</b> 걸려요. 생각보다 길었나요, 짧았나요? 방금처럼 예측과 결과를 비교하는 것, 그게 이 레슨의 공부법이에요. 목표가 바뀌면 경로도 바뀌어요. 언제든 다시 짜도 돼요.`,
    mount(el, api) {
      const LV = window.HG.levels, F = 1.5, PRAC = 2, PY = 10;
      const G = [
        { n: '이해만', d: '원리를 알고 싶어요 · 레벨 0~4와 맛보기', lv: [0, 1, 2, 3, 4], plus: ['l-5-1', 'l-6-3'], code: false },
        { n: '직접 해보기', d: '작은 모델을 직접 학습시켜 보고 싶어요', lv: [0, 1, 2, 3, 4, 7], plus: ['l-5-1', 'l-5-2', 'l-5-4', 'l-6-1', 'l-6-3'], code: true },
        { n: '실무', d: '학습과 평가를 제대로 하고 싶어요 · 전체', lv: [0, 1, 2, 3, 4, 5, 6, 7], plus: [], code: true }];
      let g = 2, skip1 = false, touched = false;
      el.innerHTML = `<div class="labgrid">
        <div><div class="fig" id="bx02" style="height:290px;background:var(--bg2);border-radius:12px"><svg role="img" aria-label="나에게 맞춘 레슨 노선. 진한 원은 탈 역, 작은 점은 건너뛰는 역"></svg></div>
          <ul id="tl02" style="margin:14px 0 0;padding-left:1.2em;font-size:15px"></ul></div>
        <div class="ctrls">
          <div class="row" style="gap:22px"><div><div class="bigl">탈 역(레슨)</div><div class="big" id="n02">-</div></div><div><div class="bigl">예상 기간</div><div class="big" id="w02">-</div></div></div>
          <p class="small" id="h02" aria-live="polite" style="margin:0"></p>
          <div role="group" aria-label="목표 고르기" id="g02" style="display:flex;flex-direction:column;gap:8px">${G.map((x, i) => `<button data-g="${i}" aria-pressed="false" style="justify-content:flex-start;text-align:left;border-radius:14px;min-height:56px;padding:8px 14px;flex-direction:column;align-items:flex-start;gap:0"><span>${x.n}</span><span class="small" style="font-weight:400">${x.d}</span></button>`).join('')}</div>
          <div class="ctl"><label for="t02">일주일에 공부할 시간 <output id="to02"></output></label><input type="range" id="t02" min="1" max="10" step="1" value="3"></div>
          <button id="s02" aria-pressed="false" style="border-radius:14px;text-align:left;padding:8px 14px;line-height:1.4">레벨 1 건너뛰기: 끔</button>
          <p class="small" style="margin:0">0-3 준비물 점검에서 "레벨 2부터"가 나왔다면 레벨 1을 건너뛰어도 돼요.</p>
        </div></div>`;
      const q = s => el.querySelector(s), box = q('#bx02'), svg = box.querySelector('svg'), T = q('#t02');
      const plan = () => {
        const goal = G[g], rows = []; let cum = 0;
        LV.forEach(L => {
          const ids = L.lessons.filter(x => (goal.lv.includes(L.id) || goal.plus.includes(x[0])) && !(skip1 && L.id === 1)).map(x => x[0]);
          const pre = L.id === 7 && goal.code && ids.length ? PY : 0;
          const h = L.lessons.filter(x => ids.includes(x[0])).reduce((s, x) => s + x[3] * F / 60 + (L.id === 7 ? PRAC : 0), 0);
          const r = { L, ids, pre, h, s0: cum + pre };
          cum += pre + h; r.s1 = cum; rows.push(r);
        });
        return { rows, total: cum, n: rows.reduce((s, r) => s + r.ids.length, 0) };
      };
      const wr = r => { const hpw = +T.value, a = Math.floor(r.s0 / hpw + 1e-9) + 1, b = Math.max(a, Math.ceil(r.s1 / hpw - 1e-9)); return a === b ? `${a}주` : `${a}~${b}주`; };
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const p = plan(), n = LV.length, pad = 10, rh = (H - pad * 2) / n, x0 = 44, x1 = W - 80;
        let s = '';
        p.rows.forEach((r, i) => {
          const y = pad + rh * (i + .5), m = r.L.lessons.length, on = r.ids.length > 0;
          s += `<circle cx="16" cy="${y}" r="12" fill="${on ? 'var(--ink)' : 'var(--bg3)'}"/><text x="16" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="${on ? 'var(--bg)' : 'var(--ink2)'}">${r.L.id}</text>`;
          s += `<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" stroke="${on ? r.L.c : 'var(--line)'}" stroke-width="${on ? 6 : 3}" stroke-linecap="round"${on ? '' : ' stroke-dasharray="2 6"'}/>`;
          r.L.lessons.forEach((x, j) => {
            const cx = x0 + (x1 - x0) * (j + .5) / m;
            s += r.ids.includes(x[0]) ? `<circle cx="${cx}" cy="${y}" r="7" fill="var(--bg)" stroke="${r.L.c}" stroke-width="4"/>` : `<circle cx="${cx}" cy="${y}" r="4" fill="var(--bg2)" stroke="var(--ink2)" stroke-width="1.5" opacity=".6"/>`;
          });
          s += `<text x="${W - 6}" y="${y + 5}" text-anchor="end" font-size="13"${on ? ' font-weight="600"' : ''} fill="${on ? 'var(--ink)' : 'var(--ink2)'}">${on ? wr(r) : '건너뜀'}</text>`;
        });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const render = () => {
        const p = plan(), hpw = +T.value, wk = Math.max(1, Math.ceil(p.total / hpw - 1e-9)), goal = G[g];
        q('#n02').textContent = p.n + '개';
        q('#w02').textContent = wk + '주';
        q('#to02').textContent = hpw + '시간';
        let h = `총 약 ${Math.round(p.total)}시간, 약 ${Math.max(1, Math.round(wk / 4.3))}달이에요.${goal.code ? ` 레벨 7 실습과 파이썬 기초 ${PY}시간을 넣었어요.` : ''}`;
        if (wk > 52) h += ' 1년이 넘어요. 주당 시간을 조금 늘리거나 짧은 경로부터 시작해 봐요.';
        else if (hpw >= 8) h += ' 빠른 속도예요. 복습할 시간도 꼭 남겨 두세요.';
        q('#h02').textContent = h;
        q('#tl02').innerHTML = p.rows.filter(r => r.ids.length).map(r =>
          (r.pre ? `<li class="small" style="list-style:none;margin-left:-1.2em">+ 레벨 7 전에 파이썬 기초 익히기 (사이트 밖, 약 ${PY}시간)</li>` : '') +
          `<li style="margin:3px 0"><b>레벨 ${r.L.id} ${r.L.name}</b> · ${r.ids.length === r.L.lessons.length ? '전체 ' + r.ids.length + '개' : r.ids.map(id => id.slice(2)).join(', ') + '만'} · ${wr(r)}차</li>`).join('');
        el.querySelectorAll('[data-g]').forEach(b => { const on = +b.dataset.g === g; b.setAttribute('aria-pressed', on); b.style.borderColor = on ? 'var(--c)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--c) 14%,var(--bg))' : ''; });
        const sb = q('#s02'); sb.setAttribute('aria-pressed', skip1); sb.textContent = '레벨 1 건너뛰기: ' + (skip1 ? '켬' : '끔');
        sb.style.borderColor = skip1 ? 'var(--c)' : ''; sb.style.background = skip1 ? 'color-mix(in srgb,var(--c) 14%,var(--bg))' : '';
        draw();
      };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { g = +b.dataset.g; render(); touch(); }));
      T.addEventListener('input', () => { render(); touch(); });
      q('#s02').addEventListener('click', () => { skip1 = !skip1; render(); touch(); });
      render();
      api.ro(box, draw);
    }
  },
  concept2: [
    { h: '막혔을 때 돌아갈 곳', html: `<p>뒤로 갈수록 앞의 개념을 다시 써요. 막히면 부끄러워하지 말고 앞 역으로 잠깐 돌아가요.</p>
      <div class="scroll"><table><thead><tr><th>이런 데서 막히면</th><th>여기로 돌아가요</th></tr></thead><tbody>
      <tr><td>그래프와 함수가 낯설어요</td><td><a href="#l-1-1">1-1 함수</a></td></tr>
      <tr><td>"기울기", "변화량"이 헷갈려요</td><td><a href="#l-1-2">1-2 기울기</a></td></tr>
      <tr><td>평균, 확률, % 계산이 헷갈려요</td><td><a href="#l-1-3">1-3 평균·흩어짐·확률</a></td></tr>
      <tr><td>로그가 나오면 멈춰요</td><td><a href="#l-1-4">1-4 로그와 지수</a></td></tr>
      <tr><td>"손실"이 뭔지 흐릿해요</td><td><a href="#l-2-1">2-1 예측과 오차</a></td></tr>
      <tr><td>처음 보는 낱말이 나와요</td><td>밑줄 친 말에 마우스를 올리거나 <a href="#glossary">용어집</a></td></tr></tbody></table></div>
      <ul style="margin-top:12px"><li>한 문장에서 15분 넘게 멈췄다면, 표시해 두고 넘어가요. 뒤에서 그림으로 다시 만나면 풀리는 경우가 많아요.</li><li>퀴즈를 틀렸다면 해설을 읽고, 다음 날 한 번 더 풀어 봐요.</li></ul>` }
  ],
  field: {
    title: '우리 팀도 이 순서로 일해요',
    html: `<p>이 사이트의 현장 이야기는 우리 팀의 학습 기록(학습 원장)에서 와요. 원장에는 실험 하나하나가 같은 순서로 적혀요. <b>실행 전 계획과 예측 → 실행 → 결과와 교훈 기록</b>이에요.</p>
      <p>예를 들어 한 실험에서는 결과가 나오기 <b>전에</b> "합격하면 실제 문서로 넘어가고, 아니면 공부 자료를 두 배로 늘린다"를 적어 두었어요. 결과를 본 뒤에 마음이 흔들리지 않게요.</p>
      <p>틀린 기록도 지우지 않고 고쳐요. "이 설정이 11% 빠르다"고 적었다가, 다른 실험과 동시에 돌리며 잰 값이라 믿을 수 없다는 걸 알았어요. 혼자 돌려 다시 재니 1.3~1.7배 빨랐어요. 여러분의 "예측 → 해보기 → 확인"도 똑같은 고리예요.</p>`,
    src: 'README, C-0022, X-0015 (2026-12-10)'
  },
  quiz: [
    { q: '"예측 먼저" 공부법의 순서로 알맞은 것은?', o: ['해보기 → 확인 → 예측', '예측 → 해보기 → 확인', '확인 → 예측 → 해보기'], a: 1,
      ex: ['먼저 해 보면 결과를 이미 알아 버려요. 그 뒤의 예측은 의미가 없어요.', '맞아요. 먼저 짐작하고, 직접 해 보고, 예측과 비교해요. 틀렸다면 "왜?"를 물어요.', '결과를 확인한 뒤의 예측은 예측이 아니에요.'] },
    { q: '2-2 경사하강법에서 "기울기"라는 말이 자꾸 헷갈려요. 어디로 돌아가면 좋을까요?', o: ['0-1 AI는 다음을 맞히는 기계', '1-2 기울기: 얼마나 가파른가', '6-3 속지 않는 평가'], a: 1,
      ex: ['0-1은 AI가 하는 일의 큰 그림이에요. 기울기는 다루지 않아요.', '맞아요. 기울기 돋보기 랩으로 감을 잡고 오면 2-2가 훨씬 쉬워요.', '6-3은 평가에 대한 레슨이에요. 기울기의 기초는 레벨 1에 있어요.'] },
    { q: '결과를 본 뒤에 "원래 이렇게 될 줄 알았어"라고 예측을 적으면 어떤 문제가 생길까요?', o: ['문제없다, 결과와 같으니 좋은 예측이다', '내가 무엇을 몰랐는지 알 수 없게 된다', '실험이 더 빨라진다'], a: 1,
      ex: ['결과를 보고 쓴 예측은 언제나 맞아요. 그래서 아무것도 알려 주지 않아요.', '맞아요. 미리 적어야 틀린 곳이 드러나고, 거기서 배울 수 있어요.', '속도와는 상관없어요. 문제는 배울 기회를 잃는다는 거예요.'] }
  ],
  summary: ['노선도에서 레벨은 노선, 레슨은 역이에요. 목표에 따라 타는 구간이 달라요.', '공부는 [[예측]] → 해보기 → 확인 순서로 해요. 틀린 예측이 가장 좋은 공부 재료예요.', '막히면 기초 레슨(1-1~2-1)이나 용어집으로 돌아가요. 우리 팀의 실험도 계획 → 실행 → 기록을 돌아요.'],
  more: `<p style="margin-top:10px">실험의 예상 기간은 이렇게 계산했어요.</p>
    <p style="text-align:center;font-size:17px"><code>총 시간 = Σ(레슨 분 × 1.5 ÷ 60) + 레벨 7 실습 2시간 × 레슨 수 + 파이썬 기초 10시간</code></p>
    <p style="text-align:center;font-size:17px"><code>주 수 = 올림(총 시간 ÷ 주당 시간)</code></p>
    <p>1.5배는 다시 읽기와 퀴즈 시간이에요. 실습과 파이썬 시간은 대략적인 추정이라 사람마다 달라요. 파이썬 기초는 "직접 해보기"와 "실무" 경로에만 넣었어요.</p>
    <pre><code>import math
minutes = [10, 8, 10, 12, 14]          # 탈 레슨의 시간(분)
hours = sum(m * 1.5 / 60 for m in minutes)
per_week = 3                            # 일주일에 공부할 시간
print(round(hours, 1), "시간 →", math.ceil(hours / per_week), "주")</code></pre>`
};
