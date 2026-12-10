/* special scenes (b) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* 2022-11 ChatGPT race · 2023-03 GPT-4 exams · 2024-09 thinking time · 2025-01 DeepSeek shock · 2026-12 spiral of months.
   Numbers come from the month data or from the sources named in each scene's caption. Illustrative parts are tagged "단순화한 예시". */
(function () {
  const S = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const PAL = () => isDark() ? { ink: '#eef1fa', ink2: '#a9b1c6', blue: '#7d92ff', bg: '#0c1020' } : { ink: '#14171f', ink2: '#4a5162', blue: '#1f3bd6', bg: '#ffffff' };
  const YEL = '#ffc933';
  const EX = '<span class="hgb-ex">단순화한 예시</span>';

  function style() {
    if (document.getElementById('hgb-css')) return;
    const s = document.createElement('style'); s.id = 'hgb-css';
    s.textContent = `
.hgb{display:grid;gap:16px}
.hgb-card{background:var(--bg);border-radius:16px;padding:16px 18px;min-width:0}
.hgb-h{font-size:17px;font-weight:700;margin:0 0 6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.hgb-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hgb .seg{flex-wrap:wrap;max-width:100%;border-radius:22px}
.hgb-ex{font-size:12px;font-weight:600;color:var(--ink2);background:var(--bg3);border-radius:999px;padding:2px 9px;white-space:nowrap}
.hgb-note{font-size:13px;color:var(--ink2);margin:8px 0 0;line-height:1.55}
.hgb-two{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:16px}
.hgb-range{width:100%;accent-color:var(--blue);margin:6px 0}
.hgb-big{font:700 clamp(36px,7vw,56px)/1 var(--mono);letter-spacing:-.04em;color:var(--blue);font-variant-numeric:tabular-nums}
.hgb-clock{font:700 clamp(26px,5.5vw,40px)/1.1 var(--mono);letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.hgb-lanes{display:grid;gap:10px;margin-top:14px}
.hgb-lane{display:grid;grid-template-columns:minmax(0,6.5em) minmax(0,1fr) 5.2em;gap:10px;align-items:center;font-size:15px}
.hgb-lane>b{font-variant-numeric:tabular-nums;text-align:right;font-size:14px;color:var(--ink2);font-weight:600}
.hgb-lane.done>b{color:var(--ink)}.hgb-lane.hi.done>b{color:var(--blue)}
.hgb-track{position:relative;height:34px;background:var(--bg2);border-radius:10px}
.hgb-run{position:absolute;top:0;bottom:0;left:0;border-radius:10px;background:var(--bg3)}
.hgb-lane.hi .hgb-run{background:color-mix(in srgb,var(--blue) 22%,transparent)}
.hgb-dot{position:absolute;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:var(--ink2);color:var(--bg);display:grid;place-items:center;font-size:12px;font-weight:700}
.hgb-lane.hi .hgb-dot{background:var(--blueb);color:#fff}
.hgb-fin{position:absolute;right:-1px;top:-5px;bottom:-5px;width:3px;background:var(--ink);border-radius:2px}
.hgb-cp{position:absolute;top:50%;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:var(--ink);opacity:.2;transition:opacity .3s}
.hgb-cp.on{opacity:.9}
.hgb-msgline{min-height:1.6em;font-weight:600;margin-top:12px}
.hgb-chat{display:grid;gap:8px;min-height:170px;align-content:start;margin-top:10px}
.hgb-msg{max-width:90%;padding:10px 14px;border-radius:16px;font-size:15px;line-height:1.6;white-space:pre-wrap}
.hgb-msg.u{justify-self:end;background:var(--ink);color:var(--bg);border-bottom-right-radius:5px}
.hgb-msg.a{justify-self:start;background:var(--bg2);border-bottom-left-radius:5px}
.hgb-msg.base{font-family:var(--mono);font-size:13.5px;color:var(--ink2)}
.hgb-caret::after{content:"▍";animation:hgbbl 1s steps(1) infinite;color:var(--blue)}
@keyframes hgbbl{50%{opacity:0}}
.hgb-db{display:grid;gap:2px;margin-top:8px}
.hgb-row{display:grid;grid-template-columns:minmax(0,140px) minmax(0,1fr);gap:12px;align-items:center;padding:6px 8px;border-radius:10px;font-size:14px}
.hgb-row:hover,.hgb-row.on{background:var(--bg2)}
.hgb-row:focus-visible{outline:3px solid var(--yel);outline-offset:1px}
.hgb-tr{position:relative;height:22px}
.hgb-tr::before{content:"";position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:var(--bg3)}
.hgb-mid{position:absolute;left:50%;top:-3px;bottom:-3px;width:2px;background:var(--bg3)}
.hgb-lk{position:absolute;top:50%;height:4px;margin-top:-2px;background:color-mix(in srgb,var(--blue) 30%,transparent);border-radius:2px}
.hgb-rg{position:absolute;top:50%;height:12px;margin-top:-6px;border-radius:6px}
.hgb-rg.a{background:color-mix(in srgb,var(--ink2) 28%,transparent)}.hgb-rg.b{background:color-mix(in srgb,var(--blue) 32%,transparent)}
.hgb-pt{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%}
.hgb-pt.a{background:var(--bg);box-shadow:inset 0 0 0 3px var(--ink2)}.hgb-pt.b{background:var(--blue)}
.hgb-mv .hgb-pt,.hgb-mv .hgb-lk,.hgb-mv .hgb-rg{transition:left .9s var(--ease),width .9s var(--ease)}
.hgb-axis{display:flex;justify-content:space-between;font-size:12px;color:var(--ink2);padding:0 8px 0 160px;font-variant-numeric:tabular-nums}
.hgb-key{display:flex;gap:14px;flex-wrap:wrap;font-size:14px;color:var(--ink2);align-items:center}
.hgb-key i{display:inline-block;width:12px;height:12px;border-radius:50%;vertical-align:-1px;margin-right:6px}
.hgb-detail{min-height:3.4em;background:var(--bg2);border-radius:12px;padding:10px 14px;margin-top:10px;font-size:15px;line-height:1.55}
.hgb-tiles{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:4px;margin-top:12px}
.hgb-tiles i{aspect-ratio:1;border-radius:4px;background:var(--bg3);position:relative;overflow:hidden}
.hgb-tiles i b{position:absolute;inset:0;background:var(--blue);transform-origin:left;transition:transform .5s var(--ease)}
.hgb-svg{position:relative;min-height:280px}.hgb-svg svg{display:block;width:100%;height:100%;position:absolute;inset:0}
.hgb-svg g[tabindex]{cursor:pointer;outline:none}.hgb-svg g[tabindex]:focus-visible .ring{stroke:var(--yel);stroke-width:4}
.hgb-steps{display:grid;gap:6px;margin-top:10px}
.hgb-step{background:var(--bg2);border-radius:10px;padding:8px 12px;font-size:15px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s var(--ease)}
.hgb-step.on{opacity:1;transform:none}
.hgb-step.ans{background:color-mix(in srgb,var(--blue) 14%,var(--bg))}.hgb-step.ans b{color:var(--blue)}
.hgb-step.bad{background:var(--bg3)}
.hgb-step small{display:block;font-size:12px;color:var(--ink2)}
.hgb-tl{display:grid;gap:8px;margin-top:10px}
.hgb-ev{display:grid;grid-template-columns:7.4em minmax(0,1fr);gap:10px;padding:10px 12px;border-radius:12px;background:var(--bg2);opacity:.3;transition:opacity .45s;font-size:15px}
.hgb-ev.on{opacity:1}.hgb-ev .d{font:600 13px var(--mono);color:var(--ink2);padding-top:2px}
.hgb-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.hgb-stat{background:var(--bg2);border-radius:12px;padding:10px 12px}.hgb-stat b{display:block;font:700 clamp(19px,3.6vw,26px)/1.15 var(--mono);letter-spacing:-.03em;font-variant-numeric:tabular-nums}.hgb-stat span{font-size:12.5px;color:var(--ink2)}
.hgb-stat.hi b{color:var(--blue)}
.hgb-sp{position:relative;height:clamp(380px,62vw,540px);border-radius:16px;background:var(--bg);overflow:hidden}
.hgb-yr{position:absolute;left:0;top:0;font:600 12px var(--mono);color:var(--ink2);pointer-events:none;white-space:nowrap;transition:opacity .2s}
.hgb-now{position:absolute;left:0;top:0;pointer-events:none;background:var(--ink);color:var(--bg);font-size:13px;font-weight:700;padding:4px 10px;border-radius:999px;white-space:nowrap}
.hgb-sel{font:inherit;font-size:15px;min-height:44px;border-radius:999px;border:0;background:var(--bg3);color:var(--ink);padding:0 14px;max-width:100%}
.hgb-sel:focus-visible{outline:3px solid var(--yel);outline-offset:2px}
@media(max-width:700px){.hgb-two{grid-template-columns:minmax(0,1fr)}.hgb-row{grid-template-columns:minmax(0,1fr);gap:2px}.hgb-axis{padding:0 8px}.hgb-stats{grid-template-columns:minmax(0,1fr)}.hgb-lane{grid-template-columns:minmax(0,5.2em) minmax(0,1fr) 4.4em;gap:8px;font-size:14px}.hgb-ev{grid-template-columns:minmax(0,1fr);gap:2px}}
@media(prefers-reduced-motion:reduce){.hgb *{transition:none!important;animation:none!important}}`;
    document.head.appendChild(s);
  }
  // rAF loop bound to the element's life; returns stop()
  function loop(el, api, fn) {
    let raf = 0, dead = false, t0 = 0;
    const stop = () => { dead = true; cancelAnimationFrame(raf); };
    const f = t => { if (dead) return; if (!el.isConnected) return stop(); if (!t0) t0 = t; if (fn((t - t0) / 1000) === false) return stop(); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); api.cleanup(stop); return stop;
  }
  const seg = (name, opts, cur) => `<div class="seg" role="group" aria-label="${name}">${opts.map(([k, l]) => `<button type="button" data-v="${k}" aria-pressed="${k === cur}">${l}</button>`).join('')}</div>`;
  const pressSeg = (root, b) => root.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));

  /* ================= 2022-11 · ChatGPT: race to 100 million ================= */
  S['2022-11'] = function (el, x, api) {
    style();
    const DAY = 30.44, t0 = +new Date(x.date || '2022-11-30');
    const pts = ((x.viz && x.viz.data && x.viz.data.points) || []).map(p => [(+new Date(p.t) - t0) / 864e5 / DAY, Math.min(1, (+p.value || 0) / 1e8), p]).filter(p => p[0] >= 0).sort((a, b) => a[0] - b[0]);
    const cg = pts.length >= 2 && pts[pts.length - 1][1] >= 1 ? pts : [[0, 0], [5 / DAY, .01], [2, 1]];
    const R = [
      { n: 'ChatGPT', f: cg[cg.length - 1][0], pts: cg, hi: 1, lab: '2개월' },
      { n: 'TikTok', f: 9, lab: '9개월', sub: '세계 출시 후' },
      { n: 'Instagram', f: 30, lab: '2년 반' }];
    const MAX = 30;
    el.innerHTML = `<div class="hgb">
      <div class="hgb-card"><div class="hgb-h">누가 먼저 사용자 1억 명에 닿을까?</div>
        <div class="hgb-ctl"><button type="button" class="btn pri" data-play>▶ 경주 시작</button><span class="hgb-clock" aria-live="off" data-clock>0일</span></div>
        <label class="small" style="display:block;margin-top:10px">시간을 직접 끌어 보세요 <input class="hgb-range" type="range" min="0" max="${MAX}" step="0.05" value="0" data-t aria-label="출발 후 지난 개월 수"></label>
        <div class="hgb-lanes">${R.map((r, i) => `<div class="hgb-lane${r.hi ? ' hi' : ''}" data-i="${i}"><span><b>${r.n}</b>${r.sub ? `<br><small class="small">${r.sub}</small>` : ''}</span><div class="hgb-track"><div class="hgb-run"></div>${r.pts ? r.pts.slice(1, -1).map(p => `<span class="hgb-cp" style="left:calc(13px + ${p[1]} * (100% - 26px))" data-m="${p[0]}" title="${p[2] ? `${p[2].t} · ${api.fmt(p[2].value)}명` : ''}"></span>`).join('') : ''}<div class="hgb-fin" title="1억 명"></div><div class="hgb-dot">${i + 1}</div></div><b>—</b></div>`).join('')}</div>
        <p class="hgb-msgline" aria-live="polite" data-msg></p>
        <p class="hgb-note">결승선 = 사용자 1억 명. ChatGPT는 공개 5일 만의 100만 명(회사 발표), 12월 약 5,700만 명(UBS 추정)을 거쳐 1월에 월간 사용자 1억 명으로 추정됐어요(UBS·Similarweb). TikTok 약 9개월, Instagram 2년 반은 같은 Reuters 기사에 실린 Sensor Tower 자료예요. 알려진 점 사이는 고른 속도로 그렸어요(단순화).</p></div>
      <div class="hgb-card"><div class="hgb-h">무엇이 달라졌나: 같은 질문, 두 모델 ${EX}</div>
        ${seg('모델 고르기', [['base', '사전학습만 한 모델'], ['rlhf', '사람 피드백으로 다듬은 모델']], 'base')}
        <div class="hgb-chat" data-chat></div>
        <p class="hgb-note" data-why></p></div></div>`;
    const lanes = [...el.querySelectorAll('.hgb-lane')], clock = el.querySelector('[data-clock]'), rng = el.querySelector('[data-t]'), msg = el.querySelector('[data-msg]');
    const at = (p, m) => { for (let k = 1; k < p.length; k++) if (m <= p[k][0]) { const a = p[k - 1], b = p[k]; return a[1] + (b[1] - a[1]) * (m - a[0]) / Math.max(1e-6, b[0] - a[0]); } return 1; };
    const show = m => {
      rng.value = m; clock.textContent = m < 1 ? `${Math.round(m * DAY)}일` : m < 12 ? `${m.toFixed(1)}개월` : `${Math.floor(m / 12)}년 ${(m % 12).toFixed(0)}개월`;
      R.forEach((r, i) => { const p = r.pts ? at(r.pts, m) : Math.min(1, m / r.f), L = lanes[i], done = m >= r.f;
        L.querySelector('.hgb-dot').style.left = `calc(13px + ${p} * (100% - 26px))`; L.querySelector('.hgb-run').style.width = `calc(${p} * (100% - 26px) + 26px)`;
        L.classList.toggle('done', done); L.querySelector(':scope>b').textContent = done ? r.lab + ' ✓' : '—';
        L.querySelectorAll('.hgb-cp').forEach(c => c.classList.toggle('on', m >= +c.dataset.m)); });
      msg.textContent = m >= 30 ? 'ChatGPT가 1억 명에 닿는 동안, TikTok은 9개월, Instagram은 2년 반을 달려야 했어요.' : m >= 9 ? 'TikTok도 도착. Instagram은 아직 한참 남았어요.' : m >= R[0].f ? 'ChatGPT 도착! 다른 둘은 아직 출발선 근처예요.' : m > 0 ? 'ChatGPT가 앞서 달려요…' : '';
    };
    let stop = null;
    el.querySelector('[data-play]').addEventListener('click', e => {
      if (stop) stop(); e.currentTarget.textContent = '↺ 다시 달리기';
      if (still()) return show(MAX);
      const D = 9; stop = loop(el, api, s => { const k = Math.min(1, s / D); show(MAX * k * k); return k < 1; }); // slow start so the short ChatGPT run is visible
    });
    rng.addEventListener('input', () => { if (stop) stop(); show(+rng.value); });
    show(0);
    // chat mock (modelled on the example in OpenAI's InstructGPT post)
    const Q = '광합성을 초등학생에게 설명해 줘.';
    const A = {
      base: ['광합성을 중학생에게 설명해 줘.\n광합성을 고등학생에게 설명해 줘.\n호흡을 초등학생에게 설명해 줘.\n다음 중 광합성에 필요한 것을 모두 고르시오. ① 물 ② …', '사전학습만 한 모델은 인터넷 문서를 "이어 쓰는" 법만 배웠어요. 질문을 받아도 비슷한 문서(문제집 같은 것)를 계속 써 내려가요.'],
      rlhf: ['좋아요! 식물은 잎에서 스스로 밥을 만들어요. 재료는 뿌리로 마신 물과 공기 속 이산화탄소, 그리고 햇빛이에요. 밥을 만들고 나면 우리가 숨 쉬는 산소를 내보내요. 그래서 식물을 "햇빛으로 요리하는 요리사"라고 부를 수 있어요.', '사람이 여러 답 중 더 좋은 답을 고른 피드백(RLHF)으로 다듬으면, 질문 의도에 맞춰 대화하듯 답해요. ChatGPT는 이 방식으로 만든 InstructGPT의 형제 모델이에요.']};
    const chat = el.querySelector('[data-chat]'), why = el.querySelector('[data-why]'); let cstop = null;
    const talk = k => {
      if (cstop) cstop(); const [ans, w] = A[k]; why.textContent = w;
      chat.innerHTML = `<div class="hgb-msg u">${api.esc(Q)}</div><div class="hgb-msg a${k === 'base' ? ' base' : ''} hgb-caret" aria-live="polite"></div>`;
      const b = chat.lastChild; if (still()) { b.textContent = ans; b.classList.remove('hgb-caret'); return; }
      cstop = loop(el, api, s => { const n = Math.min(ans.length, Math.floor(Math.max(0, s - .35) * 38)); b.textContent = ans.slice(0, n); if (n >= ans.length) { b.classList.remove('hgb-caret'); return false; } });
    };
    const sg = el.querySelector('.seg'); sg.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { pressSeg(sg, b); talk(b.dataset.v); }));
    talk('base');
  };
  S['2022-11'].note = '출처의 숫자로 그린 경주 · 대화는 단순화한 예시';

  /* ================= 2023-03 · GPT-4: exam percentiles ================= */
  S['2023-03'] = function (el, x, api) {
    style();
    // OpenAI GPT-4 Technical Report (arXiv 2303.08774), Table 1. [GPT-4 score, [lo,hi] percentile], [GPT-3.5 ...]
    const E = [
      ['미국 변호사 시험(UBE)', '298/400', [90, 90], '213/400', [10, 10]],
      ['LSAT (로스쿨 입학)', '163점', [88, 88], '149점', [40, 40]],
      ['SAT 읽기·쓰기', '710/800', [93, 93], '670/800', [87, 87]],
      ['SAT 수학', '700/800', [89, 89], '590/800', [70, 70]],
      ['GRE 수리', '163/170', [80, 80], '147/170', [25, 25]],
      ['GRE 언어', '169/170', [99, 99], '154/170', [63, 63]],
      ['GRE 작문', '4/6', [54, 54], '4/6', [54, 54]],
      ['생물 올림피아드 준결선', '87/150', [99, 100], '43/150', [31, 33]],
      ['AP 미적분 BC', '5점 중 4', [43, 59], '5점 중 1', [0, 7]],
      ['AP 화학', '5점 중 4', [71, 88], '5점 중 2', [22, 46]],
      ['AP 영문학', '5점 중 2', [8, 22], '5점 중 2', [8, 22]],
      ['코드포스 (프로그래밍 대회)', '392점', [0, 5], '260점', [0, 5], 1]].map((r, i) => ({ n: r[0], s4: r[1], p4: r[2], s3: r[3], p3: r[4], low: r[5], i }));
    const mid = p => (p[0] + p[1]) / 2;
    let top = false, order = 'doc', on = 0;
    el.innerHTML = `<div class="hgb"><div class="hgb-card">
      <div class="hgb-h">사람용 시험, 응시자 중 어디쯤일까?</div>
      <div class="hgb-ctl">${seg('정렬', [['doc', '보고서 순'], ['gain', '많이 오른 순']], 'doc')}<button type="button" aria-pressed="false" data-top>사람 상위 몇 %로 보기</button><button type="button" data-re>↺ 다시 보기</button></div>
      <div class="hgb-key" style="margin-top:12px"><span><i style="background:var(--bg);box-shadow:inset 0 0 0 3px var(--ink2)"></i>GPT-3.5</span><span><i style="background:var(--blue)"></i>GPT-4</span><span>옅은 막대 = 점수 구간에 해당하는 범위</span></div>
      <div class="hgb-db" data-db></div><div class="hgb-axis" data-ax></div>
      <div class="hgb-detail" aria-live="polite" data-det></div>
      <p class="hgb-note">OpenAI GPT-4 기술 보고서(2023-03) 표 1의 추정 백분위. AP는 점수(1~5)에 해당하는 백분위 구간이에요. 가운데 세로선은 중간 응시자(50). 변호사 시험 백분위는 비교 집단을 바꾸면 더 낮아진다는 재평가 연구도 있어요.</p></div></div>`;
    const db = el.querySelector('[data-db]'), det = el.querySelector('[data-det]'), ax = el.querySelector('[data-ax]');
    const ptxt = (p, low) => low ? (top ? '하위 5% 안' : '5백분위 미만') : p[0] === p[1] ? (top ? `상위 약 ${Math.max(1, 100 - p[0])}%` : `약 ${p[0]}백분위`) : (top ? `상위 ${Math.max(0, 100 - p[1])}~${100 - p[0]}%` : `${p[0]}~${p[1]}백분위`);
    const rank = (p, low) => low ? '100명 중 95등보다 뒤' : `100명 중 약 ${Math.max(1, Math.round(100 - mid(p)))}등`;
    const detail = () => { const r = E[on]; det.innerHTML = `<b>${api.esc(r.n)}</b><br>GPT-4 ${api.esc(r.s4)} · <b style="color:var(--blue)">${ptxt(r.p4, r.low)}</b> (${rank(r.p4, r.low)}) <br>GPT-3.5 ${api.esc(r.s3)} · ${ptxt(r.p3, r.low)} (${rank(r.p3, r.low)})`; db.querySelectorAll('.hgb-row').forEach(w => w.classList.toggle('on', +w.dataset.i === on)); };
    const axis = () => { ax.innerHTML = (top ? ['상위 100%', '75%', '50%', '25%', '상위 0%'] : ['0', '25', '50 (중간)', '75', '100']).map(t => `<span>${t}</span>`).join(''); };
    const build = grow => {
      const rows = E.slice().sort((a, b) => order === 'gain' ? (mid(b.p4) - mid(b.p3)) - (mid(a.p4) - mid(a.p3)) || a.i - b.i : a.i - b.i);
      db.classList.remove('hgb-mv');
      db.innerHTML = rows.map(r => `<div class="hgb-row" tabindex="0" data-i="${r.i}" aria-label="${api.esc(r.n)}: GPT-4 ${ptxt(r.p4, r.low)}, GPT-3.5 ${ptxt(r.p3, r.low)}"><span>${api.esc(r.n)}</span><div class="hgb-tr"><span class="hgb-mid"></span>${r.p3[0] !== r.p3[1] ? `<span class="hgb-rg a" style="left:${r.p3[0]}%;width:${r.p3[1] - r.p3[0]}%"></span>` : ''}<span class="hgb-rg b" style="left:${grow ? r.p3[0] : r.p4[0]}%;width:${grow ? r.p3[1] - r.p3[0] : r.p4[1] - r.p4[0]}%"></span><span class="hgb-lk" style="left:${mid(r.p3)}%;width:${grow ? 0 : Math.max(0, mid(r.p4) - mid(r.p3))}%"></span><span class="hgb-pt a" style="left:${mid(r.p3)}%"></span><span class="hgb-pt b" style="left:${grow ? mid(r.p3) : mid(r.p4)}%"></span></div></div>`).join('');
      db.querySelectorAll('.hgb-row').forEach(w => { const go = () => { on = +w.dataset.i; detail(); }; w.addEventListener('mouseenter', go); w.addEventListener('focus', go); w.addEventListener('click', go); });
      detail();
      if (grow && !still()) {
        void db.offsetWidth; db.classList.add('hgb-mv');
        rows.forEach((r, k) => setTimeout(() => { if (!el.isConnected) return; const w = db.querySelector(`[data-i="${r.i}"]`); if (!w) return;
          w.querySelector('.hgb-pt.b').style.left = mid(r.p4) + '%'; const g = w.querySelector('.hgb-rg.b'); g.style.left = r.p4[0] + '%'; g.style.width = (r.p4[1] - r.p4[0]) + '%';
          w.querySelector('.hgb-lk').style.width = Math.max(0, mid(r.p4) - mid(r.p3)) + '%'; }, 250 + k * 90));
      } else if (grow) build(false);
    };
    const sg = el.querySelector('.seg'); sg.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { pressSeg(sg, b); order = b.dataset.v; build(false); }));
    const tb = el.querySelector('[data-top]'); tb.addEventListener('click', () => { top = !top; tb.setAttribute('aria-pressed', top); axis(); build(false); });
    el.querySelector('[data-re]').addEventListener('click', () => build(true));
    axis(); build(true);
  };
  S['2023-03'].note = 'OpenAI GPT-4 기술 보고서 표 1의 숫자';

  /* ================= 2024-09 · o1: thinking time ================= */
  S['2024-09'] = function (el, x, api) {
    style();
    // OpenAI, "Learning to Reason with LLMs" (2024-09-12): AIME 2024, 15 problems.
    const P = [
      { lab: '바로 답하기 · GPT-4o', acc: 9.3, sol: 1.4, n: 0, why: '생각을 길게 하지 않고 바로 답하면 15문제 중 평균 1~2문제.' },
      { lab: 'o1 · 답안 1개', acc: 74.4, sol: 11.2, n: 1, why: '답하기 전에 긴 사고의 사슬을 만드는 o1. 같은 시험에서 한 번만 풀어도 74.4%.' },
      { lab: 'o1 · 답안 64개 다수결', acc: 83.3, sol: 12.5, n: 64, why: '같은 문제를 64번 풀게 하고 가장 많이 나온 답을 고르면 83.3%.' },
      { lab: 'o1 · 답안 1000개 채점 후 선택', acc: 93, sol: 13.9, n: 1000, why: '1000번 풀고 학습된 채점기로 가장 좋은 답을 고르면 93%. 시험 시간에 계산을 더 쓸수록 점수가 올라요.' }];
    let k = 1;
    el.innerHTML = `<div class="hgb">
      <div class="hgb-card"><div class="hgb-h">생각에 쓰는 계산을 늘리면?</div>
        <div class="hgb-two"><div><div class="fig hgb-svg" data-ch><svg aria-hidden="true"></svg></div></div>
          <div><label class="small" for="hgb-th">생각 시간(시험 때 쓰는 계산)</label><input id="hgb-th" class="hgb-range" type="range" min="0" max="3" step="1" value="1">
            <div class="small" data-lab style="font-weight:600;color:var(--ink)"></div>
            <div class="hgb-big" aria-live="polite" data-acc></div><div class="small" data-sol></div>
            <div class="hgb-tiles" aria-hidden="true">${'<i><b></b></i>'.repeat(15)}</div>
            <p class="hgb-note" data-why></p>
            <button type="button" class="btn pri" data-auto>▶ 생각 늘려 보기</button></div></div>
        <p class="hgb-note">AIME 2024(미국 수학 경시, 15문제) 정답률. OpenAI "Learning to Reason with LLMs"(2024-09-12) 부록 표(한 번 풀기·64번 다수결)와 본문(1000개 재순위 93%)의 수치예요. OpenAI가 함께 공개한 '계산량-정확도' 그래프는 눈금 숫자가 없어서, 여기서는 문제당 답안 수(로그 눈금)로 나타냈어요. 점 사이의 점선은 이어 본 것(단순화).</p></div>
      <div class="hgb-card"><div class="hgb-h">사고의 사슬 들여다보기 ${EX}</div>
        <p style="margin:0 0 8px">야구 방망이와 공이 합쳐서 1,100원이에요. 방망이는 공보다 1,000원 비싸요. 공은 얼마일까요?</p>
        <div class="hgb-ctl"><button type="button" data-fast>바로 답하기</button><button type="button" class="btn pri" data-slow>생각하며 풀기</button></div>
        <div class="hgb-steps" aria-live="polite" data-steps></div>
        <p class="hgb-note">사람도 헷갈리는 유명한 문제로 만든 예시예요. 모델의 실제 출력이 아니에요. 핵심은 중간 단계를 적고 스스로 검산하면 직감의 실수를 잡을 수 있다는 점이에요.</p></div></div>`;
    const ch = el.querySelector('[data-ch]'), svg = ch.querySelector('svg'), rg = el.querySelector('#hgb-th');
    const draw = () => {
      const W = ch.clientWidth, H = ch.clientHeight; if (!W) return; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const L = 40, Rr = 16, T = 16, B = 46, c0 = L + 34, sx = n => n === 0 ? L + 14 : c0 + 20 + Math.log10(n) / 3 * (W - Rr - c0 - 30), sy = v => T + (1 - v / 100) * (H - T - B);
      let o = ''; [0, 25, 50, 75, 100].forEach(v => o += `<line x1="${L}" x2="${W - Rr}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--bg3)"/><text x="${L - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="12" fill="var(--ink2)">${v}%</text>`);
      o += `<line x1="${c0}" x2="${c0}" y1="${T}" y2="${H - B}" stroke="var(--bg3)" stroke-dasharray="3 4"/>`;
      [[0, '바로'], [1, '1개'], [64, '64개'], [1000, '1000개']].forEach(([n, t]) => o += `<text x="${sx(n)}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="var(--ink2)">${t}</text>`);
      o += `<text x="${(c0 + W - Rr) / 2}" y="${H - 6}" text-anchor="middle" font-size="12" fill="var(--ink2)">문제당 답안 수 (로그 눈금) →</text>`;
      o += `<path d="${P.slice(1).map((p, i) => `${i ? 'L' : 'M'}${sx(p.n)} ${sy(p.acc)}`).join('')}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-dasharray="6 5" opacity=".55"/>`;
      P.forEach((p, i) => { const cx = sx(p.n), cy = sy(p.acc), cur = i === k;
        o += `${cur ? `<circle cx="${cx}" cy="${cy}" r="15" fill="${YEL}" opacity=".45"/>` : ''}<circle cx="${cx}" cy="${cy}" r="${cur ? 8 : 6}" fill="${i ? 'var(--blue)' : 'var(--ink2)'}" stroke="var(--bg)" stroke-width="2"/><text x="${cx + (i === 3 ? -12 : 10)}" y="${cy - 12}" text-anchor="${i === 3 ? 'end' : 'start'}" font-size="13" font-weight="700" fill="var(--ink)">${p.acc}%</text>`; });
      svg.innerHTML = o;
    };
    const set = i => {
      k = i; rg.value = i; const p = P[i]; rg.setAttribute('aria-valuetext', `${p.lab}, 정답률 ${p.acc}%`);
      el.querySelector('[data-lab]').textContent = p.lab; el.querySelector('[data-acc]').textContent = p.acc + '%';
      el.querySelector('[data-sol]').textContent = `15문제 중 평균 ${p.sol}개 정답`; el.querySelector('[data-why]').textContent = p.why;
      el.querySelectorAll('.hgb-tiles b').forEach((b, j) => b.style.transform = `scaleX(${Math.max(0, Math.min(1, p.sol - j))})`); draw();
    };
    rg.addEventListener('input', () => set(+rg.value));
    api.ro(ch, draw); set(1);
    let tm = [];
    const clear = () => { tm.forEach(clearTimeout); tm = []; }; api.cleanup(clear);
    el.querySelector('[data-auto]').addEventListener('click', () => { clear(); if (still()) return set(3); [0, 1, 2, 3].forEach((i, j) => tm.push(setTimeout(() => el.isConnected && set(i), j * 1100))); });
    // chain-of-thought reveal
    const st = el.querySelector('[data-steps]');
    const FAST = [['bad', '<small>직감</small>1,100에서 1,000을 빼면 100. 공은 <b>100원</b>!'], ['bad', '<small>확인해 보면</small>공 100원이면 방망이는 1,100원, 합은 1,200원. 틀렸어요.']];
    const SLOW = [['', '<small>생각 1</small>공을 □원이라 하면, 방망이는 □ + 1,000원.'], ['', '<small>생각 2</small>합이 1,100원이니까 □ + (□ + 1,000) = 1,100.'], ['', '<small>생각 3</small>□ × 2 = 100, 그래서 □ = 50.'], ['', '<small>검산</small>공 50원 + 방망이 1,050원 = 1,100원. 차이는 1,000원. 맞아요.'], ['ans', '<small>답</small>공은 <b>50원</b>']];
    const play = (arr, gap) => { clear(); st.innerHTML = arr.map(([c, h]) => `<div class="hgb-step ${c}">${h}</div>`).join(''); const ds = [...st.children];
      if (still()) return ds.forEach(d => d.classList.add('on'));
      ds.forEach((d, i) => tm.push(setTimeout(() => el.isConnected && d.classList.add('on'), 120 + i * gap))); };
    el.querySelector('[data-fast]').addEventListener('click', () => play(FAST, 700));
    el.querySelector('[data-slow]').addEventListener('click', () => play(SLOW, 900));
  };
  S['2024-09'].note = 'OpenAI 발표 수치 · 사고의 사슬은 단순화한 예시';

  /* ================= 2025-01 · DeepSeek-R1: cost vs performance + market shock ================= */
  S['2025-01'] = function (el, x, api) {
    style();
    // Scores: DeepSeek-R1 paper (arXiv 2501.12948) Table 4. Output price ($ per 1M tokens): official price lists, Jan 2025.
    const M = [
      { n: 'GPT-4o', p: 10, v: { aime: 9.3, math: 74.6, gpqa: 49.9, cf: 23.6 } },
      { n: 'Claude 3.5 Sonnet', p: 15, v: { aime: 16.0, math: 78.3, gpqa: 65.0, cf: 20.3 } },
      { n: 'DeepSeek-V3', p: 1.10, v: { aime: 39.2, math: 90.2, gpqa: 59.1, cf: 58.7 }, open: 1, pn: '정가 기준(2월 8일까지는 할인가)' },
      { n: 'o1-mini', p: 12, v: { aime: 63.6, math: 90.0, gpqa: 60.0, cf: 93.4 } },
      { n: 'o1', p: 60, v: { aime: 79.2, math: 96.4, gpqa: 75.7, cf: 96.6 } },
      { n: 'DeepSeek-R1', p: 2.19, v: { aime: 79.8, math: 97.3, gpqa: 71.5, cf: 96.3 }, open: 1, hi: 1 }];
    const MET = [['aime', 'AIME 수학', '%'], ['math', 'MATH-500', '%'], ['gpqa', 'GPQA 과학', '%'], ['cf', '코드포스', '']];
    let met = 'aime', on = 5; const cur = M.map(m => m.v.aime);
    el.innerHTML = `<div class="hgb">
      <div class="hgb-card"><div class="hgb-h">싸고도 강할 수 있을까?</div>
        ${seg('점수 고르기', MET.map(m => [m[0], m[1]]), 'aime')}
        <div class="fig hgb-svg" data-ch style="min-height:320px;margin-top:10px"><svg role="img" aria-label="출력 가격과 점수 산점도"></svg></div>
        <div class="hgb-detail" aria-live="polite" data-det></div>
        <p class="hgb-note">점수: DeepSeek-R1 논문(2025-01) 표 4. 가로축: 출력 100만 토큰당 가격(달러, 로그 눈금), 2025년 1월 각 사 공식 가격표. 파란 점은 가중치를 공개한 모델. 점을 누르거나 Tab으로 골라 보세요.</p></div>
      <div class="hgb-card"><div class="hgb-h">그날의 충격: 2025년 1월 27일</div>
        <button type="button" class="btn pri" data-play>▶ 그날 다시 보기</button>
        <div class="hgb-stats"><div class="hgb-stat hi"><b data-c="0">0%</b><span>엔비디아 하루 주가 변화</span></div><div class="hgb-stat"><b data-c="1">0</b><span>엔비디아 시가총액 감소 (달러)</span></div><div class="hgb-stat"><b data-c="2">0%</b><span>나스닥 지수 변화</span></div></div>
        <div class="hgb-tl" data-tl></div>
        <p class="hgb-note">엔비디아 종가 118.42달러(전날보다 24.20달러↓, CNBC). 시가총액 감소는 집계에 따라 5,890억(Bloomberg)~5,930억 달러(Reuters·LSEG)로 미국 주식 하루 최대 기록. 앱 순위: TechCrunch(Appfigures). 공개일·가격·라이선스: DeepSeek 발표. 스타게이트: OpenAI 발표.</p></div></div>`;
    const ch = el.querySelector('[data-ch]'), svg = ch.querySelector('svg'), det = el.querySelector('[data-det]');
    const unit = () => MET.find(m => m[0] === met)[2], mname = () => MET.find(m => m[0] === met)[1];
    const detail = () => { const m = M[on], o1 = M[4]; det.innerHTML = `<b>${m.n}</b>${m.open ? ' · 가중치 공개' : ''}<br>${mname()} <b>${m.v[met]}${unit()}</b> · 출력 100만 토큰당 <b>${m.p}달러</b>${m.pn ? ` (${m.pn})` : ''}${m.hi ? `<br>o1과 비슷한 점수, 출력 가격은 약 ${Math.round(o1.p / m.p)}분의 1` : ''}`; };
    const draw = () => {
      const W = ch.clientWidth, H = ch.clientHeight; if (!W) return; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const L = 44, Rr = 18, T = 18, B = 40, lx = v => Math.log10(v), x0 = lx(.5), x1 = lx(100);
      const sx = v => L + (lx(v) - x0) / (x1 - x0) * (W - L - Rr), sy = v => T + (1 - v / 100) * (H - T - B);
      let o = ''; [0, 25, 50, 75, 100].forEach(v => o += `<line x1="${L}" x2="${W - Rr}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--bg3)"/><text x="${L - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="12" fill="var(--ink2)">${v}</text>`);
      [1, 3, 10, 30, 100].forEach(v => o += `<text x="${sx(v)}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="var(--ink2)">$${v}</text>`);
      o += `<text x="${W - Rr}" y="${H - 4}" text-anchor="end" font-size="12" fill="var(--ink2)">비쌀수록 → (출력 100만 토큰당)</text><text x="${L}" y="${T - 6}" font-size="12" fill="var(--ink2)">↑ ${mname()}</text>`;
      const r = M[5], q = M[4], ry = sy(cur[5]), qy = sy(cur[4]);
      o += `<path d="M${sx(q.p) - 10} ${qy}L${sx(r.p) + 12} ${ry}" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 5" fill="none"/>`;
      if (W > 360) o += `<text x="${(sx(q.p) + sx(r.p)) / 2}" y="${Math.min(qy, ry) - 12}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--blue)">가격 약 ${Math.round(q.p / r.p)}분의 1</text>`;
      M.forEach((m, i) => { const cx = sx(m.p), cy = sy(cur[i]), right = cx < W * (W < 520 ? .6 : .72), below = m.n === 'GPT-4o' || m.n === 'o1';
        o += `<g tabindex="0" role="button" data-i="${i}" aria-label="${m.n}: ${m.v[met]}${unit()}, ${m.p}달러"><circle class="ring" cx="${cx}" cy="${cy}" r="${m.hi ? 11 : 8}" fill="${m.open ? 'var(--blue)' : 'var(--ink2)'}" stroke="${i === on ? YEL : 'var(--bg)'}" stroke-width="${i === on ? 4 : 2}"/><circle cx="${cx}" cy="${cy}" r="20" fill="transparent"/><text x="${cx + (right ? 14 : -14)}" y="${cy + (below ? 18 : -10)}" text-anchor="${right ? 'start' : 'end'}" font-size="13" font-weight="${m.hi ? 700 : 600}" fill="var(--ink)">${m.n}</text></g>`; });
      svg.innerHTML = o;
      svg.querySelectorAll('g[data-i]').forEach(g => { const go = () => { on = +g.dataset.i; detail(); draw(); const n = svg.querySelector(`g[data-i="${on}"]`); if (n && document.activeElement !== n && g === document.activeElement) n.focus(); };
        g.addEventListener('click', go); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
        g.addEventListener('focus', () => { if (on !== +g.dataset.i) { on = +g.dataset.i; detail(); draw(); const n = svg.querySelector(`g[data-i="${on}"]`); if (n) n.focus(); } }); });
    };
    let mstop = null;
    const sg = el.querySelector('.seg'); sg.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      pressSeg(sg, b); met = b.dataset.v; detail(); const from = cur.slice(), to = M.map(m => m.v[met]); if (mstop) mstop();
      if (still()) { to.forEach((v, i) => cur[i] = v); return draw(); }
      mstop = loop(el, api, s => { const k = Math.min(1, s / .7), e = 1 - Math.pow(1 - k, 3); to.forEach((v, i) => cur[i] = from[i] + (v - from[i]) * e); draw(); return k < 1; });
    }));
    api.ro(ch, draw); detail();
    // market shock
    const EV = [['1월 20일', 'DeepSeek-R1 공개. MIT 라이선스로 가중치까지 공개, API 출력 100만 토큰당 2.19달러.'],
      ['1월 21일', '같은 주 미국에서는 OpenAI·소프트뱅크·오라클이 4년간 최대 5,000억 달러 AI 인프라 투자(스타게이트)를 발표했어요.'],
      ['1월 26~27일', 'DeepSeek 앱이 미국 앱스토어 무료 앱 1위에 올라 ChatGPT를 앞섰어요. 며칠 전엔 31위였어요.'],
      ['1월 27일', '"적은 칩으로도 된다면?" 엔비디아 주가 약 17% 하락. 시가총액 약 5,890억 달러가 하루 만에 사라졌어요.'],
      ['같은 날', '기술주 중심 나스닥 지수 3.1% 하락.']];
    const tl = el.querySelector('[data-tl]'); tl.innerHTML = EV.map(e => `<div class="hgb-ev"><span class="d">${e[0]}</span><span>${e[1]}</span></div>`).join('');
    const evs = [...tl.children], cs = [...el.querySelectorAll('[data-c]')];
    const TGT = [-24.20 / 142.62 * 100, 589e9, -3.1];
    const paint = (k, n) => { evs.forEach((d, i) => d.classList.toggle('on', i < n));
      cs[0].textContent = (TGT[0] * k).toFixed(1) + '%'; cs[1].textContent = Math.round(TGT[1] * k / 1e8) ? '−' + api.fmt(Math.round(TGT[1] * k / 1e8) * 1e8) : '0'; cs[2].textContent = (TGT[2] * k).toFixed(1) + '%'; };
    let pstop = null;
    const playDay = () => { if (pstop) pstop(); if (still()) return paint(1, 5);
      pstop = loop(el, api, s => { const n = Math.min(5, 1 + Math.floor(s / 1.1)), k = s < 3.3 ? 0 : Math.min(1, (s - 3.3) / 1.6); paint(1 - Math.pow(1 - k, 3), n); return s < 5.6; }); };
    el.querySelector('[data-play]').addEventListener('click', playDay);
    paint(1, 5);
  };
  S['2025-01'].note = 'R1 논문·공식 가격표·보도 수치로 그린 그림';

  /* ================= 2026-12 · where we are: spiral of months ================= */
  S['2026-12'] = function (el, x, api) {
    style();
    const N = (window.NEWS || []).slice().sort((a, b) => a.id.localeCompare(b.id)); if (!N.length) N.push(x);
    const nowI = Math.max(0, N.findIndex(o => o.id === x.id)) || N.length - 1;
    const y0 = +N[0].id.slice(0, 4), m0 = +N[0].id.slice(5);
    const mi = o => (+o.id.slice(0, 4) - y0) * 12 + (+o.id.slice(5) - m0); // month offset → angle/height
    const yrs = [...new Set(N.map(o => o.id.slice(0, 4)))], ym = id => `${id.slice(0, 4)}년 ${+id.slice(5)}월`;
    el.innerHTML = `<div class="hgb">
      <div class="hgb-card" style="padding:12px"><div class="hgb-sp" data-sp></div>
        <div class="hgb-ctl" style="margin-top:12px"><button type="button" data-rot="-1" aria-label="왼쪽으로 돌리기">◀</button><button type="button" data-rot="1" aria-label="오른쪽으로 돌리기">▶</button><button type="button" data-now aria-pressed="true">지금 보기</button><button type="button" data-all aria-pressed="false">전체 보기</button>
          <a class="btn pri" href="#news-ahead">앞으로 어디로 갈까 →</a></div>
        <div class="hgb-ctl" style="margin-top:10px"><label class="small" for="hgb-go">달 골라 가기</label><select id="hgb-go" class="hgb-sel"><option value="">${N.length}개 장면 중 고르기</option>${yrs.map(y => `<optgroup label="${y}년">${N.filter(o => o.id.startsWith(y)).map(o => `<option value="${o.id}">${+o.id.slice(5)}월 · ${api.esc(o.title)}</option>`).join('')}</optgroup>`).join('')}</select></div>
        <p class="hgb-note">한 바퀴가 1년이에요. ${ym(N[0].id)} 알파고에서 출발한 나선이 ${yrs.length}바퀴를 감아 올라와, 맨 위 노란 구슬(지금, ${ym(x.id)})에서 멈춰요. 파란 구슬은 새 시대가 시작된 달. 구슬을 누르면 그 달로 가요.</p></div></div>`;
    const sp = el.querySelector('[data-sp]');
    el.querySelector('#hgb-go').addEventListener('change', e => { if (e.target.value) location.hash = 'n-' + e.target.value; });
    const ok = window.HG3D && HG3D.ok && HG3D.ok();
    if (!ok) return flat();
    const T = THREE, C = PAL(), r = new T.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y'; sp.appendChild(r.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 300);
    sc.add(new T.HemisphereLight(0xffffff, 0x404858, 1)); const sun = new T.DirectionalLight(0xffffff, .6); sun.position.set(8, 20, 12); sc.add(sun);
    const RAD = 7, STEP = .16, P = o => { const k = mi(o), a = k / 12 * Math.PI * 2; return new T.Vector3(Math.cos(a) * RAD, k * STEP, Math.sin(a) * RAD); };
    const top = mi(N[N.length - 1]) * STEP, ctr = new T.Vector3(0, top / 2, 0);
    // continuous helix for the tube (every month, even without a scene)
    const span = mi(N[N.length - 1]), hp = []; for (let k = 0; k <= span * 2; k++) { const a = k / 24 * Math.PI * 2; hp.push(new T.Vector3(Math.cos(a) * RAD, k / 2 * STEP, Math.sin(a) * RAD)); }
    const tgeo = new T.TubeGeometry(new T.CatmullRomCurve3(hp.length > 1 ? hp : [new T.Vector3(), new T.Vector3(0, .1, 0)]), Math.max(40, span * 4), .09, 6, false);
    const tube = new T.Mesh(tgeo, new T.MeshStandardMaterial({ color: new T.Color(C.blue), roughness: .5, transparent: true, opacity: .5 })); sc.add(tube);
    const tIdx = tgeo.index ? tgeo.index.count : 0;
    // axis of time (center pole)
    const pole = new T.Mesh(new T.CylinderGeometry(.03, .03, top + 2, 6), new T.MeshBasicMaterial({ color: new T.Color(C.ink2), transparent: true, opacity: .25 })); pole.position.y = top / 2; sc.add(pole);
    const sg = new T.SphereGeometry(1, 20, 14), pick = [];
    const mW = new T.MeshStandardMaterial({ color: new T.Color(isDark() ? '#cfd6ea' : '#ffffff'), roughness: .35 }), mB = new T.MeshStandardMaterial({ color: new T.Color(C.blue), roughness: .35 });
    const mY = new T.MeshStandardMaterial({ color: new T.Color(YEL), emissive: new T.Color(YEL), emissiveIntensity: .45, roughness: .3 });
    let prevEra = null; const balls = N.map((o, i) => { const now = i === nowI, eraStart = o.era !== prevEra; prevEra = o.era;
      const m = new T.Mesh(sg, now ? mY : eraStart ? mB : mW); const s = now ? .62 : eraStart ? .36 : .27; m.scale.setScalar(s); m.userData = { id: o.id, s, k: mi(o) }; m.position.copy(P(o)); sc.add(m); pick.push(m); return m; });
    const halo = new T.Mesh(new T.RingGeometry(.9, 1.05, 48), new T.MeshBasicMaterial({ color: new T.Color(YEL), transparent: true, opacity: .8, side: T.DoubleSide })); halo.position.copy(balls[nowI].position); sc.add(halo);
    // html labels
    const tags = []; N.forEach((o, i) => { if (i === 0 || o.id.slice(0, 4) !== N[i - 1].id.slice(0, 4)) { const s = document.createElement('span'); s.className = 'hgb-yr'; s.textContent = o.id.slice(0, 4); sp.appendChild(s); tags.push({ s, p: P(o).multiplyScalar(1.18) }); } });
    const nowTag = document.createElement('span'); nowTag.className = 'hgb-now'; nowTag.textContent = '지금 · ' + x.id.replace('-', '.'); sp.appendChild(nowTag);
    const tip = document.createElement('div'); tip.className = 'tip'; sp.appendChild(tip);
    const rig = { yaw: Math.atan2(balls[nowI].position.x, balls[nowI].position.z), pitch: .32, dist: 30, ty: top * .72 }, goal = { dist: 30, ty: top * .72, pitch: .32 };
    const place = () => { const c = Math.cos(rig.pitch); cam.position.set(rig.dist * c * Math.sin(rig.yaw), rig.ty + rig.dist * Math.sin(rig.pitch), rig.dist * c * Math.cos(rig.yaw)); cam.lookAt(0, rig.ty, 0); };
    const view = all => { goal.dist = all ? Math.max(34, top * 1.55 + 12) : 26; goal.ty = all ? top / 2 : top * .82; goal.pitch = all ? .22 : .38;
      el.querySelector('[data-now]').setAttribute('aria-pressed', !all); el.querySelector('[data-all]').setAttribute('aria-pressed', all); if (still()) Object.assign(rig, goal), place(); };
    const cv = r.domElement; let drag = null, moved = 0, auto = !still();
    const ray = new T.Raycaster(), mv = new T.Vector2();
    const hit = e => { const b = cv.getBoundingClientRect(); mv.set((e.clientX - b.left) / b.width * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(mv, cam); const h = ray.intersectObjects(pick.filter(m => m.visible))[0]; return h && h.object; };
    cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; moved = 0; auto = false; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy); rig.yaw -= dx * .008; goal.pitch = rig.pitch = Math.max(-.2, Math.min(1.2, rig.pitch + dy * .005)); drag = { x: e.clientX, y: e.clientY }; place(); return; }
      const o = hit(e); cv.style.cursor = o ? 'pointer' : 'grab';
      if (o) { const n = N.find(q => q.id === o.userData.id), b = sp.getBoundingClientRect(); tip.textContent = `${n.id.replace('-', '.')} ${n.title}`; tip.style.left = Math.max(90, Math.min(b.width - 90, e.clientX - b.left)) + 'px'; tip.style.top = (e.clientY - b.top) + 'px'; tip.classList.add('on'); } else tip.classList.remove('on');
    });
    cv.addEventListener('pointerup', e => { drag = null; if (moved < 6) { const o = hit(e); if (o) location.hash = 'n-' + o.userData.id; } });
    cv.addEventListener('pointerleave', () => tip.classList.remove('on'));
    el.querySelectorAll('[data-rot]').forEach(b => b.addEventListener('click', () => { auto = false; rig.yaw += +b.dataset.rot * .5; place(); }));
    el.querySelector('[data-now]').addEventListener('click', () => view(false)); el.querySelector('[data-all]').addEventListener('click', () => view(true));
    const size = () => { const W = sp.clientWidth, H = sp.clientHeight; if (!W) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); };
    api.ro(sp, size);
    // intro: the spiral grows from 2016 up to now, camera rising with it
    const GROW = still() ? 0 : 2.2; if (GROW) { rig.ty = 0; rig.dist = Math.max(34, top * 1.55 + 12); }
    place();
    const v = new T.Vector3(); let raf = 0, dead = false, t0 = 0;
    const kill = () => { if (dead) return; dead = true; cancelAnimationFrame(raf); sc.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); r.dispose(); };
    api.cleanup(kill);
    const frame = t => {
      if (dead) return; if (!sp.isConnected) return kill(); if (!t0) t0 = t; const s = (t - t0) / 1000;
      const g = GROW ? Math.min(1, s / GROW) : 1, gk = (1 - Math.pow(1 - g, 2)) * span;
      if (tIdx) tgeo.setDrawRange(0, Math.ceil(tIdx * Math.min(1, gk / Math.max(1, span)) / 3) * 3);
      balls.forEach(m => { m.visible = m.userData.k <= gk + .01; });
      if (GROW && g < 1) { rig.ty += (Math.max(top * .15, gk * STEP) - rig.ty) * .08; }
      else { rig.ty += (goal.ty - rig.ty) * .06; rig.dist += (goal.dist - rig.dist) * .06; if (!drag) rig.pitch += (goal.pitch - rig.pitch) * .06; }
      if (auto) rig.yaw += .0016; place();
      const pulse = still() ? 1 : 1 + Math.sin(s * 3) * .12; balls[nowI].scale.setScalar(balls[nowI].userData.s * pulse);
      halo.visible = g >= 1; halo.lookAt(cam.position); const hs = still() ? 1.2 : 1 + (s * .6 % 1) * 1.4; halo.scale.setScalar(hs); halo.material.opacity = still() ? .6 : .85 * (1 - (s * .6 % 1));
      const b = sp.getBoundingClientRect(), W = b.width, H = b.height;
      tags.forEach((o, i) => { v.copy(o.p).project(cam); const vis = v.z < 1 && o.p.y / STEP <= gk + .5; o.s.style.transform = `translate(${(v.x + 1) / 2 * W}px,${(1 - v.y) / 2 * H}px) translate(-50%,-50%)`; o.s.style.opacity = vis ? 1 : 0; });
      v.copy(balls[nowI].position).project(cam); nowTag.style.transform = `translate(${Math.max(60, Math.min(W - 60, (v.x + 1) / 2 * W))}px,${(1 - v.y) / 2 * H - 34}px) translate(-50%,-50%)`; nowTag.style.opacity = g >= 1 ? 1 : 0;
      r.render(sc, cam); raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // fallback: 2D spiral
    function flat() {
      const box = document.createElement('div'); box.className = 'fig'; box.style.cssText = 'position:absolute;inset:0'; box.innerHTML = '<svg style="width:100%;height:100%;display:block"></svg>'; sp.appendChild(box);
      const s = box.firstChild, span = Math.max(1, mi(N[N.length - 1]));
      api.ro(sp, () => { const W = sp.clientWidth, H = sp.clientHeight; if (!W) return; s.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const cx = W / 2, cy = H / 2, R0 = 18, R1 = Math.min(W, H) / 2 - 22, pt = k => { const a = k / 12 * Math.PI * 2 - Math.PI / 2, rr = R0 + (R1 - R0) * k / span; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]; };
        let d = ''; for (let k = 0; k <= span; k += .25) { const [px, py] = pt(k); d += (k ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1); }
        let o = `<path d="${d}" fill="none" stroke="var(--blue)" stroke-width="2" opacity=".45"/>`, pe = null;
        N.forEach((q, i) => { const [px, py] = pt(mi(q)), now = i === nowI, es = q.era !== pe; pe = q.era;
          o += `<a href="#n-${q.id}" aria-label="${q.id} ${api.esc(q.title)}"><circle cx="${px}" cy="${py}" r="${now ? 9 : es ? 6 : 4}" fill="${now ? YEL : es ? 'var(--blue)' : 'var(--ink2)'}" stroke="var(--bg)" stroke-width="1.5"><title>${q.id} ${api.esc(q.title)}</title></circle></a>`;
          if (q.id.endsWith('-01')) o += `<text x="${px}" y="${py - 9}" text-anchor="middle" font-size="11" fill="var(--ink2)">${q.id.slice(0, 4)}</text>`; });
        const [nx, ny] = pt(mi(N[nowI])); o += `<text x="${nx}" y="${ny + 24}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">지금</text>`;
        s.innerHTML = o; });
      el.querySelectorAll('[data-rot],[data-now],[data-all]').forEach(b => b.hidden = true);
    }
  };
  S['2026-12'].note = '지금까지의 모든 장면 · 한 바퀴 = 1년';
  S['2026-12'].title = '10년의 나선, 지금 여기';
  S['2022-11'].title = '1억 명까지, 누가 먼저 닿을까';
  S['2024-09'].title = '생각 시간을 늘리면 정답률은?';
  S['2025-01'].title = '싸고도 강한 모델, 흔들린 시장';
})();
