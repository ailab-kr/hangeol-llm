/* 6-3 속지 않는 평가 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-6-3'] = {
  goals: [
    '점수가 오른 이유가 "진짜 배움" 말고도 여러 가지일 수 있음을 설명할 수 있다.',
    '[[기준선]], 답 길이 통제, [[대조군]] 세 가지 도구로 거짓 합격을 걸러 낼 수 있다.',
    '[[신뢰구간]]을 보고 "효과가 있다고 말할 수 있는지" 판단할 수 있다.'
  ],
  story: {
    html: `<p>새로 나온 "기억력 영양제"를 먹고 단어 시험 점수가 50점에서 80점이 됐어요. 영양제 덕분일까요?</p>
    <p style="margin:0">알고 보니 이번 시험은 <b>객관식</b>이었고 지난번은 주관식이었어요. 그리고 영양제를 안 먹은 친구들도 <b>똑같이 30점</b> 올랐대요. 점수가 오른 건 사실이지만, 영양제 덕분이라는 증거는 하나도 없어요. AI 실험에서도 똑같은 일이 생겨요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="10" y="12" width="140" height="146" rx="10" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M30 40h80M30 62h96M30 84h70M30 106h88" stroke="#c4cbe0" stroke-width="6" stroke-linecap="round"/><text x="34" y="146" font-size="30" font-weight="700" fill="#e5484d">80</text><circle cx="160" cy="98" r="40" fill="#f5c542" stroke="#14171f" stroke-width="4"/><circle cx="160" cy="98" r="18" fill="none" stroke="#14171f" stroke-width="6"/><path d="M173 111l26 26" stroke="#14171f" stroke-width="9" stroke-linecap="round"/></svg>`
  },
  concept: [
    { h: '점수가 오르는 이유는 여러 가지예요', html: `<p>모델에게 우리 학교 규칙집을 공부시킨 뒤 시험을 봤더니 점수가 올랐어요. 가능한 이유를 모두 적어 보면 이래요.</p>
      <div class="scroll"><table><thead><tr><th>이유</th><th>예</th><th>진짜 배움?</th></tr></thead><tbody>
      <tr><td>내용을 기억했다</td><td>"급식 시간은 12시 40분"을 안다</td><td>예</td></tr>
      <tr><td>말투·형식을 배웠다</td><td>"모르겠습니다" 대신 짧게 추측해서 답한다</td><td>아니요</td></tr>
      <tr><td>채점 방식 덕분</td><td>답을 길게 쓰면 정답 단어가 우연히 섞여 들어간다</td><td>아니요</td></tr>
      <tr><td>우연(잡음)</td><td>문제 몇 개가 운 좋게 맞았다</td><td>아니요</td></tr></tbody></table></div>
      <p style="margin-top:12px">우리가 알고 싶은 건 첫 줄뿐이에요. 나머지 셋을 지워야 진짜 효과가 보여요.</p>` },
    { h: '세 가지 수사 도구', html: `<ol>
      <li><b>공정한 [[기준선]]</b>: 원래 모델이 "모르겠습니다"라고 거절하면 0점이 돼요. 그러면 공부한 모델은 거절만 안 해도 점수가 크게 올라요. 그래서 원래 모델에게도 "추측이라도 짧게 답하세요"라고 똑같이 시켜요.</li>
      <li><b>답 길이 맞추기</b>: 답의 앞부분(예: 60자)만 채점해요. 길게 쓰는 버릇으로 얻는 점수를 없애요.</li>
      <li><b>[[대조군]] 빼기</b>: 공부시키지 <b>않은</b> 자료로도 시험을 봐요. 공부한 쪽만 오르면 기억, 둘 다 똑같이 오르면 형식 효과예요. <span class="eq" style="display:block;margin-top:10px">진짜 효과 = (공부한 쪽 상승) − (공부 안 한 쪽 상승)</span></li></ol>` }
  ],
  lab: {
    title: '거짓 합격 수사', sub: '실제 실험을 단순화한 예시 · 마지막 결과는 실제 측정값',
    predict: { q: '원래 모델 33점, 공부한 모델 75점이에요. 문서 내용을 기억했다고 볼 수 있을까요?', o: ['네, 42점이나 올랐어요', '아직 몰라요, 확인할 게 있어요', '아니요, 무조건 우연이에요'] },
    observe: `수사 도구를 하나씩 켤 때마다 "효과"가 줄어들었죠. 특히 <b>대조군</b>을 켜는 순간 진실이 드러나요. 공부하지 않은 조직의 점수도 똑같이 올랐거든요. 모델은 내용이 아니라 <b>"짧게, 거절하지 않고 답하는 법"</b>을 배운 거예요. 남은 효과 −0.7점의 [[신뢰구간]]이 0을 크게 포함하므로 "기억 효과가 있다"고 말할 수 없어요.`,
    mount(el, api) {
      const T = [
        ['b0g', '공정한 기준선', '원래 모델도 거절하지 않고 추측하게 해요'],
        ['len', '답 길이 맞추기', '답의 앞 60자만 채점해요'],
        ['ctl', '대조군 빼기', '공부 안 한 조직의 상승을 빼요']];
      const on = { b0g: false, len: false, ctl: false };
      el.innerHTML = `<div class="labgrid">
        <div>
          <div class="row" style="align-items:flex-end;gap:16px;margin-bottom:14px"><div><div class="bigl" id="kl63">공부 효과 (점)</div><div class="big" id="k63">+42</div></div><span class="tag" id="v63" style="font-size:15px;padding:6px 12px">합격처럼 보여요</span></div>
          <div id="bars63"></div>
          <div class="fig" id="nl63" style="min-height:118px;margin-top:10px"><svg role="img" aria-label="효과와 신뢰구간 수직선"></svg></div>
        </div>
        <div class="ctrls" id="t63">${T.map((t, i) => `<button id="tg-${t[0]}" aria-pressed="false" style="justify-content:flex-start;text-align:left;border-radius:14px;min-height:64px;padding:10px 14px;flex-direction:column;align-items:flex-start;gap:2px"><span>수사 ${i + 1}. ${t[1]} <b class="sw">꺼짐</b></span><span class="small" style="font-weight:400">${t[2]}</span></button>`).join('')}
          <button id="all63">모두 켜기</button><p class="small" id="n63" aria-live="polite" style="margin:0"></p></div></div>`;
      const box = el.querySelector('#nl63'), svg = box.querySelector('svg');
      const val = () => {
        const bs = 33 + (on.b0g ? 29 : 0) + (on.len ? 2 : 0), ts = 75 - (on.len ? 5 : 0), tc = 75.7 - (on.len ? 5 : 0);
        const gain = ts - bs, cg = tc - bs, spec = gain - cg;
        const hw = on.b0g && on.len ? null : on.b0g ? 10.5 : on.len ? 11 : 13;
        return { bs, ts, tc, gain, cg, spec, lo: hw == null ? -8.6 : spec - hw, hi: hw == null ? 7.3 : spec + hw };
      };
      const bar = (lab, v, c) => `<div style="display:grid;grid-template-columns:minmax(0,9.5em) minmax(0,1fr) 3.2em;gap:10px;align-items:center;margin:6px 0;font-size:15px"><span>${lab}</span><div style="height:18px;background:var(--bg3);border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${v}%;background:${c};transition:width .35s"></i></div><b style="text-align:right;font-variant-numeric:tabular-nums">${v.toFixed(0)}</b></div>`;
      const drawNL = () => {
        const W = box.clientWidth, H = box.clientHeight, L = 14, R = 14, lo = -20, hi = 50, sx = v => L + (v - lo) / (hi - lo) * (W - L - R), y = 58, d = val();
        const est = on.ctl ? d.spec : d.gain;
        let s = `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="2"/>`;
        for (let t = -20; t <= 50; t += W < 520 ? 20 : 10) s += `<line x1="${sx(t)}" x2="${sx(t)}" y1="${y - 5}" y2="${y + 5}" stroke="var(--ink2)"/><text x="${sx(t)}" y="${y + 24}" text-anchor="middle" font-size="13" fill="var(--ink2)">${t > 0 ? '+' + t : t}</text>`;
        s += `<line x1="${sx(0)}" x2="${sx(0)}" y1="${y - 34}" y2="${y + 8}" stroke="var(--ink)" stroke-width="2"/><text x="${sx(0) - 6}" y="${y - 38}" text-anchor="end" font-size="13" fill="var(--ink)">효과 0</text>`;
        s += `<line x1="${sx(5)}" x2="${sx(5)}" y1="${y - 34}" y2="${y + 8}" stroke="var(--ok)" stroke-width="2" stroke-dasharray="4 3"/><text x="${sx(5) + 6}" y="${y - 38}" font-size="13" fill="var(--ok)">합격선 +5</text>`;
        if (on.ctl) s += `<rect x="${sx(d.lo)}" y="${y - 7}" width="${sx(d.hi) - sx(d.lo)}" height="14" rx="7" fill="var(--cor)" opacity=".28"/><text x="${sx(d.hi) + 6}" y="${y + 46}" font-size="13" fill="var(--cor)" text-anchor="${sx(d.hi) > W - 140 ? 'end' : 'start'}">구간 ${d.lo.toFixed(1)} ~ +${d.hi.toFixed(1)}</text>`;
        s += `<circle cx="${sx(est)}" cy="${y}" r="9" fill="var(--cor)" stroke="var(--bg)" stroke-width="3"/>`;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const notes = { b0g: '원래 모델의 거절이 0점으로 깎이던 몫(29점)이 사라졌어요.', len: '길게 써서 우연히 맞히던 점수가 빠졌어요.', ctl: '공부 안 한 조직도 거의 똑같이 올랐어요. 상승분 대부분이 형식 효과였어요.' };
      let lastNote = '';
      const render = () => {
        const d = val(), est = on.ctl ? d.spec : d.gain, kn = el.querySelector('#k63'), v = el.querySelector('#v63');
        kn.textContent = (est > 0 ? '+' : '') + est.toFixed(1).replace(/\.0$/, '');
        el.querySelector('#kl63').textContent = on.ctl ? '진짜 효과 = 공부한 쪽 상승 − 안 한 쪽 상승 (점)' : '공부 효과 (점)';
        if (on.ctl) { v.textContent = d.lo > 0 && est >= 5 ? '효과 있음' : '기억 효과를 확인할 수 없음'; v.style.background = 'color-mix(in srgb,var(--cor) 18%,transparent)'; v.style.color = 'var(--cor)'; }
        else { v.textContent = est >= 5 ? '합격처럼 보여요 (대조군 없음)' : '효과가 작아요'; v.style.background = 'color-mix(in srgb,var(--ok) 16%,transparent)'; v.style.color = 'var(--ok)'; }
        el.querySelector('#bars63').innerHTML = '<div class="small" style="font-weight:600;margin-top:4px">공부한 조직</div>' + bar('원래 모델', d.bs, 'var(--ink2)') + bar('공부한 모델', d.ts, 'var(--blue)') +
          (on.ctl ? '<div class="small" style="font-weight:600;margin-top:10px">공부 안 한 조직 (대조군)</div>' + bar('원래 모델', d.bs, 'var(--ink2)') + bar('공부한 모델', d.tc, 'var(--l6)') : '');
        T.forEach(t => { const b = el.querySelector('#tg-' + t[0]); b.setAttribute('aria-pressed', on[t[0]]); b.style.borderColor = on[t[0]] ? 'var(--c)' : ''; b.style.background = on[t[0]] ? 'color-mix(in srgb,var(--c) 12%,var(--bg))' : ''; b.querySelector('.sw').textContent = on[t[0]] ? '켜짐' : '꺼짐'; });
        el.querySelector('#n63').textContent = lastNote;
        drawNL();
      };
      T.forEach(t => el.querySelector('#tg-' + t[0]).addEventListener('click', () => { on[t[0]] = !on[t[0]]; lastNote = on[t[0]] ? notes[t[0]] : ''; render(); api.reveal(); }));
      el.querySelector('#all63').addEventListener('click', () => { on.b0g = on.len = on.ctl = true; lastNote = '세 도구를 모두 켰어요. 실제 실험의 결론과 같아요: −0.7점, 구간 −8.6 ~ +7.3.'; render(); api.reveal(); });
      api.ro(box, drawNL); render();
    }
  },
  concept2: [
    { h: '판정은 미리 정한 기준으로', html: `<p>"효과가 있다"고 말하려면 <b>결과를 보기 전에</b> 기준을 정해 둬야 해요. 실제 실험에서는 이렇게 적어 두었어요.</p>
      <ul><li>진짜 효과의 평균이 <b>+5점 이상</b>이고,</li><li>95% [[신뢰구간]]의 아래 끝이 <b>0보다 커야</b> 하며,</li><li>공부하지 않은 내용과 일반 능력이 <b>나빠지지 않아야</b> 한다.</li></ul>
      <p>결과를 본 뒤에 기준을 바꾸면, 원하는 결론을 고르는 것과 같아져요. 이것이 [[사전 등록]]이에요(6-1에서 자세히).</p>` }
  ],
  field: {
    title: '"합격"인 줄 알았는데, 효과 0이었던 날',
    html: `<p>350억 파라미터 모델에게 가상의 조직 문서를 스스로 공부하게 했어요. 처음 채점에서는 미리 정한 합격 기준을 통과했어요. 그런데 다시 들여다보니 원래 모델은 자주 "문서가 없어서 모르겠다"고 거절해 0점을 받고 있었어요.</p>
      <p>공정한 기준선, 길이 통제, 대조군 빼기를 모두 적용하자 조직 고유 사실에 대한 진짜 효과는 <b>−0.7점 (95% 구간 −8.6 ~ +7.3)</b>. 모델은 <b>내용이 아니라 말투를 배운 것</b>이었어요. 이 실패 덕분에 "사실 하나를 여러 형태로 묻기", "원리로 연결하고 틀린 생각 고치기" 같은 새로운 공부법을 설계하게 됐어요(6-6).</p>`,
    src: 'X-0015, C-0022 (2026-12-10)'
  },
  quiz: [
    { q: '대조군(공부시키지 않은 자료)으로도 시험을 보는 가장 큰 이유는?', o: ['시험 문제 수를 늘리려고', '공부와 상관없이 모두 오르는 효과(형식·채점 방식)를 빼려고', '모델을 더 많이 학습시키려고'], a: 1,
      ex: ['문제 수가 늘긴 하지만 핵심 이유는 아니에요.', '맞아요. 두 쪽이 똑같이 올랐다면 그 상승은 공부한 내용 때문이 아니에요.', '대조군은 학습에 쓰지 않아요. 오히려 절대 보여 주면 안 돼요.'] },
    { q: '원래 모델이 "모르겠습니다"라고 거절해 0점을 받았어요. 이대로 비교하면?', o: ['공부한 모델의 효과가 실제보다 크게 보인다', '공부한 모델의 효과가 실제보다 작게 보인다', '아무 영향이 없다'], a: 0,
      ex: ['맞아요. 공부한 모델은 거절만 안 해도 점수가 올라요. 그래서 기준선도 추측하게 해야 공정해요.', '반대예요. 기준선이 부당하게 낮으니 차이가 부풀어요.', '기준선이 0점 근처면 비교가 크게 흔들려요.'] },
    { q: '진짜 효과 −0.7점, 95% 신뢰구간 −8.6 ~ +7.3. 올바른 해석은?', o: ['모델이 나빠졌다', '효과가 있다고 말할 수 없다 (0이 구간 안에 있다)', '7.3점 좋아졌다'], a: 1,
      ex: ['평균이 음수지만 구간이 0을 넉넉히 포함해요. 나빠졌다고도 말할 수 없어요.', '맞아요. 0이 구간 한가운데에 있으니 "효과가 있다"는 증거가 없어요.', '7.3은 구간의 위쪽 끝일 뿐이에요. 가장 좋게 봐도 그 정도라는 뜻이에요.'] }
  ],
  summary: ['점수 상승에는 진짜 배움 말고도 말투·형식, 채점 방식, 우연이 섞여 있어요.', '공정한 [[기준선]], 답 길이 통제, [[대조군]] 빼기로 가짜 효과를 걷어 내요.', '판정 기준은 결과 전에 정하고, [[신뢰구간]]이 0을 포함하면 "효과 있음"이라고 말하지 않아요.'],
  more: `<p style="margin-top:10px">쌍 i(공부한 조직 s, 대조 조직 c)마다 진짜 효과를</p>
    <p style="text-align:center;font-size:17px"><code>d<sub>i</sub> = (점수<sub>학습모델,s</sub> − 점수<sub>기준선,s</sub>) − (점수<sub>학습모델,c</sub> − 점수<sub>기준선,c</sub>)</code></p>
    <p>로 구하고, 15쌍의 평균과 t 분포 95% 구간(자유도 14)을 보고해요.</p>
    <pre><code>import numpy as np
from scipy import stats
d = np.array([...])           # 15쌍의 진짜 효과
m, se = d.mean(), d.std(ddof=1) / np.sqrt(len(d))
lo, hi = stats.t.interval(0.95, len(d) - 1, loc=m, scale=se)
print(f"{m:+.1f}점, 95% 구간 {lo:+.1f} ~ {hi:+.1f}")</code></pre>`
};
