/* 2-5 데이터의 질이 결과를 정한다 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-2-5'] = {
  goals: [
    '같은 양의 자료라도 형태와 정확도에 따라 배우는 것이 달라진다는 것을 설명할 수 있다.',
    '사실을 기억시키려면 "여러 형태로 반복"과 "틀린 자료 걸러 내기"가 왜 필요한지 말할 수 있다.',
    '자료가 사실을 얼마나 덮는지(커버리지)와 검증 통과율을 함께 확인하는 습관을 갖는다.'
  ],
  story: {
    html: `<p>영어 단어 "abandon"을 외워야 해요. 친구 A는 긴 지문 속에서 이 단어를 <b>딱 한 번</b> 읽고 넘어갔어요. 친구 B는 뜻 맞히기, 빈칸 채우기, 예문 만들기로 <b>여러 번, 여러 모양으로</b> 만났어요.</p>
    <p style="margin:0">시험에서 누가 더 잘 떠올릴까요? 그런데 B의 단어장에 뜻이 <b>틀리게 적혀</b> 있었다면요? 많이 반복한 만큼 틀린 뜻을 단단히 외우겠죠. 모델도 자료가 가르치는 대로, 틀린 것까지 그대로 배워요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="12" y="20" width="88" height="124" rx="10" fill="#fff" stroke="#14171f" stroke-width="3"/><path d="M24 42h64M24 56h58M24 70h64M24 84h50M24 98h64M24 112h40" stroke="#c4cbe0" stroke-width="5" stroke-linecap="round"/><rect x="50" y="66" width="30" height="9" rx="3" fill="#ffc933"/>${[0, 1, 2, 3].map(i => `<rect x="${120 + (i % 2) * 46}" y="${22 + Math.floor(i / 2) * 62}" width="40" height="54" rx="8" fill="${i === 3 ? '#ffe1dd' : '#fff'}" stroke="${i === 3 ? '#e2412f' : '#14171f'}" stroke-width="3"/><rect x="${128 + (i % 2) * 46}" y="${40 + Math.floor(i / 2) * 62}" width="24" height="9" rx="3" fill="${i === 3 ? '#ff5a4e' : '#ffc933'}"/>`).join('')}<path d="M174 92l12 12M186 92l-12 12" stroke="#e2412f" stroke-width="4" stroke-linecap="round"/><text x="56" y="162" text-anchor="middle" font-size="13" font-weight="700" fill="#14171f">한 번</text><text x="163" y="162" text-anchor="middle" font-size="13" font-weight="700" fill="#14171f">여러 모양</text></svg>`
  },
  concept: [
    { h: '쓰레기를 넣으면 쓰레기가 나온다', html: `<p>모델은 학습 자료의 [[손실]]을 줄이도록 파라미터를 고칠 뿐이에요. 자료가 맞는지 틀린지 스스로 따지지 않아요. 그래서 자료에 틀린 사실이 있으면 틀린 사실을, 이상한 말투가 있으면 그 말투를 배워요.</p>
      <p>더 까다로운 점도 있어요. 자료의 <b>내용</b>뿐 아니라 <b>모양</b>도 배워요. 답이 늘 짧으면 짧게 답하는 버릇을, 답이 늘 길면 길게 늘이는 버릇을 배우죠. 내용은 못 배우고 모양만 배우는 일도 실제로 생겨요.</p>` },
    { h: '다양성과 반복', html: `<p>사실 하나를 확실히 기억시키려면 그 사실을 <b>여러 번</b>, 그것도 <b>여러 모양의 질문</b>으로 만나게 해야 해요. 시험에서는 어떤 말투로 물을지 모르거든요.</p>
      <div class="scroll"><table><thead><tr><th>질문 모양</th><th>예 (사실: 급식은 12시 40분)</th></tr></thead><tbody>
      <tr><td>정확히 묻기</td><td>점심 급식 시작 시각은?</td></tr>
      <tr><td>막연하게 묻기</td><td>밥 먹는 거 몇 시였더라?</td></tr>
      <tr><td>빈칸 채우기</td><td>급식은 ___에 시작한다.</td></tr>
      <tr><td>키워드 조각</td><td>급식 시각</td></tr></tbody></table></div>
      <p style="margin-top:12px">답은 <b>사실이 먼저 오는 짧은 문장</b>이 좋아요. "12시 40분이에요."처럼요. 사실이 긴 문장 한가운데 묻혀 있으면, 모델은 문장 전체의 말투를 배우느라 정작 숫자는 흐릿하게 배워요.</p>` }
  ],
  lab: {
    title: '공부 자료 만들기 시뮬레이터', sub: '단순화한 모형 · 실제 측정값이 아니에요',
    predict: { q: '공부 문항 수가 똑같이 48개라면, 학교 규칙 12개를 가장 잘 기억하게 하는 자료는?', o: ['(가) 여러 종류 문답, 사실은 긴 문장 속에 한 번씩', '(나) 사실마다 4가지 모양으로 묻고 짧게 답하기', '(다) (나)에 검증 필터까지'] },
    observe: `(가)는 문항이 48개나 되지만 대부분 사실과 상관없는 문답이고, 사실은 긴 문장 속에 한 번씩 묻혀 있어서 거의 기억하지 못해요. (나)는 사실마다 네 모양으로 만나서 크게 좋아지지만, 모델이 만든 문항 중 <b>틀린 문항 6개</b>가 섞여 4개 사실을 헷갈리게 배워요. (다)는 검증 필터가 틀린 문항과 근거를 확인할 수 없는 문항 9개를 지워서 헷갈림이 사라져요. 대신 한 사실은 문항이 모두 지워져 <b>커버리지가 11/12</b>로 줄었어요. 그리고 "형식 점수"는 셋 다 높다는 것도 눈여겨보세요. 점수가 올랐다고 사실을 기억한 건 아니에요. 이 숫자는 설계할 때의 <b>예상</b>을 단순한 모형으로 옮긴 것이에요. 실제로도 그런지는 지금 확인 중이에요(현장 노하우).`,
    mount(el, api) {
      const F = ['급식 12:40', '도서관 17:30', '동아리 14개', '체육복 화·목', '하복 6월', '수학여행 제주', '축제 10월', '자습실 48석', '지각 8:20', '상담실 3층', '운동장 7시', '폰 제출 8:30'];
      const FORM = { L: ['긴', '긴 문장 속에 묻힘'], E: ['정', '정확히 묻기'], V: ['막', '막연하게 묻기'], C: ['빈', '빈칸 채우기'], K: ['키', '키워드 조각'] };
      // recipe (가): 10 facts once inside a long answer (fact 7's item has a wrong value) + 38 general items
      const A = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(f => ({ f, k: 'L', bad: f === 6 }));
      // recipe (나): 4 forms per fact = 48 items; 6 carry a wrong value, 3 are right but have no findable evidence sentence
      const BAD = { 2: 'C', 5: 'VK', 8: 'E', 10: 'EC' }, UNV = { 3: 'K', 10: 'VK' };
      const Bi = []; F.forEach((_, f) => 'EVCK'.split('').forEach(k => Bi.push({ f, k, bad: (BAD[f] || '').includes(k), unv: (UNV[f] || '').includes(k) })));
      const R = {
        a: { name: '(가) 여러 종류 문답, 한 번씩', items: A, general: 38, filter: false, fmt: 88 },
        b: { name: '(나) 사실마다 4가지 모양, 짧은 답', items: Bi, general: 0, filter: false, fmt: 94 },
        c: { name: '(다) (나) + 검증 필터', items: Bi, general: 0, filter: true, fmt: 94 }
      };
      // simplified model: right items (short 1, long 0.3) minus conflicting wrong ones, times a variety bonus for distinct question forms
      const sim = r => {
        const kept = r.items.filter(it => !r.filter || (!it.bad && !it.unv));
        const per = F.map((_, f) => {
          const its = kept.filter(it => it.f === f), w = it => it.k === 'L' ? 0.3 : 1;
          const good = its.filter(it => !it.bad), c = good.reduce((s, it) => s + w(it), 0), x = its.filter(it => it.bad).reduce((s, it) => s + w(it), 0);
          const forms = new Set(good.map(it => it.k)).size, s = Math.max(0, c - x) * (0.5 + 0.5 * forms / 4);
          return { its, c, p: 1 - Math.exp(-0.55 * s), wrong: x > 0 };
        });
        return { kept: kept.length + r.general, per, cover: per.filter(o => o.its.some(it => !it.bad)).length, wrong: per.filter(o => o.wrong).length, recall: per.reduce((s, o) => s + o.p, 0) / F.length };
      };
      el.innerHTML = `<div class="labgrid"><div>
        <div class="small" id="gen25" style="min-height:1.5em;margin-bottom:6px"></div>
        <div class="fig" id="p25" style="min-height:300px"><svg role="img" aria-label="학교 규칙 12개와 각 규칙의 공부 문항, 기억 막대"></svg></div>
        <p class="small" style="margin:8px 0 0">칸 글자: <b>정</b> 정확히 · <b>막</b> 막연하게 · <b>빈</b> 빈칸 · <b>키</b> 키워드 · <b>긴</b> 긴 문장 속. 빨간 칸은 틀린 문항, 흐린 점선 칸은 필터가 지운 문항, 초록 막대는 시험에서 떠올릴 확률(모형)이에요.</p></div>
        <div class="ctrls">
          <div><div class="small" style="font-weight:600;color:var(--ink);margin-bottom:6px" id="rl25">공부 자료 레시피 고르기 (모두 48문항)</div>
          <div role="group" aria-labelledby="rl25" style="display:flex;flex-direction:column;gap:8px">${Object.keys(R).map(k => `<button data-r="${k}" aria-pressed="false" style="justify-content:flex-start;text-align:left;border-radius:12px;padding:8px 14px;line-height:1.4">${R[k].name}</button>`).join('')}</div></div>
          <div><div class="bigl">사실 꺼내기 점수 (모형)</div><div class="big" id="rc25">-</div></div>
          <div id="mt25"></div>
          <p id="ms25" class="small" aria-live="polite" style="margin:0;font-weight:600;min-height:3em">레시피를 하나 골라 모델을 공부시켜 보세요.</p>
        </div></div>`;
      const box = el.querySelector('#p25'), svg = box.querySelector('svg');
      let cur = null, res = null, k = 1, raf = 0, touched = false;
      const meter = (lab, v, txt, col) => `<div style="display:grid;grid-template-columns:minmax(0,7.5em) minmax(0,1fr) 3.6em;gap:8px;align-items:center;margin:6px 0;font-size:14px"><span>${lab}</span><div style="height:14px;background:var(--bg3);border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${v}%;background:${col};transition:width .4s"></i></div><b style="text-align:right;font-variant-numeric:tabular-nums">${txt}</b></div>`;
      const draw = () => {
        const W = box.clientWidth; if (!W) return;
        const cols = W < 520 ? 3 : 4, gap = 8, cw = (W - gap * (cols - 1)) / cols, ch = 98, fs = cw < 110 ? 12 : 13, rows = Math.ceil(F.length / cols), H = rows * ch + (rows - 1) * gap;
        box.style.height = H + 'px';
        const r = cur && R[cur];
        let s = '';
        F.forEach((name, f) => {
          const x = (f % cols) * (cw + gap), y = Math.floor(f / cols) * (ch + gap), o = res && res.per[f], its = r ? r.items.filter(it => it.f === f) : [];
          const covered = o && o.its.some(it => !it.bad);
          s += `<rect x="${x + 1}" y="${y + 1}" width="${cw - 2}" height="${ch - 2}" rx="10" fill="var(--bg2)" stroke="${r && !covered ? 'var(--cor)' : 'var(--line)'}" stroke-width="1.5" ${r && !covered ? 'stroke-dasharray="5 4"' : ''}/>`;
          s += `<text x="${x + 10}" y="${y + 21}" font-size="${fs}" font-weight="700" fill="var(--ink)">${name}</text>`;
          if (r && !its.length) s += `<text x="${x + 10}" y="${y + 48}" font-size="12" fill="var(--cor)">문항 없음</text>`;
          its.forEach((it, j) => {
            const gone = r.filter && (it.bad || it.unv), col = it.bad ? 'var(--cor)' : it.k === 'L' ? 'var(--ink2)' : 'var(--blue)';
            const bw = it.k === 'L' ? Math.min(cw - 20, 70) : Math.min(22, (cw - 20 - 9) / 4), bx = x + 10 + j * (bw + 3), by = y + 32;
            s += `<g opacity="${gone ? 0.35 : 1}"><rect x="${bx}" y="${by}" width="${bw}" height="22" rx="5" fill="${gone ? 'none' : col}" stroke="${col}" stroke-width="1.5" ${gone ? 'stroke-dasharray="3 2"' : ''}/><text x="${bx + bw / 2}" y="${by + 15.5}" text-anchor="middle" font-size="12" font-weight="700" fill="${gone ? col : '#fff'}">${FORM[it.k][0]}</text>${it.bad ? `<path d="M${bx + bw - 7} ${by - 5}l8 8M${bx + bw + 1} ${by - 5}l-8 8" stroke="var(--cor)" stroke-width="2.5" stroke-linecap="round"/>` : ''}</g>`;
          });
          if (o) {
            const bw = cw - 20, p = o.p * k;
            s += `<rect x="${x + 10}" y="${y + 62}" width="${bw}" height="10" rx="5" fill="var(--bg3)"/><rect x="${x + 10}" y="${y + 62}" width="${(bw * p).toFixed(1)}" height="10" rx="5" fill="var(--ok)"/>`;
            s += `<text x="${x + 10}" y="${y + 88}" font-size="12" font-weight="700" fill="${o.wrong ? 'var(--cor)' : 'var(--ink2)'}">${o.wrong ? (o.c ? '헷갈림 · ' : '틀림 · ') : '기억 '}${Math.round(p * 100)}%</text>`;
          }
        });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const render = () => {
        const r = R[cur];
        el.querySelectorAll('[data-r]').forEach(b => { const on = b.dataset.r === cur; b.setAttribute('aria-pressed', on); b.style.borderColor = on ? 'var(--c)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--c) 12%,var(--bg))' : ''; });
        el.querySelector('#gen25').innerHTML = r.general ? `+ 사실과 상관없는 일반 문답 <b>${r.general}개</b> (요약·의견·설명)` : r.filter ? `검증 필터가 <b>${48 - res.kept}개</b>를 지웠어요 (틀린 값 6 + 근거를 못 찾음 3)` : '모든 문항이 학교 규칙을 직접 물어요';
        el.querySelector('#rc25').textContent = Math.round(res.recall * 100) + '%';
        el.querySelector('#mt25').innerHTML = meter('커버리지', res.cover / F.length * 100, res.cover + '/12', 'var(--blue)') + meter('남은 문항', res.kept / 48 * 100, res.kept + '개', 'var(--ink2)') + meter('틀린 걸 배운 사실', res.wrong / F.length * 100, res.wrong + '개', 'var(--cor)') + meter('형식 점수', r.fmt, r.fmt + '%', 'var(--yel)');
        el.querySelector('#ms25').textContent = cur === 'a' ? '문항은 많지만 사실은 긴 문장 속에 한 번씩뿐이에요. 형식 점수만 높아요.' : cur === 'b' ? '여러 모양으로 반복해서 크게 좋아졌어요. 그런데 틀린 문항 때문에 헷갈린 사실이 있어요.' : '틀린 문항이 사라졌어요. 대신 한 사실은 문항이 모두 지워졌어요. 커버리지도 꼭 확인하세요.';
      };
      const choose = key => {
        cur = key; res = sim(R[key]); render(); cancelAnimationFrame(raf);
        if (!touched) { touched = true; api.reveal(); }
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { k = 1; return draw(); }
        const t0 = performance.now();
        const tick = t => { if (!el.isConnected) return; k = Math.min(1, (t - t0) / 700); k = 1 - (1 - k) ** 3; draw(); if (k < 1) raf = requestAnimationFrame(tick); };
        k = 0; raf = requestAnimationFrame(tick);
      };
      el.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => choose(b.dataset.r)));
      api.ro(box, draw);
    }
  },
  concept2: [
    { h: '자료 검증: 스스로 만든 자료일수록 꼭', html: `<p>요즘은 모델이 스스로 공부 문제를 만드는 일이 많아요. 사람이 하나하나 만들기엔 양이 너무 많거든요. 그런데 모델도 실수를 해요. 숫자를 바꿔 적거나, 문서에 없는 내용을 지어내기도 하죠. 그래서 만든 문항마다 기계적으로 확인해요.</p>
      <ul><li><b>근거 확인</b>: 문항이 근거로 든 문장이 원래 문서에 글자 그대로 있는가?</li><li><b>사실 확인</b>: 답에 그 사실의 값(숫자·시각·이름)이 그대로 들어 있는가? 숫자가 바뀐 답은 버린다.</li><li><b>지어냄 확인</b>: 답의 숫자·날짜가 모두 문서에 있는가?</li></ul>
      <p>검증 뒤에는 두 숫자를 꼭 적어요. 만든 문항 중 몇 %가 통과했는지(<b>통과율</b>), 그리고 기억시키려는 사실 중 몇 %가 자료에 한 번이라도 나오는지(<b>커버리지</b>)예요. 자료에 안 나온 사실은 기억할 기회조차 없으니까요.</p>` }
  ],
  field: {
    title: '다양하게 물었더니 말투만 배웠어요',
    html: `<p>350억 파라미터 모델이 가상의 조직 문서를 읽고 스스로 문답을 만들어 공부하게 했어요. 처음 방식(P3)은 문서마다 <b>여러 종류의 문답을 한 번씩</b>, 긴 문장 답으로 만드는 것이었어요. 공정하게 채점하자 조직 고유 사실에 대한 진짜 효과는 <b>−0.7점</b>(95% 구간 −8.6 ~ +7.3). 모델은 사실이 아니라 "짧게, 거절하지 않고 답하는 말투"를 배웠어요(6-3).</p>
      <p>원인을 따져 보니 질문 하나에 사실 두 개를 묻는 문항이 많았고, 같은 사실은 한 번, 한 가지 말투로만 나왔고, 숫자가 긴 문장 중간에 묻혀 있었어요.</p>
      <p>그래서 자료를 다시 설계했어요(P4, 사실 결속). 사실 하나에 문항 <b>4개 이상</b>, 질문 모양은 7가지로 바꿔 가며 물었어요. 막연하게 23%, 정확히 22%, 빈칸 21%, 키워드 조각 19%, 사실 두 개 함께 8%, 거꾸로 묻기 7%, 이유 묻기 1%. 답은 사실이 먼저 오는 짧은 문장이에요. 공정한 비교를 위해 문항 수는 두 방식 모두 <b>3,502개</b>로 맞췄어요.</p>
      <p>새 자료에도 약점이 있어요. 검증 통과율이 55~77%라, 조직마다 확인된 사실 113~129개 중 <b>38~83개만</b> 자료에 들어갔어요. 학습 손실은 0.37로 옛 방식(1.23)보다 훨씬 낮지만, 답이 짧고 모양이 정해져서일 수 있어 기억의 증거는 아니에요.</p>
      <p>그래서 결과는? <b>2026-12-10 밤 기준, 평가가 진행 중이라 결과 확인 중이에요.</b> 성공하면 실제 문서로 넓히고, 실패하거나 애매하면 사실 수를 두 배로 늘려 다시 하기로 결과를 보기 전에 정해 두었어요. 위 실험의 (나)·(다)가 더 좋다는 것도 아직은 예상일 뿐이에요.</p>`,
    src: 'C-0022, X-0015 (2026-12-10)'
  },
  quiz: [
    { q: '문항 수가 같은데도 (가)보다 (나) 방식이 사실 기억에 유리하다고 본 까닭은?', o: ['(나)의 문장이 더 길어서', '같은 사실을 여러 모양으로 반복하고, 답에서 사실이 먼저 나와서', '(나)가 더 최신 모델로 만들어져서'], a: 1,
      ex: ['오히려 반대예요. 긴 문장 속에 사실이 묻히면 말투만 배우기 쉬워요.', '맞아요. 시험에서 어떤 모양으로 물어도 떠올릴 수 있게, 같은 사실을 여러 모양으로 만나게 해요.', '두 방식은 같은 조건에서 자료 모양만 달랐어요. 한 번에 하나만 바꿔야 비교가 돼요.'] },
    { q: '검증 필터로 틀린 문항을 지웠더니 어떤 사실의 문항이 모두 사라졌어요. 어떻게 해야 할까요?', o: ['필터가 있으니 아무것도 안 해도 된다', '커버리지를 확인하고, 빠진 사실은 문항을 다시 만들어 검증한다', '필터를 꺼서 틀린 문항도 다시 넣는다'], a: 1,
      ex: ['자료에 없는 사실은 기억할 기회가 없어요. 필터만으로는 끝이 아니에요.', '맞아요. 통과율과 커버리지를 함께 보고, 빠진 사실을 채워요.', '틀린 문항을 넣으면 틀린 사실을 배워요. 빈자리는 새 문항으로 채워야 해요.'] },
    { q: '새 방식의 학습 손실은 0.37, 옛 방식은 1.23이에요. 지금 말할 수 있는 것은?', o: ['새 방식이 사실을 더 잘 기억한다', '아직 모른다. 답이 짧고 모양이 정해져 손실이 낮을 수 있으니, 공정한 시험으로 확인해야 한다', '옛 방식이 더 좋다'], a: 1,
      ex: ['손실은 "그 자료를 얼마나 잘 맞히나"예요. 짧고 정해진 답은 원래 맞히기 쉬워요(2-1).', '맞아요. 그래서 실제로도 결과를 시험으로 확인하는 중이에요.', '그렇게 말할 근거도 없어요. 시험 결과를 봐야 해요.'] }
  ],
  summary: ['모델은 자료가 가르치는 대로 배워요. 내용뿐 아니라 말투·모양도, 틀린 사실도 그대로 배워요.', '사실을 기억시키려면 여러 모양의 질문으로 반복하고, 답에서 사실이 먼저 나오게 해요.', '만든 자료는 검증하고 통과율과 커버리지를 함께 적어요. 좋아 보이는 설계도 시험으로 확인하기 전엔 예상일 뿐이에요.'],
  more: `<p style="margin-top:10px">이 실험의 모형(단순화)은 사실 i마다 이렇게 계산해요.</p>
    <p style="text-align:center;font-size:17px"><code>s<sub>i</sub> = max(0, 맞는 문항 − 틀린 문항) × (0.5 + 0.5 × 질문 모양 수 / 4),  p<sub>i</sub> = 1 − e<sup>−0.55·s<sub>i</sub></sup></code></p>
    <p>짧은 답 문항은 1, 긴 문장에 묻힌 문항은 0.3으로 셌어요. 사실 꺼내기 점수는 p<sub>i</sub>의 평균이에요. 숫자 0.3, 0.55는 설명을 위해 고른 값이에요. 실제 자료 검증은 아래처럼 기계적으로 해요.</p>
    <pre><code>def verify(item, doc):
    if item["evidence"] not in doc:       # 근거 문장이 문서에 그대로 있나
        return False
    if item["fact"] not in item["answer"]:  # 답에 사실 값이 그대로 있나
        return False
    return True

kept = [it for it in items if verify(it, doc)]
facts_seen = {it["fact"] for it in kept}
print("통과율", len(kept) / len(items))
print("커버리지", len(facts_seen) / len(all_facts))</code></pre>`
};
