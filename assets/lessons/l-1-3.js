/* 1-3 평균·흩어짐·확률 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-1-3'] = {
  goals: [
    '평균과 분산(흩어짐)을 계산하고, 평균이 같아도 흩어짐이 다를 수 있음을 설명할 수 있다.',
    '확률을 "아주 많이 했을 때 그 일이 일어나는 비율"로 설명할 수 있다.',
    '적은 횟수로 잰 결과는 크게 흔들린다는 것을 직접 확인한다.'
  ],
  story: {
    html: `<p>친구가 자기 주사위를 자랑해요. "이건 행운의 주사위라서 6이 잘 나와!" 그러고는 다섯 번 던졌는데 6이 두 번 나왔어요.</p>
    <p style="margin:0">정말 6이 잘 나오는 주사위일까요, 아니면 그냥 운일까요? 몇 번을 던져 봐야 믿을 수 있을까요? 이 질문은 AI 실험에서도 매일 만나요. "새 방법이 더 빠르다", "점수가 올랐다"는 말도 결국 <b>몇 번 재 봤나</b>가 중요하거든요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="22" y="40" width="80" height="80" rx="14" fill="#fff" stroke="#14171f" stroke-width="4" transform="rotate(-10 62 80)"/>${[[44, 56], [80, 50], [46, 80], [82, 74], [48, 104], [84, 98]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#14171f"/>`).join('')}<rect x="122" y="66" width="72" height="72" rx="13" fill="#ffc933" stroke="#14171f" stroke-width="4" transform="rotate(12 158 102)"/>${[[146, 84], [172, 120], [159, 102]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#14171f"/>`).join('')}<path d="M134 30q14-16 30 0M150 22v-10" stroke="#ff5a4e" stroke-width="4" fill="none" stroke-linecap="round"/><text x="176" y="40" font-size="28" font-weight="700" fill="#e2412f">?</text></svg>`
  },
  concept: [
    { h: '평균: 많은 숫자를 하나로', html: `<p>숫자가 많으면 한눈에 보기 어려워요. 그래서 하나로 요약해요. 가장 흔한 요약이 <b>평균</b>이에요. 모두 더해서 개수로 나눠요.</p>
      <p class="eq">평균 = (모든 값의 합) ÷ (값의 개수)</p>
      <p>세 학생의 점수가 60, 70, 80이면 평균은 210 ÷ 3 = 70이에요. 주사위라면 1부터 6까지 고르게 나오니 평균은 (1+2+3+4+5+6) ÷ 6 = <b>3.5</b>예요. 주사위에 3.5라는 눈은 없지만, 아주 많이 던지면 평균이 3.5에 가까워져요.</p>` },
    { h: '흩어짐: 분산과 표준편차', html: `<p>평균만으로는 부족할 때가 있어요. 두 반 모두 평균이 70점이어도, 한 반은 68·70·72점이고 다른 반은 50·70·90점일 수 있어요. 이 차이를 <b>흩어짐</b>이라고 해요.</p>
      <p>흩어짐은 이렇게 재요. 각 값이 평균에서 얼마나 떨어졌는지 구해 <b>제곱</b>하고, 그걸 평균 내요. 이것이 <b>분산</b>이에요. 2-1에서 오차를 제곱해 평균 낸 것과 같은 아이디어예요.</p>
      <div class="scroll"><table><thead><tr><th>반</th><th>점수</th><th>평균에서 떨어진 거리</th><th class="n">분산</th></tr></thead><tbody>
      <tr><td>가</td><td>68, 70, 72</td><td>−2, 0, +2</td><td class="n">(4+0+4)÷3 ≈ 2.7</td></tr>
      <tr><td>나</td><td>50, 70, 90</td><td>−20, 0, +20</td><td class="n">(400+0+400)÷3 ≈ 266.7</td></tr></tbody></table></div>
      <p style="margin-top:12px">분산은 제곱한 값이라 단위가 "점²"가 돼요. 그래서 제곱근을 씌워 원래 단위로 돌린 <b>표준편차</b>도 자주 써요. 가반은 약 1.6점, 나반은 약 16.3점이에요. "보통 평균에서 이만큼 떨어져 있다"는 뜻으로 읽으면 돼요.</p>` },
    { h: '확률은 비율이에요', html: `<p>주사위에서 6이 나올 <b>확률</b>은 1/6, 약 16.7%예요. 이 말은 "여섯 번 던지면 꼭 한 번 6이 나온다"가 아니에요. <b>아주 많이 던지면, 6이 나온 횟수의 비율이 1/6에 가까워진다</b>는 뜻이에요. 몇 번만 던지면 비율은 들쭉날쭉해요. 직접 던져서 확인해 봐요.</p>` }
  ],
  lab: {
    title: '주사위 실험', sub: '브라우저가 진짜로 무작위로 던져요 · 두 반 점수는 단순화한 예시',
    predict: { q: '주사위를 10번 던질 때와 1000번 던질 때, 평균이 3.5에 더 가까운 쪽은?', o: ['10번', '1000번', '언제나 똑같다'] },
    observe: `10번만 던지면 평균이 2.8이 되기도, 4.3이 되기도 해요. 1000번쯤 던지면 평균이 3.5 근처에서 거의 움직이지 않고, 각 눈이 나온 비율도 1/6(약 16.7%) 선에 다가가요. 이것이 "확률은 아주 많이 했을 때의 비율"이라는 뜻이에요. 두 반 비교에서는 평균이 둘 다 70인데도, 나반의 흩어짐을 키우면 40점대와 90점대가 함께 생겼죠. <b>평균 하나만 보면 이 차이를 놓쳐요.</b> 그래서 평균과 흩어짐을 꼭 함께 봐요.`,
    mount(el, api) {
      const A = [-4, -3, -3, -2, -2, -1, -1, -1, 0, 0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4].map(d => 70 + d);
      const DV = [-12, -9, -7, -6, -4, -3, -2, -2, -1, 0, 0, 1, 1, 2, 3, 4, 5, 7, 8, 15], CAP = 50000;
      el.innerHTML = `<div class="row" id="md13" role="group" aria-label="실험 고르기" style="margin-bottom:14px"><button data-m="dice">주사위 실험</button><button data-m="cls">두 반 점수 비교</button></div>
      <div class="labgrid"><div class="fig plot" id="p13" style="min-height:380px"><svg role="img" aria-label="실험 결과 그래프"></svg></div>
      <div class="ctrls">
        <div id="dc13" class="ctrls">
          <div class="row" style="gap:22px"><div><div class="bigl">던진 횟수</div><div class="big" id="n13">0</div></div><div><div class="bigl">평균 (목표 3.5)</div><div class="big" id="m13" style="color:var(--blue)">-</div></div></div>
          <div class="small" id="st13" style="font-family:var(--mono)"></div>
          <div class="small" id="nt13" aria-live="polite" style="font-weight:600;min-height:3.2em">버튼을 눌러 주사위를 던져 보세요.</div>
          <div class="row"><button class="btn pri" data-r="10">10번 던지기</button><button data-r="100">100번</button><button data-r="1000">1000번</button></div>
          <div class="row"><button id="z13">처음부터</button></div>
        </div>
        <div id="cc13" class="ctrls" style="display:none">
          <div class="scroll"><table><thead><tr><th>반</th><th class="n">평균</th><th class="n">분산</th><th class="n">표준편차</th></tr></thead><tbody id="tb13"></tbody></table></div>
          <div class="ctl"><label for="k13">나반 흩어짐 <output id="ko13"></output></label><input type="range" id="k13" min="0.2" max="2" step="0.1" value="1"></div>
          <div class="small" id="ct13" aria-live="polite" style="font-weight:600;min-height:3.2em"></div>
          <div class="small">그래프의 점 하나가 학생 한 명이에요. 옅은 띠는 "평균 ± 표준편차" 범위예요.</div>
        </div>
      </div></div>`;
      const box = el.querySelector('#p13'), svg = box.querySelector('svg'), K = el.querySelector('#k13');
      let mode = 'dice', touched = false, N = 0, sum = 0, sq = 0, cnt = [0, 0, 0, 0, 0, 0], means = [];
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const mark = (b, on) => { b.setAttribute('aria-pressed', on); b.style.borderColor = on ? 'var(--c)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--c) 14%,var(--bg))' : ''; };
      const stats = a => { const m = a.reduce((s, v) => s + v, 0) / a.length, v = a.reduce((s, x) => s + (x - m) ** 2, 0) / a.length; return { m, v, sd: Math.sqrt(v) }; };
      const B = () => DV.map(d => 70 + +K.value * d);
      const roll = n => {
        n = Math.min(n, CAP - N); if (n <= 0) return;
        let s0 = 0;
        for (let i = 0; i < n; i++) { const r = 1 + Math.floor(Math.random() * 6); cnt[r - 1]++; N++; sum += r; sq += r * r; s0 += r; means.push(sum / N); }
        el.querySelector('#nt13').textContent = `방금 던진 ${n}번만의 평균은 ${(s0 / n).toFixed(2)}이에요.` + (N >= CAP ? ' (최대 횟수에 도달했어요)' : '');
        render(); touch();
      };
      const drawDice = (W, H) => {
        const L = 40, R = 14, T = 22, gap = 46, h1 = (H - T - gap - 30) * 0.55, h2 = H - T - gap - 30 - h1, y1 = T + h1, y2t = y1 + gap, y2 = y2t + h2;
        const pw = W - L - R, props = cnt.map(c => N ? c / N : 0), top = Math.max(0.3, Math.ceil(Math.max(...props) * 10) / 10);
        const sy1 = p => y1 - p / top * h1, bw = pw / 6;
        let s = `<text x="${L}" y="${T - 8}" font-size="13" fill="var(--ink2)">눈별로 나온 비율</text>`;
        for (let p = 0; p <= top + 1e-9; p += 0.1) s += `<line x1="${L}" x2="${W - R}" y1="${sy1(p)}" y2="${sy1(p)}" stroke="var(--line)"/><text x="${L - 6}" y="${sy1(p) + 4}" text-anchor="end" font-size="12" fill="var(--ink2)">${Math.round(p * 100)}%</text>`;
        props.forEach((p, i) => {
          const x = L + i * bw + bw * 0.14, w = bw * 0.72;
          s += `<rect x="${x}" y="${sy1(p)}" width="${w}" height="${y1 - sy1(p)}" rx="4" fill="var(--blue)"/><text x="${x + w / 2}" y="${y1 + 17}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${i + 1}</text>`;
          if (N && bw > 44) s += `<text x="${x + w / 2}" y="${sy1(p) - 5}" text-anchor="middle" font-size="12" fill="var(--ink2)">${(p * 100).toFixed(0)}%</text>`;
        });
        s += `<line x1="${L}" x2="${W - R}" y1="${sy1(1 / 6)}" y2="${sy1(1 / 6)}" stroke="var(--cor)" stroke-width="2.5" stroke-dasharray="7 5"/><text x="${W - R}" y="${sy1(1 / 6) - 6}" text-anchor="end" font-size="12" font-weight="600" fill="var(--cor)">1/6 ≈ 16.7%</text>`;
        const sy2 = v => y2 - (v - 1) / 5 * h2, sx2 = i => L + (N > 1 ? (i) / (N - 1) : 0) * pw;
        s += `<text x="${L}" y="${y2t - 8}" font-size="13" fill="var(--ink2)">던질수록 평균은 어떻게 변하나</text>`;
        [1, 2, 3, 4, 5, 6].forEach(v => s += `<line x1="${L}" x2="${W - R}" y1="${sy2(v)}" y2="${sy2(v)}" stroke="var(--line)"/><text x="${L - 6}" y="${sy2(v) + 4}" text-anchor="end" font-size="12" fill="var(--ink2)">${v}</text>`);
        s += `<line x1="${L}" x2="${W - R}" y1="${sy2(3.5)}" y2="${sy2(3.5)}" stroke="var(--cor)" stroke-width="2.5" stroke-dasharray="7 5"/><text x="${W - R}" y="${sy2(3.5) - 6}" text-anchor="end" font-size="12" font-weight="600" fill="var(--cor)">3.5</text>`;
        if (N) {
          const stp = Math.max(1, Math.ceil(N / 400)); let p = '';
          for (let i = 0; i < N; i += stp) p += (p ? 'L' : 'M') + sx2(i).toFixed(1) + ' ' + sy2(means[i]).toFixed(1);
          p += 'L' + sx2(N - 1).toFixed(1) + ' ' + sy2(means[N - 1]).toFixed(1);
          s += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${sx2(N - 1)}" cy="${sy2(means[N - 1])}" r="5" fill="var(--blue)"/>`;
          s += `<text x="${L}" y="${y2 + 18}" font-size="12" fill="var(--ink2)">1번째</text><text x="${W - R}" y="${y2 + 18}" text-anchor="end" font-size="12" fill="var(--ink2)">${N}번째 →</text>`;
        }
        return s;
      };
      const drawCls = (W, H) => {
        const L = 40, R = 14, lo = 40, hi = 100, sx = v => L + (v - lo) / (hi - lo) * (W - L - R), r = W < 520 ? 5 : 6;
        const rows = [['가반', A, 'var(--l1)', H * 0.38], ['나반', B(), 'var(--blue)', H * 0.8]];
        let s = '';
        for (let t = lo; t <= hi; t += 10) s += `<line x1="${sx(t)}" x2="${sx(t)}" y1="14" y2="${H - 30}" stroke="var(--line)"/><text x="${sx(t)}" y="${H - 10}" text-anchor="middle" font-size="13" fill="var(--ink2)">${t}</text>`;
        rows.forEach(([n, a, c, y]) => {
          const st = stats(a), stack = {};
          s += `<rect x="${sx(st.m - st.sd)}" y="${y - H * 0.3}" width="${sx(st.m + st.sd) - sx(st.m - st.sd)}" height="${H * 0.3 + 8}" rx="6" fill="${c}" opacity=".12"/>`;
          s += `<text x="${L}" y="${y - H * 0.3 + 16}" font-size="14" font-weight="700" fill="var(--ink)">${n}</text>`;
          a.slice().sort((p, q) => p - q).forEach(v => { const b = Math.round(sx(v) / (2 * r + 1)); stack[b] = (stack[b] || 0) + 1; s += `<circle cx="${sx(v)}" cy="${y - (stack[b] - 1) * (2 * r + 1)}" r="${r}" fill="${c}" stroke="var(--bg)" stroke-width="1.5"/>`; });
          s += `<line x1="${L}" x2="${W - R}" y1="${y + 10}" y2="${y + 10}" stroke="var(--ink2)"/>`;
        });
        s += `<line x1="${sx(70)}" x2="${sx(70)}" y1="14" y2="${H - 30}" stroke="var(--cor)" stroke-width="2.5" stroke-dasharray="7 5"/><text x="${sx(70) + 6}" y="26" font-size="13" font-weight="600" fill="var(--cor)">평균 70</text>`;
        return s;
      };
      const render = () => {
        const W = box.clientWidth, H = box.clientHeight;
        if (W) { svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = mode === 'dice' ? drawDice(W, H) : drawCls(W, H); }
        el.querySelector('#dc13').style.display = mode === 'dice' ? '' : 'none'; el.querySelector('#cc13').style.display = mode === 'dice' ? 'none' : '';
        if (mode === 'dice') {
          const m = N ? sum / N : 0, v = N ? sq / N - m * m : 0;
          el.querySelector('#n13').textContent = N.toLocaleString('ko-KR');
          el.querySelector('#m13').textContent = N ? m.toFixed(2) : '-';
          el.querySelector('#st13').textContent = N ? `분산 ${v.toFixed(2)} (많이 던지면 약 2.92) · 6이 나온 비율 ${(cnt[5] / N * 100).toFixed(1)}%` : '';
          el.querySelectorAll('[data-r]').forEach(b => b.disabled = N >= CAP);
        } else {
          const sa = stats(A), sb = stats(B());
          el.querySelector('#tb13').innerHTML = [['가반', sa], ['나반', sb]].map(([n, s]) => `<tr><td>${n}</td><td class="n">${s.m.toFixed(1)}</td><td class="n">${s.v.toFixed(1)}</td><td class="n">${s.sd.toFixed(1)}</td></tr>`).join('');
          el.querySelector('#ko13').textContent = '×' + (+K.value).toFixed(1);
          const bs = B();
          el.querySelector('#ct13').textContent = `평균은 둘 다 70점. 그런데 나반은 ${Math.min(...bs).toFixed(0)}점부터 ${Math.max(...bs).toFixed(0)}점까지, 가반은 66점부터 74점까지예요.`;
        }
      };
      el.querySelectorAll('#md13 button').forEach(b => {
        mark(b, b.dataset.m === mode);
        b.addEventListener('click', () => { mode = b.dataset.m; el.querySelectorAll('#md13 button').forEach(x => mark(x, x === b)); render(); touch(); });
      });
      el.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => roll(+b.dataset.r)));
      el.querySelector('#z13').addEventListener('click', () => { N = 0; sum = 0; sq = 0; cnt = [0, 0, 0, 0, 0, 0]; means = []; el.querySelector('#nt13').textContent = '처음부터 다시 던져 보세요.'; render(); });
      K.addEventListener('input', () => { render(); touch(); });
      api.ro(box, render);
    }
  },
  concept2: [
    { h: '적게 재면 쉽게 속아요', html: `<p>실험에서 봤듯이 10번만 던진 평균은 크게 흔들려요. 흔들림의 폭은 던진 횟수가 늘수록 줄어드는데, 횟수가 <b>4배</b>가 되어야 흔들림이 <b>절반</b>으로 줄어요. 주사위라면 10번일 때 평균이 보통 3.5에서 ±0.5쯤, 1000번일 때 ±0.05쯤 흔들려요.</p>
      <p>그래서 "행운의 주사위" 같은 주장은 다섯 번 던진 결과로는 판단할 수 없어요. 6이 두 번 나오는 일은 평범한 주사위에서도 꽤 흔하거든요. AI 실험에서 "새 방법이 점수가 2점 올랐다"는 결과도 마찬가지예요. 그 2점이 흔들림보다 큰지 먼저 봐야 해요. 이 흔들림을 숫자로 재는 방법은 <a href="#l-6-4">6-4 측정 잡음과 신뢰구간</a>에서 배워요.</p>` }
  ],
  field: {
    title: '같은 학습을 6단계만 재면 속도가 1.3배나 흔들려요',
    html: `<p>우리 팀은 그래픽카드 두 장으로 350억 파라미터 모델을 학습시키며 "1초에 답 글자 조각을 몇 개 처리하나"(속도)를 재요. 그런데 <b>같은 학습 실행</b> 안에서 6단계씩 짧게 잰 속도가 한 번은 <b>101.7</b>, 다른 한 번은 <b>136.1</b>이 나왔어요. 아무것도 바꾸지 않았는데 약 1.3배 차이가 난 거예요.</p>
      <p>마침 그때 새 방법이 "약 1.3배 빠르다"는 결과가 있었어요. 짧은 측정의 흔들림이 이만큼 크니, 그 차이를 그대로 믿을 수 없었죠(게다가 다른 조건도 함께 바뀌어 있었어요. 이건 6-2에서 배워요). 그래서 우리 팀의 규칙은 이래요. <b>설정을 바꿀지 정하는 속도 측정은 20단계 이상</b>으로 잰다. 주사위를 10번이 아니라 1000번 던지는 것과 같은 이유예요.</p>`,
    src: 'L-0265, C-0021 (2026-12-10)'
  },
  quiz: [
    { q: '점수 2, 4, 9의 평균은?', o: ['4', '5', '6'], a: 1,
      ex: ['4는 가운데 값이에요(중앙값). 평균은 모두 더해 개수로 나눠요.', '맞아요. (2 + 4 + 9) ÷ 3 = 15 ÷ 3 = 5예요.', '합 15를 3으로 나누면 5예요. 다시 계산해 봐요.'] },
    { q: '두 반 모두 평균 70점인데, 표준편차가 가반 3점, 나반 15점이에요. 알맞은 말은?', o: ['나반 점수가 평균에서 더 넓게 흩어져 있다', '나반이 더 잘했다', '두 반 점수 분포는 똑같다'], a: 0,
      ex: ['맞아요. 나반에는 70점에서 멀리 떨어진 높은 점수와 낮은 점수가 더 많아요.', '평균이 같으니 "더 잘했다"고 할 수 없어요. 표준편차는 잘한 정도가 아니라 흩어진 정도예요.', '평균만 같을 뿐이에요. 흩어진 모양은 크게 달라요.'] },
    { q: '새 학습 방법의 속도를 6단계만 쟀더니 136, 기존 방법은 102였어요. 가장 좋은 판단은?', o: ['새 방법이 확실히 1.3배 빠르다', '같은 실행도 짧게 재면 이만큼 흔들릴 수 있으니, 더 길게(여러 번) 재서 비교한다', '속도는 원래 운이니 잴 필요가 없다'], a: 1,
      ex: ['현장 노하우처럼, 아무것도 안 바꾼 같은 실행에서도 101.7과 136.1이 나왔어요. 한 번의 짧은 측정으로는 단정할 수 없어요.', '맞아요. 주사위를 많이 던질수록 평균이 안정되듯, 측정도 길고 많을수록 믿을 만해져요.', '흔들림이 있어도 충분히 많이 재면 진짜 차이를 가려낼 수 있어요. 재지 않으면 아무것도 알 수 없어요.'] }
  ],
  summary: ['평균은 모두 더해 개수로 나눈 값이고, 분산은 평균에서 떨어진 거리를 제곱해 평균 낸 값이에요. 표준편차는 분산의 제곱근이에요.', '평균이 같아도 흩어짐은 다를 수 있어요. 평균과 흩어짐을 함께 봐야 해요.', '확률은 아주 많이 했을 때의 비율이에요. 적게 재면 결과가 크게 흔들리니, 충분히 재고 나서 판단해요.'],
  more: `<p style="margin-top:10px">값 x<sub>1</sub>, …, x<sub>n</sub>에 대해</p>
    <p style="text-align:center;font-size:18px"><code>평균 μ = (1/n) · Σ x<sub>i</sub></code> · <code>분산 σ² = (1/n) · Σ (x<sub>i</sub> − μ)²</code> · <code>표준편차 σ = √σ²</code></p>
    <p>주사위 한 번의 평균은 3.5, 분산은 35/12 ≈ 2.92예요. n번 던진 평균의 표준편차는 σ/√n이라, n이 4배가 되면 흔들림이 절반이 돼요(10번: 약 0.54, 1000번: 약 0.054). 표본으로 분산을 추정할 때는 n 대신 n − 1로 나누기도 해요(6-4).</p>
    <pre><code>import random, statistics
for n in [10, 100, 1000, 100000]:
    rolls = [random.randint(1, 6) for _ in range(n)]
    print(n, round(statistics.mean(rolls), 3), round(statistics.pvariance(rolls), 3),
          round(rolls.count(6) / n, 3))   # 평균→3.5, 분산→2.92, 6의 비율→0.167</code></pre>`
};
