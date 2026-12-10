/* 5-2 LoRA: 작은 메모 붙이기 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-5-2'] = {
  goals: [
    '[[LoRA]]가 큰 가중치는 얼려 두고 가는 행렬 두 개(B × A)만 학습한다는 것을 그림으로 설명할 수 있다.',
    '[[랭크]] r에 따라 학습할 숫자의 수와 담을 수 있는 변화가 어떻게 달라지는지 직접 확인한다.',
    '닻([[KL 발산]] 벌점)과 [[QLoRA]]가 각각 무엇을 지키고 무엇을 아끼는지 말할 수 있다.'
  ],
  story: {
    html: `<p>두꺼운 교과서를 새로 고쳐 쓰려면 책 전체를 다시 찍어야 해요. 비싸고 오래 걸리죠. 대신 <b>포스트잇 메모</b>를 몇 장 붙이면 어떨까요? 책은 그대로 두고, 고칠 내용만 메모에 적어 붙이는 거예요.</p>
    <p style="margin:0">메모는 떼어 낼 수도 있고, 과목마다 다른 메모 묶음을 바꿔 붙일 수도 있어요. 거대한 언어 모델을 가르칠 때 쓰는 <b>LoRA</b>가 바로 이 메모예요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#f4f5f7"/><rect x="34" y="22" width="120" height="128" rx="6" fill="#0e1116"/><rect x="42" y="30" width="104" height="112" rx="3" fill="#fff"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M52 ${44 + i * 12}h${70 - (i % 3) * 14}" stroke="#c9ced8" stroke-width="4" stroke-linecap="round"/>`).join('')}<g transform="rotate(-6 150 70)"><rect x="118" y="50" width="62" height="44" rx="3" fill="#3451ff"/><path d="M127 64h40M127 74h30M127 84h36" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/></g><g transform="rotate(5 160 122)"><rect x="132" y="106" width="50" height="34" rx="3" fill="#f5c542"/><path d="M140 118h30M140 127h22" stroke="#0e1116" stroke-width="3" stroke-linecap="round" opacity=".7"/></g></svg>`
  },
  concept: [
    { h: '큰 표는 얼리고, 고칠 몫만 따로', html: `<p>트랜스포머의 층에는 4096 × 4096 같은 커다란 가중치 표([[행렬]])가 잔뜩 있어요. 표 하나에만 숫자가 1,677만 개예요. [[미세조정]]을 할 때 이 숫자를 전부 고치면, 기울기와 학습 기록도 숫자마다 따로 저장해야 해서 메모리가 몇 배로 들어요.</p>
      <p>[[LoRA]]는 원래 표 W는 <b>얼려 두고</b>(고치지 않고), "고칠 몫"만 따로 배워서 더해요. <a href="#l-4-6">4-6</a>의 잔차 연결처럼 "원래 것 + 고칠 몫"이에요.</p>
      <p class="eq">새 가중치 = W(얼림) + B × A(학습)</p>` },
    { h: '가는 행렬 두 개의 곱', html: `<p>고칠 몫도 W와 같은 크기의 큰 표예요. LoRA는 이 표를 <b>세로로 가는 표 B</b>(4096 × r)와 <b>가로로 납작한 표 A</b>(r × 4096)의 곱으로 만들어요. r을 [[랭크]]라고 불러요. 보통 8~64 정도로 작게 잡아요.</p>
      <p>r = 16이면 B와 A의 숫자는 합쳐서 4096 × 16 × 2 = 13만 개예요. 1,677만 개의 <b>0.8%</b>뿐이에요. 이게 되는 이유는, 미세조정으로 생기는 변화가 대개 몇 가지 <b>큰 방향</b>으로 정리되기 때문이에요. 아래에서 직접 확인해 봐요.</p>` }
  ],
  lab: {
    title: '가는 메모 두 장으로 큰 표 고치기', sub: '단순화한 예시 · 16 × 16 고칠 몫을 B × A로 학습',
    predict: { q: '랭크 r을 1에서 8로 올리면, 목표(고칠 몫)와의 차이는 어떻게 될까요?', o: ['r에 비례해서 계속 크게 줄어든다', '처음 몇 단계에서 크게 줄고, 그 뒤로는 조금씩만 준다', '전혀 줄지 않는다'] },
    observe: `r = 1이면 B × A는 <b>한 방향의 줄무늬</b>만 그릴 수 있어서 목표와 꽤 달라요. r = 3이면 목표의 큰 무늬가 거의 다 담겨요. 그 뒤로는 r을 올려도 차이가 <b>조금씩만</b> 줄어요. 남은 건 자잘한 잡음이라, 따라 해 봤자 배울 게 별로 없거든요. 학습할 숫자는 r에 비례해 늘지만(2 × 16 × r), 그래도 전체 256개보다 훨씬 적어요. 또 하나: 학습을 처음 시작할 때 <b>B를 0으로</b> 두기 때문에 B × A = 0이에요. 그래서 LoRA 모델은 <b>원래 모델과 똑같은 상태에서 출발</b>해요.`,
    mount(el, api) {
      const d = 16, rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const R = rng(52), gauss = () => { let u = 0; for (let i = 0; i < 6; i++) u += R(); return (u - 3) * 1.4142; };
      const comps = [[3.0, 1], [2.3, 2], [1.6, 3]];
      const T = Array.from({ length: d }, (_, i) => Array.from({ length: d }, (_, j) => comps.reduce((s, [a, k]) => s + a * Math.sin((i + 0.5) / d * Math.PI * k) * Math.cos((j + 0.5) / d * Math.PI * k * 0.9 + k * 0.4), 0) * 0.25 + 0.05 * gauss()));
      const vmax = Math.max(...T.flat().map(Math.abs)), fro = M => Math.sqrt(M.flat().reduce((s, x) => s + x * x, 0)), nT = fro(T);
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="p52" style="background:var(--bg);border-radius:12px;min-height:300px"><svg role="img" aria-label="세로로 가는 행렬 B와 가로로 납작한 행렬 A의 곱으로 만든 고칠 몫, 그리고 목표 고칠 몫"></svg></div>
          <p class="small" style="margin:6px 4px 0">파랑은 양수, 먹색은 음수, 진할수록 큰 값이에요.</p></div>
        <div class="ctrls">
          <div class="ctl"><label for="r52">랭크 r (메모의 폭) <output id="ro52"></output></label><input type="range" id="r52" min="1" max="8" step="1" value="1"></div>
          <div class="row"><button class="btn pri" id="go52">학습 시작 ▶</button><button id="z52">처음으로 (B = 0)</button></div>
          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">
            <div><div class="bigl">목표와 남은 차이</div><div class="big" id="e52">-</div></div>
            <div><div class="bigl">학습할 숫자</div><div class="big" id="n52">-</div><div class="small" id="ns52"></div></div>
          </div>
          <div class="small" id="st52" aria-live="polite" style="min-height:1.5em;font-weight:600"></div>
          <div style="background:var(--bg);border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.55" id="real52"></div>
        </div></div>`;
      const $ = q => el.querySelector(q), box = $('#p52'), svg = box.querySelector('svg'), RS = $('#r52');
      let r = 1, B, A, step = 0, raf = 0, touched = false;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const init = () => { const Ri = rng(7 + r); B = Array.from({ length: d }, () => Array(r).fill(0)); A = Array.from({ length: r }, () => Array.from({ length: d }, () => (Ri() * 2 - 1) * 0.3)); step = 0; };
      const prod = () => Array.from({ length: d }, (_, i) => Array.from({ length: d }, (_, j) => { let s = 0; for (let q = 0; q < r; q++) s += B[i][q] * A[q][j]; return s; }));
      const gd = n => { const lr = 0.06; for (let k = 0; k < n; k++) { const P = prod(), E = P.map((row, i) => row.map((x, j) => x - T[i][j]));
        const dB = B.map((row, i) => row.map((_, q) => E[i].reduce((s, e, j) => s + e * A[q][j], 0))), dA = A.map((row, q) => row.map((_, j) => E.reduce((s, er, i) => s + er[j] * B[i][q], 0)));
        for (let i = 0; i < d; i++) for (let q = 0; q < r; q++) B[i][q] -= lr * dB[i][q];
        for (let q = 0; q < r; q++) for (let j = 0; j < d; j++) A[q][j] -= lr * dA[q][j]; step++; } };
      const fill = v => { const a = Math.min(88, Math.abs(v) / vmax * 88); return `color-mix(in srgb,${v >= 0 ? 'var(--blue)' : 'var(--ink)'} ${a.toFixed(0)}%,var(--bg2))`; };
      const grid = (M, x0, y0, c, rows, cols) => { let s = ''; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) s += `<rect x="${(x0 + j * c).toFixed(1)}" y="${(y0 + i * c).toFixed(1)}" width="${(c - 1).toFixed(1)}" height="${(c - 1).toFixed(1)}" rx="1.5" fill="${fill(M[i][j])}"/>`; return s; };
      const draw = () => {
        const W = box.clientWidth; if (!W) return;
        const P = prod(), wide = W >= 540, txt = (x, y, t, a = 'start', w = 600, c = 'var(--ink2)') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="13" font-weight="${w}" fill="${c}">${t}</text>`;
        let g = '', H;
        // B(d×r) | A(r×d) 위, BA(d×d) 가운데
        const c = wide ? Math.min(15, (W - 70) / 41) : Math.min(14, (W - 34) / 24.5), ox = 12, rx = ox + 8 * c + 12, ay = 26, by = ay + 8 * c + 12;
        g += grid(B, rx - 12 - r * c, by, c, d, r) + grid(A, rx, by - 12 - r * c, c, r, d) + grid(P, rx, by, c, d, d);
        g += txt(rx - 12 - r * c, by - 8, 'B', 'start', 700, 'var(--ink)') + txt(rx + d * c, by - 18 - r * c, `A (${r} × ${d})`, 'end', 600) + txt(rx - 14 - r * c, by + d * c + 18, `B (${d} × ${r})`, 'start', 600);
        g += txt(rx + d * c / 2, by + d * c + 18, '고칠 몫 = B × A', 'middle', 700, 'var(--ink)');
        if (wide) { const tx = rx + d * c + 30; g += grid(T, tx, by, c, d, d) + txt(tx + d * c / 2, by + d * c + 18, '목표 고칠 몫', 'middle', 700, 'var(--ink)'); H = by + d * c + 30; }
        else { const c2 = c * 0.62, tx = rx + (d * c - d * c2) / 2, ty = by + d * c + 40; g += grid(T, tx, ty, c2, d, d) + txt(tx + d * c2 / 2, ty + d * c2 + 18, '목표 고칠 몫 (비교용)', 'middle', 700, 'var(--ink)'); H = ty + d * c2 + 30; }
        H = Math.ceil(H); if (Math.abs(box.clientHeight - H) > 1) requestAnimationFrame(() => { box.style.height = H + 'px'; });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
        const err = fro(P.map((row, i) => row.map((x, j) => x - T[i][j]))) / nT;
        $('#e52').textContent = Math.round(err * 100) + '%'; $('#ro52').textContent = 'r = ' + r;
        $('#n52').textContent = 2 * d * r; $('#ns52').textContent = `전체 ${d * d}개의 ${Math.round(2 * d * r / (d * d) * 100)}%`;
        $('#st52').textContent = step === 0 ? 'B가 0이라 B × A = 0: 원래 모델과 똑같은 상태예요.' : `학습 ${step}걸음 · 경사하강법으로 B와 A만 고치는 중`;
        const big = 4096, lp = 2 * big * r;
        $('#real52').innerHTML = `<b>실제 크기로 보면</b><br>4096 × 4096 표 하나: 1,677만 개<br>r = ${r}인 LoRA: ${(lp / 1e4).toFixed(1).replace(/\.0$/, '')}만 개 (${(lp / big / big * 100).toFixed(2)}%)<br>우리 팀이 쓰는 r = 16: 13.1만 개 (0.78%)`;
      };
      const stop = () => { cancelAnimationFrame(raf); raf = 0; $('#go52').textContent = '학습 시작 ▶'; };
      const run = () => {
        stop(); if (step >= 600) init(); touch();
        if (reduce) { gd(600 - step); draw(); return; }
        $('#go52').textContent = '멈추기';
        const f = () => { if (!el.isConnected) return stop(); gd(12); draw(); if (step < 600) raf = requestAnimationFrame(f); else stop(); };
        raf = requestAnimationFrame(f);
      };
      $('#go52').addEventListener('click', () => { if (raf) { stop(); return; } run(); });
      $('#z52').addEventListener('click', () => { stop(); init(); draw(); touch(); });
      RS.addEventListener('input', () => { r = +RS.value; init(); draw(); run(); });
      init(); api.ro(box, draw);
    }
  },
  concept2: [
    { h: 'QLoRA: 본체는 4비트로, 메모는 16비트로', html: `<p>LoRA로 학습할 숫자는 줄였지만, 얼려 둔 본체도 GPU 메모리에 올라가 있어야 계산을 해요. 350억 파라미터 모델은 숫자 하나에 16비트(2바이트)면 본체만 <b>약 70GB</b>예요. 16GB GPU에는 어림없죠.</p>
      <p>[[QLoRA]]는 얼려 둔 본체를 <b>4비트</b>로 줄여 저장해요(다음 레슨 <a href="#l-5-3">5-3 양자화</a>). 그러면 본체가 약 18GB로 줄어 16GB GPU 2장에 나눠 올릴 수 있어요. 계산할 때만 잠깐 16비트로 풀어 쓰고, 학습하는 B와 A는 16비트 그대로 둬요. 메모리를 정확히 계산하는 법은 <a href="#l-5-4">5-4</a>에서 배워요.</p>
      <p class="eq">QLoRA = 4비트로 줄인 본체(얼림) + 16비트 LoRA 메모(학습)</p>` },
    { h: '닻 내리기: 원래 능력을 지키는 벌점', html: `<p>새 자료만 열심히 맞히다 보면 모델이 엉뚱한 지름길을 배우기도 해요. 예를 들어 규정 문서로 공부시켰더니, 날씨를 물어도 "규정상…"으로 답하기 시작하는 식이에요. 원래 잘하던 일을 잊는 거예요.</p>
      <p>그래서 학습 중에 <b>원래 모델의 답 분포</b>와 지금 모델의 답 분포가 얼마나 다른지 재서, 손실에 벌점으로 더해요. 두 분포의 다른 정도를 재는 값이 [[KL 발산]]이에요. 같으면 0, 다를수록 커져요. 배가 떠내려가지 않게 내리는 <b>닻</b>과 같아서, 우리 팀은 이걸 닻이라고 불러요.</p>
      <p class="eq">전체 손실 = 새 자료 손실 + 닻 세기 × KL(지금 모델 ‖ 원래 모델)</p>` }
  ],
  lab2: {
    title: '닻 세기 조절하기', sub: '단순화한 예시 · 파라미터 2개짜리 장난감 모델',
    lead: '모델이 규정 문서를 공부해요. 정답에 다가가는 길은 두 갈래예요. 가로는 <b>새 사실을 배우는 방향</b>, 세로는 <b>말투 전체가 바뀌는 방향</b>이에요. 둘 다 새 자료 손실을 줄이지만, 세로로 가면 일반 질문의 답도 바뀌어요. 닻 세기를 바꾸고 학습시켜 보세요.',
    observe: `닻이 <b>없으면</b> 모델은 두 길을 똑같이 써서, 날씨를 물어도 "규정상…"이 가장 높은 답이 돼요. 원래 능력을 잃은 거예요. 닻을 <b>조금만</b>(0.3~1) 내려도 학습은 가로(새 사실) 방향으로 휘어지고, 새 자료 정답률은 거의 그대로인데 KL은 수십 분의 1로 작아져요. 닻이 <b>너무 세면</b>(10) 새 자료도 덜 배워요. 실제 학습에서는 닻 값이 0.004~0.009로 작게 유지됐어요(아래 현장 노하우).`,
    mount(el, api) {
      const TOK = ['좋아요', '맑아요', '흐려요', '규정상', '제3조에'], l0 = [1.6, 1.3, 0.7, -1.2, -1.6], dl = [-0.8, -0.6, -0.4, 2.2, 1.8], LAM = [0, 0.3, 1, 3, 10], K = 0.2;
      const sm = l => { const m = Math.max(...l), e = l.map(x => Math.exp(x - m)), Z = e.reduce((a, b) => a + b); return e.map(x => x / Z); };
      const p0 = sm(l0), gen = (a, b) => sm(l0.map((x, i) => x + (b + K * a) * dl[i]));
      const KL = (a, b) => { const p = gen(a, b); return p.reduce((s, x, i) => s + x * Math.log(x / p0[i]), 0); };
      const acc = (a, b) => 1 / (1 + Math.exp(-(2.2 * a + 2.2 * b - 2.4)));
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="q52" style="height:280px;background:var(--bg);border-radius:12px"><svg role="img" aria-label="두 파라미터 평면 위의 학습 경로와 원래 모델로 이어진 닻"></svg></div>
          <div class="small" style="font-weight:600;margin:14px 0 6px">일반 질문 "오늘 날씨 어때?"에 대한 다음 토큰 확률</div>
          <div id="gb52"></div></div>
        <div class="ctrls">
          <div class="ctl"><label for="lm52">닻 세기 <output id="lmo52"></output></label><input type="range" id="lm52" min="0" max="4" step="1" value="0"></div>
          <div class="row"><button class="btn pri" id="tr52">학습 40걸음 ▶</button><button id="tz52">처음으로</button></div>
          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">
            <div><div class="bigl">새 자료 정답률</div><div class="big" id="ac52">-</div></div>
            <div><div class="bigl">닻 값 (KL)</div><div class="big" id="kl52">-</div></div>
          </div>
          <div class="small" id="ks52" aria-live="polite" style="font-weight:600;min-height:3em"></div>
        </div></div>`;
      const $ = q => el.querySelector(q), box = $('#q52'), svg = box.querySelector('svg'), LS = $('#lm52');
      let a = 0, b = 0, path = [[0, 0]], raf = 0, touched = false;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const lam = () => LAM[+LS.value];
      const one = () => { const L = lam(), lr = 0.35 / (1 + 0.5 * L), h = 1e-4, f = (x, y) => -Math.log(acc(x, y)) + L * KL(x, y);
        const ga = (f(a + h, b) - f(a - h, b)) / (2 * h), gb = (f(a, b + h) - f(a, b - h)) / (2 * h); a -= lr * ga; b -= lr * gb; path.push([a, b]); };
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const X0 = -0.5, X1 = 3.0, Y0 = -0.6, Y1 = 2.0, L = 40, Rr = 14, Tt = 14, Bb = 34, sx = x => L + (x - X0) / (X1 - X0) * (W - L - Rr), sy = y => Tt + (1 - (y - Y0) / (Y1 - Y0)) * (H - Tt - Bb);
        let g = `<line x1="${sx(X0)}" x2="${sx(X1)}" y1="${sy(0)}" y2="${sy(0)}" stroke="var(--line)" stroke-width="2"/><line x1="${sx(0)}" x2="${sx(0)}" y1="${sy(Y0)}" y2="${sy(Y1)}" stroke="var(--line)" stroke-width="2"/>`;
        g += `<text x="${W - Rr}" y="${H - 10}" text-anchor="end" font-size="13" fill="var(--ink2)">새 사실 방향 →</text><text x="${sx(0) + 8}" y="${Tt + 12}" font-size="13" fill="var(--ink2)">↑ 말투 전체가 바뀌는 방향</text>`;
        // 정답률 등고선(같은 정답률의 선: a + b = 상수)
        [0.5, 0.9].forEach(p => { const s = (Math.log(p / (1 - p)) + 2.4) / 2.2; g += `<line x1="${sx(s - Y1)}" y1="${sy(Y1)}" x2="${sx(s - Y0)}" y2="${sy(Y0)}" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="3 5" opacity=".55"/><text x="${Math.min(W - 70, sx(s - 1.4)) + 6}" y="${sy(1.4)}" font-size="12" fill="var(--blue)">정답률 ${p * 100}%</text>`; });
        const L2 = lam(); if (L2 > 0) g += `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(a)}" y2="${sy(b)}" stroke="var(--ink)" stroke-width="${1 + Math.sqrt(L2) * 1.4}" opacity=".22" stroke-linecap="round"/>`;
        g += `<polyline points="${path.map(p => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>`;
        g += `<rect x="${sx(0) - 7}" y="${sy(0) - 7}" width="14" height="14" rx="3" fill="var(--ink2)"/><text x="${sx(0) - 10}" y="${sy(0) + 22}" text-anchor="start" font-size="12" fill="var(--ink2)">원래 모델</text>`;
        g += `<circle cx="${sx(a)}" cy="${sy(b)}" r="9" fill="var(--yel)" stroke="var(--ink)" stroke-width="2.5"/>`;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
        const p = gen(a, b), kl = KL(a, b);
        $('#gb52').innerHTML = TOK.map((t, i) => `<div style="display:grid;grid-template-columns:4.4em minmax(0,1fr) 3em;gap:8px;align-items:center;margin:4px 0;font-size:15px"><span>${t}</span><div style="position:relative;height:16px;background:var(--bg3);border-radius:6px;overflow:hidden"><i style="position:absolute;left:0;top:0;bottom:0;width:${p[i] * 100}%;background:${i >= 3 ? 'var(--cor)' : 'var(--blue)'};transition:width .2s"></i><i style="position:absolute;top:0;bottom:0;left:calc(${p0[i] * 100}% - 1px);width:2px;background:var(--ink)"></i></div><b style="text-align:right;font-variant-numeric:tabular-nums">${Math.round(p[i] * 100)}%</b></div>`).join('') + '<p class="small" style="margin:6px 0 0">검은 눈금은 원래 모델의 확률이에요.</p>';
        $('#ac52').textContent = Math.round(acc(a, b) * 100) + '%'; $('#kl52').textContent = kl < 0.001 ? kl.toFixed(4) : kl.toFixed(3);
        $('#lmo52').textContent = L2 === 0 ? '0 (닻 없음)' : String(L2);
        const top = p.indexOf(Math.max(...p));
        $('#ks52').textContent = path.length < 2 ? '아직 학습 전이에요. 원래 모델 그대로예요.' : top >= 3 ? `날씨를 물었는데 "${TOK[top]}"가 1등이에요. 원래 능력을 잊었어요.` : kl < 0.03 ? '새 사실은 배우면서, 일반 질문의 답은 원래 모델과 거의 같아요.' : '일반 질문의 답이 조금씩 흔들리고 있어요.';
      };
      const stop = () => { cancelAnimationFrame(raf); raf = 0; $('#tr52').textContent = '학습 40걸음 ▶'; };
      const reset = () => { stop(); a = 0; b = 0; path = [[0, 0]]; draw(); };
      const train = () => {
        if (raf) return stop(); touch(); if (path.length > 40) { a = 0; b = 0; path = [[0, 0]]; }
        if (reduce) { while (path.length <= 40) one(); draw(); return; }
        $('#tr52').textContent = '멈추기'; let last = 0;
        const f = t => { if (!el.isConnected) return stop(); if (t - last > 55) { last = t; one(); draw(); } if (path.length <= 40) raf = requestAnimationFrame(f); else stop(); };
        raf = requestAnimationFrame(f);
      };
      $('#tr52').addEventListener('click', train);
      $('#tz52').addEventListener('click', () => { reset(); touch(); });
      LS.addEventListener('input', () => { reset(); touch(); });
      api.ro(box, draw);
    }
  },
  field: {
    title: '350억 모델에 0.05%짜리 메모를 붙이고, 닻을 내렸어요',
    html: `<p>우리 팀은 Qwen4-35B-A3B(파라미터 약 350억 개)에 LoRA를 붙여 조직 문서를 공부시켜요. 랭크 r = 16, 붙이는 곳은 어텐션과 공유 전문가 등이에요. 학습하는 숫자는 <b>1,920만 개</b>로 전체의 약 <b>0.05%</b>예요. 나머지는 모두 얼려 둬요.</p>
      <p>모델 본체는 4비트로 줄여(QLoRA) 16GB GPU 2장에 나눠 올렸어요. 문항 3,502개를 3바퀴, 1,314걸음 학습에 <b>약 1시간</b>, 카드당 최대 메모리는 <b>13.9GiB</b>였어요. 같은 방식으로 GPU 1장에서 학습한 기록도 있어요(최대 13.4GB).</p>
      <p>닻도 내렸어요. 원래 모델이 고르는 상위 64개 토큰의 확률을 미리 계산해 두고, 학습 중 KL 벌점을 더했어요. 미리 계산해 둔 덕에 학습 속도도 1.3~1.7배 빨라졌어요. 닻 값은 학습 내내 <b>0.004~0.009</b>로 작게 유지됐어요.</p>`,
    src: 'C-0019, C-0021, C-0022, R-0150, R-0095 (2026-12-10)'
  },
  quiz: [
    { q: '4096 × 4096 가중치 표에 랭크 r = 8인 LoRA를 붙여요. 학습할 숫자는 몇 개일까요?', o: ['4096 × 4096 = 약 1,677만 개', '2 × 4096 × 8 = 65,536개', '8 × 8 = 64개'], a: 1,
      ex: ['그건 원래 표 전체예요. LoRA는 원래 표를 얼려 두고 고치지 않아요.', '맞아요. B(4096 × 8)와 A(8 × 4096)의 숫자를 합친 값이에요. 원래 표의 0.4%예요.', 'r × r 크기의 표는 없어요. B와 A는 한 변이 4096이에요.'] },
    { q: 'LoRA 학습을 처음 시작할 때 B를 0으로 두는 이유는?', o: ['계산을 빠르게 하려고', 'B × A = 0이 되어, 원래 모델과 똑같은 상태에서 출발하려고', '학습이 끝나면 B를 지우려고'], a: 1,
      ex: ['속도와는 상관없어요. 출발 상태의 문제예요.', '맞아요. 새 가중치 = W + 0 = W라서, 학습 전에는 원래 모델과 답이 완전히 같아요.', 'B는 학습으로 채워지고, 학습이 끝나면 A와 함께 저장해 붙여 써요.'] },
    { q: '닻(KL 벌점)을 너무 세게 하면 어떻게 될까요?', o: ['원래 능력은 잘 지키지만, 새 자료를 덜 배운다', '새 자료를 더 빨리 배운다', '아무 차이가 없다'], a: 0,
      ex: ['맞아요. 원래 모델에서 조금도 벗어나지 못해 새 것도 덜 배워요. 그래서 적당한 세기를 실험으로 정해요.', '반대예요. 닻은 움직임을 붙잡는 벌점이라, 세게 할수록 덜 움직여요.', '실험에서 닻이 10일 때 정답률이 눈에 띄게 낮았어요.'] }
  ],
  summary: ['[[LoRA]]는 큰 가중치 W를 얼려 두고, 고칠 몫을 가는 행렬 두 개의 곱 B × A로 배워서 더해요.', '[[랭크]] r이 작아도 변화의 큰 방향은 대부분 담겨요. 학습할 숫자는 원래 표의 1% 안팎이고, B = 0에서 시작해 원래 모델과 같은 상태로 출발해요.', '닻([[KL 발산]] 벌점)은 원래 능력을 지키고, [[QLoRA]]는 본체를 4비트로 줄여 메모리를 아껴요.'],
  more: `<p style="margin-top:10px">입력 x에 대해 LoRA를 붙인 층의 출력은 (α는 크기 조절 상수)</p>
    <p style="text-align:center;font-size:18px"><code>h = W x + (α / r) · B (A x)</code>, &nbsp; B ∈ ℝ<sup>d×r</sup>, A ∈ ℝ<sup>r×k</sup>, &nbsp;B 처음값 = 0</p>
    <p>학습할 숫자는 d·k 대신 r·(d + k)개예요. 닻은 원래 모델의 다음 토큰 분포 p₀와 지금 모델의 분포 p로</p>
    <p style="text-align:center;font-size:18px"><code>KL(p ‖ p₀) = Σ p(t) · log( p(t) / p₀(t) )</code>, &nbsp; <code>손실 = L<sub>새 자료</sub> + λ · KL</code></p>
    <p><b>QLoRA</b>: W를 4비트로 저장해 두고 계산할 때만 잠깐 16비트로 풀어 써요. B와 A는 16비트로 학습해요.</p>
    <pre><code>import torch, torch.nn as nn
class LoRALinear(nn.Module):
    def __init__(self, base: nn.Linear, r=16, alpha=32):
        super().__init__()
        self.base = base.requires_grad_(False)           # W는 얼림
        self.A = nn.Parameter(torch.randn(r, base.in_features) * 0.01)
        self.B = nn.Parameter(torch.zeros(base.out_features, r))   # 0에서 시작
        self.scale = alpha / r
    def forward(self, x):
        return self.base(x) + self.scale * (x @ self.A.T @ self.B.T)

def anchored_loss(task_loss, logp, logp0, lam=1.0):  # logp, logp0: (토큰 수, 어휘) 로그확률
    kl = (logp.exp() * (logp - logp0)).sum(-1).mean()
    return task_loss + lam * kl</code></pre>`
};
