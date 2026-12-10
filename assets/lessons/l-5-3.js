/* 5-3 양자화: 숫자를 가볍게 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-5-3'] = {
  goals: [
    '[[양자화]]가 숫자를 몇 개의 눈금 중 가장 가까운 것으로 반올림해 [[비트]] 수를 줄이는 일임을 설명할 수 있다.',
    '비트 수에 따라 모델 크기와 오차가 어떻게 바뀌는지 계산하고, [[이상치]] 하나가 왜 위험한지 [[블록 양자화]]로 보여 줄 수 있다.',
    '엔진·양자화 방식이 다르면 [[greedy]] 답도 달라질 수 있어, 한 실험 안에서는 섞지 않는다는 원칙을 말할 수 있다.'
  ],
  story: {
    html: `<p>사진을 친구에게 보내면 파일이 작아지면서 화질이 살짝 떨어지죠. 하늘의 부드러운 색 변화가 계단처럼 끊겨 보이기도 해요. <b>쓸 수 있는 색의 수</b>를 줄여서 용량을 아낀 거예요.</p>
    <p style="margin:0">언어 모델도 수십억 개의 숫자로 이루어진 거대한 "사진"이에요. 숫자 하나를 표현하는 칸(비트)을 줄이면 모델이 몇 배나 가벼워져요. 대신 숫자가 조금씩 뭉개져요. 얼마나 줄여도 괜찮을까요?</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#f4f5f7"/><defs><linearGradient id="gq53" x1="0" x2="1"><stop offset="0" stop-color="#0e1116"/><stop offset="1" stop-color="#e9ebef"/></linearGradient></defs><rect x="20" y="28" width="180" height="40" rx="6" fill="url(#gq53)"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${20 + i * 36}" y="98" width="36" height="40" fill="${['#0e1116', '#3b4049', '#727884', '#aab0ba', '#e9ebef'][i]}"/>`).join('')}<rect x="20" y="98" width="180" height="40" rx="6" fill="none"/><text x="110" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#5b6270">16비트: 6만 5천 단계</text><text x="110" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#3451ff">줄이면: 몇 단계뿐</text></svg>`
  },
  concept: [
    { h: '숫자에도 크기가 있어요', html: `<p>컴퓨터는 숫자를 0과 1의 칸, 즉 [[비트]]로 적어요. 칸이 b개면 서로 다른 값을 2<sup>b</sup>개 표현할 수 있어요. 16비트는 65,536가지, 8비트는 256가지, 4비트는 겨우 <b>16가지</b>예요.</p>
      <p>모델 학습은 보통 숫자 하나에 16비트(2바이트)를 써요. 그러면 모델 크기는 이렇게 계산돼요.</p>
      <p class="eq">가중치 크기(바이트) = 파라미터 수 × 비트 수 ÷ 8</p>
      <p>8비트가 1바이트라서 마지막에 8로 나눠요. 예를 들어 80억(8B) 파라미터 모델은 16비트로 16GB, 4비트로는 <b>4GB</b>예요. 같은 모델이 4분의 1로 가벼워져요. 이렇게 숫자를 더 적은 비트로 줄이는 것을 [[양자화]]라고 해요.</p>` },
    { h: '눈금에 맞춰 반올림하기', html: `<p>방법은 자 눈금과 비슷해요. 숫자들의 가장 작은 값과 가장 큰 값 사이를 2<sup>b</sup>개의 눈금으로 똑같이 나누고, 숫자마다 <b>가장 가까운 눈금</b>으로 옮겨요. 그리고 숫자 대신 눈금 번호만 저장해요.</p>
      <p>2비트(눈금 4개)로 −1~1 사이 숫자를 줄여 볼까요? 눈금은 −1, −0.33, 0.33, 1이에요. 0.12는 0.33으로, −0.53은 −0.33으로, 0.98은 1로 옮겨져요. 0.12와 0.33의 차이처럼 <b>반올림 오차</b>가 생겨요. 눈금이 많을수록(비트가 클수록) 오차가 작아요.</p>` }
  ],
  lab: {
    title: '비트 슬라이더', sub: '단순화한 예시 · 가중치 96개와 그림 한 장을 같은 방식으로 줄이기',
    predict: { q: '숫자 96개 중 딱 하나만 아주 큰 값(이상치)이에요. 4비트로 줄이면 어떻게 될까요?', o: ['그 숫자 하나만 조금 틀어진다', '나머지 숫자들까지 크게 뭉개진다', '아무 영향이 없다'] },
    observe: `8비트까지는 원래와 거의 구별이 안 되고, 4비트부터 계단이 보이며, 2~3비트에서는 모양이 크게 뭉개져요. 크기는 비트 수에 정확히 비례해요. 그런데 <b>이상치</b>를 하나 넣으면 4비트인데도 오차가 몇 배로 커져요. 눈금이 이상치까지 덮도록 넓게 벌어져서, 나머지 숫자들이 눈금 2~3개에 몰리거든요. 그림도 점 하나 때문에 전체가 뭉개져요. <b>블록마다 따로 눈금</b>을 잡으면 이상치가 있는 블록만 손해를 보고 나머지는 멀쩡해져요. 실제 4비트 양자화가 숫자 64개 정도씩 블록을 나누는 이유예요.`,
    mount(el, api) {
      const BITS = [2, 3, 4, 6, 8, 16], rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const R = rng(53), gauss = () => { let u = 0; for (let i = 0; i < 6; i++) u += R(); return (u - 3) * 1.4142; };
      const N = 96, OI = 61, W0 = Array.from({ length: N }, (_, i) => 0.55 * Math.sin(i / 7) + 0.3 * Math.sin(i / 2.3 + 1) + 0.06 * gauss());
      const GW = 32, GH = 16, OP = 5 * GW + 22, P0 = Array.from({ length: GW * GH }, (_, k) => { const x = k % GW, y = Math.floor(k / GW); return Math.min(1, Math.max(0, 0.48 + 0.26 * Math.sin(x / 4.2) * Math.cos(y / 3.4) + 0.3 * Math.exp(-((x - 9) ** 2 + (y - 9) ** 2) / 30) - 0.22 * Math.exp(-((x - 24) ** 2 + (y - 11) ** 2) / 22))); });
      const MODELS = [['1B', 1e9], ['8B', 8e9], ['35B', 35e9], ['70B', 70e9]];
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="c53" style="height:230px;background:var(--bg);border-radius:12px"><svg role="img" aria-label="가중치 96개의 원래 값과 양자화한 값"></svg></div>
          <div class="fig" id="g53" style="margin-top:10px;background:var(--bg);border-radius:12px;padding:10px"><svg role="img" aria-label="같은 비트로 줄인 그림" style="position:static;display:block;width:100%;height:auto"></svg></div>
        </div>
        <div class="ctrls">
          <div class="ctl"><label for="b53">숫자 하나당 비트 <output id="bo53"></output></label><input type="range" id="b53" min="0" max="5" step="1" value="5" aria-valuetext="16비트"></div>
          <div class="row"><button id="o53" aria-pressed="false">이상치 하나 넣기</button><button id="k53" aria-pressed="false">블록마다 따로 눈금</button></div>
          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">
            <div><div class="bigl">가중치 평균 오차</div><div class="big" id="e53">-</div></div>
            <div><div class="bigl">크기 (16비트 대비)</div><div class="big" id="s53">-</div></div>
          </div>
          <div class="small" id="n53" aria-live="polite" style="font-weight:600;min-height:3em"></div>
          <div style="background:var(--bg);border-radius:12px;padding:12px 14px">
            <div class="small" style="font-weight:600;margin-bottom:6px">모델 크기 계산기</div>
            <div class="row" id="m53" role="group" aria-label="모델 고르기">${MODELS.map((m, i) => `<button data-m="${i}" aria-pressed="${i === 2}" style="padding:0 14px;min-height:38px">${m[0]}</button>`).join('')}</div>
            <div id="mz53" style="margin-top:10px;font-size:15px"></div>
          </div>
        </div></div>`;
      const $ = q => el.querySelector(q), cb = $('#c53'), csvg = cb.querySelector('svg'), gsvg = $('#g53 svg'), BS = $('#b53');
      let outl = false, blk = false, mi = 2, touched = false;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const quant = (arr, b, L) => { if (b >= 16) return arr.slice(); const n = 2 ** b - 1, out = []; L = L || arr.length;
        for (let s = 0; s < arr.length; s += L) { const B = arr.slice(s, s + L), lo = Math.min(...B), hi = Math.max(...B), st = (hi - lo) / n || 1; B.forEach(w => out.push(lo + Math.round((w - lo) / st) * st)); } return out; };
      const levels = (arr, b) => { const lo = Math.min(...arr), hi = Math.max(...arr), n = 2 ** b - 1; return Array.from({ length: n + 1 }, (_, k) => lo + (hi - lo) * k / n); };
      const draw = () => {
        const b = BITS[+BS.value], w = W0.slice(); if (outl) w[OI] = 4.0;
        const q = quant(w, b, blk ? 32 : 0);
        // 곡선
        const W = cb.clientWidth, H = cb.clientHeight; if (!W) return;
        const L = 12, Rr = 12, T = 16, B = 16, Y = 1.3, sx = i => L + (i + 0.5) / N * (W - L - Rr), sy = v => T + (1 - (Math.max(-Y, Math.min(Y, v)) + Y) / (2 * Y)) * (H - T - B);
        let g = '';
        if (b <= 4) { const bl = blk ? 32 : N; for (let s = 0; s < N; s += bl) levels(w.slice(s, s + bl), b).forEach(v => { if (v >= -Y && v <= Y) g += `<line x1="${sx(s) - 3}" x2="${sx(Math.min(N, s + bl) - 1) + 3}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)" stroke-width="1"/>`; }); }
        if (blk) [32, 64].forEach(s => { g += `<line x1="${(sx(s - 1) + sx(s)) / 2}" x2="${(sx(s - 1) + sx(s)) / 2}" y1="${T - 6}" y2="${H - B + 6}" stroke="var(--ink2)" stroke-dasharray="3 4" opacity=".6"/>`; });
        g += `<polyline points="${w.map((v, i) => `${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--ink2)" stroke-width="1.5" opacity=".6"/>`;
        g += `<path d="${q.map((v, i) => `${i ? 'L' : 'M'}${(sx(i) - (W - L - Rr) / N / 2).toFixed(1)} ${sy(v).toFixed(1)}H${(sx(i) + (W - L - Rr) / N / 2).toFixed(1)}`).join('')}" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`;
        if (outl) g += `<path d="M${sx(OI)} ${T + 14}v-10" stroke="var(--cor)" stroke-width="2.5"/><path d="M${sx(OI) - 5} ${T + 6}l5 -7l5 7z" fill="var(--cor)"/><text x="${sx(OI) + 9}" y="${T + 10}" font-size="12" font-weight="700" fill="var(--cor)">이상치 4.0</text>`;
        g += `<text x="${L}" y="${H - 3}" font-size="12" fill="var(--ink2)">회색 선: 원래 값 · 파랑 계단: ${b}비트로 줄인 값</text>`;
        csvg.setAttribute('viewBox', `0 0 ${W} ${H}`); csvg.innerHTML = g;
        // 그림
        const p = P0.slice(); if (outl) p[OP] = 6;
        const pq = quant(p, b, blk ? 16 : 0), c = 10;
        let s = '';
        pq.forEach((v, k) => { const x = k % GW, y = Math.floor(k / GW), o = k === OP && outl; s += `<rect x="${x * c}" y="${y * c}" width="${c + 0.4}" height="${c + 0.4}" fill="${o ? 'var(--cor)' : `color-mix(in srgb,var(--ink) ${Math.round(Math.max(0, Math.min(1, v)) * 100)}%,var(--bg))`}"/>`; });
        gsvg.setAttribute('viewBox', `0 0 ${GW * c} ${GH * c}`); gsvg.innerHTML = s;
        // 수치
        const idx = w.map((_, i) => i).filter(i => !(outl && i === OI)), rmse = Math.sqrt(idx.reduce((t, i) => t + (q[i] - w[i]) ** 2, 0) / idx.length), rng0 = Math.max(...idx.map(i => w[i])) - Math.min(...idx.map(i => w[i]));
        const e = rmse / rng0 * 100;
        $('#e53').textContent = b >= 16 ? '≈ 0%' : (e < 1 ? e.toFixed(2) : e.toFixed(1)) + '%';
        $('#s53').textContent = Math.round(b / 16 * 100) + '%';
        $('#bo53').textContent = `${b}비트 · 눈금 ${b >= 16 ? '65,536' : (2 ** b).toLocaleString('ko-KR')}개`; BS.setAttribute('aria-valuetext', b + '비트');
        $('#n53').textContent = b >= 16 ? '16비트는 사실상 원래 값 그대로예요. 슬라이더를 왼쪽으로 옮겨 보세요.' : outl && !blk && b <= 4 ? '이상치 때문에 눈금이 넓게 벌어져, 나머지 숫자들이 몇 개 눈금에 몰렸어요.' : outl && blk ? '이상치가 있는 가운데 블록만 손해를 보고, 양쪽 블록은 멀쩡해요.' : b <= 3 ? '눈금이 너무 적어 모양이 크게 뭉개져요.' : b <= 4 ? '계단이 보이지만 전체 모양은 잘 남아 있어요.' : '원래 값과 거의 구별이 안 돼요.';
        el.querySelectorAll('#m53 button').forEach(x => x.setAttribute('aria-pressed', +x.dataset.m === mi));
        const n = MODELS[mi][1], gb = bb => n * bb / 8 / 1e9, eff = b >= 16 ? 16 : b + (blk ? 0.25 : 0), cards = Math.ceil(gb(eff) / 15);
        $('#mz53').innerHTML = `<div style="display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px"><span>16비트</span><b style="font-variant-numeric:tabular-nums">${gb(16).toFixed(gb(16) < 10 ? 1 : 0)} GB</b><span>${b >= 16 ? '지금도 16비트' : `${b}비트${blk ? ' + 눈금 정보' : ''}`}</span><b style="font-variant-numeric:tabular-nums;color:var(--blue)">${gb(eff).toFixed(gb(eff) < 10 ? 1 : 0)} GB</b></div><p class="small" style="margin:8px 0 0">가중치만 올려도 16GB GPU ${cards}장이 필요해요(카드당 15GB까지 쓴다고 가정).${blk && b < 16 ? ' 눈금 정보는 숫자 64개마다 하나로 어림했어요(+0.25비트).' : ''}</p>`;
      };
      BS.addEventListener('input', () => { draw(); touch(); });
      $('#o53').addEventListener('click', e => { outl = !outl; e.currentTarget.setAttribute('aria-pressed', outl); draw(); touch(); });
      $('#k53').addEventListener('click', e => { blk = !blk; e.currentTarget.setAttribute('aria-pressed', blk); draw(); touch(); });
      el.querySelectorAll('#m53 button').forEach(x => x.addEventListener('click', () => { mi = +x.dataset.m; draw(); touch(); }));
      api.ro(cb, draw);
    }
  },
  concept2: [
    { h: '어디를 몇 비트로 줄일까', html: `<p>모든 숫자가 똑같이 중요하진 않아요. 실험에서 봤듯이 <b>[[이상치]]</b> 하나가 눈금을 넓혀 주변 숫자를 망칠 수 있어요. 그래서 실제 4비트 양자화는 숫자 64개쯤씩 블록을 나눠 블록마다 따로 눈금을 정해요. 이것이 [[블록 양자화]]예요. 눈금 정보가 조금 더 들지만(숫자 하나당 0.25~0.5비트) 오차가 크게 줄어요.</p>
      <p>또 모델의 일부(예: 어텐션 층)는 16비트로 두고, 숫자가 가장 많은 부분(예: MoE의 전문가)만 4비트로 줄이기도 해요. 큰 몫만 줄여도 크기는 대부분 아끼고, 예민한 곳의 정확도는 지킬 수 있거든요.</p>` },
    { h: '엔진마다 답이 달라요', html: `<p>같은 모델이라도 양자화 방식(눈금 잡는 법)이 다르면 숫자가 아주 조금씩 달라져요. 보통은 결과에 큰 차이가 없어요. 하지만 다음 토큰 후보 두 개의 확률이 거의 같을 때는, 작은 차이로 <b>1등이 뒤바뀔</b> 수 있어요.</p>
      <p>[[greedy]] 생성(<a href="#l-4-7">4-7</a>)은 매번 1등만 고르니, 한 번 다른 토큰을 고르면 그 뒤 문장 전체가 다른 길로 가요. 그래서 "같은 모델, 같은 질문, greedy"인데도 엔진이나 양자화가 다르면 답이 달라질 수 있어요. 아래에서 직접 확인해 봐요.</p>` }
  ],
  lab2: {
    title: '답이 갈라지는 순간', sub: '단순화한 예시 · 질문 10개, 32토큰씩 greedy 생성',
    lead: '줄마다 질문 하나에 대한 답이에요. 칸 하나가 토큰 하나예요. 매 토큰마다 1등과 2등 후보의 차이가 있는데, 양자화 오차가 그 차이보다 크면 1등이 바뀌어요. 16비트 모델과 줄인 모델의 답을 비교해 보세요.',
    observe: `8비트는 대부분 16비트와 끝까지 같은 답을 내요. 4비트 이하로 내려가면 거의 모든 질문에서 <b>중간에 한 번</b> 1등이 바뀌고, 그 뒤로는 완전히 다른 문장이 돼요. 바뀐 답이 틀린 건 아니에요. 다른 길로 간 것뿐이에요. 하지만 실험 자료를 만들 때 엔진을 섞으면, "자료가 달라서 생긴 차이"와 "엔진이 달라서 생긴 차이"를 구별할 수 없어요. 실제로 서로 다른 4비트 방식의 두 엔진은 같은 질문 10개에서 greedy 답이 <b>0개</b> 일치했어요.`,
    mount(el, api) {
      const BITS = [8, 6, 4, 3], ROWS = 10, STEPS = 32, MU = 0.6, rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const BASE = ['광합성은', ' 식물이', ' 빛', ' 에너지를', ' 이용해', ' 물과', ' 이산화탄소로', ' 포도당을', ' 만드는', ' 과정이에요.', ' 이때', ' 산소가', ' 나와요.'];
      const ALT = ['광합성이란', ' 식물의', ' 햇빛', ' 에너지로', ' 써서', ' 물을', ' 나누고', ' 당을', ' 합성하는', ' 일이에요.', ' 그', ' 결과', ' 산소를 내보내요.'];
      el.innerHTML = `<div class="row" role="group" aria-label="줄인 모델의 비트 고르기" id="bb53" style="margin-bottom:12px">${BITS.map((b, i) => `<button data-b="${i}" aria-pressed="${i === 0}">${b}비트</button>`).join('')}<button id="rr53">다른 질문 10개</button></div>
        <div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px 18px;align-items:end;margin-bottom:10px"><div class="small">회색 칸: 16비트와 같은 토큰 · 빨간 칸: 처음 갈라진 곳 · 빗금: 그 뒤로 다른 문장</div><div style="text-align:right"><div class="bigl">끝까지 같은 답</div><div class="big" id="m53b" aria-live="polite">-</div></div></div>
        <div id="st53" style="display:grid;gap:4px"></div>
        <div id="ex53" style="margin-top:14px;background:var(--bg);border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.6"></div>`;
      const $ = q => el.querySelector(q);
      let bi = 0, seed = 11, touched = false;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const render = () => {
        const R = rng(seed), b = BITS[bi], s = MU * 0.4 * 2 ** (4 - b);
        const rows = Array.from({ length: ROWS }, () => Array.from({ length: STEPS }, () => [-Math.log(1 - R()) * MU, R() * 2 - 1]));
        const flips = rows.map(r => r.findIndex(([gap, u]) => u < 0 && -u * s > gap));
        const same = flips.filter(f => f < 0).length;
        $('#st53').innerHTML = rows.map((r, i) => { const f = flips[i]; return `<div style="display:grid;grid-template-columns:2.2em repeat(${STEPS},minmax(0,1fr));gap:2px;align-items:center"><span class="small" style="font-variant-numeric:tabular-nums">Q${i + 1}</span>${r.map((_, k) => { const bg = f < 0 || k < f ? 'var(--bg3)' : k === f ? 'var(--cor)' : 'repeating-linear-gradient(135deg,var(--bg3) 0 3px,var(--bg) 3px 6px)'; return `<i style="display:block;height:14px;border-radius:3px;background:${bg}"></i>`; }).join('')}</div>`; }).join('');
        $('#m53b').textContent = `${same} / ${ROWS}`;
        $('#bb53').querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.b === bi));
        const f = flips[0], k = f < 0 || f >= BASE.length ? -1 : f;
        $('#ex53').innerHTML = `<b>Q1 답의 앞부분 (예시 문장)</b><br><span class="small">16비트</span> ${BASE.join('')}<br><span class="small">${b}비트</span> ${k < 0 ? BASE.join('') + (f < 0 ? ' <span class="small">(끝까지 같음)</span>' : ` <span class="small">(${f + 1}번째 토큰에서 갈라짐)</span>`) : BASE.slice(0, k).join('') + `<b style="color:var(--cor)">${ALT[k]}</b>` + ALT.slice(k + 1).join('')}`;
      };
      $('#bb53').querySelectorAll('[data-b]').forEach(x => x.addEventListener('click', () => { bi = +x.dataset.b; render(); touch(); }));
      $('#rr53').addEventListener('click', () => { seed += 1; render(); touch(); });
      render();
    }
  },
  field: {
    title: '같은 모델, 같은 질문, greedy인데 10개 중 0개가 같았어요',
    html: `<p>우리 팀은 Qwen4-35B-A3B로 학습 자료를 대량으로 만들어요. 16GB GPU 2장에서 두 생성 엔진을 같은 조건으로 비교했어요. 한쪽은 NVFP4라는 4비트 방식, 다른 쪽은 Q4_K_M이라는 또 다른 4비트 방식이에요. 생성 속도는 앞쪽이 <b>1.8~5배</b> 빨랐어요.</p>
      <p>그런데 같은 질문 10개를 greedy로 생성하자 답이 <b>0/10</b> 일치했어요. 대부분 첫 0~37글자 안에서 갈라졌어요. 그래서 원칙을 정했어요. <b>한 실험 안의 자료는 한 엔진으로만 만들고</b>, 어떤 엔진으로 만들었는지 기록 파일에 적어요. 엔진이 섞이면 결과 차이가 자료 때문인지 엔진 때문인지 알 수 없거든요.</p>
      <p>학습용으로 4비트로 줄일 때는 숫자 64개씩 블록을 나눠 전문가만 4비트로 두고, 나머지 층은 16비트로 남겼어요. 기준 모델과 "다음 토큰 1등"이 같은 비율이 <b>0.79 → 0.85</b>로 올랐어요.</p>`,
    src: 'L-0263, R-0148, C-0021, C-0019 (2026-12-10)'
  },
  quiz: [
    { q: '70억(7B) 파라미터 모델의 가중치를 16비트에서 4비트로 줄이면 크기는?', o: ['14GB → 7GB', '14GB → 3.5GB', '14GB → 1.75GB'], a: 1,
      ex: ['7GB는 8비트일 때예요. 4비트는 16비트의 4분의 1이에요.', '맞아요. 70억 × 4 ÷ 8 = 35억 바이트 = 3.5GB예요(눈금 정보는 따로 조금 더 들어요).', '1.75GB는 2비트일 때예요.'] },
    { q: '숫자들 사이에 이상치가 하나 있어요. 블록마다 따로 눈금을 잡으면 좋은 이유는?', o: ['이상치를 지워 버리기 때문에', '이상치가 넓힌 눈금이 그 블록에만 쓰여서, 다른 블록의 숫자는 촘촘한 눈금을 쓸 수 있기 때문에', '비트 수가 늘어나기 때문에'], a: 1,
      ex: ['이상치도 그대로 저장해요. 중요한 숫자일 수 있거든요.', '맞아요. 손해를 이상치가 있는 블록 하나로 가둬요.', '숫자 하나당 비트는 그대로예요. 블록마다 눈금 정보가 조금 더 붙을 뿐이에요.'] },
    { q: '같은 모델을 두 엔진(서로 다른 4비트 방식)으로 greedy 생성했더니 답이 달랐어요. 실험 자료를 만들 때 알맞은 태도는?', o: ['한 실험 안에서는 한 엔진·한 양자화만 쓰고, 무엇을 썼는지 기록한다', '더 빠른 엔진의 답과 느린 엔진의 답을 섞어 쓴다', 'greedy라서 답이 같아야 하니, 한쪽이 고장 났다고 본다'], a: 0,
      ex: ['맞아요. 섞으면 결과 차이가 자료 때문인지 엔진 때문인지 구별할 수 없어요.', '섞으면 바로 그 구별이 불가능해져요. 이것이 교란(6-2)이에요.', '고장이 아니에요. 숫자가 조금 다르면 1등 후보가 바뀌어 다른 길로 갈 수 있어요.'] }
  ],
  summary: ['[[양자화]]는 숫자를 2<sup>b</sup>개의 눈금 중 가장 가까운 것으로 반올림해 저장해요. 가중치 크기 = 파라미터 수 × 비트 ÷ 8.', '8비트는 거의 손해가 없고, 4비트는 크기를 4분의 1로 줄이면서 쓸 만해요. [[이상치]]는 눈금을 넓혀 오차를 키우므로 [[블록 양자화]]로 손해를 가둬요.', '양자화 방식이나 엔진이 다르면 [[greedy]] 답도 갈라질 수 있어요. 한 실험 안에서는 한 엔진만 쓰고 기록해요.'],
  more: `<p style="margin-top:10px">b비트 최솟값·최댓값 양자화(블록 하나 안에서):</p>
    <p style="text-align:center;font-size:18px"><code>s = (max − min) / (2<sup>b</sup> − 1)</code>, &nbsp; <code>q = round((w − min) / s)</code>, &nbsp; <code>ŵ = min + q · s</code></p>
    <p>반올림 오차는 한 숫자당 최대 s/2예요. 블록 크기 B에 눈금 정보(16비트 두 개)를 붙이면 숫자 하나당 b + 32/B 비트가 들어요. 실제 4비트 방식(NF4 등)은 눈금을 고르게 나누지 않고, 숫자가 많이 몰리는 0 근처를 더 촘촘하게 나눠 오차를 더 줄여요.</p>
    <pre><code>import numpy as np
def quantize(w, bits, block=64):
    out = np.empty_like(w)
    for s in range(0, len(w), block):
        b = w[s:s + block]
        lo, hi = b.min(), b.max()
        step = (hi - lo) / (2**bits - 1) or 1.0
        out[s:s + block] = lo + np.round((b - lo) / step) * step
    return out

w = np.random.randn(4096) * 0.02
w[100] = 0.5                                   # 이상치 하나
for blk in (4096, 64):
    err = np.sqrt(np.mean((quantize(w, 4, blk) - w) ** 2))
    print(f"4비트, 블록 {blk}: 오차 {err:.5f}")</code></pre>`
};
