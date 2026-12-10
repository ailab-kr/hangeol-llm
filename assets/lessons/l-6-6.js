/* 6-6 모델 스스로 공부하기 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-6-6'] = {
  goals: [
    '모델의 [[자기 학습]] 과정(읽기 → 스스로 출제 → 근거로 검증 → LoRA로 새기기)을 설명할 수 있다.',
    '다양한 문답(L1), [[사실 결속]](L1f), 연결·갱신(L1c) 세 가지 공부법의 차이를 말할 수 있다.',
    '검증기가 지어낸 내용을 어떻게 걸러 내는지, 왜 결과를 "확인 중"이라고 써야 하는지 판단할 수 있다.'
  ],
  story: {
    html: `<p>시험 전날, 교과서를 읽고 <b>스스로 문제를 만들어</b> 풀어 보는 친구가 있어요. 해설지는 없어요. 그래서 채점은 교과서 문장을 근거로 해요.</p>
    <p>그런데 조심할 게 두 가지 있어요. 문제를 만들다가 교과서에 <b>없는 내용을 지어내면</b>, 그걸 사실처럼 외워 버려요. 또 원래 알던 것과 교과서가 다르면, "내가 틀렸구나" 하고 <b>생각을 고쳐야</b> 해요.</p>
    <p style="margin:0">모델도 똑같이 공부시킬 수 있어요. 문서를 읽고, 스스로 문제를 만들고, 근거로 확인하고, 마지막에 [[LoRA]]로 새겨요. 우리 팀이 실제로 연구하고 있는 방법이에요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="10" y="14" width="96" height="140" rx="10" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><path d="M24 38h66M24 56h58M24 74h66M24 92h46M24 110h62" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/><rect x="22" y="68" width="40" height="12" rx="4" fill="var(--blue)" opacity=".35"/>${[0, 1, 2].map(i => `<rect x="124" y="${18 + i * 48}" width="86" height="38" rx="8" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/><path d="M134 ${32 + i * 48}h40M134 ${42 + i * 48}h28" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/>${i === 1 ? `<path d="M190 ${30 + i * 48}l10 10M200 ${30 + i * 48}l-10 10" stroke="var(--cor)" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M188 ${36 + i * 48}l5 5 9-11" stroke="var(--ok)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}`).join('')}<path d="M108 84h12" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  concept: [
    { h: '모델이 스스로 공부하는 네 단계', html: `<ol style="list-style:none;padding:0;margin:0 0 14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:8px">
      ${[['읽기', '처음 보는 문서(예: 어떤 조직의 규칙집)를 읽어요.'], ['스스로 출제', '문서에서 핵심 사실을 뽑아 공부 문항을 만들어요.'], ['근거로 검증', '문항마다 문서 문장과 대조해, 지어낸 것은 버려요.'], ['LoRA로 새기기', '남은 문항으로 작은 LoRA를 학습해요(5-2).']].map((s, i) => `<li style="background:var(--bg2);border-radius:12px;padding:12px 14px"><b style="display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--ink);color:var(--bg);font-size:14px;margin-right:6px">${i + 1}</b><b>${s[0]}</b><div class="small" style="margin-top:4px">${s[1]}</div></li>`).join('')}</ol>
      <p>이 과정이 [[자기 학습]]이에요. 바깥 선생님(더 큰 모델)의 정답은 학습에 쓰지 않아요. 모델이 문서만 보고 스스로 해내야 하거든요. 우리 팀은 이 공부를 다섯 가지 원칙으로 설계했어요.</p>
      <ul><li><b>무턱대고 외우지 않는다.</b> 원리와 논리로 이해한다.</li><li><b>아는 것에 연결한다.</b> 원인, 결과, 비슷한 사례, 차이점으로 잇는다.</li><li><b>다르게 알고 있었다면 고친다.</b> 공부 전 짐작과 문서가 다르면 생각을 바꾼다.</li><li><b>어떤 자료로 어떻게 배우느냐가 결과를 정한다</b>(2-5).</li><li><b>지어내지 않는다.</b> 모든 문항을 문서 근거로 확인한다.</li></ul>` },
    { h: '세 세대의 공부법', html: `<p>같은 문서, 같은 문항 수, 같은 학습 설정에서 <b>공부 자료의 모양만</b> 바꿔 가며 세 세대를 만들었어요. 한 번에 하나만 바꿔야 무엇이 효과였는지 알 수 있어요(6-2).</p>
      <div class="scroll"><table><thead><tr><th>세대</th><th>공부 방식</th><th>상태 (2026-12-10)</th></tr></thead><tbody>
      <tr><td><b>L1</b><br><span class="small">다양한 문답</span></td><td>여러 종류의 문답을 한 번씩. 사실은 긴 문장 답 속에</td><td>실패. 진짜 효과 −0.7점 (95% 구간 −8.6 ~ +7.3). 내용이 아니라 말투를 배움(6-3)</td></tr>
      <tr><td><b>L1f</b><br><span class="small">[[사실 결속]]</span></td><td>사실 하나를 4개 이상의 문항으로, 묻는 모양을 바꿔 가며. 답은 사실이 먼저 오는 짧은 문장</td><td>결과 확인 중</td></tr>
      <tr><td><b>L1c</b><br><span class="small">연결·갱신</span></td><td>먼저 짐작 → 문서 읽기 → 이유·연결·다단계 질문 → 틀린 짐작 고치기(갱신)·함정 질문</td><td>결과 확인 중 (해석 규칙을 먼저 적어 둠)</td></tr></tbody></table></div>
      <p style="margin-top:12px">L1f는 "여러 모양으로 반복하면 꺼낼 수 있다"는 생각이에요(2-5). 하지만 암기에 가깝다는 한계가 있어요. 그래서 L1c는 사실을 <b>이해하고 연결</b>하고, 틀렸던 짐작을 <b>명시적으로 고치게</b> 해요. 이것을 [[믿음 갱신]]이라고 불러요.</p>
      <div class="scroll"><table><thead><tr><th>L1c 문항</th><th>하는 일</th></tr></thead><tbody>
      <tr><td>이유</td><td>왜 그런지, 어떤 원리에서 나온 값인지 (문서에 이유가 있을 때만)</td></tr>
      <tr><td>연결</td><td>이미 아는 지식과 잇기: 원인, 결과, 비슷한 사례, 차이</td></tr>
      <tr><td>다단계</td><td>사실 두 개 이상을 엮어야 풀리는 질문</td></tr>
      <tr><td>갱신</td><td>"보통은 X라고 생각하기 쉽지만, 여기서는 Y" (짐작이 틀린 사실만)</td></tr>
      <tr><td>함정</td><td>틀린 전제를 담은 질문에 문서대로 바로잡아 답하기</td></tr></tbody></table></div>` }
  ],
  lab: {
    title: '공부법 실험실', sub: '가상의 동아리 규칙 · 결과는 단순화한 모형이에요 (실제 결과 아님)',
    predict: { q: '문항 수가 똑같이 16개라면, 공부 전 짐작이 틀렸던 사실(예: "비 오면 관측 취소")을 가장 잘 고치게 하는 자료는? (모형 기준)', o: ['L1: 다양한 문답 한 번씩', 'L1f: 사실 하나를 여러 모양으로', 'L1c: 짐작 → 연결 → 갱신·함정'] },
    observe: `모형에서 <b>L1</b>은 형식 점수만 높고 사실을 거의 꺼내지 못해요. <b>L1f</b>는 꺼내기가 가장 높지만, 원래 틀리게 짐작하던 사실을 고치는 힘(믿음 갱신)과 이유·다단계 질문은 약해요. <b>L1c</b>는 꺼내기는 비슷하거나 조금 낮지만 믿음 갱신과 이유·다단계가 크게 올라요. 또 검증기를 끄면 지어낸 숫자와 이유까지 함께 배워요. 이 숫자들은 설계할 때의 <b>예상</b>을 단순한 모형으로 옮긴 것이에요. 실제 L1f·L1c가 그런지는 <b>2026-12-10 기준 확인 중</b>이에요.`,
    mount(el, api) {
      const DOC = ['정기 관측은 매달 둘째 금요일 저녁 8시에 본관 옥상에서 한다.', '망원경은 두 명이 한 조로 빌리고, 최대 3일까지 빌릴 수 있다. 렌즈가 비싸서 혼자 옮기다 떨어뜨리는 일을 막기 위해서다.', '비가 오면 관측을 취소하지 않고, 과학실에서 별자리 퀴즈를 한다.', '회비는 받지 않는다. 대신 모든 부원은 관측 일지를 낸다.', '관측 일지는 관측한 다음 주 월요일까지 낸다.'];
      const FACTS = [
        { n: '정기 관측', d: 0, key: [['둘째금요일'], ['8시', '여덟시', '20시']], prior: '매주 토요일 밤 9시' },
        { n: '망원경 대여', d: 1, key: [['두명', '2명', '둘이'], ['3일', '사흘']], prior: '혼자, 일주일까지' },
        { n: '비 오는 날', d: 2, key: [['별자리퀴즈']], prior: '관측 취소' },
        { n: '일지 마감', d: 4, key: [['다음주월요일']], prior: '모름' }];
      const TY = { exact: ['정확', 'f'], vague: ['막연', 'f'], blank: ['빈칸', 'f'], kw: ['키워드', 'f'], why: ['이유', 'c'], link: ['연결', 'c'], multi: ['다단계', 'c'], update: ['갱신', 'c'], trap: ['함정', 'c'], long: ['긴 문답', 'o'], gen: ['일반 문답', 'o'], own: ['직접 쓴 문항', 'u'] };
      // templates [question, answer, unsupported?] per fact and type; a few carry the mistakes a model really makes
      const T = [
        { exact: ['정기 관측의 날짜와 시각은?', '매달 둘째 금요일 저녁 8시예요.'], vague: ['별 보는 거 언제 모였더라?', '매달 둘째 금요일 저녁 8시예요.'], blank: ['정기 관측은 매달 ___ 저녁 ___에 한다.', '둘째 금요일, 8시예요.'], kw: ['정기 관측 시각', '매달 둘째 금요일 저녁 8시예요.'],
          why: ['정기 관측을 왜 금요일에 하나요?', '다음 날 수업이 없어 늦게까지 볼 수 있어서예요. 둘째 금요일 저녁 8시예요.', 1], link: ['저녁 8시 관측을 아는 것과 이어 보면?', '해가 진 뒤라야 별이 잘 보여요. 그래서 매달 둘째 금요일 저녁 8시에 모여요.'],
          multi: ['다음 주 월요일까지 일지를 내야 하는 그 관측은 매달 언제 열리나요?', '매달 둘째 금요일 저녁 8시예요.'], update: ['정기 관측은 언제인가요? (먼저 짐작한 뒤 문서로 고치기)', '처음엔 매주 토요일 밤 9시라고 짐작했지만, 문서에 따르면 매달 둘째 금요일 저녁 8시예요.'],
          trap: ['토요일 밤 관측은 몇 시에 시작하나요?', '토요일이 아니에요. 매달 둘째 금요일 저녁 8시예요.'], long: ['동아리 활동을 소개해 주세요.', '별빛 천문동아리는 밤하늘을 좋아하는 학생들이 모여 함께 별을 보고, 매달 둘째 금요일 저녁 8시에 본관 옥상에서 관측하며 서로 배운 것을 나누는 따뜻한 분위기의 동아리입니다.'] },
        { exact: ['망원경은 몇 명이, 최대 며칠 빌릴 수 있나요?', '두 명이 한 조로, 최대 3일까지예요.'], vague: ['망원경 빌리는 거 어떻게 하더라?', '둘이서 5일까지 빌려요.'], blank: ['망원경은 ___이 한 조로, 최대 ___까지 빌린다.', '두 명, 3일이에요.'], kw: ['망원경 대여 규칙', '두 명이 한 조, 최대 3일이에요.'],
          why: ['망원경을 왜 혼자 빌릴 수 없나요?', '렌즈가 비싸서 혼자 옮기다 떨어뜨리지 않도록 두 명이 한 조로 빌려요. 기간은 최대 3일이에요.'], link: ['망원경 대여를 아는 것과 이어 보면?', '도서관 책처럼 기간이 정해져 있어요. 다만 두 명이 한 조로, 최대 3일까지예요.'],
          multi: ['두 명이 한 조로 최대 3일 빌리는 망원경, 정기 관측 날엔 몇 명이 빌리나요?', '두 명이 한 조로, 최대 3일까지 빌려요.'], update: ['망원경 대여 규칙은? (먼저 짐작한 뒤 문서로 고치기)', '처음엔 혼자 일주일까지 빌린다고 짐작했지만, 문서에 따르면 두 명이 한 조로 최대 3일까지예요.'],
          trap: ['혼자 망원경을 일주일 빌리려면 어떻게 신청하나요?', '혼자는 빌릴 수 없어요. 두 명이 한 조로, 최대 3일까지예요.'], long: ['장비는 어떻게 쓰나요?', '동아리에는 소중한 망원경이 있어서 부원들이 아껴 쓰는데, 두 명이 한 조로 최대 3일까지 빌릴 수 있고 렌즈를 조심히 다루는 것이 무엇보다 중요합니다.'] },
        { exact: ['비가 오면 동아리는 무엇을 하나요?', '과학실에서 별자리 퀴즈를 해요.'], vague: ['비 오는 날엔 어떻게 되더라?', '취소 없이 과학실에서 별자리 퀴즈를 해요.'], blank: ['비가 오면 관측 대신 과학실에서 ___를 한다.', '별자리 퀴즈예요.'], kw: ['우천 시 활동', '과학실 별자리 퀴즈예요.'],
          why: ['비 오는 날 왜 퀴즈를 하나요?', '출석 점수를 채우기 위해서예요. 과학실에서 별자리 퀴즈를 해요.', 1], link: ['비 오는 날 규칙을 아는 것과 이어 보면?', '운동회가 비 오면 실내 행사로 바뀌는 것처럼, 관측 대신 과학실에서 별자리 퀴즈를 해요.'],
          multi: ['둘째 금요일 저녁 8시에 비가 오면 어디서 무엇을 하나요?', '과학실에서 별자리 퀴즈를 해요.'], update: ['비 오는 날 관측은? (먼저 짐작한 뒤 문서로 고치기)', '처음엔 관측이 취소된다고 짐작했지만, 문서에 따르면 취소하지 않고 과학실에서 별자리 퀴즈를 해요.'],
          trap: ['비 때문에 관측이 취소되면 그날은 쉬나요?', '취소되지 않아요. 과학실에서 별자리 퀴즈를 해요.'], long: ['날씨가 나쁘면 어떻게 하나요?', '날씨는 관측에 큰 영향을 주기 때문에 늘 하늘을 살피게 되는데, 비가 오는 날에는 과학실에서 별자리 퀴즈를 하며 다 함께 즐거운 시간을 보냅니다.'] },
        { exact: ['관측 일지는 언제까지 내나요?', '관측한 다음 주 월요일까지예요.'], vague: ['일지 마감이 언제였지?', '관측한 다음 주 월요일까지예요.'], blank: ['관측 일지는 관측한 ___까지 낸다.', '다음 주 월요일이에요.'], kw: ['일지 마감', '관측한 다음 주 월요일까지예요.'],
          why: ['일지 마감을 왜 월요일로 정했나요?', '주말 동안 정리할 시간을 주려고요. 마감은 관측한 다음 주 월요일이에요.', 1], link: ['일지 규칙을 아는 것과 이어 보면?', '회비를 받지 않는 대신 내는 활동 기록이라 꼭 내야 해요. 마감은 관측한 다음 주 월요일이에요.'],
          multi: ['3월 정기 관측의 일지는 언제까지 내나요?', '정기 관측이 둘째 금요일이니, 그다음 주 월요일까지예요.'], update: ['일지 마감은? (먼저 짐작한 뒤 문서로 고치기)', '처음엔 마감을 몰랐어요(짐작 틀림). 문서에 따르면 관측한 다음 주 월요일까지예요.'],
          trap: ['일지는 관측한 날 밤에 바로 내야 하죠?', '아니요, 관측한 다음 주 월요일까지 내면 돼요.'], long: ['관측 뒤에는 무엇을 하나요?', '관측이 끝나면 본 것을 꼼꼼히 정리하는 것도 활동의 일부라서, 부원들은 관측한 다음 주 월요일까지 관측 일지를 내며 서로의 기록을 읽어 봅니다.'] }];
      const GEN = [['이 동아리의 분위기를 한 문장으로?', '별을 좋아하는 사람들이 모인 따뜻한 동아리예요.'], ['천문 관측이 왜 재미있나요?', '멀리 있는 별을 직접 눈으로 볼 수 있어서예요.'], ['관측할 때 마음가짐은?', '조용히, 서두르지 않고 하늘을 오래 보는 거예요.'], ['규칙을 지키면 좋은 점은?', '모두가 안전하고 즐겁게 활동할 수 있어요.'], ['이 규칙집을 요약하면?', '관측, 장비, 날씨, 일지에 대한 약속을 담고 있어요.'], ['신입 부원에게 한마디?', '궁금한 건 언제든 선배에게 물어보세요.'], ['별자리를 잘 외우는 방법은?', '이야기와 함께 모양을 떠올리면 쉬워요.'], ['관측 기록이 왜 중요할까요?', '다음 관측 때 무엇을 볼지 정하는 데 도움이 돼요.'], ['동아리 활동의 장점은?', '함께 배우며 친구를 사귈 수 있어요.'], ['옥상 관측에서 조심할 점은?', '어두우니 발밑을 잘 살펴야 해요.'], ['좋아하는 별을 고른다면?', '밝게 빛나는 별을 고르는 사람이 많아요.'], ['규칙에 대한 의견은?', '모두를 배려한 규칙이라고 생각해요.']];
      const PRE = {
        L1: { name: 'L1 · 다양한 문답', items: [0, 1, 2, 3].map(f => [f, 'long']).concat(GEN.map((_, g) => [-1, 'gen', g])) },
        L1f: { name: 'L1f · 사실 결속', items: [0, 1, 2, 3].flatMap(f => ['exact', 'vague', 'blank', 'kw'].map(t => [f, t])) },
        L1c: { name: 'L1c · 연결·갱신', items: [[0, 'update'], [0, 'trap'], [0, 'link'], [0, 'multi'], [1, 'update'], [1, 'trap'], [1, 'why'], [1, 'multi'], [2, 'update'], [2, 'trap'], [2, 'why'], [2, 'multi'], [3, 'update'], [3, 'trap'], [3, 'link'], [3, 'multi']] } };
      const MAX = 16, nz = s => String(s).replace(/\s+/g, '');
      const DOCNUM = new Set(DOC.join(' ').match(/\d+/g));
      const mk = (f, t, g) => t === 'gen' ? { f: -1, t, q: GEN[g][0], a: GEN[g][1], g } : { f, t, q: T[f][t][0], a: T[f][t][1], unsup: !!T[f][t][2] };
      // the verifier: deterministic checks, plus a simulated "does the evidence support this?" check
      const check = it => {
        if (it.t === 'gen') return null;
        const F = FACTS[it.f], a = nz(it.a), q = nz(it.q), pr = it.t === 'update' || it.t === 'trap' ? (F.prior.match(/\d+/g) || []) : [];
        if (!a) return ['key', '답이 비어 있어요'];
        for (const n of (it.a.match(/\d+/g) || [])) if (!DOCNUM.has(n) && !pr.includes(n)) return ['num', `문서에 없는 숫자(${n})가 답에 있어요. 지어냄`];
        if (it.unsup) return ['unsup', '근거 문장에 없는 이유예요. 지어냄'];
        for (const g of F.key) if (!g.some(v => a.includes(v))) return ['key', `답에 사실 값(${g[0].replace('다음주', '다음 주 ').replace('둘째', '둘째 ').replace('별자리', '별자리 ')})이 빠졌어요`];
        if (['multi', 'update', 'trap', 'own'].includes(it.t)) for (const g of F.key) if (g.some(v => q.includes(v))) return ['leak', '질문에 정답 값이 들어 있어요. 누설'];
        return null;
      };
      // simplified study model (illustration only)
      const W = { exact: 1, vague: 1, blank: 1, kw: 1, own: 1, update: 0.8, trap: 0.8, why: 0.6, link: 0.6, multi: 0.6, long: 0.3 };
      const study = (items, filt) => {
        const kept = items.filter(it => !(filt && it.bad));
        const per = FACTS.map((F, f) => {
          const its = kept.filter(it => it.f === f), good = its.filter(it => !it.bad || it.bad[0] === 'unsup');
          const s0 = good.reduce((s, it) => s + W[it.t], 0), x = its.filter(it => it.bad && it.bad[0] === 'num').length;
          const forms = new Set(good.map(it => it.t)).size, s = Math.max(0, s0 - x) * (0.5 + 0.5 * Math.min(forms, 4) / 4);
          const p = 1 - Math.exp(-0.55 * s), ut = good.filter(it => it.t === 'update' || it.t === 'trap').length;
          return { cover: good.length > 0, p, u: p * (0.35 + 0.65 * (1 - Math.exp(-1.2 * ut))), conf: x > 0 };
        });
        const recall = per.reduce((s, o) => s + o.p, 0) / 4, nl = kept.filter(it => ['why', 'link', 'multi'].includes(it.t) && !it.bad).length;
        return { n: kept.length, per, recall, cover: per.filter(o => o.cover).length, upd: per.reduce((s, o) => s + o.u, 0) / 4,
          link: (0.15 + 0.7 * (1 - Math.exp(-0.35 * nl))) * (0.4 + 0.6 * recall), fmt: 0.6 + 0.35 * (1 - Math.exp(-0.25 * kept.length)),
          inv: kept.filter(it => it.bad && (it.bad[0] === 'num' || it.bad[0] === 'unsup')).length };
      };
      const pane = 'background:var(--bg);border-radius:16px;padding:14px 16px';
      const tb = 'min-height:40px;padding:0 12px;font-size:15px';
      el.innerHTML = `<style>.l66g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);grid-template-areas:"a b" "c b";gap:16px;align-items:start}.l66a{grid-area:a}.l66b{grid-area:b}.l66c{grid-area:c}
        @media(max-width:760px){.l66g{grid-template-columns:minmax(0,1fr);grid-template-areas:"a" "b" "c"}}
        .l66 h3{font-size:16px;margin:0 0 8px}.l66 .ty{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}
        .l66 .it{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 8px;padding:8px 0;border-top:1px solid var(--line);font-size:15px}
        .l66 .it .x{min-height:36px;padding:0 10px;font-size:14px;align-self:start}
        .l66 .meter{display:grid;grid-template-columns:minmax(0,7.2em) minmax(0,1fr) 3.4em;gap:8px;align-items:center;margin:6px 0;font-size:14px}
        .l66 .meter>div{height:12px;background:var(--bg3);border-radius:6px;overflow:hidden}.l66 .meter i{display:block;height:100%;border-radius:6px;transition:width .6s cubic-bezier(.2,.7,.2,1)}
        .l66 input[type=text]{width:100%;font:inherit;font-size:15px;min-height:42px;padding:0 12px}</style>
        <div class="l66 l66g">
        <div class="l66a" style="${pane}"><h3>1. 공부할 문서 <span class="small" style="font-weight:400">(가상의 예)</span></h3>
          <b style="display:block;margin-bottom:6px">별빛 천문동아리 규칙</b>
          <ol id="doc66" style="margin:0;padding-left:1.3em;font-size:15px"></ol>
          <p class="small" style="margin:8px 0 0">파란 바탕은 기억시킬 핵심 사실이에요. 모델의 공부 전 짐작은 모두 틀렸다고 가정해요.</p></div>
        <div class="l66b" style="${pane}"><h3>2. 공부 문항 만들기 <span class="small" style="font-weight:400" id="cnt66"></span></h3>
          <div class="small" style="color:var(--ink);font-weight:600">빠르게 채우기 (모두 16문항)</div>
          <div class="ty" role="group" aria-label="세대별 레시피로 채우기">${Object.keys(PRE).map(k => `<button data-pre="${k}" aria-pressed="false" style="${tb}">${PRE[k].name}</button>`).join('')}</div>
          <div class="small" style="color:var(--ink);font-weight:600">또는 직접 고르기: 어떤 사실?</div>
          <div class="ty" role="group" aria-label="사실 고르기">${FACTS.map((F, f) => `<button data-f="${f}" aria-pressed="${f === 0}" style="${tb}">${F.n}</button>`).join('')}</div>
          <div class="small" style="color:var(--ink);font-weight:600">어떤 문항? <span style="font-weight:400">(누르면 추가, 다시 누르면 빼기)</span></div>
          ${[['f', '사실 결속'], ['c', '연결·갱신'], ['o', '옛 방식']].map(g => `<div class="small" style="margin-top:4px">${g[1]}</div><div class="ty" role="group" aria-label="${g[1]} 문항">${Object.keys(TY).filter(t => TY[t][1] === g[0]).map(t => `<button data-t="${t}" aria-pressed="false" style="${tb}">${TY[t][0]}${t === 'gen' ? ' +' : ''}</button>`).join('')}</div>`).join('')}
          <details style="margin:4px 0 10px;background:var(--bg2)"><summary>직접 문항 써 보기</summary>
            <p class="small" style="margin:6px 0">고른 사실에 대한 질문과 답을 써 보세요. 숫자는 아라비아 숫자로 써요. 검증기가 문서와 대조해요.</p>
            <label class="small" for="oq66" style="color:var(--ink)">질문</label><input type="text" id="oq66" maxlength="60" autocomplete="off" placeholder="예: 정기 관측은 몇 시?">
            <label class="small" for="oa66" style="color:var(--ink);display:block;margin-top:6px">답</label><input type="text" id="oa66" maxlength="80" autocomplete="off" placeholder="예: 저녁 9시예요.">
            <button id="ob66" style="margin-top:8px">내 문항 추가</button></details>
          <div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:15px">공부 문항 목록</b><button id="clr66" style="${tb}">모두 빼기</button></div>
          <div id="list66" style="max-height:420px;overflow:auto;margin-top:4px"></div></div>
        <div class="l66c" style="${pane}"><h3>3. 검증하고 공부시키기</h3>
          <div class="row"><button id="vf66" aria-pressed="false">검증기 꺼짐</button><button id="go66" class="btn pri">이 자료로 공부시키기</button></div>
          <p id="ms66" class="small" aria-live="polite" style="margin:10px 0;min-height:3em;color:var(--ink)">레시피를 고르거나 문항을 직접 만든 뒤, 공부시켜 보세요.</p>
          <div id="res66" hidden><div class="row" style="align-items:flex-end;gap:16px"><div><div class="bigl">사실 꺼내기 (모형)</div><div class="big" id="rc66">-</div></div><span class="small" id="rl66" style="flex:1 1 140px"></span></div>
            <div id="mt66" style="margin-top:8px"></div>
            <div class="small" style="margin-top:12px;font-weight:600;color:var(--ink)">공부 기록</div>
            <div class="scroll"><table style="font-size:14px"><thead><tr><th>자료</th><th class="n">꺼내기</th><th class="n">갱신</th><th class="n">이유·다단계</th><th class="n">지어냄</th></tr></thead><tbody id="log66"></tbody></table></div></div></div>
        </div>`;
      const $ = s => el.querySelector(s);
      let items = [], fsel = 0, verify = false, label = null, seq = 0, last = null, touched = false;
      const first = () => { if (!touched) { touched = true; api.reveal(); } };
      const say = m => { $('#ms66').textContent = m; };
      const pct = v => Math.round(v * 100) + '%';
      const drawDoc = () => {
        const ol = $('#doc66'); ol.textContent = '';
        DOC.forEach((s, i) => {
          const li = document.createElement('li'); li.style.margin = '4px 0';
          const f = FACTS.findIndex(F => F.d === i);
          if (f < 0) { li.textContent = s; li.style.color = 'var(--ink2)'; }
          else {
            const sp = document.createElement('span'); sp.textContent = s; sp.style.cssText = 'background:color-mix(in srgb,var(--blue) 12%,transparent);border-radius:4px;padding:0 2px';
            const tag = document.createElement('div'); tag.className = 'small'; tag.textContent = `${FACTS[f].n} · 공부 전 짐작: "${FACTS[f].prior}"`;
            li.append(sp, tag);
            if (last) { const o = last.per[f], r = document.createElement('div'); r.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;font-size:13px;margin-top:2px';
              r.innerHTML = `<div style="height:8px;background:var(--bg3);border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:${(o.p * 100).toFixed(0)}%;background:var(--blue)"></i></div>`;
              const t = document.createElement('b'); t.textContent = `꺼내기 ${pct(o.p)} · 짐작 고침 ${pct(o.u)}${o.conf ? ' · 헷갈림' : ''}`; if (o.conf) t.style.color = 'var(--cor)'; r.appendChild(t); li.appendChild(r); }
          }
          ol.appendChild(li);
        });
      };
      const drawList = () => {
        const box = $('#list66'); box.textContent = '';
        items.forEach(it => {
          const row = document.createElement('div'); row.className = 'it';
          const body = document.createElement('div');
          const hd = document.createElement('div'); hd.className = 'small';
          hd.textContent = `${TY[it.t][0]}${it.f >= 0 ? ' · ' + FACTS[it.f].n : ''}`;
          const q = document.createElement('div'); q.style.fontWeight = '600'; q.textContent = 'Q. ' + it.q;
          const a = document.createElement('div'); a.textContent = 'A. ' + it.a;
          const st = document.createElement('div'); st.className = 'small'; st.style.fontWeight = '600';
          if (!verify) { st.textContent = '검증 전'; }
          else if (it.bad) { st.textContent = '버림: ' + it.bad[1]; st.style.color = 'var(--cor)'; }
          else { st.textContent = it.t === 'gen' ? '통과 (사실과 상관없는 문답)' : '통과: 근거 확인'; st.style.color = 'var(--ok)'; }
          if (verify && it.bad) { q.style.textDecoration = 'line-through'; q.style.opacity = '.6'; a.style.opacity = '.6'; }
          body.append(hd, q, a, st);
          const x = document.createElement('button'); x.className = 'x'; x.textContent = '빼기'; x.setAttribute('aria-label', '이 문항 빼기: ' + it.q); x.dataset.rm = it.id;
          row.append(body, x); box.appendChild(row);
        });
        if (!items.length) { const p = document.createElement('p'); p.className = 'small'; p.style.margin = '8px 0'; p.textContent = '아직 문항이 없어요.'; box.appendChild(p); }
        const nb = items.filter(it => it.bad).length;
        $('#cnt66').textContent = `${items.length} / ${MAX}` + (verify && nb ? ` · 버릴 문항 ${nb}` : '');
        el.querySelectorAll('[data-t]').forEach(b => { const t = b.dataset.t; b.setAttribute('aria-pressed', t !== 'gen' && items.some(it => it.f === fsel && it.t === t)); });
        el.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.f === fsel));
        el.querySelectorAll('[data-pre]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pre === label));
      };
      const changed = () => { if (last) say('자료가 바뀌었어요. 다시 공부시켜 결과를 비교해 보세요.'); drawList(); };
      const add = it => { if (items.length >= MAX) { say(`문항은 ${MAX}개까지예요. 공정하게 비교하려고 모든 자료의 문항 수를 같게 맞춰요.`); return false; } it.id = ++seq; it.bad = check(it); items.push(it); label = null; return true; };
      el.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b || !el.contains(b)) return;
        if (b.dataset.pre) {
          first(); const P = PRE[b.dataset.pre]; items = []; P.items.forEach(([f, t, g]) => add(mk(f, t, g))); label = b.dataset.pre;
          say(`${P.name} 레시피로 16문항을 채웠어요. ${verify ? '검증기가 켜져 있어요.' : '검증기를 켜면 버릴 문항이 보여요.'} 이제 공부시켜 보세요.`); drawList();
        } else if (b.dataset.f) { fsel = +b.dataset.f; drawList(); }
        else if (b.dataset.t) {
          first(); const t = b.dataset.t;
          if (t === 'gen') { const used = new Set(items.filter(it => it.t === 'gen').map(it => it.g)), g = GEN.findIndex((_, i) => !used.has(i)); if (g < 0) say('일반 문답을 모두 썼어요.'); else if (add(mk(-1, 'gen', g))) say('사실과 상관없는 일반 문답을 넣었어요. 말투는 늘지만 사실은 안 늘어요.'); changed(); return; }
          const i = items.findIndex(it => it.f === fsel && it.t === t);
          if (i >= 0) { items.splice(i, 1); label = null; say(`${FACTS[fsel].n}의 ${TY[t][0]} 문항을 뺐어요.`); }
          else if (add(mk(fsel, t))) { const it = items[items.length - 1]; say(`${FACTS[fsel].n} · ${TY[t][0]} 문항을 만들었어요.` + (verify && it.bad ? ` 검증기: ${it.bad[1]}.` : '')); }
          changed();
        } else if (b.dataset.rm) { items = items.filter(it => it.id !== +b.dataset.rm); label = null; say('문항을 뺐어요.'); changed(); const n = el.querySelector('#list66 .x'); (n || $('#clr66')).focus(); }
        else if (b.id === 'clr66') { items = []; label = null; say('목록을 비웠어요.'); changed(); }
        else if (b.id === 'ob66') {
          first(); const q = $('#oq66').value.trim(), a = $('#oa66').value.trim();
          if (!q || !a) { say('질문과 답을 모두 써 주세요.'); return; }
          if (add({ f: fsel, t: 'own', q, a })) { const it = items[items.length - 1]; $('#oq66').value = ''; $('#oa66').value = '';
            const r = check(it); say(r ? `검증기 판정: ${r[1]}. ${verify ? '이 문항은 학습에서 빠져요.' : '검증기를 켜면 학습에서 빠져요.'}` : `검증기 판정: 통과. "${FACTS[fsel].n}" 사실을 문서대로 담았어요.`); }
          drawList();
        } else if (b.id === 'vf66') {
          verify = !verify; b.setAttribute('aria-pressed', verify); b.textContent = verify ? '검증기 켜짐' : '검증기 꺼짐';
          const nb = items.filter(it => it.bad).length;
          say(verify ? (nb ? `검증기가 문항 ${nb}개를 걸렀어요. 목록에서 이유를 확인해 보세요.` : '검증기를 켰어요. 지금 목록에는 버릴 문항이 없어요.') : '검증기를 껐어요. 지어낸 문항도 그대로 학습돼요.'); drawList();
        } else if (b.id === 'go66') {
          first(); if (!items.length) { say('먼저 공부 문항을 만들어 주세요.'); return; }
          const R = study(items, verify); last = R;
          const name = (label ? PRE[label].name.split(' ·')[0] : '내 자료') + (verify ? ' · 검증' : ' · 검증 없음');
          $('#res66').hidden = false; $('#rc66').textContent = pct(R.recall);
          $('#rl66').textContent = `${name} · 학습한 문항 ${R.n}개`;
          const m = (lab, v, txt, col) => `<div class="meter"><span>${lab}</span><div><i style="width:0;background:${col}" data-w="${(v * 100).toFixed(1)}"></i></div><b style="text-align:right;font-variant-numeric:tabular-nums">${txt}</b></div>`;
          $('#mt66').innerHTML = m('커버리지', R.cover / 4, R.cover + '/4', 'var(--ink)') + m('믿음 갱신', R.upd, pct(R.upd), 'var(--blue)') + m('이유·다단계', R.link, pct(R.link), 'var(--blue)') + m('형식 점수', R.fmt, pct(R.fmt), 'var(--ink2)') + m('지어낸 걸 배움', Math.min(1, R.inv / 4), R.inv + '개', 'var(--cor)');
          requestAnimationFrame(() => requestAnimationFrame(() => el.querySelectorAll('#mt66 i').forEach(i => { i.style.width = i.dataset.w + '%'; })));
          const tr = document.createElement('tr'); [name, pct(R.recall), pct(R.upd), pct(R.link), R.inv + '개'].forEach((v, k) => { const td = document.createElement('td'); td.textContent = v; if (k) td.className = 'n'; else td.style.whiteSpace = 'nowrap'; if (k === 4 && R.inv) td.style.color = 'var(--cor)'; tr.appendChild(td); });
          const lg = $('#log66'); lg.insertBefore(tr, lg.firstChild); while (lg.children.length > 6) lg.lastChild.remove();
          say(R.inv ? `공부 끝. 그런데 지어낸 숫자나 이유 ${R.inv}개까지 배웠어요. 검증기를 켜고 다시 해 보세요.` : R.recall < 0.3 ? '공부 끝. 형식 점수는 높은데 사실은 거의 못 꺼내요. 말투만 배운 거예요.' : '공부 끝. 사실별 결과는 문서 옆에, 비교는 공부 기록 표에 남았어요.');
          drawDoc();
        }
      });
      drawDoc(); drawList();
    }
  },
  concept2: [
    { h: '검증기는 무엇을 확인하나', html: `<p>모델이 만든 문항은 사람이 다 읽을 수 없을 만큼 많아요. 그래서 기계적으로 확인해요. 실제로 쓰는 검사는 이래요.</p>
      <ol><li><b>근거 문장</b>이 문서에 글자 그대로 있는가.</li><li>답에 <b>사실 값</b>이 그대로 있는가. 숫자를 바꾼 답은 버려요.</li><li>다단계·갱신·함정 <b>질문에 정답이 새지</b> 않았는가.</li><li>답의 숫자·날짜가 <b>모두 문서에</b> 있는가. 갱신·함정 문항만 "처음 짐작" 값을 허용해요.</li><li>근거만 보고 판단할 때 <b>지어냄이나 모순</b>이 없는가.</li></ol>
      <p>그리고 두 숫자를 꼭 적어요. 만든 문항 중 몇 %가 살아남았는지(<b>통과율</b>), 기억시킬 사실 중 몇 개가 자료에 남았는지([[커버리지]])예요. 통과율이 너무 높으면 검사가 느슨한 건 아닌지, 너무 낮으면 문항을 만드는 방법에 문제가 있는지 살펴요.</p>` },
    { h: '결과는? 확인 중이에요', html: `<p>L1f와 L1c의 결과는 <b>2026-12-10 기준 아직 나오지 않았어요</b>. 그래서 이 레슨에서는 "성공했다"고 쓰지 않아요. 대신 결과를 보기 전에 무엇이면 성공인지, 결과마다 무엇을 할지 먼저 적어 두었어요([[사전 등록]], 6-1).</p>
      <ul><li><b>합격 기준</b>: 공정한 [[기준선]]·길이 통제·[[대조군]] 빼기를 거친 진짜 효과가 +5점 이상, 95% [[신뢰구간]]의 아래 끝이 0보다 크고, 공부하지 않은 내용과 일반 능력이 나빠지지 않아야 해요(6-3).</li>
      <li><b>L1f가 합격하면</b>: 실제 문서로 넓혀요. <b>불합격이나 애매하면</b>: 사실 수를 두 배로 늘리고 더 오래 공부시켜 다시 해요.</li>
      <li><b>L1c 해석 규칙</b>: 꺼내기 점수는 비슷한데 믿음 갱신과 이유·다단계가 높으면 "이해형 공부는 다른 능력을 키운다"로 봐요. 둘 다 낮으면 L1c 자료의 문제로 보고 지어냄 비율과 통과율부터 점검해요.</li></ul>
      <p>좋아 보이는 설계도 시험으로 확인하기 전엔 예상일 뿐이에요. 결과가 나오면 6-5에서 배운 대로 원장에 적고, 틀린 생각이 있었다면 대체할 거예요.</p>` }
  ],
  field: {
    title: '공부법을 한 번에 하나씩 바꿔 가며',
    html: `<p>350억 파라미터 모델에게 가상의 조직 문서 15개를 스스로 공부하게 했어요. 첫 방식 L1은 공정하게 채점하자 조직 고유 사실에 대한 진짜 효과가 <b>−0.7점 (95% 구간 −8.6 ~ +7.3)</b>이었어요. 원인을 따져 보니 같은 사실이 한 번, 한 가지 말투로만 나왔고, 숫자가 긴 문장 가운데 묻혀 있었고, 학습할 때와 시험 볼 때의 지시문도 달랐어요.</p>
      <p>그래서 두 번째 방식 L1f(사실 결속)를 만들었어요. 비교가 공정하도록 두 방식 모두 <b>3,502문항</b>, 같은 학습 설정이에요. 검증 통과율은 L1이 81.5%, L1f가 조직마다 55~77%였고, L1f는 확인된 사실 113~129개 중 <b>38~83개만</b> 자료에 담았어요. 학습 손실은 L1f가 0.37로 L1(1.23)보다 낮지만, 답이 짧고 모양이 정해져서일 수 있어 기억의 증거로 보지 않아요.</p>
      <p>세 번째 방식 L1c(연결·갱신)는 L1f와 <b>같은 사실, 같은 문항 수, 같은 학습 단계</b>로 공부하는 방식만 바꿨어요. L1f 평가는 12-10 밤에 시작했고, L1c는 그 뒤에 이어서 돌려요. <b>둘 다 결과 확인 중이에요.</b></p>`,
    src: 'C-0022, X-0015 (2026-12-10)'
  },
  quiz: [
    { q: 'L1(다양한 문답) 방식이 사실 기억에 실패한 이유로 가장 알맞은 것은?', o: ['문항 수가 너무 적어서', '같은 사실이 한 번, 한 가지 말투로만, 긴 문장 속에 묻혀 나와서', '모델이 너무 작아서'], a: 1,
      ex: ['L1f와 똑같이 3,502문항이었어요. 양이 아니라 모양이 문제였어요.', '맞아요. 그래서 모델은 사실 대신 "짧게, 거절하지 않고 답하는 말투"를 배웠어요.', '350억 파라미터의 큰 모델이었어요. 같은 모델로 자료만 바꿔 비교하고 있어요.'] },
    { q: '검증기가 "문서에 없는 숫자(5)가 답에 있어요"라고 표시했어요. 어떻게 할까요?', o: ['문항을 버린다', '문항이 다양해지니 그대로 학습한다', '문서를 5일로 고친다'], a: 0,
      ex: ['맞아요. 지어낸 값을 배우면 맞는 사실(3일)까지 헷갈리게 돼요. 빈자리는 새 문항으로 채워요.', '틀린 값은 다양성이 아니라 오염이에요. 모델은 자료가 가르치는 대로, 틀린 것까지 배워요(2-5).', '문서가 기준이에요. 모델이 만든 문항에 맞춰 원본을 고치면 안 돼요.'] },
    { q: 'L1c의 "갱신" 문항은 무엇을 위한 것일까요?', o: ['문항 수를 늘리려고', '공부 전 짐작이 틀렸던 사실을 "보통은 X지만 여기서는 Y"로 명시적으로 고치려고', '질문에 정답을 넣어 쉽게 맞히게 하려고'], a: 1,
      ex: ['문항 수는 L1f와 똑같이 맞췄어요. 늘리는 게 목적이 아니에요.', '맞아요. 그래서 짐작이 틀린 사실에만 만들어요. 이것이 믿음 갱신이에요.', '그건 누설이에요. 검증기가 갱신·함정·다단계 질문에 정답이 들어 있으면 버려요.'] }
  ],
  summary: ['[[자기 학습]]은 읽기 → 스스로 출제 → 근거로 검증 → LoRA로 새기기예요. 지어낸 문항은 검증기가 버려요.', '다양한 문답(L1)은 말투만 가르쳤어요. [[사실 결속]](L1f)은 사실 하나를 여러 모양으로, 연결·갱신(L1c)은 이해하고 틀린 짐작을 고치게 해요.', 'L1f·L1c 결과는 확인 중이에요. 합격 기준과 해석 규칙을 먼저 적어 두고, 결과는 시험으로만 판단해요.'],
  more: `<p style="margin-top:10px">실험실의 모형(단순화)은 사실 i마다 이렇게 계산해요. 문항 종류별 무게 w는 짧은 사실 문항 1, 갱신·함정 0.8, 이유·연결·다단계 0.6, 긴 문답 0.3이에요.</p>
    <p style="text-align:center;font-size:17px"><code>s<sub>i</sub> = max(0, Σw − 틀린 값 문항 수) × (0.5 + 0.5 × 종류 수/4),  꺼내기 p<sub>i</sub> = 1 − e<sup>−0.55·s<sub>i</sub></sup></code></p>
    <p style="text-align:center;font-size:17px"><code>믿음 갱신 u<sub>i</sub> = p<sub>i</sub> × (0.35 + 0.65 × (1 − e<sup>−1.2·k<sub>i</sub></sup>))</code></p>
    <p>k<sub>i</sub>는 갱신·함정 문항 수예요. 숫자 0.55, 1.2 같은 값은 설명을 위해 고른 것이고, 실제 결과가 아니에요. 실제 파이프라인은 아래처럼 흘러가요.</p>
    <pre><code>facts = extract_facts(doc)                      # 근거 문장 하나 = 핵심 사실 하나
guess = {f: model.answer(f.question, doc=None) for f in facts}   # 공부 전 짐작
items = generate(doc, facts, guess, kinds=["exact", "vague", "link", "multihop", "update", "trap"])
kept  = [it for it in items if verify(it, doc)]
report(pass_rate=len(kept) / len(items),
       coverage=len({it.fact for it in kept}) / len(facts))
lora = train_lora(model, kept, prompt=EVAL_PROMPT)   # 학습 지시문 = 시험 지시문</code></pre>
    <pre><code>import re

def verify(item, doc):
    if item["evidence"] not in doc:                  # 1. 근거 문장이 그대로 있나
        return False
    if item["value"] not in item["answer"]:          # 2. 사실 값이 답에 있나
        return False
    if item["kind"] in ("multihop", "update", "trap") and item["value"] in item["question"]:
        return False                                 # 3. 질문에 정답이 새면 버림
    allowed = set(re.findall(r"\\d+", doc))
    if item["kind"] in ("update", "trap"):
        allowed |= set(re.findall(r"\\d+", item["prior_guess"]))
    if any(n not in allowed for n in re.findall(r"\\d+", item["answer"])):
        return False                                 # 4. 지어낸 숫자
    return True</code></pre>`
};
