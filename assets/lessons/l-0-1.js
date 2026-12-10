/* 0-1 AI는 '다음'을 맞히는 기계 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-0-1'] = {
  goals: [
    '챗봇이 다음 말을 하나씩 [[예측]]해 이어 붙여 대답을 만든다는 것을 설명할 수 있다.',
    '[[모델]]이 후보마다 매긴 확률을 막대그래프로 읽을 수 있다.',
    '"잘 맞힌다"와 "이해한다"가 왜 다른지 예를 들어 말할 수 있다.'
  ],
  story: {
    html: `<p>휴대폰으로 문자를 쓰면 자판 위에 다음 낱말 후보가 떠요. "오늘 저녁에"까지 치면 "뭐", "같이", "시간" 같은 말이 나오죠.</p>
    <p style="margin:0">휴대폰은 내 마음을 어떻게 알았을까요? 사실 모르는 거예요. 많은 문장을 보고 <b>그다음에 자주 오는 말</b>을 보여 줄 뿐이에요. 놀랍게도 ChatGPT 같은 챗봇도 기본은 이 일을 해요. 훨씬 크고 정교할 뿐이에요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="52" y="6" width="116" height="158" rx="18" fill="#fff" stroke="#14171f" stroke-width="3"/><rect x="64" y="22" width="92" height="34" rx="10" fill="#dfe6ff"/><text x="72" y="44" font-size="13" font-weight="600" fill="#14171f">오늘 저녁에</text>${[[62, '뭐'], [96, '같이'], [130, '시간']].map(c => `<rect x="${c[0]}" y="68" width="28" height="24" rx="6" fill="#ffc933" stroke="#14171f" stroke-width="2"/><text x="${c[0] + 14}" y="85" font-size="11" text-anchor="middle" fill="#14171f">${c[1]}</text>`).join('')}${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => `<rect x="${62 + c * 14}" y="${104 + r * 18}" width="11" height="13" rx="2" fill="#c4cbe0"/>`).join('')).join('')}</svg>`
  },
  concept: [
    { h: '챗봇은 한 조각씩 써요', html: `<p>챗봇은 지금까지의 글을 읽고, 바로 다음에 올 조각 하나를 [[예측]]해요. 고른 조각을 글 끝에 붙이고, 다시 다음 조각을 예측해요. 이것을 수백 번 되풀이하면 긴 대답이 돼요.</p>
      <p class="eq">지금까지의 글 → 다음 조각 예측 → 글에 붙이기 → 다시 처음으로</p>
      <p>이 조각을 [[토큰]]이라고 불러요. 낱말 하나일 때도, 글자 몇 개일 때도 있어요. 이 레슨에서는 편하게 "낱말"로 생각해요. 대답 글자가 화면에 조금씩 나타나는 것도 이렇게 한 조각씩 만들기 때문이에요.</p>` },
    { h: '정답 하나가 아니라 확률표', html: `<p>[[모델]]은 "다음 말은 이것"이라고 하나만 말하지 않아요. 후보마다 "이 말이 올 확률 몇 %"를 매겨요. 모든 후보의 확률을 더하면 100%예요.</p>
      <p>그다음 확률표에서 말 하나를 골라 이어 가요. 보통 확률이 높은 말이 뽑히지만, 낮은 말이 뽑힐 때도 있어요. 같은 질문에 답이 조금씩 달라지는 이유예요(4-7에서 배워요).</p>` }
  ],
  lab: {
    title: '다음 말 맞히기 게임', sub: '확률은 단순화한 예시 · 5라운드 + 보너스',
    predict: { q: '챗봇이 긴 대답을 만들 때, 안에서는 어떤 일이 일어날까요?', o: ['대답 전체를 한 번에 떠올린다', '다음에 올 말을 하나씩 골라 이어 붙인다', '인터넷에서 같은 문장을 찾아 복사한다'] },
    observe: `챗봇은 <b>다음 말 하나</b>를 예측하고, 고른 말을 붙인 뒤 다시 예측해요. 이걸 반복하면 문장이 돼요. 모델은 후보마다 확률을 매기는데, 1등도 30~50%인 경우가 많아요. 그리고 보너스 라운드처럼 <b>모르는 내용도 그럴듯하게</b> 이어 쓸 수 있어요. 잘 맞히는 것과 이해하는 것은 같지 않아요.`,
    mount(el, api) {
      const RD = [
        { c: [['학교에', 18], ['냉장고가', 1], ['날씨가', 34], ['정말', 14]] },
        { c: [['좋아서', 27], ['맑아서', 31], ['파랗게', 2], ['추워서', 16]] },
        { c: [['기분이', 20], ['수학을', 3], ['공원에', 22], ['친구와', 26]] },
        { c: [['공원에', 35], ['구름이', 2], ['자전거를', 15], ['함께', 17]] },
        { c: [['놀러', 21], ['산책하러', 14], ['갔다.', 48], ['먹었다.', 1]] }],
        BONUS = { pre: ['우리', '학교', '점심시간은'], c: [['12시', 41], ['1시', 17], ['모르겠어요', 2], ['12시 30분', 23]] };
      const N = RD.length, top = r => r.c.reduce((b, x) => x[1] > b[1] ? x : b);
      let k = 0, mode = 'play', pick = -1, hits = 0, words = ['오늘은'], touched = false;
      el.innerHTML = `<div class="labgrid">
        <div>
          <div class="bigl" id="rl01"></div>
          <p id="se01" style="font-size:clamp(22px,4.6vw,30px);font-weight:700;line-height:1.45;margin:6px 0 14px"></p>
          <div class="opts" id="ch01" role="group" aria-label="다음 말 후보"></div>
          <div class="fig" id="bx01" style="height:230px;margin-top:16px;background:var(--bg2);border-radius:12px"><svg role="img" aria-label="다음 말 후보의 확률 막대그래프"></svg></div>
        </div>
        <div class="ctrls">
          <div><div class="bigl">모델의 1등과 같은 말을 고른 횟수</div><div class="big" id="sc01">0 / ${N}</div></div>
          <p id="ms01" aria-live="polite" style="margin:0;font-size:16px;min-height:4.5em"></p>
          <div class="row"><button class="btn pri" id="nx01" disabled>다음 라운드 →</button><button id="rs01">처음부터</button></div>
          <p class="small" style="margin:0">확률은 단순화한 예시예요. 실제 모델은 수만 개의 후보 하나하나에 확률을 매겨요.</p>
        </div></div>`;
      const q = s => el.querySelector(s), box = q('#bx01'), svg = box.querySelector('svg'), nx = q('#nx01');
      const cur = () => mode === 'bonus' ? BONUS : RD[k];
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        let rows;
        if (mode === 'end') rows = RD.map((r, i) => { const t = top(r); return [(i + 1) + '. ' + t[0], t[1], 'var(--blue)']; });
        else if (pick < 0) { svg.innerHTML = `<text x="${W / 2}" y="${H / 2 + 5}" text-anchor="middle" font-size="15" fill="var(--ink2)">말을 고르면 모델의 확률표가 열려요</text>`; return; }
        else {
          const r = cur(), t = top(r);
          rows = r.c.map((x, i) => [x[0], x[1], i]).sort((a, b) => b[1] - a[1]).map(x => [x[0], x[1], x[0] === t[0] ? 'var(--blue)' : x[2] === pick ? 'var(--cor)' : 'var(--ink2)']);
          rows.push(['그 밖의 말', 100 - r.c.reduce((s, x) => s + x[1], 0), 'var(--line)']);
        }
        const L = Math.min(120, Math.max(86, W * 0.3)), R = 46, T = 10, B = 10, rh = (H - T - B) / rows.length, bw = W - L - R;
        let s = '';
        rows.forEach((x, i) => {
          const y = T + i * rh, h = Math.min(26, rh - 10), w = Math.max(2, bw * Math.min(1, x[1] / 60));
          s += `<text x="${L - 10}" y="${y + rh / 2 + 5}" text-anchor="end" font-size="14" fill="var(--ink)">${x[0]}</text>`;
          s += `<rect x="${L}" y="${y + (rh - h) / 2}" width="${w}" height="${h}" rx="5" fill="${x[2]}"${x[2] === 'var(--ink2)' ? ' opacity=".4"' : ''}/>`;
          s += `<text x="${L + w + 6}" y="${y + rh / 2 + 5}" font-size="14" font-weight="600" fill="var(--ink)">${x[1]}%</text>`;
        });
        svg.innerHTML = s;
      };
      const render = () => {
        const r = cur(), t = top(r), pre = mode === 'bonus' ? BONUS.pre : words;
        q('#rl01').textContent = mode === 'play' ? `라운드 ${k + 1} / ${N} · 빈칸에 올 말을 골라 보세요` : mode === 'end' ? '1등 말만 이어 붙인 문장' : '보너스 라운드 · 빈칸에 올 말은?';
        const blank = pick < 0 ? '<span style="display:inline-block;min-width:3em;border-bottom:4px solid var(--c)">&nbsp;</span>'
          : `<span style="background:color-mix(in srgb,var(--yel) 55%,transparent);border-radius:6px;padding:0 4px">${t[0]}</span>`;
        q('#se01').innerHTML = mode === 'end'
          ? words.map((w, i) => i ? `<span style="background:color-mix(in srgb,var(--blue) 14%,transparent);border-radius:6px;padding:0 4px">${w}</span>` : w).join(' ')
          : pre.join(' ') + ' ' + blank;
        q('#ch01').innerHTML = mode === 'end' ? '' : r.c.map((x, i) => `<button data-i="${i}" aria-pressed="${i === pick}"${i === pick ? ' class="pick"' : ''}>${x[0]}</button>`).join('');
        q('#sc01').textContent = `${hits} / ${N}`;
        nx.disabled = mode === 'bonus' || (mode === 'play' && pick < 0);
        nx.textContent = mode === 'play' ? (k === N - 1 ? '문장 완성 보기 →' : '다음 라운드 →') : mode === 'end' ? '보너스 라운드 →' : '게임 끝';
        draw();
      };
      const answer = i => {
        if (pick >= 0 || mode === 'end') return;
        pick = i;
        const r = cur(), t = top(r), pk = r.c[i], hit = pk === t;
        if (mode === 'play' && hit) hits++;
        let m;
        if (mode === 'bonus') m = `모델은 우리 학교 규칙을 읽은 적이 없어요. 그런데도 "${t[0]}"에 ${t[1]}%를 줬어요. "모르겠어요"는 2%뿐이에요. 그럴듯한 말을 맞히는 것과 사실을 아는 것은 달라요.`;
        else if (hit) m = `맞혔어요! 모델의 1등(파란 막대)도 "${t[0]}" ${t[1]}%예요. 그래도 1등조차 절반을 넘기 어려워요.`;
        else m = `모델의 1등(파란 막대)은 "${t[0]}" ${t[1]}%, 내 선택(빨간 막대)은 "${pk[0]}" ${pk[1]}%예요. ${pk[1] >= 10 ? '충분히 나올 수 있는 말이에요.' : '어색해서 거의 나오지 않는 말이에요.'}`;
        q('#ms01').textContent = m;
        render();
        (nx.disabled ? q('#rs01') : nx).focus();
        if (!touched) { touched = true; api.reveal(); }
      };
      const next = () => {
        if (mode === 'play') {
          if (pick < 0) return;
          words.push(top(RD[k])[0]); pick = -1;
          if (k < N - 1) { k++; q('#ms01').textContent = ''; }
          else {
            mode = 'end';
            const ps = RD.map(r => top(r)[1]);
            q('#ms01').textContent = `모델은 매번 1등 말을 골라 글 끝에 붙였어요. ${N}번 이으니 문장이 됐죠. 그런데 1등의 확률도 ${Math.min(...ps)}~${Math.max(...ps)}%뿐이에요. 다른 말이 뽑혔다면 전혀 다른 문장이 됐을 거예요. 여러분은 ${N}번 중 ${hits}번, 모델의 1등과 같은 말을 골랐어요.`;
          }
        } else if (mode === 'end') { mode = 'bonus'; pick = -1; q('#ms01').textContent = '이번엔 모델이 읽은 적 없는 내용이에요. 모델은 어떤 말을 이어 쓸까요?'; }
        render();
        const b = q('#ch01 button'); (b || nx).focus();
      };
      const reset = () => { k = 0; mode = 'play'; pick = -1; hits = 0; words = ['오늘은']; q('#ms01').textContent = ''; render(); q('#ch01 button').focus(); };
      q('#ch01').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) answer(+b.dataset.i); });
      nx.addEventListener('click', next);
      q('#rs01').addEventListener('click', reset);
      render();
      api.ro(box, draw);
    }
  },
  concept2: [
    { h: '맞힘과 이해는 달라요', html: `<p>다음 말을 잘 맞히려면 문법, 상식, 말투를 많이 알아야 해요. 그래서 거대한 [[모델]]은 꽤 똑똑해 보여요. 실제로 쓸모도 많아요.</p>
      <p>하지만 "그럴듯한 다음 말"과 "사실인 말"은 다를 수 있어요. 보너스 라운드처럼, 모델은 본 적 없는 내용도 자신 있게 이어 쓰니까요. 그래서 이 사이트는 두 가지를 함께 배워요. 모델이 <b>어떻게 맞히는지</b>(레벨 1~5), 그리고 <b>정말 아는지 어떻게 확인하는지</b>(레벨 6)예요.</p>` }
  ],
  field: {
    title: '점수는 올랐는데, 배운 건 말투였어요',
    html: `<p>우리 팀은 350억 파라미터 언어 모델에게 가상 조직의 문서를 스스로 공부하게 했어요. 공부 뒤 시험 점수가 올라서, 처음엔 성공인 줄 알았어요.</p>
      <p>그런데 공부하지 <b>않은</b> 조직의 문서로 본 시험 점수도 똑같이 올랐어요. 모델은 내용이 아니라 "거절하지 않고 짧게 답하는 말투"를 배운 거였어요. 공정하게 다시 재니 진짜 효과는 <b>−0.7점</b>, 사실상 0이었어요.</p>
      <p>그럴듯하게 답하는 것과 내용을 아는 것은 이렇게 달라요. 어떻게 알아냈는지는 <a href="#l-6-3" style="color:var(--yel)">6-3 속지 않는 평가</a>에서 자세히 봐요.</p>`,
    src: 'X-0015 (2026-12-10)'
  },
  quiz: [
    { q: '챗봇이 긴 대답을 만드는 방식으로 가장 알맞은 것은?', o: ['대답 전체를 미리 정해 두고 한 번에 내보낸다', '다음 조각 하나를 예측해 붙이고, 이것을 되풀이한다', '질문과 똑같은 문장을 인터넷에서 찾아 보여 준다'], a: 1,
      ex: ['한 번에 나오는 것처럼 보여도 실제로는 한 조각씩 만들어요. 글자가 조금씩 나타나는 이유예요.', '맞아요. 예측하고, 붙이고, 다시 예측해요. 이 반복이 대답을 만들어요.', '모델은 검색해서 복사하지 않아요. 배운 확률로 새로 이어 써요.'] },
    { q: '"날씨가" 다음 후보 넷의 확률이 31%, 27%, 16%, 2%예요. 나머지 24%는 무엇일까요?', o: ['계산 실수다', '화면에 안 보인 수많은 다른 말들의 확률을 합친 것', '모델이 고장 날 확률'], a: 1,
      ex: ['모든 후보의 확률을 더하면 100%여야 해요. 보이는 넷만 더하면 76%라서 24%가 남아요.', '맞아요. 실제 모델은 수만 개의 조각 하나하나에 확률을 매겨요. 화면에는 일부만 보여 줬어요.', '확률표는 "다음에 어떤 말이 올까"에 대한 거예요. 고장과는 상관없어요.'] },
    { q: '모델이 "우리 학교 점심시간은 12시예요"라고 자신 있게 답했어요. 어떻게 받아들이면 좋을까요?', o: ['자신 있게 말했으니 사실이다', '그럴듯한 말을 이어 썼을 뿐일 수 있으니 확인해 본다', '모델은 항상 틀리니 무시한다'], a: 1,
      ex: ['자신 있는 말투도 예측으로 만든 거예요. 말투가 사실을 보장하지 않아요.', '맞아요. 많은 학교의 점심시간이 12시쯤이라 그럴듯할 뿐이에요. 우리 학교 규칙은 따로 확인해야 해요.', '모델은 쓸모 있는 답을 자주 줘요. 무시하기보다 확인하는 게 정답이에요.'] }
  ],
  summary: ['챗봇은 지금까지의 글을 보고 다음 조각([[토큰]]) 하나를 [[예측]]해 붙여요. 이것을 되풀이해 대답을 만들어요.', '[[모델]]은 후보마다 확률을 매겨요. 모두 더하면 100%이고, 1등도 확신이 크지 않을 때가 많아요.', '그럴듯하게 맞히는 것과 내용을 아는 것은 달라요. 그래서 결과를 확인하는 법도 함께 배워요.'],
  more: `<p style="margin-top:10px">문장 전체의 확률은 단계마다의 확률을 곱한 값이에요. 앞의 말들이 주어졌을 때 다음 말이 올 확률을 차례로 곱해요.</p>
    <p style="text-align:center;font-size:18px"><code>P(문장) = P(w₁) × P(w₂ | w₁) × P(w₃ | w₁ w₂) × …</code></p>
    <p>게임의 다섯 단계(1등만 고름)를 곱하면 0.34 × 0.31 × 0.26 × 0.35 × 0.48 ≈ 0.0046, 약 0.46%예요. 가장 그럴듯한 길도 전체로 보면 드문 문장이에요. 글이 길수록 이 곱은 아주 작아져서, 실제로는 로그를 써서 더해요(1-4에서 배워요).</p>
    <pre><code>table = {
    "오늘은": {"날씨가": 0.34, "학교에": 0.18, "정말": 0.14, "냉장고가": 0.01},
    "날씨가": {"맑아서": 0.31, "좋아서": 0.27, "추워서": 0.16, "파랗게": 0.02},
}
words = ["오늘은"]
for _ in range(2):
    cand = table[words[-1]]                 # 후보와 확률 찾기
    words.append(max(cand, key=cand.get))   # 1등을 골라 붙이기
print(" ".join(words))   # 오늘은 날씨가 맑아서</code></pre>
    <p class="small">진짜 모델은 마지막 말 하나가 아니라 지금까지의 글 전체를 보고 확률을 계산해요. 위 코드는 원리만 보인 단순화한 예시예요.</p>`
};
