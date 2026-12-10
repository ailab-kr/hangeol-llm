/* 6-2 공정 비교: 한 번에 하나만 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-6-2'] = {
  goals: [
    '두 결과를 비교하기 전에 "바뀐 것이 정말 하나뿐인지" 조건표로 확인할 수 있다.',
    '[[교란]]이 섞인 차이를 조건별 몫으로 나눠 보고, 진짜 비교 대상의 몫을 찾을 수 있다.',
    '조건을 맞출 수 없을 때 "교란됨"이라고 표시하고 판정에서 빼는 이유를 설명할 수 있다.'
  ],
  story: {
    html: `<p>두 친구가 라면 빨리 끓이기 대결을 했어요. 한 친구가 <b>새로 산 냄비</b>로 2분이나 빨리 끝냈어요. "역시 새 냄비가 최고야!"</p>
    <p style="margin:0">그런데 다시 보니 그 친구는 <b>센 불</b>에, 물도 <b>적게</b> 넣었어요. 세 가지가 한꺼번에 달랐으니, 2분 중 냄비 몫이 얼마인지는 아무도 몰라요. 냄비 덕분인지 알고 싶다면 불 세기와 물 양을 똑같이 맞추고, <b>냄비 하나만</b> 바꿔서 다시 겨뤄야 해요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="128" width="204" height="10" rx="5" fill="var(--line)"/><path d="M22 84h70v34a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10z" fill="var(--ink)"/><path d="M12 90h10M92 90h10" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><path d="M128 84h70v34a10 10 0 0 1-10 10h-50a10 10 0 0 1-10-10z" fill="var(--blue)"/><path d="M118 90h10M198 90h10" stroke="var(--blue)" stroke-width="6" stroke-linecap="round"/><path d="M40 66q6-10 0-20M57 66q6-10 0-20M74 66q6-10 0-20" stroke="var(--ink2)" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M146 66q6-10 0-20M163 66q6-10 0-20M180 66q6-10 0-20M154 40q6-10 0-20M172 40q6-10 0-20" stroke="var(--ink2)" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M38 150q4-8 8 0q4-8 8 0M146 150q4-12 8 0q4-14 8 0q4-12 8 0q4-14 8 0" stroke="var(--cor)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
  },
  concept: [
    { h: '바꾼 게 하나여야 이유도 하나예요', html: `<p>과학 시간에 배운 <b>변인 통제</b>를 떠올려 봐요. 식물에 비료를 주면 더 자라는지 보려면, 화분 두 개의 햇빛·물·흙은 똑같이 하고 <b>비료만</b> 다르게 해요.</p>
      <div class="scroll"><table><thead><tr><th>과학 시간</th><th>뜻</th><th>AI 실험에서는</th></tr></thead><tbody>
      <tr><td>조작 변인</td><td>일부러 바꾸는 것 하나</td><td>새 학습 방법, 새 설정</td></tr>
      <tr><td>통제 변인</td><td>똑같이 맞추는 나머지 전부</td><td>배치 크기, 엔진, 프롬프트, 시드, 측정 길이…</td></tr>
      <tr><td>종속 변인</td><td>재는 결과</td><td>점수, 속도</td></tr></tbody></table></div>
      <p style="margin-top:12px">원리는 간단한데, AI 실험에서는 지키기가 생각보다 어려워요. 손잡이가 너무 많거든요.</p>` },
    { h: '교란: 몰래 같이 바뀐 것', html: `<p>비교하려던 것 말고 다른 조건이 함께 달라져 결과를 흐리는 것을 [[교란]]이라고 해요. LLM 실험에서 자주 몰래 바뀌는 손잡이들이에요.</p>
      <div class="scroll"><table><thead><tr><th>손잡이</th><th>바뀌면 생기는 일</th></tr></thead><tbody>
      <tr><td>[[배치]] 크기</td><td>한 걸음에 보는 문항 수가 달라져 속도와 학습 과정이 함께 바뀐다</td></tr>
      <tr><td>추론 엔진</td><td>같은 모델, 같은 질문에도 답이 달라질 수 있다</td></tr>
      <tr><td>[[양자화]]</td><td>숫자를 몇 비트로 저장하느냐에 따라 출력이 조금씩 바뀐다</td></tr>
      <tr><td>프롬프트(질문을 감싸는 말)</td><td>"짧게 답하세요" 한마디로 점수가 크게 달라진다</td></tr>
      <tr><td>같은 GPU의 다른 작업</td><td>GPU를 나눠 쓰면 속도가 느리게 나온다</td></tr></tbody></table></div>` }
  ],
  lab: {
    title: '교란 탐정', sub: '숫자는 단순화한 예시 · 각 몫은 서로 더해진다고 가정',
    predict: { q: '새 설정이 기준보다 40만큼 빨랐어요. 그런데 배치 크기, 같은 GPU의 다른 작업, 측정 길이도 달랐어요. 새 설정의 진짜 몫은?', o: ['40 전부', '40보다 작을 것 같다', '조건을 맞춰 보기 전에는 알 수 없다'] },
    observe: `조건을 하나씩 맞출 때마다 "누구 몫인지 모르는 차이"가 줄었죠. 속도 비교에서 처음 보인 +40 중 새 설정(묶기)의 몫은 +12뿐이었어요. 점수 비교에서는 반대 일도 일어나요. 양자화를 맞추자 차이가 오히려 <b>커졌어요</b>. 교란은 효과를 부풀리기도 하고 숨기기도 해요. 그래서 하나라도 맞추지 못한 비교는 "교란됨"이라고 적고 판정에 쓰지 않아요. 이 실험의 몫은 설명을 위해 만든 숫자예요. 실제로는 조건을 맞춘 실험을 새로 해야만 몫을 알 수 있어요.`,
    mount(el, api) {
      const S = {
        spd: { name: '속도 비교', unit: '토큰/초', A: ['기준 설정', 95], B: ['새 설정', 135], tg: ['문항 이어 붙이기(묶기)', '안 함', '함', 12],
          k: [['배치 크기 (한 걸음의 문항 수)', '8', '16', 18, '한 걸음에 문항이 두 배면, 걸음마다 드는 고정 비용이 더 많은 문항에 나뉘어 빨라져요.'],
              ['같은 GPU의 다른 작업', '함께 돌았음', '혼자', 7, '기준을 잴 때 다른 학습이 GPU를 나눠 써서 기준이 느리게 나왔어요.'],
              ['측정 길이', '20단계', '6단계', 3, '짧게 잰 값은 흔들림이 커요. 이번엔 우연히 높게 나왔어요(6-4).']] },
        acc: { name: '점수 비교', unit: '점', A: ['원래 모델', 30], B: ['공부한 모델', 48], tg: ['문서 공부(학습)', '안 함', '함', 6],
          k: [['질문을 감싸는 말 (프롬프트)', '"문서를 보고 답하세요"', '"추측이라도 짧게"', 11, '문서가 없는데 "문서를 보고 답하라"고 하면 원래 모델은 자주 거절해요. 짧게 추측하라고 하면 그것만으로 점수가 올라요.'],
              ['답을 만든 추론 엔진', '엔진 1', '엔진 2', 3, '같은 모델이라도 엔진이 다르면 출력이 달라져요.'],
              ['숫자 정밀도 (양자화)', '16비트', '4비트', -2, '공부한 모델만 4비트로 줄여 평가해서 오히려 2점 손해를 봤어요. 교란은 효과를 숨기기도 해요.']] }
      };
      let sc = 'spd', on = [], order = [], touched = false;
      el.innerHTML = `<div class="row" role="group" aria-label="비교 고르기" id="sc62" style="margin-bottom:14px">${Object.keys(S).map(k => `<button data-s="${k}">${S[k].name}</button>`).join('')}</div>
        <div class="labgrid"><div>
          <div class="row" style="align-items:flex-end;gap:16px;margin-bottom:10px"><div><div class="bigl" id="kl62">누구 몫인지 모르는 차이</div><div class="big" id="k62">+40</div></div><span class="tag" id="v62" style="font-size:15px;padding:6px 12px"></span></div>
          <div class="fig" id="w62" style="min-height:250px;background:var(--bg);border-radius:14px"><svg role="img" aria-label="처음 본 차이를 조건별 몫으로 나눈 폭포 그래프"></svg></div>
        </div>
        <div class="ctrls" id="kn62"></div></div>
        <p class="small" id="n62" aria-live="polite" style="margin:12px 0 0;min-height:1.6em"></p>`;
      const $ = s => el.querySelector(s), box = $('#w62'), svg = box.querySelector('svg');
      const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const knobs = () => {
        const D = S[sc];
        $('#kn62').innerHTML = `<div style="background:var(--bg);border-radius:14px;padding:12px 14px;font-size:15px"><div class="small">비교 대상 (바꾸려던 것)</div><b>${D.tg[0]}</b><div class="small">${D.A[0]}: ${D.tg[1]} → ${D.B[0]}: ${D.tg[2]}</div></div>
          <span class="small" style="font-weight:600;margin-bottom:-6px">함께 달랐던 조건. 눌러서 같게 맞춰 보세요.</span>` +
          D.k.map((k, i) => `<button data-k="${i}" aria-pressed="false" style="justify-content:flex-start;text-align:left;border-radius:14px;min-height:64px;padding:10px 14px;flex-direction:column;align-items:flex-start;gap:2px"><span>${k[0]} <b class="sw">다름</b></span><span class="small" style="font-weight:400">${D.A[0]} ${k[1]} · ${D.B[0]} ${k[2]}</span></button>`).join('') +
          `<button id="all62">모두 맞추기</button>`;
        $('#kn62').querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.k; on[i] = !on[i]; order = on[i] ? order.concat(i) : order.filter(x => x !== i); render(i); touch(); }));
        $('#all62').addEventListener('click', () => { S[sc].k.forEach((k, i) => { if (!on[i]) { on[i] = true; order.push(i); } }); render(-1); touch(); });
      };
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const D = S[sc], total = D.B[1] - D.A[1], rows = [['처음 본 차이', 0, total, 'var(--ink)', sg(total)]];
        let cum = 0; order.forEach(i => { const k = D.k[i]; rows.push([k[0].replace(/ \(.*\)/, '') + '의 몫', cum, cum + k[3], 'var(--cor)', sg(k[3])]); cum += k[3]; });
        const rem = total - cum, done = order.length === D.k.length;
        rows.push([done ? D.tg[0].replace(/\(.*\)/, '') + '의 몫' : '아직 누구 몫인지 모름', cum, total, done ? 'var(--blue)' : 'var(--ink2)', sg(rem)]);
        const vals = rows.flatMap(r => [r[1], r[2]]), lo = Math.min(0, ...vals), hi = Math.max(...vals);
        const L = 14, R = 50, pad = 30, rh = Math.min(44, (H - pad - 10) / rows.length), sx = v => L + (v - lo) / ((hi - lo) || 1) * (W - L - R);
        let s = `<line x1="${sx(0)}" x2="${sx(0)}" y1="6" y2="${10 + rows.length * rh}" stroke="var(--ink2)" stroke-dasharray="3 3"/>`;
        rows.forEach((r, i) => {
          const y = 8 + i * rh, x0 = sx(Math.min(r[1], r[2])), x1 = sx(Math.max(r[1], r[2])), w = Math.max(2, x1 - x0), bh = Math.max(12, rh * 0.36);
          s += `<text x="${L}" y="${y + 13}" font-size="13" font-weight="${i === 0 || i === rows.length - 1 ? 600 : 400}" fill="var(--ink)">${r[0]}</text>`;
          s += `<rect x="${x0}" y="${y + 18}" width="${w}" height="${bh}" rx="4" fill="${r[3]}" opacity="${r[3] === 'var(--ink2)' ? 0.45 : 0.9}"/>`;
          s += `<text x="${x1 + 6}" y="${y + 18 + bh - 2}" font-size="13" font-weight="700" fill="var(--ink)">${r[4]}</text>`;
        });
        s += `<text x="${L}" y="${H - 8}" font-size="12" fill="var(--ink2)">단위: ${D.unit} · ${D.A[0]} ${D.A[1]} → ${D.B[0]} ${D.B[1]}</text>`;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const render = last => {
        const D = S[sc], total = D.B[1] - D.A[1], cum = order.reduce((s, i) => s + D.k[i][3], 0), rem = total - cum, done = order.length === D.k.length;
        $('#k62').textContent = sg(rem);
        $('#kl62').textContent = done ? `${D.tg[0]}의 몫 (${D.unit})` : `누구 몫인지 모르는 차이 (${D.unit})`;
        const v = $('#v62');
        v.textContent = done ? '공정 비교 · 남은 차이는 비교 대상의 몫' : `교란됨 · 다른 조건 ${D.k.length - order.length}개, 판정에 쓰지 않아요`;
        v.style.background = done ? 'color-mix(in srgb,var(--ok) 16%,transparent)' : 'color-mix(in srgb,var(--cor) 16%,transparent)';
        v.style.color = done ? 'var(--ok)' : 'var(--cor)';
        $('#kn62').querySelectorAll('[data-k]').forEach(b => { const i = +b.dataset.k; b.setAttribute('aria-pressed', !!on[i]); b.querySelector('.sw').textContent = on[i] ? '같게 맞춤' : '다름'; });
        el.querySelectorAll('#sc62 button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === sc));
        $('#n62').textContent = last >= 0 && on[last] ? D.k[last][4] : last === -1 ? '모든 조건을 맞췄어요. 이제 남은 차이만 비교 대상의 몫이라고 말할 수 있어요.' : '';
        draw();
      };
      el.querySelectorAll('#sc62 button').forEach(b => b.addEventListener('click', () => { sc = b.dataset.s; on = []; order = []; knobs(); render(); touch(); }));
      knobs(); api.ro(box, draw); render();
    }
  },
  concept2: [
    { h: '맞출 수 없으면 이름표를 붙여요', html: `<p>모든 조건을 늘 맞출 수 있는 건 아니에요. 새 엔진은 한 가지 설정에서만 돌아가기도 하고, 시간이 없어 대조 실험을 못 하기도 해요. 그럴 때 우리 팀의 규칙은 이래요.</p>
      <ol><li>다른 조건이 섞인 비교에는 <b>"교란됨(배치)"</b>, <b>"교란됨(엔진+배치)"</b>처럼 무엇이 섞였는지 적어요.</li>
      <li>교란된 비교는 <b>판정에 쓰지 않아요</b>. 참고용으로만 기록해요.</li>
      <li>그 차이가 중요하면, 조건을 맞춘 실험을 다음 할 일로 등록해요.</li></ol>
      <p>교란은 효과를 숨기기도 해요. 한번은 "닻 미리 계산" 기능이 11%밖에 빠르지 않다고 기록했는데, 알고 보니 같은 컴퓨터에서 <b>다른 학습이 동시에 돌던</b> 중에 잰 값이었어요. 혼자 다시 재니 1.32배, 1.68배 빨랐어요. 앞의 측정은 무효로 표시했어요(원장 X-0015).</p>` },
    { h: '거꾸로, 일부러 하나만 다르게', html: `<p>공정 비교를 미리 설계할 수도 있어요. 우리 팀은 문서 공부 방법 세 가지를 차례로 시험하면서, 한 번에 하나만 바꿨어요. 첫 번째와 두 번째는 <b>공부 자료의 형태만</b>, 두 번째와 세 번째는 <b>공부하는 방식만</b> 달라요. 사실의 수, 문항 수, 학습 단계, 설정은 모두 같게 고정했어요(원장 C-0022). 이렇게 해야 결과가 달라졌을 때 이유를 하나로 좁힐 수 있어요.</p>` }
  ],
  lab2: {
    title: '어떤 두 실행을 비교할까?', sub: '실험 설계 퍼즐 · 조건만 보고 고르기',
    lead: '이미 끝난 실행 다섯 개가 있어요. 알고 싶은 것을 고른 뒤, <b>그것 하나만 다른</b> 두 실행을 찾아 눌러 보세요.',
    observe: `"묶기" 효과는 실행 2와 3(둘 다 배치 16, 혼자)으로 공정하게 비교할 수 있어요. 실행 4와 5도 묶기 하나만 다르지만, 둘 다 다른 작업과 함께 잰 값이라 평소 속도와는 다를 수 있어요. 실행 1과 2처럼 <b>가장 먼저 눈에 띄는 쌍</b>이 교란된 쌍인 경우가 많아요. 실제 현장에서도 첫 비교가 바로 이 모양이었어요.`,
    mount(el, api) {
      const C = [['묶기', 'pk'], ['배치 크기', 'bs'], ['같은 GPU의 다른 작업', 'co']];
      const R = [{ pk: '안 함', bs: '8', co: '없음' }, { pk: '함', bs: '16', co: '없음' }, { pk: '안 함', bs: '16', co: '없음' }, { pk: '함', bs: '8', co: '있음' }, { pk: '안 함', bs: '8', co: '있음' }];
      const Q = [['pk', '묶기의 효과', '묶기'], ['bs', '배치 크기의 효과', '배치 크기'], ['co', '다른 작업이 함께 돌 때의 영향', '다른 작업']];
      let q = 0, sel = [], touched = false;
      el.innerHTML = `<div class="row" role="group" aria-label="알고 싶은 것" id="q62" style="margin-bottom:14px">${Q.map((x, i) => `<button data-q="${i}">${x[1]}</button>`).join('')}</div>
        <div id="r62" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:10px">${R.map((r, i) => `<button data-r="${i}" aria-pressed="false" style="flex-direction:column;align-items:flex-start;gap:4px;border-radius:14px;padding:12px 14px;min-height:96px;text-align:left"><b>실행 ${i + 1}</b>${C.map(c => `<span class="small" style="font-weight:400">${c[0]}: ${r[c[1]]}</span>`).join('')}</button>`).join('')}</div>
        <div style="margin-top:14px;background:var(--bg);border-radius:14px;padding:14px 16px"><div class="row" style="align-items:center;gap:12px"><span class="tag" id="t62b" style="font-size:15px;padding:6px 12px">두 실행을 골라 주세요</span></div><p id="m62b" aria-live="polite" style="margin:8px 0 0;font-size:16px"></p></div>`;
      const $ = s => el.querySelector(s);
      const judge = () => {
        const t = $('#t62b'), m = $('#m62b');
        t.style.background = ''; t.style.color = '';
        if (sel.length < 2) { t.textContent = sel.length ? '하나 더 골라 주세요' : '두 실행을 골라 주세요'; m.textContent = `알고 싶은 것: ${Q[q][1]}`; return; }
        const a = R[sel[0]], b = R[sel[1]], diff = C.filter(c => a[c[1]] !== b[c[1]]), key = Q[q][0];
        const okc = diff.length === 1 && diff[0][1] === key;
        t.textContent = okc ? '공정 비교' : diff.length ? '교란됨' : '같은 조건';
        t.style.background = okc ? 'color-mix(in srgb,var(--ok) 16%,transparent)' : diff.length ? 'color-mix(in srgb,var(--cor) 16%,transparent)' : '';
        t.style.color = okc ? 'var(--ok)' : diff.length ? 'var(--cor)' : '';
        const names = diff.map(c => c[0]).join(', ');
        m.textContent = !diff.length ? '두 실행의 조건이 모두 같아요. 차이가 나온다면 그건 측정 잡음이에요(6-4).'
          : okc ? `다른 것은 ${names} 하나뿐이에요. 차이가 나면 ${Q[q][2]}의 몫이라고 말할 수 있어요.` + (a.co === '있음' ? ' 다만 둘 다 다른 작업과 함께 잰 값이라 평소 속도와는 다를 수 있어요.' : '')
          : diff.some(c => c[1] === key) ? `다른 것: ${names}. 알고 싶은 것 말고 "${diff.filter(c => c[1] !== key).map(c => c[0]).join(', ')}"도 함께 달라요.` : `다른 것: ${names}. 알고 싶은 조건은 오히려 같아서, 이 쌍으로는 알 수 없어요.`;
      };
      const render = () => {
        el.querySelectorAll('#q62 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === q));
        el.querySelectorAll('#r62 button').forEach(b => b.setAttribute('aria-pressed', sel.includes(+b.dataset.r)));
        judge();
      };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      el.querySelectorAll('#q62 button').forEach(b => b.addEventListener('click', () => { q = +b.dataset.q; sel = []; render(); }));
      el.querySelectorAll('#r62 button').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.r; sel = sel.includes(i) ? sel.filter(x => x !== i) : sel.concat(i).slice(-2); render(); if (sel.length === 2) touch(); }));
      render();
    }
  },
  field: {
    title: '"1.3배 빨라졌다"의 숨은 손님들',
    html: `<p>350억 파라미터 모델을 학습시키면서 문항을 빈틈없이 이어 붙이는 "묶기"를 시험했어요. 답 토큰 처리 속도가 기준 91~103에서 <b>133~136</b>으로, 약 1.3배 빨라 보였어요. 그런데 조건표를 다시 보니 묶기 쪽은 한 걸음에 문항 <b>16개</b>, 기준 쪽은 <b>8개</b>를 처리하고 있었어요. 배치 크기가 함께 두 배가 된 거예요. 1.3배 중 얼마가 묶기 몫인지는 아직 아무도 몰라요. 그래서 원장에는 "같은 배치 크기로 대조하기 전까지 <b>미확정</b>"이라고 적었고, 이 숫자를 인용하던 다른 기록에도 주석을 달았어요.</p>
      <p>교란은 속도에만 있지 않아요. 같은 모델을 두 추론 엔진으로 돌려 같은 질문 10개에 가장 확률 높은 답만 고르게 했더니, 답이 <b>10개 중 0개</b> 일치했어요. 양자화 방식이 달랐거든요. 그 뒤로 한 실험 안의 자료는 엔진 하나로만 만들고, 엔진이 섞이면 "교란됨(엔진)"으로 표시해 판정에서 빼요. 또 처음 문서 공부 실험에서는 학습 때 질문을 감싸는 말과 평가 때 감싸는 말이 달랐어요. 다음 실험부터는 <b>학습 프롬프트를 평가 프롬프트와 똑같이</b> 맞췄어요.</p>`,
    src: 'L-0265, L-0263, L-0269, C-0022 (2026-12-10)'
  },
  quiz: [
    { q: '새 공부법을 쓴 반이 기존 공부법 반보다 시험 점수가 높았어요. 그런데 새 공부법 반은 시험이 더 쉬웠고 시간도 더 받았어요. 알맞은 결론은?', o: ['새 공부법이 더 좋다', '이 비교만으로는 알 수 없다', '기존 공부법이 더 좋다'], a: 1,
      ex: ['시험 난이도와 시간이 함께 달랐어요. 점수 차이 중 공부법 몫이 얼마인지 몰라요.', '맞아요. 교란이 두 개나 섞였어요. 같은 시험, 같은 시간으로 다시 비교해야 해요.', '공부법이 나쁘다는 증거도 없어요. 어느 쪽으로도 결론을 낼 수 없어요.'] },
    { q: '"묶기 켬 + 배치 16"이 "묶기 끔 + 배치 8"보다 1.3배 빨랐어요. 묶기의 효과를 가장 직접 확인하는 다음 실험은?', o: ['묶기 켬 + 배치 16 대 묶기 끔 + 배치 16', '같은 두 실험을 한 번 더 반복', '묶기 끔 + 배치 8 대 묶기 끔 + 배치 16'], a: 0,
      ex: ['맞아요. 배치 크기를 맞추고 묶기 하나만 다르게 했어요.', '반복하면 잡음은 줄지만, 배치 크기 교란은 그대로 남아요.', '이건 배치 크기의 효과를 재는 실험이에요. 원래 결과에서 빼서 묶기 몫을 추정할 수도 있지만, 두 효과가 단순히 더해진다는 가정이 필요해요.'] },
    { q: '엔진 1로 만든 자료로 학습한 모델과, 엔진 2로 만든 자료로 학습한 모델을 비교했어요. 공부 방식도 달랐어요. 어떻게 기록할까요?', o: ['엔진은 결과에 영향이 없으니 공부 방식의 효과로 기록한다', '"교란됨(엔진)"으로 표시하고 판정에 쓰지 않는다', '점수가 높은 쪽을 바로 채택한다'], a: 1,
      ex: ['엔진이 다르면 같은 질문에도 답이 달라질 수 있어요. 자료 분포가 바뀌어요.', '맞아요. 참고로는 남기되, 공부 방식의 효과라고 판정하지 않아요.', '높은 점수가 엔진 덕분인지 공부 방식 덕분인지 몰라요.'] }
  ],
  summary: [
    '두 결과를 비교하기 전에 조건표를 만들어, 바꾸려던 것 하나만 달라졌는지 확인해요.',
    '함께 바뀐 조건([[교란]])은 차이를 부풀리기도, 숨기기도 해요. 조건을 맞춰야 남은 차이를 비교 대상의 몫이라고 말할 수 있어요.',
    '맞출 수 없으면 "교란됨(무엇)"으로 표시하고 판정에서 빼요. 중요하면 조건을 맞춘 실험을 다음 할 일로 등록해요.'
  ],
  more: `<p style="margin-top:10px">두 실행의 차이를 몫으로 나누면 (몫이 서로 더해진다고 가정할 때)</p>
    <p style="text-align:center;font-size:17px"><code>Δ<sub>관찰</sub> = Δ<sub>비교 대상</sub> + Σ Δ<sub>교란</sub> + 잡음</code></p>
    <p>교란 항을 모두 0으로 만드는 것이 공정 비교예요. 두 손잡이(묶기, 배치)의 효과를 함께 알고 싶다면 네 조합을 모두 재는 <b>2×2 설계</b>가 좋아요. 각 손잡이의 평균 효과와, 둘이 함께일 때만 생기는 <b>상호작용</b>까지 구할 수 있어요. 아래 숫자는 설명을 위한 가상의 값이에요.</p>
    <pre><code># 가상의 속도 (토큰/초): [묶기][배치]
v = {("끔", 8): 95, ("끔", 16): 113, ("켬", 8): 104, ("켬", 16): 135}

pack  = ((v["켬", 8] - v["끔", 8]) + (v["켬", 16] - v["끔", 16])) / 2
batch = ((v["끔", 16] - v["끔", 8]) + (v["켬", 16] - v["켬", 8])) / 2
inter = (v["켬", 16] - v["끔", 16]) - (v["켬", 8] - v["끔", 8])
print(pack, batch, inter)   # 15.5 24.5 13 → 묶기 효과가 배치 16에서 더 커요</code></pre>
    <p>상호작용이 0이 아니면 "묶기의 효과"는 배치 크기에 따라 달라져요. 그래서 속도 기록에는 "배치 16에서"처럼 조건을 꼭 함께 적어요.</p>`
};
