/* 4-5 어텐션: 어디를 볼까 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-4-5'] = {
  goals: [
    '[[어텐션]]이 "어느 토큰을 얼마나 볼지" 가중치를 정해 정보를 섞는 계산임을 설명할 수 있다.',
    '[[쿼리·키·값]]으로 점수(Q·K)를 구하고, 소프트맥스로 가중치를 만드는 과정을 따라갈 수 있다.',
    '여러 [[어텐션 헤드]]가 서로 다른 관계를 본다는 것을 확인한다.'
  ],
  story: {
    html: `<p>친구가 갑자기 묻습니다. "그거 찾았어?" '그거'가 뭔지 알려면 아까 나눈 대화를 떠올려야 해요. 조금 전에 친구가 "지갑을 잃어버렸어"라고 했다면, '그거'는 지갑이겠죠.</p>
    <p style="margin:0">우리는 문장을 읽을 때 앞의 모든 말을 똑같이 다시 보지 않아요. 지금 단어를 이해하는 데 <b>필요한 곳에 주의를 더</b> 줘요. 언어 모델도 똑같이 해요. 그 계산의 이름이 <b>어텐션(attention, 주의)</b>이에요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/><rect x="20" y="22" width="112" height="40" rx="12" fill="#e9edf7" stroke="#14171f" stroke-width="2.5"/><text x="76" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#14171f">지갑 잃어버렸어</text><rect x="88" y="104" width="112" height="40" rx="12" fill="#f5c542" stroke="#14171f" stroke-width="2.5"/><text x="144" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="#14171f">그거 찾았어?</text><path d="M118 104C112 84 64 86 58 66" fill="none" stroke="#e5484d" stroke-width="5" stroke-linecap="round"/><path d="M50 72l6-12l9 10z" fill="#e5484d"/></svg>`
  },
  concept: [
    { h: '단어의 뜻은 이웃이 정해요', html: `<p><a href="#l-4-4">4-4</a>에서 봤듯이 임베딩 표의 벡터는 문맥을 몰라요. '그것'의 벡터만 봐서는 무엇을 가리키는지 알 수 없어요. [[어텐션]]은 각 토큰이 앞쪽 토큰들을 둘러보고, 필요한 정보를 <b>가중치만큼</b> 가져와 자기 벡터에 섞는 계산이에요.</p>
      <p class="eq">새 '그것' = 0.74 × (지갑의 정보) + 0.16 × (그것의 정보) + …</p>
      <p>가중치는 모두 더하면 1이에요. 그리고 언어 모델은 다음 토큰을 맞혀야 하니(<a href="#l-4-2">4-2</a>), <b>아직 나오지 않은 뒤쪽 토큰은 볼 수 없게 가려</b> 둬요. 시험 볼 때 답안지를 가리는 것과 같아요.</p>` },
    { h: '쿼리·키·값: 찾는 것, 가진 것, 건네줄 것', html: `<p>어텐션에서 각 토큰은 벡터를 세 개 만들어요. 이것이 [[쿼리·키·값]]이에요. 도서관에 비유하면 이래요.</p>
      <ul><li><b>쿼리(Q)</b>: "나는 이런 걸 찾아요." 검색창에 적은 질문</li><li><b>키(K)</b>: "나는 이런 걸 갖고 있어요." 책 등에 붙은 분류표</li><li><b>값(V)</b>: "나를 고르면 이걸 건네줄게요." 책의 실제 내용</li></ul>
      <p>쿼리와 키의 [[내적]](<a href="#l-1-5">1-5</a>)이 <b>점수</b>예요. 잘 맞을수록 커요. 점수를 가중치로 바꾸는 계산은 <b>소프트맥스</b>예요. 점수마다 지수(<a href="#l-1-4">1-4</a>)를 취한 뒤, 전체 합으로 나눠요. 큰 점수는 더 큰 몫을, 작은 점수는 0에 가까운 몫을 받아요.</p>
      <p>예를 들어 점수가 2, 1, 0이면 지수는 약 7.4, 2.7, 1이에요. 합 11.1로 나누면 가중치는 <b>0.67, 0.24, 0.09</b>가 돼요. 더하면 1이고, 점수 1등이 가장 큰 몫을 받죠.</p>
      <p class="eq">점수 = Q · K &nbsp;→&nbsp; 가중치 = 소프트맥스(점수) &nbsp;→&nbsp; 결과 = Σ 가중치 × V</p>
      <p>Q, K, V는 토큰 벡터에 서로 다른 가중치 행렬을 곱해 만들어요(<a href="#l-1-6">1-6</a>). 그 행렬의 숫자가 학습으로 정해지는 [[파라미터]]예요.</p>` }
  ],
  lab: {
    title: '어텐션 지도 보기', sub: '단순화한 예시 · 사람이 손으로 정한 Q·K',
    predict: { q: "'그것'은 문장에서 어느 단어를 가장 많이 볼까요?", o: ['민수', '지갑', '찾았다'] },
    observe: `머리 1에서 '그것'은 <b>지갑</b>에 약 74%를 줘요. '찾았다'는 '그것'보다 뒤에 있어서 아예 볼 수 없어요. 언어 모델은 앞쪽만 보거든요. 머리 2는 단어 뜻과 상관없이 <b>바로 앞 칸</b>을 가장 많이 봐요. 점수 배율을 키우면 1등이 거의 다 가져가고, 0으로 내리면 모두 똑같이 나눠 가져요. 실제 모델은 이런 머리를 층마다 여러 개 두는데, 어떤 머리가 무엇을 볼지는 사람이 아니라 학습이 정해요.`,
    mount(el, api) {
      const T = ['민수', '는', '지갑', '을', '잃어버려서', '그것', '을', '찾았다'], n = T.length;
      const th = Math.PI / 4, r2 = v => Math.round(v * 100) / 100;
      const H = [
        { name: '머리 1 · 가리키는 말 찾기', dims: '[사물, 사람, 동작, 조사]',
          K: [[0, 2, 0, 0], [0, 0, 0, 2], [2, 0, 0, 0], [0, 0, 0, 2], [0, 0, 2, 0], [1, 0, 0, 0], [0, 0, 0, 2], [0, 0, 2, 0]],
          Q: [[0, 1, 0, 0], [0, 1.5, 0, 0], [0.5, 0.5, 0, 0], [1.5, 0, 0, 0], [1, 1, 0, -1], [3, 0, 0, -1], [1.5, 0, 0, 0], [1, 1.5, 0, -1]] },
        { name: '머리 2 · 바로 앞 단어 보기', dims: '[위치 가로, 위치 세로]',
          K: T.map((_, j) => [r2(Math.cos(j * th)), r2(Math.sin(j * th))]),
          Q: T.map((_, i) => [r2(4 * Math.cos(Math.max(0, i - 1) * th)), r2(4 * Math.sin(Math.max(0, i - 1) * th))]) }];
      const hb = 'flex:1 1 auto;justify-content:center;padding:0 12px';
      el.innerHTML = `<div class="row" role="group" aria-label="어텐션 머리 고르기" id="hd45" style="margin-bottom:14px">${H.map((h, k) => `<button data-h="${k}" style="${hb}">${h.name}</button>`).join('')}</div>
        <div class="labgrid"><div>
          <div class="small" style="font-weight:600;margin-bottom:6px">토큰을 눌러 보세요. 그 토큰이 앞쪽을 얼마나 보는지 나와요.</div>
          <div id="tk45" style="position:relative"><svg id="arc45" aria-hidden="true" style="position:absolute;left:0;top:0;width:58px;height:100%;overflow:visible"></svg>
            <div id="rows45" style="display:flex;flex-direction:column;gap:4px;margin-left:58px"></div></div>
        </div>
        <div class="ctrls">
          <div class="ctl"><label for="sc45">점수 배율 <output id="sco45"></output></label><input type="range" id="sc45" min="0" max="3" step="0.1" value="1"></div>
          <p class="small" style="margin:-8px 0 0">배율을 곱한 점수로 소프트맥스를 해요. 크면 뾰족하게, 0이면 고르게 나눠요.</p>
          <div><div class="small" id="qh45" style="font-weight:600;margin-bottom:6px"></div><div class="scroll"><table id="qk45" style="font-size:14px"></table></div></div>
          <div id="mx45" aria-live="polite" style="background:var(--bg2);border-radius:10px;padding:10px 12px;font-size:15px"></div>
        </div></div>
        <h3 style="margin:24px 0 8px">어텐션 지도 (전체)</h3>
        <p class="small" style="margin:0 0 8px">가로줄 = 보는 토큰(쿼리), 세로줄 = 보이는 토큰(키). 진할수록 많이 봐요. 빗금 칸은 뒤쪽이라 가려진 곳이에요.</p>
        <div class="scroll"><div id="hm45" role="img" style="display:grid;grid-template-columns:minmax(4.7em,max-content) repeat(${n},minmax(26px,1fr));gap:2px;min-width:290px;font-size:13px"></div></div>`;
      const $ = q => el.querySelector(q), SC = $('#sc45');
      let h = 0, sel = 7, touched = false;
      const dot = (a, b) => a.reduce((s, x, k) => s + x * b[k], 0);
      const f = v => { const t = Math.abs(v) < 0.005 ? '0' : (Math.round(v * 100) / 100).toString(); return t.replace('-', '−'); };
      const weights = (i, hd = H[h], sc = +SC.value) => { const d = hd.Q[i].length, s = hd.K.slice(0, i + 1).map(k => dot(hd.Q[i], k)), z = s.map(x => x / Math.sqrt(d) * sc), m = Math.max(...z), e = z.map(x => Math.exp(x - m)), Z = e.reduce((a, b) => a + b); return { s, z, w: e.map(x => x / Z) }; };
      const pct = w => Math.round(w * 100) + '%';
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      $('#rows45').innerHTML = T.map((t, i) => `<div style="display:grid;grid-template-columns:minmax(0,7.4em) minmax(0,1fr) 3em;gap:8px;align-items:center"><button data-t="${i}" style="justify-content:flex-start;border-radius:10px;padding:0 10px;min-height:40px">${i + 1}. ${t}</button><div style="height:16px;background:var(--bg3);border-radius:6px;overflow:hidden"><i data-b="${i}" style="display:block;height:100%;width:0;background:var(--c);transition:width .25s"></i></div><b data-p="${i}" style="text-align:right;font-variant-numeric:tabular-nums;font-size:15px"></b></div>`).join('');
      const arcs = () => {
        const svg = $('#arc45'), rows = [...el.querySelectorAll('#rows45 > div')], top0 = $('#tk45').getBoundingClientRect().top;
        const ys = rows.map(r => { const b = r.getBoundingClientRect(); return b.top - top0 + b.height / 2; }), { w } = weights(sel), x0 = 56;
        let s = '';
        w.forEach((v, j) => { if (v < 0.005) return; const y1 = ys[sel], y2 = ys[j], sw = 1.5 + v * 11, op = 0.3 + 0.7 * v;
          if (j === sel) s += `<circle cx="${x0 - 12}" cy="${y1}" r="10" fill="none" stroke="var(--c)" stroke-width="${sw}" opacity="${op}"/>`;
          else { const k = Math.min(52, 14 + Math.abs(y2 - y1) * 0.22); s += `<path d="M${x0} ${y1}C${x0 - k} ${y1} ${x0 - k} ${y2} ${x0} ${y2}" fill="none" stroke="var(--c)" stroke-width="${sw}" opacity="${op}" stroke-linecap="round"/>`; } });
        svg.innerHTML = s;
      };
      const render = () => {
        const hd = H[h], { s, z, w } = weights(sel), d = hd.Q[sel].length;
        el.querySelectorAll('#hd45 button').forEach(b => { const on = +b.dataset.h === h; b.setAttribute('aria-pressed', on); b.classList.toggle('btn', on); b.classList.toggle('pri', on); });
        $('#sco45').textContent = '× ' + (+SC.value).toFixed(1);
        T.forEach((t, j) => { const b = el.querySelector(`[data-t="${j}"]`), bar = el.querySelector(`[data-b="${j}"]`), p = el.querySelector(`[data-p="${j}"]`), on = j === sel;
          b.setAttribute('aria-pressed', on); b.style.borderColor = on ? 'var(--c)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--c) 16%,var(--bg))' : ''; b.style.fontWeight = on ? '700' : '500';
          b.setAttribute('aria-label', `${t}${on ? ' (고름)' : ''}${j <= sel ? `, 가중치 ${pct(w[j])}` : ', 뒤쪽이라 볼 수 없음'}`);
          if (j <= sel) { bar.style.width = (w[j] * 100) + '%'; p.textContent = pct(w[j]); p.style.color = ''; }
          else { bar.style.width = '0'; p.textContent = '가림'; p.style.color = 'var(--ink2)'; } });
        $('#qh45').innerHTML = `쿼리 '${T[sel]}' Q = [${hd.Q[sel].map(f).join(', ')}] <span style="font-weight:400">· 칸의 뜻 ${hd.dims}</span>`;
        $('#qk45').innerHTML = `<thead><tr><th>키</th><th>K</th><th class="n">Q·K</th><th class="n">÷√${d}×배율</th><th class="n">가중치</th></tr></thead><tbody>${T.map((t, j) => j <= sel
          ? `<tr${w[j] === Math.max(...w) ? ' style="background:color-mix(in srgb,var(--c) 12%,transparent)"' : ''}><td>${t}</td><td style="font-family:var(--mono);font-size:13px;white-space:nowrap">[${hd.K[j].map(f).join(', ')}]</td><td class="n">${f(s[j])}</td><td class="n">${f(z[j])}</td><td class="n"><b>${pct(w[j])}</b></td></tr>`
          : `<tr style="color:var(--ink2)"><td>${t}</td><td colspan="4">뒤쪽이라 가림 (가중치 0)</td></tr>`).join('')}</tbody>`;
        const top = w.map((v, j) => [v, j]).sort((a, b) => b[0] - a[0]).slice(0, 3).filter(x => x[0] >= 0.005);
        $('#mx45').innerHTML = `<b>새 '${T[sel]}'</b> = ${top.map(([v, j]) => `${v.toFixed(2)} × (${T[j]}의 값)`).join(' + ')}${w.length > top.length ? ' + …' : ''}`;
        const hm = $('#hm45'); let g = '<span></span>' + T.map((t, j) => `<span class="small" style="text-align:center;font-weight:600" title="${t}">${j + 1}</span>`).join('');
        T.forEach((t, i) => { const wi = weights(i).w;
          g += `<span style="font-weight:${i === sel ? 700 : 500};color:${i === sel ? 'var(--c)' : 'var(--ink)'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${i + 1}. ${t}</span>` + T.map((_, j) => j <= i
            ? `<span data-r="${i}" style="aspect-ratio:1.25;display:grid;place-items:center;border-radius:4px;cursor:pointer;background:color-mix(in srgb,var(--c) ${Math.round(wi[j] * 100)}%,var(--bg2));color:${wi[j] > 0.5 ? '#14171f' : 'var(--ink)'};font-variant-numeric:tabular-nums;font-size:12px;outline:${i === sel ? '2px solid var(--ink)' : 'none'}">${Math.round(wi[j] * 100)}</span>`
            : `<span data-r="${i}" style="aspect-ratio:1.25;border-radius:4px;cursor:pointer;background:repeating-linear-gradient(45deg,var(--bg3) 0 3px,transparent 3px 7px)"></span>`).join(''); });
        hm.innerHTML = g; hm.setAttribute('aria-label', `${hd.name}의 어텐션 지도. 고른 토큰 ${T[sel]}의 가중치: ${w.map((v, j) => T[j] + ' ' + pct(v)).join(', ')}`);
        arcs();
      };
      el.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.t; render(); touch(); }));
      el.querySelectorAll('#hd45 button').forEach(b => b.addEventListener('click', () => { h = +b.dataset.h; render(); touch(); }));
      $('#hm45').addEventListener('click', e => { const c = e.target.closest('[data-r]'); if (c) { sel = +c.dataset.r; render(); touch(); } });
      SC.addEventListener('input', () => { render(); touch(); });
      api.ro($('#tk45'), arcs); render();
    }
  },
  concept2: [
    { h: '머리가 여러 개인 이유', html: `<p>어텐션 한 번은 한 가지 관계를 잘 봐요. 그런데 문장에는 관계가 많아요. "그것이 무엇을 가리키나", "누가 찾았나", "바로 앞 말은 뭔가". 그래서 어텐션을 여러 벌 나란히 두고, 결과를 이어 붙여요. 한 벌 한 벌을 [[어텐션 헤드]](머리)라고 불러요.</p>
      <p>머리마다 무엇을 볼지는 사람이 정해 주지 않아요. 학습하다 보면 저절로 나뉘어요. 실제 모델을 들여다보면 "바로 앞 토큰 보기" 같은 머리가 발견되기도 하지만, 사람이 이름 붙이기 어려운 머리가 훨씬 많아요.</p>` },
    { h: '긴 글은 비싸요', html: `<p>토큰이 n개면 점수도 n × n개예요. 실험의 8토큰은 칸이 64개지만, 1만 토큰이면 1억 칸이에요. 문맥이 길어질수록 어텐션 계산과 메모리가 빠르게 늘어요. 그래서 최근 모델들은 긴 글에서 모든 토큰을 다 보지 않고, <b>볼 토큰을 골라 보는</b> 방법도 써요.</p>` }
  ],
  field: {
    title: '어디를 볼지 고르는 장치, 그리고 12배',
    html: `<p>우리 팀이 쓰는 Qwen4 모델은 문맥이 아주 길면 모든 토큰을 보지 않아요. 원장 기록에 따르면 문맥이 '색인 예산'인 <b>2,048토큰</b>을 넘으면, 쿼리마다 볼 토큰을 골라 보는 희소(sparse) 어텐션이 작동해요.</p>
      <p>그런데 이 "고르는 장치"(색인기)를 계산하는 방식 하나로 속도가 크게 달랐어요. 라이브러리 옛 버전은 쿼리마다 하나씩 반복해서 계산했고, 새 버전은 한꺼번에 계산했어요. 같은 GPU 2장, 같은 설정에서 학습은 초당 <b>69 → 820토큰(약 12배)</b>, 긴 입력 읽기는 <b>161 → 2,667토큰(약 16배)</b>이 됐어요. 출력은 똑같았어요. <a href="#l-1-6" style="color:inherit">1-6</a>의 "하나씩보다 한꺼번에"가 실제로는 이만큼 차이 나요.</p>`,
    src: 'L-0242 (2026-12-10), L-0199·L-0203 (2026-12-04~05)'
  },
  quiz: [
    { q: '어텐션에서 어떤 키와의 점수 Q·K가 크다는 것은 무슨 뜻일까요?', o: ['찾는 것(쿼리)과 가진 것(키)이 잘 맞아서, 그 토큰을 더 많이 본다', '두 토큰이 문장에서 바로 붙어 있다', '그 토큰의 글자 수가 가장 많다'], a: 0,
      ex: ['맞아요. 점수가 크면 소프트맥스 뒤 가중치도 커져서, 그 토큰의 값(V)을 많이 가져와요.', '붙어 있는지와는 상관없어요. 머리 2처럼 위치를 보도록 학습된 머리에서만 그래요.', '글자 수는 점수와 관계없어요. 점수는 두 벡터의 내적이에요.'] },
    { q: '점수 [2, 0, 0]에 소프트맥스를 하면 가중치는 대략 얼마일까요? (e² ≈ 7.39)', o: ['[1, 0, 0]', '[0.79, 0.11, 0.11]', '[0.67, 0, 0.33]'], a: 1,
      ex: ['1등만 고르는 건 소프트맥스가 아니에요. 점수 0도 지수를 취하면 e⁰ = 1이라 몫이 생겨요.', '맞아요. 7.39 : 1 : 1을 합 9.39로 나누면 0.79, 0.11, 0.11이에요. 합은 1이에요.', '점수가 같은 둘째와 셋째는 가중치도 같아야 해요.'] },
    { q: "언어 모델에서 '그것'이 뒤에 나오는 '찾았다'를 볼 수 없는 이유는?", o: ['동사는 어텐션 계산에서 빠지기 때문에', '머리가 하나뿐이기 때문에', '다음 토큰을 맞히는 모델이라, 아직 나오지 않은 뒤쪽 토큰을 가려 두기 때문에'], a: 2,
      ex: ['동사도 똑같이 계산해요. 실험에서 \'찾았다\'도 앞쪽을 봤어요.', '머리가 여러 개여도 모두 뒤쪽은 가려요.', '맞아요. 뒤쪽을 볼 수 있으면 답을 미리 보고 맞히는 셈이라, 학습이 의미 없어져요.'] }
  ],
  summary: ['[[어텐션]]은 각 토큰이 앞쪽 토큰을 둘러보고, 필요한 정보를 가중치만큼 섞어 오는 계산이에요. 뒤쪽 토큰은 가려요.', '[[쿼리·키·값]]: 점수 = Q·K, 가중치 = 소프트맥스(점수), 결과 = 가중치로 섞은 V예요.', '[[어텐션 헤드]]를 여러 개 두면 서로 다른 관계를 동시에 봐요. 무엇을 볼지는 학습이 정해요.'],
  more: `<p style="margin-top:10px">토큰 n개의 Q, K, V(각 n×d)에 대해, 뒤쪽을 가리는 마스크 M(j &gt; i이면 −∞, 아니면 0)을 더해</p>
    <p style="text-align:center;font-size:18px"><code>Attention(Q, K, V) = softmax(QKᵀ / √d + M) · V</code></p>
    <p>√d로 나누는 이유는 칸 수 d가 커질수록 내적이 커져서 소프트맥스가 너무 뾰족해지는 것을 막기 위해서예요. 실험의 점수 배율은 이 값을 손으로 바꿔 본 거예요.</p>
    <pre><code>import numpy as np
K = np.array([[0,2,0,0],[0,0,0,2],[2,0,0,0],[0,0,0,2],
              [0,0,2,0],[1,0,0,0]])          # 민수 는 지갑 을 잃어버려서 그것
q = np.array([3, 0, 0, -1])                  # '그것'의 쿼리 (단순화한 예시)
s = K @ q / np.sqrt(4)                       # 점수 ÷ √d
w = np.exp(s - s.max()); w /= w.sum()        # 소프트맥스
print(np.round(w, 2))   # [0.04 0.01 0.74 0.01 0.04 0.16] → 지갑이 74%</code></pre>`
};
