/* 6-5 기록하기: 학습 원장 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-6-5'] = {
  goals: [
    '브리핑 → 예측 → 실행 → 기록 → 채점 → 교훈으로 이어지는 [[학습 원장]]의 한 바퀴를 설명할 수 있다.',
    '근거 수와 장비 수로 교훈의 [[신뢰 단계]](가설·관찰·반복확인·확정)를 정할 수 있다.',
    '틀린 교훈을 지우지 않고 [[교훈 대체]]로 고치는 이유를 말할 수 있다.'
  ],
  story: {
    html: `<p>라면을 끓일 때마다 메모하는 친구가 있어요. 끓이기 전에 지난 메모부터 읽고, "물 500ml에 3분 30초면 꼬들할 것"이라고 <b>미리</b> 적어요. 끓여서 맛보고, 결과를 적고, 예측이 맞았는지 동그라미를 쳐요.</p>
    <p>한 번 맛있었다면 아직 "그랬다"일 뿐이에요. 다른 날, 다른 냄비에서도 맞으면 그제야 굵은 글씨로 교훈을 적어요.</p>
    <p style="margin:0">그런데 캠핑 버너에서는 안 맞았다면요? 교훈을 지우지 않고 "집 가스레인지에서는"이라고 <b>범위를 고쳐</b> 다시 적어요. 틀렸던 기록도 다음 사람에겐 소중한 경험이니까요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="14" y="10" width="132" height="150" rx="10" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><path d="M14 10h18v150H14z" fill="var(--ink)" opacity=".9"/><path d="M44 36h84M44 56h70M44 76h84M44 96h56" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/><path d="M44 124h30v-12h30v-12h30" stroke="var(--ink)" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cx="119" cy="88" r="8" fill="var(--blue)"/>${[0, 1, 2, 3].map(i => `<rect x="${158 + 0}" y="${132 - i * 30}" width="${22 + i * 10}" height="22" rx="6" fill="var(--ink)" opacity="${0.25 + i * 0.25}"/>`).join('')}</svg>`
  },
  concept: [
    { h: '원장: 다음 계획이 읽는 기록', html: `<p>[[학습 원장]](Training Ledger)은 한 일을 모두 적는 일기가 아니에요. <b>다음 사람</b>(다른 팀원, 몇 주 뒤의 나, 다른 AI 세션)이 같은 실수를 하지 않고 더 빨리 좋은 결정을 하게 만드는 기록이에요. 그래서 한 번의 실험을 이렇게 한 바퀴 돌려요.</p>
      <ol style="list-style:none;padding:0;margin:14px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px">
      ${[['브리핑', '관련 교훈·사고를 먼저 읽어요'], ['예측', '결과를 보기 전에 적어요'], ['실행', '실험을 한 번 돌려요'], ['기록', '숫자와 결과를 실행 카드에'], ['채점', '예측이 맞았는지 매겨요'], ['교훈', '새로 쓰거나 근거를 더해요']].map((s, i) => `<li style="background:var(--bg2);border-radius:12px;padding:10px 12px;display:flex;gap:10px;align-items:flex-start"><b style="flex:none;width:26px;height:26px;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center;font-size:14px">${i + 1}</b><span><b style="display:block">${s[0]}</b><span class="small">${s[1]}</span></span></li>`).join('')}</ol>
      <p>6번의 교훈은 다음 실험의 1번 브리핑에서 다시 읽혀요. 이렇게 돌수록 팀의 경험이 쌓여요. 예측을 먼저 적는 건 6-1의 [[사전 등록]]과 같은 생각이에요.</p>
      <div class="scroll"><table><thead><tr><th>카드</th><th>언제 쓰나</th></tr></thead><tbody>
      <tr><td><b>실행</b> R-</td><td>학습·평가·비교를 한 번 돌렸을 때. 숫자와 결과</td></tr>
      <tr><td><b>예측</b> P-</td><td>실행 <b>전에</b>. 결과를 본 뒤엔 고치지 않아요</td></tr>
      <tr><td><b>교훈</b> L-</td><td>다음에도 통할 사실. 근거 카드 번호를 붙여요</td></tr>
      <tr><td><b>사고</b> I-</td><td>시간을 잃었을 때. 원인과 예방책</td></tr>
      <tr><td><b>절차·결정·조사</b> C- D- X-</td><td>두 번 이상 통한 방법, 정한 방향, 읽어 본 자료</td></tr></tbody></table></div>` },
    { h: '신뢰 단계는 근거가 정해요', html: `<p>교훈마다 [[신뢰 단계]]가 있어요. 느낌으로 매기지 않고, 붙어 있는 <b>실행 근거의 수</b>로 정해요. 우리 원장의 실제 규칙이에요.</p>
      <div class="scroll"><table><thead><tr><th>단계</th><th>받쳐 주는 근거</th></tr></thead><tbody>
      <tr><td><b>가설</b></td><td>실행 근거가 없어요. 또는 반대 근거 수 ≥ 근거 수</td></tr>
      <tr><td><b>관찰</b></td><td>실행 근거 1개</td></tr>
      <tr><td><b>반복확인</b></td><td>서로 다른 실행 근거 2개 이상</td></tr>
      <tr><td><b>확정</b></td><td>3개 이상 + 장비 2대 이상(또는 다른 작업 묶음 2곳) + 반대 근거 0</td></tr></tbody></table></div>
      <p style="margin-top:12px">규칙 세 가지를 더 기억해요.</p>
      <ul><li>같은 실행을 두 번 붙여도 <b>하나</b>로 세요. 단계를 올리려면 독립된 재실행이 필요해요.</li>
      <li>사람은 근거보다 <b>낮게</b>는 매길 수 있어도, <b>높게</b>는 못 매겨요. 검사 프로그램이 막아요.</li>
      <li>반대 결과(반대 근거)는 교훈을 끌어내려요. 강도로 보면 우리 실행 +2, 다른 관찰 +1, 외부 자료 +0.5, 반대 근거 −1.5예요.</li></ul>` }
  ],
  lab: {
    title: '미니 원장 시뮬레이터', sub: '실제 사례를 단순화한 연습 · 신뢰 단계 규칙은 실제 원장과 같아요',
    predict: { q: '근거 2개로 "반복확인"까지 오른 교훈에 반대 결과가 2번 나오면 어떻게 될까요?', o: ['그대로 반복확인이에요. 이미 두 번 확인했으니까요', '가설로 내려가요', '교훈이 자동으로 지워져요'] },
    observe: `근거가 하나씩 붙을 때마다 L-1이 관찰 → 반복확인으로 올랐죠. 그런데 반대 근거가 근거 수만큼 쌓이자 <b>가설</b>로 떨어졌어요. 이때 L-1을 지우거나 그냥 뒤집으면 안 돼요. CPU 실행(R-1, R-2)도 GPU 실행(R-3, R-4)도 모두 사실이었거든요. 둘을 함께 설명하도록 <b>범위를 고친 L-2</b>로 대체하자, 같은 실행 카드들이 모두 L-2의 근거가 되고 장비 2대에서 확인돼 확정까지 갈 수 있었어요. 실제 원장에서는 GPU 확인이 남아 있으면 사람이 일부러 한 단계 <b>낮게</b> 매기기도 해요(현장 노하우).`,
    mount(el, api) {
      const CONF = ['가설', '관찰', '반복확인', '확정'];
      const RUNS = [
        { id: 'R-1', m: 'CPU', what: '작은 연습 모델로 "이어 붙인 묶음 vs 혼자" 비교 (대체 경로)', res: '차이가 커요. 문항끼리 섞였어요.', mix: true },
        { id: 'R-2', m: 'CPU', what: '다른 날, 문항 5개로 같은 비교를 다시', res: '이번에도 섞였어요.', mix: true },
        { id: 'R-3', m: 'GPU', what: '실제 학습 경로(원래 커널)로 같은 비교', res: '차이가 패딩 배치와 같은 수준. 섞이지 않았어요.', mix: false },
        { id: 'R-4', m: 'GPU', what: '대체 경로에 묶음 정보를 일부러 넘겨 봄', res: '조용히 섞지 않고, 오류를 내며 멈췄어요.', mix: false }];
      const CLAIM = { 1: '이어 붙이기(packing)를 켜면 문항끼리 섞인다.', 2: 'CPU 대체 경로는 문항 경계를 무시하지만, GPU 원래 커널은 경계를 지키고 대체 경로로 가면 오류를 낸다.' };
      let S, touched = false;
      const fresh = () => { S = { st: {}, sup: false, cap: null, msg: '오른쪽(휴대폰은 아래) 실행 카드 하나를 골라, 결과를 먼저 예측해 보세요.' }; };
      fresh();
      const key = L => L === 1 ? 'l1' : 'l2';
      const ev = L => RUNS.filter(r => S.st[r.id] && S.st[r.id][key(L)] === '+');
      const ct = L => RUNS.filter(r => S.st[r.id] && S.st[r.id][key(L)] === '-');
      const supported = L => { const e = ev(L), n = e.length, c = ct(L).length; if (c && c >= n) return 0; if (n <= 1) return n; return n >= 3 && new Set(e.map(r => r.m)).size >= 2 && !c ? 3 : 2; };
      const rated = L => L === 2 && S.cap != null ? Math.min(S.cap, supported(2)) : supported(L);
      const strength = L => 2 * ev(L).length - 1.5 * ct(L).length;
      const why = L => {
        const e = ev(L), n = e.length, c = ct(L).length, ms = [...new Set(e.map(r => r.m))];
        if (c && c >= n) return `반대 근거 ${c}개 ≥ 근거 ${n}개라서 가설로 내려가요.`;
        if (n === 0) return '아직 실행 근거가 없어요. 가설이에요.';
        if (n === 1) return '실행 근거 1개 → 관찰.';
        if (supported(L) === 3) return `근거 ${n}개 · 장비 ${ms.length}대(${ms.join('·')}) · 반대 0 → 확정까지 받쳐져요.`;
        const need = []; if (n < 3) need.push('근거 3개 이상'); if (ms.length < 2) need.push('다른 장비'); if (c) need.push('반대 근거 0');
        return `근거 ${n}개${c ? ` · 반대 ${c}개` : ''} → 반복확인. 확정까지 남은 것: ${need.join(', ')}.`;
      };
      const pane = 'background:var(--bg);border-radius:14px;padding:12px 14px';
      el.innerHTML = `<div class="labgrid">
        <div>
          <div style="${pane}">
            <div class="row" style="justify-content:space-between;align-items:baseline"><b id="lt65">L-1의 신뢰 단계</b><span class="small" id="sh65"></span></div>
            <svg viewBox="0 0 400 200" role="img" aria-label="교훈의 신뢰 단계 계단" style="width:100%;height:auto;display:block;margin-top:6px">
              ${CONF.map((c, i) => { const h = 48 + i * 36, x = 6 + i * 98; return `<rect id="sr65-${i}" x="${x}" y="${190 - h}" width="92" height="${h}" rx="10" fill="var(--bg2)" style="transition:fill .35s"/><text id="sx65-${i}" x="${x + 46}" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink2)">${c}</text>`; }).join('')}
              <g id="gh65" opacity="0" style="transition:transform .5s cubic-bezier(.2,.7,.2,1),opacity .3s"><circle r="7" fill="var(--ink2)"/><text x="0" y="-12" text-anchor="middle" font-size="12" fill="var(--ink2)" style="text-decoration:line-through">L-1</text></g>
              <g id="mk65" style="transition:transform .5s cubic-bezier(.2,.7,.2,1)"><circle r="12" fill="var(--blue)"/><text id="mt65" x="0" y="-18" text-anchor="middle" font-size="14" font-weight="700" fill="var(--blue)">L-1</text></g>
            </svg>
            <div class="row" style="align-items:flex-end;gap:18px;margin-top:8px"><div><div class="bigl">교훈 강도</div><div class="big" id="sg65">0</div></div><p id="wy65" class="small" style="margin:0;flex:1 1 180px;color:var(--ink)"></p></div>
          </div>
          <div style="margin-top:14px"><b>원장</b><span class="small"> · 지금까지 쓴 카드</span><div id="led65" style="display:flex;flex-direction:column;gap:8px;margin-top:8px"></div></div>
        </div>
        <div class="ctrls">
          <p class="small" id="now65" style="margin:0;color:var(--ink);font-weight:600"></p>
          <div id="q65" style="display:flex;flex-direction:column;gap:10px"></div>
          <p id="ms65" class="small" aria-live="polite" style="margin:0;min-height:3em;color:var(--ink)"></p>
          <p class="small" id="tl65" style="margin:0"></p>
          <button id="rs65" style="align-self:flex-start">처음부터</button>
        </div></div>`;
      const $ = s => el.querySelector(s), svg = el.querySelector('svg');
      const pos = i => [6 + i * 98 + 46, 190 - (48 + i * 36) - 16];
      const runCard = (r, L) => {
        const s = S.st[r.id], hit = s.pred === r.mix, ln = s[key(L)];
        return `<div style="${pane}"><div class="row" style="justify-content:space-between"><b>${r.id} · 장비 ${r.m}</b><span class="tag" style="${hit ? 'color:var(--ok)' : 'color:var(--cor)'}">예측 ${hit ? '적중' : '빗나감'}</span></div>
          <div class="small">${r.what}</div><div style="margin-top:4px">${r.res}</div>
          ${ln ? `<div class="small" style="margin-top:4px;font-weight:600;color:${ln === '+' ? 'var(--ok)' : 'var(--cor)'}">L-${L} ${ln === '+' ? '근거' : '반대 근거'}</div>` : ''}
          ${S.sup && s.l1 ? `<div class="small">L-1 ${s.l1 === '+' ? '근거' : '반대 근거'}였음</div>` : ''}</div>`;
      };
      const render = focusSel => {
        const L = S.sup ? 2 : 1, sp = supported(L), rt = rated(L);
        // ladder
        for (let i = 0; i < 4; i++) {
          const on = i <= rt, ceil = !on && i <= sp;
          $('#sr65-' + i).style.fill = on ? 'var(--ink)' : ceil ? 'color-mix(in srgb,var(--blue) 22%,var(--bg))' : 'var(--bg2)';
          $('#sx65-' + i).style.fill = on ? 'var(--bg)' : 'var(--ink2)';
        }
        const [x, y] = pos(rt); $('#mk65').style.transform = `translate(${x}px,${y}px)`; $('#mt65').textContent = 'L-' + L;
        const g = $('#gh65'); if (S.sup) { const [gx, gy] = pos(supported(1)); g.style.transform = `translate(${gx - 32}px,${gy + 6}px)`; g.setAttribute('opacity', '1'); } else g.setAttribute('opacity', '0');
        svg.setAttribute('aria-label', `L-${L}의 신뢰 단계: ${CONF[rt]}${rt < sp ? ` (근거로는 ${CONF[sp]}까지 받쳐짐)` : ''}`);
        $('#lt65').textContent = `L-${L}의 신뢰 단계`;
        $('#sh65').textContent = rt < sp ? `사람이 매긴 단계 ${CONF[rt]} · 근거가 받쳐 주는 최고 ${CONF[sp]}` : '';
        const st = strength(L); $('#sg65').textContent = (st > 0 ? '+' : '') + st;
        $('#wy65').textContent = why(L);
        $('#now65').textContent = `지금: L-${L} · ${CONF[rt]} · 강도 ${(st > 0 ? '+' : '') + st}`;
        // ledger cards
        const lesson = n => { const sup = n === 1 && S.sup, e = ev(n), c = ct(n);
          return `<div style="${pane};${sup ? 'opacity:.6' : ''}"><div class="row" style="justify-content:space-between"><b>L-${n} 교훈</b><span class="tag">${sup ? '대체됨 → L-2' : CONF[rated(n)]}</span></div>
            <div style="${sup ? 'text-decoration:line-through' : ''}">${CLAIM[n]}</div>
            <div class="small" style="margin-top:4px">근거: ${e.map(r => r.id).join(', ') || '없음'} · 반대: ${c.map(r => r.id).join(', ') || '없음'}${n === 2 ? ' · L-1을 대체' : ''}</div></div>`; };
        const done = RUNS.filter(r => S.st[r.id]);
        $('#led65').innerHTML = (S.sup ? lesson(2) : '') + lesson(1) + done.slice().reverse().map(r => runCard(r, L)).join('');
        // action queue
        let q = '';
        RUNS.forEach(r => {
          const s = S.st[r.id];
          if (!s) q += `<div style="${pane}"><b>${r.id} · 장비 ${r.m}</b><div class="small">${r.what}</div><div class="small" style="margin:6px 0 4px;color:var(--ink)">결과를 예측하고 실행:</div><div class="row"><button data-pr="${r.id}:1">섞일 것</button><button data-pr="${r.id}:0">안 섞일 것</button></div></div>`;
          else if (!s[key(L)]) q += `<div style="${pane}"><b>${r.id} 결과</b><div>${r.res}</div><div class="small" style="margin:6px 0 4px;color:var(--ink)">이 카드를 L-${L}에 어떻게 붙일까요?</div><div class="row"><button data-ln="${r.id}:+">L-${L} 근거로</button><button data-ln="${r.id}:-">L-${L} 반대 근거로</button></div></div>`;
        });
        if (!S.sup && ct(1).length) q += `<div style="${pane}"><b>L-1에 반대 근거가 생겼어요. 어떻게 할까요?</b><div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">
          <button data-sp="a" style="justify-content:flex-start;text-align:left;border-radius:12px;padding:8px 14px;line-height:1.4">L-1을 지우고 새로 쓴다</button>
          <button data-sp="b" style="justify-content:flex-start;text-align:left;border-radius:12px;padding:8px 14px;line-height:1.4">"어디서도 섞이지 않는다"로 뒤집는다</button>
          <button data-sp="c" style="justify-content:flex-start;text-align:left;border-radius:12px;padding:8px 14px;line-height:1.4">범위를 고친 L-2로 대체한다: CPU 대체 경로만 섞이고, GPU 원래 커널은 경계를 지킨다</button></div></div>`;
        if (S.sup) q += `<div style="${pane}"><b>L-2의 단계를 사람이 매겨요</b><div class="small" style="margin:4px 0 8px">근거가 받쳐 주는 최고: ${CONF[sp]} · 지금 매긴 단계: ${CONF[rt]}</div><div class="row"><button data-rt="-1">한 단계 낮추기</button><button data-rt="1">한 단계 올리기</button></div></div>`;
        if (!q) q = `<p class="small" style="margin:0">모든 실행을 기록했어요.</p>`;
        $('#q65').innerHTML = q;
        const graded = RUNS.filter(r => S.st[r.id]), hits = graded.filter(r => S.st[r.id].pred === r.mix).length;
        $('#tl65').textContent = graded.length ? `예측 채점: ${graded.length}번 중 적중 ${hits}, 빗나감 ${graded.length - hits}` : '';
        $('#ms65').textContent = S.msg;
        if (focusSel) { const f = el.querySelector(focusSel) || el.querySelector('#q65 button') || $('#rs65'); if (f) f.focus({ preventScroll: true }); }
      };
      const first = () => { if (!touched) { touched = true; api.reveal(); } };
      el.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b || !el.contains(b)) return;
        const L = S.sup ? 2 : 1;
        if (b.dataset.pr) {
          const [id, p] = b.dataset.pr.split(':'), r = RUNS.find(x => x.id === id);
          S.st[id] = { pred: p === '1', l1: null, l2: null }; first();
          S.msg = `${id} 결과: ${r.res} 예측 "${p === '1' ? '섞일 것' : '안 섞일 것'}" → ${(p === '1') === r.mix ? '적중' : '빗나감'}. 이제 이 카드를 L-${L}에 붙여 보세요.`;
          render(`[data-ln^="${id}:"]`);
        } else if (b.dataset.ln) {
          const [id, d] = b.dataset.ln.split(':'), r = RUNS.find(x => x.id === id);
          const right = L === 2 ? '+' : r.mix ? '+' : '-';
          if (d !== right) S.msg = L === 2 ? `L-2는 "CPU 대체 경로만 섞인다"예요. ${id}의 결과도 그대로 설명하니 근거예요.` : r.mix ? `${id} 결과는 "섞였다"예요. L-1(섞인다)과 같은 방향이니 근거예요.` : `${id} 결과는 "섞이지 않았다"예요. L-1(섞인다)과 반대 방향이니 반대 근거예요.`;
          else { const before = supported(L); S.st[id][key(L)] = d; const after = supported(L);
            const ro = c => CONF[c] + (c >= 2 ? '으로' : '로');
            S.msg = `${id} 카드를 L-${L}의 ${d === '+' ? '근거' : '반대 근거'}로 붙였어요.` + (after > before ? ` ${CONF[before]} → ${ro(after)} 올랐어요.` : after < before ? ` ${CONF[before]} → ${ro(after)} 내려갔어요.` : ''); }
          render('[data-pr],[data-ln],[data-sp],[data-rt]');
        } else if (b.dataset.sp) {
          const k = b.dataset.sp;
          if (k === 'a') S.msg = '원장은 지우지 않아요. 왜 틀렸는지도 다음 사람에게 필요한 경험이에요. 지우면 같은 실수를 또 해요.';
          else if (k === 'b') S.msg = 'R-1·R-2(CPU)에서는 실제로 섞였어요. 그냥 뒤집으면 그 근거와 또 어긋나요. 두 결과를 모두 설명하는 범위를 찾아보세요.';
          else {
            S.sup = true; RUNS.forEach(r => { if (S.st[r.id] && S.st[r.id].l1) S.st[r.id].l2 = '+'; });
            S.msg = 'L-1은 "대체됨"으로 남고 L-2가 이어받았어요. 같은 실행 카드가 새 교훈의 근거가 됐어요. 남은 실행이 있으면 L-2에 붙여 보세요.';
          }
          render(k === 'c' ? '[data-pr],[data-ln],[data-rt]' : `[data-sp="${k}"]`);
        } else if (b.dataset.rt) {
          const sp = supported(2), rt = rated(2);
          if (b.dataset.rt === '-1') { if (rt === 0) S.msg = '이미 가장 낮은 단계예요.'; else { S.cap = rt - 1; S.msg = `${CONF[rt - 1]}로 낮춰 매겼어요. 근거가 받쳐 줘도 확인이 남았다면 낮게 매길 수 있어요.`; } }
          else { if (rt >= sp) S.msg = `근거보다 높게는 못 매겨요. 지금 근거로는 ${CONF[sp]}까지예요. 단계를 올리려면 새 실행이 필요해요.`; else { S.cap = rt + 1 >= sp ? null : rt + 1; S.msg = `${CONF[rt + 1]}로 올렸어요. 근거가 받쳐 주는 만큼까지는 괜찮아요.`; } }
          render(`[data-rt="${b.dataset.rt}"]`);
        } else if (b.id === 'rs65') { fresh(); render(); }
      });
      render();
    }
  },
  concept2: [
    { h: '틀린 교훈은 지우지 않고 대체해요', html: `<p>교훈이 틀렸다는 걸 알게 되면 지우고 싶어져요. 하지만 원장은 <b>지우지 않아요</b>. 대신 새 교훈을 쓰고, 옛 교훈에는 "대체됨" 표시와 함께 무엇이 대체했는지 적어요. 이것이 [[교훈 대체]](supersede)예요.</p>
      <ul><li><b>무엇이 틀렸는지</b> 정확히 적어요. 보통 교훈 전체가 아니라 맞는 <b>범위</b>를 넘겨 적용한 게 문제예요.</li>
      <li><b>맞는 부분은 그대로 유지</b>한다고 밝혀요. 틀린 한 줄 때문에 좋은 근거까지 버리지 않아요.</li>
      <li>옛 교훈을 인용한 다른 카드가 길을 잃지 않아요. 따라가면 새 교훈이 나오거든요.</li></ul>` },
    { h: '우리 원장은 지금…', html: (() => {
      const K = [['교훈', 'L', 188], ['실행', 'R', 144], ['예측', 'P', 121], ['결정', 'D', 47], ['사고', 'I', 44], ['절차', 'C', 22], ['조사', 'X', 15], ['작업 묶음', '', 14]];
      const C = [['가설', 7], ['관찰', 139], ['반복확인', 27], ['확정', 15]];
      return `<p>우리 팀 원장에는 2026-12-10 밤 기준으로 카드가 <b>595개</b> 있어요.</p>
      <div role="img" aria-label="카드 종류별 개수: ${K.map(k => k[0] + ' ' + k[2]).join(', ')}" style="background:var(--bg2);border-radius:14px;padding:12px 16px">${K.map(k => `<div style="display:grid;grid-template-columns:minmax(0,6.5em) minmax(0,1fr) 2.6em;gap:10px;align-items:center;margin:5px 0;font-size:15px"><span>${k[0]} <span class="small">${k[1]}</span></span><div style="height:12px;background:var(--bg3);border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${(k[2] / 188 * 100).toFixed(1)}%;background:${k[1] === 'L' ? 'var(--blue)' : 'var(--ink)'};border-radius:6px"></i></div><b style="text-align:right;font-variant-numeric:tabular-nums">${k[2]}</b></div>`).join('')}</div>
      <p style="margin-top:14px">교훈 188개는 신뢰 단계별로 이렇게 나뉘어요. 짙을수록 높은 단계예요. 이 중 4개는 대체됐어요.</p>
      <div role="img" aria-label="교훈의 신뢰 단계: ${C.map(c => c[0] + ' ' + c[1]).join(', ')}" style="display:flex;height:22px;border-radius:8px;overflow:hidden;gap:2px">${C.map((c, i) => `<i style="flex:${c[1]} 0 0;background:var(--ink);opacity:${0.22 + i * 0.26}"></i>`).join('')}</div>
      <div class="row small" style="margin-top:8px;gap:14px">${C.map(c => `<span><b style="color:var(--ink)">${c[0]}</b> ${c[1]}</span>`).join('')}</div>
      <p style="margin-top:14px">대부분이 아직 '관찰'이에요. 한 번 확인한 사실은 많고, 다른 장비에서 다시 확인한 사실은 적다는 뜻이에요. 예측 121개 중 결과가 나온 94개는 <b>적중 30 · 부분적중 41 · 빗나감 20 · 취소 3</b>이고, 27개는 결과를 기다려요. 빗나간 예측 20개도 고치지 않고 그대로 남아 있어요.</p>`; })() },
    { h: '번호가 겹친 날', html: `<p>원장 카드는 번호로 서로를 가리켜요. 그런데 두 사람이 <b>동시에</b> 기록을 만들면서 둘 다 "다음 빈 번호"를 썼어요. 각자는 검사를 통과했지만 서로를 몰랐고, 둘이 합쳐지자 같은 번호가 두 카드를 가리켜 전체 검사가 깨졌어요(사고 I-0044).</p>
      <ul><li><b>고친 방법</b>: 늦게 합쳐진 쪽 카드 3개를 다음 빈 번호로 바꾸고, 그쪽의 인용만 함께 고쳤어요.</li>
      <li><b>예방책</b>: 합치기 직전에 최신 원장과 합쳐 다시 검사하고, 합칠 때마다 검사가 자동으로 돌게 했어요.</li></ul>
      <p>재미있게도 이 사고 카드 자신도 같은 정리 과정에서 번호가 한 번 바뀌었어요(예전 번호 I-0037). 기록 체계도 이렇게 실수하며 단단해져요.</p>` }
  ],
  field: {
    title: '하루에 두 번 뒤집힌 판단, 지우지 않고 대체했어요',
    html: `<p>학습을 빠르게 하려고 이어 붙이기(packing, 5-6)를 켜기 전에, 문항끼리 섞이지 않는지 확인했어요. 350억 파라미터 모델로 그날 이런 일이 있었어요.</p>
      <p><b>13:45</b> 실제 모델에서 손실 차이 0.34를 보고 "문항이 섞인다"고 판단했어요. <b>15:20</b> 다시 재자 통과했어요. 알고 보니 이어 붙이지 않아도 배치 모양만 바꾸면 손실이 문항당 약 <b>0.10</b>씩 흔들렸어요(32문항 측정). 0.01 같은 고정 허용치로는 판정할 수 없었던 거예요. 그래서 섞임은 잡음이 거의 없는 CPU의 작은 모델로 증명하고, 거기서 본 "대체 경로는 문항 경계를 무시한다"도 교훈에 적었어요(L-0259).</p>
      <p><b>저녁</b>에 다시 보니, 실제 학습이 도는 GPU에서는 원래 커널이 경계를 지키고, 대체 경로로 가게 되면 조용히 섞는 대신 오류를 냈어요. "경계를 무시한다"는 CPU 시험에만 맞는 말이었어요.</p>
      <p>그래서 L-0259를 지우지 않고 <b>L-0262로 대체</b>했어요. 틀린 부분(CPU 결과를 GPU에도 적용)만 고치고, 맞는 부분(잡음 약 0.10, CPU 작은 모델로 증명)은 유지한다고 적었어요. L-0262는 실행 근거가 2개라 규칙상 반복확인까지 받쳐지지만, GPU 최종 확인이 남아 있어 한 단계 낮은 <b>관찰</b>로 매겼어요.</p>`,
    src: 'L-0259, L-0262, X-0015 (2026-12-10)'
  },
  quiz: [
    { q: '근거 실행 3개가 모두 같은 장비에서 나왔고, 반대 근거는 없어요. 받쳐지는 최고 단계는?', o: ['관찰', '반복확인', '확정'], a: 1,
      ex: ['관찰은 근거가 1개일 때예요. 3개면 더 올라가요.', '맞아요. 확정에는 장비 2대 이상(또는 다른 작업 묶음 2곳)이 필요해요. 한 장비에서만 맞는 사실일 수 있거든요.', '개수는 충분하지만 모두 같은 장비예요. 다른 장비에서도 확인해야 확정이에요.'] },
    { q: '원장의 교훈이 틀렸다는 걸 알게 됐어요. 가장 알맞은 처리는?', o: ['헷갈리지 않게 바로 지운다', '새 교훈으로 대체하고, 옛 교훈에 "대체됨"과 틀린 부분·맞는 부분을 적는다', '근거가 있었으니 그대로 둔다'], a: 1,
      ex: ['지우면 왜 틀렸는지가 사라지고, 그 교훈을 인용한 카드도 길을 잃어요.', '맞아요. 틀린 범위만 고치고 맞는 부분은 지켜요. L-0259 → L-0262가 그 예예요.', '틀린 걸 알면서 두면 다음 사람이 그대로 따라 해요. 반대 근거를 붙이고 고쳐야 해요.'] },
    { q: '실험 결과를 보니 예측이 빗나갔어요. 원장에는 어떻게 남길까요?', o: ['예측을 결과에 맞게 고쳐 적는다', '예측은 그대로 두고 "빗나감"으로 채점한다', '빗나간 예측은 지운다'], a: 1,
      ex: ['결과를 본 뒤 예측을 고치면 예측의 의미가 사라져요. 6-1 사전 등록과 같은 이유예요.', '맞아요. 빗나간 예측이 쌓여야 우리 판단이 얼마나 맞는지(적중률) 알 수 있어요.', '지우면 맞힌 것만 남아 우리 판단을 실제보다 좋게 착각해요.'] }
  ],
  summary: ['원장은 일기가 아니라 다음 계획이 읽는 근거예요. 브리핑 → 예측 → 실행 → 기록 → 채점 → 교훈을 한 바퀴씩 돌려요.', '[[신뢰 단계]]는 근거가 정해요. 1개 관찰, 2개 반복확인, 3개 이상 + 장비 2대 + 반대 0이면 확정. 반대 근거는 단계를 끌어내려요.', '틀린 교훈은 지우지 않고 [[교훈 대체]]로 범위를 고쳐요. 예측도 결과를 본 뒤 고치지 않아요.'],
  more: `<p style="margin-top:10px">교훈 하나의 강도와 받쳐지는 최고 단계는 이렇게 계산해요(우리 원장 규칙을 줄여 옮긴 것).</p>
    <p style="text-align:center;font-size:17px"><code>강도 = 2·(우리 실행) + 1·(다른 관찰) + 0.5·(외부 자료) − 1.5·(반대 근거)</code></p>
    <pre><code>CONF = ["가설", "관찰", "반복확인", "확정"]

def supported(evidence_runs, counter):
    ids = {r["id"] for r in evidence_runs}     # 같은 실행은 한 번만 센다
    n, c = len(ids), len(counter)
    if c and c >= max(1, n):
        return "가설"
    if n <= 1:
        return CONF[n]                          # 0 → 가설, 1 → 관찰
    machines = {r["machine"] for r in evidence_runs}
    if n >= 3 and len(machines) >= 2 and c == 0:
        return "확정"
    return "반복확인"

def can_rate(person_rating, evidence_runs, counter):
    # 사람은 근거보다 낮게는 매겨도 높게는 못 매긴다
    return CONF.index(person_rating) <= CONF.index(supported(evidence_runs, counter))</code></pre>
    <p>교훈 카드 하나는 대략 이런 모양이에요.</p>
    <pre><code>id: L-0262
kind: lesson
claim: "GPU 원래 커널은 문항 경계를 지킨다. 경계 무시는 CPU 대체 경로만"
confidence: 관찰          # 근거로는 반복확인까지, GPU 확인 전이라 낮게
evidence: [R-0145, R-0147]
counter: []
supersedes: [L-0259]      # 옛 교훈은 지우지 않고 status: superseded</code></pre>`
};
