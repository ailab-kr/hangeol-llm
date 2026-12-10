/* 7-3 정직하게 평가하기 */
(() => {
  const CSS = `<style>
    .w73 .stepbox{background:var(--bg);border-radius:18px;padding:16px 18px}
    .w73 .stepbox h3{font-size:17px;margin:0 0 10px;display:flex;gap:10px;align-items:center}
    .w73 .stepbox h3 i{font-style:normal;flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:14px;background:var(--ink);color:var(--bg)}
    .w73 .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px}
    .w73 label.f{display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:600}
    .w73 input[type=number],.w73 textarea{font:inherit;font-size:16px;min-height:44px;padding:0 12px;width:100%}
    .w73 textarea{padding:10px 12px;font:13px/1.5 var(--mono);resize:vertical}
    .w73 input:disabled{opacity:.6}
    .w73 .eqn{font-size:16px;background:var(--bg2);border-radius:12px;padding:10px 14px;margin:10px 0;overflow-wrap:anywhere}
    .w73 .crit{list-style:none;padding:0;margin:8px 0 0;font-size:15px}
    .w73 .crit li{display:grid;grid-template-columns:1.6em minmax(0,1fr);padding:3px 0}
    .w73 .verdict{display:inline-block;font-size:clamp(26px,4.4vw,34px);font-weight:700;letter-spacing:-.02em;padding:6px 16px;border-radius:14px;background:var(--ink);color:var(--bg)}
    .w73 .verdict[data-v=pass]{background:var(--blueb);color:#fff}
    .w73 .barrow{display:grid;grid-template-columns:minmax(0,7.5em) minmax(0,1fr) 4.2em;gap:10px;align-items:center;font-size:14px;margin:5px 0}
    .w73 .barrow div{height:16px;background:var(--bg3);border-radius:6px;overflow:hidden}
    .w73 .barrow div i{display:block;height:100%;transition:width .35s var(--ease)}
    .w73 .barrow b{text-align:right;font-variant-numeric:tabular-nums}
    .w73 .wait{color:var(--ink2);font-size:15px;margin:0}
  </style>`;
  const rngOf = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v).toFixed(1);

  // 붙여넣기 한 줄 해석: "HG73 v1 k=2 sb=0101.. sl=.. cb=.. cl=.."
  const parse = txt => {
    const m = {};
    String(txt).replace(/\b(k|sb|sl|cb|cl)=([0-9]+)/g, (_, key, v) => { m[key] = v; return ''; });
    if (!/HG73/.test(txt)) return { err: '"HG73"으로 시작하는 한 줄을 붙여 넣어 주세요(노트북 8단계 마지막 출력).' };
    for (const key of ['k', 'sb', 'sl', 'cb', 'cl']) if (!m[key]) return { err: `${key}= 값이 없어요. 줄 전체를 복사했는지 확인해 주세요.` };
    const k = +m.k, v = {};
    for (const key of ['sb', 'sl', 'cb', 'cl']) { if (!/^[01]+$/.test(m[key])) return { err: `${key}에는 0과 1만 있어야 해요.` }; v[key] = [...m[key]].map(Number); }
    if (v.sb.length !== v.sl.length || v.cb.length !== v.cl.length) return { err: '기준선과 LoRA의 문항 수가 달라요.' };
    if (!(k >= 1) || v.sb.length % k || v.cb.length % k) return { err: `문항 수가 k=${k}의 배수가 아니에요.` };
    if (v.sb.length > 5000 || v.cb.length > 5000) return { err: '문항이 너무 많아요(5000개 이하).' };
    return { k, ...v };
  };
  // 사실(k문항 묶음)마다 (LoRA − 기준선) 평균, 그리고 부트스트랩
  const perFact = (b, l, k) => { const o = []; for (let i = 0; i < b.length; i += k) { let s = 0; for (let j = i; j < i + k; j++) s += l[j] - b[j]; o.push(s / k); } return o; };
  const boot = (ds, dc, B = 4000) => {
    const r = rngOf(0), sims = new Float64Array(B);
    for (let t = 0; t < B; t++) {
      let a = 0, c = 0;
      for (let i = 0; i < ds.length; i++) a += ds[Math.floor(r() * ds.length)];
      for (let i = 0; i < dc.length; i++) c += dc[Math.floor(r() * dc.length)];
      sims[t] = 100 * (a / ds.length - c / dc.length);
    }
    sims.sort();
    return [sims[Math.floor(0.025 * B)], sims[Math.floor(0.975 * B) - 1]];
  };
  // 예시 자료(단순화한 예시): 사실 12개 × 2문항
  const EX = {
    format: { name: '예시 A · 말투만 배움', sb: '000010000100000000100000', sl: '010010010100001000110001', cb: '000000100000010000000100', cl: '010001100000010100100100' },
    real: { name: '예시 B · 공부한 사실을 꺼냄', sb: '000000100000000100000000', sl: '110111101101111101110110', cb: '000100000000001000000000', cl: '000100000010001000000000' },
    edge: { name: '예시 C · 애매함', sb: '000000000100000000010000', sl: '100000110100000001010010', cb: '000010000000000001000000', cl: '000010000000100001000000' }
  };

  (window.HG_LESSONS = window.HG_LESSONS || {})['l-7-3'] = {
    goals: [
      '거절하지 않는 [[기준선]]과 답 앞부분 채점으로 공정한 점수를 낼 수 있다.',
      '[[대조군]] 문서의 변화를 빼서 특이 이득을 구하고, 부트스트랩으로 [[신뢰구간]]을 낼 수 있다.',
      '[[사전 등록]]한 기준으로 합격·불확정·불합격을 판정하고, 말할 수 있는 것과 없는 것을 나눠 쓸 수 있다.'
    ],
    story: {
      html: `<p>줄넘기 기록을 재는데, 이번엔 <b>새 줄넘기</b>를 써서 120개에서 150개가 됐어요. 줄넘기 덕분일까요? 마침 오늘은 바람도 없고 컨디션도 좋았어요.</p>
      <p style="margin:0">정직하게 알아보려면 세 가지가 필요해요. 예전 줄넘기로도 <b>오늘</b> 다시 재 보기(기준선), 새 줄넘기를 <b>안 쓴 친구</b>도 얼마나 늘었는지 보기(대조군), 그리고 <b>재기 전에</b> "30개 이상 늘면 효과 있음"이라고 적어 두기(사전 등록). 오늘은 내 노트북 결과로 이 세 가지를 직접 해요.</p>`,
      art: `<svg viewBox="0 0 220 170" aria-hidden="true"><line x1="16" y1="140" x2="206" y2="140" stroke="var(--ink)" stroke-width="3"/><rect x="34" y="80" width="30" height="60" rx="4" fill="var(--ink2)" opacity=".5"/><rect x="70" y="40" width="30" height="100" rx="4" fill="var(--blue)"/><rect x="124" y="86" width="30" height="54" rx="4" fill="var(--ink2)" opacity=".5"/><rect x="160" y="54" width="30" height="86" rx="4" fill="var(--ink)"/><path d="M85 30v-12M175 44v-12" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><text x="67" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">공부</text><text x="157" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">대조</text></svg>`
    },
    concept: [
      { h: '1. 기준선은 공정하게', html: `<p>원래 모델이 "모르겠습니다"라고 하면 0점이에요. 그러면 학습한 모델은 <b>거절만 안 해도</b> 점수가 올라요. 그래서 노트북은 처음부터 두 모델 모두에게 같은 머리말을 줘요. "확실하지 않아도 추측해서 한 문장으로 짧게 답하세요."</p>
        <p>그리고 답의 <b>앞 40자</b>만 채점해요. 길게 쓰면 핵심값이 우연히 섞여 들어갈 수 있거든요. 노트북 5단계는 기준선의 <b>거절 비율</b>도 출력해요. 20%를 넘으면 머리말을 고치고, 반드시 <b>학습 전에</b> 다시 재요.</p>` },
      { h: '2. 대조 문서를 빼요', html: `<p>LoRA를 학습하면 공부하지 않은 내용의 점수도 바뀔 수 있어요. 짧게 답하는 말투를 배우면 우연히 맞는 답이 늘기도 하거든요. 그래서 공부하지 않은 <b>대조 문서</b>도 똑같이 시험 봐요.</p>
        <p class="eq">특이 이득 = (공부한 문서: LoRA − 기준선) − (대조 문서: LoRA − 기준선)</p>
        <p>예를 들어 공부한 문서가 8%에서 54%로(+46%p), 대조 문서가 4%에서 21%로(+17%p) 올랐다면 특이 이득은 <b>+29%p</b>예요. 대조 문서가 크게 <b>떨어졌다면</b> 학습이 원래 실력을 망가뜨린 거라 따로 확인해요.</p>` }
    ],
    lab: {
      title: '평가 활동지', sub: '노트북 결과를 붙여 넣거나, 예시로 연습해요 · 계산은 모두 이 브라우저 안에서',
      predict: { q: '공부한 문서는 +45%p, 대조 문서는 +40%p 올랐어요. 특이 이득은 얼마일까요?', o: ['+45%p', '+5%p', '+85%p'] },
      observe: `특이 이득은 (+45) − (+40) = <b>+5%p</b>예요. 둘 다 크게 올랐다면 상승의 대부분은 공부한 내용이 아니라 말투·형식 효과예요. 예시 A가 바로 이 경우예요. 예시 B처럼 공부한 쪽만 오르고 구간의 아래 끝이 0보다 크면 "꺼냈다"고 말할 수 있어요. 예시 C처럼 평균이 기준을 넘어도 구간이 0을 포함하면 <b>불확정</b>이에요. 그리고 기준을 잠그지 않고 숫자부터 보면, 판정에 "사후 변경" 표시가 붙어요.`,
      mount(el, api) {
        const st = { min: 10, drop: 5, locked: false, lockedAt: null, sawBeforeLock: false, changed: false, mode: 'paste', data: null };
        let touched = false;
        const touch = () => { if (!touched) { touched = true; api.reveal(); } };
        el.innerHTML = CSS + `<div class="w73" style="display:flex;flex-direction:column;gap:14px">
          <div class="stepbox"><h3><i>1</i>기준 잠그기 (숫자를 보기 전에)</h3>
            <div class="grid2"><label class="f" for="mn73">합격에 필요한 특이 이득(%p)<input type="number" id="mn73" min="0" max="100" step="1" value="10"></label>
              <label class="f" for="dr73">대조 문서 손상 한계(%p)<input type="number" id="dr73" min="0" max="100" step="1" value="5"></label></div>
            <div class="row" style="margin-top:10px;align-items:center"><button id="lk73" class="btn pri" aria-pressed="false">기준 잠그기</button><span class="small" id="lm73" aria-live="polite">노트북 4단계에서 적은 값과 같게 맞춰요.</span></div></div>
          <div class="stepbox"><h3><i>2</i>결과 넣기</h3>
            <div class="row" role="group" aria-label="입력 방법" id="md73"><button data-v="paste" aria-pressed="true">노트북 한 줄 붙여넣기</button><button data-v="manual" aria-pressed="false">직접 입력</button><button data-v="ex" aria-pressed="false">예시로 연습</button></div>
            <div id="ip73" style="margin-top:12px"></div>
            <p class="small" id="rd73" aria-live="polite" style="margin:8px 0 0"></p></div>
          <div class="stepbox"><h3><i>3</i>계산과 판정</h3><div id="out73"><p class="wait">결과를 넣으면 여기서 계산해요.</p></div></div></div>`;
        const q = s => el.querySelector(s);
        const inputs = {
          paste: `<label class="f" for="tx73">노트북 8단계 마지막 줄 (HG73 …)<textarea id="tx73" rows="3" spellcheck="false" placeholder="HG73 v1 k=2 sb=0000… sl=0110… cb=0000… cl=0100…"></textarea></label>`,
          manual: `<div class="grid2">${[['sb', '공부 문서 · 기준선 %'], ['sl', '공부 문서 · LoRA %'], ['cb', '대조 문서 · 기준선 %'], ['cl', '대조 문서 · LoRA %'], ['n', '문서당 시험 문항 수']].map(f => `<label class="f" for="m73${f[0]}">${f[1]}<input type="number" id="m73${f[0]}" min="${f[0] === 'n' ? 2 : 0}" max="${f[0] === 'n' ? 5000 : 100}" step="any"></label>`).join('')}</div><p class="small" style="margin:8px 0 0">직접 입력하면 문항별 정보가 없어서 구간을 <b>어림(보수적으로 넓게)</b>으로 계산해요. 정확한 구간은 붙여넣기로.</p>`,
          ex: `<div class="row" id="ex73">${Object.entries(EX).map(([k, e]) => `<button data-e="${k}" aria-pressed="false">${e.name}</button>`).join('')}</div><p class="small" style="margin:8px 0 0">예시는 사실 12개 × 2문항짜리 단순화한 예시예요. 실제 노트북 결과가 아니에요.</p>`
        };
        const setMode = m => {
          st.mode = m; st.data = null;
          q('#md73').querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === m));
          q('#ip73').innerHTML = inputs[m]; q('#rd73').textContent = '';
          if (m === 'paste') q('#tx73').addEventListener('input', e => { touch(); const r = parse(e.target.value.trim()); if (!e.target.value.trim()) { st.data = null; q('#rd73').textContent = ''; } else if (r.err) { st.data = null; q('#rd73').textContent = r.err; } else { st.data = { kind: 'vec', ...r }; q('#rd73').textContent = `읽었어요: 공부 문서 ${r.sb.length}문항, 대조 문서 ${r.cb.length}문항, 사실당 ${r.k}문항.`; } seen(); render(); });
          if (m === 'manual') q('#ip73').querySelectorAll('input').forEach(inp => inp.addEventListener('input', () => {
            touch(); const v = {}; let ok = true;
            ['sb', 'sl', 'cb', 'cl', 'n'].forEach(k => { const x = q('#m73' + k).value; if (x === '' || !isFinite(+x)) ok = false; v[k] = +x; });
            if (ok && ['sb', 'sl', 'cb', 'cl'].some(k => v[k] < 0 || v[k] > 100)) { ok = false; q('#rd73').textContent = '점수는 0~100 사이여야 해요.'; }
            else if (ok && !(v.n >= 2)) { ok = false; q('#rd73').textContent = '문항 수는 2 이상이어야 해요.'; }
            else q('#rd73').textContent = ok ? '' : '다섯 칸을 모두 채우면 계산해요.';
            st.data = ok ? { kind: 'pct', ...v } : null; seen(); render();
          }));
          if (m === 'ex') q('#ex73').addEventListener('click', e => {
            const b = e.target.closest('[data-e]'); if (!b) return; touch();
            q('#ex73').querySelectorAll('[data-e]').forEach(x => x.setAttribute('aria-pressed', x === b));
            const r = parse(`HG73 v1 k=2 sb=${EX[b.dataset.e].sb} sl=${EX[b.dataset.e].sl} cb=${EX[b.dataset.e].cb} cl=${EX[b.dataset.e].cl}`);
            st.data = { kind: 'vec', ...r }; q('#rd73').textContent = `${EX[b.dataset.e].name}: 공부·대조 각 24문항(사실 12개 × 2).`; seen(); render();
          });
        };
        const seen = () => { if (st.data && !st.locked) st.sawBeforeLock = true; };
        const compute = () => {
          const d = st.data;
          if (d.kind === 'vec') {
            const S = { b: 100 * mean(d.sb), l: 100 * mean(d.sl) }, C = { b: 100 * mean(d.cb), l: 100 * mean(d.cl) };
            const ds = perFact(d.sb, d.sl, d.k), dc = perFact(d.cb, d.cl, d.k), [lo, hi] = boot(ds, dc);
            return { S, C, gs: S.l - S.b, gc: C.l - C.b, lo, hi, how: `사실 ${ds.length}개씩 다시 뽑는 부트스트랩 4,000회` };
          }
          const p = x => x / 100, se = Math.sqrt([d.sb, d.sl, d.cb, d.cl].reduce((s, x) => s + p(x) * (1 - p(x)) / d.n, 0)) * 100;
          const gs = d.sl - d.sb, gc = d.cl - d.cb, sp = gs - gc;
          return { S: { b: d.sb, l: d.sl }, C: { b: d.cb, l: d.cl }, gs, gc, lo: sp - 1.96 * se, hi: sp + 1.96 * se, how: '네 점수를 서로 독립으로 본 어림 구간(실제보다 넓을 수 있어요)' };
        };
        const bar = (lab, v, col) => `<div class="barrow"><span>${lab}</span><div><i style="width:${Math.max(0, Math.min(100, v))}%;background:${col}"></i></div><b>${v.toFixed(1)}%</b></div>`;
        const numline = (sp, lo, hi) => {
          const a = Math.min(-20, Math.floor((lo - 5) / 10) * 10), b = Math.max(st.min + 20, Math.ceil((hi + 5) / 10) * 10), W = Math.max(280, Math.min(460, (el.clientWidth || 440) - 20)), H = 92, L = 16, R = 16, y = 52;
          const x = v => L + (v - a) / (b - a) * (W - L - R);
          let s = `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="2"/>`;
          const stepT = (b - a) > 120 ? 40 : 20;
          for (let t = Math.ceil(a / stepT) * stepT; t <= b; t += stepT) s += `<line x1="${x(t)}" x2="${x(t)}" y1="${y - 4}" y2="${y + 4}" stroke="var(--ink2)"/><text x="${x(t)}" y="${y + 22}" text-anchor="middle" font-size="13" fill="var(--ink2)">${t > 0 ? '+' + t : t}</text>`;
          s += `<line x1="${x(0)}" x2="${x(0)}" y1="${y - 30}" y2="${y + 6}" stroke="var(--ink)" stroke-width="2"/><text x="${x(0) - 5}" y="${y - 34}" text-anchor="end" font-size="13" fill="var(--ink)">0</text>`;
          s += `<line x1="${x(st.min)}" x2="${x(st.min)}" y1="${y - 30}" y2="${y + 6}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/><text x="${x(st.min) + 5}" y="${y - 34}" font-size="13" fill="var(--ink)">기준 +${st.min}</text>`;
          s += `<rect x="${x(lo)}" y="${y - 7}" width="${Math.max(2, x(hi) - x(lo))}" height="14" rx="7" fill="var(--blue)" opacity=".28"/><circle cx="${x(sp)}" cy="${y}" r="9" fill="var(--blue)" stroke="var(--bg)" stroke-width="3"/>`;
          return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;margin-top:6px" role="img" aria-label="특이 이득 ${sgn(sp)}%p, 95% 구간 ${sgn(lo)}에서 ${sgn(hi)}, 기준 +${st.min}">${s}</svg>`;
        };
        const render = () => {
          const out = q('#out73');
          if (!st.data) { out.innerHTML = '<p class="wait">결과를 넣으면 여기서 계산해요.</p>'; return; }
          const r = compute(), sp = r.gs - r.gc;
          let html = '<div class="small" style="font-weight:600">공부한 문서</div>' + bar('기준선', r.S.b, 'var(--ink2)') + bar('LoRA', r.S.l, 'var(--blue)') +
            '<div class="small" style="font-weight:600;margin-top:8px">대조 문서 (공부 안 함)</div>' + bar('기준선', r.C.b, 'var(--ink2)') + bar('LoRA', r.C.l, 'var(--ink)');
          html += `<div class="eqn">특이 이득 = (${r.S.l.toFixed(1)} − ${r.S.b.toFixed(1)}) − (${r.C.l.toFixed(1)} − ${r.C.b.toFixed(1)}) = ${sgn(r.gs)} − (${sgn(r.gc)}) = <b>${sgn(sp)}%p</b></div>`;
          html += `<div class="small">95% 구간 <b style="color:var(--ink)">${sgn(r.lo)} ~ ${sgn(r.hi)}%p</b> · ${r.how}</div>` + numline(sp, r.lo, r.hi);
          if (!st.locked) { out.innerHTML = html + '<p class="wait" style="margin-top:10px">판정은 기준을 잠근 뒤에 보여요. 1번에서 "기준 잠그기"를 눌러 주세요.</p>'; return; }
          const c1 = sp >= st.min, c2 = r.lo > 0, c3 = r.gc >= -st.drop;
          const v = !c3 ? ['불합격 (대조 손상)', 'fail'] : !c1 ? ['불합격', 'fail'] : !c2 ? ['불확정', 'unsure'] : ['합격', 'pass'];
          const can = { pass: `이 설정에서 LoRA는 공부한 문서의 핵심값을 처음 보는 형태의 질문에서 대조 문서보다 ${sgn(sp)}%p 더 많이 꺼냈다.`, unsure: `평균(${sgn(sp)}%p)은 기준을 넘었지만 구간이 0을 포함해서, 우연과 구별되지 않는다.`, fail: !c3 ? `대조 문서 점수가 ${sgn(r.gc)}%p 바뀌어 한계(−${st.drop}%p)를 넘었다. 학습이 공부하지 않은 내용의 답을 망가뜨렸을 수 있다.` : `특이 이득 ${sgn(sp)}%p로 미리 정한 기준(+${st.min}%p)에 못 미쳤다. 효과를 확인하지 못했다.` }[v[1]];
          const cannot = v[1] === 'pass' ? '말할 수 없는 것: 시드 하나의 결과라 흔들림은 아직 모르고, 다른 문서·더 큰 모델에서도 그렇다고 말할 수는 없다.' : v[1] === 'unsure' ? '말할 수 없는 것: "효과가 있다"도 "없다"도. 시드를 바꿔 다시 재거나 문항을 늘려야 한다.' : '말할 수 없는 것: "LoRA는 안 된다"처럼 넓게. 이 설정·이 자료에서의 결과일 뿐이다.';
          const flag = st.sawBeforeLock || st.changed ? `<p class="small" style="margin:10px 0 0"><b style="color:var(--ink)">사후 변경 표시</b> · ${st.changed ? '숫자를 본 뒤 기준을 바꿨어요.' : '숫자를 먼저 보고 기준을 잠갔어요.'} 실행 카드에 이 사실을 함께 적어요.</p>` : '';
          html += `<div style="margin-top:14px"><div class="bigl">사전 등록 판정</div><span class="verdict" data-v="${v[1]}" aria-live="polite">${v[0]}</span></div>
            <ul class="crit"><li><span aria-hidden="true">${c1 ? '✓' : '✕'}</span><span>특이 이득 ${sgn(sp)}%p ${c1 ? '≥' : '<'} 기준 +${st.min}%p</span></li>
            <li><span aria-hidden="true">${c2 ? '✓' : '✕'}</span><span>구간 아래 끝 ${sgn(r.lo)}%p ${c2 ? '> 0' : '≤ 0 (0을 포함)'}</span></li>
            <li><span aria-hidden="true">${c3 ? '✓' : '✕'}</span><span>대조 문서 변화 ${sgn(r.gc)}%p ${c3 ? '≥' : '<'} −${st.drop}%p</span></li></ul>
            <p style="margin:10px 0 0;font-size:16px"><b>말할 수 있는 것:</b> ${can}</p><p class="small" style="margin:6px 0 0">${cannot}</p>${flag}`;
          out.innerHTML = html;
        };
        const lockBtn = q('#lk73');
        lockBtn.addEventListener('click', () => {
          touch();
          if (!st.locked) {
            const mn = +q('#mn73').value, dr = +q('#dr73').value;
            if (!(mn >= 0) || !(dr >= 0) || q('#mn73').value === '' || q('#dr73').value === '') { q('#lm73').textContent = '두 칸에 0 이상의 숫자를 넣어 주세요.'; return; }
            if (st.lockedAt && (mn !== st.min || dr !== st.drop) && st.sawBeforeLock) st.changed = true;
            st.min = mn; st.drop = dr; st.locked = true; st.lockedAt = new Date();
            if (st.data) st.sawBeforeLock = true;
            q('#mn73').disabled = q('#dr73').disabled = true;
            lockBtn.setAttribute('aria-pressed', 'true'); lockBtn.textContent = '잠김 · 풀기';
            const hh = String(st.lockedAt.getHours()).padStart(2, '0'), mm = String(st.lockedAt.getMinutes()).padStart(2, '0');
            q('#lm73').textContent = `${hh}:${mm}에 잠갔어요: 특이 이득 ≥ +${mn}%p, 하한 > 0, 대조 ≥ −${dr}%p`;
          } else {
            st.locked = false; q('#mn73').disabled = q('#dr73').disabled = false;
            lockBtn.setAttribute('aria-pressed', 'false'); lockBtn.textContent = '기준 잠그기';
            q('#lm73').textContent = st.data ? '숫자를 본 뒤 기준을 풀었어요. 바꾸면 판정에 "사후 변경"이 표시돼요.' : '기준을 풀었어요.';
          }
          render();
        });
        q('#md73').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; touch(); setMode(b.dataset.v); render(); });
        setMode('paste'); render();
      }
    },
    concept2: [
      { h: '3. 구간을 내고, 미리 정한 기준으로 판정', html: `<p>시험 문항이 24개뿐이면 한두 문항이 운 좋게 맞아도 점수가 4~8%p씩 움직여요. 그래서 평균 하나가 아니라 [[신뢰구간]]을 내요. 노트북은 <b>부트스트랩</b>을 써요. 사실 12개 중에서 12개를 <b>중복을 허락해 다시 뽑아</b> 특이 이득을 계산하기를 5,000번 반복하고, 가운데 95%가 들어가는 범위를 구간으로 삼아요.</p>
        <p>문항이 아니라 <b>사실 단위</b>로 뽑는 이유는, 같은 사실을 묻는 두 문항은 함께 맞거나 함께 틀리기 쉬워서예요. 문항을 따로따로 뽑으면 구간이 실제보다 좁게 나와요.</p>
        <p>판정은 결과 전에 적어 둔 기준으로만 해요. 평균이 기준을 넘고 아래 끝이 0보다 크면 <b>합격</b>, 평균은 넘었는데 구간이 0을 포함하면 <b>불확정</b>, 평균이 기준에 못 미치면 <b>불합격</b>. 불확정과 불합격도 실패가 아니라 <b>결과</b>예요. 그대로 기록하고, 시드를 바꿔 잡음을 재거나(6-4) 한 번에 하나만 바꿔 다시 해요(6-2).</p>` }
    ],
    field: {
      title: '결과를 보기 전에 판정 규칙을 잠갔어요',
      html: `<p>앞선 실험(6-3)에서 우리 팀은 "합격"인 줄 알았던 결과가 거절·말투 효과였다는 걸 뒤늦게 알았어요. 그래서 다음 실험은 결과가 나오기 <b>전에</b> 규칙부터 고정했어요. 학습시킬 가상 기관 15개와 공부시키지 않을 대조 기관 15개를 짝짓고, 모든 모델에 같은 "짧게, 거절 금지" 머리말을 쓰고, 답의 앞 60자에서 핵심 사실만 채점하기로요.</p>
        <p>합격 기준도 미리 적었어요. 특이 이득 평균 <b>+5%p 이상</b>이고 95% 구간의 아래 끝이 <b>0보다 클 것</b>, 그리고 대조 기관 점수가 2%p 넘게 떨어지지 않을 것. 구간은 15쌍의 t 분포 구간과 부트스트랩 10,000회로 내기로 했어요. 규칙을 고친 기록도 모두 "결과를 보기 전"이라는 시각과 함께 남겼어요. 이 글을 쓰는 시점에 학습은 끝났고, 판정은 평가를 기다리고 있어요.</p>`,
      src: 'D-0047, L-0261 (2026-12-10)'
    },
    quiz: [
      { q: '노트북 5단계에서 기준선의 거절 비율이 30%로 나왔어요. 어떻게 할까요?', o: ['그대로 학습하고 비교한다', '머리말(SYSTEM)을 고쳐 학습 전에 기준선을 다시 잰다', '거절한 문항만 빼고 학습한 모델과 비교한다'], a: 1,
        ex: ['기준선이 거절로 0점을 많이 받으면, 학습한 모델은 거절만 안 해도 점수가 부풀어요.', '맞아요. 두 모델이 같은 조건에서 "추측이라도 답하게" 한 뒤 비교해야 공정해요. 학습 전에 고쳐야 해요.', '문항을 골라내면 시험지가 바뀌어요. 시험지는 그대로 두고 조건을 공정하게 맞춰요.'] },
      { q: '특이 이득 평균 +11%p, 95% 구간 −3 ~ +25%p. 기준이 "+10%p 이상, 아래 끝 > 0"이라면?', o: ['합격', '불확정', '불합격'], a: 1,
        ex: ['평균은 넘었지만 아래 끝이 0보다 작아요. 두 조건을 모두 만족해야 합격이에요.', '맞아요. 평균은 기준을 넘었지만 구간이 0을 포함해서 우연과 구별되지 않아요.', '평균이 기준(+10)을 넘었으니 불합격이라고 하기엔 이르러요. "아직 모른다"가 정확해요.'] },
      { q: '결과를 본 뒤, 기준을 +10%p에서 +5%p로 낮추면 합격이 돼요. 정직한 행동은?', o: ['기준을 낮추고 합격으로 발표한다', '원래 기준의 판정을 보고하고, 기준을 바꾸고 싶다면 그 사실과 이유를 함께 적는다', '결과를 버리고 처음부터 다시 한다'], a: 1,
        ex: ['결과를 본 뒤 기준을 바꾸면 원하는 결론을 고르는 것과 같아요.', '맞아요. 사전 등록 기준의 판정이 공식 결과예요. 새 기준은 다음 실험에 미리 등록해 확인해요.', '버리면 기록이 사라져요. 실패한 결과도 다음 실험의 중요한 단서예요.'] }
    ],
    summary: ['공정한 [[기준선]]: 같은 모델·같은 "추측해서 짧게" 머리말, 답 앞 40자만 채점. 거절이 많으면 학습 전에 고쳐요.', '특이 이득 = (공부 문서 상승) − (대조 문서 상승). 사실 단위 부트스트랩으로 95% [[신뢰구간]]을 내요.', '[[사전 등록]]한 기준으로만 판정하고, 불확정·불합격도 그대로 기록해요. 말할 수 있는 것과 없는 것을 나눠 써요.'],
    more: `<p style="margin-top:10px">사실 f마다 d<sub>f</sub> = (그 사실 문항들의 LoRA 점수 − 기준선 점수)의 평균이라 하면</p>
      <p style="text-align:center;font-size:17px"><code>특이 이득 = 평균(d<sub>f</sub>, 공부 문서) − 평균(d<sub>f</sub>, 대조 문서)</code></p>
      <p>부트스트랩은 두 문서의 d<sub>f</sub>를 각각 중복 허용으로 다시 뽑아 이 값을 반복 계산하고, 2.5%와 97.5% 자리를 구간으로 삼아요. 노트북 8단계와 같은 코드예요.</p>
      <pre><code>import numpy as np
def per_fact(diff, fid):
    return np.array([diff[fid == f].mean() for f in np.unique(fid)])

ds_f = per_fact(sl - sb, fid_s)      # 공부 문서: 사실별 (LoRA − 기준선)
dc_f = per_fact(cl - cb, fid_c)      # 대조 문서
spec = 100 * (ds_f.mean() - dc_f.mean())

rng = np.random.default_rng(0)
sims = [rng.choice(ds_f, len(ds_f)).mean() - rng.choice(dc_f, len(dc_f)).mean()
        for _ in range(5000)]
lo, hi = np.percentile(np.array(sims) * 100, [2.5, 97.5])
print(f"특이 이득 {spec:+.1f}%p, 95% 구간 [{lo:+.1f}, {hi:+.1f}]")</code></pre>`
  };
})();
