/* 2-3 학습률과 배치 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-2-3'] = {
  goals: [
    '[[학습률]]이 너무 작거나 클 때 손실 곡선이 어떻게 달라지는지 직접 보고 설명할 수 있다.',
    '배치와 에폭이 무엇인지 말하고, 배치 크기에 따라 한 에폭의 걸음 수를 셀 수 있다.',
    '배치 크기가 다른 두 실행을 비교할 때 무엇을 똑같이 맞춰야 하는지 안다.'
  ],
  story: {
    html: `<p>수학 문제집을 푸는 두 친구가 있어요. 민서는 <b>한 문제 풀 때마다</b> 답을 확인하고 풀이 습관을 고쳐요. 도윤이는 <b>한 단원을 다 푼 뒤</b> 한꺼번에 채점하고 고쳐요.</p>
    <p style="margin:0">민서는 자주 고치지만, 문제 하나에 휘둘려 엉뚱하게 고칠 때도 있어요. 도윤이는 고치는 방향이 정확하지만 자주 고치지 못해요. 기계도 똑같은 고민을 해요. <b>몇 문제씩 보고 고칠까?</b> 그리고 <b>한 번에 얼마나 크게 고칠까?</b></p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#dfe6ff"/><rect x="18" y="52" width="62" height="80" rx="6" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M28 70h40M28 84h32M28 98h40" stroke="#c4cbe0" stroke-width="5" stroke-linecap="round"/><path d="M38 116l8 8 16-18" stroke="#0a8a55" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${126 + i * 5}" y="${30 + i * 7}" width="62" height="80" rx="6" fill="#fff" stroke="#14171f" stroke-width="3"/>`).join('')}<path d="M156 96h40M156 110h32" stroke="#c4cbe0" stroke-width="5" stroke-linecap="round"/><path d="M164 130l8 8 16-18" stroke="#0a8a55" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="49" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#14171f">1개씩</text><text x="167" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#14171f">한 단원씩</text></svg>`
  },
  concept: [
    { h: '보폭 정하기', html: `<p>지난 레슨에서 공을 굴려 봤죠. 이제 진짜 문제에 써 볼 차례예요. 2-1의 13명 자료에 맞는 직선을, 손 대신 [[경사하강법]]으로 찾는 거예요.</p>
      <p>규칙은 그대로예요. 기울기와 절편, 두 [[파라미터]]를 각각 "지금 − [[학습률]] × [[기울기]]"로 고쳐요. 학습률이 너무 작으면 한참 걸리고, 너무 크면 골짜기를 넘어 튕겨 나가요. 실제 학습에서는 이 숫자 하나를 고르는 데도 여러 번 시험해 봐요.</p>` },
    { h: '배치: 여러 문제를 한 번에', html: `<p>고칠 방향(기울기)은 자료를 보고 계산해요. 이때 자료를 <b>몇 개씩 묶어서</b> 볼지 정해야 해요. 이 묶음을 <b>배치</b>(batch)라고 하고, 묶음에 든 자료 수를 <b>배치 크기</b>라고 해요.</p>
      <ul><li><b>배치 1</b>: 자료 하나를 보고 바로 한 걸음. 13개면 13걸음.</li><li><b>배치 4</b>: 4개의 기울기를 평균 내서 한 걸음. 13개면 4 + 4 + 4 + 1로 4걸음.</li><li><b>배치 13</b>: 전부 다 보고 한 걸음. 13개면 딱 1걸음.</li></ul>
      <p>자료 전체를 한 바퀴 다 보는 것을 <b>에폭</b>(epoch)이라고 해요. "3에폭 학습했다"는 같은 자료를 세 바퀴 돌았다는 뜻이에요.</p>` }
  ],
  lab: {
    title: '배치와 보폭 바꿔 가며 직선 맞추기', sub: '2-1과 같은 13명 자료 · 단순화한 예시',
    predict: { q: '배치 크기를 1(한 번에 자료 1개)로 하면 손실 곡선은 어떤 모양일까요?', o: ['매끄럽게 쭉 내려간다', '오르락내리락 흔들리며 내려간다', '전혀 내려가지 않는다'] },
    observe: `<b>배치 1</b>은 한 에폭에 13걸음이나 가서 처음엔 빨리 내려가지만, 곡선이 <b>들쭉날쭉</b>해요. 자료 하나만 보고 방향을 정하니 자료마다 방향이 달라지거든요. <b>13개 전부</b>는 한 에폭에 한 걸음뿐이라 걸음 수로는 느리지만 곡선이 <b>매끄러워요</b>. 방향이 정확해서 더 큰 [[학습률]](0.1)도 견뎌요. 같은 0.1을 배치 1에 쓰면 크게 흔들리죠. 가로축을 "본 자료 수"로 바꾸면 비교 기준에 따라 "누가 빠른가"가 달라 보인다는 것도 확인해 보세요.`,
    mount(el, api) {
      const X = [1, 2, 2.5, 3, 4, 4.5, 5, 6, 6.5, 7, 8, 9, 9.5], Y = [33, 43, 39, 49, 50, 58, 57, 62, 71, 69, 78, 82, 90];
      const n = X.length, mx = X.reduce((s, v) => s + v) / n, my = Y.reduce((s, v) => s + v) / n;
      const BA = X.reduce((s, x, i) => s + (x - mx) * (Y[i] - my), 0) / X.reduce((s, x) => s + (x - mx) ** 2, 0), BB = my - BA * mx;
      const mse = (a, b) => X.reduce((s, x, i) => s + (Y[i] - (a * x + b)) ** 2, 0) / n, best = mse(BA, BB);
      // loss contours: MSE(a,b) = best + [da db] H [da db]^T, H = [[E x², E x], [E x, 1]]
      const Ex2 = X.reduce((s, x) => s + x * x, 0) / n, tr = Ex2 + 1, det = Ex2 - mx * mx, dsc = Math.sqrt(tr * tr / 4 - det), l1 = tr / 2 + dsc, l2 = tr / 2 - dsc;
      const vn = Math.hypot(mx, l1 - Ex2), e1 = [mx / vn, (l1 - Ex2) / vn], e2 = [-e1[1], e1[0]];
      const MAXE = 30, red = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const mul = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      el.innerHTML = `<div class="labgrid"><div>
        <div class="fig plot" id="p23" style="min-height:270px"><svg role="img" aria-label="자료와 지금 직선, 또는 파라미터 지도"></svg></div>
        <div class="row" style="margin:10px 0"><button id="vw23" aria-pressed="false">파라미터 지도 보기</button><button id="xm23" aria-pressed="false">가로축: 걸음 수</button></div>
        <div class="fig plot" id="q23" style="min-height:200px"><svg role="img" aria-label="걸음에 따른 손실 곡선"></svg></div></div>
        <div class="ctrls">
          <div class="row" style="gap:20px"><div><div class="bigl">에폭</div><div class="big" id="ep23">0</div></div><div><div class="bigl">걸음 수</div><div class="big" id="sn23">0</div></div><div><div class="bigl">손실</div><div class="big" id="ls23">-</div></div></div>
          <div id="ms23" class="small" aria-live="polite" style="min-height:3em;font-weight:600"></div>
          <div class="ctl"><label for="lr23">학습률 <output id="lro23"></output></label><input type="range" id="lr23" min="0.005" max="0.2" step="0.005" value="0.05"></div>
          <div><div class="small" style="font-weight:600;color:var(--ink);margin-bottom:6px" id="bl23">배치 크기 (한 걸음에 보는 자료 수)</div><div class="row" role="group" aria-labelledby="bl23" id="bs23"><button data-b="1">1개씩</button><button data-b="4">4개씩</button><button data-b="13">13개 전부</button></div></div>
          <div class="row"><button class="btn pri" id="r1_23" data-k="1">1 에폭</button><button id="r10_23" data-k="10">10 에폭</button><button id="z23">처음으로</button></div>
          <div><div class="small" style="margin-bottom:6px">추천 비교</div><div class="row" id="pr23"><button data-b="1" data-l="0.02">1개씩 · 0.02</button><button data-b="13" data-l="0.1">전부 · 0.1</button><button data-b="13" data-l="0.2">전부 · 0.2</button></div></div>
        </div></div>`;
      const box = el.querySelector('#p23'), svg = box.querySelector('svg'), box2 = el.querySelector('#q23'), svg2 = box2.querySelector('svg'), LR = el.querySelector('#lr23');
      let B = 4, a, c, hist, items, path, epoch, order, pos, rand, cur = [], dead, timer = null, runBtn = null, ghosts = [], runB = 4, runL = 0.05, pview = false, byItems = false, touched = false;
      const reset = () => { a = 0; c = 50; hist = [mse(0, 50)]; items = [0]; path = [[0, 50]]; epoch = 0; order = []; pos = 0; rand = mul(7); cur = []; dead = false; };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      // one step: c is the predicted score at 5 hours (b = c − 5a); centring x keeps the two directions balanced
      const step = () => {
        if (pos >= order.length) { order = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } pos = 0; }
        const S = order.slice(pos, pos + B); pos += S.length;
        let ga = 0, gc = 0;
        S.forEach(i => { const r = a * (X[i] - 5) + c - Y[i]; ga += 2 * r * (X[i] - 5) / S.length; gc += 2 * r / S.length; });
        a -= +LR.value * ga; c -= +LR.value * gc;
        const L = mse(a, c - 5 * a);
        hist.push(L); items.push(items[items.length - 1] + S.length); path.push([a, c - 5 * a]); cur = S;
        if (pos >= n) epoch++;
        if (!isFinite(L) || L > 1e6) dead = true;
      };
      const fmt = v => !isFinite(v) || v > 99999 ? '폭발' : v < 100 ? v.toFixed(1) : Math.round(v).toString();
      const status = () => {
        const s = el.querySelector('#ms23'), L = hist[hist.length - 1];
        if (dead) return s.textContent = '손실이 폭발했어요! 학습률이 너무 커서 골짜기 밖으로 튕겨 나갔어요.';
        if (hist.length === 1) return s.textContent = '"1 에폭"을 눌러 학습을 시작해 보세요.';
        const t = hist.slice(-9); let ups = 0; for (let i = 1; i < t.length; i++) if (t[i] > t[i - 1] * 1.05) ups++;
        const t4 = hist.slice(-4);
        if (t4.length === 4 && t4.every((v, i) => !i || v > t4[i - 1])) return s.textContent = '손실이 걸음마다 오히려 커지고 있어요. 학습률이 너무 커요.';
        if (ups >= 2) return s.textContent = '손실이 오르락내리락해요. 몇 개만 보고 방향을 정하니 걸음마다 방향이 달라요.';
        if (L - best < 0.5) return s.textContent = '거의 가장 좋은 직선(손실 ' + best.toFixed(1) + ')에 도착했어요!';
        if (epoch >= MAXE) return s.textContent = '최대 ' + MAXE + '에폭까지 했어요. "처음으로"를 눌러 다시 해 보세요.';
        s.textContent = '손실이 줄어드는 중이에요. (가장 낮은 손실: ' + best.toFixed(1) + ')';
      };
      const drawTop = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        let g = '', d = '';
        if (!pview) {
          const L = 44, R = 14, T = 14, Bm = 38, sx = x => L + x / 10 * (W - L - R), sy = y => T + (1 - y / 100) * (H - T - Bm);
          for (let y = 0; y <= 100; y += 20) g += `<line x1="${L}" x2="${W - R}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(y) + 5}" text-anchor="end" font-size="13" fill="var(--ink2)">${y}</text>`;
          for (let x = 0; x <= 10; x += W < 520 ? 5 : 2) g += `<text x="${sx(x)}" y="${H - Bm + 20}" text-anchor="middle" font-size="13" fill="var(--ink2)">${x}</text>`;
          g += `<text x="${W - R}" y="${H - 4}" text-anchor="end" font-size="13" fill="var(--ink2)">공부 시간(시간) →</text><text x="${L + 6}" y="${T + 14}" font-size="13" fill="var(--ink2)">점수</text>`;
          const k0 = Math.max(0, path.length - 10);
          for (let k = k0; k < path.length - 1; k++) { const p = path[k]; if (isFinite(p[0]) && Math.abs(p[0]) < 1e4) d += `<line x1="${sx(0)}" y1="${sy(p[1])}" x2="${sx(10)}" y2="${sy(p[0] * 10 + p[1])}" stroke="var(--blue)" stroke-width="2" opacity="${(0.08 + 0.3 * (k - k0) / 10).toFixed(2)}"/>`; }
          const p = path[path.length - 1];
          if (isFinite(p[0]) && Math.abs(p[0]) < 1e4) d += `<line x1="${sx(0)}" y1="${sy(p[1])}" x2="${sx(10)}" y2="${sy(p[0] * 10 + p[1])}" stroke="var(--blue)" stroke-width="4" stroke-linecap="round"/>`;
          X.forEach((x, i) => { if (cur.includes(i)) d += `<circle cx="${sx(x)}" cy="${sy(Y[i])}" r="12" fill="none" stroke="var(--yel)" stroke-width="5"/>`; d += `<circle cx="${sx(x)}" cy="${sy(Y[i])}" r="6" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`; });
          svg.innerHTML = g + `<defs><clipPath id="c23"><rect x="${L}" y="${T - 8}" width="${W - L - R + 8}" height="${H - T - Bm + 8}"/></clipPath></defs><g clip-path="url(#c23)">${d}</g>` + (cur.length ? `<text x="${W - R}" y="${T + 14}" text-anchor="end" font-size="13" fill="var(--ink)">노란 테두리 = 이번 배치</text>` : '');
        } else {
          const L = 44, R = 14, T = 14, Bm = 38, A0 = -2, A1 = 12, B1 = 90, sx = v => L + (v - A0) / (A1 - A0) * (W - L - R), sy = v => T + (1 - v / B1) * (H - T - Bm);
          for (let y = 0; y <= B1; y += 30) g += `<line x1="${L}" x2="${W - R}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(y) + 5}" text-anchor="end" font-size="13" fill="var(--ink2)">${y}</text>`;
          for (let x = 0; x <= 12; x += W < 520 ? 6 : 3) g += `<text x="${sx(x)}" y="${H - Bm + 20}" text-anchor="middle" font-size="13" fill="var(--ink2)">${x}</text>`;
          g += `<text x="${W - R}" y="${H - 4}" text-anchor="end" font-size="13" fill="var(--ink2)">기울기 →</text><text x="${L + 6}" y="${T + 14}" font-size="13" fill="var(--ink2)">절편</text>`;
          [4, 16, 50, 150, 400].forEach((k, j) => {
            let s = 'M'; for (let i = 0; i <= 90; i++) { const t = i / 90 * 2 * Math.PI, u = Math.sqrt(k / l1) * Math.cos(t), v = Math.sqrt(k / l2) * Math.sin(t); s += `${sx(BA + u * e1[0] + v * e2[0]).toFixed(1)} ${sy(BB + u * e1[1] + v * e2[1]).toFixed(1)}${i < 90 ? 'L' : 'Z'}`; }
            d += `<path d="${s}" fill="var(--blue)" fill-opacity="${(0.05 + 0.04 * (4 - j)).toFixed(2)}" stroke="var(--blue)" stroke-opacity=".35"/>`;
          });
          d += `<circle cx="${sx(BA)}" cy="${sy(BB)}" r="6" fill="var(--ok)"/><text x="${sx(BA) - 12}" y="${sy(BB) + 26}" text-anchor="end" font-size="13" font-weight="600" fill="var(--ok)">가장 낮은 곳</text>`;
          const ok = path.filter(p => isFinite(p[0]) && Math.abs(p[0]) < 1e4 && Math.abs(p[1]) < 1e4);
          if (ok.length > 1) d += `<path d="M${ok.map(p => sx(p[0]).toFixed(1) + ' ' + sy(p[1]).toFixed(1)).join('L')}" fill="none" stroke="var(--cor)" stroke-width="2" stroke-linejoin="round"/>`;
          ok.slice(-40).forEach(p => d += `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="2.5" fill="var(--cor)"/>`);
          const p = ok[ok.length - 1]; if (p) d += `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="8" fill="var(--yel)" stroke="var(--ink)" stroke-width="2.5"/>`;
          svg.innerHTML = g + `<defs><clipPath id="c23"><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - Bm}"/></clipPath></defs><g clip-path="url(#c23)">${d}</g>`;
        }
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      };
      const drawLoss = () => {
        const W = box2.clientWidth, H = box2.clientHeight; if (!W) return;
        const L = 44, R = 14, T = 26, Bm = 34, lo = 5, hi = 1000, runs = [...ghosts.slice().reverse(), { hist, items, B: runB, lr: runL, me: 1 }];
        const xs = r => byItems ? r.items : r.hist.map((v, i) => i);
        const xMax = Math.max(10, ...runs.map(r => { const v = xs(r); return v[v.length - 1]; }));
        const sx = v => L + v / xMax * (W - L - R), sy = v => T + (1 - (Math.log10(Math.min(hi, Math.max(lo, v))) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo))) * (H - T - Bm);
        let g = '';
        [10, 30, 100, 300, 1000].forEach(v => g += `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(v) + 5}" text-anchor="end" font-size="12" fill="var(--ink2)">${v}</text>`);
        g += `<line x1="${L}" x2="${W - R}" y1="${sy(best)}" y2="${sy(best)}" stroke="var(--ok)" stroke-dasharray="5 4"/><text x="${L + 4}" y="${sy(best) - 5}" font-size="12" fill="var(--ok)">가장 낮은 손실 ${best.toFixed(1)}</text>`;
        const dx = xMax > 200 ? 100 : xMax > 80 ? 40 : xMax > 30 ? 10 : 5;
        for (let v = 0; v <= xMax; v += dx) g += `<text x="${sx(v)}" y="${H - Bm + 18}" text-anchor="middle" font-size="12" fill="var(--ink2)">${v}</text>`;
        g += `<text x="${W - R}" y="${H - 2}" text-anchor="end" font-size="12" fill="var(--ink2)">${byItems ? '본 자료 수' : '걸음 수'} →</text><text x="${L}" y="${T - 10}" font-size="12" fill="var(--ink2)">손실 (로그 눈금)</text>`;
        let leg = '';
        runs.forEach((r, k) => {
          const v = xs(r), col = r.me ? 'var(--cor)' : 'var(--ink2)';
          g += `<path d="M${r.hist.map((h, i) => sx(v[i]).toFixed(1) + ' ' + sy(isFinite(h) ? h : hi).toFixed(1)).join('L')}" fill="none" stroke="${col}" stroke-width="${r.me ? 2.5 : 1.8}" opacity="${r.me ? 1 : 0.5}" stroke-linejoin="round"/>`;
          leg += `<tspan x="${W - R}" dy="${k ? 15 : 0}" fill="${col}">${r.me ? '지금' : '이전'}: 배치 ${r.B} · ${r.lr.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}</tspan>`;
        });
        g += `<text x="${W - R}" y="${T - 10}" text-anchor="end" font-size="12" font-weight="600">${leg}</text>`;
        svg2.setAttribute('viewBox', `0 0 ${W} ${H}`); svg2.innerHTML = g;
      };
      const draw = () => {
        drawTop(); drawLoss();
        el.querySelector('#ep23').textContent = epoch; el.querySelector('#sn23').textContent = hist.length - 1;
        el.querySelector('#ls23').textContent = fmt(hist[hist.length - 1]);
        el.querySelector('#lro23').textContent = (+LR.value).toFixed(3);
        el.querySelectorAll('#bs23 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.b === B));
        el.querySelectorAll('#bs23 button').forEach(b => { const on = +b.dataset.b === B; b.style.borderColor = on ? 'var(--c)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--c) 12%,var(--bg))' : ''; });
        status();
      };
      const stop = () => { clearTimeout(timer); timer = null; if (runBtn) { runBtn.textContent = runBtn.dataset.k + ' 에폭'; runBtn = null; } };
      // runB/runL: settings of the run that produced the current curve, so ghost labels stay true after the slider moves
      const newRun = () => { stop(); if (hist.length > 1) { ghosts.unshift({ hist, items, B: runB, lr: runL }); ghosts = ghosts.slice(0, 2); } reset(); runB = B; runL = +LR.value; draw(); };
      const run = btn => {
        touch();
        if (timer) { const same = runBtn === btn; stop(); if (same) return; }
        if (dead || epoch >= MAXE) return draw();
        const target = Math.min(MAXE, epoch + +btn.dataset.k), delay = Math.max(16, 360 / Math.ceil(n / B));
        if (red) { while (epoch < target && !dead) step(); cur = []; return draw(); }
        runBtn = btn; btn.textContent = '멈추기';
        const tick = () => { if (!el.isConnected) return stop(); step(); if (epoch >= target || dead) { stop(); cur = []; } else timer = setTimeout(tick, delay); draw(); };
        timer = setTimeout(tick, 0);
      };
      reset(); runB = B; runL = +LR.value;
      el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => run(b)));
      el.querySelector('#z23').addEventListener('click', () => { touch(); newRun(); });
      LR.addEventListener('input', () => { touch(); newRun(); });
      el.querySelectorAll('#bs23 button').forEach(b => b.addEventListener('click', () => { touch(); B = +b.dataset.b; newRun(); }));
      el.querySelectorAll('#pr23 button').forEach(b => b.addEventListener('click', () => { touch(); B = +b.dataset.b; LR.value = b.dataset.l; newRun(); }));
      el.querySelector('#vw23').addEventListener('click', e => { pview = !pview; e.currentTarget.textContent = pview ? '직선 보기' : '파라미터 지도 보기'; e.currentTarget.setAttribute('aria-pressed', pview); touch(); drawTop(); });
      el.querySelector('#xm23').addEventListener('click', e => { byItems = !byItems; e.currentTarget.textContent = byItems ? '가로축: 본 자료 수' : '가로축: 걸음 수'; e.currentTarget.setAttribute('aria-pressed', byItems); touch(); drawLoss(); });
      api.ro(box, draw); api.ro(box2, drawLoss);
    }
  },
  concept2: [
    { h: '잡음과 속도: 무엇을 기준으로 빠른가', html: `<p>작은 배치는 걸음이 많고 흔들려요. 큰 배치는 걸음이 적지만 방향이 정확해요. 어느 쪽이 "빠른지"는 무엇을 기준으로 재느냐에 달려 있어요.</p>
      <div class="scroll"><table><thead><tr><th>기준</th><th>배치 1</th><th>배치 13</th></tr></thead><tbody>
      <tr><td>한 에폭의 걸음 수</td><td>13걸음</td><td>1걸음</td></tr>
      <tr><td>걸음 하나의 방향</td><td>들쭉날쭉</td><td>정확</td></tr>
      <tr><td>견딜 수 있는 학습률</td><td>작아야 함</td><td>더 커도 됨</td></tr>
      <tr><td>GPU에서 걸음 하나의 시간</td><td>짧음</td><td>더 길지만, 13개를 한꺼번에 계산</td></tr></tbody></table></div>
      <p style="margin-top:12px">실제 LLM 학습은 상황에 따라 배치 8부터 수천까지 써요. 우리 팀의 미세조정은 배치 8이었어요. GPU는 여러 자료를 동시에 계산하는 데 강해서, 적당히 큰 배치가 시간 대비 효율이 좋아요. 흔들림은 조금 남는데, 이 흔들림이 얕은 골짜기를 빠져나오게 돕기도 해요(2-2).</p>
      <p>중요한 건 <b>비교할 때 기준을 맞추는 것</b>이에요. 배치 크기가 다른 두 실행을 "걸음 수"로 비교하면 큰 배치가, "본 자료 수"로 비교하면 작은 배치가 유리해 보일 수 있어요. 비교하려는 것 말고 다른 조건이 함께 달라지는 것을 [[교란]]이라고 해요.</p>` }
  ],
  field: {
    title: '1.3배 빨라졌다? 배치 크기가 달랐어요',
    html: `<p>350억 파라미터 모델을 GPU 2장으로 학습시키면서, 문항을 빈틈없이 이어 붙이는 방법(packing, 5-6에서 배워요)이 얼마나 빠른지 쟀어요. 1초에 처리하는 답 토큰이 <b>91~103개에서 133~136개로</b>, 약 1.3배 빨라 보였어요.</p>
      <p>그런데 다시 보니 이어 붙인 쪽은 한 걸음에 <b>16문항</b>(배치 16), 원래 방식은 한 걸음에 <b>8문항</b>(배치 8)을 처리하고 있었어요. 걸음마다 드는 고정 비용을 더 많은 문항이 나눠 내니, 배치만 키워도 빨라질 수 있어요. 두 효과가 섞여서 1.3배 중 얼마가 이어 붙이기 덕분인지 알 수 없었어요. 게다가 6걸음짜리 짧은 측정은 같은 실행 안에서도 101.7과 136.1로 흔들렸어요.</p>
      <p>그래서 이 속도 이득은 원장에 <b>"미확정"</b>으로 적고, 배치 크기를 똑같이 맞춘 대조 측정을 따로 하기로 했어요. 같은 것끼리만 비교한다, 이게 이 레슨의 실전 교훈이에요.</p>`,
    src: 'L-0265, C-0021 (2026-12-10)'
  },
  quiz: [
    { q: '자료가 13개이고 배치 크기가 4예요. 한 에폭에 몇 걸음을 갈까요?', o: ['3걸음', '4걸음', '13걸음'], a: 1,
      ex: ['4개씩 세 번이면 12개라 1개가 남아요. 남은 1개도 한 걸음이 돼요.', '맞아요. 4 + 4 + 4 + 1로 네 번 묶이니 4걸음이에요.', '13걸음은 배치 크기가 1일 때예요.'] },
    { q: '배치 크기 1로 학습했더니 손실 곡선이 들쭉날쭉해요. 가장 알맞은 이유는?', o: ['컴퓨터가 계산을 잘못해서', '자료 하나만 보고 방향을 정해서, 걸음마다 방향이 달라서', '학습률이 0이라서'], a: 1,
      ex: ['계산은 정확해요. 흔들림은 배치의 성질이에요.', '맞아요. 자료마다 "고칠 방향"이 조금씩 달라요. 여러 개를 평균 내면 방향이 안정돼요.', '학습률이 0이면 아예 움직이지 않아 곡선이 평평해요.'] },
    { q: '새 방법은 배치 16, 원래 방법은 배치 8로 재서 새 방법이 1.3배 빨랐어요. 올바른 결론은?', o: ['새 방법이 1.3배 빠르다', '배치 크기가 달라 아직 모른다. 배치를 맞춰 다시 재야 한다', '원래 방법이 더 빠르다'], a: 1,
      ex: ['배치 크기도 함께 바뀌었어요. 배치만 키워도 빨라질 수 있어서 새 방법 덕분이라고 단정할 수 없어요.', '맞아요. 비교하려는 것 말고 다른 조건(배치 크기)이 함께 달라졌어요. 이것이 교란이에요.', '그렇게 말할 근거도 없어요. 같은 조건으로 다시 재야 알 수 있어요.'] }
  ],
  summary: ['[[학습률]]은 한 걸음의 크기예요. 너무 작으면 느리고, 너무 크면 손실이 폭발해요.', '배치는 한 걸음에 보는 자료 묶음, 에폭은 자료 전체를 한 바퀴 보는 것이에요. 작은 배치는 걸음이 많고 흔들리며, 큰 배치는 걸음이 적고 매끄러워요.', '배치 크기가 다른 실행을 비교하면 [[교란]]이 생겨요. 같은 것끼리 맞춰서 비교해요.'],
  more: `<p style="margin-top:10px">배치 B에 든 자료들의 손실 기울기를 평균 내서 한 걸음 가요.</p>
    <p style="text-align:center;font-size:18px"><code>θ ← θ − η · (1/|B|) · Σ<sub>i∈B</sub> ∇ℓ<sub>i</sub>(θ)</code></p>
    <p>배치를 무작위로 뽑는 이 방식을 확률적 경사하강법(SGD)이라고 불러요. 이 실험은 계산이 안정되도록 공부 시간에서 5를 뺀 값으로 계산해요. 그러면 두 번째 파라미터 c는 "5시간 공부한 학생의 예측 점수"가 되고, 절편은 b = c − 5a로 돌려서 그려요.</p>
    <pre><code>import numpy as np
x = np.array([1, 2, 2.5, 3, 4, 4.5, 5, 6, 6.5, 7, 8, 9, 9.5])
y = np.array([33, 43, 39, 49, 50, 58, 57, 62, 71, 69, 78, 82, 90])
a, c = 0.0, 50.0             # 기울기, 5시간 점수
lr, B = 0.05, 4              # 학습률, 배치 크기
rng = np.random.default_rng(0)
for epoch in range(10):
    idx = rng.permutation(len(x))          # 에폭마다 순서 섞기
    for k in range(0, len(x), B):
        s = idx[k:k + B]                   # 이번 배치
        r = a * (x[s] - 5) + c - y[s]      # 오차
        a -= lr * np.mean(2 * r * (x[s] - 5))
        c -= lr * np.mean(2 * r)
    b = c - 5 * a
    print(epoch + 1, round(a, 2), round(b, 2), round(np.mean((y - (a * x + b)) ** 2), 2))</code></pre>`
};
