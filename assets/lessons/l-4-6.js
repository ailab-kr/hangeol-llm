/* 4-6 트랜스포머 한 층 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-4-6'] = {
  goals: [
    '[[트랜스포머]] 한 층이 어텐션 → 더하기·정규화 → [[피드포워드]] → 더하기·정규화로 이루어져 있음을 설명할 수 있다.',
    '[[잔차 연결]]이 "원래 벡터에 고칠 몫만 더하는" 길이라는 것을 말할 수 있다.',
    '층 수와 [[MoE]]가 전체 [[파라미터]]와 토큰당 계산량을 어떻게 바꾸는지 계산해 본다.'
  ],
  story: {
    html: `<p>모둠 보고서를 여러 명이 돌려 가며 고친다고 해 봐요. 원고를 받은 사람은 먼저 <b>다른 사람들의 메모를 읽고</b>, 그다음 <b>혼자 곰곰이 생각해서</b> 고쳐 써요. 이때 원고를 통째로 새로 쓰지 않아요. 원래 글은 그대로 두고 <b>고칠 부분만 덧붙여요</b>.</p>
    <p style="margin:0">이 한 바퀴를 여러 명이 차례로 반복하면 보고서가 점점 나아져요. 언어 모델도 같아요. 이 "한 바퀴"가 트랜스포머의 <b>층</b>이고, 모델은 층을 수십 개 쌓아 만들어요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/>${[0, 1, 2].map(i => `<rect x="${40 + i * 10}" y="${26 + i * 40}" width="110" height="30" rx="8" fill="${['#ffe2c4', '#ffd09c', '#ff8a1f'][i]}" stroke="#14171f" stroke-width="2.5"/><text x="${95 + i * 10}" y="${46 + i * 40}" text-anchor="middle" font-size="14" font-weight="700" fill="#14171f">${i + 1}층</text>`).join('')}<path d="M178 30v110" stroke="#3451ff" stroke-width="4" stroke-dasharray="6 5"/><path d="M171 132l7 12l7-12z" fill="#3451ff"/></svg>`
  },
  concept: [
    { h: '한 층 = 서로 보기 + 혼자 곱씹기', html: `<p>트랜스포머 한 층은 두 단계예요. 먼저 <b>어텐션</b>(<a href="#l-4-5">4-5</a>)으로 토큰끼리 정보를 주고받아요. 다음은 [[피드포워드]] 계산층이에요. 토큰마다 <b>따로</b>, 방금 받은 정보를 곱씹는 단계예요.</p>
      <p>피드포워드는 벡터를 보통 4배쯤 넓은 벡터로 늘렸다가, 음수를 끄는 활성화 함수(<a href="#l-3-2">3-2</a>)를 지나 다시 원래 크기로 줄여요. 행렬 곱 두 번이에요. 한 층의 파라미터 중 약 3분의 2가 여기에 있어서, 모델이 배운 지식의 상당 부분이 이 계산층에 담긴다고 봐요.</p>
      <p class="eq">어텐션(서로 보기) → 더하기·정규화 → 피드포워드(곱씹기) → 더하기·정규화</p>` },
    { h: '잔차 연결: 고칠 몫만 더하기', html: `<p>각 단계는 결과로 벡터를 통째로 바꾸지 않아요. 원래 벡터에 "고칠 몫"을 <b>더해요</b>. 이 지름길을 [[잔차 연결]]이라고 불러요.</p>
      <p class="eq">새 벡터 = 원래 벡터 + 이 단계가 계산한 몫</p>
      <p>층이 수십 개면 신호와 [[기울기]]가 층을 지나며 점점 흐려지기 쉬워요(<a href="#l-3-3">3-3</a>). 잔차 연결은 원래 벡터가 그대로 지나가는 고속도로라서, 깊이 쌓아도 학습이 잘 돼요. 더한 뒤에는 <b>정규화</b>로 숫자 크기를 고르게 맞춰요. 평균을 0, 흩어짐을 1 정도로 맞추는 계산이에요.</p>` }
  ],
  lab: {
    title: '한 층 따라가기', sub: '단순화한 예시 · 토큰 4개, 칸 4개, 손으로 정한 숫자',
    predict: { q: '층을 12개에서 24개로 2배 쌓으면 모델의 파라미터 수는 대략 어떻게 될까요?', o: ['거의 2배', '4배', '거의 그대로'] },
    observe: `층마다 구조와 크기가 같아서 층을 2배로 쌓으면 파라미터도 <b>거의 2배</b>예요(임베딩 표는 층과 상관없어서 딱 2배보다 조금 적어요). <b>MoE</b>를 켜면 계산층이 전문가 8개로 늘어 <b>전체</b> 파라미터는 크게 늘지만, 토큰 하나는 라우터가 고른 전문가 <b>2개만</b> 계산해요. 그래서 토큰당 쓰는 <b>활성</b> 파라미터는 훨씬 적어요. 한 단계씩 눌러 보면 '배를' 벡터에 앞의 '항구에서' 정보가 섞이고, 잔차 연결로 원래 벡터 위에 더해지는 것도 볼 수 있어요.`,
    mount(el, api) {
      const TK = ['항구에서', '배를', '타고', '갔다'], TC = ['var(--blue)', 'var(--cor)', 'var(--ink)', 'var(--ink2)'];
      const X0 = [[0.8, 0.1, -0.3, 0.2], [0.1, 0.9, 0.4, -0.5], [-0.2, 0.3, 0.9, 0.1], [0.4, -0.6, 0.2, 0.8]];
      const A = [[1, 0, 0, 0], [0.6, 0.4, 0, 0], [0.2, 0.5, 0.3, 0], [0.1, 0.3, 0.4, 0.2]];
      const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const R = rng(4406), mat = (r, c, s) => Array.from({ length: r }, () => Array.from({ length: c }, () => (R() * 2 - 1) * s));
      const W1 = mat(8, 4, 0.9), W2 = mat(4, 8, 0.6), EX = Array.from({ length: 8 }, () => [mat(8, 4, 0.9), mat(4, 8, 0.6)]), WR = mat(8, 4, 1.4);
      const mv = (M, v) => M.map(r => r.reduce((s, x, k) => s + x * v[k], 0)), relu = v => v.map(x => Math.max(0, x)), add = (a, b) => a.map((x, k) => x + b[k]);
      const ln = v => { const m = v.reduce((a, b) => a + b) / v.length, s = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length + 1e-5); return v.map(x => (x - m) / s); };
      const ffn = (P, v) => mv(P[1], relu(mv(P[0], v)));
      const att = X0.map((_, i) => X0[0].map((_, k) => A[i].reduce((s, w, j) => s + w * X0[j][k], 0)));
      const X1 = X0.map((x, i) => ln(add(x, att[i])));
      const route = X1.map(v => { const z = mv(WR, v), m = Math.max(...z), e = z.map(x => Math.exp(x - m)), Z = e.reduce((a, b) => a + b), p = e.map(x => x / Z), top = p.map((x, k) => [x, k]).sort((a, b) => b[0] - a[0]).slice(0, 2), s = top[0][0] + top[1][0]; return top.map(([x, k]) => [k, x / s]); });
      const FD = X1.map(v => ffn([W1, W2], v)), FM = X1.map((v, i) => route[i].reduce((acc, [k, g]) => add(acc, ffn(EX[k], v).map(x => x * g)), [0, 0, 0, 0]));
      const ST = ['입력', '어텐션', '더하기·정규화', '계산층', '더하기·정규화', '출력'];
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="p46" style="height:480px;background:var(--bg2);border-radius:12px"><svg role="img" aria-label="트랜스포머 한 층의 블록 그림"></svg></div>
          <div class="row" style="margin-top:12px"><button class="btn pri" id="s46">다음 단계 ▶</button><button id="a46">자동 재생</button><button id="z46">처음으로</button></div>
        </div>
        <div class="ctrls">
          <div><div class="bigl" id="sl46"></div><div id="sx46" aria-live="polite" style="font-size:16px;min-height:4.8em"></div></div>
          <div id="vx46"></div>
          <button id="m46" aria-pressed="false" style="justify-content:flex-start">MoE 켜기 (전문가 8개 중 2개)</button>
        </div></div>
      <h3 style="margin:26px 0 12px">층을 쌓으면 파라미터는?</h3>
      <div class="labgrid"><div>
          <div id="pb46"></div>
          <p class="small" style="margin:8px 0 0">작은 예시 모델: 벡터 칸 d = 2,048, 어휘 3만 2천 개. 어텐션 4d², 계산층 8d², 전문가 하나도 8d²로 잡았어요(단순화한 예시).</p>
        </div>
        <div class="ctrls">
          <div class="ctl"><label for="L46">층 수 <output id="Lo46"></output></label><input type="range" id="L46" min="1" max="48" step="1" value="12"></div>
          <div><div class="bigl">토큰 하나가 쓰는 비율 (활성 ÷ 전체)</div><div class="big" id="r46">-</div></div>
          <div class="small" style="background:var(--bg2);border-radius:10px;padding:10px 12px;line-height:1.55"><b style="color:var(--ink)">실제 예: Qwen4-35B-A3B</b><br>전체 약 350억 · 토큰당 활성 약 30억(이름의 A3B) · 층마다 전문가 256개 중 8개와 공유 전문가를 써요. 아래 현장 노하우에서 이어져요.</div>
        </div></div>`;
      const $ = q => el.querySelector(q), box = $('#p46'), svg = box.querySelector('svg');
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let st = 0, moe = false, touched = false, anim = 0, timer = null, prog = 1;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const YS = [44, 120, 196, 282, 368, 440];
      const draw = () => {
        const W = box.clientWidth; if (!W) return;
        const bw = Math.min(260, W - 96), cx = 12 + bw / 2 + Math.max(0, (W - 96 - bw) / 2), xr = cx + bw / 2 + 30, H = 480;
        const on = k => k === st, fill = k => on(k) ? 'color-mix(in srgb,var(--c) 20%,var(--bg))' : 'var(--bg)', stroke = k => on(k) ? 'var(--ink)' : 'var(--line)', sw = k => on(k) ? 2 : 1.5;
        let g = `<path d="M${cx} ${YS[0] + 16}V${YS[5] - 16}" stroke="var(--ink2)" stroke-width="2.5"/>`;
        g += `<path d="M${cx} ${YS[0] + 22}H${xr}V${YS[2]}H${cx + 16}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#ah46)"/>`;
        g += `<path d="M${cx} ${YS[2] + 22}H${xr}V${YS[4]}H${cx + 16}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#ah46)"/>`;
        g += `<text x="${xr + 6}" y="${(YS[0] + YS[2]) / 2 + 8}" font-size="12" fill="var(--blue)" text-anchor="start" transform="rotate(90 ${xr + 6} ${(YS[0] + YS[2]) / 2 + 8})">잔차</text><text x="${xr + 6}" y="${(YS[2] + YS[4]) / 2 + 8}" font-size="12" fill="var(--blue)" transform="rotate(90 ${xr + 6} ${(YS[2] + YS[4]) / 2 + 8})">잔차</text>`;
        const chips = (y, k) => TK.map((t, i) => { const w = bw / 4 - 6, x = cx - bw / 2 + i * (bw / 4) + 3; return `<rect x="${x}" y="${y - 15}" width="${w}" height="30" rx="8" fill="${on(k) ? `color-mix(in srgb,${TC[i]} 22%,var(--bg))` : 'var(--bg)'}" stroke="${on(k) ? 'none' : 'var(--line)'}" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + 5}" text-anchor="middle" font-size="${bw < 220 ? 11 : 13}" font-weight="600" fill="var(--ink)">${t}</text>`; }).join('');
        g += chips(YS[0], 0) + `<text x="${cx - bw / 2}" y="${YS[0] - 22}" font-size="12" fill="var(--ink2)">입력 벡터</text>`;
        g += `<rect x="${cx - bw / 2}" y="${YS[1] - 22}" width="${bw}" height="44" rx="10" fill="${fill(1)}" stroke="${stroke(1)}" stroke-width="${sw(1)}"/><text x="${cx}" y="${YS[1] + 6}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">어텐션 · 서로 보기</text>`;
        [2, 4].forEach(k => { g += `<circle cx="${cx}" cy="${YS[k]}" r="16" fill="${fill(k)}" stroke="${stroke(k)}" stroke-width="${sw(k)}"/><text x="${cx}" y="${YS[k] + 7}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--ink)">+</text><text x="${cx - 24}" y="${YS[k] + 5}" text-anchor="end" font-size="13" fill="var(--ink2)">더하기·정규화</text>`; });
        if (!moe) g += `<rect x="${cx - bw / 2}" y="${YS[3] - 24}" width="${bw}" height="48" rx="10" fill="${fill(3)}" stroke="${stroke(3)}" stroke-width="${sw(3)}"/><text x="${cx}" y="${YS[3] + 6}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">피드포워드 · 곱씹기</text>`;
        else {
          g += `<rect x="${cx - bw / 2}" y="${YS[3] - 46}" width="${bw}" height="92" rx="10" fill="${fill(3)}" stroke="${stroke(3)}" stroke-width="${sw(3)}"/><text x="${cx}" y="${YS[3] - 28}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">라우터 → 전문가 8개 중 2개</text>`;
          const ew = (bw - 20) / 4;
          for (let e = 0; e < 8; e++) { const ex = cx - bw / 2 + 10 + (e % 4) * ew, ey = YS[3] - 18 + Math.floor(e / 4) * 30, used = st >= 3 && route.some(r => r.some(([k]) => k === e));
            g += `<rect x="${ex + 2}" y="${ey}" width="${ew - 4}" height="26" rx="6" fill="${used ? 'color-mix(in srgb,var(--c) 30%,var(--bg))' : 'var(--bg2)'}" stroke="${used ? 'none' : 'var(--line)'}" stroke-width="1.5"/><text x="${ex + 8}" y="${ey + 17}" font-size="11" font-weight="600" fill="var(--ink2)">E${e + 1}</text>`;
            if (st >= 3) route.forEach((r, i) => r.forEach(([k], m) => { if (k === e) g += `<circle cx="${ex + ew - 10 - (i % 2) * 9}" cy="${ey + 8 + Math.floor(i / 2) * 10}" r="4" fill="${TC[i]}"/>`; })); }
        }
        g += chips(YS[5], 5) + `<text x="${cx - bw / 2}" y="${YS[5] + 32}" font-size="12" fill="var(--ink2)">출력 → 다음 층의 입력</text>`;
        const from = st === 0 ? YS[0] : YS[st - 1], yNow = from + (YS[st] - from) * prog;
        if (st > 0 && st < 5) TK.forEach((t, i) => { g += `<circle cx="${cx - bw / 2 - 14}" cy="${yNow - 12 + i * 8}" r="4.5" fill="${TC[i]}" stroke="var(--bg2)" stroke-width="1.5"/>`; });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.innerHTML = `<defs><marker id="ah46" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--blue)"/></marker></defs>` + g;
      };
      const cell = v => { const a = Math.min(70, Math.round(Math.abs(v) * 40)); return `<span style="display:grid;place-items:center;min-height:30px;border-radius:6px;font:600 13px var(--mono);background:color-mix(in srgb,${v >= 0 ? 'var(--blue)' : 'var(--cor)'} ${a}%,var(--bg));color:${a > 45 ? '#fff' : 'var(--ink)'}">${(Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('-', '−')}</span>`; };
      const tbl = (M, title, extra) => `<div class="small" style="font-weight:600;margin-bottom:6px">${title}</div><div style="display:grid;grid-template-columns:5.2em repeat(4,minmax(0,1fr))${extra ? ' minmax(0,1.5fr)' : ''};gap:3px;align-items:center">${M.map((r, i) => `<span style="font-size:14px;font-weight:600;color:${TC[i]}">${TK[i]}</span>${r.map(cell).join('')}${extra ? `<span class="small" style="font-size:12px;line-height:1.3">${extra[i]}</span>` : ''}`).join('')}</div>`;
      const panel = () => {
        const F = moe ? FM : FD, X2 = X1.map((x, i) => ln(add(x, F[i])));
        $('#sl46').textContent = `단계 ${st + 1} / 6 · ${ST[st]}${st === 3 && moe ? ' (MoE)' : ''}`;
        const msg = [
          '토큰마다 임베딩 벡터가 들어와요. 칸이 4개뿐인 단순화한 예시예요. 파랑은 양수, 빨강은 음수예요.',
          `어텐션이 앞쪽 토큰의 정보를 섞어 와요. 예: 섞어 온 '배를' = 0.6 × 항구에서 + 0.4 × 배를. 아직 원래 벡터에 더하기 전이에요.`,
          '잔차 연결로 원래 벡터에 어텐션 결과를 <b>더하고</b>, 정규화로 크기를 고르게 맞췄어요. 원래 정보는 사라지지 않았어요.',
          moe ? '라우터가 토큰마다 전문가 8개 중 <b>2개</b>를 골라, 그 둘만 계산해요. 나머지 6개는 쉬어요.' : '토큰마다 <b>따로</b> 계산층을 지나요. 넓게 늘렸다가(4 → 8칸) 음수를 끄고 다시 줄여요.',
          '또 한 번 원래 벡터에 계산층 결과를 더하고 정규화해요.',
          `한 층 끝! 이 벡터가 다음 층의 입력이 돼요. 실제 모델은 이 과정을 수십 번 반복해요. 아래에서 층 수를 바꿔 보세요.`][st];
        $('#sx46').innerHTML = msg;
        const V = [X0, att, X1, F, X2, X2][st];
        const ttl = ['입력 벡터', '어텐션이 섞어 온 몫', '더하기·정규화 결과', moe ? '전문가 2개의 결과(가중합)' : '계산층이 계산한 몫', '더하기·정규화 결과', '이 층의 출력'][st];
        $('#vx46').innerHTML = tbl(V, ttl, st === 3 && moe ? route.map(r => r.map(([k, g]) => `E${k + 1} ${g.toFixed(2)}`).join(', ')) : null);
        $('#s46').textContent = st === 5 ? '다시 한 층 ▶' : '다음 단계 ▶';
        $('#m46').setAttribute('aria-pressed', moe); $('#m46').textContent = moe ? 'MoE 끄기 (보통 계산층으로)' : 'MoE 켜기 (전문가 8개 중 2개)';
        $('#m46').style.borderColor = moe ? 'var(--c)' : ''; $('#m46').style.background = moe ? 'color-mix(in srgb,var(--c) 14%,var(--bg))' : '';
        draw();
      };
      const go = () => {
        cancelAnimationFrame(anim); st = st >= 5 ? 0 : st + 1; prog = st === 0 || reduce ? 1 : 0; panel();
        if (prog < 1) { const t0 = performance.now(); const f = t => { if (!el.isConnected) return; prog = Math.min(1, (t - t0) / 600); draw(); if (prog < 1) anim = requestAnimationFrame(f); }; anim = requestAnimationFrame(f); }
      };
      const stopAuto = () => { clearInterval(timer); timer = null; $('#a46').textContent = '자동 재생'; };
      $('#s46').addEventListener('click', () => { stopAuto(); go(); touch(); });
      $('#z46').addEventListener('click', () => { stopAuto(); cancelAnimationFrame(anim); st = 0; prog = 1; panel(); });
      $('#a46').addEventListener('click', () => {
        if (timer) return stopAuto(); touch(); if (st >= 5) { st = 0; prog = 1; panel(); }
        $('#a46').textContent = '멈추기';
        timer = setInterval(() => { if (!el.isConnected) return stopAuto(); go(); if (st >= 5) stopAuto(); }, reduce ? 900 : 1500);
      });
      $('#m46').addEventListener('click', () => { moe = !moe; panel(); params(); touch(); });
      // 파라미터 계산 (단순화한 예시 모델)
      const d = 2048, Vv = 32000, LS = $('#L46');
      const kor = x => x >= 1e8 ? (x / 1e8).toFixed(x < 1e9 ? 1 : 0) + '억' : Math.round(x / 1e4) + '만';
      const params = () => {
        const L = +LS.value, att4 = 4 * d * d, ff = 8 * d * d, emb = Vv * d;
        const tot = emb + L * (att4 + (moe ? 8 * ff + 8 * d : ff)), act = emb + L * (att4 + (moe ? 2 * ff + 8 * d : ff));
        const maxv = emb + 48 * (att4 + 8 * ff + 8 * d);
        $('#Lo46').textContent = L + '층';
        const bar = (lab, v, c, note) => `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:10px 0;font-size:15px"><span>${lab}</span><b style="font-variant-numeric:tabular-nums">${kor(v)}</b><div style="grid-column:1/-1;height:16px;background:var(--bg3);border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${Math.max(0.8, v / maxv * 100)}%;background:${c};transition:width .25s"></i></div>${note ? `<span class="small" style="grid-column:1/-1">${note}</span>` : ''}</div>`;
        $('#pb46').innerHTML = bar('전체 파라미터 (메모리에 있어야 하는 양)', tot, 'var(--ink2)', `임베딩 ${kor(emb)} + ${L}층 × ${kor(att4 + (moe ? 8 * ff + 8 * d : ff))}`) + bar('토큰 하나가 쓰는 활성 파라미터 (계산량)', act, 'var(--c)', moe ? '전문가 8개 중 2개만 계산해요.' : '보통 계산층은 모든 파라미터를 다 써요.');
        $('#r46').textContent = Math.round(act / tot * 100) + '%';
      };
      LS.addEventListener('input', () => { params(); touch(); });
      api.ro(box, draw); panel(); params();
    }
  },
  concept2: [
    { h: '층을 쌓으면', html: `<p>모든 층은 구조가 같고, 파라미터만 달라요. 첫 층의 출력이 둘째 층의 입력이 되고, 이렇게 수십 층을 지나요. 앞쪽 층은 단어 모양이나 문법처럼 가까운 관계를, 뒤쪽 층은 더 넓은 뜻을 다루는 경향이 있다고 알려져 있어요.</p>
      <p>마지막 층의 벡터는 어휘 전체에 대한 점수로 바뀌고, 소프트맥스를 거쳐 다음 토큰의 확률표가 돼요(<a href="#l-4-2">4-2</a>). 그 확률표에서 토큰을 어떻게 뽑는지가 다음 레슨이에요.</p>` },
    { h: 'MoE: 크게 만들고 조금만 쓰기', html: `<p>[[MoE]]는 계산층을 여러 "전문가"로 나누고, 라우터가 토큰마다 몇 개만 골라 계산하게 해요. 그래서 <b>전체</b> 파라미터(아는 것의 양)는 크게 늘리면서, 토큰 하나에 드는 <b>계산</b>은 적게 유지해요.</p>
      <p>대신 공짜는 아니에요. 어떤 토큰이 어느 전문가를 부를지 모르니, 전문가는 <b>모두</b> 메모리 어딘가에 있어야 해요. 계산은 가볍지만 메모리는 무거운 구조예요. 자세한 것은 <a href="#l-5-5">5-5 MoE</a>에서 다시 만나요.</p>` }
  ],
  field: {
    title: '전문가는 RAM에서 기다리고, 한꺼번에 계산해요',
    html: `<p>우리 팀은 Qwen4-35B-A3B를 16GB GPU에서 학습시켜요. 이름의 35B는 전체 파라미터 약 350억 개, A3B는 토큰 하나에 실제로 쓰는(활성) 파라미터 약 30억 개라는 뜻이에요. 층마다 전문가가 <b>256개</b> 있고, 토큰마다 그중 <b>8개</b>와 공유 전문가를 골라 계산해요.</p>
      <p>계산은 일부만 해도 전문가는 모두 어딘가에 있어야 해요. GPU 한 장으로 할 때는 4비트로 줄인 전문가(층마다 약 0.43GB)를 컴퓨터 RAM에 두고, 그 층 차례에만 GPU로 옮겼어요. GPU 메모리는 8.4~10GiB로 충분했고 학습 결과도 같았지만, 옮기는 시간 때문에 GPU 2장보다 <b>2.3~2.7배</b> 느렸어요. 학습 때는 한 번에 토큰이 많아서 256개 전문가가 거의 다 불려 나오거든요.</p>
      <p>또 하나: 전문가를 하나씩 차례로 계산하면, 같은 전문가로 가는 토큰을 모아 한꺼번에 계산할 때보다 <b>2.6배</b> 느렸어요.</p>`,
    src: 'C-0019, C-0021, R-0131 (2026-12-10)'
  },
  quiz: [
    { q: '잔차 연결이 하는 일로 알맞은 것은?', o: ['이전 결과를 버리고 벡터를 새로 계산한다', '단계의 계산 결과를 원래 벡터에 더해서, 고칠 몫만 덧붙인다', '토큰끼리 정보를 주고받게 한다'], a: 1,
      ex: ['반대예요. 버리지 않고 더하는 게 잔차 연결의 핵심이에요.', '맞아요. 새 벡터 = 원래 벡터 + 계산한 몫. 원래 정보가 그대로 지나가는 지름길이라 깊게 쌓아도 학습이 잘 돼요.', '그건 어텐션의 일이에요. 잔차 연결은 각 단계를 건너뛰는 덧셈 길이에요.'] },
    { q: '크기가 같은 전문가 8개 중 2개를 고르는 MoE 계산층이에요. 토큰 하나가 계산하는 전문가 파라미터는 8개 전부를 쓸 때의 몇 분의 몇일까요?', o: ['8분의 1', '전부 다 쓴다', '4분의 1'], a: 2,
      ex: ['하나만 고르면 1/8이에요. 여기서는 2개를 골라요.', '라우터가 고른 전문가만 계산하는 게 MoE의 핵심이에요.', '맞아요. 8개 중 2개니 2/8 = 1/4이에요. 그래도 8개 모두 메모리에는 있어야 해요.'] },
    { q: 'Qwen4-35B-A3B를 GPU 한 장에서 학습할 때, 전문가를 RAM에 두고 필요할 때 옮기면 어떻게 됐나요?', o: ['GPU 메모리는 적게 쓰지만, 옮기는 시간 때문에 2.3~2.7배 느려졌다', '계산량이 줄어서 더 빨라졌다', '학습 결과가 크게 달라졌다'], a: 0,
      ex: ['맞아요. 메모리와 속도를 맞바꾼 거예요. 다른 GPU를 비워 둬야 할 때 쓰는 방법이에요.', '계산량은 같아요. 오히려 옮기는 시간이 더해져요.', '손실 곡선은 거의 같았어요. 달라진 건 시간이에요.'] }
  ],
  summary: ['[[트랜스포머]] 한 층은 어텐션(서로 보기)과 [[피드포워드]](혼자 곱씹기), 그리고 그 뒤의 더하기·정규화로 이루어져요.', '[[잔차 연결]]은 원래 벡터에 고칠 몫만 더하는 지름길이라, 층을 수십 개 쌓아도 학습이 돼요.', '층을 쌓으면 파라미터가 거의 비례해서 늘어요. [[MoE]]는 전체는 크게, 토큰당 활성은 작게 만들지만 전문가는 모두 메모리에 있어야 해요.'],
  more: `<p style="margin-top:10px">이 레슨의 그림은 "더한 뒤 정규화"(post-norm)예요. 요즘 LLM은 대부분 "정규화한 뒤 계산하고 더하기"(pre-norm)를 써요.</p>
    <p style="text-align:center;font-size:17px"><code>h = x + Attn(LN(x))</code>, &nbsp; <code>y = h + FFN(LN(h))</code>, &nbsp; <code>FFN(v) = W₂ · relu(W₁ v)</code></p>
    <p>벡터 칸 d, 계산층 너비 4d일 때 한 층의 파라미터는 어텐션 4d² + 계산층 8d² = 12d²(편향 생략)예요. 층 L개면 대략 12·L·d² + 어휘 × d.</p>
    <pre><code>import numpy as np
def ln(v):  return (v - v.mean()) / np.sqrt(v.var() + 1e-5)
def layer(X, A, W1, W2):
    H = np.array([ln(x) for x in X + A @ X])            # 어텐션(가중치 A, 값 = 입력) + 잔차 + 정규화
    F = np.maximum(0, H @ W1.T) @ W2.T                  # 피드포워드
    return np.array([ln(h) for h in H + F])             # 잔차 + 정규화

d, L, V = 2048, 12, 32000
print(f"{(12 * L * d * d + V * d) / 1e8:.1f}억 개")    # 약 6.7억 (단순화한 예시)</code></pre>`
};
