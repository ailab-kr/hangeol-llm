/* 1-6 행렬 곱: 한 번에 많이 계산하기 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-1-6'] = {
  goals: [
    '행렬 곱의 한 칸이 "한 행과 한 열의 내적"이라는 것을 직접 계산해 보인다.',
    '행렬이 커질 때 곱셈 횟수가 얼마나 빨리 늘어나는지 말할 수 있다.',
    'GPU가 AI 계산에 쓰이는 이유를 "한꺼번에 계산"으로 설명할 수 있다.'
  ],
  story: {
    html: `<p>지우와 민준이가 분식집에서 주문했어요. 지우는 떡볶이 2, 김밥 1. 민준이는 떡볶이 1, 김밥 2, 순대 1. 메뉴판에는 메뉴마다 가격과 열량이 적혀 있어요.</p>
    <p style="margin:0">두 사람의 <b>총 가격</b>과 <b>총 열량</b>을 구하려면? 주문표 한 줄과 메뉴판 한 열을 짝지어 "개수 × 값"을 더하면 돼요. 이 계산을 표 전체에 한 번에 하는 것이 <b>행렬 곱</b>이에요. AI가 하는 계산의 대부분이 바로 이거예요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/><rect x="22" y="40" width="78" height="44" rx="6" fill="#f5c542" stroke="#14171f" stroke-width="2.5"/><path d="M48 40v44M74 40v44M22 62h78" stroke="#14171f" stroke-width="2"/><text x="111" y="68" text-anchor="middle" font-size="20" font-weight="700" fill="#14171f">×</text><rect x="124" y="26" width="52" height="72" rx="6" fill="#eceffd" stroke="#14171f" stroke-width="2.5"/><path d="M150 26v72M124 50h52M124 74h52" stroke="#14171f" stroke-width="2"/><text x="72" y="134" text-anchor="middle" font-size="20" font-weight="700" fill="#14171f">=</text><rect x="96" y="112" width="52" height="40" rx="6" fill="#e5484d" stroke="#14171f" stroke-width="2.5"/><path d="M122 112v40M96 132h52" stroke="#14171f" stroke-width="2"/></svg>`
  },
  concept: [
    { h: '표와 표의 곱', html: `<p>숫자를 가로세로로 늘어놓은 표를 <b>행렬</b>이라고 불러요. 가로줄은 <b>행</b>, 세로줄은 <b>열</b>이에요. 주문표는 2행 3열(사람 2명 × 메뉴 3개), 메뉴판은 3행 2열(메뉴 3개 × 가격·열량)이에요.</p>
      <p>결과 표의 한 칸은 "왼쪽 표의 한 행"과 "오른쪽 표의 한 열"을 칸끼리 곱해 더한 값이에요. 1-5에서 배운 <b>내적</b> 그대로예요.</p>
      <p class="eq">지우의 총 가격 = 2×4 + 1×3 + 0×5 = 11 (천 원)</p>
      <p>그래서 가운데 숫자가 맞아야 곱할 수 있어요. (2×<b>3</b>) 표와 (<b>3</b>×2) 표를 곱하면 결과는 2×2 표가 돼요.</p>` },
    { h: '모델 안은 행렬 곱으로 가득해요', html: `<p>언어 모델의 한 층은 "입력 벡터 × 가중치 행렬"이에요. 가중치 행렬의 숫자들이 바로 [[파라미터]]예요. 문장의 단어 수백 개를 한 줄씩 쌓으면 입력도 행렬이 되고, 계산 한 번이 거대한 행렬 곱이 돼요.</p>
      <p>대략 말하면, 모델이 토큰 하나를 만들 때 쓰는 파라미터 수만큼 곱셈-덧셈을 해요. 파라미터가 30억 개면 토큰 하나에 약 30억 번이에요. 이걸 빨리 하는 것이 AI 속도의 핵심이에요.</p>` }
  ],
  lab: {
    title: '행렬 곱 한 칸씩, 그리고 한꺼번에', sub: '주문표 × 메뉴판 · 속도는 단순화한 예시',
    predict: { q: 'n×n 크기의 표 두 개를 곱해요. n을 2배로 키우면 곱셈 횟수는 몇 배가 될까요?', o: ['2배', '4배', '8배'] },
    observe: `결과 칸 하나에 곱셈이 3번, 칸이 4개라서 모두 12번 곱했어요. n×n 표끼리 곱하면 결과 칸이 n²개, 칸마다 곱셈이 n번이라 모두 <b>n³번</b>이에요. 그래서 n을 2배로 키우면 곱셈은 <b>8배</b>가 돼요. 다행히 결과 칸들은 <b>서로를 기다릴 필요가 없어요</b>. 그래서 일꾼이 많으면 동시에 나눠 계산할 수 있어요. GPU는 단순한 계산을 하는 일꾼을 수천 명 가진 장치예요.`,
    mount(el, api) {
      const RA = ['지우', '민준'], CA = ['떡볶이', '김밥', '순대'], CB = ['가격', '열량'], UB = ['천 원', '백 kcal'];
      let A = [[2, 1, 0], [1, 2, 1]], B = [[4, 5], [3, 4], [5, 3]], s = 0, focus = -1, touched = false, timer = null;
      const ip = 'width:3.4em;min-height:44px;font:600 16px var(--mono);text-align:center;border:1.5px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);padding:0 2px';
      const hd = t => `<span class="small" style="text-align:center;font-size:13px;align-self:end">${t}</span>`;
      const grid = (cols, cells) => `<div style="display:grid;grid-template-columns:auto repeat(${cols},auto);gap:4px;align-items:center">${cells}</div>`;
      const ops = 'font-size:22px;font-weight:700;color:var(--ink2)';
      el.innerHTML = `<div class="labgrid"><div style="background:var(--bg2);border-radius:12px;padding:14px">
          <div style="display:flex;flex-wrap:wrap;gap:12px 10px;align-items:center;justify-content:center">
            <div><div class="small" style="font-weight:600;margin-bottom:4px">주문표 (2×3, 개수)</div>${grid(3, '<span></span>' + CA.map(hd).join('') + RA.map((r, i) => `<span class="small" style="font-size:13px">${r}</span>` + CA.map((c, k) => `<input type="number" inputmode="numeric" step="1" min="0" max="99" id="a16-${i}-${k}" aria-label="${r}의 ${c} 개수" style="${ip}">`).join('')).join(''))}</div>
            <span style="${ops}" aria-hidden="true">×</span>
            <div><div class="small" style="font-weight:600;margin-bottom:4px">메뉴판 (3×2)</div>${grid(2, '<span></span>' + CB.map(hd).join('') + CA.map((r, k) => `<span class="small" style="font-size:13px">${r}</span>` + CB.map((c, j) => `<input type="number" inputmode="numeric" step="1" min="0" max="99" id="b16-${k}-${j}" aria-label="${r}의 ${c}" style="${ip}">`).join('')).join(''))}</div>
            <span style="${ops}" aria-hidden="true">=</span>
            <div><div class="small" style="font-weight:600;margin-bottom:4px">결과 (2×2)</div>${grid(2, '<span></span>' + CB.map(hd).join('') + RA.map((r, i) => `<span class="small" style="font-size:13px">${r}</span>` + CB.map((c, j) => `<button id="c16-${i}-${j}" aria-label="${r}의 총 ${c} 계산 보기" style="min-width:3.4em;padding:0 6px;border-radius:8px;justify-content:center;font:600 16px var(--mono)">?</button>`).join('')).join(''))}</div>
          </div>
          <div id="x16" aria-live="polite" style="margin-top:14px;background:var(--bg);border-radius:10px;padding:12px 14px;font-size:16px;min-height:3.4em"></div>
        </div>
        <div class="ctrls">
          <div><div class="bigl">지금까지 한 곱셈</div><div class="big" id="k16">0</div><div class="small" id="ka16"></div></div>
          <div class="row"><button class="btn pri" id="s16">다음 곱셈</button><button id="all16">한 번에 모두</button><button id="z16">처음으로</button></div>
          <p class="small" style="margin:0">숫자 칸은 직접 고칠 수 있어요. 결과 칸을 누르면 그 칸의 계산을 보여 줘요.</p>
        </div></div>
      <h3 style="margin:26px 0 12px">속도: 하나씩 vs 한꺼번에</h3>
      <div class="labgrid"><div>
          <div class="row" style="gap:14px;flex-wrap:nowrap">${[['o', '하나씩 (일꾼 1명)'], ['g', '한꺼번에 (일꾼 16명)']].map(r => `<div style="flex:1"><div class="small" style="font-weight:600;margin-bottom:6px">${r[1]}</div><div id="g16${r[0]}" role="img" style="display:grid;grid-template-columns:repeat(8,1fr);gap:2px"></div><div class="small" id="t16${r[0]}" style="margin-top:6px"></div></div>`).join('')}</div>
          <button id="race16" style="margin-top:12px">8×8 결과 표 계산 경주</button>
          <div id="bars16" style="margin-top:18px"></div>
          <p class="small" style="margin:6px 0 0">막대 길이는 로그 눈금이에요(1-4). 한 칸 길어질 때마다 시간이 몇 배씩 늘어요.</p>
        </div>
        <div class="ctrls">
          <div class="ctl"><label for="n16">표 크기 n <output id="no16"></output></label><input type="range" id="n16" min="1" max="13" step="1" value="10"></div>
          <div><div class="bigl">곱셈-덧셈 횟수 n³</div><div class="big" id="m16">-</div><div class="small" id="mc16"></div></div>
          <p class="small" style="margin:0">속도는 단순화한 예시예요. 사람 1초에 1번, CPU 코어 1개 1초에 10억 번, GPU 1초에 50조 번으로 잡았어요. 실제 속도는 장치와 프로그램에 따라 크게 달라요.</p>
        </div></div>`;
      const $ = q => el.querySelector(q), touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const cell = t => ({ c: Math.floor(t / 3), i: Math.floor(t / 6), j: Math.floor(t / 3) % 2, k: t % 3 });
      const val = (i, j, upto = 3) => { let v = 0; for (let k = 0; k < upto; k++) v += A[i][k] * B[k][j]; return v; };
      const paint = () => {
        const cur = s > 0 ? cell(s - 1) : null, fc = focus >= 0 ? focus : cur ? cur.c : -1, fi = Math.floor(fc / 2), fj = fc % 2;
        for (let i = 0; i < 2; i++) for (let k = 0; k < 3; k++) { const e = $(`#a16-${i}-${k}`), on = fc >= 0 && i === fi, hot = cur && focus < 0 && cur.i === i && cur.k === k; e.style.background = on ? 'color-mix(in srgb,var(--yel) 40%,var(--bg))' : 'var(--bg)'; e.style.borderColor = hot ? 'var(--cor)' : 'var(--line)'; e.style.borderWidth = hot ? '3px' : '1.5px'; }
        for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) { const e = $(`#b16-${k}-${j}`), on = fc >= 0 && j === fj, hot = cur && focus < 0 && cur.j === j && cur.k === k; e.style.background = on ? 'color-mix(in srgb,var(--blue) 18%,var(--bg))' : 'var(--bg)'; e.style.borderColor = hot ? 'var(--cor)' : 'var(--line)'; e.style.borderWidth = hot ? '3px' : '1.5px'; }
        for (let c = 0; c < 4; c++) { const i = Math.floor(c / 2), j = c % 2, e = $(`#c16-${i}-${j}`), done = Math.min(3, Math.max(0, s - c * 3));
          e.textContent = done === 3 ? val(i, j) : done > 0 ? val(i, j, done) + '…' : '?';
          e.style.borderColor = c === fc ? 'var(--cor)' : ''; e.style.borderWidth = c === fc ? '3px' : ''; }
        const x = $('#x16');
        if (fc < 0) x.innerHTML = '<b>다음 곱셈</b>을 눌러 첫 칸부터 한 번씩 계산해 보세요.';
        else { const n = focus >= 0 ? 3 : cur.k + 1, terms = [0, 1, 2].map(k => { const t = `${A[fi][k]}×${B[k][fj]}`; return k < n ? (focus < 0 && k === cur.k ? `<b style="color:var(--cor)">${t}</b>` : t) : `<span style="color:var(--ink2);opacity:.6">${t}</span>`; }).join(' + ');
          x.innerHTML = `<b>${RA[fi]}의 총 ${CB[fj]}</b> = ${RA[fi]}의 행 · ${CB[fj]} 열<br><span style="font-family:var(--mono)">${terms} = <b>${val(fi, fj, n)}</b>${n === 3 ? ' ' + UB[fj] : ' …'}</span>`; }
        const started = Math.ceil(s / 3);
        $('#k16').textContent = s + '번'; $('#ka16').textContent = `덧셈 ${s - started}번 · 결과 칸 ${Math.floor(s / 3)} / 4 완성`;
        $('#s16').disabled = s >= 12;
      };
      const readIn = () => { for (let i = 0; i < 2; i++) for (let k = 0; k < 3; k++) $(`#a16-${i}-${k}`).value = A[i][k]; for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) $(`#b16-${k}-${j}`).value = B[k][j]; };
      el.querySelectorAll('input[type=number]').forEach(e => e.addEventListener('input', () => {
        const m = e.id.match(/^([ab])16-(\d)-(\d)$/), v = Math.max(0, Math.min(99, Math.round(+e.value) || 0));
        (m[1] === 'a' ? A : B)[+m[2]][+m[3]] = v; s = 0; focus = -1; paint(); touch();
      }));
      $('#s16').addEventListener('click', () => { focus = -1; if (s < 12) s++; paint(); touch(); });
      $('#all16').addEventListener('click', () => { s = 12; focus = 3; paint(); touch(); });
      $('#z16').addEventListener('click', () => { s = 0; focus = -1; paint(); });
      for (let c = 0; c < 4; c++) $(`#c16-${Math.floor(c / 2)}-${c % 2}`).addEventListener('click', () => { s = Math.max(s, (c + 1) * 3); focus = c; paint(); touch(); });
      readIn(); paint();
      // speed race
      const G = { o: $('#g16o'), g: $('#g16g') };
      Object.values(G).forEach(g => { g.innerHTML = '<i style="aspect-ratio:1;background:var(--bg3);border-radius:2px;display:block"></i>'.repeat(64); });
      const fill = (k, n, t) => { G[k].querySelectorAll('i').forEach((c, x) => { c.style.background = x < n ? (k === 'o' ? 'var(--ink2)' : 'var(--c)') : 'var(--bg3)'; }); G[k].setAttribute('aria-label', `64칸 중 ${n}칸 완료`); $('#t16' + k).textContent = `${t}번째 차례 · ${n} / 64칸`; };
      const stopRace = () => { clearInterval(timer); timer = null; $('#race16').textContent = '8×8 결과 표 계산 경주'; };
      fill('o', 0, 0); fill('g', 0, 0);
      $('#race16').addEventListener('click', () => {
        if (timer) return stopRace();
        touch(); let t = 0;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { fill('o', 64, 64); fill('g', 64, 4); return; }
        $('#race16').textContent = '멈추기';
        timer = setInterval(() => { if (!el.isConnected) return stopRace(); t++; fill('o', Math.min(64, t), Math.min(64, t)); fill('g', Math.min(64, t * 16), Math.min(4, t)); if (t >= 64) stopRace(); }, 70);
      });
      const kor = x => x >= 1e12 ? +(x / 1e12).toFixed(x < 1e13 ? 1 : 0) + '조' : x >= 1e8 ? +(x / 1e8).toFixed(x < 1e9 ? 1 : 0) + '억' : x >= 1e4 ? +(x / 1e4).toFixed(x < 1e5 ? 1 : 0) + '만' : Math.round(x).toLocaleString('ko-KR');
      const tm = sec => sec < 1e-3 ? '0.001초 미만' : sec < 1 ? sec.toFixed(3) + '초' : sec < 60 ? sec.toFixed(1) + '초' : sec < 3600 ? (sec / 60).toFixed(1) + '분' : sec < 86400 ? (sec / 3600).toFixed(1) + '시간' : sec < 31536000 ? (sec / 86400).toFixed(1) + '일' : kor(sec / 31536000) + '년';
      const SP = [['사람 (1초에 1번)', 1, 'var(--ink2)'], ['CPU 코어 1개, 하나씩', 1e9, 'var(--blue)'], ['GPU, 한꺼번에', 5e13, 'var(--c)']];
      const N = $('#n16');
      const speed = () => {
        const n = 2 ** +N.value, ops = n ** 3;
        $('#no16').textContent = `${n.toLocaleString('ko-KR')} × ${n.toLocaleString('ko-KR')}`;
        $('#m16').textContent = kor(ops) + '번';
        $('#mc16').textContent = `결과 칸 ${kor(n * n)}개 × 칸마다 ${n.toLocaleString('ko-KR')}번. 결과 칸끼리는 서로 기다리지 않아요.`;
        $('#bars16').innerHTML = SP.map(p => { const sec = ops / p[1], w = Math.max(1.5, Math.min(100, (Math.log10(sec) + 9) / 21 * 100));
          return `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:8px 0;font-size:15px"><span>${p[0]}</span><b style="font-variant-numeric:tabular-nums">${tm(sec)}</b><div style="grid-column:1/-1;height:14px;background:var(--bg3);border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${w}%;background:${p[2]};transition:width .25s"></i></div></div>`; }).join('');
      };
      N.addEventListener('input', () => { speed(); touch(); });
      speed();
    }
  },
  concept2: [
    { h: 'GPU가 잘하는 일', html: `<p>CPU는 복잡한 일을 척척 해내는 <b>소수의 똑똑한 일꾼</b>이에요. GPU는 단순한 곱셈-덧셈만 하는 <b>수천 명의 일꾼</b>이에요. 원래 화면의 수많은 점(픽셀) 색을 한꺼번에 계산하려고 만든 장치예요.</p>
      <p>행렬 곱은 GPU에 딱 맞아요. 결과 칸 하나하나가 서로 독립이라 일꾼들에게 나눠 주면 되거든요. 그래서 AI 학습과 추론에는 GPU를 써요.</p>
      <p>다만 GPU에는 약점이 하나 있어요. 계산할 숫자(모델의 파라미터)가 모두 GPU 안의 메모리에 있어야 빨라요. 메모리가 모자라면 아무리 빨라도 모델을 올릴 수 없어요. 이 문제는 5-4 GPU 메모리 계산에서 자세히 다뤄요.</p>` }
  ],
  field: {
    title: '16GB 카드 두 장으로 350억 파라미터 모델 학습하기',
    html: `<p>우리 팀은 메모리 16GB짜리 GPU 두 장으로 350억 파라미터 모델을 학습시켰어요. 숫자 대부분을 4비트로 줄여도 카드 한 장에 모델 절반, 약 9.6GB가 올라가요. 학습 중 계산에 쓰는 메모리까지 더하면 거의 꽉 차요.</p>
      <p>그래서 규칙을 정했어요. <b>카드 하나에 15GB까지만</b> 쓰도록 상한을 걸고, 시작 전에 다른 작업이 1.5GB 넘게 올라가 있으면 시작하지 않아요. 실제로 대량 생성 작업은 카드당 14.75~14.95GB까지 찼어요. 여유 1GB가 멈춤을 막는 안전띠예요.</p>
      <p>속도에서도 행렬 곱이 핵심이었어요. 이 모델은 [[MoE]] 구조라 전문가 256개 중 토큰마다 일부만 계산해요. 전문가마다 하나씩 차례로 계산하면, 같은 전문가에게 가는 토큰을 모아 묶음 행렬 곱으로 한꺼번에 계산할 때보다 <b>2.6배 느렸어요</b>. "하나씩보다 한꺼번에", 오늘 실험과 같은 원리예요.</p>`,
    src: 'C-0019, C-0021 (2026-12-10)'
  },
  quiz: [
    { q: '(2×3) 행렬과 (3×2) 행렬을 곱하면 결과는 몇 행 몇 열일까요?', o: ['2×2', '3×3', '2×3'], a: 0,
      ex: ['맞아요. 바깥 숫자(왼쪽의 행 2, 오른쪽의 열 2)가 결과 크기가 되고, 가운데 3은 맞물려 사라져요.', '3×3은 순서를 바꿔 (3×2)·(2×3)으로 곱할 때 나와요.', '왼쪽 표와 크기가 같지 않아요. 결과 열 수는 오른쪽 표의 열 수예요.'] },
    { q: '결과 행렬의 한 칸은 어떻게 계산할까요?', o: ['왼쪽의 한 행과 오른쪽의 한 열을 칸끼리 곱해서 더한다', '두 표에서 같은 위치의 칸끼리 곱한다', '왼쪽 표의 숫자를 모두 더한다'], a: 0,
      ex: ['맞아요. 한 행과 한 열의 내적이에요. 지우의 총 가격 = 2×4 + 1×3 + 0×5처럼요.', '그건 같은 크기 표끼리의 다른 계산이에요. 행렬 곱은 행과 열을 짝지어요.', '그러면 메뉴판 정보가 전혀 쓰이지 않아요.'] },
    { q: 'GPU가 행렬 곱을 빠르게 하는 가장 큰 이유는?', o: ['결과 칸들이 서로 독립이라 많은 일꾼이 동시에 나눠 계산할 수 있어서', 'GPU는 곱셈을 하지 않고 덧셈만 해서', '자주 나오는 행렬 곱의 답을 미리 외워 두어서'], a: 0,
      ex: ['맞아요. 한 칸을 계산하려고 다른 칸을 기다릴 필요가 없어서 수천 명의 일꾼에게 나눠 줄 수 있어요.', 'GPU도 곱셈과 덧셈을 모두 해요. 많이, 동시에 할 뿐이에요.', '입력이 매번 달라서 외울 수 없어요. 매번 계산해요.'] }
  ],
  summary: ['행렬 곱의 결과 한 칸은 왼쪽 한 행과 오른쪽 한 열의 내적이에요. (2×3)·(3×2) → 2×2.', 'n×n 행렬끼리 곱하면 곱셈이 n³번이라, n을 2배로 키우면 계산은 8배가 돼요.', '결과 칸들은 서로 독립이라 GPU의 수천 일꾼이 한꺼번에 계산해요. 단, 모델이 GPU 메모리에 들어가야 해요.'],
  more: `<p style="margin-top:10px">A가 m×k, B가 k×n일 때 C = AB는 m×n이고</p>
    <p style="text-align:center;font-size:18px"><code>C<sub>ij</sub> = Σ<sub>t</sub> A<sub>it</sub> · B<sub>tj</sub></code> &nbsp; (곱셈-덧셈 m·k·n번)</p>
    <p>파이썬 반복문으로 하나씩 계산할 때와 numpy로 한꺼번에 계산할 때를 비교해 보세요.</p>
    <pre><code>import numpy as np, time
A = np.array([[2, 1, 0], [1, 2, 1]])         # 주문표
B = np.array([[4, 5], [3, 4], [5, 3]])       # 메뉴판
print(A @ B)                                 # [[11 14] [15 16]]

n = 150
X, Y = np.random.rand(n, n), np.random.rand(n, n)
t = time.time()
Z = [[sum(X[i, k] * Y[k, j] for k in range(n)) for j in range(n)] for i in range(n)]
print('하나씩  ', round(time.time() - t, 3), '초')
t = time.time(); W = X @ Y
print('한꺼번에', round(time.time() - t, 5), '초')</code></pre>`
};
