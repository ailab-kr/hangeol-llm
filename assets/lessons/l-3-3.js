/* 3-3 역전파: 책임 나누기 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-3-3'] = {
  goals: [
    '[[연쇄 법칙]]을 "변화율을 차례로 곱한다"는 말로 설명할 수 있다.',
    '작은 계산 그래프에서 [[역전파]]로 각 [[파라미터]]의 [[기울기]](책임)를 한 칸씩 구할 수 있다.',
    '[[자동 미분]]이 앞으로 계산한 값을 기억해야 하는 이유와, 그 메모리를 아끼는 방법을 말할 수 있다.'
  ],
  story: {
    html: `<p>세 친구가 떡볶이 가게에서 차례로 일해요. 민수가 고추장을 <b>계량</b>하고, 지영이가 소스를 <b>끓이고</b>, 하준이가 <b>담아서</b> 내요. 손님이 "너무 매워요, 3점!"이라고 했어요.</p>
    <p style="margin:0">누구 탓일까요? 손님 바로 앞의 하준이부터 거꾸로 물어 가면 돼요. "담는 양이 조금 바뀌면 맛이 얼마나 바뀌지?" 그다음 지영이, 그다음 민수. <b>뒤에서부터 한 칸씩</b> 책임을 나눠 주는 것, 이게 오늘 배울 역전파예요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#efe3ff"/>${[0, 1, 2].map(i => `<rect x="${12 + i * 70}" y="44" width="54" height="46" rx="10" fill="#fff" stroke="#14171f" stroke-width="3"/><circle cx="${39 + i * 70}" cy="67" r="11" fill="${['#e5484d', '#f5c542', '#8b3fd9'][i]}"/>`).join('')}<path d="M68 60h12M138 60h12" stroke="#14171f" stroke-width="3"/><path d="M80 55l6 5-6 5zM150 55l6 5-6 5z" fill="#14171f"/><path d="M194 112C150 146 70 146 30 112" stroke="#e5484d" stroke-width="4" fill="none" stroke-dasharray="7 6"/><path d="M30 112l12 1-6 10z" fill="#e5484d"/><text x="110" y="160" text-anchor="middle" font-size="14" font-weight="700" fill="#e5484d">책임은 거꾸로</text><text x="110" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#14171f">계산은 앞으로 →</text></svg>`
  },
  concept: [
    { h: '연쇄 법칙: 변화율은 곱해진다', html: `<p>톱니바퀴 세 개가 맞물려 있다고 해 봐요. 첫째가 1바퀴 돌면 둘째는 <b>2바퀴</b>, 둘째가 1바퀴 돌면 셋째는 <b>3바퀴</b> 돌아요. 첫째가 1바퀴 돌면 셋째는요? 2 × 3 = <b>6바퀴</b>예요.</p>
      <p>"하나가 조금 변하면 다음이 몇 배 변하나"를 변화율, 곧 [[기울기]]라고 했죠(1-2). 여러 단계가 이어져 있으면 <b>각 단계의 기울기를 곱하면</b> 처음과 끝 사이의 기울기가 나와요. 이것이 [[연쇄 법칙]]이에요.</p>
      <p class="eq">첫째 → 셋째 기울기 = (첫째 → 둘째) × (둘째 → 셋째)</p>
      <p>신경망도 긴 사슬이에요. 입력에 가중치를 곱하고(3-1), 편향을 더하고, 활성화 함수를 지나고(3-2), 다시 곱하고… 마지막에 [[손실]]이 나와요. 그러니 "이 가중치가 조금 변하면 손실은 얼마나 변하나"도 사슬의 기울기를 곱하면 구할 수 있어요.</p>` },
    { h: '거꾸로 흐르는 기울기', html: `<p>떡볶이 가게로 다시 가 볼게요. 하준이가 낸 접시의 맵기가 1 변하면 손님 점수가 <b>2점</b> 변한다고 해요. 그리고 지영이 소스의 맵기가 1 변하면 접시 맵기는 <b>3</b> 변해요. 그러면 소스 맵기가 1 변할 때 점수는 2 × 3 = <b>6점</b> 변해요. 하준이 쪽 책임은 2, 지영이 쪽 책임은 6이에요. 뒤에서 받은 책임에 내 배율을 곱해 앞사람에게 넘기는 거예요.</p>
      <p>계산은 두 번 지나가요.</p>
      <ol><li><b>앞으로</b>: 입력에서 출발해 상자마다 값을 계산하고, 끝에서 손실을 구해요.</li>
      <li><b>뒤로</b>: 손실에서 출발해 거꾸로 가며, 상자마다 "내 출력의 책임 × 내 기울기"로 입력 쪽 책임을 구해 넘겨요.</li></ol>
      <p>이렇게 뒤에서부터 책임을 나눠 주는 방법을 [[역전파]](backpropagation)라고 해요. 한 번 거꾸로 지나가면 <b>모든 파라미터의 기울기</b>가 한꺼번에 나와요. 그다음은 2-2에서 배운 대로, [[경사하강법]]으로 기울기의 반대쪽으로 한 걸음 가면 돼요.</p>
      <p>책임이 <b>음수</b>면 "그 값을 키우면 손실이 준다", <b>양수</b>면 "줄이면 손실이 준다"는 뜻이에요. 크기가 클수록 손실에 주는 영향이 커요.</p>` }
  ],
  lab: {
    title: '책임 추적기', sub: '뉴런 두 개짜리 작은 계산 그래프 · 단순화한 예시',
    predict: { q: '입력 x를 −1로 바꾸면 ReLU가 0을 내보내요. 이때 w₁이 받는 책임(기울기)은 어떻게 될까요?', o: ['더 커진다', '0이 된다', '부호만 바뀐다'] },
    observe: `ReLU에 들어온 값 z가 0 이하면 ReLU의 기울기가 <b>0</b>이에요. 연쇄 법칙은 곱셈이라 사슬 중 하나가 0이면 그 앞은 모두 0이 돼요. 그래서 w₁과 b는 <b>책임이 0</b>이고, 이번 문제에서는 배우지 못해요. 출력 h가 0이니 w₂의 책임도 0이에요. 반대로 x가 양수일 때는 목표 t를 바꿀 때마다 책임의 <b>부호와 크기</b>가 바뀌죠. 예측이 목표보다 작으면 모두 음수(키워라), 크면 양수(줄여라)예요. 이 책임으로 "한 걸음 학습"을 누르면 손실이 실제로 줄어드는 것도 확인해 보세요.`,
    mount(el, api) {
      const P0 = { w1: 1.5, b: -1, w2: 0.5 }, LR = 0.05, red = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let P = { ...P0 }, fw = 0, bw = 0, anim = null, touched = false, note = '';
      el.innerHTML = `<style>
        .g33{display:flex;align-items:stretch;margin:14px 0}
        .g33 .nd{flex:1 1 0;border:2px solid var(--line);border-radius:12px;padding:8px 4px;text-align:center;background:var(--bg);transition:border-color .2s,background .2s}
        .g33 .nd .nm{font:700 15px var(--mono)}.g33 .nd .sb{font-size:12px;color:var(--ink2);display:block;line-height:1.3}
        .g33 .nd .v{font:700 21px var(--mono);font-variant-numeric:tabular-nums;margin:4px 0 2px;display:block}
        .g33 .nd .g{font:600 13px var(--mono);color:var(--cor);display:block;min-height:1.4em}
        .g33 .op{flex:0 0 66px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:12px;text-align:center;line-height:1.3;padding:0 2px;border-radius:10px}
        .g33 .op .ol{font:700 13px var(--mono)}.g33 .op .ar{font-size:18px;line-height:1;color:var(--ink2)}
        .g33 .op .pv{font:600 12px var(--mono);color:var(--blue)}.g33 .op .bk{font:600 12px var(--mono);color:var(--cor);min-height:1.3em}
        .g33 .on{border-color:var(--yel)!important;background:color-mix(in srgb,var(--yel) 22%,var(--bg))!important}
        .g33.col{flex-direction:column}
        .g33.col .nd{display:grid;grid-template-columns:1.6em minmax(0,1fr) auto minmax(5.6em,auto);align-items:center;text-align:left;padding:6px 12px;gap:8px}
        .g33.col .nd .v{margin:0;text-align:right}.g33.col .nd .g{text-align:right}
        .g33.col .op .bk{text-align:left}
        .g33.col .op{flex:none;flex-direction:row;flex-wrap:wrap;justify-content:flex-start;gap:4px 10px;padding:4px 12px;min-height:40px}
        .g33.col .op .bk{flex-basis:100%;min-height:0}
        .bl33{display:grid;grid-template-columns:2.6em minmax(0,1fr) 4.2em;gap:8px;align-items:center;margin:5px 0;font:600 14px var(--mono)}
        .bl33 .tr{position:relative;height:16px;background:var(--bg3);border-radius:6px;overflow:hidden}.bl33 .tr::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;background:var(--ink2)}
        .bl33 i{position:absolute;top:0;bottom:0;background:var(--cor);transition:all .3s}
      </style>
      <div class="row"><button class="btn pri" id="fw33">앞으로 ▶</button><button id="bw33" disabled>◀ 뒤로 한 칸</button><button id="ba33" disabled>◀◀ 끝까지</button><button id="tr33" disabled>한 걸음 학습</button><button id="z33">처음으로</button></div>
      <div id="st33" aria-live="polite" style="margin-top:12px;padding:12px 14px;border-radius:12px;background:var(--bg2);min-height:5.2em;font-size:16px"></div>
      <div class="g33" id="g33" role="group" aria-label="계산 그래프: x, a, z, h, y, 손실 L"></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:20px;align-items:start">
        <div class="ctrls">
          <div class="ctl"><label for="x33">입력 x <output id="xo33"></output></label><input type="range" id="x33" min="-3" max="3" step="0.5" value="2"></div>
          <div class="ctl"><label for="t33">목표 t (정답) <output id="to33"></output></label><input type="range" id="t33" min="-2" max="6" step="0.5" value="3"></div>
          <p class="small" style="margin:0">파라미터: w₁ = <b id="pw133"></b>, b = <b id="pb33"></b>, w₂ = <b id="pw233"></b>. 학습률 ${LR}.</p>
        </div>
        <div><div class="small" style="font-weight:600;color:var(--ink);margin-bottom:6px">파라미터별 책임 (막대 가운데가 0)</div><div id="bl33"></div><p class="small" id="bn33" style="margin:8px 0 0"></p></div>
      </div>`;
      const G = el.querySelector('#g33'), X = el.querySelector('#x33'), T = el.querySelector('#t33'), ST = el.querySelector('#st33');
      const N = [['x', '입력'], ['a', 'w₁ × x'], ['z', 'a + b'], ['h', 'ReLU(z)'], ['y', '예측'], ['L', '손실']];
      const O = [['× w₁', 'w1'], ['+ b', 'b'], ['ReLU', ''], ['× w₂', 'w2'], ['(y−t)²', 't']];
      const PN = { w1: 'w₁', b: 'b', w2: 'w₂' };
      const f = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? '−' : '') + Math.abs(r); };
      const p = v => Math.round(v * 100) / 100 < 0 ? `(${f(v)})` : f(v);
      const calc = () => {
        const x = +X.value, t = +T.value, a = P.w1 * x, z = a + P.b, h = Math.max(0, z), y = P.w2 * h, L = (y - t) ** 2;
        const gy = 2 * (y - t), gh = gy * P.w2, gw2 = gy * h, r = z > 0 ? 1 : 0, gz = gh * r, ga = gz, gb = gz, gw1 = ga * x;
        return { x, t, a, z, h, y, L, gy, gh, gw2, r, gz, ga, gb, gw1, v: [x, a, z, h, y, L], g: [null, ga, gz, gh, gy, 1] };
      };
      G.innerHTML = N.map((n, i) => `<div class="nd" id="n33-${i}"><span class="nm">${n[0]}</span><span class="sb">${n[1]}</span><span class="v">?</span><span class="g"></span></div>` +
        (i < 5 ? `<div class="op" id="o33-${i}"><span class="ar">→</span><span class="ol">${O[i][0]}</span><span class="pv"></span><span class="bk"></span></div>` : '')).join('');
      const layout = () => { const col = G.clientWidth < 700; G.classList.toggle('col', col); G.querySelectorAll('.ar').forEach(a => a.textContent = col ? '↓' : '→'); };
      const stepText = (k, c) => {
        if (k === 1) return `<b>출발: 손실 상자.</b> L = (y − t)². y가 조금 늘면 L은 2(y − t)배 변해요. 2 × (${f(c.y)} − ${f(c.t)}) = <b>${f(c.gy)}</b>. 이것이 y의 책임이에요. ${c.gy < 0 ? '음수니까 "y를 키우면 손실이 준다"는 뜻이에요.' : c.gy > 0 ? '양수니까 "y를 줄이면 손실이 준다"는 뜻이에요.' : '0이에요. 이미 정답이라 고칠 게 없어요.'}`;
        if (k === 2) return `<b>× w₂ 상자.</b> y = w₂ × h. h가 1 늘면 y는 w₂ = ${f(P.w2)}만큼 늘어요. 그래서 h의 책임 = ${p(c.gy)} × ${p(P.w2)} = <b>${f(c.gh)}</b>. 같은 상자에서 w₂가 1 늘면 y는 h = ${f(c.h)}만큼 늘어요. w₂의 책임 = ${p(c.gy)} × ${p(c.h)} = <b>${f(c.gw2)}</b>.`;
        if (k === 3) return c.r ? `<b>ReLU 상자.</b> z = ${f(c.z)}로 양수라 ReLU가 그대로 통과시켜요(기울기 1). z의 책임 = ${p(c.gh)} × 1 = <b>${f(c.gz)}</b>.` : `<b>ReLU 상자.</b> z = ${f(c.z)}로 0 이하라 ReLU가 꺼져 있어요(기울기 0). z의 책임 = ${p(c.gh)} × 0 = <b>0</b>. 사슬이 여기서 끊겨 앞쪽은 책임을 받지 못해요.`;
        if (k === 4) return `<b>+ b 상자.</b> z = a + b. a나 b가 1 늘면 z도 1 늘어요(기울기 1). 그래서 a의 책임 = b의 책임 = ${p(c.gz)} × 1 = <b>${f(c.gb)}</b>.`;
        return `<b>× w₁ 상자.</b> a = w₁ × x. w₁이 1 늘면 a는 x = ${f(c.x)}만큼 늘어요. w₁의 책임 = ${p(c.ga)} × ${p(c.x)} = <b>${f(c.gw1)}</b>. x는 자료라서 고치지 않아요.<br><span class="small">연쇄 법칙으로 한 줄에 쓰면: 2(y − t) × w₂ × ReLU 기울기 × 1 × x = ${p(c.gy)} × ${p(P.w2)} × ${c.r} × 1 × ${p(c.x)} = ${f(c.gw1)}</span>`;
      };
      const render = () => {
        const c = calc();
        el.querySelector('#xo33').textContent = f(c.x); el.querySelector('#to33').textContent = f(c.t);
        el.querySelector('#pw133').textContent = f(P.w1); el.querySelector('#pb33').textContent = f(P.b); el.querySelector('#pw233').textContent = f(P.w2);
        N.forEach((n, i) => {
          const d = G.querySelector('#n33-' + i), shown = i <= fw, gShown = i > 0 && bw >= 6 - i - (i === 5 ? 0 : 1) && bw > 0;
          d.querySelector('.v').textContent = shown ? f(c.v[i]) : '?';
          d.querySelector('.g').textContent = i === 0 ? (bw >= 5 ? '자료' : '') : gShown ? '책임 ' + f(c.g[i]) : '';
          d.classList.toggle('on', (anim !== null && i === fw) || (bw > 0 && bw < 6 && (i === 5 - bw || i === 6 - bw) && i > 0 || (bw === 5 && i === 0)));
        });
        O.forEach((o, i) => {
          const d = G.querySelector('#o33-' + i), k = 5 - i, done = bw >= k;
          d.querySelector('.pv').textContent = o[1] === 't' ? 't = ' + f(c.t) : o[1] ? PN[o[1]] + ' = ' + f(P[o[1]]) : '';
          const loc = [c.x, 1, c.r, P.w2, c.gy][i];
          const pb = { 0: ['w₁', c.gw1], 1: ['b', c.gb], 3: ['w₂', c.gw2] }[i];
          d.querySelector('.bk').innerHTML = done ? (i === 4 ? '← 2(y−t) = ' + f(c.gy) : i === 0 ? '← × x = ' + f(c.x) : '← ×' + f(loc)) + (pb ? `<br>${pb[0]} 책임 ${f(pb[1])}` : '') : '';
          d.classList.toggle('on', bw === k);
        });
        const B = [['w₁', c.gw1, bw >= 5], ['b', c.gb, bw >= 4], ['w₂', c.gw2, bw >= 2]], mx = Math.max(4, ...B.map(b => Math.abs(b[1])));
        el.querySelector('#bl33').innerHTML = B.map(b => { const w = b[2] ? Math.abs(b[1]) / mx * 50 : 0; return `<div class="bl33"><span>${b[0]}</span><div class="tr"><i style="left:${b[1] < 0 ? 50 - w : 50}%;width:${w}%"></i></div><span style="text-align:right">${b[2] ? f(b[1]) : '?'}</span></div>`; }).join('');
        el.querySelector('#bn33').textContent = bw >= 5 ? (c.L < 1e-9 ? '손실이 0이라 모든 책임이 0이에요.' : '책임이 음수면 키우고, 양수면 줄여요. 막대가 길수록 손실에 주는 영향이 커요.') : '뒤로 끝까지 가면 세 파라미터의 책임이 모두 채워져요.';
        if (anim === null) {
          if (bw > 0) ST.innerHTML = stepText(bw, c) + (note && bw >= 5 ? `<br><b>${note}</b>` : '');
          else if (fw >= 5) ST.innerHTML = `<b>앞으로 끝.</b> a = ${p(P.w1)} × ${p(c.x)} = ${f(c.a)}, z = ${f(c.a)} + ${p(P.b)} = ${f(c.z)}, h = ReLU(${f(c.z)}) = ${f(c.h)}, y = ${p(P.w2)} × ${f(c.h)} = ${f(c.y)}, 손실 L = (${f(c.y)} − ${p(c.t)})² = <b>${f(c.L)}</b>. ${note ? '<br><b>' + note + '</b> ' : ''}이제 "뒤로 한 칸"을 눌러 책임을 거꾸로 나눠 봐요.`;
          else ST.innerHTML = '"앞으로"를 눌러 입력 x에서 손실까지 값을 계산해 보세요.';
        }
        el.querySelector('#bw33').disabled = fw < 5 || bw >= 5 || anim !== null;
        el.querySelector('#ba33').disabled = fw < 5 || bw >= 5 || anim !== null;
        el.querySelector('#tr33').disabled = bw < 5;
        el.querySelector('#fw33').disabled = anim !== null;
      };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const forward = () => {
        touch(); note = ''; bw = 0;
        if (red) { fw = 5; return render(); }
        fw = 0; anim = 1; ST.innerHTML = '앞으로 계산하는 중…';
        const tick = () => { if (!el.isConnected) return; if (fw < 5) { fw++; render(); anim = setTimeout(tick, 260); } else { anim = null; render(); } };
        render(); anim = setTimeout(tick, 260);
      };
      el.querySelector('#fw33').addEventListener('click', forward);
      el.querySelector('#bw33').addEventListener('click', () => { touch(); if (bw < 5) bw++; render(); });
      el.querySelector('#ba33').addEventListener('click', () => { touch(); bw = 5; render(); });
      el.querySelector('#tr33').addEventListener('click', () => {
        touch(); const c = calc(), L0 = c.L;
        P.w1 -= LR * c.gw1; P.b -= LR * c.gb; P.w2 -= LR * c.gw2;
        const L1 = calc().L; fw = 5; bw = 0;
        note = `한 걸음 학습: 손실 ${f(L0)} → ${f(L1)}. 각 파라미터 −= ${LR} × 책임.`;
        render();
      });
      el.querySelector('#z33').addEventListener('click', () => { clearTimeout(anim); anim = null; P = { ...P0 }; fw = 0; bw = 0; note = ''; X.value = 2; T.value = 3; render(); });
      [X, T].forEach(s => s.addEventListener('input', () => { touch(); note = ''; render(); }));
      api.ro(G, () => { layout(); });
      render();
    }
  },
  concept2: [
    { h: '자동 미분: 컴퓨터가 대신 해 줘요', html: `<p>실험의 그래프는 상자가 5개였지만, 진짜 언어 모델은 상자가 수억 개예요. 사람이 손으로 책임을 계산할 수는 없죠.</p>
      <p>그래서 PyTorch 같은 도구는 <b>앞으로 계산하면서 어떤 상자를 어떤 순서로 지났는지 기록</b>해 둬요. 그리고 <code>loss.backward()</code> 한 줄이면, 기록을 거꾸로 따라가며 상자마다 연쇄 법칙을 적용해요. 이것을 [[자동 미분]]이라고 해요. 상자 하나하나의 기울기 규칙(곱셈, 덧셈, ReLU…)만 알면 아무리 큰 그래프도 계산할 수 있어요.</p>
      <p>하나 눈여겨볼 점이 있어요. 실험에서 w₂의 책임을 구할 때 <b>h 값</b>이, w₁의 책임을 구할 때 <b>x 값</b>이 필요했죠. 뒤로 가려면 <b>앞으로 계산한 값들을 기억해 둬야</b> 해요. 모델이 크고 글이 길면 이 기억이 [[GPU]] 메모리를 아주 많이 차지해요.</p>` }
  ],
  field: {
    title: '메모리가 모자라면, 뒤로 갈 때 다시 계산해요',
    html: `<p>우리 팀은 350억 파라미터 모델을 16GB GPU 2장에서 미세조정해요. 카드 한 장에 16GB는 넉넉하지 않아서 <b>기울기 체크포인팅</b>(gradient checkpointing)을 켜요. 중간값은 몇 군데(체크포인트)만 저장해 두고, 역전파 때 필요한 구간을 <b>앞으로 다시 계산</b>해서 써요. 메모리를 아끼는 대신 계산을 더 하는 거래예요.</p>
      <p>이 방법은 PyTorch에서 두 가지 방식으로 할 수 있어요. 우리는 <b>reentrant</b> 방식을 써요. 다른 방식(<code>use_reentrant=False</code>)으로 바꿨더니, 다시 계산할 때 라우터(어느 전문가를 쓸지 고르는 부분, 5-5에서 배워요)에서 정보가 맞지 않는다는 오류가 기록됐거든요. "다시 계산"은 앞으로 계산을 <b>똑같이</b> 되풀이해야 하는 일이라, 모델 구조에 따라 맞는 방식이 달라요. 이렇게 체크포인팅을 켠 채로 카드당 메모리는 최대 13.8 GiB, 한 장의 상한(15 GiB) 안에 들어왔어요.</p>`,
    src: 'C-0021, C-0019 (2026-12-10)'
  },
  quiz: [
    { q: 'a가 1 늘면 b가 3 늘고, b가 1 늘면 c가 2 늘어요. a가 1 늘면 c는 얼마나 늘까요?', o: ['5', '6', '1.5'], a: 1,
      ex: ['변화율은 더하지 않아요. a가 1 늘면 b가 3 늘고, 그 3만큼의 변화가 c에서 각각 2배가 돼요.', '맞아요. 연쇄 법칙: 3 × 2 = 6. 사슬의 기울기를 곱해요.', '나누는 게 아니라 곱해요. 톱니바퀴를 떠올려 보세요.'] },
    { q: 'ReLU에 들어온 값이 음수라서 출력이 0이에요. ReLU 앞에 있는 가중치 w₁의 책임(기울기)은?', o: ['0이다', '손실과 같다', '가장 크다'], a: 0,
      ex: ['맞아요. 꺼진 ReLU의 기울기는 0이고, 연쇄 법칙은 곱셈이라 그 앞은 모두 0이 돼요. 이번 자료로는 w₁이 배우지 못해요.', '책임은 손실 값이 아니라 "w₁이 조금 변할 때 손실이 얼마나 변하나"예요. ReLU가 꺼져 있으면 변하지 않아요.', 'ReLU가 꺼져 있으면 w₁을 조금 바꿔도 출력이 그대로 0이에요. 영향이 없으니 책임도 0이에요.'] },
    { q: '기울기 체크포인팅은 무엇을 아끼고, 무엇을 대가로 치를까요?', o: ['메모리를 아끼고, 계산을 더 한다', '계산을 아끼고, 메모리를 더 쓴다', '둘 다 아낀다'], a: 0,
      ex: ['맞아요. 중간값을 덜 저장하는 대신, 역전파 때 필요한 구간을 앞으로 다시 계산해요.', '반대예요. 저장을 줄이니 메모리가 줄고, 다시 계산하니 시간이 더 들어요.', '공짜는 없어요. 메모리를 아낀 만큼 다시 계산하는 시간이 들어요.'] }
  ],
  summary: ['[[연쇄 법칙]]: 여러 단계가 이어지면 각 단계의 [[기울기]]를 곱해 전체 기울기를 구해요.', '[[역전파]]는 손실에서 출발해 거꾸로 가며 상자마다 "받은 책임 × 내 기울기"를 넘겨, 모든 [[파라미터]]의 기울기를 한 번에 구해요.', '[[자동 미분]]은 앞으로 계산을 기록해 두었다가 거꾸로 따라가요. 기억할 값이 많아 메모리가 모자라면 체크포인팅으로 다시 계산해요.'],
  more: `<p style="margin-top:10px">실험의 그래프는 a = w₁x, z = a + b, h = max(0, z), y = w₂h, L = (y − t)² 이에요. 연쇄 법칙으로</p>
    <p style="text-align:center;font-size:17px"><code>∂L/∂w₂ = 2(y − t) · h</code><br><code>∂L/∂b = 2(y − t) · w₂ · 1[z &gt; 0]</code><br><code>∂L/∂w₁ = 2(y − t) · w₂ · 1[z &gt; 0] · x</code></p>
    <p>1[z &gt; 0]은 z가 양수면 1, 아니면 0이에요(ReLU의 기울기). 역전파로 구한 값이 맞는지는 파라미터를 아주 조금 움직여 손실 변화를 재는 방법(수치 미분)으로 확인할 수 있어요.</p>
    <pre><code>import numpy as np
x, t = 2.0, 3.0
w1, b, w2 = 1.5, -1.0, 0.5

def forward(w1, b, w2):
    a = w1 * x; z = a + b; h = max(0.0, z); y = w2 * h
    return a, z, h, y, (y - t) ** 2

a, z, h, y, L = forward(w1, b, w2)      # 앞으로
gy  = 2 * (y - t)                        # 뒤로: 손실 상자
gh  = gy * w2;  gw2 = gy * h             # × w2 상자
gz  = gh * (1.0 if z > 0 else 0.0)       # ReLU 상자
ga  = gz;       gb  = gz                 # + b 상자
gw1 = ga * x                             # × w1 상자
print(L, gw1, gb, gw2)                   # 4.0 -4.0 -2.0 -8.0

eps = 1e-6                               # 수치 미분으로 확인
num = (forward(w1 + eps, b, w2)[4] - forward(w1 - eps, b, w2)[4]) / (2 * eps)
print(round(num, 4))                     # -4.0</code></pre>`
};
