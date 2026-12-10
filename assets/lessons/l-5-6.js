/* 5-6 배치와 이어 붙이기 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-5-6'] = {
  goals: [
    '[[배치]]를 직사각형으로 맞추느라 생기는 [[패딩]] 낭비를 계산할 수 있다.',
    '[[이어 붙이기]]로 낭비를 줄이는 방법과, 그때 생기는 경계 문제를 [[어텐션 마스크]]로 막는 법을 설명할 수 있다.',
    '정확성은 실제와 같은 장치에서, 속도 비교는 같은 배치 크기에서 확인해야 하는 이유를 말할 수 있다.'
  ],
  story: {
    html: `<p>수학여행 버스에 반마다 버스 한 대씩 태운다고 해 봐요. 학생이 40명인 반도 있고 12명인 반도 있어요. 버스는 모두 45인승이라 빈자리가 잔뜩 생겨요. 빈 버스도 기름은 똑같이 먹죠.</p>
    <p style="margin:0">빈자리를 없애려면 여러 반을 한 버스에 <b>이어서</b> 태우면 돼요. 버스 수가 확 줄어요. 대신 규칙이 하나 생겨요. 반끼리 섞여 앉아도 <b>다른 반 대화에는 끼면 안 돼요</b>. 버스 안에 칸막이를 세워야 해요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="12" y="20" width="196" height="54" rx="12" fill="var(--bg)"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${22 + i * 20}" y="32" width="14" height="30" rx="4" fill="${i < 4 ? 'var(--ink)' : 'var(--bg3)'}"/>`).join('')}<rect x="12" y="96" width="196" height="54" rx="12" fill="var(--bg)"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${22 + i * 20}" y="108" width="14" height="30" rx="4" fill="${i < 4 ? 'var(--ink)' : i < 8 ? 'var(--blue)' : 'var(--bg3)'}"/>`).join('')}<path d="M99 102v42" stroke="var(--cor)" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  concept: [
    { h: '패딩: 빈칸도 계산해요', html: `<p>GPU는 [[행렬]]을 한꺼번에 계산할 때 빨라요(<a href="#l-1-6">1-6</a>). 그래서 문장 여러 개를 한 [[배치]]로 묶을 때 <b>직사각형</b>으로 맞춰야 해요. 가장 긴 문장에 맞추고, 짧은 문장 뒤는 의미 없는 빈 토큰으로 채워요. 이것이 [[패딩]]이에요.</p>
      <p>예를 들어 길이가 120, 40, 300, 80 토큰인 문장 네 개를 한 배치로 묶으면, 네 줄 모두 300칸이 돼요.</p>
      <p class="eq">계산한 칸 4 × 300 = 1,200 · 실제 토큰 540 · 낭비 55%</p>
      <p>절반 넘게 빈칸을 계산한 셈이에요. 빈칸은 손실 계산에서는 빼지만, 계산 시간과 메모리는 똑같이 써요.</p>` },
    { h: '이어 붙이기: 한 줄에 여러 문장', html: `<p>[[이어 붙이기]](packing)는 줄 길이를 정해 두고(예: 2,048토큰), 그 안에 문장을 차례로 <b>이어서</b> 채우는 방법이에요. 빈칸은 각 줄의 끝에만 조금 남아요. 같은 자료를 훨씬 적은 줄로 담을 수 있어요.</p>
      <p>직접 해 보면 차이가 얼마나 큰지 바로 보여요.</p>` }
  ],
  lab: {
    title: '배치 짐 싸기', sub: '길이가 제각각인 문장 32개 · 단순화한 예시',
    predict: { q: '길이가 제각각인 문장 32개를 8개씩 묶어 패딩으로 맞추면, 계산한 칸 중 빈칸은 대략 얼마일까요?', o: ['10% 정도', '절반 정도', '거의 없다'] },
    observe: `짧은 문장이 많고 긴 문장이 가끔 섞인 자료라서, 패딩으로 묶으면 보통 <b>절반 가까이</b>가 빈칸이에요. 묶음마다 가장 긴 문장 하나가 나머지 일곱 줄의 길이를 정하거든요. <b>길이순으로 정렬</b>해서 비슷한 길이끼리 묶으면 꽤 줄고, <b>이어 붙이기</b>를 하면 낭비가 줄 끝에만 남아 한 자릿수 %까지 떨어져요. 필요한 줄 수(계산량)도 크게 줄어요. 다만 이어 붙인 줄에는 문장 여러 개가 한 줄에 같이 있어요. 아래에서 그게 왜 위험한지 봐요.`,
    mount(el, api) {
      const $ = q => el.querySelector(q);
      const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const MODES = [['pad', '패딩'], ['sort', '길이순 + 패딩'], ['pack', '이어 붙이기']];
      let seed = 3, lens = [], mode = 'pad', L = 1024, touched = false, focus = -1;
      const gen = () => { const r = rng(seed); lens = Array.from({ length: 32 }, () => 30 + Math.floor(450 * r() ** 2.2)); };
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="p56" style="height:clamp(300px,62vw,420px);background:var(--bg);border-radius:14px"><svg role="img" aria-label="배치 격자: 줄마다 문장과 빈칸"></svg></div>
          <p class="small" style="margin:8px 0 0">한 줄 = 배치의 한 줄 · 칠한 칸 = 실제 토큰(문장마다 진하기를 번갈아) · 옅은 칸 = 패딩</p>
        </div>
        <div class="ctrls">
          <div><div class="bigl">묶는 방법</div><div class="seg" role="group" aria-label="묶는 방법" id="m56">${MODES.map(m => `<button data-m="${m[0]}">${m[1]}</button>`).join('')}</div></div>
          <div id="Lw56" hidden><div class="bigl">줄 길이 (이어 붙이기)</div><div class="seg" role="group" aria-label="줄 길이" id="L56">${[512, 1024, 2048].map(v => `<button data-l="${v}">${v.toLocaleString('ko-KR')}</button>`).join('')}</div></div>
          <div class="row" style="gap:22px"><div><div class="bigl">빈칸(낭비)</div><div class="big" id="w56">-</div></div><div><div class="bigl">필요한 줄 수</div><div class="big" id="r56">-</div></div></div>
          <div class="small" id="d56" style="background:var(--bg);border-radius:10px;padding:10px 12px;line-height:1.55"></div>
          <button id="n56">새 자료 뽑기</button>
        </div></div>`;
      const box = $('#p56'), svg = box.querySelector('svg');
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const layout = () => {
        const idx = lens.map((_, i) => i);
        if (mode === 'pack') {
          const rows = [];
          idx.forEach(i => { let r = rows.find(x => x.used + lens[i] <= L); if (!r) { r = { used: 0, items: [] }; rows.push(r); } r.items.push(i); r.used += lens[i]; });
          return { rows: rows.map(r => ({ items: r.items, width: L })), groups: [] };
        }
        if (mode === 'sort') idx.sort((a, b) => lens[a] - lens[b]);
        const rows = [], groups = [];
        for (let b = 0; b < 4; b++) { const g = idx.slice(b * 8, b * 8 + 8), w = Math.max(...g.map(i => lens[i])); groups.push(rows.length); g.forEach(i => rows.push({ items: [i], width: w })); }
        return { rows, groups };
      };
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const { rows, groups } = layout(), real = lens.reduce((a, b) => a + b, 0), cells = rows.reduce((a, r) => a + r.width, 0), waste = 1 - real / cells;
        const maxW = Math.max(...rows.map(r => r.width)), lx = 8, rx = 8, top = 22, gapG = mode === 'pack' ? 0 : 6;
        const rh = Math.min(18, (H - top - 10 - gapG * 3) / Math.max(rows.length, 8)), sx = (W - lx - rx) / maxW;
        let g = `<text x="${lx}" y="15" font-size="12" fill="var(--ink2)">0</text><text x="${W - rx}" y="15" text-anchor="end" font-size="12" fill="var(--ink2)">${maxW.toLocaleString('ko-KR')}토큰</text>`, y = top, k = 0;
        rows.forEach((r, ri) => {
          if (gapG && groups.includes(ri) && ri) y += gapG;
          g += `<rect x="${lx}" y="${y.toFixed(1)}" width="${(r.width * sx).toFixed(1)}" height="${(rh - 2).toFixed(1)}" rx="3" fill="var(--bg3)"/>`;
          let x = lx;
          r.items.forEach(i => { const w = lens[i] * sx; g += `<rect data-i="${i}" x="${(x + 0.5).toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(1, w - 1).toFixed(1)}" height="${(rh - 2).toFixed(1)}" rx="3" fill="${k++ % 2 ? 'var(--blue)' : 'var(--ink)'}" opacity="${focus === -1 || focus === i ? 1 : 0.3}"/>`; x += w; });
          y += rh;
        });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
        $('#w56').textContent = Math.round(waste * 100) + '%';
        $('#r56').textContent = rows.length + '줄';
        $('#d56').innerHTML = `실제 토큰 <b style="color:var(--ink)">${real.toLocaleString('ko-KR')}</b> · 계산한 칸 <b style="color:var(--ink)">${cells.toLocaleString('ko-KR')}</b><br>${mode === 'pack' ? `줄 하나에 문장이 평균 ${(32 / rows.length).toFixed(1)}개 들어 있어요.` : `묶음 4개(8줄씩) · 묶음마다 가장 긴 문장: ${groups.map((s, b) => rows[s].width).join(', ')}토큰`}`;
        el.querySelectorAll('#m56 button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mode));
        el.querySelectorAll('#L56 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === L));
        $('#Lw56').hidden = mode !== 'pack';
      };
      el.querySelectorAll('#m56 button').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; draw(); touch(); }));
      el.querySelectorAll('#L56 button').forEach(b => b.addEventListener('click', () => { L = +b.dataset.l; draw(); touch(); }));
      $('#n56').addEventListener('click', () => { seed++; gen(); draw(); touch(); });
      gen(); api.ro(box, draw);
    }
  },
  concept2: [
    { h: '경계 문제: 옆 문장을 엿보면 안 돼요', html: `<p>이어 붙인 줄을 그대로 모델에 넣으면 문제가 생겨요. [[어텐션]](<a href="#l-4-5">4-5</a>)은 각 토큰이 <b>앞에 있는 모든 토큰</b>을 볼 수 있게 되어 있어요. 그러면 둘째 문장의 토큰이 첫째 문장까지 들여다봐요. 학습 때는 없을 정보를 보고 배우는 거라, 모델이 엉뚱한 연결을 익힐 수 있어요.</p>
      <p>그래서 [[어텐션 마스크]]로 칸막이를 세워요. 각 토큰은 <b>자기 문장 안의 앞 토큰만</b> 보게 하고, 위치 번호도 문장마다 0부터 다시 세요. 실제 학습 도구는 "문장이 어디서 끊기는지" 목록을 계산 커널에 넘겨서 이 칸막이를 지켜요.</p>` }
  ],
  lab2: {
    title: '칸막이 세우기', sub: '문장 3개를 한 줄에 이어 붙인 예시 · 어텐션 마스크 보기',
    lead: '격자의 가로줄은 "보는 토큰", 세로줄은 "보이는 토큰"이에요. 칠해진 칸은 볼 수 있다는 뜻이에요. 토큰을 눌러 그 토큰이 무엇을 보는지 확인하고, 칸막이를 켜고 꺼 보세요.',
    observe: '칸막이가 없으면 둘째, 셋째 문장의 토큰이 앞 문장을 들여다봐요. 빨간 칸이 그 새는 곳이에요. 칸막이를 켜면 격자가 <b>문장별 작은 삼각형</b>으로 쪼개지고, 위치 번호도 문장마다 0부터 다시 시작해요. 세 문장을 따로따로 넣은 것과 똑같은 계산이 돼요. 이게 이어 붙이기가 "공짜로 빨라지는" 조건이에요.',
    mount(el, api) {
      const $ = q => el.querySelector(q);
      const S = [['2+3', '=', '5', '끝'], ['수도는', '서울', '끝'], ['사과는', '빨갛', '다', '끝']];
      const tok = [], seg = [];
      S.forEach((s, k) => s.forEach(t => { tok.push(t); seg.push(k); }));
      const n = tok.length, pos = tok.map((_, i) => i - seg.indexOf(seg[i]));
      let iso = false, q = 5, touched = false;
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="a56" style="height:clamp(300px,70vw,420px);background:var(--bg);border-radius:14px"><svg role="img" aria-label="어텐션 마스크 격자"></svg></div>
        </div>
        <div class="ctrls">
          <button id="i56" aria-pressed="false" style="justify-content:flex-start">칸막이(문장 경계 지키기): 꺼짐</button>
          <div><div class="bigl">새는 칸 (다른 문장을 보는 칸)</div><div class="big" id="lk56">-</div></div>
          <div><div class="bigl">토큰을 골라 보세요</div><div class="row" id="t56" style="gap:6px">${tok.map((t, i) => `<button data-q="${i}" style="min-height:40px;padding:0 12px;font-size:15px">${t}</button>`).join('')}</div></div>
          <p id="x56" aria-live="polite" style="margin:0;font-size:16px;min-height:4.6em"></p>
        </div></div>`;
      const box = $('#a56'), svg = box.querySelector('svg');
      const can = (i, j) => j <= i && (!iso || seg[i] === seg[j]);
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const lw = Math.min(64, W * 0.2), side = Math.min(W - lw - 10, H - lw - 10), c = side / n, x0 = lw + (W - lw - 10 - side) / 2, y0 = lw;
        let g = '', leak = 0;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          const ok = can(i, j), lk = ok && seg[i] !== seg[j]; if (lk) leak++;
          const f = !ok ? 'var(--bg2)' : lk ? 'var(--cor)' : seg[j] % 2 ? 'var(--blue)' : 'var(--ink)';
          g += `<rect x="${(x0 + j * c + 1).toFixed(1)}" y="${(y0 + i * c + 1).toFixed(1)}" width="${(c - 2).toFixed(1)}" height="${(c - 2).toFixed(1)}" rx="2" fill="${f}" opacity="${!ok ? 1 : i === q ? 1 : 0.42}"/>`;
        }
        const fs = Math.max(10, Math.min(13, c * 0.42));
        for (let i = 0; i < n; i++) {
          g += `<text x="${x0 - 6}" y="${(y0 + i * c + c / 2 + 4).toFixed(1)}" text-anchor="end" font-size="${fs}" font-weight="${i === q ? 700 : 400}" fill="${i === q ? 'var(--ink)' : 'var(--ink2)'}">${tok[i]}</text>`;
          g += `<text transform="translate(${(x0 + i * c + c / 2 + 4).toFixed(1)} ${y0 - 6}) rotate(-60)" font-size="${fs}" fill="var(--ink2)">${tok[i]}</text>`;
        }
        if (iso) { let s = 0; S.forEach(t => { g += `<rect x="${(x0 + s * c).toFixed(1)}" y="${(y0 + s * c).toFixed(1)}" width="${(t.length * c).toFixed(1)}" height="${(t.length * c).toFixed(1)}" fill="none" stroke="var(--ink2)" stroke-width="1" stroke-dasharray="3 3"/>`; s += t.length; }); }
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
        $('#lk56').textContent = leak + '칸';
        const seen = tok.map((t, j) => can(q, j) ? j : -1).filter(j => j >= 0), other = seen.filter(j => seg[j] !== seg[q]);
        $('#x56').innerHTML = `<b>‘${tok[q]}’</b>(위치 번호 ${iso ? pos[q] : q})이 보는 토큰: ${seen.map(j => seg[j] !== seg[q] ? `<span style="color:var(--cor);font-weight:700">${tok[j]}</span>` : tok[j]).join(' · ')}${other.length ? `<br>다른 문장 토큰 ${other.length}개가 섞였어요.` : '<br>자기 문장만 봐요.'}`;
        $('#i56').setAttribute('aria-pressed', iso); $('#i56').textContent = `칸막이(문장 경계 지키기): ${iso ? '켜짐' : '꺼짐'}`;
        el.querySelectorAll('#t56 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === q));
      };
      $('#i56').addEventListener('click', () => { iso = !iso; draw(); if (!touched) { touched = true; api.reveal(); } });
      el.querySelectorAll('#t56 button').forEach(b => b.addEventListener('click', () => { q = +b.dataset.q; draw(); if (!touched) { touched = true; api.reveal(); } }));
      api.ro(box, draw);
    }
  },
  field: {
    title: '"새어 든다"던 판정이 뒤집힌 날',
    html: `<p>우리 팀은 35B 모델 학습을 빠르게 하려고 이어 붙이기를 켜려 했어요. 먼저 칸막이가 제대로 서는지 시험했죠. 컴퓨터 CPU에서 작은 모델로 시험해 보니, 계산 코드가 문장 경계 목록을 무시하고 문장을 섞었어요. 그래서 "이어 붙이면 새어 든다, 따로 막는 패치가 필요하다"고 기록했어요.</p>
      <p>그런데 실제 학습은 GPU에서 돌아요. GPU에는 전용 계산 커널이 설치돼 있었고, 그 커널은 경계를 <b>제대로 지켰어요</b>. 경계를 지킬 수 없는 경로로 가면 조용히 섞지 않고 오류를 내도록 되어 있었고요. CPU 결과를 GPU에까지 넓혀 적용한 실수였어요. 그래서 앞의 교훈을 <b>정정</b>하고, "정확성 검사는 학습과 <b>같은 장치·같은 커널</b>에서"를 규칙으로 남겼어요.</p>
      <p>또 하나 배운 것이 있어요. 실제 모델에서는 이어 붙이지 않아도 배치 모양만 바뀌면 문장당 손실이 약 <b>0.10</b>씩 흔들렸어요. 그러니 "차이 0.01 이하면 통과" 같은 고정 기준은 의미가 없었어요. 잡음부터 재야 해요(<a href="#l-6-4">6-4</a>).</p>
      <p>속도도 조심했어요. 이어 붙인 쪽이 초당 133~136토큰, 기준이 91~103토큰으로 약 1.3배 빨라 보였어요. 하지만 이어 붙인 쪽은 한 단계에 문장 <b>16개</b>, 기준은 <b>8개</b>를 처리했어요. 배치 크기가 달랐던 거예요. 그래서 같은 배치 크기로 다시 재기 전까지 "이어 붙이기 이득"은 <b>미확정</b>으로 적어 두었어요(<a href="#l-6-2">6-2</a>).</p>`,
    src: 'L-0259 → L-0262(정정), L-0265, C-0021 (2026-12-10)'
  },
  quiz: [
    { q: '길이 100, 100, 100, 500 토큰인 문장 4개를 패딩으로 한 배치에 묶어요. 계산한 칸 중 빈칸의 비율은?', o: ['약 20%', '약 60%', '약 80%'], a: 1,
      ex: ['빈칸은 짧은 세 줄에 400칸씩, 합 1,200칸이에요. 전체 2,000칸 중 1,200칸이에요.', '맞아요. 4 × 500 = 2,000칸 중 실제 토큰은 800, 빈칸 1,200 → 60%예요. 긴 문장 하나가 나머지 줄 길이를 정해요.', '실제 토큰 800칸은 계산에 쓰이니 80%까지는 아니에요.'] },
    { q: '문장 여러 개를 한 줄에 이어 붙였을 때 꼭 해야 하는 일은?', o: ['줄 길이를 늘린다', '문장을 길이순으로 정렬한다', '어텐션 마스크로 각 토큰이 자기 문장만 보게 하고, 위치 번호를 문장마다 다시 센다'], a: 2,
      ex: ['줄 길이는 낭비와 메모리의 문제예요. 경계 문제는 해결하지 못해요.', '정렬은 패딩 낭비를 줄이는 다른 방법이에요. 이어 붙인 줄의 경계 문제와는 상관없어요.', '맞아요. 그래야 따로 넣은 것과 같은 계산이 돼요.'] },
    { q: '이어 붙인 쪽(한 단계 16문장)이 기준(한 단계 8문장)보다 1.3배 빨랐어요. 올바른 결론은?', o: ['이어 붙이기가 1.3배 빠르다', '배치 크기가 달라 효과가 섞였으니, 같은 배치 크기로 다시 재야 한다', 'GPU가 바뀌었을 것이다'], a: 1,
      ex: ['한 단계에 처리하는 문장 수가 두 배라, 고정 비용이 더 많은 문장에 나뉘는 효과도 섞여 있어요.', '맞아요. 바꾼 것이 두 가지(묶는 방법, 배치 크기)면 어느 쪽 덕분인지 알 수 없어요. 한 번에 하나만 바꿔요(6-2).', '같은 GPU였어요. 문제는 비교 조건이 두 가지 달랐다는 거예요.'] }
  ],
  summary: ['배치는 직사각형이어야 해서 짧은 문장 뒤를 [[패딩]]으로 채워요. 빈칸도 계산 시간과 메모리를 써요.', '[[이어 붙이기]]는 한 줄에 여러 문장을 넣어 낭비를 줄이지만, [[어텐션 마스크]]로 문장 경계를 지켜야 해요.', '정확성은 학습과 같은 장치·커널에서, 속도는 같은 배치 크기에서 비교해요. 다른 조건의 결과를 넓혀 적용하지 않아요.'],
  more: `<p style="margin-top:10px">문장 길이 ℓ<sub>1</sub>…ℓ<sub>B</sub>를 한 배치로 패딩하면 낭비율은</p>
    <p style="text-align:center;font-size:17px"><code>낭비 = 1 − Σℓ<sub>i</sub> / (B · max ℓ<sub>i</sub>)</code></p>
    <p>이어 붙이기에서는 줄 길이 L, 줄 수 R일 때 <code>낭비 = 1 − Σℓ<sub>i</sub> / (R · L)</code>이고, 경계를 지키는 마스크는 같은 문장 번호 seg와 인과(앞만 보기) 조건을 함께 써요: <code>M[i, j] = (j ≤ i) and (seg[i] = seg[j])</code>.</p>
    <pre><code>import numpy as np
lens = [120, 40, 300, 80]
print("패딩 낭비", 1 - sum(lens) / (len(lens) * max(lens)))    # 0.55

# 이어 붙이기 (앞에서부터 들어가는 줄에 넣기)
L, rows = 512, []
for n in sorted(lens, reverse=True):
    r = next((r for r in rows if sum(r) + n <= L), None)
    (r.append(n) if r else rows.append([n]))
print(rows, "낭비", 1 - sum(lens) / (len(rows) * L))

# 경계를 지키는 마스크와 위치 번호
seg = np.repeat(np.arange(3), [4, 3, 4])
i, j = np.indices((len(seg), len(seg)))
mask = (j <= i) & (seg[i] == seg[j])
pos = np.concatenate([np.arange(n) for n in [4, 3, 4]])
print(mask.astype(int)); print(pos)</code></pre>`
};
