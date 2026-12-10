/* 3-4 신경망 놀이터 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-3-4'] = {
  goals: [
    '신경망이 학습하며 [[결정 경계]]를 옮기고 구부리는 모습을 보고 설명할 수 있다.',
    '층 수, 뉴런 수, 활성화 함수가 경계 모양에 주는 영향을 직접 실험으로 확인한다.',
    '[[학습 곡선]]을 보고 "잘 배우는 중", "모델이 너무 작음", "[[과적합]]"을 구별할 수 있다.'
  ],
  story: {
    html: `<p>운동장에 파란 팀과 주황 팀이 섞여 서 있어요. 분필로 선을 그어 두 팀 구역을 나눠야 해요. 두 팀이 왼쪽과 오른쪽에 모여 있다면 직선 하나로 충분하죠.</p>
    <p style="margin:0">그런데 파란 팀이 <b>가운데 동그랗게</b> 모여 있고 주황 팀이 <b>빙 둘러싸고</b> 있다면요? 직선으로는 안 되고, 동그란 선을 그려야 해요. 오늘은 신경망이 이런 선을 <b>스스로 그려 가는 모습</b>을 직접 지켜봐요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#efe3ff"/><circle cx="110" cy="85" r="44" fill="#eceffd" stroke="#14171f" stroke-width="3" stroke-dasharray="7 5"/>${[[100, 70], [122, 80], [96, 96], [116, 100], [110, 84], [130, 64]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#3451ff"/>`).join('')}${[[40, 40], [60, 140], [180, 46], [176, 128], [30, 98], [196, 92], [110, 22], [110, 152], [150, 150], [70, 28]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#ff8a1f" stroke="#14171f" stroke-width="1.5"/>`).join('')}</svg>`
  },
  concept: [
    { h: '점 분류 학습', html: `<p>평면 위에 파란 점과 주황 점이 흩어져 있어요. 점의 위치 (x, y)를 넣으면 신경망이 −1에서 +1 사이의 숫자를 내요. +쪽이면 "파랑", −쪽이면 "주황"이라고 답하는 거예요.</p>
      <p>평면의 모든 위치에서 신경망의 답을 색으로 칠하면 지도가 돼요. 파란 땅과 주황 땅이 만나는 곳, 즉 답이 0인 곳이 [[결정 경계]]예요. 학습은 이 경계를 옮기고 구부려서 점들을 제대로 나누는 일이에요.</p>
      <p>방법은 지금까지 배운 그대로예요. 점 10개(배치, 2-3)로 손실을 구하고, 역전파(3-3)로 모든 가중치의 책임을 구하고, [[경사하강법]](2-2)으로 한 걸음. 학습 점을 모두 한 번씩 보면 1 [[에폭]]이에요.</p>` },
    { h: '조절 손잡이', html: `<div class="scroll"><table><thead><tr><th>손잡이</th><th>하는 일</th></tr></thead><tbody>
      <tr><td>층 수 · 뉴런 수</td><td>모델의 크기. 클수록 더 복잡한 경계를 그릴 수 있어요(3-2).</td></tr>
      <tr><td>활성화 함수</td><td>경계를 구부리는 재료. "선형"은 활성화 함수가 없는 것과 같아요.</td></tr>
      <tr><td>[[학습률]]</td><td>한 걸음의 크기(2-2). 너무 크면 튀고, 너무 작으면 느려요.</td></tr>
      <tr><td>잡음</td><td>점을 흔들어 섞어요. 실제 자료처럼 틀린 점이 섞이게 돼요.</td></tr></tbody></table></div>
      <p style="margin-top:12px">점의 60%로만 학습하고, 나머지 40%는 [[검증 데이터]]로 숨겨 둬요(2-4). 지도에서 속이 빈 동그라미가 검증 점이에요.</p>` }
  ],
  lab: {
    title: '신경망 놀이터', sub: '브라우저 안에서 진짜로 학습해요 · 자료는 만든 예시',
    predict: { q: '원 모양 자료(가운데 파랑, 둘레 주황)를 뉴런 2개짜리 층 하나로 오래 학습시키면 어떻게 될까요?', o: ['원을 완벽하게 둘러싼다', '경계가 너무 단순해서 일부를 끝내 틀린다', '학습이 아예 시작되지 않는다'] },
    observe: `뉴런 2개로는 직선 두 개를 섞은 모양까지만 그릴 수 있어, 원을 다 둘러싸지 못하고 검증 정확도가 80% 안팎에서 멈춰요. 뉴런을 <b>4개</b>로 늘리면 곧 둘러싸요. <b>나선</b>은 훨씬 어려워서 층 3개, 뉴런 8개, ReLU, 학습률 0.1쯤은 돼야 몇백 에폭 만에 풀려요. 활성화를 <b>선형</b>으로 바꾸면 층을 아무리 쌓아도 경계가 직선 하나뿐이에요. 마지막으로 잡음을 40% 넘게 올리고 큰 신경망으로 오래 돌려 보세요. 경계가 틀린 점까지 따라 구불거리고, 학습 손실은 계속 내려가는데 검증 손실은 바닥을 찍고 올라가요. [[과적합]]이에요.`,
    mount(el, api) {
      const LRS = [0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1], R = 1.3, EPF = 2, MAXE = 5000, NTR = 120;
      const DS = [['circle', '원'], ['xor', 'XOR'], ['spiral', '나선'], ['blobs', '두 덩어리']];
      const AC = [['relu', 'ReLU'], ['tanh', 'tanh'], ['sigmoid', '시그모이드'], ['linear', '선형']];
      const ACT = { relu: [z => z > 0 ? z : 0, (z, a) => z > 0 ? 1 : 0], tanh: [z => Math.tanh(z), (z, a) => 1 - a * a], sigmoid: [z => 1 / (1 + Math.exp(-z)), (z, a) => a * (1 - a)], linear: [z => z, () => 1] };
      const mul = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const gauss = r => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
      // points: [x, y, label ±1]; first NTR train, rest validation
      const gen = (kind, noise) => {
        const r = mul(7), g = gauss(r), P = [], N = 200;
        for (let i = 0; i < N; i++) {
          let x, y, c = i % 2 ? 1 : -1;
          if (kind === 'circle') { const rad = c > 0 ? r() * 0.5 : 0.7 + r() * 0.3, t = r() * 2 * Math.PI; x = rad * Math.cos(t); y = rad * Math.sin(t); }
          else if (kind === 'xor') { x = r() * 2 - 1; y = r() * 2 - 1; x += x > 0 ? 0.05 : -0.05; y += y > 0 ? 0.05 : -0.05; c = x * y > 0 ? 1 : -1; }
          else if (kind === 'spiral') { const u = (i >> 1) / (N / 2), rad = 0.08 + u * 0.9, t = u * 3.2 * Math.PI + (c > 0 ? 0 : Math.PI); x = rad * Math.sin(t); y = rad * Math.cos(t); }
          else { x = c * 0.42 + g() * 0.2; y = c * 0.42 + g() * 0.2; }
          P.push([x + g() * noise * 0.3, y + g() * noise * 0.3, c]);
        }
        for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; }
        return { tr: P.slice(0, NTR), va: P.slice(NTR) };
      };
      // fully connected net: 2 → hidden … → 1 (tanh output), MSE loss, mini-batch SGD
      const makeNet = (nl, nn, act, seed) => {
        const g = gauss(mul(seed)), S = [2, ...Array(nl).fill(nn), 1], L = S.length - 1, W = [], B = [];
        for (let l = 1; l <= L; l++) { const fi = S[l - 1], hid = l < L, sd = act === 'relu' && hid ? Math.sqrt(2 / fi) : Math.sqrt(1 / fi); W.push(Float64Array.from({ length: fi * S[l] }, () => g() * sd)); B.push(new Float64Array(S[l]).fill(act === 'relu' && hid ? 0.1 : 0)); }
        const Z = S.map(n => new Float64Array(n)), A = S.map(n => new Float64Array(n)), D = S.map(n => new Float64Array(n));
        const GW = W.map(w => new Float64Array(w.length)), GB = B.map(b => new Float64Array(b.length)), [f, df] = ACT[act];
        const fwd = (x, y) => {
          A[0][0] = x; A[0][1] = y;
          for (let l = 1; l <= L; l++) { const w = W[l - 1], b = B[l - 1], fi = S[l - 1], a0 = A[l - 1], z = Z[l], a = A[l];
            for (let o = 0; o < S[l]; o++) { let s = b[o]; for (let i = 0; i < fi; i++) s += w[o * fi + i] * a0[i]; z[o] = s; a[o] = l === L ? Math.tanh(s) : f(s); } }
          return A[L][0];
        };
        const step = (P, k0, k1, lr) => {
          GW.forEach(a => a.fill(0)); GB.forEach(a => a.fill(0));
          const n = k1 - k0;
          for (let k = k0; k < k1; k++) {
            const p = P[k], y = fwd(p[0], p[1]);
            D[L][0] = 2 * (y - p[2]) / n * (1 - y * y);
            for (let l = L; l >= 1; l--) { const w = W[l - 1], fi = S[l - 1], a0 = A[l - 1], gw = GW[l - 1], gb = GB[l - 1], d = D[l];
              for (let o = 0; o < S[l]; o++) { gb[o] += d[o]; for (let i = 0; i < fi; i++) gw[o * fi + i] += d[o] * a0[i]; }
              if (l > 1) for (let i = 0; i < fi; i++) { let s = 0; for (let o = 0; o < S[l]; o++) s += w[o * fi + i] * d[o]; D[l - 1][i] = s * df(Z[l - 1][i], A[l - 1][i]); } }
          }
          for (let l = 0; l < L; l++) { const w = W[l], gw = GW[l], b = B[l], gb = GB[l]; for (let k = 0; k < w.length; k++) w[k] -= lr * gw[k]; for (let k = 0; k < b.length; k++) b[k] -= lr * gb[k]; }
        };
        return { fwd, step, S, np: W.reduce((s, w) => s + w.length, 0) + B.reduce((s, b) => s + b.length, 0) };
      };
      const btns = (id, list, lab) => `<div><div class="small" style="font-weight:600;color:var(--ink);margin-bottom:6px" id="${id}l">${lab}</div><div class="row" role="group" aria-labelledby="${id}l" id="${id}">${list.map(d => `<button data-v="${d[0]}" aria-pressed="false" style="padding:0 14px">${d[1]}</button>`).join('')}</div></div>`;
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="mb34" style="background:var(--bg2);border-radius:12px;padding:8px"><canvas id="cv34" role="img" aria-label="결정 경계 지도" style="display:block;margin:0 auto;border-radius:8px"></canvas><span id="pb34" style="position:absolute;visibility:hidden;pointer-events:none">.</span></div>
          <p class="small" style="margin:6px 2px 0"><span style="color:var(--blue);font-weight:700">●</span> 파랑(+1) <span style="color:#d96a00;font-weight:700">●</span> 주황(−1) · 채운 점 = 학습 점, 빈 동그라미 = 검증 점 · 배경색 = 신경망의 답</p>
          <div class="row" style="margin:12px 0"><button class="btn pri" id="pl34" aria-pressed="false">▶ 학습 시작</button><button id="st34">1 에폭</button><button id="rs34">처음부터</button></div>
          <div class="row" style="gap:18px"><div><div class="bigl">에폭</div><div class="big" id="ep34" style="font-size:32px">0</div></div><div><div class="bigl">학습 손실</div><div class="big" id="tl34" style="font-size:32px;color:var(--blue)">-</div></div><div><div class="bigl">검증 손실</div><div class="big" id="vl34" style="font-size:32px;color:var(--cor)">-</div></div><div><div class="bigl">검증 정확도</div><div class="big" id="va34" style="font-size:32px">-</div></div></div>
          <p id="ms34" class="small" aria-live="polite" style="min-height:3em;font-weight:600;color:var(--ink);margin:10px 0"></p>
          <div class="fig plot" id="lc34" style="min-height:190px"><svg role="img" aria-label="에폭에 따른 학습 손실과 검증 손실 곡선"></svg></div>
        </div>
        <div class="ctrls">
          ${btns('ds34', DS, '자료 모양')}
          <div class="ctl"><label for="nz34">잡음 <output id="nzo34"></output></label><input type="range" id="nz34" min="0" max="50" step="5" value="0"></div>
          <div class="ctl"><label for="ly34">은닉층 수 <output id="lyo34"></output></label><input type="range" id="ly34" min="1" max="3" step="1" value="1"></div>
          <div class="ctl"><label for="nn34">층마다 뉴런 수 <output id="nno34"></output></label><input type="range" id="nn34" min="2" max="8" step="1" value="2"></div>
          ${btns('ac34', AC, '활성화 함수')}
          <div class="ctl"><label for="lr34">학습률 <output id="lro34"></output></label><input type="range" id="lr34" min="0" max="6" step="1" value="3"></div>
          <p class="small" id="ar34" style="margin:0"></p>
          <button id="sv34" aria-pressed="true">검증 점 숨기기</button>
          <div><div class="small" style="margin-bottom:6px">추천 도전</div><div class="row" id="pr34"><button data-p="circle,1,4,tanh,3,0">원 · 뉴런 4개</button><button data-p="spiral,3,8,relu,4,0">나선 정복</button><button data-p="xor,3,8,tanh,4,45">과적합 만들기</button></div></div>
        </div></div>`;
      const $ = s => el.querySelector(s), box = $('#mb34'), cv = $('#cv34'), ctx = cv.getContext('2d'), off = document.createElement('canvas'), octx = off.getContext('2d');
      const box2 = $('#lc34'), svg2 = box2.querySelector('svg'), NZ = $('#nz34'), LY = $('#ly34'), NN = $('#nn34'), LR = $('#lr34'), probe = $('#pb34');
      let kind = 'circle', act = 'tanh', data, net, epoch = 0, hist = [], every = 1, running = false, nseed = 1, touched = false, dead = false, showVa = true, res = 40, col = {}, frame = 0;
      const shuf = mul(99), order = [...Array(NTR).keys()];
      const lossAcc = P => { let s = 0, c = 0; for (const p of P) { const y = net.fwd(p[0], p[1]); s += (y - p[2]) ** 2; if ((y > 0 ? 1 : -1) === p[2]) c++; } return [s / P.length, c / P.length]; };
      const record = () => { const [tl] = lossAcc(data.tr), [vl, va] = lossAcc(data.va); if (!isFinite(tl) || !isFinite(vl)) dead = true; hist.push([epoch, tl, vl, va]); if (hist.length > 500) { hist = hist.filter((h, i) => i % 2 === 0 || i === hist.length - 1); every *= 2; } };
      const epochOnce = () => {
        if (dead) return;
        const lr = LRS[+LR.value];
        for (let i = NTR - 1; i > 0; i--) { const j = Math.floor(shuf() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
        const P = order.map(i => data.tr[i]);
        for (let k = 0; k < NTR; k += 10) net.step(P, k, Math.min(NTR, k + 10), lr);
        epoch++;
        if (epoch % every === 0) record();
      };
      const readColors = () => { const get = v => { probe.style.color = v; return (getComputedStyle(probe).color.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number); }; col = { bg: get('var(--bg2)'), blue: get('var(--blue)'), org: [255, 138, 31], ink: get('var(--ink)'), bgc: getComputedStyle(probe).color }; probe.style.color = 'var(--bg)'; col.ring = getComputedStyle(probe).color; };
      const rgb = a => `rgb(${a.map(v => Math.round(v)).join(',')})`;
      const drawMap = () => {
        const Wp = cv.width; if (!Wp || !net) return;
        const img = octx.createImageData(res, res), d = img.data;
        for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
          const y = net.fwd(-R + (i + 0.5) / res * 2 * R, R - (j + 0.5) / res * 2 * R), c = y > 0 ? col.blue : col.org, k = isFinite(y) ? Math.min(1, Math.abs(y)) * 0.6 : 0, o = (j * res + i) * 4;
          d[o] = col.bg[0] + (c[0] - col.bg[0]) * k; d[o + 1] = col.bg[1] + (c[1] - col.bg[1]) * k; d[o + 2] = col.bg[2] + (c[2] - col.bg[2]) * k; d[o + 3] = 255;
        }
        octx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, Wp, Wp);
        const s = v => (v + R) / (2 * R) * Wp, dpr = Wp / parseFloat(cv.style.width), rad = (Wp / dpr < 400 ? 3.6 : 4.2) * dpr;
        ctx.lineWidth = 1.6 * dpr;
        if (showVa) for (const p of data.va) { ctx.beginPath(); ctx.arc(s(p[0]), s(-p[1]), rad, 0, 7); ctx.fillStyle = col.ring; ctx.fill(); ctx.strokeStyle = rgb(p[2] > 0 ? col.blue : [217, 106, 0]); ctx.lineWidth = 2.2 * dpr; ctx.stroke(); }
        for (const p of data.tr) { ctx.beginPath(); ctx.arc(s(p[0]), s(-p[1]), rad, 0, 7); ctx.fillStyle = rgb(p[2] > 0 ? col.blue : col.org); ctx.fill(); ctx.strokeStyle = col.ring; ctx.lineWidth = 1.4 * dpr; ctx.stroke(); }
      };
      const drawCurve = () => {
        const W = box2.clientWidth, H = box2.clientHeight; if (!W) return;
        const L = 40, Rm = 12, T = 24, Bm = 30, last = hist[hist.length - 1], xMax = Math.max(50, last ? last[0] : 0);
        let yMax = Math.min(4, Math.max(1, ...hist.map(h => isFinite(h[2]) ? Math.max(h[1], h[2]) : 4))); yMax = Math.ceil(yMax * 2) / 2;
        const sx = v => L + v / xMax * (W - L - Rm), sy = v => T + (1 - Math.min(v, yMax) / yMax) * (H - T - Bm);
        let g = '';
        [0, yMax / 2, yMax].forEach(v => g += `<line x1="${L}" x2="${W - Rm}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text x="${L - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="12" fill="var(--ink2)">${v}</text>`);
        const dx = [10, 50, 100, 250, 500, 1000, 2500].find(d => xMax / d <= 5) || 2500;
        for (let v = 0; v <= xMax; v += dx) g += `<text x="${sx(v)}" y="${H - Bm + 16}" text-anchor="middle" font-size="12" fill="var(--ink2)">${v}</text>`;
        g += `<text x="${W - Rm}" y="${H - 2}" text-anchor="end" font-size="12" fill="var(--ink2)">에폭 →</text><text x="${L}" y="${T - 9}" font-size="12" font-weight="600"><tspan fill="var(--ink2)">손실 · </tspan><tspan fill="var(--blue)">학습</tspan><tspan fill="var(--ink2)"> · </tspan><tspan fill="var(--cor)">검증</tspan></text>`;
        if (hist.length > 1) [[1, 'var(--blue)'], [2, 'var(--cor)']].forEach(([k, c]) => g += `<path d="M${hist.map(h => sx(h[0]).toFixed(1) + ' ' + sy(isFinite(h[k]) ? h[k] : yMax).toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"/>`);
        svg2.setAttribute('viewBox', `0 0 ${W} ${H}`); svg2.innerHTML = g;
      };
      const say = t => { const m = $('#ms34'); if (m.textContent !== t) m.textContent = t; };
      const diagnose = () => {
        const h = hist[hist.length - 1];
        if (dead) return say('손실이 폭발했어요. 학습률을 낮추고 "처음부터"를 눌러 보세요.');
        if (!epoch) return say('"▶ 학습 시작"을 누르거나 "1 에폭"으로 한 걸음씩 가 보세요.');
        let mi = hist[0]; hist.forEach(x => { if (x[2] < mi[2]) mi = x; });
        if (epoch >= 150 && mi[0] >= 20 && h[1] < hist[0][1] * 0.5 && h[2] > mi[2] * 1.15 + 0.01 && h[1] < h[2] && h[0] - mi[0] > 60) return say(`학습 손실은 내려가는데 검증 손실은 ${mi[0]} 에폭에서 바닥을 찍고 올라가요. 과적합 신호예요.`);
        if (h[3] >= 0.97) return say('검증 점을 거의 다 맞혀요! 경계 모양을 살펴보세요.');
        if (epoch >= 300 && act === 'linear' && kind !== 'blobs') return say('선형은 층을 쌓아도 직선 하나예요. 이 모양은 직선으로 나눌 수 없어요.');
        if (epoch >= 100 && LRS[+LR.value] >= 0.3 && h[1] > 0.3) return say('손실이 높은 곳에서 튀거나 멈춰 있어요. 학습률이 너무 클 수 있어요. 낮춰 보세요.');
        if (epoch >= 400 && h[1] > 0.3) return say('손실이 잘 줄지 않아요. 뉴런이나 층을 늘리거나, 활성화 함수와 학습률을 바꿔 보세요.');
        if (epoch >= MAXE) return say(`최대 ${MAXE} 에폭까지 했어요.`);
        say(running ? '학습 중이에요. 곡선의 긴 추세를 지켜보세요.' : '멈췄어요. 다시 시작하거나 설정을 바꿔 보세요.');
      };
      const stats = () => {
        const h = hist[hist.length - 1], fm = v => isFinite(v) ? v.toFixed(3) : '폭발';
        $('#ep34').textContent = epoch; $('#tl34').textContent = fm(h[1]); $('#vl34').textContent = fm(h[2]); $('#va34').textContent = Math.round(h[3] * 100) + '%';
        cv.setAttribute('aria-label', `결정 경계 지도: ${DS.find(d => d[0] === kind)[1]} 자료, 에폭 ${epoch}, 검증 정확도 ${Math.round(h[3] * 100)}%`);
      };
      const drawAll = () => { if (frame++ % 60 === 0) readColors(); drawMap(); drawCurve(); stats(); diagnose(); };
      const syncPlay = () => { const b = $('#pl34'); b.textContent = running ? '⏸ 멈추기' : '▶ 학습 시작'; b.setAttribute('aria-pressed', running); };
      const loop = () => {
        if (!running || !el.isConnected) { running = false; if (el.isConnected) { syncPlay(); diagnose(); } return; }
        for (let k = 0; k < EPF; k++) epochOnce();
        if (epoch % every) record();
        if (dead || epoch >= MAXE) running = false;
        drawAll(); requestAnimationFrame(loop);
      };
      const ui = () => {
        $('#nzo34').textContent = NZ.value + '%'; $('#lyo34').textContent = LY.value + '개'; $('#nno34').textContent = NN.value + '개'; $('#lro34').textContent = LRS[+LR.value];
        el.querySelectorAll('#ds34 button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === kind));
        el.querySelectorAll('#ac34 button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === act));
        el.querySelectorAll('#ds34 button, #ac34 button').forEach(b => { const on = b.getAttribute('aria-pressed') === 'true'; b.style.borderColor = on ? 'var(--c)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--c) 14%,var(--bg))' : ''; });
        $('#ar34').textContent = `구조: 입력 2 → ${Array(+LY.value).fill(NN.value).join(' → ')} → 출력 1 · 파라미터 ${net.np}개`;
      };
      const resetNet = () => { net = makeNet(+LY.value, +NN.value, act, nseed); epoch = 0; every = 1; hist = []; dead = false; record(); ui(); drawAll(); };
      const newData = () => { data = gen(kind, +NZ.value / 100); resetNet(); };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      $('#pl34').addEventListener('click', () => { touch(); if (running) { running = false; syncPlay(); diagnose(); return; } if (dead || epoch >= MAXE) { nseed++; resetNet(); } running = true; syncPlay(); requestAnimationFrame(loop); });
      $('#st34').addEventListener('click', () => { touch(); running = false; syncPlay(); if (dead) return; epochOnce(); if (epoch % every) record(); drawAll(); });
      $('#rs34').addEventListener('click', () => { touch(); nseed++; resetNet(); });
      el.querySelectorAll('#ds34 button').forEach(b => b.addEventListener('click', () => { touch(); kind = b.dataset.v; newData(); }));
      el.querySelectorAll('#ac34 button').forEach(b => b.addEventListener('click', () => { touch(); act = b.dataset.v; resetNet(); }));
      NZ.addEventListener('input', () => { touch(); newData(); });
      [LY, NN].forEach(s => s.addEventListener('input', () => { touch(); resetNet(); }));
      LR.addEventListener('input', () => { touch(); ui(); });
      $('#sv34').addEventListener('click', e => { showVa = !showVa; e.currentTarget.textContent = showVa ? '검증 점 숨기기' : '검증 점 보이기'; e.currentTarget.setAttribute('aria-pressed', showVa); touch(); drawMap(); });
      el.querySelectorAll('#pr34 button').forEach(b => b.addEventListener('click', () => {
        touch(); const [k, ly, nn, ac, lr, nz] = b.dataset.p.split(',');
        kind = k; LY.value = ly; NN.value = nn; act = ac; LR.value = lr; NZ.value = nz; newData();
        if (!running) { running = true; syncPlay(); requestAnimationFrame(loop); }
      }));
      const resize = () => {
        const w = Math.max(200, Math.min(box.clientWidth - 16, 520)), dpr = Math.min(2, window.devicePixelRatio || 1);
        cv.style.width = cv.style.height = w + 'px'; cv.width = cv.height = Math.round(w * dpr);
        res = w < 400 ? 36 : 48; off.width = off.height = res; readColors(); drawMap();
      };
      readColors(); newData();
      api.ro(box, resize); api.ro(box2, drawCurve);
    }
  },
  concept2: [
    { h: '학습 곡선 읽기', html: `<p>에폭에 따라 손실이 어떻게 변하는지 그린 그래프를 [[학습 곡선]]이라고 해요. 예를 들어 손실이 0 에폭에 1.0, 100 에폭에 0.3, 500 에폭에 0.05라면 곡선은 처음엔 가파르게, 나중엔 천천히 내려가요. 학습 손실과 검증 손실을 <b>함께</b> 그려야 제대로 읽을 수 있어요. 모양별로 뜻이 달라요.</p>
      <div class="scroll"><table><thead><tr><th>곡선 모양</th><th>뜻</th><th>해 볼 것</th></tr></thead><tbody>
      <tr><td>둘 다 내려가서 낮게 멈춤</td><td>잘 배웠어요</td><td>그대로 두기</td></tr>
      <tr><td>둘 다 높은 곳에서 평평</td><td>모델이 너무 작거나 경계를 못 구부려요</td><td>뉴런·층 늘리기, 활성화 함수 바꾸기</td></tr>
      <tr><td>학습은 내려가고 검증은 올라감</td><td>[[과적합]]</td><td>검증 손실이 가장 낮던 때에서 멈추기, 모델 줄이기</td></tr>
      <tr><td>크게 들쭉날쭉하거나 치솟음</td><td>[[학습률]]이 너무 커요</td><td>학습률 낮추기</td></tr>
      <tr><td>아주 천천히 내려감</td><td>학습률이 너무 작아요</td><td>학습률 키우기</td></tr></tbody></table></div>
      <p style="margin-top:12px">곡선은 늘 조금씩 흔들려요. 배치마다 방향이 조금씩 다르기 때문이에요(2-3). 그래서 몇 에폭 사이의 오르내림이 아니라 <b>긴 구간의 추세</b>를 보고 판단해요.</p>` }
  ],
  field: {
    title: '곡선의 몇 점만 보고 결정하지 않아요',
    html: `<p>실제 학습의 숫자도 늘 흔들려요. 2-3에서 본 속도 측정을 떠올려 보세요. 같은 실행 안에서도 측정한 구간에 따라 1초에 처리한 답 토큰이 <b>101.7개</b>와 <b>136.1개</b>로 크게 달랐어요. 그래서 우리 팀은 규칙을 정했어요. <b>6단계처럼 짧은 측정은 흔들림이 크니, 채택 결정은 20단계 이상 잰 값으로 한다.</b></p>
      <p>학습 곡선을 읽을 때도 같아요. 하나 더 있어요. 곡선의 높이는 <b>같은 자료끼리만</b> 비교해요. 350억 파라미터 모델을 같은 설정으로 두 가지 자료에 1,314단계씩 학습했더니 마지막 손실이 1.23과 0.37이었어요. 그런데 낮은 쪽은 답이 짧고 형식이 고정된 자료였을 뿐, 더 잘 배웠다는 근거가 아니었어요. 판단은 따로 평가해서 해요.</p>`,
    src: 'C-0021, L-0265, R-0150 (2026-12-10)'
  },
  quiz: [
    { q: '학습 손실은 계속 내려가는데, 검증 손실은 300 에폭부터 올라가요. 가장 알맞은 판단은?', o: ['아직 덜 배웠으니 계속 학습한다', '과적합이 시작됐다. 검증 손실이 가장 낮던 때에서 멈추거나 모델을 줄인다', '검증 데이터가 잘못 만들어졌다'], a: 1,
      ex: ['학습 손실만 보면 그래 보여요. 하지만 처음 보는 자료(검증)에서는 점점 나빠지고 있어요.', '맞아요. 학습 점의 잡음까지 외우기 시작한 거예요. 실험에서 잡음을 올리고 큰 모델로 돌리면 직접 볼 수 있어요.', '자료를 의심하기 전에 모델이 외우고 있는지부터 봐야 해요. 이 모양은 과적합의 전형이에요.'] },
    { q: '활성화 함수를 "선형"으로 하고 은닉층을 3개 쌓았어요. 원 모양 자료를 나눌 수 있을까요?', o: ['층이 3개니까 나눌 수 있다', '나눌 수 없다. 직선 계산을 여러 번 겹쳐도 직선 하나와 같다', '뉴런을 8개로 늘리면 나눌 수 있다'], a: 1,
      ex: ['층 수가 아니라 활성화 함수가 경계를 구부려요. 선형만 겹치면 아무리 쌓아도 직선이에요.', '맞아요. 곱하고 더하는 계산을 여러 번 해도 결국 한 번 곱하고 더한 것과 같아요. 원을 두르려면 활성화 함수가 필요해요.', '뉴런을 늘려도 선형이면 경계는 여전히 직선 하나예요.'] },
    { q: '설정 A와 B를 5 에폭씩만 돌렸더니 B의 검증 손실이 0.02 낮았어요. 어떻게 해야 할까요?', o: ['B가 낫다고 결정한다', '흔들림 범위일 수 있으니, 같은 자료로 더 길게 돌려 추세를 비교한다', 'A가 낫다고 결정한다'], a: 1,
      ex: ['5 에폭의 작은 차이는 배치 순서 같은 우연으로도 생겨요. 짧은 측정으로 결정하면 속기 쉬워요.', '맞아요. 현장 노하우처럼 짧은 측정은 흔들림이 커요. 충분히 길게, 같은 조건에서 비교해요.', '근거 없이 반대로 결정할 이유도 없어요. 더 길게 재 봐야 해요.'] }
  ],
  summary: ['신경망은 위치마다 −1~+1 사이 답을 내고, 답이 0인 곳이 [[결정 경계]]예요. 층과 뉴런이 많을수록 경계를 더 복잡하게 구부릴 수 있어요.', '활성화 함수가 없으면(선형) 층을 아무리 쌓아도 경계는 직선 하나예요. 굽은 경계는 활성화 함수 덕분이에요.', '[[학습 곡선]]은 학습·검증 손실을 함께, 긴 구간의 추세로 읽어요. 학습만 내려가고 검증이 오르면 [[과적합]]이에요.'],
  more: `<p style="margin-top:10px">층 l마다 입력 a<sub>l−1</sub>에 가중치 행렬을 곱하고 편향을 더한 뒤 활성화 함수 f를 지나요. 마지막 층은 tanh로 −1~+1을 내고, 손실은 평균 제곱 오차예요.</p>
    <p style="text-align:center;font-size:17px"><code>z<sub>l</sub> = W<sub>l</sub> a<sub>l−1</sub> + b<sub>l</sub>,  a<sub>l</sub> = f(z<sub>l</sub>),  L = (1/n) Σ (y − t)²</code></p>
    <p>역전파는 3-3과 같아요. 출력에서 δ = 2(y − t)(1 − y²)/n 으로 시작해, 한 층씩 거꾸로 <code>δ<sub>l−1</sub> = (W<sub>l</sub><sup>T</sup> δ<sub>l</sub>) ⊙ f′(z<sub>l−1</sub>)</code>을 구하고, 가중치의 기울기는 <code>∂L/∂W<sub>l</sub> = δ<sub>l</sub> a<sub>l−1</sub><sup>T</sup></code>예요. 놀이터와 같은 방식(배치 10, 학습 120점 · 검증 80점)으로 XOR 자료를 학습하는 코드예요.</p>
    <pre><code>import numpy as np
rng = np.random.default_rng(0)
X = rng.uniform(-1, 1, (200, 2))
t = np.where(X[:, 0] * X[:, 1] > 0, 1.0, -1.0)     # XOR 자료
Xtr, ttr, Xva, tva = X[:120], t[:120], X[120:], t[120:]

W1 = rng.normal(0, 1 / np.sqrt(2), (2, 8)); b1 = np.zeros(8)
W2 = rng.normal(0, 1 / np.sqrt(8), (8, 1)); b2 = np.zeros(1)
lr = 0.1

def forward(X):
    h = np.tanh(X @ W1 + b1)            # 은닉층 (뉴런 8개)
    y = np.tanh(h @ W2 + b2)[:, 0]      # 출력 −1 ~ +1
    return h, y

for epoch in range(500):
    idx = rng.permutation(len(Xtr))
    for k in range(0, len(Xtr), 10):    # 배치 10
        s = idx[k:k + 10]; xb, tb = Xtr[s], ttr[s]
        h, y = forward(xb)
        d2 = (2 * (y - tb) / len(s) * (1 - y ** 2))[:, None]   # 출력 층의 책임
        d1 = (d2 @ W2.T) * (1 - h ** 2)                        # 한 층 거꾸로
        W2 -= lr * h.T @ d2;  b2 -= lr * d2.sum(0)
        W1 -= lr * xb.T @ d1; b1 -= lr * d1.sum(0)
    if (epoch + 1) % 100 == 0:
        _, ytr = forward(Xtr); _, yva = forward(Xva)
        print(epoch + 1, round(np.mean((ytr - ttr) ** 2), 3),
              round(np.mean((yva - tva) ** 2), 3), np.mean(np.sign(yva) == tva))</code></pre>`
};
