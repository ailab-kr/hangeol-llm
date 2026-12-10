/* 3-1 인공 뉴런 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-3-1'] = {
  goals: [
    '[[인공 뉴런]]이 입력에 [[가중치]]를 곱해 더하고 [[편향]]을 더하는 계산을 직접 해 볼 수 있다.',
    '시그모이드가 계산 결과를 0~1 사이의 "켜진 정도"로 바꾼다는 것을 설명할 수 있다.',
    '뉴런 하나가 평면에 <b>직선 하나</b>를 그어 두 무리를 나눈다는 것을 실험으로 확인한다.'
  ],
  story: {
    html: `<p>아침에 우산을 챙길지 정한다고 해 봐요. 하늘이 얼마나 흐린지, 일기예보 강수 확률이 몇 %인지 봐요. 그런데 둘을 똑같이 믿지는 않죠. 예보를 <b>더 크게</b> 믿고, 하늘은 <b>조금만</b> 참고해요.</p>
    <p style="margin:0">거기에 내 성격도 있어요. 귀찮아서 웬만하면 안 챙기는 사람도 있죠. "중요도를 곱해 더하고, 내 기본 성향을 더해서, 어느 선을 넘으면 챙긴다." 이게 인공 뉴런이 하는 일의 전부예요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#efe6ff"/><circle cx="34" cy="50" r="20" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M24 54a8 8 0 0 1 6-12a10 10 0 0 1 18 4a6 6 0 0 1-2 12h-18a6 6 0 0 1-4-4z" fill="#c4cbe0"/><circle cx="34" cy="122" r="20" fill="#fff" stroke="#14171f" stroke-width="3"/><text x="34" y="128" text-anchor="middle" font-size="15" font-weight="700" fill="#14171f">70%</text><path d="M56 56L108 80" stroke="#14171f" stroke-width="2.5"/><path d="M56 116L108 92" stroke="#14171f" stroke-width="7"/><circle cx="124" cy="86" r="22" fill="#8b3fd9" stroke="#14171f" stroke-width="3"/><text x="124" y="92" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">Σ</text><path d="M146 86h20" stroke="#14171f" stroke-width="3"/><path d="M172 98a22 22 0 0 1 44 0z" fill="#f5c542" stroke="#14171f" stroke-width="3"/><path d="M194 98v26a6 6 0 0 1-12 0" fill="none" stroke="#14171f" stroke-width="3"/></svg>`
  },
  concept: [
    { h: '곱하고, 더하고, 판단해요', html: `<p>뇌의 신경세포(뉴런)는 여러 신호를 받아서, 합이 충분히 크면 다음 세포로 신호를 보내요. [[인공 뉴런]]은 이걸 아주 단순하게 흉내 낸 계산이에요. 순서는 세 단계예요.</p>
      <ol><li>입력마다 중요도를 곱해요. 이 중요도가 [[가중치]]예요.</li><li>곱한 값을 모두 더하고, 기본 성향인 [[편향]]을 더해요. 이 합을 <b>z</b>라고 불러요.</li><li>z를 "켜진 정도"로 바꿔요.</li></ol>
      <p class="eq">z = w₁ × 입력₁ + w₂ × 입력₂ + b</p>
      <p><a href="#l-1-5">1-5</a>에서 배운 [[내적]]이 보이나요? 입력 목록과 가중치 목록의 같은 칸끼리 곱해 더한 거예요. 여기에 편향 b만 더했어요. 가중치와 편향은 학습으로 정해지는 [[파라미터]]예요(<a href="#l-2-1">2-1</a>).</p>` },
    { h: '켜짐과 꺼짐: 시그모이드', html: `<p>z는 −100도, 37도 될 수 있어요. 그래서 마지막에 z를 0과 1 사이로 눌러 담는 함수를 써요. 대표가 <b>시그모이드(sigmoid)</b>예요.</p>
      <p class="eq">σ(z) = 1 ÷ (1 + e<sup>−z</sup>)</p>
      <p>z가 아주 크면 1에 가까워져요(켜짐). 아주 작으면 0에 가까워져요(꺼짐). z가 딱 0이면 0.5예요. 그래서 출력을 "합격일 확률" 같은 값으로 읽을 수 있어요. 0.5를 넘으면 합격 쪽, 못 넘으면 불합격 쪽이에요.</p>` }
  ],
  lab: {
    title: '뉴런 하나로 선 긋기', sub: '단순화한 예시 · 학생 18명의 공부 시간, 수면 시간, 합격 여부',
    predict: { q: '지금 뉴런은 수면 시간을 무시해요(w₂ = 0). w₂를 키우면 경계선은 어떻게 될까요?', o: ['제자리에 그대로 있다', '기울어진다', '사라진다'] },
    observe: `w₂를 키우면 경계선이 <b>기울어져요</b>. 수면 시간도 판단에 들어가기 시작한 거예요. [[가중치]]는 선의 <b>기울기</b>를, [[편향]]은 선의 <b>위치</b>를 정해요. b만 바꾸면 선이 평행하게 미끄러지죠. 어떻게 움직여도 뉴런 하나가 긋는 경계는 늘 <b>곧은 직선 하나</b>예요. 선 근처 색이 옅은 건 시그모이드 출력이 0.5 근처라 "애매하다"는 뜻이에요. "자동 맞추기"는 2-2의 [[경사하강법]]으로 손실을 줄이며 w₁, w₂, b를 함께 고쳐요.`,
    mount(el, api) {
      const D = [[7, 7, 1], [8, 5, 1], [6, 8, 1], [9, 6, 1], [8, 8, 1], [6.5, 6.5, 1], [9, 4.5, 1], [5, 8.5, 1], [2, 6, 0], [3, 8, 0], [4, 5, 0], [6, 3, 0], [1, 8, 0], [5, 6, 0], [7, 3.5, 0], [3, 4, 0], [8, 2, 0], [4, 7, 0]];
      const sig = z => 1 / (1 + Math.exp(-z)), W0 = [1, 0, -5], LIM = [[-3, 3], [-3, 3], [-30, 10]];
      const clamp = (v, k) => Math.max(LIM[k][0], Math.min(LIM[k][1], v));
      const num = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
      el.innerHTML = `<div class="labgrid"><div class="fig plot" id="p31" style="min-height:360px"><svg role="img" aria-label="공부 시간과 수면 시간에 따른 학생 점, 뉴런의 경계선"></svg></div>
      <div class="ctrls">
        <div class="row" style="gap:22px"><div><div class="bigl">맞힌 학생</div><div class="big" id="a31">-</div></div><div><div class="bigl">손실</div><div class="big" id="l31">-</div></div></div>
        <div id="st31" class="small" aria-live="polite" style="min-height:3.2em;font-weight:600"></div>
        <div class="ctl"><label for="w131">w₁ 공부 시간 가중치 <output id="o131"></output></label><input type="range" id="w131" min="-3" max="3" step="0.05"></div>
        <div class="ctl"><label for="w231">w₂ 수면 시간 가중치 <output id="o231"></output></label><input type="range" id="w231" min="-3" max="3" step="0.05"></div>
        <div class="ctl"><label for="b31">b 편향 <output id="ob31"></output></label><input type="range" id="b31" min="-30" max="10" step="0.5"></div>
        <div class="row"><button class="btn pri" id="f31">자동 맞추기</button><button id="r31">처음으로</button></div>
        <div style="background:var(--bg2);border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.6">
          <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px"><b id="sn31">학생</b><span class="row" style="gap:6px"><button id="pv31" aria-label="이전 학생" style="min-width:44px;padding:0 12px">◀</button><button id="nx31" aria-label="다음 학생" style="min-width:44px;padding:0 12px">▶</button></span></div>
          <div id="c31" aria-live="polite" style="font-variant-numeric:tabular-nums;overflow-wrap:anywhere"></div></div>
        <p class="small" style="margin:0">● 파란 동그라미는 합격, ■ 빨간 네모는 불합격이에요. 그림의 점을 누르거나 ◀ ▶ 버튼으로 학생을 골라 뉴런의 계산을 보세요.</p>
      </div></div>`;
      const box = el.querySelector('#p31'), svg = box.querySelector('svg'), S = ['#w131', '#w231', '#b31'].map(q => el.querySelector(q));
      let [w1, w2, b] = W0, sel = 0, touched = false, timer = null, scr = [];
      const z = d => w1 * d[0] + w2 * d[1] + b;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const stats = () => { let acc = 0, loss = 0; D.forEach(d => { const p = sig(z(d)); acc += (p >= 0.5) === (d[2] === 1); loss -= Math.log(Math.max(1e-9, d[2] ? p : 1 - p)); }); return { acc, loss: loss / D.length }; };
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const L = 40, R = 12, T = 12, B = 40, pw = W - L - R, ph = H - T - B, N = 25;
        const sx = v => L + v / 10 * pw, sy = v => T + (1 - v / 10) * ph;
        let g = '<g shape-rendering="crispEdges">', d = '';
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
          const p = sig(w1 * (i + .5) * 10 / N + w2 * (j + .5) * 10 / N + b);
          g += `<rect x="${sx(i * 10 / N).toFixed(2)}" y="${sy((j + 1) * 10 / N).toFixed(2)}" width="${(pw / N).toFixed(2)}" height="${(ph / N).toFixed(2)}" fill="${p >= .5 ? 'var(--blue)' : 'var(--cor)'}" opacity="${(.05 + .3 * Math.abs(2 * p - 1)).toFixed(2)}"/>`;
        }
        g += '</g>';
        for (let v = 0; v <= 10; v += W < 520 ? 5 : 2) {
          g += `<text x="${sx(v)}" y="${H - B + 20}" text-anchor="middle" font-size="13" fill="var(--ink2)">${v}</text><text x="${L - 8}" y="${sy(v) + 5}" text-anchor="end" font-size="13" fill="var(--ink2)">${v}</text>`;
        }
        g += `<rect x="${L}" y="${T}" width="${pw}" height="${ph}" fill="none" stroke="var(--line)"/><text x="${W - R}" y="${H - 4}" text-anchor="end" font-size="13" fill="var(--ink2)">공부 시간(시간) →</text><text x="${L + 6}" y="${T + 16}" font-size="13" font-weight="600" fill="var(--ink)">↑ 수면 시간(시간)</text>`;
        // decision line z = 0, clipped to the 0..10 square
        const P = [];
        if (Math.abs(w2) > 1e-9) [0, 10].forEach(x => { const y = -(w1 * x + b) / w2; if (y >= 0 && y <= 10) P.push([x, y]); });
        if (Math.abs(w1) > 1e-9) [0, 10].forEach(y => { const x = -(w2 * y + b) / w1; if (x >= 0 && x <= 10) P.push([x, y]); });
        const Q = P.filter((p, i) => P.findIndex(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6) === i);
        if (Q.length >= 2) {
          const [p, q] = Q, mx = sx((p[0] + q[0]) / 2), my = sy((p[1] + q[1]) / 2);
          let nx = w1 * 10 / pw, ny = -w2 * 10 / ph; const nl = Math.hypot(nx, ny); nx /= nl; ny /= nl;
          d += `<line x1="${sx(p[0])}" y1="${sy(p[1])}" x2="${sx(q[0])}" y2="${sy(q[1])}" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>`;
          d += `<path d="M${mx} ${my}l${(nx * 34).toFixed(1)} ${(ny * 34).toFixed(1)}" stroke="var(--blue)" stroke-width="3" marker-end="url(#ar31)"/>`;
          const tx = Math.max(L + 40, Math.min(W - R - 40, mx + nx * 40)), ty = Math.max(T + 30, Math.min(H - B - 8, my + ny * 40 - 12));
          d += `<text x="${tx}" y="${ty}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--blue)" stroke="var(--bg)" stroke-width="4" paint-order="stroke">합격 쪽</text>`;
        }
        scr = D.map(p => [sx(p[0]), sy(p[1])]);
        D.forEach((p, i) => {
          const [cx, cy] = scr[i], ok = (sig(z(p)) >= .5) === (p[2] === 1);
          if (!ok) d += `<circle cx="${cx}" cy="${cy}" r="13" fill="none" stroke="var(--yel)" stroke-width="4"/>`;
          if (i === sel) d += `<circle cx="${cx}" cy="${cy}" r="17" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="4 3"/>`;
          d += p[2] ? `<circle cx="${cx}" cy="${cy}" r="7.5" fill="var(--blue)" stroke="var(--bg)" stroke-width="2"/>` : `<rect x="${cx - 7}" y="${cy - 7}" width="14" height="14" rx="2" fill="var(--cor)" stroke="var(--bg)" stroke-width="2"/>`;
        });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.innerHTML = `<defs><marker id="ar31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--blue)"/></marker><clipPath id="cl31"><rect x="${L - 18}" y="${T - 18}" width="${pw + 36}" height="${ph + 36}"/></clipPath></defs>` + g + `<g clip-path="url(#cl31)">${d}</g>`;
      };
      const panel = () => {
        const s = stats(), wrong = D.length - s.acc, p = D[sel], zz = z(p), o = sig(zz);
        el.querySelector('#a31').textContent = `${s.acc} / ${D.length}`;
        el.querySelector('#l31').textContent = s.loss.toFixed(2);
        el.querySelector('#o131').textContent = num(w1); el.querySelector('#o231').textContent = num(w2); el.querySelector('#ob31').textContent = (b < 0 ? '−' : '') + Math.abs(b).toFixed(1);
        el.querySelector('#st31').textContent = wrong ? `${wrong}명을 잘못 판단했어요. 노란 고리가 틀린 학생이에요.` : '모든 학생을 맞혔어요! 이 자료는 직선 하나로 나눌 수 있어요.';
        el.querySelector('#sn31').textContent = `학생 ${sel + 1} / ${D.length}`;
        el.querySelector('#c31').innerHTML = `공부 ${p[0]}시간, 수면 ${p[1]}시간<br>z = ${num(w1)}×${p[0]} + ${num(w2)}×${p[1]} + (${num(b)}) = <b>${num(zz)}</b><br>σ(z) = <b>${o.toFixed(2)}</b> → ${o >= .5 ? '합격' : '불합격'} 쪽 (합격 확률 ${o > 0.995 ? '99% 이상' : o < 0.005 ? '1% 미만' : Math.round(o * 100) + '%'})<br>정답: ${p[2] ? '합격' : '불합격'} ${(o >= .5) === (p[2] === 1) ? '<span style="color:var(--ok);font-weight:700">맞음</span>' : '<span style="color:var(--cor);font-weight:700">틀림</span>'}`;
      };
      const sync = () => { S[0].value = w1; S[1].value = w2; S[2].value = b; };
      const render = () => { draw(); panel(); };
      const stop = () => { clearInterval(timer); timer = null; el.querySelector('#f31').textContent = '자동 맞추기'; };
      // one gradient step on the mean log loss, in centred coordinates u = (x − 5) / 2.5 so both weights move at a similar pace
      const gdStep = () => {
        let a1 = w1 * 2.5, a2 = w2 * 2.5, c = b + 5 * w1 + 5 * w2, g1 = 0, g2 = 0, gc = 0;
        D.forEach(([x1, x2, y]) => { const u1 = (x1 - 5) / 2.5, u2 = (x2 - 5) / 2.5, e = sig(a1 * u1 + a2 * u2 + c) - y; g1 += e * u1; g2 += e * u2; gc += e; });
        a1 -= 2 * g1 / D.length; a2 -= 2 * g2 / D.length; c -= 2 * gc / D.length;
        w1 = clamp(a1 / 2.5, 0); w2 = clamp(a2 / 2.5, 1); b = clamp(c - 5 * w1 - 5 * w2, 2);
      };
      S.forEach((s, k) => s.addEventListener('input', () => { stop(); touch(); const v = +s.value; if (k === 0) w1 = v; else if (k === 1) w2 = v; else b = v; render(); }));
      el.querySelector('#f31').addEventListener('click', e => {
        touch(); if (timer) return stop();
        if (stats().loss < 0.09) { el.querySelector('#st31').textContent = '이미 아주 잘 맞아요. 손실이 거의 줄지 않아서 멈출게요.'; return; }
        let k = 0; e.currentTarget.textContent = '멈추기';
        const fast = matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (fast) { while (k++ < 40 && stats().loss >= 0.09) gdStep(); sync(); render(); stop(); return; }
        timer = setInterval(() => { if (!el.isConnected) return stop(); gdStep(); sync(); render(); if (++k >= 40 || stats().loss < 0.09) stop(); }, 60);
      });
      el.querySelector('#r31').addEventListener('click', () => { stop(); [w1, w2, b] = W0; sync(); render(); });
      const pick = i => { sel = (i + D.length) % D.length; render(); };
      el.querySelector('#pv31').addEventListener('click', () => pick(sel - 1));
      el.querySelector('#nx31').addEventListener('click', () => pick(sel + 1));
      const near = e => { const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, kx = vb && vb.width ? vb.width / r.width : 1, x = (e.clientX - r.left) * kx, y = (e.clientY - r.top) * kx; let best = -1, bd = 26; scr.forEach((p, i) => { const dd = Math.hypot(p[0] - x, p[1] - y); if (dd < bd) { bd = dd; best = i; } }); return best; };
      svg.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const i = near(e); if (i >= 0 && i !== sel) pick(i); });
      svg.addEventListener('click', e => { const i = near(e); if (i >= 0) { touch(); pick(i); } });
      sync(); api.ro(box, draw); panel();
    }
  },
  concept2: [
    { h: '뉴런 하나로 선 긋기', html: `<p>실험에서 본 경계선은 z = 0이 되는 곳이에요. 식으로 쓰면 w₁x₁ + w₂x₂ + b = 0, 바로 <b>직선의 방정식</b>이에요. 선의 한쪽은 z가 양수라 출력이 0.5보다 크고(합격 쪽), 다른 쪽은 0.5보다 작아요(불합격 쪽).</p>
      <p>정리하면 뉴런 하나는 "평면에 직선 하나를 긋고, 어느 쪽인지 말해 주는 장치"예요. 입력이 3개면 공간을 자르는 평평한 판이 되지만, 곧고 평평하다는 건 같아요.</p>
      <p>그럼 곧은 선 하나로는 나눌 수 없는 자료는 어떻게 할까요? 예를 들어 합격 학생이 가운데 동그랗게 모여 있다면요? 답은 뉴런을 <b>여러 개 쌓는 것</b>이에요. 다음 레슨(<a href="#l-3-2">3-2</a>)에서 직접 해 봐요.</p>` }
  ],
  field: {
    title: '350억 개의 숫자, 그중 한 번에 쓰는 건 일부',
    html: `<p>우리 팀이 실제로 학습시키는 언어 모델의 이름 끝에는 <b>35B-A3B</b>가 붙어 있어요. 35B는 숫자(파라미터)가 <b>350억 개</b>라는 뜻이에요. 그 대부분이 오늘 슬라이더로 움직인 가중치 같은 숫자예요. 여러분은 방금 3개를 손으로 맞췄어요.</p>
      <p>A3B는 "그중 한 번에 쓰는 건(Active) 약 <b>30억 개</b>"라는 뜻이에요. 이 모델은 층마다 작은 계산 묶음(전문가)을 <b>256개</b> 두고, 글 조각 하나를 처리할 때 <b>8개</b>만 골라 써요(늘 쓰는 공유 전문가는 따로 있어요). 이런 구조를 MoE라고 해요(5-5에서 배워요).</p>
      <p>16GB 그래픽카드에서 이 모델을 가르칠 때 실제로 고친 숫자는 <b>1,920만 개</b>뿐이었어요. 350억 개의 0.1%도 안 돼요. 나머지는 그대로 두고 작은 부분만 고치는 방법(LoRA, 5-2)을 쓴 거예요.</p>`,
    src: 'C-0019 (2026-12-10)'
  },
  quiz: [
    { q: 'w₁ = 2, w₂ = −1, b = −3인 뉴런에 입력 (4, 2)를 넣었어요. z와 판단은?', o: ['z = 3, 합격 쪽(σ > 0.5)', 'z = −3, 불합격 쪽(σ < 0.5)', 'z = 7, 합격 쪽(σ > 0.5)'], a: 0,
      ex: ['맞아요. 2×4 + (−1)×2 + (−3) = 8 − 2 − 3 = 3. z가 양수라 시그모이드 출력은 0.5보다 커요(약 0.95).', '부호를 다시 확인해 봐요. 2×4 = 8은 양수예요. 8 − 2 − 3 = 3이에요.', 'w₂가 −1이라 두 번째 항은 −2예요. 8 + 2 − 3 = 7로 계산하면 안 돼요.'] },
    { q: '시그모이드 출력이 정확히 0.5인 점은 어디에 있을까요?', o: ['합격 쪽 한가운데', '경계선 바로 위 (z = 0)', '그림 바깥'], a: 1,
      ex: ['합격 쪽 깊숙이 들어가면 z가 커져서 출력이 1에 가까워져요.', '맞아요. σ(0) = 1 ÷ (1 + 1) = 0.5예요. z = 0인 점들이 모인 게 바로 경계선이에요.', 'z = 0인 점은 그림 안의 경계선 위에 있어요.'] },
    { q: '가중치는 그대로 두고 편향 b만 키우면 경계선은?', o: ['기울기는 그대로, 평행하게 움직인다', '기울기가 바뀐다', '선이 두 개가 된다'], a: 0,
      ex: ['맞아요. 선의 기울어진 정도는 w₁과 w₂의 비율이 정해요. b는 선을 평행하게 옮겨요. w₁, w₂가 양수라면 합격 쪽이 넓어져요.', '기울기는 w₁과 w₂가 정해요. 실험에서 b 슬라이더만 움직여 확인해 보세요.', '뉴런 하나는 언제나 직선 하나만 그어요.'] }
  ],
  summary: ['[[인공 뉴런]]은 입력에 [[가중치]]를 곱해 더하고 [[편향]]을 더한 z를 계산해요.', '시그모이드는 z를 0~1의 "켜진 정도"로 바꿔요. z = 0이면 0.5, 그곳이 경계선이에요.', '뉴런 하나는 직선 하나로 나눠요. 가중치는 선의 기울기, 편향은 위치를 정해요.'],
  more: `<p style="margin-top:10px">입력 x = (x₁, x₂), 가중치 w = (w₁, w₂), 편향 b일 때 뉴런의 출력은</p>
    <p style="text-align:center;font-size:18px"><code>z = w · x + b,   ŷ = σ(z) = 1 / (1 + e<sup>−z</sup>)</code></p>
    <p>"자동 맞추기"가 줄이는 손실은 L = −평균[ y·log ŷ + (1 − y)·log(1 − ŷ) ]이에요(4-2에서 다시 만나요). 이 손실의 기울기는 아주 간단해서 ∂L/∂w = 평균[(ŷ − y)·x], ∂L/∂b = 평균(ŷ − y)예요. 실험의 자료로 직접 해 볼 수 있어요.</p>
    <pre><code>import numpy as np
X = np.array([[7,7],[8,5],[6,8],[9,6],[8,8],[6.5,6.5],[9,4.5],[5,8.5],
              [2,6],[3,8],[4,5],[6,3],[1,8],[5,6],[7,3.5],[3,4],[8,2],[4,7]])
y = np.array([1]*8 + [0]*10)
sig = lambda z: 1 / (1 + np.exp(-z))
U = (X - 5) / 2.5                  # 가운데를 0으로 옮겨 계산을 안정시켜요
a, c = np.zeros(2), 0.0
for step in range(40):             # 경사하강법 40걸음, 학습률 2
    e = sig(U @ a + c) - y
    a -= 2 * U.T @ e / len(y); c -= 2 * e.mean()
w = a / 2.5; b = c - 5 * w.sum()   # 원래 단위(시간)로 되돌리기
print(w.round(2), round(b, 1), (sig(X @ w + b) >= 0.5).astype(int) == y)</code></pre>`
};
