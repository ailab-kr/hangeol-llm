/* 6-4 측정 잡음과 신뢰구간 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-6-4'] = {
  goals: [
    '아무것도 바꾸지 않아도 측정값이 흔들린다는 것([[측정 잡음]])을 실험으로 보이고 설명할 수 있다.',
    '95% [[신뢰구간]]을 "이 방법으로 여러 번 재면 약 95%의 구간이 진짜 값을 담는 범위"로 해석할 수 있다.',
    '[[표준오차]]가 1/√n로 줄어든다는 것을 이용해, 필요한 실험 크기를 어림할 수 있다.'
  ],
  story: {
    html: `<p>체육 시간에 50m 달리기를 세 번 했더니 8.4초, 8.1초, 8.6초가 나왔어요. 다리가 갑자기 빨라지거나 느려진 게 아니에요. 출발 반응, 바람, 초시계 누르는 손이 매번 조금씩 달라서예요.</p>
    <p style="margin:0">그런데 새 운동화를 신고 한 번 뛰었더니 8.0초! 운동화 덕분일까요? 평소에도 8.1초가 나오곤 했으니 <b>이 정도 차이는 흔들림 안</b>에 있어요. 차이를 믿으려면 먼저 "평소에 얼마나 흔들리는지"를 알아야 해요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><circle cx="110" cy="92" r="62" fill="var(--bg)" stroke="var(--ink)" stroke-width="6"/><rect x="100" y="14" width="20" height="14" rx="4" fill="var(--ink)"/><path d="M154 40l10-10" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><path d="M110 92L110 46" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="M110 92L96 49" stroke="var(--blue)" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="M110 92L124 49" stroke="var(--blue)" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="M84 40a62 62 0 0 1 52 0" fill="none" stroke="var(--blue)" stroke-width="8" stroke-linecap="round" opacity=".3"/><circle cx="110" cy="92" r="7" fill="var(--ink)"/></svg>`
  },
  concept: [
    { h: '같은 실험도 흔들려요', html: `<p>AI 실험도 달리기 기록처럼 흔들려요. 아무것도 바꾸지 않았는데 결과가 달라지는 이유들이에요.</p>
      <div class="scroll"><table><thead><tr><th>흔들림의 원인</th><th>예</th></tr></thead><tbody>
      <tr><td>무작위 [[시드]]</td><td>자료 섞는 순서, 처음 숫자가 달라 학습 결과가 조금 달라진다</td></tr>
      <tr><td>어떤 문제가 뽑혔나</td><td>시험 문제 몇 개가 쉬우면 점수가 오른다</td></tr>
      <tr><td>GPU 계산 순서</td><td>더하는 순서만 바뀌어도 소수점 끝자리가 달라진다</td></tr>
      <tr><td>짧은 측정</td><td>몇 초만 잰 속도는 그때의 사정에 크게 좌우된다</td></tr></tbody></table></div>
      <p style="margin-top:12px">이런 흔들림을 [[측정 잡음]]이라고 해요. 잡음이 있다는 건 나쁜 게 아니에요. 문제는 잡음을 <b>재지 않고</b> 차이를 믿는 거예요.</p>` },
    { h: '신뢰구간: 흔들림의 폭을 함께 적기', html: `<p>그래서 결과는 숫자 하나가 아니라 <b>범위</b>와 함께 적어요. "효과 +3점, 95% 구간 −1 ~ +7점"처럼요. 이 범위가 [[신뢰구간]]이에요. 구하는 방법은 생각보다 단순해요.</p>
      <ol><li>같은 비교를 n번(예: 조직 n쌍) 해서 차이를 n개 얻어요.</li>
      <li>평균과 [[표준편차]]를 구해요(1-3에서 배운 그것).</li>
      <li>평균이 얼마나 흔들릴지 계산해요. 이것이 [[표준오차]]예요.</li></ol>
      <p class="eq">표준오차 = 표준편차 ÷ √n &nbsp;·&nbsp; 95% 구간 ≈ 평균 ± 2 × 표준오차</p>
      <p>구간이 0을 포함하면 "효과가 있다"고 말할 수 없어요. 그리고 √n이 분모에 있으니, n을 4배로 늘리면 구간 폭은 절반이 돼요. 직접 확인해 봐요.</p>` }
  ],
  lab: {
    title: '잡음 실험실', sub: '모의실험 · 진짜 효과를 정해 두고 같은 실험을 여러 번 반복해요',
    predict: { q: '조직 쌍을 15개에서 60개로 4배 늘리면, 95% 구간의 폭은 어떻게 될까요?', o: ['4분의 1로 좁아진다', '약 절반으로 좁아진다', '그대로다'] },
    observe: `실험을 반복할 때마다 구간이 춤추듯 왔다 갔다 하죠. 그래도 약 95%의 구간은 진짜 효과(파란 점선)를 담고, 약 5%는 놓쳐요(코랄색). 이것이 "95% 구간"의 진짜 뜻이에요. 쌍을 15개에서 60개로 늘리면 구간도, 아래 평균들의 흩어짐도 <b>약 절반</b>으로 좁아져요. 쌍이 3개뿐이면 구간이 훨씬 넓어요. 평균의 흔들림이 큰 데다, 표준편차 자체를 3개로 추정하니 더 조심해야 해서 곱하는 수도 2가 아니라 4.3이 되거든요.`,
    mount(el, api) {
      const T = [0, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228, 2.201, 2.179, 2.160, 2.145, 2.131, 2.120, 2.110, 2.101, 2.093, 2.086, 2.080, 2.074, 2.069, 2.064, 2.060, 2.056, 2.052, 2.048, 2.045, 2.042];
      const tq = df => { if (df <= 30) return T[df]; const z = 1.959964; return z + (z ** 3 + z) / (4 * df) + (5 * z ** 5 + 16 * z ** 3 + 3 * z) / (96 * df * df); };
      const rn = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
      let ex = [], timer = 0, touched = false;
      el.innerHTML = `<div class="labgrid"><div class="fig plot" id="p64" style="min-height:440px"><svg role="img" aria-label="반복 실험의 95% 구간들과 평균의 분포"></svg></div>
        <div class="ctrls">
          <div class="ctl"><label for="te64">진짜 효과 <output id="teo64"></output></label><input type="range" id="te64" min="0" max="6" step="0.5" value="2"></div>
          <div class="ctl"><label for="n64">조직 쌍의 수 n <output id="no64"></output></label><input type="range" id="n64" min="3" max="60" step="1" value="15"></div>
          <div class="ctl"><label for="sd64">쌍마다 흔들림(표준편차) <output id="sdo64"></output></label><input type="range" id="sd64" min="1" max="8" step="0.5" value="3"></div>
          <div class="row"><button class="btn pri" id="g64">실험 1번</button><button id="g64b">20번 반복</button><button id="z64">처음부터</button></div>
          <div class="scroll"><table><tbody id="tb64"></tbody></table></div>
          <p class="small" id="m64" aria-live="polite" style="margin:0;min-height:3em">버튼을 눌러 같은 실험을 반복해 보세요.</p>
        </div></div>`;
      const $ = s => el.querySelector(s), box = $('#p64'), svg = box.querySelector('svg'), TE = $('#te64'), NN = $('#n64'), SD = $('#sd64');
      const P = () => ({ te: +TE.value, n: +NN.value, sd: +SD.value });
      const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1);
      const one = () => {
        const { te, n, sd } = P(); let s = 0, q = 0;
        for (let i = 0; i < n; i++) { const d = te + rn() * sd; s += d; q += d * d; }
        const m = s / n, sdd = Math.sqrt(Math.max(0, (q - n * m * m) / (n - 1))), hw = tq(n - 1) * sdd / Math.sqrt(n);
        ex.push({ m, lo: m - hw, hi: m + hw, hw }); if (ex.length > 2000) ex.shift();
      };
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const { te, n, sd } = P(), L = 14, R = 14, lo = -15, hi = 15, sx = v => L + (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (W - L - R);
        const K = 20, dTop = 30, rowH = Math.min(11, (H * 0.52 - dTop) / K), dBot = dTop + K * rowH, hTop = dBot + 46, hBot = H - 28;
        let s = '';
        for (let t = lo; t <= hi; t += 5) s += `<line x1="${sx(t)}" x2="${sx(t)}" y1="${dTop - 6}" y2="${hBot}" stroke="var(--line)"/><text x="${sx(t)}" y="${hBot + 18}" text-anchor="middle" font-size="12" fill="var(--ink2)">${t > 0 ? '+' + t : t}</text>`;
        s += `<line x1="${sx(0)}" x2="${sx(0)}" y1="${dTop - 6}" y2="${hBot}" stroke="var(--ink)" stroke-width="1.5"/>`;
        s += `<line x1="${sx(te)}" x2="${sx(te)}" y1="${dTop - 6}" y2="${hBot}" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 4"/><text x="${sx(te) + 5}" y="${dTop - 12}" font-size="12" font-weight="600" fill="var(--blue)">진짜 효과 ${sg(te)}</text>`;
        s += `<text x="${L}" y="${dTop - 12}" font-size="12" fill="var(--ink2)">최근 실험 ${Math.min(K, ex.length)}번의 95% 구간</text>`;
        ex.slice(-K).reverse().forEach((e, i) => {
          const y = dTop + i * rowH + rowH / 2, miss = e.lo > te || e.hi < te, c = miss ? 'var(--cor)' : 'var(--ink2)';
          s += `<line x1="${sx(e.lo)}" x2="${sx(e.hi)}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="${Math.max(2, rowH * 0.4)}" stroke-linecap="round" opacity="${miss ? 1 : 0.55}"/><circle cx="${sx(e.m)}" cy="${y}" r="${Math.max(2.5, rowH * 0.32)}" fill="${miss ? 'var(--cor)' : 'var(--ink)'}"/>`;
        });
        if (!ex.length) s += `<text x="${W / 2}" y="${(dTop + dBot) / 2}" text-anchor="middle" font-size="14" fill="var(--ink2)">아직 실험하지 않았어요</text>`;
        s += `<text x="${L}" y="${hTop - 12}" font-size="12" fill="var(--ink2)">지금까지 ${ex.length}번 실험의 평균들이 흩어진 모양</text>`;
        const se = sd / Math.sqrt(n), cand = [0.2, 0.25, 0.5, 1, 2], bw = cand.find(c => c >= se / 2.5) || 2, bins = {};
        ex.forEach(e => { const b = Math.floor(e.m / bw); bins[b] = (bins[b] || 0) + 1; });
        const pk = ex.length * bw / (se * Math.sqrt(2 * Math.PI)), top = Math.max(1, pk, ...Object.values(bins)), sy = c => hBot - c / top * (hBot - hTop);
        Object.keys(bins).forEach(b => { const x0 = sx(+b * bw), x1 = sx((+b + 1) * bw); s += `<rect x="${x0 + 0.5}" y="${sy(bins[b])}" width="${Math.max(1, x1 - x0 - 1)}" height="${hBot - sy(bins[b])}" fill="var(--ink2)" opacity=".5"/>`; });
        if (ex.length >= 20) { let p = ''; for (let i = 0; i <= 120; i++) { const v = te - 4 * se + i * 8 * se / 120, c = pk * Math.exp(-((v - te) ** 2) / (2 * se * se)); p += (p ? 'L' : 'M') + sx(v).toFixed(1) + ' ' + sy(c).toFixed(1); } s += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="2"/>`; }
        s += `<line x1="${L}" x2="${W - R}" y1="${hBot}" y2="${hBot}" stroke="var(--ink2)"/>`;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const render = () => {
        const { te, n, sd } = P();
        $('#teo64').textContent = sg(te) + '점'; $('#no64').textContent = n + '쌍'; $('#sdo64').textContent = sd.toFixed(1) + '점';
        const N = ex.length, cov = ex.filter(e => e.lo <= te && te <= e.hi).length, pos = ex.filter(e => e.lo > 0).length, mhw = N ? ex.reduce((s, e) => s + e.hw, 0) / N : 0;
        const pc = a => N ? Math.round(a / N * 100) + '%' : '-';
        $('#tb64').innerHTML = [['실험 횟수', N || '-'], ['구간이 진짜 효과를 담은 비율', pc(cov)], ['"효과 있음"(구간 아래 끝 > 0)', pc(pos)], ['구간 반폭 평균', N ? '±' + mhw.toFixed(1) + '점' : '-'], ['이론 반폭 (t × 표준편차 ÷ √n)', '±' + (tq(n - 1) * sd / Math.sqrt(n)).toFixed(1) + '점']].map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td></tr>`).join('');
        if (N) { const e = ex[N - 1]; $('#m64').textContent = `방금 실험: 평균 ${sg(e.m)}점, 95% 구간 ${sg(e.lo)} ~ ${sg(e.hi)}. ` + (e.lo > te || e.hi < te ? '이번 구간은 진짜 효과를 놓쳤어요.' : e.lo > 0 ? '0보다 위라 "효과 있음"이에요.' : '0을 포함해 "효과 있음"이라고 말할 수 없어요.'); }
        draw();
      };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const stop = () => { clearInterval(timer); timer = 0; };
      $('#g64').addEventListener('click', () => { stop(); one(); render(); touch(); });
      $('#g64b').addEventListener('click', () => {
        stop(); touch();
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { for (let i = 0; i < 20; i++) one(); render(); return; }
        let k = 0; timer = setInterval(() => { if (!el.isConnected) return stop(); one(); render(); if (++k >= 20) stop(); }, 70);
      });
      $('#z64').addEventListener('click', () => { stop(); ex = []; $('#m64').textContent = '기록을 지웠어요. 다시 반복해 보세요.'; render(); });
      [TE, NN, SD].forEach(x => x.addEventListener('input', () => { stop(); ex = []; $('#m64').textContent = '설정이 바뀌어 기록을 지웠어요. 같은 설정으로 여러 번 반복해 보세요.'; render(); touch(); }));
      api.ro(box, draw); render();
    }
  },
  concept2: [
    { h: '잡음부터 재요', html: `<p>새 방법과 기존 방법의 차이를 보기 전에, <b>같은 것을 두 번 재서</b> 잡음이 얼마나 되는지 먼저 봐요. 이걸 건너뛰면 잡음을 효과로 착각해요.</p>
      <p>우리 팀이 실제로 겪은 일이에요. 문항을 이어 붙여도 계산 결과가 같은지 확인하려고 "손실 차이가 0.01 이하면 같다"는 기준을 먼저 정했어요. 그런데 그 큰 모델에서는 <b>아무것도 섞지 않고 배치 모양만 바꿔도</b> 문항당 손실이 약 0.10씩 달라졌어요. 잡음이 기준의 10배였던 거예요. 잡음을 나중에 재는 바람에 그날 오후 판단이 "실패 → 통과"로 두 번 뒤집혔어요(원장 L-0259). 이후 규칙은 "고정된 허용치를 정하기 전에, 잡음 분포부터 만든다"예요.</p>` },
    { h: '실험 크기는 미리 계산해요', html: `<p>구간 폭은 n으로 조절할 수 있어요. 그래서 실험 전에 "합격선 +5점을 판정하려면 몇 쌍이 필요할까?"를 먼저 계산해요. 반폭이 5점보다 충분히 작아야 +5점 효과를 0과 구별할 수 있거든요. 아래에서 직접 어림해 보세요.</p>` }
  ],
  lab2: {
    title: '몇 쌍이 필요할까?', sub: '95% 구간 반폭 = t × 표준편차 ÷ √n',
    lead: '쌍의 수 n과 쌍마다 흔들림을 바꿔 보세요. 회색 점선은 곱하는 수를 늘 2로 둔 어림값, 파란 선은 n이 작을 때 더 조심하는(t 분포) 실제 값이에요.',
    observe: `n이 커질수록 반폭은 빠르게 줄다가 점점 천천히 줄어요(1/√n). 흔들림이 3점일 때 3쌍이면 반폭이 약 ±7.5점이라 +5점 효과를 0과 구별할 수 없지만, 15쌍이면 약 ±1.7점이라 충분해요. n이 작을수록 파란 선이 회색 점선보다 훨씬 위에 있는 것도 보이죠. 쌍이 아주 적으면 "4배면 절반" 어림보다 더 많이 손해를 봐요.`,
    mount(el, api) {
      const T = [0, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228, 2.201, 2.179, 2.160, 2.145, 2.131, 2.120, 2.110, 2.101, 2.093, 2.086, 2.080, 2.074, 2.069, 2.064, 2.060, 2.056, 2.052, 2.048, 2.045, 2.042];
      const tq = df => { if (df <= 30) return T[df]; const z = 1.959964; return z + (z ** 3 + z) / (4 * df) + (5 * z ** 5 + 16 * z ** 3 + 3 * z) / (96 * df * df); };
      let touched = false;
      el.innerHTML = `<div class="labgrid"><div class="fig plot" id="c64" style="min-height:330px"><svg role="img" aria-label="쌍의 수에 따른 95% 구간 반폭 곡선"></svg></div>
        <div class="ctrls">
          <div class="ctl"><label for="cn64">조직 쌍의 수 n <output id="cno64"></output></label><input type="range" id="cn64" min="3" max="60" step="1" value="3"></div>
          <div class="ctl"><label for="cs64">쌍마다 흔들림(표준편차) <output id="cso64"></output></label><input type="range" id="cs64" min="1" max="8" step="0.5" value="3"></div>
          <div><div class="bigl">95% 구간 반폭</div><div class="big" id="ch64">-</div></div>
          <p class="small" id="cm64" aria-live="polite" style="margin:0;min-height:4.5em"></p>
        </div></div>`;
      const $ = s => el.querySelector(s), box = $('#c64'), svg = box.querySelector('svg'), NN = $('#cn64'), SD = $('#cs64');
      const hw = (n, sd) => tq(n - 1) * sd / Math.sqrt(n);
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const n = +NN.value, sd = +SD.value, L = 44, R = 14, Tp = 18, B = H - 30, ymax = Math.max(5, Math.ceil(hw(3, sd) / 5) * 5);
        const sx = v => L + (v - 3) / 57 * (W - L - R), sy = v => B - Math.min(v, ymax) / ymax * (B - Tp);
        let s = '';
        for (let v = 0; v <= ymax; v += ymax > 20 ? 10 : 5) s += `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text x="${L - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="11" fill="var(--ink2)">±${v}</text>`;
        [3, 15, 30, 45, 60].forEach(v => s += `<text x="${sx(v)}" y="${B + 17}" text-anchor="middle" font-size="11" fill="var(--ink2)">${v}쌍</text>`);
        s += `<line x1="${L}" x2="${W - R}" y1="${sy(5)}" y2="${sy(5)}" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 4"/><text x="${W - R}" y="${sy(5) - 6}" text-anchor="end" font-size="12" font-weight="600" fill="var(--ok)">합격선 +5점의 크기</text>`;
        let p = '', q = ''; for (let v = 3; v <= 60; v++) { p += (p ? 'L' : 'M') + sx(v).toFixed(1) + ' ' + sy(hw(v, sd)).toFixed(1); q += (q ? 'L' : 'M') + sx(v).toFixed(1) + ' ' + sy(2 * sd / Math.sqrt(v)).toFixed(1); }
        s += `<path d="${q}" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="4 4"/><path d="${p}" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`;
        if (n * 4 <= 60) s += `<circle cx="${sx(n * 4)}" cy="${sy(hw(n * 4, sd))}" r="5" fill="var(--bg)" stroke="var(--blue)" stroke-width="2"/><text x="${sx(n * 4)}" y="${sy(hw(n * 4, sd)) - 10}" text-anchor="middle" font-size="12" fill="var(--blue)">4배</text>`;
        s += `<circle cx="${sx(n)}" cy="${sy(hw(n, sd))}" r="7" fill="var(--blue)" stroke="var(--bg)" stroke-width="2"/>`;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const render = () => {
        const n = +NN.value, sd = +SD.value, h = hw(n, sd);
        $('#cno64').textContent = n + '쌍'; $('#cso64').textContent = sd.toFixed(1) + '점'; $('#ch64').textContent = '±' + h.toFixed(1) + '점';
        const f = n * 4 <= 60 ? ` 4배인 ${n * 4}쌍이면 ±${hw(n * 4, sd).toFixed(1)}점(${(hw(n * 4, sd) / h).toFixed(2)}배)이에요.` : '';
        $('#cm64').textContent = (h < 2.5 ? '+5점 효과를 0과 넉넉히 구별할 수 있어요.' : h < 5 ? '+5점 효과를 겨우 구별할 수 있어요. 조금 더 늘리면 안전해요.' : '반폭이 5점보다 커서 +5점 효과가 있어도 0과 구별하기 어려워요.') + f;
        draw();
      };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      [NN, SD].forEach(x => x.addEventListener('input', () => { render(); touch(); }));
      api.ro(box, draw); render();
    }
  },
  field: {
    title: '같은 실행인데 101.7과 136.1',
    html: `<p>350억 파라미터 모델을 학습시키며 속도를 쟀어요. 같은 학습 실행 안에서 <b>6단계로 짧게 잰 값은 101.7</b>, <b>20단계로 잰 값은 136.1</b>이 나왔어요. 아무것도 바꾸지 않았는데 약 1.3배 차이예요. 마침 새 방법이 "약 1.3배 빠르다"는 결과가 있었으니, 짧은 측정만 믿었다면 잡음을 효과로 볼 뻔했어요. 이후 규칙은 <b>"설정을 바꿀지 정하는 속도 측정은 20단계 이상"</b>이에요.</p>
      <p style="margin:0">점수 평가도 마찬가지예요. 처음 문서 공부 실험은 조직 <b>3쌍</b>으로 쟀고, 결과는 −0.7점에 95% 구간 <b>−8.6 ~ +7.3</b>이었어요. 반폭이 약 ±8점이라 +5점 효과가 있었어도 구별할 수 없는 크기였죠. 다음 실험은 미리 계산해서 <b>15쌍</b>으로 키웠어요. 쌍마다 흔들림을 약 3점으로 어림하면 반폭은 약 ±2점이 될 것으로 내다봤어요. 이건 추정이라, 실제로 나온 반폭도 함께 보고하기로 적어 두었어요.</p>`,
    src: 'C-0021, L-0265, R-0146, D-0047 (2026-12-10)'
  },
  quiz: [
    { q: '새 방법의 효과가 +3점, 95% 신뢰구간이 −1 ~ +7점이에요. 알맞은 해석은?', o: ['효과가 +3점 있다', '효과가 있다고 말할 수 없다(0이 구간 안에 있다)', '효과가 7점이다'], a: 1,
      ex: ['+3은 이번 측정의 평균일 뿐이에요. 구간이 0을 포함하니 진짜 효과가 0일 수도 있어요.', '맞아요. 구간 안에 0이 있으니 효과가 있다는 증거로 부족해요. 쌍을 늘려 구간을 좁혀 볼 수 있어요.', '+7은 구간의 위쪽 끝이에요. 가장 좋게 봐도 그 정도라는 뜻이에요.'] },
    { q: '조직 쌍 15개로 잰 95% 구간 반폭이 ±2점이에요. 쌍을 60개로 늘리면 반폭은 대략?', o: ['±0.5점', '±1점', '±2점 그대로'], a: 1,
      ex: ['4배로 늘리면 √4 = 2배 좁아져요. 4배 좁아지려면 16배가 필요해요.', '맞아요. 표준오차가 표준편차 ÷ √n이라, n이 4배면 반폭은 약 절반이에요.', '쌍이 늘면 평균이 덜 흔들려서 구간이 좁아져요.'] },
    { q: '같은 설정을 두 번 쟀더니 손실이 0.10 달랐어요. 새 방법과 기존 방법의 손실 차이는 0.05예요. 알맞은 판단은?', o: ['새 방법이 0.05만큼 좋다', '잡음보다 작은 차이라 이것만으로는 말할 수 없다', '잡음이 있으니 측정은 의미 없다'], a: 1,
      ex: ['아무것도 안 바꿔도 0.10씩 흔들리니, 0.05는 잡음 안에 숨어 있어요.', '맞아요. 잡음의 크기를 먼저 재고, 차이가 그보다 확실히 클 때만 믿어요.', '잡음이 있어도 여러 번 재면 평균이 안정돼요. 잡음을 재고 그에 맞게 판단하면 돼요.'] }
  ],
  summary: [
    '아무것도 바꾸지 않아도 측정은 흔들려요. 차이를 보기 전에 같은 것을 두 번 재서 [[측정 잡음]]부터 확인해요.',
    '결과는 평균과 95% [[신뢰구간]]을 함께 적고, 구간이 0을 포함하면 "효과 있음"이라고 말하지 않아요.',
    '[[표준오차]]는 표준편차 ÷ √n이라 n을 4배로 늘리면 구간이 약 절반이 돼요. 필요한 실험 크기는 실험 전에 계산해요.'
  ],
  more: `<p style="margin-top:10px">쌍마다의 차이 d<sub>1</sub>, …, d<sub>n</sub>에 대해</p>
    <p style="text-align:center;font-size:17px"><code>d̄ = (1/n)Σd<sub>i</sub></code> · <code>s = √(Σ(d<sub>i</sub> − d̄)² / (n − 1))</code> · <code>SE = s / √n</code></p>
    <p style="text-align:center;font-size:17px"><code>95% 구간 = d̄ ± t<sub>0.975, n−1</sub> · SE</code></p>
    <p>표준편차를 표본으로 추정할 때는 n 대신 n − 1로 나눠요(1-3의 예고). t 값은 n = 3이면 4.30, n = 15면 2.14, n이 크면 1.96에 가까워져요. 원하는 반폭 h를 얻는 데 필요한 쌍의 수는 대략 <code>n ≈ (2s / h)²</code>예요. 아래 코드는 진짜 효과를 정해 두고 같은 실험을 만 번 반복해, 구간이 진짜 값을 담는 비율과 평균 반폭을 확인해요.</p>
    <pre><code>import numpy as np
from scipy import stats
rng = np.random.default_rng(0)
true, sd, n, reps = 2.0, 3.0, 15, 10000
hit, widths = 0, []
for _ in range(reps):
    d = rng.normal(true, sd, n)               # 쌍 n개의 차이
    m, se = d.mean(), d.std(ddof=1) / np.sqrt(n)
    lo, hi = stats.t.interval(0.95, n - 1, loc=m, scale=se)
    hit += lo <= true <= hi
    widths.append((hi - lo) / 2)
print(hit / reps, np.mean(widths))            # 약 0.95, 약 1.6</code></pre>
    <p>분포를 가정하기 어렵다면 쌍을 복원 추출로 여러 번 다시 뽑아 평균의 흩어짐을 보는 <b>부트스트랩</b>도 써요. 우리 팀은 t 구간과 함께 조직 부트스트랩 1만 번을 보고해요(원장 D-0047).</p>`
};
