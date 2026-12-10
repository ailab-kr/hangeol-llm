/* 2-4 과적합과 검증 데이터 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-2-4'] = {
  goals: [
    '학습 자료만 잘 맞히고 새 문제는 못 맞히는 [[과적합]]을 그래프로 알아볼 수 있다.',
    '자료를 학습·검증·시험으로 나누는 이유와 각각의 쓰임을 설명할 수 있다.',
    '시험 문제가 공부 자료에 섞이면 점수가 왜 거짓말을 하는지 말할 수 있다.'
  ],
  story: {
    html: `<p>하린이는 작년 기출문제집을 <b>답까지 통째로 외웠어요</b>. 그런데 학교 모의고사가 그 기출문제와 똑같이 나와서 100점을 받았어요.</p>
    <p style="margin:0">진짜 수능에서는 숫자와 표현이 바뀐 새 문제가 나왔고, 하린이는 많이 틀렸어요. 100점은 <b>실력이 아니라 외운 양</b>을 잰 거였어요. 모의고사 문제가 미리 새어 나가 있었던 셈이죠. 기계에게도 똑같은 일이 일어나요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="10" y="14" width="96" height="128" rx="10" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M24 40h66M24 58h56M24 76h66M24 94h48" stroke="#c4cbe0" stroke-width="6" stroke-linecap="round"/><text x="58" y="130" text-anchor="middle" font-size="26" font-weight="700" fill="#0a8a55">100</text><rect x="116" y="28" width="96" height="128" rx="10" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M130 54h66M130 72h56M130 90h66M130 108h48" stroke="#c4cbe0" stroke-width="6" stroke-linecap="round"/><text x="164" y="144" text-anchor="middle" font-size="26" font-weight="700" fill="#e5484d">45</text><path d="M84 8l16 16M100 8l-16 16" stroke="#e5484d" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  concept: [
    { h: '외운 걸까, 이해한 걸까', html: `<p>모델이 학습 자료의 [[손실]]을 0으로 만들었다면 대단해 보여요. 하지만 2-1에서 봤듯이 손실은 "<b>그 자료</b>를 얼마나 잘 맞히나"일 뿐이에요.</p>
      <p>모델이 자료 속 우연한 흔들림(잡음)까지 그대로 외워 버리면, 학습 자료는 완벽하게 맞히지만 처음 보는 자료는 오히려 못 맞혀요. 이것이 [[과적합]]이에요. 우리가 원하는 건 처음 보는 문제도 맞히는 힘이고, 이 힘을 <b>일반화</b>라고 불러요.</p>` },
    { h: '학습·검증·시험 나누기', html: `<p>그래서 자료를 미리 세 묶음으로 나눠 둬요. 학교 공부에 빗대면 이래요.</p>
      <div class="scroll"><table><thead><tr><th>묶음</th><th>학교에 빗대면</th><th>쓰는 곳</th></tr></thead><tbody>
      <tr><td><b>학습 데이터</b></td><td>교과서와 문제집</td><td>[[파라미터]]를 고치는 데 써요</td></tr>
      <tr><td><b>검증 데이터</b></td><td>모의고사</td><td>공부 방법과 설정을 고르고 중간 점검해요. 학습에는 넣지 않아요</td></tr>
      <tr><td><b>시험 데이터</b></td><td>수능</td><td>마지막에 딱 한 번. 그전까지는 봉인해요</td></tr></tbody></table></div>
      <p style="margin-top:12px">핵심 규칙은 하나예요. <b>점수를 매기는 자료는 공부에 쓰지 않는다.</b> 이 규칙이 깨지면 점수가 실력이 아니라 외운 양을 재게 돼요.</p>` }
  ],
  lab: {
    title: '구불구불한 곡선의 함정', sub: '단순화한 예시 · 기온과 아이스크림 판매량 15일치',
    predict: { q: '곡선의 차수를 9까지 올려 더 구불구불하게 만들면, 검증 점(학습에 안 쓴 점)의 손실은 어떻게 될까요?', o: ['학습 점처럼 계속 줄어든다', '어느 정도까지 줄다가 다시 커진다', '처음부터 계속 커진다'] },
    observe: `차수를 올리면 <b>학습 손실</b>은 계속 줄어 9차에서 0이 돼요. 곡선이 학습 점 10개를 모두 지나가거든요. 하지만 <b>검증 손실</b>은 2차에서 가장 작고, 그 뒤로 다시 커져서 9차에서는 수백이 돼요. 곡선이 점 사이에서 마구 출렁이기 때문이에요. 이것이 [[과적합]]이에요. 이제 "시험 유출"을 켜 보세요. 검증 점까지 학습에 넣으면 검증 손실이 9차에서 거의 0이라 9차가 최고처럼 보여요. 하지만 봉인해 둔 시험 200문제의 손실은 정직하게 고른 2차보다 나빠요. <b>점수가 거짓말을 한 거예요.</b>`,
    mount(el, api) {
      const T = [11, 12, 14, 15, 17, 19, 20, 22, 23, 25, 27, 28, 30, 32, 34], Y = [27, 27, 31, 36, 48, 50, 48, 56, 60, 66, 65, 66, 73, 78, 79];
      const VAL = [1, 4, 7, 10, 13], isV = T.map((t, i) => VAL.includes(i));
      const truth = t => { const u = (t - 22.5) / 12.5; return 60 + 28 * u - 12 * u * u; };
      // sealed test: 200 days from the same rule with noise (sd 3), never used for training or choosing
      let s = 11; const rnd = () => { s = s + 0x6D2B79F5 | 0; let q = Math.imul(s ^ s >>> 15, 1 | s); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; };
      const TEST = Array.from({ length: 200 }, (_, i) => { const t = 11 + 23 * i / 199, z = Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()); return [t, truth(t) + 3 * z]; });
      // least squares in a Legendre basis on u ∈ [−1, 1] (well conditioned up to degree 9)
      const basis = (t, d) => { const u = (t - 22.5) / 12.5, P = [1, u]; for (let k = 1; k < d; k++) P.push(((2 * k + 1) * u * P[k] - k * P[k - 1]) / (k + 1)); return P.slice(0, d + 1); };
      const fit = (idx, d) => {
        const m = d + 1, A = Array.from({ length: m }, () => new Array(m + 1).fill(0));
        idx.forEach(i => { const b = basis(T[i], d); for (let r = 0; r < m; r++) { for (let c = 0; c < m; c++) A[r][c] += b[r] * b[c]; A[r][m] += b[r] * Y[i]; } });
        for (let r = 0; r < m; r++) A[r][r] += 1e-6;
        for (let c = 0; c < m; c++) {
          let p = c; for (let r = c + 1; r < m; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
          [A[c], A[p]] = [A[p], A[c]];
          for (let r = 0; r < m; r++) if (r !== c) { const k = A[r][c] / A[c][c]; for (let j = c; j <= m; j++) A[r][j] -= k * A[c][j]; }
        }
        const w = A.map((row, i) => row[m] / row[i]);
        return t => basis(t, d).reduce((acc, b, i) => acc + b * w[i], 0);
      };
      const all = T.map((t, i) => i), tri = all.filter(i => !isV[i]);
      const mse = (g, idx) => idx.reduce((acc, i) => acc + (g(T[i]) - Y[i]) ** 2, 0) / idx.length;
      const RES = { honest: [], leak: [] };
      for (let d = 1; d <= 9; d++) [['honest', tri], ['leak', all]].forEach(([k, idx]) => { const g = fit(idx, d); RES[k].push({ d, g, tr: mse(g, idx), va: mse(g, VAL), te: TEST.reduce((acc, p) => acc + (g(p[0]) - p[1]) ** 2, 0) / TEST.length }); });
      const pick = k => RES[k].reduce((a, b) => b.va < a.va ? b : a);
      el.innerHTML = `<div class="labgrid"><div>
        <div class="fig plot" id="p24" style="min-height:290px"><svg role="img" aria-label="기온과 판매량 점, 맞춘 곡선"></svg></div>
        <div class="fig plot" id="q24" style="min-height:220px;margin-top:12px"><svg role="img" aria-label="차수에 따른 학습 손실과 검증 손실"></svg></div></div>
        <div class="ctrls">
          <div class="row" style="gap:20px"><div><div class="bigl">학습 손실</div><div class="big" id="tr24" style="color:var(--blue)">-</div></div><div><div class="bigl">검증 손실</div><div class="big" id="va24" style="color:var(--cor)">-</div></div></div>
          <div id="te24w" hidden><div class="bigl">봉인 시험 200문제 손실 (진짜 실력)</div><div class="big" id="te24" style="color:var(--ok)">-</div></div>
          <div id="ms24" class="small" aria-live="polite" style="min-height:4.8em;font-weight:600"></div>
          <div class="ctl"><label for="d24">곡선의 차수 <output id="do24"></output></label><input type="range" id="d24" min="1" max="9" step="1" value="1"></div>
          <div class="row"><button id="sv24" aria-pressed="false">검증 점 보이기</button><button id="lk24" aria-pressed="false">시험 유출: 검증 점도 학습에 넣기</button></div>
          <p class="small" style="margin:0">파란 점 10개로 학습하고, 빨간 테두리 점 5개는 숨겨 두었다가 검증에 써요. 손실은 평균 제곱 오차예요.</p>
        </div></div>`;
      const box = el.querySelector('#p24'), svg = box.querySelector('svg'), box2 = el.querySelector('#q24'), svg2 = box2.querySelector('svg'), D = el.querySelector('#d24');
      let showV = false, leak = false, touched = false;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const fmt = v => v < 0.05 ? '0.0' : v < 100 ? v.toFixed(1) : Math.round(v).toString();
      const drawFit = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const L = 44, R = 14, Tp = 14, Bm = 38, sx = t => L + (t - 10) / 25 * (W - L - R), sy = y => Tp + (1 - y / 100) * (H - Tp - Bm);
        const r = RES[leak ? 'leak' : 'honest'][+D.value - 1];
        let g = '', d = '';
        for (let y = 0; y <= 100; y += 20) g += `<line x1="${L}" x2="${W - R}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(y) + 5}" text-anchor="end" font-size="13" fill="var(--ink2)">${y}</text>`;
        for (let t = 10; t <= 35; t += W < 520 ? 10 : 5) g += `<text x="${sx(t)}" y="${H - Bm + 20}" text-anchor="middle" font-size="13" fill="var(--ink2)">${t}</text>`;
        g += `<text x="${W - R}" y="${H - 4}" text-anchor="end" font-size="13" fill="var(--ink2)">기온(°C) →</text><text x="${L + 6}" y="${Tp + 14}" font-size="13" fill="var(--ink2)">판매량(개)</text>`;
        let p = 'M'; for (let i = 0; i <= 200; i++) { const t = 10.5 + 24 * i / 200; p += `${sx(t).toFixed(1)} ${sy(Math.max(-40, Math.min(140, r.g(t)))).toFixed(1)}${i < 200 ? 'L' : ''}`; }
        d += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="3.5" stroke-linejoin="round"/>`;
        T.forEach((t, i) => {
          if (!isV[i]) d += `<circle cx="${sx(t)}" cy="${sy(Y[i])}" r="6.5" fill="var(--blue)" stroke="var(--bg)" stroke-width="2"/>`;
          else if (showV || leak) d += `<line x1="${sx(t)}" x2="${sx(t)}" y1="${sy(Y[i])}" y2="${sy(Math.max(-40, Math.min(140, r.g(t))))}" stroke="var(--cor)" stroke-width="2" stroke-dasharray="3 3"/><circle cx="${sx(t)}" cy="${sy(Y[i])}" r="7" fill="${leak ? 'var(--cor)' : 'var(--bg)'}" stroke="var(--cor)" stroke-width="3"/>`;
        });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.innerHTML = g + `<defs><clipPath id="c24"><rect x="${L}" y="${Tp}" width="${W - L - R}" height="${H - Tp - Bm}"/></clipPath></defs><g clip-path="url(#c24)">${d}</g>` + (!showV && !leak ? `<text x="${W - R}" y="${Tp + 14}" text-anchor="end" font-size="13" fill="var(--cor)">검증 점 5개는 숨김</text>` : '');
      };
      const drawCurve = () => {
        const W = box2.clientWidth, H = box2.clientHeight; if (!W) return;
        const L = 44, R = 14, Tp = 30, Bm = 34, lo = 0.1, hi = 1000, k = leak ? 'leak' : 'honest', best = pick(k), cur = +D.value;
        const sx = d => L + (d - 0.5) / 9 * (W - L - R), sy = v => Tp + (1 - (Math.log10(Math.min(hi, Math.max(lo, v))) + 1) / 4) * (H - Tp - Bm);
        let g = `<rect x="${sx(best.d - 0.45)}" y="${Tp}" width="${sx(1.45) - sx(0.55)}" height="${H - Tp - Bm}" rx="6" fill="var(--yel)" opacity=".35"/><text x="${sx(best.d)}" y="${Tp - 6}" text-anchor="${best.d > 6 ? 'end' : 'middle'}" font-size="12" font-weight="600" fill="var(--ink)">${leak ? '유출된 검증이 고른 차수' : '검증이 고른 차수'}</text>`;
        [0.1, 1, 10, 100, 1000].forEach(v => g += `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(v) + 4}" text-anchor="end" font-size="12" fill="var(--ink2)">${v < 1 ? '0.1' : v}</text>`);
        for (let d = 1; d <= 9; d++) g += `<text x="${sx(d)}" y="${H - Bm + 18}" text-anchor="middle" font-size="12" font-weight="${d === cur ? 700 : 400}" fill="${d === cur ? 'var(--ink)' : 'var(--ink2)'}">${d}</text>`;
        g += `<text x="${W - R}" y="${H - 2}" text-anchor="end" font-size="12" fill="var(--ink2)">차수 →</text><line x1="${sx(cur)}" x2="${sx(cur)}" y1="${Tp}" y2="${H - Bm}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>`;
        const line = (key, col, dash) => `<path d="M${RES[k].map(o => sx(o.d).toFixed(1) + ' ' + sy(o[key]).toFixed(1)).join('L')}" fill="none" stroke="${col}" stroke-width="3" ${dash ? 'stroke-dasharray="7 5"' : ''} stroke-linejoin="round"/>` + RES[k].map(o => `<circle cx="${sx(o.d)}" cy="${sy(o[key])}" r="${o.d === cur ? 6 : 3.5}" fill="${col}"/>`).join('');
        g += line('tr', 'var(--blue)') + line('va', 'var(--cor)') + (leak ? line('te', 'var(--ok)', 1) : '');
        g += `<text x="${L + 4}" y="${Tp + 14}" font-size="12" font-weight="600"><tspan fill="var(--blue)">학습</tspan><tspan fill="var(--ink2)"> · </tspan><tspan fill="var(--cor)">검증</tspan>${leak ? '<tspan fill="var(--ink2)"> · </tspan><tspan fill="var(--ok)">봉인 시험</tspan>' : ''}<tspan fill="var(--ink2)"> (로그 눈금)</tspan></text>`;
        svg2.setAttribute('viewBox', `0 0 ${W} ${H}`); svg2.innerHTML = g;
      };
      const render = () => {
        const k = leak ? 'leak' : 'honest', r = RES[k][+D.value - 1], best = pick(k), hb = pick('honest');
        el.querySelector('#do24').textContent = D.value + '차' + (D.value === '1' ? ' (직선)' : D.value === '2' ? ' (포물선)' : '');
        el.querySelector('#tr24').textContent = fmt(r.tr); el.querySelector('#va24').textContent = fmt(r.va);
        el.querySelector('#te24w').hidden = !leak; el.querySelector('#te24').textContent = fmt(r.te);
        const m = el.querySelector('#ms24');
        if (leak) m.textContent = `유출 상태예요. 검증 점을 이미 공부했으니 검증 손실이 학습 손실처럼 작아요. 이 기준으로는 ${best.d}차(검증 ${fmt(best.va)})가 최고처럼 보이지만, 봉인 시험 손실은 ${fmt(best.te)}로 정직하게 고른 ${hb.d}차(${fmt(hb.te)})보다 나빠요.`;
        else if (r.d === best.d) m.textContent = '검증 손실이 가장 낮아요. 여기가 알맞은 복잡도예요.';
        else if (r.d < best.d) m.textContent = '곡선이 너무 단순해서 학습 점도 덜 맞혀요.';
        else if (r.va > 3 * best.va) m.textContent = '학습 점은 거의 다 맞히지만 검증 점은 크게 틀려요. 잡음까지 외워 버렸어요. 과적합이에요!';
        else m.textContent = '학습 손실은 줄었는데 검증 손실은 오히려 커졌어요. 과적합이 시작됐어요.';
        drawFit(); drawCurve();
      };
      D.addEventListener('input', () => { touch(); render(); });
      el.querySelector('#sv24').addEventListener('click', e => { showV = !showV; e.currentTarget.textContent = showV ? '검증 점 숨기기' : '검증 점 보이기'; e.currentTarget.setAttribute('aria-pressed', showV); touch(); render(); });
      el.querySelector('#lk24').addEventListener('click', e => { leak = !leak; e.currentTarget.textContent = leak ? '유출 끄기: 정직하게 나누기' : '시험 유출: 검증 점도 학습에 넣기'; e.currentTarget.setAttribute('aria-pressed', leak); const b = e.currentTarget; b.style.borderColor = leak ? 'var(--cor)' : ''; b.style.background = leak ? 'color-mix(in srgb,var(--cor) 12%,var(--bg))' : ''; touch(); render(); });
      api.ro(box, drawFit); api.ro(box2, drawCurve); render();
    }
  },
  concept2: [
    { h: '일반화: 처음 보는 문제를 맞히는 힘', html: `<p>실험에서 2차 곡선이 가장 좋았던 건, 판매량을 만든 진짜 규칙이 완만하게 휘어진 모양이었기 때문이에요. 9차 곡선은 규칙이 아니라 <b>그날그날의 우연</b>까지 외웠어요.</p>
      <p>모델이 크고 자료가 적을수록 외우기 쉬워요. 그래서 실제 학습에서는 검증 손실을 계속 지켜보다가, 학습 손실은 줄어드는데 검증 손실이 오르기 시작하면 멈추거나 설정을 바꿔요.</p>
      <p>하나 더 조심할 게 있어요. 검증 데이터로 설정을 수십 번 고르다 보면, 설정이 검증 데이터에 맞춰져 버려요. 모의고사만 계속 풀면 모의고사에만 강해지는 것처럼요. 그래서 <b>시험 데이터는 마지막까지 봉인</b>해 두고, 한 번만 열어요.</p>` }
  ],
  field: {
    title: '시험 문제와 닮은 공부 자료는 지워요',
    html: `<p>우리 팀은 350억 파라미터 모델이 문서를 읽고 <b>스스로 문제를 만들어</b> 공부하게 해요. 그런데 모델이 만든 공부 문제 중에 시험 문제와 거의 똑같은 것이 섞일 수 있어요. 그러면 시험 점수가 기억력이 아니라 "시험 문제를 미리 봤는지"를 재게 돼요.</p>
      <p>그래서 규칙을 정했어요. 공부 자료 중에 시험 질문과 <b>글자가 완전히 같거나</b>, 같은 조직의 시험 질문과 <b>글자 겹침 점수가 0.8 이상</b>인 문항은 지워요. 글자 겹침 점수는 두 문장의 글자가 얼마나 겹치는지를 0~1로 잰 값이에요. 그리고 봉인한 시험 자료는 <b>문제를 만드는 모델조차 보지 못하게</b> 해요.</p>
      <p>실제로 검증을 통과한 공부 문항 3,538개 중 <b>36개</b>가 시험과 겹쳐서 빠졌고, 3,502개로 학습했어요. 1%밖에 안 되지만, 그대로 두었다면 점수가 조금씩 부풀었을 거예요.</p>`,
    src: 'C-0022, X-0015 (2026-12-10)'
  },
  quiz: [
    { q: '어떤 모델의 학습 손실이 0.0, 검증 손실이 576이에요. 가장 알맞은 해석은?', o: ['아주 잘 배웠다', '학습 자료를 외워서 새 자료를 못 맞힌다 (과적합)', '검증 데이터가 잘못 만들어졌다'], a: 1,
      ex: ['학습 자료만 보면 완벽하지만, 처음 보는 자료에서 크게 틀려요. 잘 배웠다고 할 수 없어요.', '맞아요. 학습 손실과 검증 손실의 차이가 아주 크면 과적합을 의심해요.', '검증 데이터 탓으로 돌리기 전에, 모델이 외웠는지부터 의심해 봐야 해요.'] },
    { q: '검증 데이터의 올바른 쓰임은?', o: ['파라미터를 고치는 학습에 함께 쓴다', '학습에는 넣지 않고, 설정을 고르고 중간 점검하는 데 쓴다', '모든 일이 끝난 뒤 마지막 성적을 한 번만 낸다'], a: 1,
      ex: ['학습에 넣으면 실험의 "유출"처럼 검증 점수가 부풀어요.', '맞아요. 모의고사처럼 공부 방법(차수 같은 설정)을 고를 때 써요.', '그건 시험 데이터의 역할이에요. 검증 데이터는 그전에 여러 번 써요.'] },
    { q: '모델이 만든 공부 문제 하나가 시험 질문과 글자 겹침 점수 0.9예요. 우리 팀 규칙대로라면?', o: ['많이 공부할수록 좋으니 그대로 둔다', '공부 자료에서 지운다', '그 시험 문제의 점수만 두 배로 친다'], a: 1,
      ex: ['그대로 두면 시험 문제를 미리 보여 주는 셈이라 점수가 부풀어요.', '맞아요. 0.8 이상이면 겹친다고 보고 공부 자료에서 빼요.', '점수 계산을 바꾼다고 유출이 사라지지 않아요. 겹치는 자료를 빼야 해요.'] }
  ],
  summary: ['학습 손실만 낮고 검증 손실이 높으면 [[과적합]]이에요. 처음 보는 문제를 맞히는 힘(일반화)이 진짜 목표예요.', '자료는 학습(공부)·검증(설정 고르기)·시험(마지막 한 번, 봉인)으로 나눠요.', '점수를 매기는 자료가 공부에 섞이면 점수가 거짓말을 해요. 겹치는 공부 자료는 지워요.'],
  more: `<p style="margin-top:10px">학습 묶음 S<sub>학습</sub>과 검증 묶음 S<sub>검증</sub>에 대해</p>
    <p style="text-align:center;font-size:17px"><code>학습 손실 = (1/|S<sub>학습</sub>|) Σ<sub>i∈S학습</sub> (ŷ<sub>i</sub> − y<sub>i</sub>)²,  검증 손실 = (1/|S<sub>검증</sub>|) Σ<sub>i∈S검증</sub> (ŷ<sub>i</sub> − y<sub>i</sub>)²</code></p>
    <p>곡선은 학습 묶음으로만 맞추고, 검증 손실이 가장 작은 차수를 골라요. 실험의 자료로 직접 해 볼 수 있어요(기온을 −1~1로 줄여서 계산이 안정되게 해요).</p>
    <pre><code>import numpy as np
t = np.array([11, 12, 14, 15, 17, 19, 20, 22, 23, 25, 27, 28, 30, 32, 34])
y = np.array([27, 27, 31, 36, 48, 50, 48, 56, 60, 66, 65, 66, 73, 78, 79])
u = (t - 22.5) / 12.5                  # 기온을 −1~1로
val = np.zeros(len(t), bool); val[[1, 4, 7, 10, 13]] = True
for d in range(1, 10):
    w = np.polyfit(u[~val], y[~val], d)  # 학습 점으로만 맞추기
    tr = np.mean((np.polyval(w, u[~val]) - y[~val]) ** 2)
    va = np.mean((np.polyval(w, u[val]) - y[val]) ** 2)
    print(d, round(tr, 2), round(va, 1))</code></pre>`
};
