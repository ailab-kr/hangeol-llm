/* 5-7 추론 엔진과 서빙 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-5-7'] = {
  goals: [
    '[[KV 캐시]]가 무엇을 저장하고, 왜 메모리를 많이 쓰는지 설명할 수 있다.',
    '동시 요청이 늘 때 [[처리량]]과 [[첫 토큰 시간]]이 어떻게 바뀌는지 예측하고 확인할 수 있다.',
    '추론 엔진을 공정하게 비교하는 조건과, 한 실험 안에서 엔진을 섞으면 안 되는 이유를 말할 수 있다.'
  ],
  story: {
    html: `<p>분식집 주방장이 떡볶이를 만들어요. 1인분을 끓이든 6인분을 한 냄비에 끓이든, 끓는 시간은 거의 같아요. 손님이 몰릴수록 한 번에 많이 끓이면 가게 전체가 파는 양이 쑥 늘어요.</p>
    <p style="margin:0">대신 손님 한 명은 조금 더 기다릴 수 있어요. 그리고 화구와 냄비 수는 정해져 있어서, 다 차면 새 손님은 <b>줄을 서야</b> 해요. 언어 모델 서버도 똑같아요. 냄비가 GPU, 화구 자리가 <b>KV 캐시</b> 메모리예요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="14" y="96" width="192" height="58" rx="10" fill="var(--bg)"/>${[0, 1, 2].map(i => `<ellipse cx="${52 + i * 58}" cy="96" rx="22" ry="7" fill="var(--ink)"/><rect x="${30 + i * 58}" y="70" width="44" height="26" rx="6" fill="${i < 2 ? 'var(--blue)' : 'var(--bg3)'}"/>`).join('')}${[0, 1, 2, 3].map(i => `<circle cx="${40 + i * 22}" cy="30" r="9" fill="var(--ink2)"/><rect x="${33 + i * 22}" y="40" width="14" height="16" rx="5" fill="var(--ink2)"/>`).join('')}<path d="M136 34h60" stroke="var(--ink2)" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M190 28l8 6-8 6" fill="none" stroke="var(--ink2)" stroke-width="2.5"/></svg>`
  },
  concept: [
    { h: 'KV 캐시: 앞에서 계산한 것을 메모해 두기', html: `<p>모델은 대답을 토큰 <b>하나씩</b> 만들어요(<a href="#l-4-7">4-7</a>). 새 토큰을 만들 때마다 [[어텐션]]은 앞의 모든 토큰의 키와 값(<a href="#l-4-5">4-5</a>)이 필요해요. 매번 처음부터 다시 계산하면 100번째 토큰에서는 앞 99개를, 1,000번째에서는 앞 999개를 또 계산해야 해요.</p>
      <p>그래서 한 번 계산한 키와 값을 GPU 메모리에 적어 두고 다시 써요. 이것이 [[KV 캐시]]예요. 계산은 크게 줄지만, 토큰마다 메모리를 차지해요.</p>
      <p class="eq">토큰 하나 약 0.125MB × 문서 8,192토큰 = 약 1GB (예시 모델)</p>
      <p>긴 문서를 읽는 사용자 한 명이 GPU 메모리 1GB를 차지하는 셈이에요. 사용자가 여럿이면 KV 캐시가 금방 GPU를 채워요(<a href="#l-5-4">5-4</a>).</p>` },
    { h: '두 가지 빠름: 처리량과 첫 토큰 시간', html: `<p>서버가 "빠르다"는 말에는 두 가지 뜻이 있어요.</p>
      <ul><li>[[처리량]]: 서버 전체가 1초에 만드는 토큰 수. 가게 전체 판매량이에요.</li><li>[[첫 토큰 시간]]: 질문을 보내고 첫 글자가 나오기까지 걸린 시간. 손님이 느끼는 기다림이에요.</li></ul>
      <p>대답 만들기는 두 단계예요. 먼저 질문 전체를 한꺼번에 읽어요(<b>읽기</b>, prefill). 그다음 토큰을 하나씩 써요(<b>쓰기</b>, decode). 쓰기 단계에서는 토큰 하나를 만들 때마다 모델 가중치 전체를 메모리에서 읽어 와야 해요. 그래서 여러 사람의 다음 토큰을 <b>한 번에 묶어</b> 만들면, 가중치를 한 번 읽어 여러 명 몫을 계산할 수 있어요.</p>` }
  ],
  lab: {
    title: '서빙 주방', sub: '동시 요청과 KV 캐시 · 단순화한 예시 모델(수치는 실제가 아님)',
    predict: { q: '동시에 묻는 사람이 1명에서 16명으로 늘면, 서버 전체가 1초에 만드는 토큰 수(처리량)는?', o: ['거의 그대로다', '몇 배로 늘어난다', '절반으로 준다'] },
    observe: `짧은 질문이면 1명 → 16명에서 처리량이 <b>몇 배로</b> 늘어요. 가중치를 한 번 읽어 여러 명의 토큰을 함께 만들기 때문이에요. 대신 한 사람이 느끼는 속도는 조금씩 떨어져요. 이제 <b>긴 문서</b>로 바꿔 보세요. 한 명이 KV 캐시를 많이 차지해서 동시에 받을 수 있는 사람이 확 줄어요. 그보다 많이 오면 줄을 서느라 <b>첫 토큰 시간</b>이 치솟고, 처리량은 더 오르지 않아요. KV 메모리를 늘리면 다시 받아 줄 수 있어요. 그래서 서빙에서는 KV 캐시 메모리를 직접 정해 주는 일이 중요해요.`,
    mount(el, api) {
      const $ = q => el.querySelector(q);
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const O = 512, T0 = 0.025, C1 = 0.002, PF = 8000, TOK_GB = 8192, BLK = 64;
      let N = 4, P = 1024, GB = 4, touched = false, play = !reduce;
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="kv57" style="height:clamp(200px,40vw,250px);background:var(--bg);border-radius:14px"><svg role="img" aria-label="KV 캐시 메모리 칸과 대기 줄"></svg></div>
          <div class="fig" id="ch57" style="height:clamp(250px,44vw,300px);background:var(--bg);border-radius:14px;margin-top:12px"><svg role="img" aria-label="동시 사용자 수에 따른 처리량과 첫 토큰 시간 그래프"></svg></div>
        </div>
        <div class="ctrls">
          <div class="ctl"><label for="N57">동시 사용자 <output id="No57"></output></label><input type="range" id="N57" min="1" max="32" step="1" value="4"></div>
          <div><div class="bigl">질문 길이</div><div class="seg" role="group" aria-label="질문 길이" id="P57"><button data-p="1024">짧은 질문 (1천)</button><button data-p="8192">긴 문서 (8천)</button></div></div>
          <div><div class="bigl">KV 캐시 메모리</div><div class="seg" role="group" aria-label="KV 캐시 메모리" id="G57">${[2, 4, 8].map(g => `<button data-g="${g}">${g}GB</button>`).join('')}</div></div>
          <div class="row" style="gap:22px"><div><div class="bigl">전체 처리량</div><div class="big" id="th57" style="color:var(--blue)">-</div></div><div><div class="bigl">첫 토큰까지</div><div class="big" id="tt57">-</div></div></div>
          <div class="small" id="ds57" style="background:var(--bg);border-radius:10px;padding:10px 12px;line-height:1.55"></div>
          <button id="pl57" aria-pressed="false">${reduce ? '움직임 보기' : '멈추기'}</button>
        </div></div>`;
      const kb = $('#kv57'), ks = kb.querySelector('svg'), cb = $('#ch57'), cs = cb.querySelector('svg'), NS = $('#N57');
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      // ---- 정상 상태 계산 ----
      const model = (n, p = P, gb = GB) => {
        const cap = gb * TOK_GB, slots = Math.max(0, Math.floor(cap / (p + O))), a = Math.min(n, slots);
        if (!a) return { slots, a, thr: 0, per: 0, ttft: Infinity, step: 0 };
        const step = T0 + C1 * a, req = p / PF + O * step, wait = Math.max(0, n / a - 1) * req;
        return { slots, a, step, thr: a / step, per: 1 / step, ttft: p / PF + wait, req };
      };
      const fmtS = s => !isFinite(s) ? '∞' : s < 1 ? s.toFixed(2) + '초' : s < 10 ? s.toFixed(1) + '초' : Math.round(s) + '초';
      const drawChart = () => {
        const W = cb.clientWidth, H = cb.clientHeight; if (!W) return;
        const L = 46, R = 14, half = (H - 20) / 2, xs = n => L + (n - 1) / 31 * (W - L - R);
        const pts = Array.from({ length: 32 }, (_, i) => model(i + 1)), cur = model(N);
        const tMax = Math.max(50, ...pts.map(p => p.thr)) * 1.1, fMax = Math.max(2, ...pts.map(p => isFinite(p.ttft) ? p.ttft : 0)) * 1.1;
        const panel = (y0, key, max, lab, col, fmt) => {
          const ys = v => y0 + half - 26 - Math.min(1, v / max) * (half - 44);
          let s = `<text x="${L}" y="${y0 + 14}" font-size="13" font-weight="600" fill="var(--ink)">${lab}</text><line x1="${L}" x2="${W - R}" y1="${y0 + half - 26}" y2="${y0 + half - 26}" stroke="var(--line)"/>`;
          s += `<text x="${L - 6}" y="${ys(max / 1.1) + 4}" text-anchor="end" font-size="11" fill="var(--ink2)">${fmt(max / 1.1)}</text><text x="${L - 6}" y="${y0 + half - 22}" text-anchor="end" font-size="11" fill="var(--ink2)">0</text>`;
          s += `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'}${xs(i + 1).toFixed(1)} ${ys(isFinite(p[key]) ? p[key] : max).toFixed(1)}`).join('')}" fill="none" stroke="${col}" stroke-width="2.5"/>`;
          const v = isFinite(cur[key]) ? cur[key] : max;
          s += `<circle cx="${xs(N)}" cy="${ys(v)}" r="6" fill="${col}" stroke="var(--bg)" stroke-width="2"/>`;
          return s;
        };
        let g = panel(0, 'thr', tMax, '전체 처리량 (토큰/초)', 'var(--blue)', v => Math.round(v)) + panel(half + 4, 'ttft', fMax, '첫 토큰까지 (초)', 'var(--ink)', v => v.toFixed(v < 10 ? 1 : 0));
        const sl = model(1).slots; if (sl < 32 && sl > 0) g += `<line x1="${xs(sl)}" x2="${xs(sl)}" y1="20" y2="${H - 34}" stroke="var(--cor)" stroke-dasharray="4 4"/><text x="${xs(sl) + (xs(sl) > W - 120 ? -6 : 6)}" y="${H - 38}" text-anchor="${xs(sl) > W - 120 ? 'end' : 'start'}" font-size="12" fill="var(--cor)">KV 꽉 참 (${sl}명)</text>`;
        g += `<text x="${W - R}" y="${H - 6}" text-anchor="end" font-size="12" fill="var(--ink2)">동시 사용자 1 → 32명</text>`;
        cs.setAttribute('viewBox', `0 0 ${W} ${H}`); cs.innerHTML = g;
      };
      const stats = () => {
        const m = model(N);
        $('#No57').textContent = N + '명';
        $('#th57').textContent = Math.round(m.thr);
        $('#tt57').textContent = fmtS(m.ttft);
        $('#ds57').innerHTML = m.slots ? `KV 캐시에 동시에 <b style="color:var(--ink)">${m.slots}명</b>까지 들어가요(한 명 ${(P + O).toLocaleString('ko-KR')}토큰).<br>지금 답하는 중 ${m.a}명 · 줄 선 사람 ${N - m.a}명 · 한 사람 속도 <b style="color:var(--ink)">${m.per.toFixed(0)}토큰/초</b>` : `KV 캐시가 너무 작아서 이 길이의 질문은 한 명도 받을 수 없어요.`;
        el.querySelectorAll('#P57 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.p === P));
        el.querySelectorAll('#G57 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.g === GB));
        $('#pl57').setAttribute('aria-pressed', !play); $('#pl57').textContent = play ? '멈추기' : '움직임 보기';
        drawChart();
      };
      // ---- 움직이는 서버 (시간 6배속) ----
      let reqs = [], idc = 0, last = 0, acc = 0, raf = 0;
      const syncClients = () => {
        while (reqs.length < N) reqs.push({ id: idc++, st: 'q' });
        while (reqs.length > N) { const qi = reqs.map(r => r.st).lastIndexOf('q'); reqs.splice(qi >= 0 ? qi : reqs.length - 1, 1); }
      };
      const tick = dt => {
        const cap = GB * TOK_GB; let used = reqs.filter(r => r.st !== 'q').length * (P + O);
        reqs.forEach(r => { if (r.st === 'q' && used + P + O <= cap) { r.st = 'p'; r.rem = P / PF; r.gen = 0; used += P + O; r.k = idc++; } });
        const a = Math.max(1, reqs.filter(r => r.st === 'd').length), step = T0 + C1 * a;
        reqs.forEach(r => {
          if (r.st === 'p') { r.rem -= dt; if (r.rem <= 0) { r.st = 'd'; r.gen = 0; } }
          else if (r.st === 'd') { r.gen += dt / step; if (r.gen >= O) { r.st = 'q'; } }
        });
        // 끝난 요청은 줄 맨 뒤로
        reqs.sort((x, y) => (x.st === 'q') - (y.st === 'q'));
      };
      const snapshot = () => { const m = model(N); reqs = Array.from({ length: N }, (_, i) => i < m.a ? { st: 'd', gen: O * (i + 0.5) / Math.max(1, m.a), k: i } : { st: 'q' }); };
      const drawKV = () => {
        const W = kb.clientWidth, H = kb.clientHeight; if (!W) return;
        const cap = GB * TOK_GB, per = cap / BLK, cols = 16, rows = BLK / cols, top = 26, qh = 40, gw = (W - 20) / cols, gh = Math.min(gw, (H - top - qh - 8) / rows);
        let cells = Array(BLK).fill(null), at = 0;
        reqs.filter(r => r.st !== 'q').forEach(r => {
          const res = Math.ceil((P + O) / per), fill = Math.min(res, Math.ceil(((r.st === 'p' ? P * (1 - Math.max(0, r.rem) / (P / PF)) : P) + (r.gen || 0)) / per));
          for (let b = 0; b < res && at < BLK; b++, at++) cells[at] = { k: r.k, on: b < fill };
        });
        let g = `<text x="10" y="17" font-size="13" font-weight="600" fill="var(--ink)">KV 캐시 ${GB}GB · 칸 하나 ${Math.round(per).toLocaleString('ko-KR')}토큰</text>`;
        cells.forEach((c, i) => { const x = 10 + (i % cols) * gw, y = top + Math.floor(i / cols) * gh, col = c ? (c.k % 2 ? 'var(--blue)' : 'var(--ink)') : null;
          g += `<rect x="${(x + 1).toFixed(1)}" y="${(y + 1).toFixed(1)}" width="${(gw - 2).toFixed(1)}" height="${(gh - 2).toFixed(1)}" rx="3" fill="${!c ? 'var(--bg3)' : c.on ? col : `color-mix(in srgb,${col} 22%,var(--bg))`}"/>`; });
        const q = reqs.filter(r => r.st === 'q').length, yq = top + rows * gh + 14;
        g += `<text x="10" y="${yq + 12}" font-size="13" fill="var(--ink2)">줄 선 사람 ${q}명</text>`;
        for (let i = 0; i < Math.min(q, 24); i++) g += `<circle cx="${112 + i * 12}" cy="${yq + 8}" r="4.5" fill="var(--ink2)"/>`;
        ks.setAttribute('viewBox', `0 0 ${W} ${H}`); ks.innerHTML = g;
      };
      const frame = t => {
        raf = 0; if (!el.isConnected) return;
        if (!play) return;
        const dt = Math.min(0.1, (t - (last || t)) / 1000); last = t; acc += dt;
        for (let i = 0; i < 6; i++) tick(dt);
        if (acc > 0.06) { acc = 0; drawKV(); }
        raf = requestAnimationFrame(frame);
      };
      const start = () => { if (!raf && play) { last = 0; raf = requestAnimationFrame(frame); } };
      const changed = () => { syncClients(); if (!play) snapshot(); stats(); drawKV(); start(); touch(); };
      NS.addEventListener('input', () => { N = +NS.value; changed(); });
      el.querySelectorAll('#P57 button').forEach(b => b.addEventListener('click', () => { P = +b.dataset.p; reqs.forEach(r => { r.st = 'q'; }); changed(); }));
      el.querySelectorAll('#G57 button').forEach(b => b.addEventListener('click', () => { GB = +b.dataset.g; reqs.forEach(r => { r.st = 'q'; }); changed(); }));
      $('#pl57').addEventListener('click', () => { play = !play; if (!play) { cancelAnimationFrame(raf); raf = 0; snapshot(); drawKV(); } stats(); start(); touch(); });
      syncClients(); if (!play) snapshot();
      api.ro(kb, drawKV); api.ro(cb, drawChart); stats(); start();
    }
  },
  concept2: [
    { h: '추론 엔진: 같은 모델, 다른 주방', html: `<p>모델 파일을 받아 실제로 대답을 만들어 주는 프로그램을 <b>추론 엔진</b>이라고 해요. 대표적으로 llama.cpp와 vLLM이 있어요. 같은 모델이라도 엔진마다 잘하는 일이 달라요.</p>
      <ul><li><b>묶는 방법</b>: 끝난 요청 자리에 새 요청을 바로 끼워 넣는지, KV 캐시를 작은 칸으로 나눠 빈틈없이 쓰는지.</li><li><b>계산 커널</b>: 같은 행렬 곱도 GPU에 맞춘 코드가 더 빨라요.</li><li><b>숫자 형식</b>: 엔진마다 쓰는 [[양자화]] 형식이 달라요(<a href="#l-5-3">5-3</a>). 형식이 다르면 숫자가 조금씩 달라지고, 그러면 대답도 달라질 수 있어요.</li></ul>
      <p>그래서 엔진을 비교할 때는 같은 GPU, 같은 메모리 한도, 같은 질문, 같은 출력 길이로 재야 해요. 첫 묶음은 준비 운동이라 버리고요. 아래 표가 그렇게 잰 실제 결과예요.</p>` }
  ],
  lab2: {
    title: '엔진 비교표 읽기', sub: '실제 측정값 · 같은 GPU 2장, 카드당 15GiB 한도, 같은 질문, 출력 정확히 512토큰',
    lead: '작업 모양과 동시 요청 수를 골라 두 엔진의 생성 처리량(토큰/초)을 비교해 보세요. 마지막 버튼으로 두 엔진의 대답이 같은지도 확인해 보세요.',
    observe: '모든 칸에서 vLLM이 빨랐지만 배수는 <b>1.6배에서 5배까지</b> 들쭉날쭉해요. 동시 16명에서는 llama.cpp가 슬롯이 12개라 4명이 기다렸다는 점도 표에 함께 적어야 해요. 그리고 가장 중요한 것: 같은 질문 10개에 두 엔진의 대답이 <b>하나도</b> 같지 않았어요. 숫자 형식(양자화)이 달라서예요. 빠르다고 실험 도중에 엔진을 바꾸면, 결과가 달라진 이유가 공부 때문인지 엔진 때문인지 알 수 없게 돼요.',
    mount(el, api) {
      const $ = q => el.querySelector(q);
      const D = { sc: ['짧은 새 질문 (1천 토큰)', [112, 501], [236, 783]], lc: ['긴 새 문서 (8.2천 토큰)', [67, 284], [168, 275]], lw: ['같은 문서 + 새 질문 (8천 캐시)', [92, 464], [267, 487]] };
      let w = 'lw', n = 8, showEq = false, touched = false;
      el.innerHTML = `<div class="labgrid"><div>
          <div id="b57"></div>
          <div id="eq57" style="margin-top:14px"></div>
        </div>
        <div class="ctrls">
          <div><div class="bigl">작업 모양</div><div class="row" id="w57" role="group" aria-label="작업 모양" style="gap:6px">${Object.keys(D).map(k => `<button data-w="${k}" style="font-size:15px">${D[k][0]}</button>`).join('')}</div></div>
          <div><div class="bigl">동시 요청</div><div class="seg" role="group" aria-label="동시 요청" id="n57"><button data-n="8">8개</button><button data-n="16">16개</button></div></div>
          <div><div class="bigl">vLLM ÷ llama.cpp</div><div class="big" id="r57">-</div></div>
          <button id="e57" aria-pressed="false">대답이 같은지 비교하기</button>
        </div></div>`;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const render = () => {
        const [lab, a8, a16] = D[w], v = n === 8 ? a8 : a16, mx = 800;
        const bar = (name, val, col, note) => `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:12px 0;font-size:15px"><span>${name}</span><b style="font-variant-numeric:tabular-nums">${val} 토큰/초</b><div style="grid-column:1/-1;height:22px;background:var(--bg);border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${val / mx * 100}%;background:${col};transition:width .3s"></i></div>${note ? `<span class="small" style="grid-column:1/-1">${note}</span>` : ''}</div>`;
        $('#b57').innerHTML = `<div class="small" style="font-weight:600">${lab} · 동시 ${n}개</div>` + bar('llama.cpp (Q4_K_M, 층 나눠 올리기)', v[0], 'var(--ink2)', n === 16 ? '슬롯이 12개라 4개 요청은 기다렸어요.' : '') + bar('vLLM (NVFP4, GPU 2장이 함께 계산)', v[1], 'var(--blue)', '') +
          (w === 'lw' && n === 8 ? `<p class="small" style="margin:6px 0 0">첫 토큰까지(중앙값): llama.cpp <b style="color:var(--ink)">11.1초</b> · vLLM <b style="color:var(--ink)">0.9초</b></p>` : '') +
          `<p class="small" style="margin:6px 0 0">llama.cpp는 한 번만 쟀고, 긴 문서 8개 측정이 시간에 따라 초당 167에서 67까지 흔들렸어요. 배수는 "관찰" 수준으로 읽어요.</p>`;
        $('#r57').textContent = (v[1] / v[0]).toFixed(1) + '배';
        $('#eq57').innerHTML = showEq ? `<div class="small" style="font-weight:600;margin-bottom:8px">같은 질문 10개, 가장 확률 높은 토큰만 고르기(greedy)</div><div style="display:flex;gap:6px;flex-wrap:wrap">${Array.from({ length: 10 }, (_, i) => `<span style="display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:color-mix(in srgb,var(--cor) 18%,var(--bg));color:var(--cor);font-weight:700;font-size:14px" title="질문 ${i + 1}: 다름">✕</span>`).join('')}</div><p style="margin:10px 0 0;font-size:16px"><b>0 / 10 일치.</b> 대답이 처음 0~37글자 안에서 갈라졌어요.</p>` : '';
        el.querySelectorAll('#w57 button').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === w));
        el.querySelectorAll('#n57 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === n));
        $('#e57').setAttribute('aria-pressed', showEq);
      };
      el.querySelectorAll('#w57 button').forEach(b => b.addEventListener('click', () => { w = b.dataset.w; render(); touch(); }));
      el.querySelectorAll('#n57 button').forEach(b => b.addEventListener('click', () => { n = +b.dataset.n; render(); touch(); }));
      $('#e57').addEventListener('click', () => { showEq = !showEq; render(); touch(); });
      render();
    }
  },
  field: {
    title: '더 빠른 엔진을 찾았지만, 섞지는 않았어요',
    html: `<p>우리 팀은 35B MoE 모델로 공부 자료를 대량으로 만들어요. 16GB GPU 2장에서 두 엔진을 같은 조건으로 비교했어요. 같은 비교 스크립트와 질문, 정확히 512토큰 출력, 첫 묶음은 버리고, 카드당 메모리 한도도 똑같이 15GiB로 맞췄어요.</p>
      <p>결과는 vLLM이 생성 처리량에서 약 <b>1.6~5배</b>, 긴 문서를 캐시해 둔 작업에서 첫 토큰까지 <b>0.9초</b>(llama.cpp는 11.1초)였어요. 다만 그냥 켜지는 않았어요. 기본 설정은 KV 캐시를 0.18GiB밖에 남기지 않아, 1만 6천 토큰짜리 요청을 하나도 받지 못했어요. KV를 8비트로 줄이고 KV 메모리 크기를 직접 정해 준 뒤에야 13만 토큰이 들어갔어요.</p>
      <p>그리고 같은 질문 10개의 대답이 <b>0/10</b> 일치했어요. 그래서 규칙을 정했어요. <b>한 실험 안에서는 엔진 하나만</b> 쓰고, 자료 묶음마다 어느 엔진으로 만들었는지 기록해요. 사용자가 한두 명인 앱이나 GPU 한 장 환경은 여전히 llama.cpp를 써요. vLLM은 16GB 한 장에는 들어가지 않았거든요.</p>`,
    src: 'R-0148, L-0263, C-0021 (2026-12-10)'
  },
  quiz: [
    { q: 'KV 캐시가 하는 일로 알맞은 것은?', o: ['앞 토큰들의 키와 값을 저장해, 새 토큰마다 다시 계산하지 않게 한다', '모델 가중치를 압축해서 저장한다', '사용자의 지난 대화를 저장해 맞춤 답을 준다'], a: 0,
      ex: ['맞아요. 계산을 아끼는 대신 토큰마다 메모리를 차지해요. 긴 문서일수록 많이 차지해요.', '가중치를 줄이는 건 양자화예요(5-3).','KV 캐시는 한 요청 안에서 계산을 재사용하는 메모예요. 대화 기록 저장 기능이 아니에요.'] },
    { q: '짧은 질문의 동시 요청을 1개에서 16개로 늘렸어요(KV 캐시는 넉넉해요). 보통 어떻게 될까요?', o: ['전체 처리량도, 한 사람이 느끼는 속도도 모두 오른다', '전체 처리량은 크게 오르고, 한 사람이 느끼는 속도는 조금 떨어진다', '둘 다 떨어진다'], a: 1,
      ex: ['한 번에 묶는 사람이 많아지면 한 단계가 조금 길어져요. 그래서 한 사람 속도는 떨어져요.', '맞아요. 가중치를 한 번 읽어 여러 명의 토큰을 함께 만드니 전체는 늘고, 한 단계가 조금 길어져 각자는 약간 느려져요.', 'KV 캐시가 넉넉하면 전체 처리량은 늘어요. 줄을 서기 시작하면 그때 문제가 생겨요.'] },
    { q: '실험 자료 절반은 엔진 A로, 나머지 절반은 더 빠른 엔진 B로 만들면?', o: ['빠르니 좋다. 결과에는 영향이 없다', 'greedy로 고르면 대답이 항상 같으니 괜찮다', '숫자 형식과 계산이 달라 대답 분포가 바뀌므로, 결과 차이가 엔진 때문인지 알 수 없게 된다'], a: 2,
      ex: ['실제로 같은 질문 10개의 대답이 0/10 일치했어요. 자료 분포가 바뀌어요.', 'greedy도 숫자 형식이 다르면 확률이 미세하게 달라져 다른 토큰을 골라요. 실제로 0/10 일치였어요.', '맞아요. 비교하려는 것 말고 다른 조건이 함께 바뀌는 교란이에요(6-2). 한 실험에는 한 엔진을 써요.'] }
  ],
  summary: ['[[KV 캐시]]는 앞 토큰의 키·값을 저장해 계산을 아끼지만, 토큰마다 메모리를 차지해 동시 사용자 수를 제한해요.', '동시 요청을 묶으면 [[처리량]]이 크게 늘고 한 사람 속도는 조금 줄어요. KV가 차면 줄을 서느라 [[첫 토큰 시간]]이 치솟아요.', '엔진 비교는 같은 GPU·한도·질문·출력 길이로 하고, 한 실험 안에서는 엔진을 섞지 않아요.'],
  more: `<p style="margin-top:10px">토큰 하나의 KV 캐시 크기는 층 수 L, KV 머리 수 h, 머리 크기 d<sub>h</sub>, 숫자 하나의 바이트 b일 때</p>
    <p style="text-align:center;font-size:17px"><code>KV(토큰 1개) = 2 · L · h · d<sub>h</sub> · b</code> &nbsp; (2 = 키와 값)</p>
    <p>예시 모델 L = 32, h = 8, d<sub>h</sub> = 128, 16비트(b = 2)면 2·32·8·128·2 = 131,072바이트 = 0.125MB예요. 8,192토큰이면 1GiB. 실험의 서버는 한 단계 시간을 <code>t(b) = 0.025 + 0.002·b</code>초로 단순화했어요. 그러면 처리량은 <code>b / t(b)</code>, 한 사람 속도는 <code>1 / t(b)</code>예요.</p>
    <pre><code>L, h, dh, nbytes = 32, 8, 128, 2
kv_tok = 2 * L * h * dh * nbytes            # 131072 바이트
cap = 4 * 2**30 // kv_tok                    # KV 4GiB에 들어가는 토큰 수
for prompt in (1024, 8192):
    slots = cap // (prompt + 512)            # 동시에 받을 수 있는 사람
    for n in (1, 4, 16):
        b = min(n, slots); t = 0.025 + 0.002 * b
        print(prompt, n, "처리량", round(b / t), "토큰/초", "한 사람", round(1 / t))</code></pre>`
};
