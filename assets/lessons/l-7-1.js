/* 7-1 실습 준비: Colab과 16GB PC */
(() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // lab(환경 점검)과 lab2(계산기)가 함께 쓰는 값
  const shared = { gpu: 'nvidia', vram: 8, subs: [] };
  const notify = () => shared.subs.forEach(f => f());
  const CSS = `<style>
    .k71 .grp{display:flex;flex-direction:column;gap:6px}
    .k71 .grp>b{font-size:15px}
    .k71 .row button{min-height:40px;font-size:15px;padding:0 14px}
    .k71 .paths{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:10px;margin-top:14px}
    .k71 .path{background:var(--bg);border-radius:16px;padding:14px 16px;transition:opacity .25s,transform .25s var(--ease)}
    .k71 .path[data-on="0"]{opacity:.55}
    .k71 .path[data-on="1"]{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,.08)}
    .k71 .path h3{font-size:17px;margin:0 0 6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    .k71 .path ul{list-style:none;margin:0;padding:0;font-size:14px}
    .k71 .path li{display:grid;grid-template-columns:1.4em minmax(0,1fr);gap:4px;padding:2px 0;color:var(--ink2)}
    .k71 .path li b{color:var(--ink);font-weight:700}
    .k71 .steps{margin:12px 0 0;padding-left:1.3em;font-size:15px}
    .k71 .steps li{margin:4px 0}
    .k71 .steps code{font-size:13px}
    .k71 .bar{position:relative;height:34px;border-radius:10px;background:var(--bg3);overflow:visible;display:flex}
    .k71 .bar i{display:block;height:100%;transition:width .35s var(--ease)}
    .k71 .bar i:first-child{border-radius:10px 0 0 10px}
    .k71 .cap{position:absolute;top:-8px;bottom:-8px;width:0;border-left:2px dashed var(--ink);transition:left .35s var(--ease)}
    .k71 .cap span{position:absolute;top:-22px;transform:translateX(-50%);font-size:12px;font-weight:600;white-space:nowrap}
    .k71 .lgd{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:var(--ink2);margin-top:14px}
    .k71 .lgd i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:0}
    .k71 .brk{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;font-size:14px;margin-top:10px}
    .k71 .brk span:nth-child(even){text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
    .k71 .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  </style>`;
  const group = (id, label, opts, cur) => `<div class="grp"><b id="${id}-l">${label}</b><div class="row" role="group" aria-labelledby="${id}-l" id="${id}">${opts.map(o => `<button data-v="${o[0]}" aria-pressed="${o[0] === cur}">${o[1]}</button>`).join('')}</div></div>`;
  const pressGroup = (root, v) => root.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(v)));

  (window.HG_LESSONS = window.HG_LESSONS || {})['l-7-1'] = {
    goals: [
      '내 컴퓨터 사양을 보고 Colab과 내 PC 중 알맞은 실습 경로를 고를 수 있다.',
      '[[GPU]] 메모리에 가중치·학습 상태·활성값이 들어간다는 것을 알고, 어떤 학습이 들어갈지 어림할 수 있다.',
      '학습 전에 GPU, 패키지 버전, 시간을 점검하고 기록할 수 있다.'
    ],
    story: {
      html: `<p>과학 실험 시간, 친구 둘이 같은 실험을 시작했어요. 한 명은 비커가 모자라 중간에 멈췄고, 다른 한 명은 시작 전에 준비물 목록을 체크했어요. 결과를 가른 건 실력이 아니라 <b>5분의 점검</b>이었어요.</p>
      <p style="margin:0">LLM 학습도 똑같아요. 학습을 30분 돌렸는데 마지막에 "메모리 부족"으로 멈추면 30분이 사라져요. 오늘은 내 컴퓨터로 무엇이 되는지 먼저 확인하고, 안 되면 무료 클라우드 GPU(Colab)로 가는 길을 준비해요.</p>`,
      art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="14" y="30" width="112" height="74" rx="8" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><rect x="4" y="104" width="132" height="10" rx="5" fill="var(--ink)"/><path d="M34 54h50M34 68h70M34 82h40" stroke="var(--ink2)" stroke-width="5" stroke-linecap="round" opacity=".5"/><path d="M150 70a22 22 0 0 1 42-6a16 16 0 0 1 4 32h-44a14 14 0 0 1-2-26z" fill="var(--blue)"/><path d="M128 120c20 18 50 22 70 4" stroke="var(--ink)" stroke-width="3" fill="none" stroke-dasharray="5 5"/><circle cx="64" cy="146" r="14" fill="var(--ink)"/><path d="M57 146l5 5 9-10" stroke="var(--bg)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    concept: [
      { h: '두 갈래 길: Colab과 내 PC', html: `<p>캡스톤 실습은 하나의 노트북 파일(<code>practice/capstone.ipynb</code>)로 해요. 이 파일을 돌릴 곳은 두 군데예요.</p>
        <div class="scroll"><table><thead><tr><th></th><th>Colab 무료 GPU</th><th>내 PC (16GB GPU)</th></tr></thead><tbody>
        <tr><td>준비</td><td>Google 계정과 브라우저만</td><td>NVIDIA GPU, 드라이버, 가상 환경 설치</td></tr>
        <tr><td>GPU</td><td>보통 T4 (메모리 약 15GB)</td><td>내 카드 (8GB 이상 권장, 16GB면 넉넉)</td></tr>
        <tr><td>시간</td><td>오래 쓰면 끊길 수 있어요</td><td>제한 없음</td></tr>
        <tr><td>파일</td><td>런타임이 끝나면 <b>사라져요</b>. 내려받아 둬야 해요</td><td>그대로 남아요</td></tr>
        <tr><td>추천</td><td>처음 하는 사람, GPU가 없는 사람</td><td>여러 번 실험하고 싶은 사람</td></tr></tbody></table></div>
        <p style="margin-top:12px">이 노트북은 <b>5억 파라미터</b>짜리 작은 모델을 써서 두 곳 모두에서 돌아가게 만들었어요. GPU가 아예 없으면 단계를 줄인 '빠른 모드'로 CPU에서도 돌지만, 많이 느리고 학습이 약해요.</p>` },
      { h: 'GPU 메모리에 무엇이 들어가나', html: `<p>학습할 때 GPU 메모리에는 세 덩어리가 들어가요.</p>
        <ol><li><b>가중치</b>: 모델 자체. [[파라미터]] 하나가 32비트면 4바이트예요. 5억 개면 약 2GB.</li>
        <li><b>학습 상태</b>: 파라미터마다 기울기(4바이트)와 옵티마이저(Adam)가 기억하는 값 두 개(8바이트). 즉 학습하는 파라미터 하나에 <b>12바이트</b>가 더 들어요.</li>
        <li><b>활성값과 여유</b>: 계산 중간 결과. 문장이 길고 [[배치]]가 클수록 커져요.</li></ol>
        <p>그래서 0.5B 모델을 <b>통째로</b> 학습하면 가중치 2GB + 학습 상태 6GB = 8GB가 넘어요. [[LoRA]]는 원래 가중치는 얼려 두고 1~2%의 작은 행렬만 학습하니, 학습 상태가 0.1GB 정도로 줄어요. 이게 작은 GPU에서도 학습이 되는 비결이에요.</p>` }
    ],
    lab: {
      title: '내 컴퓨터 점검표', sub: '내 사양을 고르면 실습 경로를 추천해요 · 메모리 수치는 단순화한 어림',
      predict: { q: 'GPU가 없는 노트북만 있어요. 이 캡스톤 실습을 할 수 있을까요?', o: ['할 수 없어요', 'Colab 무료 GPU로 할 수 있어요', '새 그래픽카드를 꼭 사야 해요'] },
      observe: `GPU가 없어도 <b>Colab</b>으로 똑같은 노트북을 돌릴 수 있어요. 내 PC로 하려면 <b>NVIDIA GPU</b>가 있어야 해요. 이 노트북이 쓰는 CUDA는 NVIDIA 전용이라 AMD·Intel·Mac GPU는 바로 쓰지 못해요. VRAM이 6GB만 넘어도 이 작은 모델의 LoRA는 들어가지만, 16GB면 여유 있게 여러 설정을 실험할 수 있어요. 어느 길이든 <b>첫 셀에서 GPU 이름과 패키지 버전을 출력</b>해 실행 카드에 적어요.`,
      mount(el, api) {
        const st = { os: 'win', gpu: 'nvidia', vram: 8, ram: 16, acct: 'y' };
        let touched = false;
        const touch = () => { if (!touched) { touched = true; api.reveal(); } };
        el.innerHTML = CSS + `<div class="k71"><div class="labgrid">
          <div class="ctrls">
            ${group('os71', '운영체제', [['win', 'Windows'], ['mac', 'macOS'], ['linux', 'Linux'], ['chrome', '크롬북·태블릿']], st.os)}
            ${group('gp71', '그래픽카드(GPU)', [['nvidia', 'NVIDIA'], ['amd', 'AMD'], ['intel', 'Intel'], ['apple', 'Apple M 칩'], ['none', '없음·모름']], st.gpu)}
            <div class="ctl"><label for="vr71">GPU 메모리(VRAM) <output id="vo71"></output></label><input type="range" id="vr71" min="2" max="32" step="2" value="${st.vram}"></div>
            ${group('rm71', '컴퓨터 메모리(RAM)', [['8', '8GB'], ['16', '16GB'], ['32', '32GB'], ['64', '64GB 이상']], String(st.ram))}
            ${group('ac71', 'Google 계정', [['y', '쓸 수 있어요'], ['n', '없어요']], st.acct)}
            <p class="small" style="margin:0">모르면 Windows는 작업 관리자 → 성능 탭, Mac은 이 Mac에 관하여에서 볼 수 있어요.</p>
          </div>
          <div>
            <div class="bigl">추천 경로</div>
            <div class="big" id="rc71" aria-live="polite">-</div>
            <p id="wy71" style="margin:10px 0 0;font-size:16px"></p>
            <div class="paths" id="pt71"></div>
            <div style="margin-top:16px"><b style="font-size:15px" id="sh71">준비 순서</b><ol class="steps" id="sp71"></ol></div>
          </div></div></div>`;
        const q = s => el.querySelector(s), V = q('#vr71');
        const render = () => {
          const hasG = st.gpu !== 'none' && st.gpu !== 'apple';
          V.disabled = !hasG;
          q('#vo71').textContent = hasG ? st.vram + 'GB' : (st.gpu === 'apple' ? '통합 메모리' : '-');
          const osOk = st.os === 'win' || st.os === 'linux', nv = st.gpu === 'nvidia';
          const localOk = nv && st.vram >= 6 && st.ram >= 8 && osOk;
          const acct = st.acct === 'y';
          let rec, why;
          const blockers = [];
          if (!nv) blockers.push(st.gpu === 'none' ? 'GPU가 없어요.' : st.gpu === 'apple' ? 'Mac의 M 칩 GPU는 이 노트북이 다루지 않아요(CPU로는 돌지만 느려요).' : 'AMD·Intel GPU는 이 노트북이 쓰는 CUDA가 아니라서 바로는 안 돼요.');
          else if (st.vram < 6) blockers.push(`VRAM ${st.vram}GB는 이 실습(약 3~4GB 어림)에 빠듯해요.`);
          if (nv && !osOk) blockers.push(st.os === 'mac' ? 'macOS에서는 NVIDIA GPU용 CUDA를 쓸 수 없어요.' : '크롬북·태블릿에서는 설치형 실습이 어려워요.');
          if (localOk) {
            rec = st.os === 'win' ? '내 PC (WSL)' : '내 PC (Linux)';
            why = st.vram >= 12 ? `NVIDIA ${st.vram}GB면 넉넉해요. 시간 제한 없이 여러 번 실험할 수 있어요. 처음이라면 Colab으로 한 번 익힌 뒤 옮겨 와도 좋아요.` : `NVIDIA ${st.vram}GB로 이 노트북은 돌아가요. 더 큰 모델은 아래 계산기로 확인해요.`;
            if (st.ram < 16) why += ' RAM 8GB는 모델을 불러올 때 빠듯할 수 있어요. 다른 프로그램을 닫고 해요.';
          } else if (acct) {
            rec = 'Colab 무료 GPU';
            why = blockers.join(' ') + ' 브라우저에서 무료 T4 GPU로 똑같이 할 수 있어요.';
          } else if (st.os !== 'chrome') {
            rec = '내 PC CPU (빠른 모드)';
            why = blockers.join(' ') + ' Google 계정이 없으면 CPU로 돌릴 수 있지만 느리고 학습이 약해져요. 가능하면 학교나 보호자 계정으로 Colab을 써요.';
          } else {
            rec = '학교 컴퓨터실 + Colab';
            why = '이 기기만으로는 어려워요. 학교 컴퓨터나 보호자와 함께 Colab을 써요.';
          }
          q('#rc71').textContent = rec; q('#wy71').textContent = why;
          const key = rec.startsWith('내 PC (') ? 'pc' : rec.startsWith('Colab') || rec.startsWith('학교') ? 'colab' : 'cpu';
          const mk = (ok, t) => `<li><span aria-hidden="true">${ok ? '✓' : '–'}</span><span>${ok ? '<b>' + t + '</b>' : t}<span class="vh">${ok ? ' (충족)' : ' (미충족)'}</span></span></li>`;
          const paths = [
            ['colab', 'Colab 무료 GPU', [[acct, 'Google 계정'], [true, '인터넷과 브라우저'], [true, '설치 없음']]],
            ['pc', '내 PC (16GB GPU)', [[nv, 'NVIDIA GPU'], [nv && st.vram >= 6, 'VRAM 6GB 이상 (16GB 넉넉)'], [st.ram >= 16, 'RAM 16GB 이상 권장'], [osOk, 'Windows(WSL) 또는 Linux']]],
            ['cpu', 'CPU 빠른 모드', [[st.ram >= 8, 'RAM 8GB 이상'], [st.os !== 'chrome', '설치 가능한 컴퓨터'], [false, '학습이 약하고 느림']]]];
          q('#pt71').innerHTML = paths.map(p => `<div class="path" data-on="${p[0] === key ? 1 : 0}"><h3>${p[1]}${p[0] === key ? '<span class="tag ready">추천</span>' : ''}</h3><ul>${p[2].map(r => mk(r[0], r[1])).join('')}</ul></div>`).join('');
          const STEPS = {
            colab: ['Google 계정으로 로그인해요.', '<code>practice/README.md</code>의 Colab 링크로 노트북을 열어요.', '런타임 → 런타임 유형 변경 → <b>T4 GPU</b>를 골라요.', '0단계 셀을 실행해 GPU 이름(예: Tesla T4)과 버전이 출력되는지 봐요.', '끝나면 <code>capstone_lora/</code>와 <code>run_card.md</code>를 꼭 내려받아요.'],
            pc: [st.os === 'win' ? 'PowerShell(관리자)에서 <code>wsl --install -d Ubuntu</code>, 재부팅' : '터미널을 열어요.', st.os === 'win' ? 'NVIDIA 드라이버는 Windows 쪽에만 최신으로 설치해요.' : 'NVIDIA 드라이버를 설치하고 <code>nvidia-smi</code>로 확인해요.', '<code>python3 -m venv ~/venv-capstone</code>로 가상 환경을 만들어요.', 'torch(CUDA 빌드)와 고정 버전 패키지를 설치해요(README 참고).', '<code>torch.cuda.is_available()</code>가 True인지 확인해요.', '<code>jupyter lab</code>으로 노트북을 열고 위에서부터 실행해요.'],
            cpu: ['가상 환경을 만들고 CPU용 torch를 설치해요.', '노트북을 실행하면 GPU가 없음을 알아채고 학습 단계를 줄여요.', '실행 카드에 "CPU 빠른 모드"라고 꼭 적어요. 결과가 약한 이유가 될 수 있어요.']
          };
          q('#sh71').textContent = `준비 순서 · ${rec}`;
          q('#sp71').innerHTML = STEPS[key].map(s => `<li>${s}</li>`).join('');
          shared.gpu = st.gpu; shared.vram = hasG ? st.vram : 0; notify();
        };
        [['#os71', 'os'], ['#gp71', 'gpu'], ['#rm71', 'ram'], ['#ac71', 'acct']].forEach(([sel, k]) => {
          q(sel).addEventListener('click', e => {
            const b = e.target.closest('[data-v]'); if (!b) return;
            st[k] = k === 'ram' ? +b.dataset.v : b.dataset.v; pressGroup(q(sel), b.dataset.v); touch(); render();
          });
        });
        V.addEventListener('input', () => { st.vram = +V.value; touch(); render(); });
        render();
      }
    },
    concept2: [
      { h: '시작 전 5분 점검', html: `<p>어느 길이든 학습 전에 아래를 확인하고 <b>기록</b>해요. 나중에 결과가 이상할 때 원인을 찾는 단서가 돼요.</p>
        <ol><li><b>GPU가 보이나</b>: <code>nvidia-smi</code> 또는 노트북 0단계 출력에서 GPU 이름과 메모리.</li>
        <li><b>버전</b>: torch, transformers, peft 버전. 같은 코드도 버전이 바뀌면 결과가 달라질 수 있어요.</li>
        <li><b>다른 작업이 GPU를 쓰고 있지 않나</b>: 함께 돌리면 둘 다 느려지고, 잰 시간도 믿을 수 없어요.</li>
        <li><b>시간 어림</b>: 처음 몇 단계를 재고 전체를 어림해요. 이때 실제 학습과 <b>똑같이 감싼 자료</b>로 재야 해요. 우리 팀은 머리말이 붙지 않은 자료로 재서, 실제 단계 시간이 13~24% 더 길게 나온 적이 있어요(원장 L-0266).</li>
        <li><b>저장 위치</b>: Colab은 끝나면 파일이 사라져요. 결과를 받을 곳을 먼저 정해요.</li></ol>` }
    ],
    lab2: {
      title: '무엇이 들어갈까 계산기', sub: '단순화한 어림 · 짧은 문항, 배치 8 기준',
      lead: '모델 크기와 학습 방법을 바꿔 보세요. 위 점검표에서 고른 VRAM이 "내 GPU"에 반영돼요.',
      observe: `같은 0.5B 모델도 <b>전체 미세조정</b>은 약 9GB, <b>LoRA</b>는 약 3GB예요. 학습 상태(기울기 + 옵티마이저)가 학습하는 파라미터마다 12바이트씩 붙기 때문이에요. 7B 모델은 16비트 LoRA로도 16GB에 안 들어가지만, 가중치를 4비트로 줄인 [[양자화]] 학습(QLoRA)이면 들어가요. 실제로는 문장 길이·배치·프로그램에 따라 몇 GB씩 달라지니, 빠듯하면 <b>배치를 줄이거나</b> 한 단계 작은 모델로 먼저 해 봐요.`,
      mount(el, api) {
        const M = [['0.5', '0.5B (이 실습)'], ['1.5', '1.5B'], ['3', '3B'], ['7', '7B'], ['14', '14B']];
        const METH = [['full', '전체 미세조정'], ['lora32', 'LoRA (32비트 원본)'], ['lora16', 'LoRA (16비트 원본)'], ['qlora', 'QLoRA (4비트 원본)']];
        const CARDS = [['t4', 'Colab T4 · 15GB', 15], ['8', '8GB', 8], ['16', '16GB', 16], ['24', '24GB', 24], ['mine', '내 GPU', null]];
        const st = { p: '0.5', m: 'lora32', c: 't4' };
        let touched = false;
        const touch = () => { if (!touched) { touched = true; api.reveal(); } };
        el.innerHTML = CSS + `<div class="k71" style="display:flex;flex-direction:column;gap:14px">
          ${group('mp71', '모델 크기', M, st.p)}
          ${group('mm71', '학습 방법', METH, st.m)}
          ${group('mc71', '그래픽카드', CARDS.map(c => [c[0], c[1]]), st.c)}
          <div class="row" style="align-items:flex-end;gap:18px;margin-top:4px"><div><div class="bigl">필요한 GPU 메모리 (어림)</div><div class="big" id="nd71">-</div></div><span class="tag" id="vd71" style="font-size:15px;padding:6px 12px">-</span></div>
          <div style="padding-top:26px"><div class="bar" id="br71" role="img" aria-label="메모리 구성 막대"><i id="b71a" style="background:var(--ink)"></i><i id="b71b" style="background:var(--blue)"></i><i id="b71c" style="background:var(--ink2);opacity:.45"></i><div class="cap" id="cp71"><span id="cl71"></span></div></div>
          <div class="lgd"><span><i style="background:var(--ink)"></i>가중치</span><span><i style="background:var(--blue)"></i>학습 상태(기울기·옵티마이저)</span><span><i style="background:var(--ink2);opacity:.45"></i>활성값·여유</span><span>점선 = 카드 메모리</span></div></div>
          <div class="brk" id="bk71"></div>
          <p class="small" id="ms71" aria-live="polite" style="margin:0"></p></div>`;
        const q = s => el.querySelector(s);
        const calc = () => {
          const P = +st.p, frac = 0.018;   // r16, 모든 선형층 LoRA ≈ 파라미터의 1.8% (0.5B 기준)
          const wB = { full: 4, lora32: 4, lora16: 2, qlora: 0.6 }[st.m];
          const w = P * wB, tr = st.m === 'full' ? P * 12 : P * frac * 16, act = 0.8 + 0.15 * P;
          return { w, tr, act, tot: w + tr + act };
        };
        const render = () => {
          const c = CARDS.find(x => x[0] === st.c), cap = c[0] === 'mine' ? shared.vram : c[2];
          const d = calc(), f = v => v < 10 ? v.toFixed(1) : Math.round(v).toString();
          q('#nd71').textContent = '약 ' + f(d.tot) + 'GB';
          const vd = q('#vd71');
          if (!cap) vd.textContent = shared.gpu === 'apple' ? '내 GPU: 이 노트북 미지원' : '내 GPU: 없음 (위에서 골라요)';
          else vd.textContent = d.tot <= cap * 0.85 ? `${c[0] === 'mine' ? '내 GPU ' + cap + 'GB' : c[1]}에 들어가요` : d.tot <= cap ? '빠듯해요 (배치를 줄여요)' : '안 들어가요';
          const scale = Math.max(d.tot, cap || 0) * 1.12, pc = v => (v / scale * 100).toFixed(2) + '%';
          q('#b71a').style.width = pc(d.w); q('#b71b').style.width = pc(d.tr); q('#b71c').style.width = pc(d.act);
          const cp = q('#cp71'); cp.hidden = !cap; if (cap) { cp.style.left = pc(cap); q('#cl71').textContent = cap + 'GB'; }
          q('#br71').setAttribute('aria-label', `가중치 ${f(d.w)}GB, 학습 상태 ${f(d.tr)}GB, 활성값과 여유 ${f(d.act)}GB, 합계 ${f(d.tot)}GB${cap ? ', 카드 ' + cap + 'GB' : ''}`);
          q('#bk71').innerHTML = `<span>가중치 (${st.p}B × ${{ full: 4, lora32: 4, lora16: 2, qlora: '약 0.6' }[st.m]}바이트)</span><span>${f(d.w)}GB</span><span>학습 상태 (${st.m === 'full' ? '모든 파라미터 × 12바이트' : 'LoRA 파라미터(약 1.8%) × 16바이트'})</span><span>${f(d.tr)}GB</span><span>활성값·여유 (어림)</span><span>${f(d.act)}GB</span>`;
          const msg = { full: '모든 파라미터를 고치니 학습 상태가 가중치의 3배예요.', lora32: '이 노트북의 방식이에요. 원래 가중치는 얼리고 작은 행렬만 배워요.', lora16: '가중치를 16비트로 불러 절반으로 줄였어요. T4는 bf16 연산이 느려 이 노트북은 32비트를 써요.', qlora: '가중치를 4비트로 줄여 큰 모델도 들어가요. 대신 설정이 복잡하고 속도가 느려질 수 있어요.' }[st.m];
          q('#ms71').textContent = msg;
        };
        [['#mp71', 'p'], ['#mm71', 'm'], ['#mc71', 'c']].forEach(([sel, k]) => q(sel).addEventListener('click', e => {
          const b = e.target.closest('[data-v]'); if (!b) return;
          st[k] = b.dataset.v; pressGroup(q(sel), b.dataset.v); touch(); render();
        }));
        shared.subs.push(() => { if (el.isConnected) render(); });
        render();
      }
    },
    field: {
      title: '16GB 카드에서 전체 미세조정은 멈췄고, LoRA는 같거나 나았어요',
      html: `<p>우리 팀은 8억 파라미터(0.8B) 모델에게 웹 페이지에서 정보를 뽑는 작은 과제 세 가지를 가르쳤어요. 16GB 카드에서 메모리 상한을 10GB로 두자, 모델 전체를 학습하는 방식은 한 과제에서 <b>메모리 부족</b>으로 멈췄어요. 계산기로 어림해 봐도 0.8B 전체 미세조정은 13GB가 넘어요.</p>
        <p>돌아간 과제에서도 LoRA가 같거나 나았어요. 한 과제의 점수(F1)는 LoRA 0.585, 전체 미세조정 0.455~0.531이었어요. 그래서 "같은 시간과 메모리라면 LoRA부터"를 기본으로 삼았어요. 다만 작은 개발 세트(100개 이하)에서 본 <b>관찰</b> 단계의 교훈이라, 다른 과제에서는 다시 확인해야 해요.</p>`,
      src: 'L-0146 (2026-11-23)'
    },
    quiz: [
      { q: 'Colab에서 학습한 어댑터 파일을 다음 날 다시 쓰려면 어떻게 해야 할까요?', o: ['그대로 두면 다음 날에도 남아 있다', '런타임이 끝나면 사라지니 미리 내려받아 둔다', 'GPU 안에 저장되니 걱정 없다'], a: 1,
        ex: ['Colab의 파일은 런타임이 끝나면 지워져요. 그대로 두면 사라져요.', '맞아요. capstone_lora/와 run_card.md를 꼭 내려받거나 내 드라이브에 옮겨 둬요.', 'GPU 메모리는 계산하는 동안만 쓰는 공간이에요. 끄면 비워져요.'] },
      { q: '0.5B 모델을 32비트로 "전체 미세조정"하면, 가중치와 학습 상태만으로 대략 몇 GB가 필요할까요?', o: ['약 2GB', '약 8GB', '약 0.5GB'], a: 1,
        ex: ['2GB는 가중치만이에요. 기울기와 옵티마이저 값이 파라미터마다 12바이트 더 들어요.', '맞아요. 파라미터 하나에 4 + 12 = 16바이트, 5억 개면 약 8GB예요. 여기에 활성값이 더해져요.', '파라미터 개수(0.5B)와 바이트 수를 헷갈렸어요. 하나에 최소 4바이트예요.'] },
      { q: 'AMD 그래픽카드가 달린 Windows 노트북을 가진 친구에게 알맞은 추천은?', o: ['바로 WSL에서 노트북을 실행한다', 'Colab으로 시작한다', '이 실습은 할 수 없다'], a: 1,
        ex: ['이 노트북은 NVIDIA 전용인 CUDA를 써서 AMD 카드로는 바로 돌지 않아요.', '맞아요. 브라우저만 있으면 Colab의 무료 GPU로 똑같이 할 수 있어요.', 'Colab이라는 길이 있어요. 하드웨어가 없어도 할 수 있어요.'] }
    ],
    summary: ['실습 경로는 둘: 설치 없는 Colab 무료 GPU, 또는 NVIDIA GPU가 있는 내 PC(WSL·Linux). GPU가 없으면 Colab부터.', '학습 메모리 = 가중치 + 학습 상태(학습하는 파라미터마다 12바이트) + 활성값. [[LoRA]]는 학습 상태를 크게 줄여요.', '시작 전에 GPU 이름, 버전, 다른 작업 여부, 시간 어림, 저장 위치를 확인하고 기록해요.'],
    more: `<p style="margin-top:10px">학습 메모리 어림식 (P = 파라미터 수, r = 학습하는 비율)</p>
      <p style="text-align:center;font-size:17px"><code>메모리 ≈ P × (가중치 바이트) + P × r × (4 + 4 + 8) + 활성값</code></p>
      <p>전체 미세조정은 r = 1이고 가중치도 함께 바뀌니 P × 16바이트, LoRA는 r ≈ 0.01~0.02예요. 아래는 점검 스크립트예요. 노트북 0단계와 같은 내용을 따로 실행할 수 있어요.</p>
      <pre><code>import platform, shutil, torch, transformers, peft
print("python", platform.python_version(), "| torch", torch.__version__,
      "| transformers", transformers.__version__, "| peft", peft.__version__)
if torch.cuda.is_available():
    p = torch.cuda.get_device_properties(0)
    print("GPU:", p.name, f"{p.total_memory / 1024**3:.1f} GB")
    free, total = torch.cuda.mem_get_info()
    print(f"지금 비어 있는 GPU 메모리: {free / 1024**3:.1f} GB")  # 다른 작업이 쓰고 있지 않나
else:
    print("GPU 없음: Colab을 쓰거나 CPU 빠른 모드로")
print(f"디스크 여유: {shutil.disk_usage('.').free / 1024**3:.0f} GB")  # 모델 내려받기에 수 GB 필요</code></pre>`
  };
})();
