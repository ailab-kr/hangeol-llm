/* 1-1 함수: 입력과 출력 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-1-1'] = {
  goals: [
    '함수를 "입력을 넣으면 규칙대로 출력이 나오는 기계"로 설명할 수 있다.',
    '입력·출력 쌍을 표와 그래프로 나타내고, 쌍을 보고 규칙을 추리할 수 있다.',
    '언어 [[모델]]도 함수이고, 그 규칙이 [[파라미터]]라는 숫자로 정해진다는 것을 안다.'
  ],
  story: {
    html: `<p>학교 앞 자판기에 1000원을 넣고 3번 버튼을 누르면 우유가 나와요. 내일 다시 눌러도, 친구가 눌러도 3번은 늘 우유예요.</p>
    <p style="margin:0">넣는 것(<b>입력</b>)이 같으면 나오는 것(<b>출력</b>)도 같아요. 이렇게 입력과 출력을 짝지어 주는 규칙을 수학에서는 <b>함수</b>라고 불러요. 그리고 놀랍게도, 챗봇도 이런 기계예요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="46" y="8" width="128" height="154" rx="12" fill="#3451ff" stroke="#14171f" stroke-width="3"/><rect x="58" y="22" width="70" height="96" rx="6" fill="#eceffd" stroke="#14171f" stroke-width="2.5"/>${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${66 + c * 32}" y="${30 + r * 30}" width="22" height="22" rx="4" fill="${['#f5c542', '#e5484d', '#fff'][(r + c) % 3]}" stroke="#14171f" stroke-width="2"/>`).join('')).join('')}${[0, 1, 2].map(r => `<circle cx="152" cy="${36 + r * 24}" r="8" fill="#f5c542" stroke="#14171f" stroke-width="2.5"/>`).join('')}<rect x="140" y="104" width="24" height="8" rx="3" fill="#14171f"/><rect x="62" y="132" width="96" height="20" rx="5" fill="#14171f"/><rect x="96" y="134" width="20" height="16" rx="3" fill="#fff"/><path d="M8 50h30M28 42l10 8l-10 8" stroke="#14171f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M182 142h30M202 134l10 8l-10 8" stroke="#14171f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  concept: [
    { h: '함수는 자판기예요', html: `<p>함수는 숫자를 넣으면 정해진 규칙대로 숫자를 내놓는 기계예요. 예를 들어 "두 배 하고 1 더하기" 기계에 3을 넣으면 3 × 2 + 1 = 7이 나와요.</p>
      <p class="eq">출력 = 2 × 입력 + 1</p>
      <p>수학에서는 입력을 x, 출력을 y라고 쓰고 <code>y = 2x + 1</code>처럼 적어요. 기계에 이름을 붙여 <code>f(x) = 2x + 1</code>이라고 쓰기도 해요. f(3) = 7은 "f 기계에 3을 넣으면 7이 나온다"는 뜻이에요.</p>
      <p>중요한 약속이 하나 있어요. <b>같은 입력에는 언제나 같은 출력</b>이 나와야 해요. 3을 넣었는데 어떤 날은 7, 어떤 날은 9가 나오면 함수라고 부르지 않아요.</p>` },
    { h: '표와 그래프로 보기', html: `<p>입력과 출력을 짝지어 표로 적으면 규칙이 눈에 보여요.</p>
      <div class="scroll"><table><thead><tr><th>입력 x</th><td class="n">0</td><td class="n">1</td><td class="n">2</td><td class="n">3</td></tr></thead><tbody>
      <tr><th>2x + 1</th><td class="n">1</td><td class="n">3</td><td class="n">5</td><td class="n">7</td></tr>
      <tr><th>x²</th><td class="n">0</td><td class="n">1</td><td class="n">4</td><td class="n">9</td></tr></tbody></table></div>
      <p style="margin-top:12px">짝 하나하나를 (입력, 출력) 점으로 찍으면 <b>그래프</b>가 돼요. 2x + 1은 출력이 늘 2씩 늘어 점들이 곧은 직선에 놓이고, x²은 점점 더 빨리 커져 U자 곡선이 돼요. 아래 실험에서 직접 찍어 봐요.</p>` }
  ],
  lab: {
    title: '함수 기계', sub: '규칙을 고르고 입력을 넣어 그래프를 그려요',
    predict: { q: '"×2+1" 기계에 넣는 수를 1씩 늘리면, 나오는 수는 어떻게 변할까요?', o: ['매번 1씩 늘어난다', '매번 2씩 늘어난다', '점점 더 빨리 늘어난다'] },
    observe: `"×2+1"은 입력이 1 늘 때마다 출력이 <b>늘 2씩</b> 늘어서 점들이 곧은 직선에 놓여요. 2가 바로 이 직선의 기울기예요(다음 레슨). "x²"은 0에서 멀어질수록 출력이 점점 더 빨리 커져 U자 곡선이 되고요. 숨은 규칙 맞히기에서는 <b>입력·출력 쌍을 보고 규칙을 거꾸로 추리</b>했죠. 예시를 보고 규칙 속 숫자를 찾아내는 일, 그게 바로 기계의 <b>학습</b>이에요.`,
    mount(el, api) {
      const R = {
        lin: { lab: '×2+1', f: x => 2 * x + 1, tx: '2x + 1' },
        sq: { lab: 'x²', f: x => x * x, tx: 'x²' }
      };
      const POOL = [
        { tx: 'x + 4', f: x => x + 4 }, { tx: '3x − 2', f: x => 3 * x - 2 }, { tx: '10 − x', f: x => 10 - x },
        { tx: 'x² + 1', f: x => x * x + 1 }, { tx: '2x − 3', f: x => 2 * x - 3 }, { tx: '−2x + 1', f: x => -2 * x + 1 },
        { tx: 'x² − 4', f: x => x * x - 4 }, { tx: '4x', f: x => 4 * x }];
      el.innerHTML = `<div class="row" id="md11" role="group" aria-label="규칙 고르기" style="margin-bottom:14px"><button data-m="lin" aria-pressed="true">×2+1</button><button data-m="sq" aria-pressed="false">x²</button><button data-m="hid" aria-pressed="false">숨은 규칙 맞히기</button></div>
      <div class="labgrid"><div class="fig plot" id="p11"><svg role="img" aria-label="입력과 출력을 점으로 찍은 그래프"></svg></div>
      <div class="ctrls">
        <div><div class="bigl">함수 기계</div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="big" id="in11">0</span><span aria-hidden="true" style="font-size:22px">→</span><span class="tag" id="rl11" style="font-size:17px;padding:6px 12px">×2+1</span><span aria-hidden="true" style="font-size:22px">→</span><span class="big" id="out11" style="color:var(--blue)">1</span></div>
          <div class="small" id="eq11" aria-live="polite" style="margin-top:6px;min-height:1.6em"></div></div>
        <div class="ctl"><label for="x11">넣을 수 (입력 x) <output id="xo11"></output></label><input type="range" id="x11" min="-5" max="5" step="1" value="0"></div>
        <div class="row"><button class="btn pri" id="put11">기계에 넣기</button><button id="clr11">점 지우기</button><button id="cv11" aria-pressed="false">규칙 그래프 보기</button></div>
        <div class="small" id="ls11" style="font-family:var(--mono);min-height:1.6em"></div>
        <div id="gs11" hidden><div class="small" style="font-weight:600;margin-bottom:6px">숨은 규칙은 무엇일까요? 점을 3개 이상 찍고 골라 보세요.</div><div class="row" id="ch11"></div><div class="row" style="margin-top:8px"><button id="nw11">새 숨은 규칙</button></div></div>
      </div></div>`;
      const box = el.querySelector('#p11'), svg = box.querySelector('svg'), X = el.querySelector('#x11');
      let mode = 'lin', hid = null, choices = [], solved = false, pts = new Map(), showCurve = false, touched = false;
      const fx = () => mode === 'hid' ? hid.f : R[mode].f;
      const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const newHidden = () => {
        const old = hid; do { hid = POOL[Math.floor(Math.random() * POOL.length)]; } while (hid === old);
        choices = shuffle([hid, ...shuffle(POOL.filter(p => p !== hid)).slice(0, 2)]); solved = false; pts.clear();
        el.querySelector('#ch11').innerHTML = choices.map((c, i) => `<button data-c="${i}">y = ${c.tx}</button>`).join('');
        el.querySelectorAll('#ch11 button').forEach(b => b.addEventListener('click', () => guess(+b.dataset.c, b)));
      };
      const nice = span => { const r = span / 5, p = 10 ** Math.floor(Math.log10(r)), m = r / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
      const draw = () => {
        const f = fx(), W = box.clientWidth, H = box.clientHeight, L = 40, Rm = 14, T = 16, B = 34;
        let lo = 0, hi = 0; for (let x = -5; x <= 5; x++) { lo = Math.min(lo, f(x)); hi = Math.max(hi, f(x)); }
        const st = nice(hi - lo); lo = Math.floor(lo / st) * st; hi = Math.ceil(hi / st) * st; if (hi === lo) hi = lo + st;
        const sx = x => L + (x + 5.5) / 11 * (W - L - Rm), sy = y => T + (hi - y) / (hi - lo) * (H - T - B);
        let g = '', d = '';
        for (let y = lo; y <= hi + 1e-9; y += st) g += `<line x1="${L}" x2="${W - Rm}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(y) + 5}" text-anchor="end" font-size="13" fill="var(--ink2)">${y}</text>`;
        for (let x = -5; x <= 5; x += W < 520 ? 5 : 1) g += `<text x="${sx(x)}" y="${H - B + 20}" text-anchor="middle" font-size="13" fill="var(--ink2)">${x}</text>`;
        g += `<line x1="${sx(0)}" x2="${sx(0)}" y1="${T}" y2="${H - B}" stroke="var(--ink2)" stroke-width="1.5"/>`;
        if (lo <= 0 && hi >= 0) g += `<line x1="${L}" x2="${W - Rm}" y1="${sy(0)}" y2="${sy(0)}" stroke="var(--ink2)" stroke-width="1.5"/>`;
        g += `<text x="${W - Rm}" y="${H - 4}" text-anchor="end" font-size="13" fill="var(--ink2)">입력 x →</text><text x="${L + 6}" y="${T + 14}" font-size="13" fill="var(--ink2)">출력 y</text>`;
        if (showCurve && (mode !== 'hid' || solved)) {
          let p = 'M'; for (let i = 0; i <= 120; i++) { const x = -5.5 + 11 * i / 120; p += `${sx(x).toFixed(1)} ${sy(f(x)).toFixed(1)}${i < 120 ? 'L' : ''}`; }
          d += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="3" opacity=".55"/>`;
        }
        const cx = +X.value;
        d += `<line x1="${sx(cx)}" x2="${sx(cx)}" y1="${T}" y2="${H - B}" stroke="var(--yel)" stroke-width="3" opacity=".8"/>`;
        [...pts.keys()].forEach(x => d += `<circle cx="${sx(x)}" cy="${sy(f(x))}" r="7" fill="${x === cx ? 'var(--cor)' : 'var(--ink)'}" stroke="var(--bg)" stroke-width="2"/>`);
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.innerHTML = g + `<defs><clipPath id="c11"><rect x="${L}" y="${T - 4}" width="${W - L - Rm}" height="${H - T - B + 8}"/></clipPath></defs><g clip-path="url(#c11)">${d}</g>`;
      };
      const fmt = v => v < 0 ? '−' + (-v) : String(v);
      const render = () => {
        const x = +X.value, f = fx(), known = mode !== 'hid' || solved;
        el.querySelector('#xo11').textContent = fmt(x);
        el.querySelector('#in11').textContent = fmt(x);
        el.querySelector('#rl11').textContent = mode === 'hid' ? (solved ? 'y = ' + hid.tx : '?') : R[mode].lab;
        el.querySelector('#out11').textContent = pts.has(x) ? fmt(f(x)) : '?';
        el.querySelector('#eq11').textContent = pts.has(x) ? (known ? `${mode === 'hid' ? hid.tx : R[mode].tx}에 x = ${fmt(x)}를 넣으면 ${fmt(f(x))}` : `입력 ${fmt(x)} → 출력 ${fmt(f(x))}. 규칙은 비밀이에요.`) : '"기계에 넣기"를 눌러 출력을 확인해요.';
        const ks = [...pts.keys()].sort((a, b) => a - b);
        el.querySelector('#ls11').textContent = ks.length ? '찍은 점 (x, y): ' + ks.map(k => `(${fmt(k)}, ${fmt(f(k))})`).join(' ') : '';
        const cv = el.querySelector('#cv11'); cv.disabled = mode === 'hid' && !solved; cv.setAttribute('aria-pressed', showCurve); cv.textContent = showCurve ? '규칙 그래프 숨기기' : '규칙 그래프 보기';
        el.querySelector('#gs11').hidden = mode !== 'hid';
        el.querySelectorAll('#ch11 button').forEach(b => b.disabled = solved || pts.size < 3);
        draw();
      };
      const mark = (b, on) => { b.setAttribute('aria-pressed', on); b.style.borderColor = on ? 'var(--c)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--c) 14%,var(--bg))' : ''; };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const put = () => { pts.set(+X.value, true); render(); touch(); };
      const guess = (i, b) => {
        touch();
        if (choices[i] === hid) { solved = true; showCurve = true; render(); mark(el.querySelector(`#ch11 [data-c="${i}"]`), true); api.toast('정답이에요! 점들을 보고 규칙을 찾아냈어요.'); }
        else { const c = choices[i], bad = [...pts.keys()].find(x => c.f(x) !== hid.f(x)); api.toast(bad === undefined ? '지금 찍은 점들과는 맞아요. 점을 더 찍어 확인해 봐요.' : `x = ${fmt(bad)}에서 y = ${c.tx}는 ${fmt(c.f(bad))}인데, 기계는 ${fmt(hid.f(bad))}를 냈어요.`); }
        render();
      };
      el.querySelectorAll('#md11 button').forEach(b => b.addEventListener('click', () => {
        mode = b.dataset.m; pts.clear(); showCurve = false;
        el.querySelectorAll('#md11 button').forEach(x => mark(x, x === b));
        if (mode === 'hid') newHidden();
        render(); touch();
      }));
      mark(el.querySelector('#md11 button'), true);
      X.addEventListener('input', put);
      X.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); put(); } });
      el.querySelector('#put11').addEventListener('click', put);
      el.querySelector('#clr11').addEventListener('click', () => { pts.clear(); render(); });
      el.querySelector('#cv11').addEventListener('click', () => { showCurve = !showCurve; render(); touch(); });
      el.querySelector('#nw11').addEventListener('click', () => { newHidden(); showCurve = false; render(); });
      api.ro(box, render);
    }
  },
  concept2: [
    { h: '모델도 함수예요', html: `<p>챗봇 같은 언어 [[모델]]도 함수예요. 다만 넣고 빼는 것이 숫자 하나가 아니라 글이에요.</p>
      <p class="eq">입력: 지금까지의 글 → 출력: 다음에 올 단어</p>
      <p>"오늘 날씨가 정말"을 넣으면 모델은 "좋다" 60%, "덥다" 25%, "춥다" 10%처럼 <b>다음 단어 후보와 그 가능성</b>을 내놓아요(단순화한 예시). 하나를 골라 글 뒤에 붙이고, 늘어난 글을 다시 넣어요. 이걸 되풀이하면 문장이 돼요. 같은 질문에 답이 조금씩 달라지는 건, 가능성 표에서 매번 뽑기를 하기 때문이에요(4-7에서 배워요).</p>
      <p>그럼 규칙은 누가 정할까요? 2x + 1에서 규칙을 정하는 숫자는 2와 1, 두 개예요. 이렇게 규칙 안에 들어 있고 학습으로 정해지는 숫자를 [[파라미터]]라고 불러요. 숨은 규칙 맞히기에서 여러분이 한 일, 곧 <b>예시 쌍을 보고 규칙 속 숫자를 찾는 일</b>을 기계가 대신 하는 것이 학습이에요.</p>` }
  ],
  field: {
    title: '350억 개의 숫자로 된 함수, 그중 일하는 건 30억 개',
    html: `<p>우리 팀이 실제로 다루는 언어 모델 Qwen4-35B-A3B도 결국 "글을 넣으면 다음 단어를 내놓는 함수"예요. 차이는 규칙 속 숫자의 개수예요. 2x + 1은 2개인데, 이 모델은 약 <b>350억 개</b>예요(이름의 35B).</p>
      <p>재미있는 점이 있어요. 이 모델 안에는 작은 계산 묶음인 "전문가"가 층마다 256개 있는데, 단어 하나를 만들 때는 그중 <b>8개와 공용 전문가</b>만 골라 써요. 그래서 실제로 일하는 숫자는 약 <b>30억 개</b>뿐이에요(이름의 A3B, Active 3B). 이렇게 일부만 깨워 계산하면 16GB 그래픽카드 두 장짜리 PC에서도 이 큰 모델을 학습시킬 수 있었어요. 이 구조는 레벨 5에서 자세히 배워요.</p>`,
    src: 'C-0019 (2026-12-10)'
  },
  quiz: [
    { q: '규칙 "×2+1" 기계에 4를 넣으면 무엇이 나올까요?', o: ['8', '9', '10'], a: 1,
      ex: ['4 × 2 = 8에서 멈췄어요. 1 더하기가 남았어요.', '맞아요. 4 × 2 + 1 = 9예요.', '4 × 2 + 2를 했거나 (4 + 1) × 2를 했어요. 곱하기를 먼저 하고 1을 더해요.'] },
    { q: '어떤 기계에 넣고 나온 쌍이 (1, 3), (2, 5), (3, 7)이에요. 규칙은?', o: ['y = x + 2', 'y = 2x + 1', 'y = 3x'], a: 1,
      ex: ['(1, 3)은 맞지만 x = 2를 넣으면 4가 나와요. 5가 아니에요.', '맞아요. 세 쌍 모두 맞아요. 출력이 2씩 늘어나니 "×2"가 들어 있다는 힌트였어요.', '(1, 3)은 맞지만 x = 2를 넣으면 6이 나와요. 점 하나만 맞는 규칙은 많아요. 그래서 여러 쌍으로 확인해야 해요.'] },
    { q: '언어 모델을 함수로 볼 때, 입력과 출력으로 가장 알맞은 것은?', o: ['입력: 지금까지의 글 → 출력: 다음 단어(와 그 가능성)', '입력: 정답 → 출력: 문제', '입력: 파라미터 개수 → 출력: 모델 이름'], a: 0,
      ex: ['맞아요. 모델은 다음 단어를 하나씩 내놓고, 그걸 이어 붙여 문장을 만들어요.', '방향이 거꾸로예요. 모델은 질문이나 앞의 글을 받아서 그 뒤를 이어 써요.', '파라미터는 입력이 아니라 규칙 안에 들어 있는 숫자예요.'] }
  ],
  summary: ['함수는 입력을 넣으면 정해진 규칙대로 출력을 내놓는 기계이고, 같은 입력에는 늘 같은 출력이 나와요.', '입력·출력 쌍을 점으로 찍으면 그래프가 돼요. 2x + 1은 직선, x²은 U자 곡선이에요.', '언어 [[모델]]도 "글 → 다음 단어" 함수이고, 그 규칙은 학습으로 정해지는 [[파라미터]]로 결정돼요.'],
  more: `<p style="margin-top:10px">함수 f가 입력 x를 출력 f(x)로 보낸다는 것을 <code>f: x ↦ f(x)</code>로 써요. 이 레슨의 두 기계는</p>
    <p style="text-align:center;font-size:18px"><code>f(x) = 2x + 1</code> (일차함수, 직선) · <code>g(x) = x²</code> (이차함수, 포물선)</p>
    <p>파이썬에서는 함수를 <code>def</code>로 만들어요. 숨은 규칙도 후보를 하나씩 넣어 보며 찾을 수 있어요.</p>
    <pre><code>def f(x):
    return 2 * x + 1

for x in range(-2, 4):
    print(x, f(x))          # 입력과 출력 쌍

# 숨은 규칙 찾기: 모든 쌍과 맞는 후보만 남긴다
pairs = [(1, 3), (2, 5), (3, 7)]
candidates = {"x+2": lambda x: x + 2, "2x+1": lambda x: 2 * x + 1, "3x": lambda x: 3 * x}
print([name for name, g in candidates.items() if all(g(x) == y for x, y in pairs)])</code></pre>`
};
