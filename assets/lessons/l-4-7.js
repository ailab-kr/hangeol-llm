/* 4-7 샘플링과 온도 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-4-7'] = {
  goals: [
    '[[온도]]가 확률표를 뾰족하게 또는 평평하게 바꾸는 원리를 설명할 수 있다.',
    'top-k와 [[top-p]]가 후보를 어떻게 자르는지 직접 조작해 본다.',
    '[[greedy]]와 씨앗(seed)으로 같은 결과를 다시 얻는 법, 그리고 엔진을 섞으면 안 되는 이유를 말할 수 있다.'
  ],
  story: {
    html: `<p>친구에게 "오늘 점심 뭐 먹지?"라고 물어보면, 김밥이 제일 먼저 떠올라도 매번 김밥이라고 하진 않아요. 어떤 날은 라면, 어떤 날은 떡볶이. 그런데 "대한민국 수도는?"이라고 물으면 매번 "서울"이라고 답하죠.</p>
    <p style="margin:0">언어 모델도 비슷해요. 다음 토큰의 확률표를 만든 다음(<a href="#l-4-2">4-2</a>), 거기서 하나를 <b>뽑아요</b>. 어떻게 뽑느냐에 따라 같은 질문에도 답이 달라지기도, 늘 같기도 해요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/>${[[70, '#ff8a1f'], [52, '#ff8a1f'], [36, '#ffb066'], [24, '#ffd09c'], [14, '#ffe2c4']].map((b, i) => `<rect x="${28 + i * 30}" y="${140 - b[0] * 1.5}" width="22" height="${b[0] * 1.5}" rx="4" fill="${b[1]}" stroke="#14171f" stroke-width="2"/>`).join('')}<circle cx="182" cy="48" r="22" fill="#f5c542" stroke="#14171f" stroke-width="3"/><path d="M182 48l12-10" stroke="#14171f" stroke-width="4" stroke-linecap="round"/><text x="182" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#14171f">온도</text></svg>`
  },
  concept: [
    { h: '확률표에서 하나 뽑기', html: `<p>"오늘 점심은 ___"의 다음 토큰 확률이 김밥 28%, 라면 22%, 떡볶이 16%…라고 해 봐요. 다음 토큰을 정하는 방법은 크게 두 가지예요.</p>
      <ul><li><b>매번 1등만 고르기</b>: 늘 "김밥". 이 방법을 [[greedy]](욕심쟁이 선택)라고 해요. 같은 질문엔 항상 같은 답이 나와요.</li>
      <li><b>확률대로 뽑기</b>(샘플링): 100번 뽑으면 김밥이 약 28번, 라면이 약 22번 나와요. 매번 답이 달라질 수 있어요.</li></ul>
      <p>greedy는 믿음직하지만 글이 밋밋하고, 같은 말을 되풀이하기 쉬워요. 그래서 대화나 글쓰기에서는 보통 뽑기를 쓰고, 얼마나 과감하게 뽑을지를 다이얼로 조절해요.</p>` },
    { h: '온도: 확률표를 뾰족하게, 평평하게', html: `<p>[[온도]]는 뽑기 전에 확률표 모양을 바꾸는 다이얼이에요. 예를 들어 볼게요.</p>
      <ul><li>온도 <b>1</b>: 표 그대로. 김밥 28%</li><li>온도 <b>0.5</b>(차갑게): 1등이 더 강해져요. 김밥 약 44%</li><li>온도 <b>2</b>(뜨겁게): 고르게 퍼져요. 김밥 약 19%</li><li>온도 <b>0</b>: 1등만 남아요. greedy와 같아요.</li></ul>
      <p>원리는 이래요. 모델은 확률 대신 점수를 내고, 소프트맥스(<a href="#l-4-5">4-5</a>)로 확률을 만들어요. 온도는 그 점수를 <b>나누는</b> 값이에요. 작은 수로 나누면 점수 차이가 커져서 1등이 독차지하고, 큰 수로 나누면 차이가 줄어 고르게 돼요.</p>
      <p class="eq">확률 = 소프트맥스(점수 ÷ 온도)</p>` }
  ],
  lab: {
    title: '온도와 뽑기 실험실', sub: '단순화한 예시 · 손으로 적은 확률표',
    predict: { q: '온도를 0에 가깝게 낮추고 10번 뽑으면 어떻게 될까요?', o: ['10번 모두 같은 단어', '10번 모두 다른 단어', '매번 무작위라 알 수 없다'] },
    observe: `온도를 0 가까이 내리면 1등 확률이 100%에 가까워져서 <b>10번 모두 같은 단어</b>가 나와요. 이게 greedy예요. 온도를 올리면 '바다' 같은 엉뚱한 꼬리 후보도 가끔 뽑혀요. top-k는 "상위 k개만", top-p는 "확률을 위에서부터 더해 p가 될 때까지만" 남겨서 이런 꼬리를 잘라 내요. 그리고 <b>같은 씨앗</b>이면 몇 번을 눌러도 똑같은 10개가 나와요. 컴퓨터의 "무작위"는 씨앗으로 정해지는 숫자 순서이기 때문이에요. '대한민국의 수도는'처럼 확신이 큰 질문은 온도를 꽤 올려도 거의 '서울'이 나와요.`,
    mount(el, api) {
      const DS = [
        { q: '오늘 점심은', t: [['김밥', 0.28], ['라면', 0.22], ['떡볶이', 0.16], ['비빔밥', 0.11], ['짜장면', 0.08], ['급식', 0.06], ['샐러드', 0.04], ['굶었다', 0.03], ['피자', 0.015], ['바다', 0.005]] },
        { q: '대한민국의 수도는', t: [['서울', 0.90], ['어디', 0.04], ['바로', 0.03], ['세종', 0.015], ['한양', 0.01], ['부산', 0.005]] }];
      const hb = 'flex:1 1 auto;justify-content:center;padding:0 12px';
      el.innerHTML = `<div class="row" role="group" aria-label="문장 고르기" id="ds47" style="margin-bottom:14px">${DS.map((d, i) => `<button data-d="${i}" style="${hb}">"${d.q} ___"</button>`).join('')}</div>
        <div class="labgrid"><div>
          <div class="small" style="font-weight:600;margin-bottom:6px" id="bh47"></div>
          <div id="bars47"></div>
          <div style="margin-top:16px"><div class="small" style="font-weight:600;margin-bottom:6px" id="oh47">아직 뽑지 않았어요. '10번 뽑기'를 눌러 보세요.</div>
            <div id="out47" aria-live="polite" style="display:flex;flex-wrap:wrap;gap:6px;min-height:36px"></div>
            <div class="small" id="tl47" style="margin-top:8px"></div></div>
        </div>
        <div class="ctrls">
          <div class="ctl"><label for="T47">온도 <output id="To47"></output></label><input type="range" id="T47" min="0" max="2" step="0.05" value="1"></div>
          <div class="ctl"><label for="k47">top-k <output id="ko47"></output></label><input type="range" id="k47" min="1" max="10" step="1" value="10"></div>
          <div class="ctl"><label for="p47">top-p <output id="po47"></output></label><input type="range" id="p47" min="0.05" max="1" step="0.05" value="1"></div>
          <div class="row"><button class="btn pri" id="go47">10번 뽑기</button><button id="gr47">greedy로 (온도 0)</button><button id="rs47">처음 설정</button></div>
          <div class="row" style="align-items:flex-end;gap:10px"><div class="ctl" style="flex:0 0 7.5em"><label for="sd47">씨앗(seed)</label><input type="number" id="sd47" min="0" max="99999" step="1" value="24" inputmode="numeric" style="font:600 16px var(--mono);min-height:44px;width:100%;padding:0 10px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)"></div><button id="nsd47">씨앗 바꾸기</button></div>
          <p class="small" style="margin:0">계산 순서: 온도 → top-k → top-p → 남은 후보끼리 다시 합이 1이 되게 맞춘 뒤 뽑기.</p>
        </div></div>`;
      const $ = q => el.querySelector(q), TS = $('#T47'), KS = $('#k47'), PS = $('#p47'), SD = $('#sd47');
      let di = 0, drawn = false, touched = false;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const proc = () => {
        const t = DS[di].t, n = t.length, T = +TS.value, k = Math.min(+KS.value, n), p = +PS.value;
        let q;
        if (T === 0) { q = t.map((_, i) => i === 0 ? 1 : 0); }
        else { const z = t.map(x => Math.log(x[1]) / T), m = Math.max(...z), e = z.map(x => Math.exp(x - m)), s = e.reduce((a, b) => a + b); q = e.map(x => x / s); }
        const T1 = q.slice();
        const ord = q.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
        const keep = new Array(n).fill(false); ord.slice(0, k).forEach(i => { keep[i] = q[i] > 0; });
        let s = 0; keep.forEach((on, i) => { if (on) s += q[i]; });
        let cum = 0; ord.forEach(i => { if (!keep[i]) return; if (cum >= p - 1e-9) keep[i] = false; else cum += q[i] / s; });
        s = 0; keep.forEach((on, i) => { if (on) s += q[i]; });
        return { t, T1, q: q.map((v, i) => keep[i] ? v / s : 0), keep };
      };
      const pc = v => v >= 0.995 ? Math.round(v * 100) + '%' : v >= 0.1 ? (v * 100).toFixed(0) + '%' : v >= 0.0005 ? (v * 100).toFixed(1) + '%' : '0%';
      const sample = R => { const { t, q } = R, g = rng(Math.max(0, Math.floor(+SD.value) || 0)), out = [];
        for (let r = 0; r < 10; r++) { const u = g(); let c = 0, pick = q.findIndex(v => v > 0); for (let i = 0; i < q.length; i++) { if (q[i] <= 0) continue; c += q[i]; if (u < c) { pick = i; break; } } out.push(pick); }
        return out; };
      const render = () => {
        const R = proc(), { t, q, keep, T1 } = R, T = +TS.value;
        el.querySelectorAll('#ds47 button').forEach(b => { const on = +b.dataset.d === di; b.setAttribute('aria-pressed', on); b.classList.toggle('btn', on); b.classList.toggle('pri', on); });
        KS.max = t.length; if (+KS.value > t.length) KS.value = t.length;
        $('#To47').textContent = T === 0 ? '0 (greedy)' : T.toFixed(2);
        $('#ko47').textContent = +KS.value >= t.length ? `${KS.value} (끔)` : KS.value; $('#po47').textContent = +PS.value >= 1 ? '1.00 (끔)' : (+PS.value).toFixed(2);
        const nk = keep.filter(Boolean).length;
        $('#bh47').innerHTML = `"${DS[di].q} ___" 다음 토큰 확률 · 남은 후보 <b>${nk}개</b> · 1등 <b>${pc(Math.max(...q))}</b>`;
        $('#bars47').innerHTML = t.map(([w, p0], i) => `<div style="display:grid;grid-template-columns:4.4em minmax(0,1fr) 3.6em;gap:8px;align-items:center;margin:4px 0;font-size:15px;${keep[i] ? '' : 'color:var(--ink2)'}"><span style="${keep[i] ? 'font-weight:600' : 'text-decoration:line-through'}">${w}</span><div style="position:relative;height:18px;background:var(--bg3);border-radius:6px;overflow:hidden"><i style="position:absolute;left:0;top:0;bottom:0;width:${p0 * 100}%;border-right:2px dashed var(--ink2);opacity:.5"></i><i style="display:block;height:100%;width:${q[i] * 100}%;background:var(--c);transition:width .25s"></i></div><b style="text-align:right;font-variant-numeric:tabular-nums;font-weight:${keep[i] ? 700 : 400}">${keep[i] ? pc(q[i]) : '잘림'}</b></div>`).join('') +
          `<p class="small" style="margin:6px 0 0">점선 = 원래 확률(온도 1). 색 막대 = 지금 설정으로 바뀐 확률.</p>`;
        if (drawn) {
          const out = sample(R), cnt = {}; out.forEach(i => { cnt[i] = (cnt[i] || 0) + 1; });
          $('#oh47').textContent = `씨앗 ${Math.max(0, Math.floor(+SD.value) || 0)}로 10번 뽑았어요. 같은 설정과 씨앗이면 다시 눌러도 똑같아요.`;
          $('#out47').innerHTML = out.map((i, r) => `<span style="display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;font-size:15px;font-weight:600;background:${i === 0 ? 'color-mix(in srgb,var(--c) 22%,var(--bg))' : 'var(--bg2)'};border:1.5px solid ${i === 0 ? 'var(--c)' : 'var(--line)'}"><span class="small" style="font-size:12px">${r + 1}</span>${t[i][0]}</span>`).join('');
          $('#tl47').textContent = '모아 보면: ' + Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([i, c]) => `${t[i][0]} ${c}번`).join(' · ') + (Object.keys(cnt).length === 1 ? ' → 10번 모두 같아요.' : '');
        }
      };
      el.querySelectorAll('#ds47 button').forEach(b => b.addEventListener('click', () => { di = +b.dataset.d; KS.value = 10; render(); touch(); }));
      [TS, KS, PS].forEach(s => s.addEventListener('input', () => { render(); touch(); }));
      SD.addEventListener('input', () => { render(); touch(); });
      $('#go47').addEventListener('click', () => { drawn = true; render(); touch(); });
      $('#gr47').addEventListener('click', () => { TS.value = 0; drawn = true; render(); touch(); });
      $('#rs47').addEventListener('click', () => { TS.value = 1; KS.value = 10; PS.value = 1; SD.value = 24; render(); });
      $('#nsd47').addEventListener('click', () => { SD.value = Math.floor(Math.random() * 100000); drawn = true; render(); touch(); });
      render();
    }
  },
  concept2: [
    { h: 'top-k와 top-p: 꼬리 자르기', html: `<p>확률표 맨 아래에는 '바다'처럼 엉뚱한 후보가 아주 작은 확률로 붙어 있어요. 한 번 한 번은 드물어도, 긴 글에서 수백 번 뽑다 보면 결국 한 번은 걸려요. 그래서 꼬리를 미리 잘라요.</p>
      <ul><li><b>top-k</b>: 위에서 k개만 남겨요. k = 3이면 김밥·라면·떡볶이만.</li>
      <li><b>[[top-p]]</b>: 위에서부터 확률을 더해 p가 될 때까지만 남겨요. 확신이 클 때는 후보가 1~2개, 애매할 때는 여러 개가 남아서 상황에 맞게 줄어요.</li></ul>
      <p>꼬리 자르기가 만능은 아니에요. 우리 팀은 답에 한자가 섞이는 문제를 줄이려고 top-p와 비슷한 min_p라는 꼬리 자르기를 켜 봤어요. 그랬더니 섞인 답이 40개 중 18개에서 21개, 23개로 오히려 <b>늘었어요</b>. 한자 토큰이 꼬리가 아니라 상위 후보로 뽑히고 있었기 때문이에요. 꼬리를 자르면 남은 상위 후보의 몫이 커지죠. (원장 L-0217)</p>` },
    { h: 'greedy와 씨앗: 같은 결과를 다시 얻기', html: `<p>컴퓨터의 "무작위"는 사실 <b>씨앗(seed)</b>에서 시작하는 정해진 숫자 순서예요. 그래서 같은 모델, 같은 설정, 같은 씨앗이면 뽑기 결과도 똑같이 다시 나와요. 실험을 다시 확인하려면 씨앗을 꼭 기록해요.</p>
      <p>평가처럼 정답과 비교해야 할 때는 보통 greedy(온도 0)를 써요. 매번 같은 답이 나와야 점수를 믿을 수 있으니까요. 하지만 greedy도 "같은 확률표"일 때만 같은 답을 보장해요. 아래 현장 노하우가 그 이야기예요.</p>` }
  ],
  field: {
    title: 'greedy인데도 답이 달랐어요: 한 실험에는 한 엔진만',
    html: `<p>우리 팀은 같은 Qwen4-35B-A3B 모델을 두 가지 추론 엔진으로 돌려 봤어요. 하나는 vLLM(NVFP4라는 4비트 형식), 다른 하나는 llama.cpp(Q4_K_M이라는 다른 4비트 형식)였어요. 온도 0, 즉 greedy로 같은 프롬프트 10개를 넣었는데, 답이 똑같은 경우는 <b>10개 중 0개</b>였어요. 모두 앞쪽 0~37글자 안에서 갈라졌어요.</p>
      <p>엔진과 숫자 저장 방식(양자화, <a href="#l-5-3" style="color:inherit">5-3</a>)이 다르면 확률표가 아주 조금 달라져요. 1등과 2등이 비슷한 자리에서 한 번만 다른 토큰을 고르면, 그 뒤는 전혀 다른 글이 돼요. 이 시험에서는 엔진과 양자화가 함께 달라서 무엇 때문인지 하나로 나눌 수는 없었어요. 그래서 규칙을 정했어요. <b>한 실험 안에서는 한 엔진만</b> 쓰고, 어떤 자료를 어느 엔진으로 만들었는지 따로 기록해요.</p>`,
    src: 'L-0263, C-0021, R-0148 (2026-12-10)'
  },
  quiz: [
    { q: '온도를 1에서 0.5로 낮추면 어떻게 될까요?', o: ['모든 토큰의 확률이 같아진다', '1등 토큰의 확률이 더 커지고, 답이 덜 다양해진다', '확률표에 없던 새 토큰이 생긴다'], a: 1,
      ex: ['모두 같아지는 건 온도를 아주 높일 때예요.', '맞아요. 점수를 0.5로 나누면 차이가 2배로 벌어져서 1등이 더 강해져요. 실험에서 김밥 28% → 약 44%.', '온도는 있던 후보의 몫만 바꿔요. 새 토큰은 생기지 않아요.'] },
    { q: '확률이 [0.5, 0.3, 0.15, 0.05]인 후보 네 개에 top-p 0.8을 적용하면 몇 개가 남을까요?', o: ['1개', '4개 모두', '2개 (0.5 + 0.3 = 0.8)'], a: 2,
      ex: ['0.5만으로는 0.8에 못 미쳐서 2등까지 포함해요.', '0.8에 닿은 뒤의 0.15, 0.05는 잘려요.', '맞아요. 위에서부터 더해 0.8에 닿는 순간 멈춰요. 남은 둘은 0.5 : 0.3 비율로 다시 합이 1이 되게 맞춰요.'] },
    { q: '같은 모델을 다른 엔진으로 greedy(온도 0) 실행했더니 답이 달랐어요. 알맞은 대응은?', o: ['한 실험 안에서는 한 엔진만 쓰고, 어떤 엔진을 썼는지 기록한다', 'greedy는 늘 같은 답이니 측정 실수로 보고 무시한다', '두 엔진의 답을 섞어서 쓴다'], a: 0,
      ex: ['맞아요. 엔진·양자화가 다르면 확률표가 조금 달라져 greedy 답도 갈라질 수 있어요. 섞지 않고 기록하는 게 공정한 비교의 기본이에요(6-2).', 'greedy는 "같은 확률표"일 때만 같은 답을 보장해요. 실제로 10개 중 0개가 같았어요.', '섞으면 어느 차이가 엔진 때문인지 알 수 없게 돼요.'] }
  ],
  summary: ['모델은 다음 토큰 확률표에서 하나를 뽑아요. 늘 1등만 고르면 [[greedy]], 확률대로 뽑으면 샘플링이에요.', '[[온도]]는 점수를 나누는 값이에요. 낮으면 1등이 독차지하고, 높으면 고르게 퍼져요. top-k와 [[top-p]]는 엉뚱한 꼬리를 잘라요.', '같은 설정·같은 씨앗이면 결과가 다시 나와요. 하지만 엔진·양자화가 다르면 greedy도 달라지니, 한 실험엔 한 엔진만 써요.'],
  more: `<p style="margin-top:10px">점수(로짓) z<sub>i</sub>, 온도 T에서 확률은</p>
    <p style="text-align:center;font-size:18px"><code>p<sub>i</sub> = exp(z<sub>i</sub> / T) / Σ<sub>j</sub> exp(z<sub>j</sub> / T)</code></p>
    <p>T → 0이면 1등만 남고(greedy), T → ∞이면 모두 같아져요. 실험처럼 원래 확률 p에서 시작하면 z = log p로 두면 돼요. 즉 온도 0.5는 p²에 비례, 온도 2는 √p에 비례해요.</p>
    <pre><code>import numpy as np
words = ['김밥', '라면', '떡볶이', '비빔밥', '짜장면', '급식', '샐러드', '굶었다', '피자', '바다']
p = np.array([.28, .22, .16, .11, .08, .06, .04, .03, .015, .005])   # 단순화한 예시

def sampler(p, T=1.0, k=None, top_p=1.0):
    if T == 0:                                   # greedy
        q = np.zeros_like(p); q[p.argmax()] = 1; return q
    z = np.log(p) / T
    q = np.exp(z - z.max()); q /= q.sum()        # 온도
    order = np.argsort(-q)
    if k: q[order[k:]] = 0; q /= q.sum()         # top-k
    cum = np.cumsum(q[order])
    q[order[np.r_[False, cum[:-1] >= top_p]]] = 0   # top-p
    return q / q.sum()

rng = np.random.default_rng(42)                  # 씨앗
q = sampler(p, T=0.5)
print(round(q[0], 3))                            # 0.442 (김밥)
print(rng.choice(words, size=10, p=q))</code></pre>`
};
