/* 6-1 예측 먼저: 사전 등록 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-6-1'] = {
  goals: [
    '결과를 보기 전에 주장·측정 방법·합격선·판정 규칙을 적는 [[사전 등록]] 카드를 쓸 수 있다.',
    '결과를 본 뒤 지표나 합격선을 고르면 효과가 없어도 "합격"이 나오는 이유([[다중 비교]])를 설명할 수 있다.',
    '결과를 보고 나서 한 분석을 [[사후 분석]]으로 표시해 정직하게 보고할 수 있다.'
  ],
  story: {
    html: `<p>활쏘기 대회에 쏘는 족족 정중앙에 맞히는 친구가 있었어요. 비결을 몰래 봤더니, 화살을 먼저 벽에 쏘고 <b>꽂힌 자리에 과녁을 그리고</b> 있었어요.</p>
    <p style="margin:0">결과를 본 뒤에 과녁을 그리면 누구나 명사수가 돼요. 실험도 똑같아요. "무엇을 맞히려는지"를 결과 <b>전에</b> 적어 둬야, 맞혔을 때 그게 실력이라고 말할 수 있어요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="10" width="204" height="150" rx="12" fill="var(--bg)"/><path d="M8 50h204M8 90h204M8 130h204M60 10v40M150 10v40M105 50v40M190 50v40M50 90v40M160 90v40M100 130v30M185 130v30" stroke="var(--line)" stroke-width="2"/><circle cx="124" cy="84" r="44" fill="none" stroke="var(--blue)" stroke-width="4" stroke-dasharray="8 6"/><circle cx="124" cy="84" r="25" fill="none" stroke="var(--blue)" stroke-width="4" stroke-dasharray="8 6"/><circle cx="124" cy="84" r="8" fill="var(--blue)"/><path d="M124 84L40 138" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="M48 133l-14 1M48 133l-4 13M40 138l-14 1M40 138l-4 13" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><g transform="rotate(-42 172 128)"><rect x="166" y="112" width="12" height="38" rx="3" fill="var(--ink)"/><path d="M166 112l6-12 6 12z" fill="var(--ink)"/></g></svg>`
  },
  concept: [
    { h: '먼저 적고, 그다음에 재요', html: `<p>"아침에 10분씩 영어 단어를 외우면 단어 시험 점수가 오른다." 이 주장을 확인하고 싶다면, 시험을 보기 <b>전에</b> 카드 한 장을 써요.</p>
      <div class="scroll"><table><thead><tr><th>칸</th><th>무엇을 적나</th><th>예</th></tr></thead><tbody>
      <tr><td>주장</td><td>무엇이 일어날 거라고 보나</td><td>단어 시험 점수가 오른다</td></tr>
      <tr><td>측정</td><td>무엇을, 어떻게 잴까</td><td>4주 뒤 같은 난이도 20문제, 지난 4주 평균과 비교</td></tr>
      <tr><td>합격선</td><td>얼마면 "맞았다"고 할까</td><td>평균보다 2문제 이상 오르면</td></tr>
      <tr><td>판정 규칙</td><td>애매하면 어떻게 할까</td><td>1문제만 오르면 "모름", 내려가면 "빗나감"</td></tr></tbody></table></div>
      <p style="margin-top:12px">이렇게 결과 전에 적어 두는 것을 [[사전 등록]]이라고 해요. 왜 굳이 먼저 적을까요? 사람의 머리는 결과를 본 뒤에 <b>그럴듯한 이유를 아주 잘 지어내기</b> 때문이에요. 점수가 오르면 "역시 단어 공부 덕분", 안 오르면 "시험이 어려웠네", 문법만 오르면 "단어를 알아서 문법도 오른 거야". 어떤 결과든 "예상대로"가 돼 버려요.</p>` },
    { h: '갈림길이 많으면 우연이 이겨요', html: `<p>결과를 본 뒤에는 고를 수 있는 길이 많아요. 어떤 점수를 볼지(전체? 어려운 문제만?), 어떤 학생을 셀지, 합격선을 얼마로 할지. 길 하나하나가 <b>운이 좋을 기회</b>를 한 번씩 더 줘요.</p>
      <p>효과가 전혀 없어도, 지표 하나가 우연히 합격선을 넘을 확률이 5%라고 해 봐요. 지표를 하나만 보면 거짓 합격은 5%예요. 그런데 지표 10개를 보고 "하나라도 넘으면 성공"이라고 하면,</p>
      <p class="eq">거짓 합격 확률 = 1 − 0.95<sup>10</sup> ≈ 40%</p>
      <p>이렇게 여러 번 비교해서 우연한 합격이 늘어나는 문제를 [[다중 비교]]라고 해요. 직접 해 보면 더 실감 나요.</p>` }
  ],
  lab: {
    title: '예측 카드 게임', sub: '모의실험 · 새 설정의 진짜 효과는 0으로 정해 두었어요',
    predict: { q: '이 새 설정은 사실 아무 효과가 없어요. 결과를 본 뒤 지표 8개 중 가장 좋은 것을 고르고 합격선도 낮추면, "합격"이 나오는 비율은?', o: ['100번 중 5번쯤', '100번 중 30번쯤', '거의 매번'] },
    observe: `봉인한 카드대로 판정하면 100번 중 <b>약 5번</b>만 합격해요. 진짜 효과가 0이니 이 5번은 순수한 운이에요. 그런데 결과를 보고 가장 좋은 지표로 갈아타면 <b>약 3번에 1번</b>, 합격선까지 +1로 낮추면 <b>거의 매번</b> 합격해요. 효과 없는 방법도 "성공"으로 만들 수 있는 거예요. 카드를 먼저 봉인하는 것은 남을 속이지 않으려는 것이기도 하지만, 무엇보다 <b>나 자신에게 속지 않으려는</b> 장치예요.`,
    mount(el, api) {
      const M = ['전체 정답률', '짧은 답', '긴 답', '숫자 문제', '날짜 문제', '이름 문제', '어려운 문제', '쉬운 문제'], SD = 3, LOW = 1;
      const rn = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
      const fp = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); };
      let sealed = false, cur = null, T = { n: 0, h: 0, s: 0, m: 0 }, ch = { sw: false, low: false }, touched = false, stamp = '';
      el.innerHTML = `<div class="labgrid">
        <div>
          <div style="background:var(--bg);border-radius:16px;padding:16px 18px">
            <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px"><b>예측 카드</b><span class="tag" id="st61">작성 중</span></div>
            <div style="display:grid;grid-template-columns:5.2em minmax(0,1fr);gap:10px 12px;align-items:center;font-size:15px">
              <span class="small">주장</span><span>새 학습 설정이 시험 점수를 올린다</span>
              <label class="small" for="m61">주 지표</label><select id="m61" style="font:inherit;font-size:16px;min-height:44px;padding:0 12px;width:100%">${M.map((m, i) => `<option value="${i}">${m}</option>`).join('')}</select>
              <label class="small" for="l61">합격선</label><div class="ctl"><label for="l61" style="margin:0"><span>기준보다 이만큼 오르면</span><output id="lo61">+5점</output></label><input type="range" id="l61" min="2" max="10" step="1" value="5"></div>
              <span class="small">판정</span><span>주 지표 하나만 보고, 합격선 이상이면 합격</span>
            </div>
            <div class="row" style="margin-top:12px"><button class="btn pri" id="seal61">카드 봉인하기</button><button id="new61" style="display:none">새 카드 쓰기</button></div>
          </div>
          <div class="fig" id="p61" style="min-height:300px;margin-top:12px"><svg role="img" aria-label="지표 8개의 측정 효과와 합격선"></svg></div>
        </div>
        <div class="ctrls">
          <div class="row"><button class="btn pri" id="go61" disabled>실험 1번 하기</button><button id="go61b" disabled>100번 더</button></div>
          <div><div class="bigl" id="vl61">이번 실험 판정</div><div class="big" id="v61" style="font-size:clamp(28px,4vw,36px)">-</div><p class="small" id="vn61" aria-live="polite" style="margin:6px 0 0;min-height:3em">먼저 주 지표와 합격선을 고르고 카드를 봉인하세요.</p></div>
          <div role="group" aria-label="반칙 도구" class="ctrls" style="gap:8px">
            <span class="small" style="font-weight:600">결과를 본 뒤의 반칙 (그래프에 적용)</span>
            <button id="sw61" aria-pressed="false" style="justify-content:flex-start;text-align:left;border-radius:14px">반칙 1. 가장 좋은 지표로 갈아타기</button>
            <button id="lw61" aria-pressed="false" style="justify-content:flex-start;text-align:left;border-radius:14px">반칙 2. 합격선을 +1로 낮추기</button>
          </div>
          <div class="scroll"><table><thead><tr><th>판정 방법</th><th class="n">합격</th></tr></thead><tbody id="tb61"></tbody></table></div>
          <p class="small" style="margin:0">진짜 효과가 0이라, 여기서 나오는 "합격"은 모두 거짓 합격이에요.</p>
        </div></div>`;
      const $ = s => el.querySelector(s), box = $('#p61'), svg = box.querySelector('svg'), sel = $('#m61'), LN = $('#l61');
      const pick = () => +sel.value, line = () => +LN.value;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const pct = (a, n) => n ? `${a} / ${n} (${Math.round(a / n * 100)}%)` : '-';
      const best = () => cur.indexOf(Math.max(...cur));
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const L = W < 480 ? 86 : 104, R = 16, top = 40, bot = 30, lo = -10, hi = 10, sx = v => L + (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (W - L - R), rh = (H - top - bot) / M.length;
        let s = '';
        for (let t = lo; t <= hi; t += 5) s += `<line x1="${sx(t)}" x2="${sx(t)}" y1="${top - 6}" y2="${H - bot}" stroke="var(--line)"/><text x="${sx(t)}" y="${H - bot + 18}" text-anchor="middle" font-size="12" fill="var(--ink2)">${t > 0 ? '+' + t : t}</text>`;
        s += `<line x1="${sx(0)}" x2="${sx(0)}" y1="${top - 6}" y2="${H - bot}" stroke="var(--ink)" stroke-width="1.5"/>`;
        const ln = line();
        s += `<line x1="${sx(ln)}" x2="${sx(ln)}" y1="${top - 6}" y2="${H - bot}" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 4"/><text x="${sx(ln) + 5}" y="14" font-size="12" font-weight="600" fill="var(--ok)">합격선 +${ln}</text>`;
        if (ch.low && cur) s += `<line x1="${sx(LOW)}" x2="${sx(LOW)}" y1="${top - 6}" y2="${H - bot}" stroke="var(--cor)" stroke-width="2" stroke-dasharray="5 4"/><text x="${sx(LOW) - 5}" y="30" text-anchor="end" font-size="12" font-weight="600" fill="var(--cor)">낮춘 선 +${LOW}</text>`;
        const bi = cur ? best() : -1, show = ch.sw && cur ? bi : pick();
        M.forEach((m, i) => {
          const y = top + i * rh + rh / 2, isP = i === pick(), isS = ch.sw && cur && i === bi && bi !== pick();
          s += `<text x="${L - 8}" y="${y + 4}" text-anchor="end" font-size="13" font-weight="${isP || isS ? 700 : 400}" fill="${isS ? 'var(--cor)' : isP ? 'var(--blue)' : 'var(--ink2)'}">${m}</text>`;
          if (!cur) return;
          const v = cur[i], x0 = sx(0), x1 = sx(v), c = isS ? 'var(--cor)' : isP ? 'var(--blue)' : 'var(--ink2)';
          s += `<rect x="${Math.min(x0, x1)}" y="${y - rh * 0.22}" width="${Math.abs(x1 - x0)}" height="${rh * 0.44}" rx="3" fill="${c}" opacity="${isP || isS ? 0.9 : 0.35}"/>`;
          s += `<text x="${v >= 0 ? x1 + 5 : x1 - 5}" y="${y + 4}" text-anchor="${v >= 0 ? 'start' : 'end'}" font-size="12" fill="var(--ink2)">${(v >= 0 ? '+' : '') + v.toFixed(1)}</text>`;
        });
        if (!cur) s += `<text x="${(L + W - R) / 2}" y="${top + (H - top - bot) / 2}" text-anchor="middle" font-size="14" fill="var(--ink2)">${sealed ? '실험을 시작해 보세요' : '카드를 봉인하면 실험할 수 있어요'}</text>`;
        else if (show !== pick()) s += `<text x="${W - R}" y="${top + bi * rh + rh / 2 - rh * 0.3}" text-anchor="end" font-size="12" font-weight="600" fill="var(--cor)">갈아탄 지표</text>`;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const render = () => {
        $('#lo61').textContent = '+' + line() + '점';
        sel.disabled = LN.disabled = sealed; $('#seal61').style.display = sealed ? 'none' : ''; $('#new61').style.display = sealed ? '' : 'none';
        $('#go61').disabled = $('#go61b').disabled = !sealed;
        const st = $('#st61'); st.textContent = sealed ? '봉인됨 · 지문 ' + stamp : '작성 중';
        st.style.background = sealed ? 'var(--ink)' : ''; st.style.color = sealed ? 'var(--bg)' : '';
        ['sw', 'lw'].forEach(k => $('#' + k + '61').setAttribute('aria-pressed', k === 'sw' ? ch.sw : ch.low));
        const v = $('#v61'), vn = $('#vn61'), vl = $('#vl61');
        if (cur) {
          const i = ch.sw ? best() : pick(), ln = ch.low ? LOW : line(), ok = cur[i] >= ln, cheat = ch.sw || ch.low;
          vl.textContent = cheat ? '이번 실험 판정 (반칙 적용)' : '이번 실험 판정 (봉인한 기준)';
          v.textContent = ok ? '합격' : '불합격'; v.style.color = ok ? 'var(--cor)' : 'var(--ink)';
          vn.textContent = `${M[i]} ${(cur[i] >= 0 ? '+' : '') + cur[i].toFixed(1)}점, 합격선 +${ln}. ` + (ok ? '진짜 효과는 0이니 거짓 합격이에요.' : '진짜 효과가 0이니 올바른 판정이에요.');
        } else { v.textContent = '-'; v.style.color = ''; vl.textContent = '이번 실험 판정'; vn.textContent = sealed ? '봉인했어요. 이제 실험해 보세요.' : '먼저 주 지표와 합격선을 고르고 카드를 봉인하세요.'; }
        $('#tb61').innerHTML = [['봉인한 카드대로', T.h], ['지표 갈아타기', T.s], ['갈아타기 + 합격선 낮추기', T.m]].map(r => `<tr><td>${r[0]}</td><td class="n">${pct(r[1], T.n)}</td></tr>`).join('');
        draw();
      };
      const run = k => {
        for (let r = 0; r < k; r++) {
          cur = M.map(() => rn() * SD);
          const mx = Math.max(...cur); T.n++; if (cur[pick()] >= line()) T.h++; if (mx >= line()) T.s++; if (mx >= LOW) T.m++;
        }
        render(); touch();
      };
      $('#seal61').addEventListener('click', () => { sealed = true; stamp = fp(`${M[pick()]}|+${line()}|${Date.now()}`); render(); touch(); api.toast('카드를 봉인했어요. 이제 기준을 바꿀 수 없어요.'); });
      $('#new61').addEventListener('click', () => { sealed = false; cur = null; T = { n: 0, h: 0, s: 0, m: 0 }; ch = { sw: false, low: false }; render(); sel.focus(); });
      $('#go61').addEventListener('click', () => run(1));
      $('#go61b').addEventListener('click', () => run(100));
      $('#sw61').addEventListener('click', () => { ch.sw = !ch.sw; render(); touch(); });
      $('#lw61').addEventListener('click', () => { ch.low = !ch.low; render(); touch(); });
      sel.addEventListener('change', () => { render(); touch(); });
      LN.addEventListener('input', () => { render(); touch(); });
      api.ro(box, draw); render();
    }
  },
  concept2: [
    { h: '현장의 사전 등록 카드', html: `<p>우리 팀은 모델에게 문서를 공부시키는 실험의 판정 기준을, 결과가 나오기 몇 시간 전에 원장에 고정했어요(원장 D-0047). 실제 카드를 쉬운 말로 옮기면 이래요.</p>
      <div class="scroll"><table><tbody>
      <tr><th>주장</th><td>사실 하나를 여러 형태의 질문으로 반복해 공부하면, 문서 없이도 공부한 조직의 사실을 꺼내 답한다</td></tr>
      <tr><th>측정</th><td>(공부한 조직의 점수 상승) − (공부 안 한 조직의 점수 상승), 숫자·날짜·이름 같은 핵심 사실만 채점, 답의 앞 60자만, 조직 15쌍</td></tr>
      <tr><th>합격선</th><td>평균 <b>+5점 이상</b>, 그리고 95% [[신뢰구간]]의 아래 끝이 <b>0보다 큼</b></td></tr>
      <tr><th>해 없음</th><td>공부 안 한 조직이 2점 넘게 떨어지지 않고, 일반 글 실력도 1% 넘게 나빠지지 않음</td></tr>
      <tr><th>판정 규칙</th><td>둘 다 통과면 합격 / 평균은 +5 이상인데 아래 끝이 0 이하면 <b>불확정</b> / 평균이 +5 미만이면 불합격</td></tr>
      <tr><th>그 밖</th><td>기준 밖의 분석은 모두 "결과를 본 뒤의 분석"이라고 표시한다</td></tr></tbody></table></div>
      <p style="margin-top:12px">"불확정"이라는 칸이 있는 게 눈에 띄죠. 애매한 결과를 합격 쪽으로 슬쩍 밀지 않으려고 미리 이름을 붙여 둔 거예요. 속도 설정을 고를 때도 같아요. "답 토큰을 1초에 110개 이상 처리하고 메모리 한도를 넘지 않는 것 중 가장 빠른 것, 없으면 기본값 유지"라고 먼저 적고 쟀어요. 통과한 후보가 없어서 기본값을 그대로 썼어요(R-0147).</p>` },
    { h: '결과를 본 뒤의 분석에는 이름표를 붙여요', html: `<p>결과를 보다가 새로운 패턴을 발견하는 건 나쁜 일이 아니에요. 오히려 실험의 큰 수확일 때가 많아요. 다만 그 분석에는 [[사후 분석]]이라는 이름표를 붙이고, <b>다음 실험에서 미리 등록해 다시 확인</b>해요.</p>
      <p>사전 등록이 모든 걸 해결하지는 않아요. 바로 앞 실험에서는 미리 정한 기준 자체에 구멍이 있어서, 효과가 0인데도 "합격"이 나왔어요(<a href="#l-6-3">6-3 속지 않는 평가</a>). 팀은 그 재분석을 "결과를 본 뒤의 분석"이라고 표시했고, 구멍을 메운 새 기준을 다음 실험 <b>전에</b> 다시 등록했어요. 위의 카드가 바로 그 새 기준이에요.</p>` }
  ],
  lab2: {
    title: '갈림길 정원', sub: '모의실험 · 지표 하나가 우연히 합격할 확률 5%',
    lead: '진짜 효과가 0인 실험을 200번 해요. 실험마다 지표를 k개 재고, <b>하나라도</b> 합격하면 "성공"이라고 부르기로 해요. k를 바꿔 가며 거짓 성공이 얼마나 늘어나는지 보세요.',
    observe: `지표가 1개면 거짓 성공은 약 5%, 5개면 약 23%, 14개면 절반을 넘어요. 결과를 보고 고를 수 있는 갈림길이 많을수록 우연이 이길 기회가 늘어나요. 그래서 사전 등록에는 <b>주 지표를 하나만</b> 적고, 나머지는 "보조 지표"로 따로 적어 판정에 쓰지 않아요.`,
    mount(el, api) {
      const N = 200, rec = {};
      let k = 1, cells = [], shown = 0, raf = 0, touched = false;
      el.innerHTML = `<div class="labgrid"><div class="fig plot" id="g61" style="min-height:400px"><svg role="img" aria-label="실험 200번의 성공 여부와 지표 수에 따른 거짓 성공 비율"></svg></div>
        <div class="ctrls">
          <div class="ctl"><label for="k61">실험마다 재는 지표 수 k <output id="ko61">1개</output></label><input type="range" id="k61" min="1" max="20" step="1" value="1"></div>
          <div class="row"><button class="btn pri" id="r61">실험 200번 하기</button><button id="z61">기록 지우기</button></div>
          <div class="row" style="gap:22px"><div><div class="bigl">이번 200번의 거짓 성공</div><div class="big" id="b61">-</div></div><div><div class="bigl">이론값 1 − 0.95<sup>k</sup></div><div class="big" id="t61" style="color:var(--blue)">5%</div></div></div>
          <p class="small" id="n61" aria-live="polite" style="margin:0;min-height:3em">칸 하나가 실험 한 번이에요. 색이 칠해진 칸이 거짓 성공이에요.</p>
        </div></div>`;
      const $ = s => el.querySelector(s), box = $('#g61'), svg = box.querySelector('svg'), K = $('#k61');
      const th = k => 1 - Math.pow(0.95, k);
      const draw = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const pad = 14, cs = Math.min(18, (W - 2 * pad) / 20), gw = cs * 20, gx = (W - gw) / 2, gy = 16;
        let s = `<text x="${gx}" y="${gy - 4}" font-size="12" fill="var(--ink2)">실험 200번 (k = ${k})</text>`;
        for (let i = 0; i < N; i++) {
          const x = gx + (i % 20) * cs, y = gy + 4 + Math.floor(i / 20) * cs, on = i < shown && cells[i];
          s += `<rect x="${x + 1}" y="${y + 1}" width="${cs - 2}" height="${cs - 2}" rx="3" fill="${on ? 'var(--cor)' : 'var(--bg3)'}" opacity="${i < shown ? 1 : 0.5}"/>`;
        }
        const cy0 = gy + 4 + cs * 10 + 34, L = 40, R = 14, B = H - 26, sx = v => L + (v - 1) / 19 * (W - L - R), sy = p => B - p * (B - cy0);
        s += `<text x="${L}" y="${cy0 - 10}" font-size="12" fill="var(--ink2)">지표 수에 따른 거짓 성공 비율</text>`;
        [0, 0.25, 0.5, 0.75, 1].forEach(p => s += `<line x1="${L}" x2="${W - R}" y1="${sy(p)}" y2="${sy(p)}" stroke="var(--line)"/><text x="${L - 6}" y="${sy(p) + 4}" text-anchor="end" font-size="11" fill="var(--ink2)">${p * 100}%</text>`);
        [1, 5, 10, 15, 20].forEach(v => s += `<text x="${sx(v)}" y="${B + 16}" text-anchor="middle" font-size="11" fill="var(--ink2)">${v}</text>`);
        let p = ''; for (let v = 1; v <= 20; v++) p += (p ? 'L' : 'M') + sx(v).toFixed(1) + ' ' + sy(th(v)).toFixed(1);
        s += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`;
        s += `<line x1="${sx(k)}" x2="${sx(k)}" y1="${cy0}" y2="${B}" stroke="var(--ink2)" stroke-dasharray="3 3"/>`;
        Object.keys(rec).forEach(v => { const r = rec[v]; s += `<circle cx="${sx(+v)}" cy="${sy(r.w / r.n)}" r="5" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`; });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const out = () => {
        $('#ko61').textContent = k + '개'; $('#t61').textContent = Math.round(th(k) * 100) + '%';
        const w = cells.filter(Boolean).length;
        $('#b61').textContent = cells.length && shown >= N ? Math.round(w / N * 100) + '%' : '-';
        if (cells.length && shown >= N) $('#n61').textContent = `200번 중 ${w}번이 "성공"했어요. 진짜 효과는 0이니 모두 거짓 성공이에요. 검은 점은 지금까지 해 본 k별 결과예요.`;
      };
      const run = () => {
        cancelAnimationFrame(raf);
        cells = Array.from({ length: N }, () => { for (let j = 0; j < k; j++) if (Math.random() < 0.05) return true; return false; });
        const r = rec[k] || (rec[k] = { n: 0, w: 0 }); r.n += N; r.w += cells.filter(Boolean).length;
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        shown = still ? N : 0;
        const step = () => { if (!el.isConnected) return; shown = Math.min(N, shown + 10); draw(); out(); if (shown < N) raf = requestAnimationFrame(step); };
        if (still) { draw(); out(); } else step();
        if (!touched) { touched = true; api.reveal(); }
      };
      K.addEventListener('input', () => { k = +K.value; cells = []; shown = 0; $('#n61').textContent = '칸 하나가 실험 한 번이에요. 색이 칠해진 칸이 거짓 성공이에요.'; out(); draw(); });
      $('#r61').addEventListener('click', run);
      $('#z61').addEventListener('click', () => { Object.keys(rec).forEach(v => delete rec[v]); cells = []; shown = 0; out(); draw(); });
      api.ro(box, draw); out();
    }
  },
  field: {
    title: '우리 팀의 예측 성적표',
    html: `<p>우리 팀은 중요한 실험마다 예측 카드를 원장에 먼저 적어요. 무엇을 잴지, 어떤 범위가 나올지 쓰고, 결과가 나오면 적중·부분 적중·빗나감으로 채점해요. 지금까지 쓴 예측 121개 중 채점된 91개는 <b>적중 30, 부분 적중 41, 빗나감 20</b>이에요. 부분 적중을 반으로 쳐서 계산한 적중률은 약 55%예요.</p>
      <div class="scroll"><table><thead><tr><th>분야</th><th class="n">채점된 예측</th><th class="n">적중률</th></tr></thead><tbody>
      <tr><td>새 종류 GPU 서버 검증</td><td class="n">53</td><td class="n">0.59</td></tr>
      <tr><td>기능별 소형 모델</td><td class="n">28</td><td class="n">0.54</td></tr>
      <tr><td>데이터 파이프라인</td><td class="n">5</td><td class="n">0.10</td></tr>
      <tr><td>분산 학습 인프라</td><td class="n">2</td><td class="n">1.00</td></tr>
      <tr><td>평가 체계</td><td class="n">2</td><td class="n">0.00</td></tr></tbody></table></div>
      <p style="margin-top:12px">빗나간 예측도 그대로 남겨요. 예를 들어 "계산 숫자를 8비트 형식으로 바꾸면 학습이 5~10% 빨라진다"고 적었는데, 실제로는 <b>3.3% 느려졌어요</b>. 빗나감으로 기록하고 원래 설정으로 되돌렸어요. 반대로 "GPU 한 장의 처리량은 1초에 1만 5천~2만 3천 토큰"이라는 예측은 2만 1천 3백으로 적중했지만, "측정할 때 조건이 하나 추가됐다"는 단서를 함께 적었어요.</p>
      <p style="margin:0">전문가의 예측도 절반쯤은 빗나가요. 그래서 먼저 적어야 해요. 적어 두지 않으면 빗나간 예측은 기억에서 슬쩍 "원래 그럴 줄 알았다"로 바뀌거든요. 한 가지 더. 예측이 2개뿐인 분야의 적중률 1.00이나 0.00은 거의 아무것도 말해 주지 않아요. 왜 그런지는 <a href="#l-6-4" style="color:inherit">6-4</a>에서 배워요.</p>`,
    src: 'P-0002, P-0018, 원장 예측 집계(P-0001~P-0128), D-0047, R-0147 (2026-12-10)'
  },
  quiz: [
    { q: '사전 등록 카드에 "결과를 보기 전에" 적는 것이 아닌 것은?', o: ['무엇을 어떻게 잴지', '몇 점이면 합격인지', '실제로 나온 점수'], a: 2,
      ex: ['측정 방법은 꼭 먼저 적어야 해요. 결과를 본 뒤 고르면 갈림길이 생겨요.', '합격선도 먼저 적어야 해요. 결과를 보고 정하면 과녁을 나중에 그리는 셈이에요.', '맞아요. 실제 점수는 실험이 끝난 뒤에 채우는 칸이에요. 카드는 그 전에 봉인해요.'] },
    { q: '효과가 전혀 없는 방법을 지표 20개로 재고, 하나라도 합격하면(각각 5% 확률) "성공"이라고 하기로 했어요. 거짓 성공 확률은?', o: ['5%', '약 64%', '100%'], a: 1,
      ex: ['지표 하나일 때의 값이에요. 지표가 많아지면 기회도 많아져요.', '맞아요. 1 − 0.95²⁰ ≈ 0.64. 효과가 없어도 세 번에 두 번은 "성공"이 나와요.', '꼭 성공하지는 않아요. 0.95²⁰ ≈ 36%는 20개 모두 불합격이에요.'] },
    { q: '실험 결과를 보다가, 계획에 없던 "날짜 문제만 크게 올랐다"는 패턴을 발견했어요. 가장 좋은 처리는?', o: ['처음부터 날짜 문제를 노린 것처럼 보고한다', '계획에 없던 것이니 보고서에서 뺀다', '사후 분석으로 표시해 보고하고, 다음 실험에서 미리 등록해 확인한다'], a: 2,
      ex: ['과녁을 나중에 그리는 거예요. 지표 8개 중 하나가 우연히 오르는 일은 흔해요.', '버리기엔 아까운 단서일 수 있어요. 숨기지 말고 이름표를 붙여 보고해요.', '맞아요. 발견은 살리되, "결과를 본 뒤의 분석"이라고 밝히고 새 실험으로 확인해요.'] }
  ],
  summary: [
    '실험 전에 주장·측정 방법·합격선·판정 규칙을 적고 봉인해요. 이것이 [[사전 등록]]이에요.',
    '결과를 본 뒤 지표나 합격선을 고르면 효과가 없어도 "합격"이 쉽게 나와요. 지표 k개 중 하나만 넘으면 되는 판정의 거짓 합격 확률은 1 − 0.95<sup>k</sup>예요([[다중 비교]]).',
    '결과 뒤에 찾은 것은 버리지 말고 [[사후 분석]]이라고 표시한 뒤, 다음 실험에서 미리 등록해 확인해요.'
  ],
  more: `<p style="margin-top:10px">지표 하나가 우연히 합격할 확률(거짓 양성률)을 α라 하고, 서로 독립인 지표 k개 중 하나라도 합격하면 성공이라 하면</p>
    <p style="text-align:center;font-size:17px"><code>P(거짓 성공) = 1 − (1 − α)<sup>k</sup></code></p>
    <p>α = 0.05, k = 8이면 약 0.34예요. 여러 지표를 꼭 봐야 한다면 지표마다 기준을 α/k로 엄하게 하는 방법(본페로니 보정)도 있어요. 하지만 가장 좋은 방법은 주 지표를 하나로 정해 두는 거예요. 실제 지표들은 서로 연결돼 있어 독립이 아니지만, 갈림길이 많을수록 위험하다는 결론은 같아요.</p>
    <pre><code>import numpy as np
rng = np.random.default_rng(0)
trials, k, sd = 10000, 8, 3.0
eff = rng.normal(0, sd, (trials, k))   # 진짜 효과 0, 잡음만
honest = (eff[:, 0] >= 5).mean()        # 미리 고른 지표 하나, 합격선 +5
switch = (eff.max(axis=1) >= 5).mean()  # 결과 보고 가장 좋은 지표로
moved  = (eff.max(axis=1) >= 1).mean()  # 거기에 합격선까지 +1로
print(honest, switch, moved)            # 약 0.05, 0.32, 0.97</code></pre>
    <p>카드를 "봉인"했다는 증거는 내용의 지문(해시)을 먼저 남기는 방법으로 만들 수 있어요. 나중에 내용을 바꾸면 지문이 달라져요.</p>
    <pre><code>import json, hashlib, datetime
card = {"주장": "새 설정이 점수를 올린다", "주 지표": "전체 정답률",
        "합격선": "+5점, 95% 구간 아래 끝 > 0",
        "시각": datetime.datetime.now().isoformat(timespec="minutes")}
text = json.dumps(card, ensure_ascii=False, sort_keys=True)
print(hashlib.sha256(text.encode()).hexdigest()[:12])  # 이 지문을 먼저 남겨요</code></pre>`
};
