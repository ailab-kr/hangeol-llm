/* 0-3 준비물 점검 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-0-3'] = {
  goals: [
    'LLM 공부에 필요한 수학 네 가지(함수, 기울기, 평균·비율, 거듭제곱)를 말할 수 있다.',
    '점검 문제를 풀고 레벨 1과 레벨 2 중 어디서 시작할지 정할 수 있다.',
    '레벨마다 필요한 도구(브라우저, 파이썬, GPU)를 구분할 수 있다.'
  ],
  story: {
    html: `<p>등산을 가기 전에는 배낭을 점검하죠. 물, 간식, 우비. 다 있으면 바로 출발하고, 빠진 게 있으면 챙겨서 가요.</p>
    <p style="margin:0">이 여정도 같아요. 필요한 수학은 생각보다 적고, 도구는 처음엔 <b>브라우저 하나</b>면 충분해요. 무엇이 있고 무엇이 빠졌는지 5분만 확인해 봐요. 빠진 게 있어도 괜찮아요. 챙기는 곳을 알려 드릴게요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="10" y="14" width="122" height="144" rx="10" fill="#fff" stroke="#14171f" stroke-width="3"/>${[34, 66, 98, 130].map((y, i) => `<rect x="24" y="${y - 9}" width="18" height="18" rx="4" fill="#fff" stroke="#14171f" stroke-width="2.5"/>${i < 3 ? `<path d="M27 ${y}l4 5l9 -11" stroke="#0a8a55" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}<path d="M54 ${y}H114" stroke="#c4cbe0" stroke-width="6" stroke-linecap="round"/>`).join('')}<path d="M156 58C156 36 194 36 194 58" stroke="#14171f" stroke-width="5" fill="none"/><rect x="142" y="56" width="66" height="98" rx="18" fill="#3451ff" stroke="#14171f" stroke-width="3"/><rect x="154" y="98" width="42" height="34" rx="8" fill="#f5c542" stroke="#14171f" stroke-width="2.5"/><path d="M142 84H208" stroke="#14171f" stroke-width="3"/></svg>`
  },
  concept: [
    { h: '필요한 수학은 네 가지예요', html: `<p>LLM을 이해하는 데 쓰는 수학은 대부분 중학교와 고1 수준이에요.</p>
      <div class="scroll"><table><thead><tr><th>수학</th><th>어디에 쓰나</th><th>배우는 곳</th></tr></thead><tbody>
      <tr><td>함수</td><td>[[모델]]은 글을 넣으면 다음 말의 확률을 내놓는 함수예요</td><td>1-1</td></tr>
      <tr><td>기울기</td><td>모델 안의 숫자를 어느 쪽으로 고칠지 정해요</td><td>1-2, 2-2</td></tr>
      <tr><td>평균·비율·확률</td><td>정답률, 틀린 정도, 다음 말의 확률</td><td>1-3</td></tr>
      <tr><td>거듭제곱·로그</td><td>350억 개 같은 큰 수, 비트 계산([[양자화]])</td><td>1-4</td></tr></tbody></table></div>
      <p style="margin-top:12px">미분과 행렬은 몰라도 돼요. 이 사이트 안에서 그림과 직접 해보기로 배워요.</p>` },
    { h: '도구: 처음엔 브라우저 하나면 돼요', html: `<div class="scroll"><table><thead><tr><th>레벨</th><th>필요한 것</th><th>하는 일</th></tr></thead><tbody>
      <tr><td>0~3</td><td>브라우저</td><td>모든 실습이 이 페이지 안에서 돌아가요. 설치할 것이 없어요.</td></tr>
      <tr><td>4~6</td><td>브라우저 + 파이썬(선택)</td><td>"더 알아보기"의 짧은 코드를 직접 돌려 볼 수 있어요.</td></tr>
      <tr><td>7</td><td>파이썬 + GPU</td><td>Google Colab의 무료 GPU, 또는 16GB GPU가 달린 PC로 작은 모델을 학습해요.</td></tr></tbody></table></div>
      <p style="margin-top:12px">코딩은 레벨 4부터 <b>선택</b>, 레벨 7에서 <b>필수</b>예요. 지금 파이썬을 몰라도 괜찮아요. 레벨 7 전에 변수, 반복문, 함수, 리스트 정도만 익히면 돼요. GPU는 많은 계산을 한꺼번에 하는 칩이에요(1-6에서 배워요).</p>` }
  ],
  lab: {
    title: '수학 준비 운동', sub: '8문제 · 처음 고른 답으로 시작 레벨 추천',
    predict: { q: '8문제 중 몇 개쯤 맞힐 것 같아요?', o: ['3개 이하', '4~6개', '7~8개'] },
    observe: `결과 카드는 점수보다 <b>어느 영역이 약한지</b>를 보여 줘요. 함수·기울기와 평균·비율을 대부분 맞혔다면 레벨 2부터 가도 돼요. 아니라면 레벨 1의 랩으로 감각을 먼저 만들어요. 어느 쪽이든 레벨 1은 언제든 돌아갈 수 있는 역이에요. 처음 예측과 실제 점수도 비교해 봐요.`,
    mount(el, api) {
      const Q = [
        { a: 'f', q: 'f(x) = 2x + 3 일 때, f(4)는?', o: ['9', '11', '14', '24'], c: 1, e: 'x 자리에 4를 넣어요. 2 × 4 + 3 = 11.' },
        { a: 'f', q: 'y = −3x + 5 의 그래프는 x가 커질수록 어떻게 될까요?', o: ['올라간다', '내려간다', '평평하다'], c: 1, e: '기울기가 −3, 음수예요. x가 1 커질 때마다 y는 3씩 작아져요.' },
        { a: 'f', q: '두 점 (1, 2)와 (3, 8)을 지나는 직선의 기울기는?', o: ['2', '3', '4', '6'], c: 1, e: 'y의 변화 ÷ x의 변화 = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.' },
        { a: 'm', q: '70, 80, 90, 100 네 점수의 평균은?', o: ['80', '85', '90', '340'], c: 1, e: '모두 더하면 340, 개수 4로 나누면 85.' },
        { a: 'm', q: '40문제 중 30문제를 맞혔어요. 정답률은?', o: ['30%', '70%', '75%', '133%'], c: 2, e: '30 ÷ 40 = 0.75 = 75%.' },
        { a: 'm', q: '점수가 50점에서 60점으로 올랐어요. 몇 % 오른 걸까요?', o: ['10%', '20%', '60%', '83%'], c: 1, e: '오른 10점을 처음 점수 50점으로 나눠요. 10 ÷ 50 = 0.2 = 20%.' },
        { a: 'p', q: '2¹⁰ (2를 열 번 곱한 수)은?', o: ['20', '100', '1024', '2048'], c: 2, e: '2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. 약 1000이라 컴퓨터에서 자주 써요.' },
        { a: 'p', q: '1비트는 0과 1, 두 가지 값을 나타내요. 4비트로는 몇 가지 값을 나타낼 수 있을까요?', o: ['4가지', '8가지', '16가지', '32가지'], c: 2, e: '비트 하나가 늘 때마다 가짓수가 2배예요. 2 × 2 × 2 × 2 = 2⁴ = 16가지.' }];
      const AR = { f: ['함수·기울기', [['l-1-1', '1-1 함수'], ['l-1-2', '1-2 기울기']]], m: ['평균·비율', [['l-1-3', '1-3 평균·흩어짐·확률']]], p: ['거듭제곱', [['l-1-4', '1-4 로그와 지수']]] }, KS = ['f', 'm', 'p'];
      let i = 0, ans = [], touched = false;
      el.innerHTML = `<div class="labgrid">
        <div><div class="row" id="dt03" aria-hidden="true" style="gap:6px;margin-bottom:12px"></div><div id="qa03"></div></div>
        <div class="ctrls">
          <div><div class="bigl">맞힌 문제</div><div class="big" id="sc03">0 / ${Q.length}</div></div>
          <div class="fig" id="bx03" style="height:150px;background:var(--bg2);border-radius:12px"><svg role="img" aria-label="영역별 맞힌 문제 수"></svg></div>
          <p class="small" style="margin:0">처음 고른 답으로만 채점해요. 점수보다 어느 영역이 약한지가 중요해요.</p>
        </div></div>`;
      const q = s => el.querySelector(s), qa = q('#qa03'), box = q('#bx03'), svg = box.querySelector('svg');
      const ok = j => ans[j] === Q[j].c;
      const sc = k => Q.reduce((s, x, j) => s + (x.a === k && ok(j) ? 1 : 0), 0), nq = k => Q.filter(x => x.a === k).length;
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const L = 104, R = 44, rh = (H - 16) / KS.length, bw = W - L - R;
        let s = '';
        KS.forEach((k, r) => {
          const tot = nq(k), c = sc(k), y = 8 + r * rh, h = Math.min(22, rh - 14), by = y + (rh - h) / 2;
          s += `<text x="${L - 10}" y="${y + rh / 2 + 5}" text-anchor="end" font-size="14" fill="var(--ink)">${AR[k][0]}</text>`;
          s += `<rect x="${L}" y="${by}" width="${bw}" height="${h}" rx="6" fill="var(--bg3)"/><rect x="${L}" y="${by}" width="${bw * c / tot}" height="${h}" rx="6" fill="var(--ok)"/>`;
          for (let t = 1; t < tot; t++) s += `<line x1="${L + bw * t / tot}" x2="${L + bw * t / tot}" y1="${by}" y2="${by + h}" stroke="var(--bg2)" stroke-width="3"/>`;
          s += `<text x="${W - 8}" y="${y + rh / 2 + 5}" text-anchor="end" font-size="14" font-weight="600" fill="var(--ink)">${c}/${tot}</text>`;
        });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const upd = () => {
        q('#sc03').textContent = `${Q.reduce((s, x, j) => s + (ok(j) ? 1 : 0), 0)} / ${Q.length}`;
        q('#dt03').innerHTML = Q.map((x, j) => `<span style="display:block;width:22px;height:8px;border-radius:4px;background:${ans[j] === undefined ? (j === i ? 'var(--c)' : 'var(--line)') : ok(j) ? 'var(--ok)' : 'var(--cor)'}"></span>`).join('');
        draw();
      };
      const showQ = () => {
        const x = Q[i], a = ans[i], done = a !== undefined;
        qa.innerHTML = `<div class="qc"><div class="small" style="margin-bottom:6px">${i + 1} / ${Q.length} · ${AR[x.a][0]}</div><div class="qq">${x.q}</div>
          <div class="qo">${x.o.map((o, j) => `<button data-j="${j}"${done && j === x.c ? ' class="right"' : done && j === a ? ' class="wrong"' : ''}>${o}</button>`).join('')}</div>
          ${done ? `<div class="ex">${a === x.c ? '<b>맞아요.</b> ' : `<b>정답은 ${x.o[x.c]}.</b> `}${x.e}</div><div class="row" style="margin-top:12px"><button class="btn pri" id="nx03">${i < Q.length - 1 ? '다음 문제 →' : '결과 보기 →'}</button></div>` : ''}</div>`;
        upd();
      };
      const showResult = () => {
        const tot = KS.reduce((s, k) => s + sc(k), 0), lv2 = tot >= 6 && sc('f') >= 2 && sc('m') >= 2;
        const weak = KS.filter(k => sc(k) / nq(k) < 0.6), bucket = tot <= 3 ? 0 : tot <= 6 ? 1 : 2, pr = api.pick;
        const prTxt = pr === undefined ? '' : pr === bucket ? '처음 예측이 맞았어요. 내 실력을 잘 알고 있네요.' : pr < bucket ? '처음 예측보다 잘했어요. 생각보다 준비가 돼 있어요!' : '처음 예측보다 적게 맞혔어요. 틀린 곳이 바로 출발점이에요.';
        qa.innerHTML = `<div class="card" style="border:2px solid var(--c)"><div class="bigl">점검 결과 · ${tot} / ${Q.length}</div><h3 style="font-size:22px;margin:4px 0 10px">${lv2 ? '레벨 2부터 시작해도 좋아요' : '레벨 1부터 차근차근 가요'}</h3>
          <p>${lv2 ? '함수와 평균·비율 감각이 충분해요. 레벨 0을 마치면 2-1로 바로 가도 돼요. 레벨 1은 막힐 때 돌아오는 역으로 남겨 두세요.' : '레벨 1의 랩으로 감각을 먼저 만들면 레벨 2가 훨씬 쉬워져요. 손으로 움직여 보면 금방 익숙해져요.'}</p>
          <p>${weak.length ? '다시 볼 곳: ' + weak.map(k => AR[k][1].map(l => `<a href="#${l[0]}">${l[1]}</a>`).join(', ')).join(', ') : '세 영역 모두 좋아요.'}</p>
          ${prTxt ? `<p class="small">${prTxt}</p>` : ''}
          <div class="row"><a class="btn pri" id="go03" href="#${lv2 ? 'l-2-1' : 'l-1-1'}">시작 역: ${lv2 ? '2-1 예측과 오차' : '1-1 함수'}</a><button id="re03">다시 풀기</button></div></div>`;
        i = Q.length; upd(); q('#go03').focus();
      };
      qa.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.id === 'nx03') { if (i < Q.length - 1) { i++; showQ(); q('#qa03 [data-j]').focus(); } else showResult(); return; }
        if (b.id === 're03') { i = 0; ans = []; showQ(); q('#qa03 [data-j]').focus(); return; }
        if (b.dataset.j === undefined || ans[i] !== undefined) return;
        ans[i] = +b.dataset.j; showQ(); q('#nx03').focus();
        if (!touched) { touched = true; api.reveal(); }
      });
      showQ();
      api.ro(box, draw);
    }
  },
  concept2: [
    { h: '점검 결과는 이렇게 써요', html: `<p>"레벨 2부터"가 나와도 레벨 1은 언제든 열려 있어요. 2-2에서 기울기가 헷갈리면 1-2로 잠깐 돌아가면 돼요. "레벨 1부터"가 나왔다면 오히려 좋은 출발이에요. 레벨 1에서 만든 감각은 뒤에서 계속 다시 써요.</p>
      <p>이 점검은 시험이 아니에요. 8문제로 실력을 정확히 잴 수는 없어요. 어디서 시작하면 덜 막힐지 정하는 <b>길잡이</b>로만 써요.</p>` }
  ],
  field: {
    title: '16GB 그래픽카드로 350억 파라미터 모델을 학습했어요',
    html: `<p>"거대 AI는 데이터센터에서나 다룬다"고 생각하기 쉬워요. 우리 팀은 게임용으로도 쓰는 <b>16GB 그래픽카드 2장</b>이 달린 PC 한 대로 350억 파라미터 모델을 학습시켰어요. 학습 중 카드 한 장이 쓴 메모리는 최대 약 13.9GB였어요.</p>
      <p>비결은 세 가지였어요. 숫자를 4비트로 가볍게 저장하기(5-3), 모델 전체가 아니라 작은 덧붙임만 학습하기(5-2), 모델의 일부만 깨워 쓰는 구조 활용하기(5-5).</p>
      <p>그래픽카드 <b>1장</b>으로도 됐어요. 모델 일부를 컴퓨터의 주 메모리(RAM)에 두고 필요할 때 불러오는 방식이에요. 대신 2장보다 느렸어요. 1초에 학습한 답 토큰이 약 55개, 2장일 때는 약 91개였어요. 여러분이 레벨 7에서 다룰 모델은 이보다 훨씬 작아요. Colab 무료 GPU나 16GB GPU PC면 충분해요.</p>`,
    src: 'C-0021, X-0015 (2026-12-10)'
  },
  quiz: [
    { q: '레벨 0~3의 직접 해보기를 하려면 무엇이 필요할까요?', o: ['브라우저 하나', '파이썬과 GPU', '유료 AI 서비스 계정'], a: 0,
      ex: ['맞아요. 모든 계산이 페이지 안에서 돌아가요. 설치할 것이 없어요.', '파이썬은 레벨 4부터 선택, GPU는 레벨 7에서 필요해요.', '이 사이트는 외부 AI 서비스를 쓰지 않아요. 계정도 필요 없어요.'] },
    { q: '파이썬 코딩이 꼭 필요해지는 건 언제일까요?', o: ['레벨 0부터', '레벨 4부터 선택, 레벨 7에서 필수', '끝까지 필요 없다'], a: 1,
      ex: ['처음에는 코딩 없이 개념과 랩으로 배워요.', '맞아요. 레벨 4부터 원하면 코드를 돌려 보고, 레벨 7에서는 직접 학습 코드를 실행해요.', '레벨 7에서 실제 모델을 학습시키려면 코드를 돌려야 해요.'] },
    { q: '350억 파라미터 모델을 16GB 그래픽카드로 학습할 수 있었던 이유로 알맞은 것은?', o: ['그래픽카드 100장을 빌려서', '숫자를 가볍게 저장하고, 작은 덧붙임만 학습해서', '모델을 35억 파라미터로 줄여서'], a: 1,
      ex: ['집 PC 한 대, 그래픽카드 2장(또는 1장)이었어요.', '맞아요. 4비트 저장과 작은 덧붙임 학습, 일부만 깨우는 구조 덕분이에요. 레벨 5에서 하나씩 배워요.', '모델 크기는 그대로 350억이었어요. 저장 방식과 학습 방식을 바꿨어요.'] }
  ],
  summary: ['필요한 수학은 함수, 기울기, 평균·비율, 거듭제곱 네 가지예요. 미분과 행렬은 사이트 안에서 배워요.', '레벨 0~3은 브라우저만, 레벨 4부터 파이썬은 선택, 레벨 7에서는 파이썬과 GPU(Colab 또는 16GB PC)가 필요해요.', '[[양자화]] 같은 기법 덕분에 350억 [[파라미터]] [[모델]]도 집 PC에서 학습할 수 있어요.'],
  more: `<p style="margin-top:10px">숫자 하나를 몇 비트로 저장하느냐에 따라 모델 크기가 정해져요. 8비트가 1바이트예요.</p>
    <p style="text-align:center;font-size:17px"><code>모델 크기(바이트) = 파라미터 수 × 비트 수 ÷ 8</code></p>
    <div class="scroll"><table><thead><tr><th>저장 방식</th><th class="n">350억 개일 때</th></tr></thead><tbody>
    <tr><td>16비트</td><td class="n">70 GB</td></tr><tr><td>8비트</td><td class="n">35 GB</td></tr><tr><td>4비트</td><td class="n">17.5 GB</td></tr></tbody></table></div>
    <p style="margin-top:12px">4비트로 줄여도 17.5GB라서 16GB 한 장에는 다 안 들어가요. 그래서 두 장에 나누거나, 일부를 주 메모리(RAM)에 둬요. 학습에는 이것 말고도 메모리가 더 들어요(5-4에서 계산해 봐요).</p>
    <pre><code>params = 35_000_000_000
for bits in (16, 8, 4):
    gb = params * bits / 8 / 1e9
    print(bits, "비트:", gb, "GB")   # 70.0, 35.0, 17.5</code></pre>`
};
