/* 7-4 원장 쓰고 발표하기 */
(() => {
  const CSS = `<style>
    .r74 .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px}
    .r74 label.f{display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:600}
    .r74 input[type=text],.r74 input[type=number],.r74 textarea{font:inherit;font-size:16px;min-height:44px;padding:0 12px;width:100%}
    .r74 textarea{padding:10px 12px;line-height:1.5;resize:vertical}
    .r74 .box{background:var(--bg);border-radius:18px;padding:16px 18px}
    .r74 .box h3{font-size:16px;margin:0 0 10px}
    .r74 .md{font:13px/1.55 var(--mono);min-height:320px;background:var(--bg2)!important}
    .r74 .chk{list-style:none;padding:0;margin:0;font-size:15px}
    .r74 .chk li{display:grid;grid-template-columns:1.6em minmax(0,1fr);padding:3px 0}
    .r74 .chk li[data-ok="0"]{color:var(--ink2)}
    .s74 .deck{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px}
    .s74 .sl{aspect-ratio:16/9;background:var(--bg);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;overflow:hidden;position:relative;transition:transform .25s var(--ease)}
    .s74 .sl:hover{transform:translateY(-2px)}
    .s74 .sl .no{font:600 11px var(--mono);color:var(--ink2)}
    .s74 .sl h4{margin:0;font-size:15px;line-height:1.25;letter-spacing:-.01em}
    .s74 .sl ul{margin:2px 0 0;padding-left:1.1em;font-size:12px;line-height:1.4;color:var(--ink2)}
    .s74 .sl .bars{display:grid;grid-template-columns:3.4em minmax(0,1fr);gap:3px 6px;font-size:11px;align-items:center;margin-top:2px}
    .s74 .sl .bars div{height:8px;background:var(--bg3);border-radius:4px;overflow:hidden}
    .s74 .sl .bars i{display:block;height:100%}
    .s74 .note{font-size:13px;color:var(--ink2);margin:6px 2px 0}
    .s74 .big{aspect-ratio:16/9;background:var(--bg);border-radius:20px;padding:clamp(16px,4vw,36px);display:flex;flex-direction:column;gap:10px;overflow:auto}
    .s74 .big .no{font:600 13px var(--mono);color:var(--ink2)}
    .s74 .big h4{margin:0;font-size:clamp(20px,3.6vw,32px);letter-spacing:-.02em;line-height:1.2}
    .s74 .big ul{margin:0;padding-left:1.2em;font-size:clamp(14px,2.2vw,19px);line-height:1.5}
    .s74 .big .bars{display:grid;grid-template-columns:5em minmax(0,1fr);gap:6px 10px;font-size:15px;align-items:center}
    .s74 .big .bars div{height:14px;background:var(--bg3);border-radius:6px;overflow:hidden}
    .s74 .big .bars i{display:block;height:100%}
    .s74 .tbar{height:4px;background:var(--bg3);border-radius:2px;overflow:hidden;margin-top:10px}
    .s74 .tbar i{display:block;height:100%;width:0;background:var(--blue)}
  </style>`;
  // lab(카드)과 lab2(발표)가 함께 쓰는 입력값
  const S = {
    id: 'R-학생-001', title: '작은 모델 LoRA로 가상 동아리 문서 사실 넣기', date: '', env: 'Colab T4', seeds: 1,
    model: 'Qwen/Qwen2.5-0.5B-Instruct', set: 'LoRA r16 α32 · lr 2e-4 · 에폭 8 · 배치 8 · 시드 0',
    sb: '', sl: '', cb: '', cl: '', lo: '', hi: '', min: 10,
    lesson: '', conf: '관찰', scope: 'Qwen2.5-0.5B, 가상 동아리 문서 사실 12개, 처음 보는 질문 형태 2종', sup: ''
  };
  const subs = [];
  const notify = () => subs.forEach(f => f());
  const num = v => (v === '' || v === null || !isFinite(+v)) ? null : +v;
  const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v).toFixed(1);
  const derive = () => {
    const [sb, sl, cb, cl, lo, hi] = ['sb', 'sl', 'cb', 'cl', 'lo', 'hi'].map(k => num(S[k]));
    if ([sb, sl, cb, cl].some(v => v === null)) return null;
    const gs = sl - sb, gc = cl - cb, sp = gs - gc, hasCI = lo !== null && hi !== null && lo <= hi;
    let verdict = '판정 대기(구간을 넣어 주세요)', key = 'none';
    if (hasCI) { key = gc < -5 ? 'damage' : sp < S.min ? 'fail' : lo <= 0 ? 'unsure' : 'pass'; verdict = { damage: '불합격 (대조 손상)', fail: '불합격', unsure: '불확정', pass: '합격' }[key]; }
    return { sb, sl, cb, cl, gs, gc, sp, lo, hi, hasCI, verdict, key };
  };
  const can = d => !d ? '' : { pass: `처음 보는 형태의 질문에서 공부한 문서의 핵심값을 대조보다 ${sgn(d.sp)}%p 더 많이 꺼냈다`, unsure: `평균은 기준을 넘었지만 구간이 0을 포함해 우연과 구별되지 않는다`, fail: `미리 정한 기준(+${S.min}%p)으로는 효과를 확인하지 못했다`, damage: '공부하지 않은 내용의 답이 기준 이상 나빠졌다', none: '구간을 넣으면 판정할 수 있다' }[d.key];
  const nextStep = d => !d ? '' : { pass: '시드 2개를 더 돌려 흔들림을 재고, 그래도 합격인지 확인', unsure: '시드를 바꿔 반복하고 문항 수를 늘려 구간을 좁히기', fail: '한 번에 하나만 바꿔(예: 에폭 8 → 16) 다시 사전 등록 후 실험', damage: '학습률이나 에폭을 줄여 손상 없이 배우는지 확인', none: '7-3 활동지로 구간 계산하기' }[d.key];
  const today = () => { const t = new Date(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
  const card = () => {
    const d = derive(), f = v => v === null ? '?' : v.toFixed(1), one = s => String(s).replace(/\s*\n\s*/g, ' ').trim();
    const L = [`## ${one(S.id) || 'R-학생-001'} · ${one(S.title)}`, '',
      `- 날짜: ${one(S.date) || today()} · 종류: 실행(학습 + 평가)`,
      `- 환경: ${S.env} · 모델: ${one(S.model)} · 시드 ${S.seeds}개`,
      `- 설정: ${one(S.set)}`,
      `- 사전 등록 기준: 특이 이득 ≥ +${S.min}%p, 95% 하한 > 0, 대조 변화 ≥ −5%p`, '',
      '| 앞 40자 핵심값 적중 | 기준선 | LoRA | 변화 |', '|---|---|---|---|'];
    if (d) {
      L.push(`| 공부한 문서 | ${f(d.sb)}% | ${f(d.sl)}% | ${sgn(d.gs)}%p |`, `| 대조 문서 | ${f(d.cb)}% | ${f(d.cl)}% | ${sgn(d.gc)}%p |`, '');
      L.push(`- **특이 이득 ${sgn(d.sp)}%p${d.hasCI ? `, 95% 구간 [${sgn(d.lo)}, ${sgn(d.hi)}]` : ''} → 판정: ${d.verdict}**`);
      L.push(`- 말할 수 있는 것: ${can(d)}`);
    } else L.push('| 공부한 문서 | ? | ? | ? |', '| 대조 문서 | ? | ? | ? |', '', '- 판정: (숫자를 넣어 주세요)');
    const lid = (one(S.id) || 'R-학생-001').replace(/^R-/, 'L-');
    L.push('', `### 교훈 ${lid}`, `- 주장: ${one(S.lesson) || '(교훈 한 줄을 써 주세요)'}`, `- 확신: ${S.conf} · 범위: ${one(S.scope) || '(범위를 적어 주세요)'}`, `- 근거: ${one(S.id) || 'R-학생-001'}`);
    if (one(S.sup)) L.push(`- 대체: ${one(S.sup)} (예전 교훈은 지우지 않고 "대체됨"으로 표시)`);
    L.push(`- 다음 실험: ${nextStep(d) || '-'}`);
    return L.join('\n') + '\n';
  };
  const copyText = async (txt, ta, api) => {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('no clipboard');
      await navigator.clipboard.writeText(txt); api.toast('복사했어요. 노트나 원장에 붙여 넣으세요.');
    } catch (e) {
      ta.focus(); ta.select(); api.toast('자동 복사가 막혀 있어요. 선택된 글을 Ctrl+C(⌘+C)로 복사하세요.');
    }
  };
  const slides = () => {
    const d = derive(), one = s => String(s).replace(/\s+/g, ' ').trim();
    return [
      { h: one(S.title) || '내 실험', b: ['질문: LoRA로 공부한 작은 모델이 처음 보는 질문에도 문서 사실을 답할까?', `사전 등록: 특이 이득 ≥ +${S.min}%p, 구간 아래 끝 > 0`, `${one(S.id)} · ${one(S.date) || today()}`], n: '궁금했던 것 하나와, 결과를 보기 전에 정한 합격 기준을 먼저 말해요.' },
      { h: '어떻게 쟀나', b: ['공부 문서 + 대조 문서(학습 안 함), 구조는 똑같이', '사실마다 여러 형태로 공부, 시험 형태는 공부에서 제외, 겹침 제거', `${S.env} · ${one(S.model)} · 시드 ${S.seeds}개`], n: '대조 문서를 왜 뒀는지(말투 효과 걸러 내기)를 한 문장으로 설명해요.' },
      { h: '결과', bars: d, b: d ? [`특이 이득 ${sgn(d.sp)}%p${d.hasCI ? ` · 95% 구간 [${sgn(d.lo)}, ${sgn(d.hi)}]` : ''}`] : ['숫자를 넣으면 여기에 결과가 나와요'], n: '가장 좋은 숫자 하나가 아니라 기준선·대조·구간을 함께 보여 줘요.' },
      { h: `판정: ${d ? d.verdict : '대기'}`, b: d ? [`말할 수 있는 것: ${can(d)}`, d.key === 'pass' ? '말할 수 없는 것: 다른 문서·더 큰 모델·다른 시드에서도 그렇다는 것' : '말할 수 없는 것: "LoRA는 안 된다"처럼 넓은 결론'] : ['판정은 숫자와 구간을 넣으면 정해져요'], n: '판정은 미리 정한 규칙으로만. 아쉬운 결과도 그대로 말해요.' },
      { h: '교훈과 다음 실험', b: [one(S.lesson) || '(교훈 한 줄)', `확신: ${S.conf} · 범위: ${one(S.scope) || '-'}`, `다음: ${nextStep(d) || '-'}`], n: '교훈은 범위와 함께, 다음에 무엇을 하나만 바꿀지로 끝내요.' }
    ];
  };

  (window.HG_LESSONS = window.HG_LESSONS || {})['l-7-4'] = {
    goals: [
      '내 실험을 원장 스타일의 실행 카드(무엇을, 어디서, 어떤 설정으로, 결과와 판정)로 기록할 수 있다.',
      '숫자가 말해 주는 범위를 넘지 않는 교훈 한 줄을 확신 정도·범위와 함께 쓸 수 있다.',
      '질문 → 방법 → 결과 → 판정 → 교훈의 5장 발표로 실험을 나눌 수 있다.'
    ],
    story: {
      html: `<p>작년 선배가 "에폭을 늘리니까 잘 됐어"라고 말해 줬어요. 그런데 몇 에폭이었는지, 무엇이 잘 됐다는 건지, 대조는 했는지 아무도 기억하지 못해요. 그 말은 결국 <b>다시 처음부터 해 봐야 아는</b> 말이 됐어요.</p>
      <p style="margin:0">실험은 기록해야 다음 사람에게 넘어가요. 우리 팀의 학습 원장(6-5)처럼, 오늘은 내 실험을 <b>한 장의 카드</b>로 남기고, <b>5장의 발표</b>로 나눠요.</p>`,
      art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="20" y="22" width="110" height="130" rx="10" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><path d="M36 48h60M36 66h78M36 84h50M36 102h70M36 120h40" stroke="var(--ink2)" stroke-width="5" stroke-linecap="round" opacity=".5"/><rect x="36" y="40" width="34" height="14" rx="4" fill="var(--blue)"/><rect x="132" y="56" width="74" height="44" rx="6" fill="var(--ink)"/><rect x="142" y="66" width="30" height="5" rx="2" fill="var(--bg)"/><rect x="142" y="78" width="46" height="4" rx="2" fill="var(--bg)" opacity=".6"/><rect x="142" y="87" width="36" height="4" rx="2" fill="var(--bg)" opacity=".6"/><path d="M169 100v26M155 140l14-14 14 14" stroke="var(--ink)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
    },
    concept: [
      { h: '실행 카드: 다른 사람이 똑같이 할 수 있게', html: `<p>실행 카드는 "무엇을 했고 무엇이 나왔나"를 한 장에 담아요. 기준은 하나예요. <b>이 카드만 보고 다른 사람이 똑같이 다시 할 수 있는가.</b></p>
        <div class="scroll"><table><thead><tr><th>칸</th><th>예</th><th>왜 필요해요?</th></tr></thead><tbody>
        <tr><td>번호·날짜</td><td>R-학생-001, 2026-12-10</td><td>나중에 "그 실험"을 가리키려고</td></tr>
        <tr><td>환경</td><td>Colab T4, 모델 이름, 버전</td><td>같은 코드도 환경이 바뀌면 결과가 달라져요</td></tr>
        <tr><td>설정</td><td>r16, lr 2e-4, 에폭 8, 시드 0</td><td>다시 하려면 숫자 하나하나가 필요해요</td></tr>
        <tr><td>결과 표</td><td>기준선·LoRA, 공부·대조</td><td>좋은 숫자 하나만 남기면 속기 쉬워요</td></tr>
        <tr><td>판정</td><td>특이 이득, 구간, 합격·불확정·불합격</td><td>사전 등록 기준과 함께</td></tr></tbody></table></div>
        <p style="margin-top:12px">노트북 9단계가 이 카드를 자동으로 만들어 줘요. 아래 도구에서는 숫자를 옮겨 적고, <b>교훈 한 줄</b>을 직접 써 봐요.</p>` },
      { h: '교훈 한 줄: 숫자보다 크게 말하지 않기', html: `<p>교훈은 실험에서 배운 것을 다음 사람이 쓸 수 있게 일반화한 한 문장이에요. 대신 세 가지를 꼭 붙여요.</p>
        <ul><li><b>범위</b>: 어떤 모델, 어떤 자료에서 본 것인가. "0.5B 모델, 가상 문서 사실 12개에서".</li>
        <li><b>확신 정도</b>: 한 번 본 것은 <b>관찰</b>, 시드를 바꿔 여러 번 확인하면 <b>확정</b>, 아직 해 보지 않은 짐작은 <b>가설</b>.</li>
        <li><b>한계</b>: "다만 ~는 아직 모른다." 한 구절이 교훈을 믿을 만하게 만들어요.</li></ul>
        <p>나쁜 예: "LoRA는 사실을 완벽하게 가르친다." 좋은 예: "0.5B 모델에 가상 문서 사실 12개를 LoRA로 8에폭 학습하니 처음 보는 질문 형태에서 특이 이득 +29%p(구간 +12~+46)였다. 다만 시드 하나라 흔들림은 아직 모른다." (단순화한 예시)</p>` }
    ],
    lab: {
      title: '실행 카드 · 교훈 만들기', sub: '입력하면 Markdown 카드가 바로 만들어져요 · 입력값은 이 브라우저 밖으로 나가지 않아요',
      predict: { q: '시드 하나로 한 번 돌린 결과예요. 교훈의 확신 정도는 무엇이 알맞을까요?', o: ['확정', '관찰', '가설'] },
      observe: `한 번 돌린 결과는 <b>관찰</b>이에요. 같은 설정을 시드만 바꿔 여러 번 해도 같은 결론이면 <b>확정</b>으로 올려요. "확정"을 골라 보면 점검표가 시드 수를 묻는 걸 볼 수 있어요. 점검표의 다른 줄도 살펴보세요. 숫자, 범위, 한계 한 구절, 과장어 없음. 이 네 가지가 있으면 다음 사람이 그 교훈을 <b>어디까지 믿어도 되는지</b> 알 수 있어요.`,
      mount(el, api) {
        let touched = false;
        const touch = () => { if (!touched) { touched = true; api.reveal(); } };
        S.date = S.date || today();
        const T = (k, label, ph = '') => `<label class="f" for="f74${k}">${label}<input type="text" id="f74${k}" data-k="${k}" maxlength="160" value="" placeholder="${ph}"></label>`;
        const N = (k, label) => `<label class="f" for="f74${k}">${label}<input type="number" id="f74${k}" data-k="${k}" step="any" min="-100" max="100"></label>`;
        el.innerHTML = CSS + `<div class="r74" style="display:flex;flex-direction:column;gap:14px">
          <div class="box"><h3>1. 무엇을, 어디서</h3><div class="grid2">${T('id', '실행 번호')}${T('date', '날짜')}${T('title', '제목')}${T('model', '모델')}</div>
            <div class="grid2" style="margin-top:10px">${T('set', '설정')}<label class="f" for="f74seeds">시드 수(반복 횟수)<input type="number" id="f74seeds" data-k="seeds" min="1" max="20" step="1"></label></div>
            <div class="row" role="group" aria-label="실행 환경" id="ev74" style="margin-top:10px">${['Colab T4', '16GB PC', 'CPU 빠른 모드'].map(e => `<button data-v="${e}" aria-pressed="${e === S.env}">${e}</button>`).join('')}</div></div>
          <div class="box"><h3>2. 결과 (7-3 활동지나 노트북 8단계에서 옮겨 적기, %)</h3>
            <div class="grid2">${N('sb', '공부 문서 · 기준선')}${N('sl', '공부 문서 · LoRA')}${N('cb', '대조 문서 · 기준선')}${N('cl', '대조 문서 · LoRA')}${N('lo', '구간 아래 끝(%p)')}${N('hi', '구간 위 끝(%p)')}</div>
            <div class="row" style="margin-top:10px;align-items:center"><button id="ex74">예시 숫자 채우기</button><span class="small" id="dv74" aria-live="polite"></span></div></div>
          <div class="box"><h3>3. 교훈 한 줄</h3>
            <label class="f" for="f74lesson">교훈 (한두 문장)<textarea id="f74lesson" data-k="lesson" rows="3" maxlength="400" placeholder="예: 이 설정에서는 ~했다. 다만 ~는 아직 모른다."></textarea></label>
            <div class="row" role="group" aria-label="확신 정도" id="cf74" style="margin-top:10px">${['가설', '관찰', '확정'].map(c => `<button data-v="${c}" aria-pressed="${c === S.conf}">${c}</button>`).join('')}</div>
            <div class="grid2" style="margin-top:10px">${T('scope', '범위')}${T('sup', '대체하는 예전 교훈 번호(있으면)', '예: L-학생-000')}</div>
            <ul class="chk" id="ck74" aria-live="polite" style="margin-top:12px"></ul></div>
          <div class="box"><h3>4. 완성된 카드 (Markdown)</h3>
            <label for="md74" class="small" style="display:block;margin-bottom:6px">아래 글을 복사해 노트나 원장에 붙여 넣으세요.</label>
            <textarea id="md74" class="md" readonly rows="18" spellcheck="false"></textarea>
            <div class="row" style="margin-top:10px"><button class="btn pri" id="cp74">카드 복사하기</button></div></div></div>`;
        const q = s => el.querySelector(s);
        el.querySelectorAll('[data-k]').forEach(inp => { const v = S[inp.dataset.k]; inp.value = v === null ? '' : v; });
        const checks = () => {
          const t = S.lesson.trim(), d = derive();
          const items = [
            [/\d/.test(t), '숫자가 들어 있어요 (예: 특이 이득, 구간)'],
            [S.scope.trim().length > 4, '범위를 적었어요 (어떤 모델·자료에서 본 것인지)'],
            [/다만|아직|모른|못했|않았|한계/.test(t), '한계를 한 구절 적었어요 ("다만 ~는 아직 모른다")'],
            [t.length > 0 && !/항상|반드시|완벽|무조건|절대|모든 경우|100% 확실/.test(t), '과장하는 말("항상", "완벽")이 없어요'],
            [S.conf !== '확정' || S.seeds >= 3, S.conf === '확정' && S.seeds < 3 ? `"확정"은 시드를 바꿔 여러 번(보통 3번 이상) 확인했을 때예요. 지금 ${S.seeds}번` : '확신 정도가 반복 횟수에 맞아요'],
            [!d || !d.hasCI || d.key === 'pass' || !/효과가 있|효과 있|배웠다|성공/.test(t), '교훈이 판정과 맞아요 (불확정·불합격인데 "효과 있음"이라 쓰지 않기)']
          ];
          q('#ck74').innerHTML = items.map(([ok, txt]) => `<li data-ok="${ok ? 1 : 0}"><span aria-hidden="true">${ok ? '✓' : '○'}</span><span></span></li>`).join('');
          q('#ck74').querySelectorAll('li span:last-child').forEach((s, i) => { s.textContent = items[i][1] + (items[i][0] ? '' : ' (아직)'); });
        };
        const render = () => {
          const d = derive();
          q('#dv74').textContent = d ? `특이 이득 ${sgn(d.sp)}%p · ${d.verdict}` : '네 점수를 넣으면 특이 이득과 판정을 계산해요.';
          q('#md74').value = card(); checks(); notify();
        };
        el.querySelectorAll('[data-k]').forEach(inp => inp.addEventListener('input', () => {
          const k = inp.dataset.k; S[k] = k === 'seeds' ? Math.max(1, Math.min(20, Math.round(+inp.value) || 1)) : inp.value; touch(); render();
        }));
        [['#ev74', 'env'], ['#cf74', 'conf']].forEach(([sel, k]) => q(sel).addEventListener('click', e => {
          const b = e.target.closest('[data-v]'); if (!b) return;
          S[k] = b.dataset.v; q(sel).querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b)); touch(); render();
        }));
        q('#ex74').addEventListener('click', () => {
          Object.assign(S, { sb: '8.3', sl: '54.2', cb: '4.2', cl: '20.8', lo: '12.5', hi: '45.8' });
          ['sb', 'sl', 'cb', 'cl', 'lo', 'hi'].forEach(k => { q('#f74' + k).value = S[k]; });
          touch(); render(); api.toast('단순화한 예시 숫자예요. 내 결과로 바꿔 주세요.');
        });
        q('#cp74').addEventListener('click', () => { touch(); copyText(q('#md74').value, q('#md74'), api); });
        render();
      }
    },
    concept2: [
      { h: '5장으로 발표하기', html: `<p>발표는 실험 순서 그대로 5장이면 충분해요. 한 장에 1분, 5분 발표예요.</p>
        <ol><li><b>질문</b>: 무엇이 궁금했고, 결과 전에 정한 합격 기준은?</li>
        <li><b>방법</b>: 자료·대조·시험 형태를 어떻게 나눴나. 환경과 모델.</li>
        <li><b>결과</b>: 기준선과 LoRA, 공부와 대조를 <b>함께</b>. 특이 이득과 구간.</li>
        <li><b>판정과 해석</b>: 사전 등록 기준의 판정. 말할 수 있는 것과 없는 것.</li>
        <li><b>교훈과 다음 실험</b>: 교훈 한 줄(범위·확신)과 다음에 바꿀 <b>하나</b>.</li></ol>
        <p>듣는 친구들이 가장 많이 묻는 질문은 "그거 우연 아니야?"예요. 3장의 대조와 구간이 그 질문에 미리 답해 줘요.</p>` }
    ],
    lab2: {
      title: '5장 발표 만들기', sub: '위 카드에 넣은 내용으로 슬라이드 뼈대가 만들어져요',
      lead: '위에서 입력을 바꾸면 슬라이드도 바로 바뀌어요. "연습 모드"로 한 장에 1분씩 말해 보세요.',
      observe: `5장이 실험 순서와 같다는 걸 확인해 보세요. 질문과 기준이 <b>결과보다 먼저</b> 나오고, 결과 슬라이드에는 대조가 꼭 함께 있어요. 판정이 불확정이나 불합격이어도 발표 구성은 똑같아요. 오히려 "왜 아직 모르는지"와 "다음에 무엇을 바꿀지"가 가장 흥미로운 이야기가 되기도 해요.`,
      mount(el, api) {
        let touched = false, mode = false, cur = 0, t0 = 0, timer = 0;
        const touch = () => { if (!touched) { touched = true; api.reveal(); } };
        el.innerHTML = CSS + `<div class="s74"><div class="row" style="margin-bottom:12px"><button id="pm74" aria-pressed="false">연습 모드 (한 장 1분)</button><button id="co74">발표 개요 복사</button></div>
          <div id="dk74"></div><textarea id="ot74" aria-label="발표 개요 Markdown" readonly rows="2" style="position:absolute;left:-9999px;width:1px;height:1px"></textarea></div>`;
        const q = s => el.querySelector(s);
        const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
        const barsEl = d => {
          const w = h('div', 'bars');
          [['공부 기준', d.sb, 'var(--ink2)'], ['공부 LoRA', d.sl, 'var(--blue)'], ['대조 기준', d.cb, 'var(--ink2)'], ['대조 LoRA', d.cl, 'var(--ink)']].forEach(([l, v, c]) => {
            const b = h('div'), i = h('i'); i.style.width = Math.max(0, Math.min(100, v)) + '%'; i.style.background = c; b.appendChild(i);
            w.append(h('span', '', l), b);
          });
          return w;
        };
        const slideEl = (s, i, big) => {
          const box = h('div', big ? 'big' : 'sl'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', `슬라이드 ${i + 1}`);
          box.append(h('span', 'no', `${i + 1} / 5`), h('h4', '', s.h));
          if (s.bars) box.appendChild(barsEl(s.bars));
          const ul = h('ul'); s.b.forEach(x => ul.appendChild(h('li', '', x))); box.appendChild(ul);
          return box;
        };
        const outline = () => slides().map((s, i) => `### ${i + 1}. ${s.h}\n${s.b.map(x => '- ' + x).join('\n')}\n> 말할 것: ${s.n}`).join('\n\n') + '\n';
        const render = () => {
          const dk = q('#dk74'), ss = slides(); dk.replaceChildren();
          if (!mode) {
            const deck = h('div', 'deck');
            ss.forEach((s, i) => { const w = h('div'); w.append(slideEl(s, i, false), h('p', 'note', '말할 것: ' + s.n)); deck.appendChild(w); });
            dk.appendChild(deck);
          } else {
            const s = ss[cur], big = slideEl(s, cur, true); big.tabIndex = 0; big.id = 'bg74';
            big.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
            const bar = h('div', 'tbar'), bi = h('i'); bi.id = 'tb74'; bar.appendChild(bi);
            const nav = h('div', 'row'); nav.style.marginTop = '10px'; nav.style.alignItems = 'center';
            const pv = h('button', '', '← 이전'), nx = h('button', 'btn pri', cur === 4 ? '끝내기' : '다음 →'), tm = h('span', 'small'); tm.id = 'tm74'; tm.setAttribute('aria-live', 'off');
            pv.disabled = cur === 0; pv.addEventListener('click', () => go(-1)); nx.addEventListener('click', () => cur === 4 ? setMode(false) : go(1));
            nav.append(pv, nx, tm);
            dk.append(big, bar, nav, h('p', 'note', '말할 것: ' + s.n));
          }
          q('#ot74').value = outline();
        };
        const tick = () => {
          if (!el.isConnected || !mode) { clearInterval(timer); return; }
          const sec = (performance.now() - t0) / 1000, bi = q('#tb74'), tm = q('#tm74');
          if (bi) bi.style.width = Math.min(100, sec / 60 * 100) + '%';
          if (tm) tm.textContent = sec < 60 ? `${Math.floor(sec)}초 / 60초` : '1분이 지났어요. 다음 장으로!';
        };
        const go = dlt => { cur = Math.max(0, Math.min(4, cur + dlt)); t0 = performance.now(); render(); const b = q('#bg74'); if (b) b.focus(); };
        const setMode = m => {
          mode = m; const b = q('#pm74'); b.setAttribute('aria-pressed', m); b.textContent = m ? '연습 끝내기' : '연습 모드 (한 장 1분)';
          clearInterval(timer); cur = 0; t0 = performance.now(); render();
          if (m) { timer = setInterval(tick, 250); const bg = q('#bg74'); if (bg) bg.focus(); }
        };
        q('#pm74').addEventListener('click', () => { touch(); setMode(!mode); });
        q('#co74').addEventListener('click', () => { touch(); const ta = q('#ot74'); ta.value = outline(); copyText(ta.value, ta, api); });
        subs.push(() => { if (el.isConnected) render(); });
        render();
      }
    },
    field: {
      title: '틀린 교훈은 지우지 않고, 고쳐 써요',
      html: `<p>우리 팀은 16GB 카드 학습 속도를 높이다가 "한 단계에 문항을 더 많이 넣고, 짧은 문항 여러 개를 한 줄로 이어 붙여 학습하면(묶기) 답 토큰 처리 속도가 초당 15.6에서 90.2로 5.8배 빨라진다"는 교훈을 원장에 적었어요.</p>
        <p>그런데 그 숫자는 <b>이어 붙인 문항끼리 서로 섞이는 문제</b>를 고치기 전에 잰 것이었어요. 고친 뒤 다시 재 보니, GPU 2장에서는 묶은 쪽이 오히려 느렸어요(답 토큰 초당 91.2 대 64.5). 그래서 원래 교훈을 지우지 않고 <b>"대체됨"</b>으로 표시한 뒤, 무엇이 확정이고 무엇이 미확정인지 나눠 적은 새 교훈으로 이어 놓았어요. 그날의 요약 기록에는 "틀렸다가 고친 것"이라는 칸을 따로 두었어요. 틀린 기록이 남아 있어야 같은 실수를 반복하지 않으니까요.</p>`,
      src: 'L-0246, L-0260, X-0015 (2026-12-10)'
    },
    quiz: [
      { q: '시드 하나로 한 번 돌려 합격이 나왔어요. 교훈의 확신 정도로 알맞은 것은?', o: ['확정', '관찰', '가설'], a: 1,
        ex: ['한 번의 결과는 시드에 따라 흔들릴 수 있어요. 여러 번 확인한 뒤에 확정이에요.', '맞아요. 실제로 본 결과지만 아직 한 번이에요. 시드를 바꿔 반복하면 확정으로 올릴 수 있어요.', '가설은 아직 해 보지 않은 짐작이에요. 이미 실험해서 본 결과가 있어요.'] },
      { q: '발표의 결과 슬라이드에 꼭 함께 넣어야 하는 것은?', o: ['가장 잘 나온 예시 답 하나', '기준선·대조 문서 점수와 특이 이득의 구간', '학습 손실이 얼마나 떨어졌는지만'], a: 1,
        ex: ['좋은 예시 하나는 눈길을 끌지만, 우연히 잘 나온 것일 수 있어요.', '맞아요. "그거 우연 아니야?"라는 질문에 대조와 구간이 미리 답해 줘요.', '손실은 형식 학습만으로도 크게 떨어져요. 판정의 근거가 되지 못해요.'] },
      { q: '예전에 쓴 교훈이 틀렸다는 걸 알게 됐어요. 원장에서는 어떻게 할까요?', o: ['예전 교훈을 지운다', '예전 교훈에 "대체됨"을 표시하고, 고친 새 교훈과 이어 놓는다', '예전 교훈은 그대로 두고 아무것도 하지 않는다'], a: 1,
        ex: ['지우면 왜 바뀌었는지, 어떤 실수였는지가 사라져요. 같은 실수를 반복하기 쉬워요.', '맞아요. 틀린 기록과 고친 이유가 함께 남아야 다음 사람이 믿고 쓸 수 있어요.', '그대로 두면 다른 사람이 틀린 교훈을 믿고 따라 할 수 있어요.'] }
    ],
    summary: ['실행 카드는 번호·날짜·환경·설정·결과 표·판정을 담아, 다른 사람이 똑같이 다시 할 수 있게 해요.', '교훈 한 줄에는 숫자, 범위, 확신 정도(가설·관찰·확정), 한계 한 구절을 붙여요. 틀린 교훈은 지우지 않고 "대체됨"으로 고쳐 써요.', '발표는 질문 → 방법 → 결과 → 판정 → 교훈의 5장. 결과에는 기준선·대조·구간을 함께 보여 줘요.'],
    more: `<p style="margin-top:10px">노트북 7단계가 저장한 <code>capstone_lora/run.json</code>으로 카드의 설정 칸을 자동으로 채울 수 있어요.</p>
      <pre><code>import json
r = json.load(open("capstone_lora/run.json", encoding="utf-8"))
card = f"""## R-학생-001 · 작은 모델 LoRA로 가상 동아리 문서 사실 넣기
- 모델: {r['model']} · 시드 {r['seed']} · 사전 등록 {r['prereg']}
- 설정: LoRA r{r['lora_r']} α{r['lora_alpha']} · lr {r['lr']:g} · 에폭 {r['epochs']} · 배치 {r['batch']} · {r['steps']}단계
- 학습: {r['train_sec']}초 · 최대 GPU 메모리 {r['peak_gb']} GB
- 버전: torch {r['versions']['torch']} · transformers {r['versions']['transformers']}

### 교훈 L-학생-001
- 주장: (직접 쓰기)
- 확신: 관찰 · 범위: (모델·자료)
- 근거: R-학생-001
"""
open("run_card_from_json.md", "w", encoding="utf-8").write(card)
print(card)</code></pre>
      <p class="small">시드를 0, 1, 2로 바꿔 세 번 돌렸다면, 세 특이 이득의 평균과 범위를 함께 적고 확신을 "확정"으로 올릴지 판단해요.</p>`
  };
})();
