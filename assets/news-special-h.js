/* special scenes (h) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2016-04 Gym agent loop (cart-pole) · 2016-10 word error rate · 2017-03 hidden cards + luck vs skill · 2017-12 AlphaZero hours & search ·
   2018-07 Dactyl domain randomization · 2018-11 BERT masking + shared pre-training · 2018-12 AlphaFold distances → structure ·
   2019-06 XLNet factorization orders · 2019-09 preference → reward model → RL · 2019-11 GPT-2 staged release + detector base rate ·
   2020-02 ZeRO memory per GPU · 2020-06 "text in, text out" API · 2020-12 stochastic parrot (bigram) · 2021-05 HyperCLOVA Korean pieces ·
   2021-08 foundation-model homogenization · 2021-10 MT-NLG 3D parallelism.
   Facts come from the month object (x) or the primary sources named in each caption. Hand-made parts are tagged "단순화한 예시".
   Korean UI, 390px, keyboard reachable, prefers-reduced-motion, loops stop with the element. */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EX = '<span class="hgh-ex">단순화한 예시</span>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ko = (v, d = 1) => (+v).toLocaleString('ko-KR', { maximumFractionDigits: d });
  const CSS = `
.hgh{display:grid;gap:14px}
.hgh h3{font-size:18px;margin:6px 0 0}
.hgh h4{font-size:16px;margin:0 0 8px;line-height:1.35}
.hgh-p{background:var(--bg);border-radius:14px;padding:14px 16px;min-width:0}
.hgh-p p{margin:0;font-size:15px}
.hgh-p p+p{margin-top:8px}
.hgh-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hgh .seg{flex-wrap:wrap;max-width:100%}
.hgh-two{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start}
.hgh-col{display:grid;gap:12px;align-content:start;min-width:0}
.hgh-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hgh-ex{display:inline-block;font-size:12px;font-weight:600;padding:1px 8px;border-radius:999px;background:var(--bg3);color:var(--ink2);margin-left:6px;vertical-align:2px;white-space:nowrap}
.hgh [hidden]{display:none!important}
.hgh-sl{display:grid;gap:2px}
.hgh-sl label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}
.hgh-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hgh input[type=range]{width:100%;accent-color:var(--blue);min-height:32px;margin:0}
.hgh input[type=text]{width:100%;min-height:44px;padding:0 12px;font:inherit;font-size:15px;box-sizing:border-box}
.hgh-big{font-size:30px;font-weight:700;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums}
.hgh-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hgh-svg{display:block;width:100%;height:auto}
.hgh-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px}
.hgh-stats div{background:var(--bg);border-radius:12px;padding:10px 12px}
.hgh-stats b{display:block;font-size:21px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.25}
.hgh-stats span{font-size:13px;color:var(--ink2)}
.hgh-bars{display:grid;gap:8px}
.hgh-bar{display:grid;grid-template-columns:9em minmax(0,1fr) 4.6em;gap:10px;align-items:center;font-size:14px}
.hgh-bar>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hgh-bar .t{position:relative;height:16px;border-radius:8px;background:var(--bg3);overflow:hidden;display:flex}
.hgh-bar .t i{display:block;height:100%;background:var(--ink2);transition:width .5s cubic-bezier(.2,.8,.2,1)}
.hgh-bar .t i:only-child,.hgh-bar .t i:last-child{border-radius:0 8px 8px 0}
.hgh-bar.hi .t i{background:var(--blue)}
.hgh-bar.y .t i{background:var(--yel)}
.hgh-bar .t i.w{background:var(--blue)}.hgh-bar .t i.d{background:color-mix(in srgb,var(--blue) 30%,var(--bg3))}.hgh-bar .t i.l{background:var(--ink2)}
.hgh-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hgh-stage{position:relative;border-radius:16px;overflow:hidden;background:var(--bg);touch-action:pan-y}
.hgh-stage:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.hgh-cv{display:block;width:100%;border-radius:12px;background:var(--bg3)}
.hgh-chipline{display:flex;flex-wrap:wrap;gap:5px;align-items:center;min-height:2.4em}
.hgh-chipline span{padding:3px 9px;border-radius:8px;background:var(--bg3);font-size:15px;transition:background .2s,color .2s}
.hgh-chipline span.m{font:600 13px var(--mono);background:var(--ink);color:var(--bg)}
.hgh-chipline span.o{background:color-mix(in srgb,var(--blue) 22%,var(--bg))}
.hgh-chipline span.f{background:var(--blueb);color:#fff}
.hgh-chipline span.y{background:var(--yel);color:#14171f}
.hgh-chipline span.x{text-decoration:line-through;opacity:.75}
.hgh-chipline.sm span{font:500 12.5px var(--mono);padding:2px 6px}
.hgh-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--ink2)}
.hgh-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.hgh-code{font:500 13.5px/1.7 var(--mono);background:var(--bg3);border-radius:12px;padding:10px 12px;overflow-wrap:anywhere;white-space:pre-wrap;margin:0}
.hgh-code b{color:var(--blue);font-weight:700}
.hgh-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:6px}
.hgh .hgh-tiles button{min-height:52px;height:auto;padding:8px 10px;border-radius:12px;font-size:14px;font-weight:500;line-height:1.35;justify-content:center;text-align:center;background:var(--bg)}
.hgh .hgh-tiles button[aria-pressed=true]{background:color-mix(in srgb,var(--blue) 24%,var(--bg))}
.hgh-opt{display:grid;gap:6px}
.hgh .hgh-opt button{justify-content:flex-start;text-align:left;min-height:48px;height:auto;padding:10px 14px;border-radius:12px;background:var(--bg3);font-size:15px;font-weight:400;line-height:1.5}
.hgh .hgh-opt button:hover{background:color-mix(in srgb,var(--blue) 12%,var(--bg))}
.hgh-card{background:var(--bg);border-radius:16px;padding:14px 16px;display:grid;gap:6px;animation:hghPop .35s both}
.hgh-txt{font-size:18px;line-height:1.9;word-break:keep-all;overflow-wrap:anywhere;min-height:2em}
.hgh-pk{display:inline-grid;place-items:center;width:40px;height:56px;border-radius:8px;background:var(--bg);font:700 17px var(--mono);margin-right:4px;box-shadow:0 1px 3px rgba(0,0,0,.18)}
.hgh-pk.r{color:light-dark(#b42318,#ff8f85)}
.hgh-pk.q{background:var(--bg3);color:var(--ink2)}
@keyframes hghPop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(max-width:760px){.hgh-two{grid-template-columns:minmax(0,1fr)}.hgh-big{font-size:26px}}
@media(max-width:520px){.hgh .seg{border-radius:18px}.hgh .seg button{padding:0 10px;font-size:14px}.hgh-bar{grid-template-columns:6.8em minmax(0,1fr) 4em;font-size:13px}.hgh-txt{font-size:16px}}
@media(prefers-reduced-motion:reduce){.hgh *{animation:none!important;transition:none!important}}`;
  const style = () => { if (document.getElementById('hgh-css')) return; const s = document.createElement('style'); s.id = 'hgh-css'; s.textContent = CSS; document.head.appendChild(s); };
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const seg = (name, label, items, cur) => `<div class="seg" role="group" aria-label="${label}">${items.map(([v, t]) => `<button data-${name}="${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div>`;
  const onSeg = (el, name, fn) => el.querySelectorAll(`[data-${name}]`).forEach(b => b.addEventListener('click', () => { el.querySelectorAll(`[data-${name}]`).forEach(o => o.setAttribute('aria-pressed', String(o === b))); fn(b.dataset[name], b); }));
  const bars = (rows, max, fmtv) => rows.map(r => `<div class="hgh-bar${r.hi ? ' hi' : ''}${r.y ? ' y' : ''}"><span title="${r.n}">${r.n}</span><span class="t"><i style="width:${clamp(r.v / max * 100, 0, 100).toFixed(1)}%"></i></span><b>${fmtv ? fmtv(r.v) : ko(r.v)}</b></div>`).join('');
  const cssCol = (el, v) => { const s = document.createElement('span'); s.style.cssText = 'display:none;color:' + v; el.appendChild(s); const c = getComputedStyle(s).color; s.remove(); return c; };
  const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const gauss = r => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r());
  const fitCanvas = cv => { const w = cv.clientWidth || 300, h = cv.clientHeight || 150, d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, w, h }; };
  const onResize = (box, api, fn) => { if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => fn()); ro.observe(box); api.cleanup(() => ro.disconnect()); } };

  /* ======================================================================
     2016-04 · OpenAI Gym. The loop "ob = env.reset(); ob, rew, done, info = env.step(a)" is from the Gym paper (arXiv 1606.01540).
     The cart-pole here is the classic control task re-implemented in the browser (단순화한 예시: limits and speed are ours).
     ====================================================================== */
  SP['2016-04'] = function (el, x, api) {
    style();
    const P = { g: 9.8, mc: 1, mp: 0.1, l: 0.5, F: 10, dt: 0.02, th: 12 * Math.PI / 180, xl: 2.4, max: 500 };
    const AG = { me: '내가 조종', rnd: '무작위 에이전트', rule: '규칙 에이전트' };
    const r = rng(427);
    let s, steps, ret, done, mode = 'me', held = 0, alt = 0, lastA = 1, best = { me: 0, rnd: 0, rule: 0 }, runs = { me: 0, rnd: 0, rule: 0 }, acc = 0;
    el.innerHTML = `<div class="hgh">
      ${seg('ag', '누가 행동을 고를까', Object.entries(AG), 'me')}
      <div class="hgh-two"><div class="hgh-stage" tabindex="0" data-st aria-label="막대 세우기 환경. 왼쪽·오른쪽 화살표 키로 수레를 밀어요"><svg class="hgh-svg" viewBox="0 0 340 190" data-sv role="img" aria-label="수레 위에 세운 막대"></svg></div>
        <div class="hgh-col"><div class="hgh-p"><h4>막대 세우기 연습장 ${EX}</h4><p>환경은 지금 상태(관찰)를 알려 주고, 에이전트는 왼쪽·오른쪽 중 하나를 골라요. 막대가 서 있는 한 걸음마다 보상 +1. 넘어지거나 레일을 벗어나면 끝이에요.</p></div>
          <div class="hgh-ctl" data-me><button class="btn" data-l aria-label="왼쪽으로 밀기">◀ 왼쪽</button><button class="btn" data-r aria-label="오른쪽으로 밀기">오른쪽 ▶</button></div>
          <div class="hgh-ctl"><button class="btn pri" data-run>자동 실행 ▶</button><button class="btn" data-one>한 걸음 env.step()</button><button class="btn" data-rs>env.reset()</button></div></div></div>
      <div class="hgh-two"><pre class="hgh-code" data-log aria-live="off"></pre>
        <div class="hgh-p"><h4>같은 환경이라 비교할 수 있어요</h4><div class="hgh-bars" data-bd></div><p class="small" style="margin-top:8px">Gym 이전에는 연구마다 환경이 달라 점수를 견줄 수 없었어요. Gym은 환경에 ‘Hopper-v0’처럼 버전 이름을 붙여, 누가 하든 같은 문제를 풀게 했어요.</p></div></div>
      <div class="hgh-stats"><div><b>5가지</b><span>처음 담긴 환경 분류: 제어·알고리즘·아타리·바둑·로봇</span></div><div><b>9×9 · 19×19</b><span>바둑 환경 판 크기</span></div><div><b>2016-04-27</b><span>공개 베타</span></div></div>
      <p class="hgh-src">막대 세우기는 고전 제어 문제를 브라우저에서 직접 계산한 단순화한 예시예요(실패 기준 12°·레일 ±2.4, 최대 500걸음은 이 그림의 설정). 행동–관찰–보상을 주고받는 코드 모양: Brockman 외, “OpenAI Gym”(arXiv 1606.01540); OpenAI, “OpenAI Gym Beta”(2016-04-27).</p></div>`;
    const $ = q => el.querySelector(q);
    const reset = () => { s = [0, 0, (r() - 0.5) * 0.08, (r() - 0.5) * 0.08]; steps = 0; ret = 0; done = false; };
    const policy = () => { if (mode === 'rnd') return r() < 0.5 ? 0 : 1; if (mode === 'rule') return s[2] + 0.6 * s[3] + 0.02 * s[1] > 0 ? 1 : 0; if (held) return held > 0 ? 1 : 0; alt ^= 1; return alt; };
    const step = a => {
      if (done) return;
      const [x0, v, t, w] = s, f = a ? P.F : -P.F, ct = Math.cos(t), st = Math.sin(t), tm = P.mc + P.mp, pml = P.mp * P.l;
      const tmp = (f + pml * w * w * st) / tm, ta = (P.g * st - ct * tmp) / (P.l * (4 / 3 - P.mp * ct * ct / tm)), xa = tmp - pml * ta * ct / tm;
      s = [x0 + P.dt * v, v + P.dt * xa, t + P.dt * w, w + P.dt * ta]; steps++; ret += 1; lastA = a;
      done = Math.abs(s[0]) > P.xl || Math.abs(s[2]) > P.th || steps >= P.max;
      if (done) { runs[mode]++; best[mode] = Math.max(best[mode], ret); }
    };
    const draw = () => {
      const cx = 170 + s[0] / P.xl * 140, ang = s[2], L = 95, px = cx + Math.sin(ang) * L, py = 140 - Math.cos(ang) * L, bad = Math.abs(s[2]) > P.th * 0.75;
      let o = `<rect x="22" y="${150}" width="296" height="4" rx="2" fill="var(--bg3)"/><line x1="30" x2="30" y1="140" y2="160" stroke="var(--ink2)" stroke-width="2"/><line x1="310" x2="310" y1="140" y2="160" stroke="var(--ink2)" stroke-width="2"/>`;
      const ga = P.th; o += `<path d="M${cx} 140 L${cx + Math.sin(-ga) * 70} ${140 - Math.cos(ga) * 70} A70 70 0 0 1 ${cx + Math.sin(ga) * 70} ${140 - Math.cos(ga) * 70} Z" fill="color-mix(in srgb,var(--blue) 10%,transparent)"/>`;
      o += `<rect x="${cx - 26}" y="128" width="52" height="22" rx="6" fill="var(--ink)"/><line x1="${cx}" y1="138" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${bad ? 'var(--yel)' : 'var(--blue)'}" stroke-width="8" stroke-linecap="round"/><circle cx="${cx}" cy="138" r="4" fill="var(--bg)"/>`;
      if (steps) o += `<path d="M${cx + (lastA ? -40 : 40)} 139 l${lastA ? 10 : -10} -6 v12 z" fill="var(--ink2)"/>`;
      o += `<text x="12" y="22" font-size="13" fill="var(--ink)" font-weight="700">보상 합계 ${ret}</text><text x="328" y="22" text-anchor="end" font-size="12" fill="var(--ink2)">${AG[mode]}</text>`;
      if (done) o += `<text x="170" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${steps >= P.max ? '500걸음 버팀! (상한)' : 'done = True · 에피소드 끝'}</text><text x="170" y="90" text-anchor="middle" font-size="12" fill="var(--ink2)">env.reset()으로 다시 시작</text>`;
      $('[data-sv]').innerHTML = o;
      const f = v => (v >= 0 ? ' ' : '') + v.toFixed(2);
      $('[data-log]').innerHTML = `ob = env.reset()\n<b>a</b> = agent(ob)       # ${steps ? (lastA ? '1 = 오른쪽' : '0 = 왼쪽') : '아직'}\nob, rew, done, info = env.step(<b>a</b>)\n\nob   = [위치 ${f(s[0])}, 속도 ${f(s[1])},\n        각도 ${f(s[2] * 180 / Math.PI)}°, 각속도 ${f(s[3])}]\nrew  = ${steps ? '1.0' : '-'}    합계 ${ret}\ndone = ${done ? 'True' : 'False'}   걸음 ${steps}`;
      $('[data-bd]').innerHTML = bars(Object.keys(AG).map(k => ({ n: AG[k], v: best[k], hi: k === mode })), P.max, v => v + '점') + `<p class="small" style="margin:0">최고 점수 · 시도 ${runs.me + runs.rnd + runs.rule}번</p>`;
      $('[data-run]').textContent = tk.on ? '일시정지 ❚❚' : '자동 실행 ▶';
    };
    const tk = ticker(el, api, dt => { acc += dt * (mode === 'me' ? 28 : 50); while (acc >= 1) { acc -= 1; step(policy()); if (done) break; } draw(); if (done) { draw(); return false; } });
    const run = () => { if (tk.on) { tk.stop(); draw(); return; } if (still()) { for (let i = 0; i < 25 && !done; i++) step(policy()); draw(); return; } if (done) reset(); acc = 0; tk.start(); draw(); };
    onSeg(el, 'ag', v => { mode = v; tk.stop(); reset(); $('[data-me]').hidden = v !== 'me'; draw(); });
    $('[data-run]').addEventListener('click', run);
    $('[data-one]').addEventListener('click', () => { if (done) reset(); step(policy()); draw(); });
    $('[data-rs]').addEventListener('click', () => { tk.stop(); reset(); draw(); });
    const push = d => { if (mode !== 'me') return; held = d; if (!tk.on) { if (done) reset(); if (still()) { step(d > 0 ? 1 : 0); draw(); } else { acc = 0; tk.start(); } } };
    [['[data-l]', -1], ['[data-r]', 1]].forEach(([q, d]) => { const b = $(q); b.addEventListener('pointerdown', () => push(d)); b.addEventListener('pointerup', () => { held = 0; }); b.addEventListener('pointerleave', () => { held = 0; }); b.addEventListener('click', e => { if (e.detail === 0) { push(d); setTimeout(() => { held = 0; }, 250); } }); });
    const st = $('[data-st]');
    st.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); push(e.key === 'ArrowLeft' ? -1 : 1); } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); run(); } });
    st.addEventListener('keyup', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') held = 0; });
    reset(); draw();
  };
  SP['2016-04'].title = '행동 → 관찰 → 보상: 연습장 한 바퀴';
  SP['2016-04'].note = '막대 세우기는 브라우저에서 계산한 단순화한 예시 · 코드 모양은 Gym 논문';

  /* ======================================================================
     2016-10 · Word error rate (Switchboard) 6.3% → 5.9% = professional transcribers 5.9% (month data; Xiong et al. arXiv 1610.05256).
     The 17-word sentence and both transcripts are 단순화한 예시; WER is computed with a real word-level edit-distance alignment.
     ====================================================================== */
  const WER_REF = '음 그러니까 내일 오후 세 시에 회의실에서 만나서 지난번에 말한 예산 이야기를 좀 더 자세히 해 봐요';
  const WER_HYP = { pro: '그러니까 내일 오후 세 시에 회의실에서 만나서 지난번에 말한 예산 이야기를 좀 더 자세히 해 봐요', mac: '음 그러니까 내일 오후 네 시에 회의실에서 만나서 지난번에 말한 예산 이야기를 좀 더 자세히 해 봐요', bad: '그러니까 내일 오후 네 시 회의실에서 만나서 지난 번에 말한 예산 이야기 좀 더 자세히 해 봐요 네' };
  const align = (R, H) => {
    const n = R.length, m = H.length, D = [...Array(n + 1)].map((_, i) => { const a = new Array(m + 1).fill(0); a[0] = i; return a; });
    for (let j = 0; j <= m; j++) D[0][j] = j;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j - 1] + (R[i - 1] === H[j - 1] ? 0 : 1), D[i - 1][j] + 1, D[i][j - 1] + 1);
    const ops = []; let i = n, j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + (R[i - 1] === H[j - 1] ? 0 : 1)) { ops.unshift({ t: R[i - 1] === H[j - 1] ? 'ok' : 'sub', r: R[i - 1], h: H[j - 1] }); i--; j--; }
      else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { ops.unshift({ t: 'del', r: R[i - 1] }); i--; }
      else { ops.unshift({ t: 'ins', h: H[j - 1] }); j--; }
    }
    return ops;
  };
  SP['2016-10'] = function (el, x, api) {
    style(); const esc = api.esc;
    const R = WER_REF.split(' ');
    const LV = [['2016-09 마이크로소프트', 6.3], ['2016-10 마이크로소프트', 5.9], ['전문 속기사', 5.9], ['논문 개정판 시스템', 5.8], ['CallHome(더 어려운 시험)', 11.0]];
    let lv = 1;
    el.innerHTML = `<div class="hgh">
      <div class="hgh-p"><h4>단어 오류율은 이렇게 세요 ${EX}</h4><p class="small" style="margin-bottom:6px">정답 문장 (${R.length}단어)</p><div class="hgh-chipline" data-ref></div></div>
      ${seg('hy', '받아쓰기 고르기', [['pro', '속기사 받아쓰기'], ['mac', '기계 받아쓰기'], ['bad', '실수 많은 받아쓰기']], 'pro')}
      <div class="hgh-sl"><label for="hgh-wer-in">받아쓴 문장 <span>직접 고쳐 보세요</span></label><input id="hgh-wer-in" type="text" data-in></div>
      <div class="hgh-two"><div class="hgh-p" aria-live="polite"><div class="hgh-chipline" data-al></div><div class="hgh-leg" style="margin-top:8px"><span><i style="background:var(--blueb)"></i>바뀜(대체)</span><span><i style="background:var(--ink)"></i>빠뜨림(삭제)</span><span><i style="background:var(--yel)"></i>덧붙임(삽입)</span></div></div>
        <div class="hgh-col"><div class="hgh-big" data-w></div><p class="small" style="margin:0" data-wm></p></div></div>
      <h3>100단어를 받아쓰면 몇 개를 틀릴까</h3>
      ${seg('lv', '기록 고르기', LV.map((v, i) => [i, v[0]]), 1)}
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 300 130" data-g role="img"></svg></div>
        <div class="hgh-col"><div class="hgh-big" data-lb></div><p class="small" style="margin:0" data-lm></p></div></div>
      <p class="hgh-src">예문과 받아쓰기는 단순화한 예시이고, 오류율은 단어 단위 편집 거리로 실제 계산해요. 기록: Microsoft 블로그(2016-10-18), Xiong 외 “Achieving Human Parity in Conversational Speech Recognition”(arXiv 1610.05256, Switchboard·CallHome).</p></div>`;
    const $ = q => el.querySelector(q);
    $('[data-ref]').innerHTML = R.map(w => `<span>${esc(w)}</span>`).join('');
    const calc = () => {
      const H = $('[data-in]').value.trim().split(/\s+/).filter(Boolean), ops = align(R, H);
      const c = { sub: 0, del: 0, ins: 0 }; ops.forEach(o => { if (o.t !== 'ok') c[o.t]++; });
      $('[data-al]').innerHTML = ops.map(o => o.t === 'ok' ? `<span>${esc(o.r)}</span>` : o.t === 'sub' ? `<span class="f" title="${esc(o.r)} → ${esc(o.h)}">${esc(o.h)}</span>` : o.t === 'del' ? `<span class="m x" title="빠뜨림">${esc(o.r)}</span>` : `<span class="y" title="덧붙임">+${esc(o.h)}</span>`).join('') || '<span>(비어 있어요)</span>';
      const e = c.sub + c.del + c.ins, w = e / R.length * 100;
      $('[data-w]').innerHTML = `${ko(w)}%<small>단어 오류율</small>`;
      $('[data-wm]').innerHTML = `(바뀜 ${c.sub} + 빠뜨림 ${c.del} + 덧붙임 ${c.ins}) ÷ 정답 ${R.length}단어. ${e === 1 ? '틀린 단어 하나가 약 5.9%예요. 속기사는 ‘음’을 빼먹고, 기계는 ‘세’를 ‘네’로 잘못 들었어요. 오류율은 같아도 실수의 종류는 달라요.' : e === 0 ? '완벽해요!' : '덧붙인 단어도 오류로 세서, 100%를 넘을 수도 있어요.'}`;
    };
    const grid = () => {
      const [n, v] = LV[lv], k = Math.round(v); let o = '';
      for (let i = 0; i < 100; i++) { const cx = 8 + (i % 20) * 14.6, cy = 10 + Math.floor(i / 20) * 22, bad = i < k; o += `<rect x="${cx}" y="${cy}" width="11" height="16" rx="3" fill="${bad ? 'var(--blueb)' : 'var(--bg3)'}"/>`; }
      $('[data-g]').innerHTML = o; $('[data-g]').setAttribute('aria-label', `100단어 중 약 ${k}개 틀림`);
      $('[data-lb]').innerHTML = `${v}%<small>${n}</small>`;
      $('[data-lm]').textContent = lv === 0 ? '한 달 만에 6.3%에서 5.9%로 내려가 속기사와 같아졌어요.' : lv === 2 ? '같은 시험 대화를 전문 속기사에게 받아쓰게 한 결과예요. 사람도 100단어에 6개쯤 틀려요.' : lv === 4 ? '가족·지인 사이의 통화라 더 어려운 시험이에요. 같은 시스템도 오류가 두 배 가까이 됐어요.' : lv === 3 ? '논문 개정판이 보고한 Switchboard 결과예요.' : '“사람과 같은 수준”이라는 표현은 이 같은 숫자에서 나왔어요.';
    };
    onSeg(el, 'hy', v => { $('[data-in]').value = WER_HYP[v]; calc(); });
    onSeg(el, 'lv', v => { lv = +v; grid(); });
    $('[data-in]').addEventListener('input', () => { el.querySelectorAll('[data-hy]').forEach(b => b.setAttribute('aria-pressed', 'false')); calc(); });
    $('[data-in]').value = WER_HYP.pro; calc(); grid();
  };
  SP['2016-10'].title = '100단어에 6개: 단어 오류율 직접 재기';
  SP['2016-10'].note = '오류율 기록은 마이크로소프트 논문 · 예문은 단순화한 예시';

  /* ======================================================================
     2017-03 · DeepStack / Libratus (month data). Part A counts the opponent's possible two-card hands exactly: C(50,2)=1,225 and
     how revealed cards shrink it. Part B: why tens of thousands of hands — running averages with a true edge of 49 bb/100 and a
     per-hand spread of 25 bb (단순화한 예시; chosen so that 44,852 hands gives ≈4 standard errors, matching the paper's claim).
     ====================================================================== */
  SP['2017-03'] = function (el, x, api) {
    style();
    const SU = ['♠', '♥', '♦', '♣'], RK = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    const card = (rk, su) => ({ rk, su, id: rk * 4 + su, t: RK[rk] + SU[su], red: su === 1 || su === 2 });
    const me = [card(12, 0), card(11, 1)], board = [card(10, 2), card(5, 3), card(0, 0), card(9, 1), card(7, 2)];
    const deck = []; for (let k = 0; k < 13; k++) for (let u = 0; u < 4; u++) { const c = card(k, u); if (!me.some(m => m.id === c.id)) deck.push(c); }
    const pairs = []; for (let i = 0; i < deck.length; i++) for (let j = i + 1; j < deck.length; j++) pairs.push([deck[i].id, deck[j].id]);
    let shown = 0, NI = 60;
    const N = 44852, SIG = 25, EDGE = 0.49, paths = [11, 22, 33].map(sd => { const r = rng(sd), a = new Float32Array(N); let s = 0; for (let i = 0; i < N; i++) { s += EDGE + SIG * gauss(r); a[i] = s; } return a; });
    const nAt = i => Math.round(Math.exp(Math.log(100) + i / 100 * (Math.log(N) - Math.log(100))));
    el.innerHTML = `<div class="hgh">
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 316 316" data-gr role="img"></svg></div>
        <div class="hgh-col"><div class="hgh-p"><h4>바둑은 판이 다 보이지만, 포커는 상대 카드가 안 보여요</h4><p>내 카드 두 장을 빼면 상대가 들 수 있는 두 장 조합은 정확히 1,225가지예요. AI는 ‘상대가 이 중 무엇을 들었을까’를 확률로 품고 둬야 해요.</p></div>
          <div><span data-me></span> <span class="small">내 카드 ${EX}</span></div><div data-bd aria-live="polite"></div>
          <div class="hgh-ctl"><button class="btn pri" data-nx>카드 펼치기</button><button class="btn" data-rs>처음으로</button></div>
          <div class="hgh-big" data-cnt></div></div></div>
      <h3>운이 큰 게임: 실력을 증명하려면 몇 판이 필요할까 ${EX}</h3>
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 340 210" data-ch role="img"></svg><div class="hgh-leg"><span><i style="background:var(--blue)"></i>같은 실력, 다른 운 3가지</span><span><i style="background:color-mix(in srgb,var(--blue) 14%,var(--bg3))"></i>운이 흔드는 범위(±2배 표준오차)</span></div></div>
        <div class="hgh-col"><div class="hgh-sl"><label for="hgh-pk-n">둔 판 수 <span data-nv></span></label><input id="hgh-pk-n" type="range" min="0" max="100" step="1" value="60" data-n></div>
          <div class="hgh-big" data-z></div><p class="small" style="margin:0" data-zm></p>
          <div class="hgh-ctl"><button class="btn" data-n0="100">100판</button><button class="btn" data-n0="3000">3,000판</button><button class="btn" data-n0="44852">44,852판</button></div></div></div>
      <div class="hgh-stats"><div><b>44,852판</b><span>딥스택 vs 17개국 프로 33명</span></div><div><b>10 / 11명</b><span>3,000판을 끝까지 둔 프로 중 통계적으로 이긴 수</span></div><div><b>49</b><span>100판당 평균 딴 빅블라인드 (표준편차 4배 넘게)</span></div><div><b>12만 판 · 20일</b><span>리브라투스 vs 프로 4명</span></div></div>
      <p class="hgh-src">1,225 = 남은 카드 50장에서 두 장을 고르는 경우의 수로 정확한 계산이에요. 펼친 카드와 운의 그래프(판당 흩어짐 25빅블라인드로 가정)는 단순화한 예시예요. 기록: Moravčík 외 “DeepStack”(Science, arXiv 1701.01724, 2017-03-02); Carnegie Mellon University 발표(2017-01-31).</p></div>`;
    const $ = q => el.querySelector(q);
    const ck = c => `<span class="hgh-pk${c.red ? ' r' : ''}">${c.t}</span>`;
    $('[data-me]').innerHTML = me.map(ck).join('');
    const grid = () => {
      const out = new Set(board.slice(0, shown).map(c => c.id)); let o = '', live = 0;
      pairs.forEach((p, i) => { const dead = out.has(p[0]) || out.has(p[1]); if (!dead) live++; o += `<rect x="${(i % 35) * 9}" y="${Math.floor(i / 35) * 9}" width="8" height="8" rx="1.5" fill="${dead ? 'var(--bg3)' : 'var(--blue)'}" opacity="${dead ? 0.6 : 0.85}"/>`; });
      $('[data-gr]').innerHTML = o; $('[data-gr]').setAttribute('aria-label', `상대가 들 수 있는 조합 ${live}가지`);
      $('[data-cnt]').innerHTML = `${ko(live)}<small>가지 남음</small>`;
      $('[data-bd]').innerHTML = `<p class="small" style="margin:0 0 4px">${['아직 깔린 카드 없음', '', '', '플롭 3장', '턴', '리버'][shown] || ''}</p>` + board.map((c, i) => i < shown ? ck(c) : '<span class="hgh-pk q">?</span>').join('');
      $('[data-nx]').disabled = shown >= 5; $('[data-nx]').textContent = shown === 0 ? '플롭 3장 펼치기' : shown === 3 ? '턴 펼치기' : shown === 4 ? '리버 펼치기' : '다 펼쳤어요';
    };
    const chart = () => {
      const n = nAt(NI), X = k => 30 + (Math.log(k) - Math.log(100)) / (Math.log(N) - Math.log(100)) * 300, Y = v => 105 - clamp(v, -300, 300) / 300 * 90;
      let o = `<line x1="30" x2="330" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--ink2)" stroke-dasharray="3 3"/><text x="26" y="${Y(0) + 4}" text-anchor="end" font-size="10" fill="var(--ink2)">0</text><text x="26" y="${Y(49) + 4}" text-anchor="end" font-size="10" fill="var(--ink)">49</text>`;
      let band = ''; const ks = []; for (let i = 0; i <= 60; i++) ks.push(Math.round(Math.exp(Math.log(100) + i / 60 * (Math.log(n) - Math.log(100)))));
      const se = k => 2 * SIG * 100 / Math.sqrt(k);
      band = ks.map((k, i) => `${i ? 'L' : 'M'}${X(k).toFixed(1)} ${Y(49 + se(k)).toFixed(1)}`).join('') + ks.slice().reverse().map(k => `L${X(k).toFixed(1)} ${Y(49 - se(k)).toFixed(1)}`).join('') + 'Z';
      o += `<path d="${band}" fill="color-mix(in srgb,var(--blue) 14%,var(--bg3))"/><line x1="30" x2="330" y1="${Y(49)}" y2="${Y(49)}" stroke="var(--ink)" stroke-width="1"/>`;
      paths.forEach((a, pi) => { o += `<path d="${ks.map((k, i) => `${i ? 'L' : 'M'}${X(k).toFixed(1)} ${Y(a[k - 1] / k * 100).toFixed(1)}`).join('')}" fill="none" stroke="var(--blue)" stroke-width="2" opacity="${[1, .65, .4][pi]}"/>`; });
      o += `<text x="30" y="204" font-size="10" fill="var(--ink2)">100판</text><text x="330" y="204" text-anchor="end" font-size="10" fill="var(--ink2)">44,852판 (로그 눈금)</text><text x="34" y="12" font-size="10" fill="var(--ink2)">100판당 딴 빅블라인드</text>`;
      $('[data-ch]').innerHTML = o;
      const z = 49 / (SIG * 100 / Math.sqrt(n));
      $('[data-nv]').textContent = ko(n, 0) + '판'; $('[data-n]').setAttribute('aria-valuetext', ko(n, 0) + '판');
      $('[data-ch]').setAttribute('aria-label', `${ko(n, 0)}판 동안의 평균 성적 변화`);
      $('[data-z]').innerHTML = `${ko(z, 1)}배<small>실력 차 ÷ 운의 흔들림</small>`;
      $('[data-zm]').textContent = z < 2 ? '아직은 운이 실력보다 커요. 같은 실력이라도 질 때가 많아, 이겼다고 말할 수 없어요.' : z < 4 ? '실력이 보이기 시작했지만, 과학 논문이 요구하는 확신에는 모자라요.' : '판 수가 충분히 쌓여 운의 흔들림이 실력 차의 4분의 1 밑으로 줄었어요. 딥스택 논문이 말한 “표준편차 4배”가 이런 뜻이에요.';
    };
    $('[data-nx]').addEventListener('click', () => { shown = shown === 0 ? 3 : Math.min(5, shown + 1); grid(); });
    $('[data-rs]').addEventListener('click', () => { shown = 0; grid(); });
    $('[data-n]').addEventListener('input', e => { NI = +e.target.value; chart(); });
    el.querySelectorAll('[data-n0]').forEach(b => b.addEventListener('click', () => { const k = +b.dataset.n0; NI = Math.round((Math.log(k) - Math.log(100)) / (Math.log(N) - Math.log(100)) * 100); $('[data-n]').value = NI; chart(); }));
    grid(); chart();
  };
  SP['2017-03'].title = '안 보이는 카드, 운을 이기는 판 수';
  SP['2017-03'].note = '조합 수는 정확한 계산 · 운 그래프는 단순화한 예시 · 기록은 딥스택 논문';

  /* ======================================================================
     2017-12 · AlphaZero (arXiv 1712.01815; month data): passed Elmo <2h, Stockfish ~4h, AlphaGo Lee ~8h; 100-game results;
     80,000 vs 70,000,000 positions per second. The search-tree sketch is a 단순화한 예시.
     ====================================================================== */
  SP['2017-12'] = function (el, x, api) {
    style();
    const G = [{ n: '장기(쇼기)', o: '엘모', h: 2, w: 90, d: 2, l: 8, t: '2시간 미만' }, { n: '체스', o: '스톡피시', h: 4, w: 28, d: 72, l: 0, t: '약 4시간' }, { n: '바둑', o: '알파고 리', h: 8, w: 60, d: 0, l: 40, t: '약 8시간', vs: '알파고 제로(3일 학습)' }];
    let hr = 0, eng = 'az', fill = 1;
    el.innerHTML = `<div class="hgh">
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 340 170" data-tl role="img"></svg></div>
        <div class="hgh-col"><div class="hgh-p"><h4>규칙만 알려 주고, 스스로 두게 했어요</h4><p>같은 알고리즘이 세 게임을 따로 배웠어요. 시간을 움직여 언제 각 게임의 최강 프로그램을 넘었는지 보세요.</p></div>
          <div class="hgh-sl"><label for="hgh-az-h">학습 시간 <span data-hv></span></label><input id="hgh-az-h" type="range" min="0" max="9" step="0.1" value="0" data-h></div>
          <div class="hgh-ctl"><button class="btn pri" data-pl>학습 돌리기 ▶</button></div><p class="small" style="margin:0" aria-live="polite" data-hm></p></div></div>
      <h3>1초에 살펴보는 수: 많이 보기 vs 잘 골라 보기</h3>
      ${seg('en', '엔진 고르기', [['az', '알파제로 8만 개'], ['sf', '스톡피시 7,000만 개']], 'az')}
      <div class="hgh-two"><div class="hgh-p"><canvas class="hgh-cv" data-cv style="height:200px" role="img" aria-label="1초에 살펴본 수, 점 하나가 1,000개"></canvas><p class="small" style="margin:6px 0 0">점 하나 = 수 1,000개</p></div>
        <div class="hgh-col"><div class="hgh-big" data-sv></div><svg class="hgh-svg" viewBox="0 0 300 110" data-tr role="img"></svg><p class="small" style="margin:0" data-tm></p></div></div>
      <h3>학습을 마친 뒤 100판 대결</h3>
      <div class="hgh-p"><div class="hgh-bars" data-rs></div><div class="hgh-leg" style="margin-top:8px"><span><i style="background:var(--blue)"></i>알파제로 승</span><span><i style="background:color-mix(in srgb,var(--blue) 30%,var(--bg3))"></i>무승부</span><span><i style="background:var(--ink2)"></i>패</span></div></div>
      <p class="hgh-src">시간·대국 결과·초당 탐색 수: Silver 외, “Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm”(arXiv 1712.01815, 2017-12-05). 셀프 플레이에는 1세대 TPU 5,000개가 쓰였어요. 오른쪽 나무 그림은 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const tl = () => {
      const X = h => 70 + h / 9 * 255; let o = '';
      for (let h = 0; h <= 9; h++) o += `<text x="${X(h)}" y="164" text-anchor="middle" font-size="10" fill="var(--ink2)">${h}h</text>`;
      G.forEach((g, i) => { const y = 30 + i * 44, done = hr >= g.h; o += `<text x="4" y="${y + 4}" font-size="12" fill="var(--ink)" font-weight="600">${g.n}</text><rect x="70" y="${y - 5}" width="255" height="10" rx="5" fill="var(--bg3)"/><rect x="70" y="${y - 5}" width="${(Math.min(hr, 9) / 9 * 255).toFixed(1)}" height="10" rx="5" fill="${done ? 'var(--blue)' : 'color-mix(in srgb,var(--blue) 40%,var(--bg3))'}"/><line x1="${X(g.h)}" x2="${X(g.h)}" y1="${y - 12}" y2="${y + 12}" stroke="var(--ink)" stroke-width="2"/><text x="${X(g.h) + (g.h > 6 ? -4 : 4)}" y="${y - 12}" text-anchor="${g.h > 6 ? 'end' : 'start'}" font-size="10.5" fill="var(--ink)">${done ? '✓ ' : ''}${g.o} (${g.t})</text>`; });
      $('[data-tl]').innerHTML = o;
      const passed = G.filter(g => hr >= g.h).map(g => g.o);
      $('[data-hv]').textContent = ko(hr) + '시간'; $('[data-h]').setAttribute('aria-valuetext', ko(hr) + '시간');
      $('[data-tl]').setAttribute('aria-label', `학습 ${ko(hr)}시간: ${passed.length ? passed.join(', ') + ' 추월' : '아직 추월 없음'}`);
      $('[data-hm]').textContent = passed.length === 3 ? '하루도 안 되어 세 게임 모두 최강 프로그램을 넘었어요. 사람의 기보도, 게임별 요령도 없이요.' : passed.length ? `${passed.join(', ')}을(를) 넘었어요.` : '처음엔 무작위로 둬요.';
    };
    const tk = ticker(el, api, dt => { hr = Math.min(9, hr + dt * 2.2); $('[data-h]').value = hr; tl(); if (hr >= 9) return false; });
    const dots = () => {
      const { g, w, h } = fitCanvas($('[data-cv]')), n = Math.round((eng === 'az' ? 80 : 70000) * fill), blue = cssCol(el, 'var(--blue)'), sz = eng === 'az' ? 6 : 1, gap = eng === 'az' ? 9 : 1, cols = Math.floor((w - 8) / gap);
      g.clearRect(0, 0, w, h); g.fillStyle = blue;
      for (let i = 0; i < n; i++) { const cx = 4 + (i % cols) * gap, cy = 4 + Math.floor(i / cols) * gap; if (cy > h) break; g.fillRect(cx, cy, sz, sz); }
      const big = eng === 'az' ? '8만 개' : '7,000만 개';
      $('[data-sv]').innerHTML = `${big}<small>1초에 살펴본 수</small>`;
      let o = ''; const node = (x1, y1, on) => `<circle cx="${x1}" cy="${y1}" r="4" fill="${on ? 'var(--blue)' : 'var(--ink2)'}"/>`;
      if (eng === 'az') { const pts = [[150, 10], [110, 40], [150, 40], [190, 40], [150, 70], [170, 70], [160, 100]]; o += [[0, 1], [0, 2], [0, 3], [2, 4], [2, 5], [5, 6]].map(([a, b]) => `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="var(--blue)" stroke-width="2"/>`).join('') + pts.map((p, i) => node(p[0], p[1], i !== 1 && i !== 3)).join(''); }
      else { o += node(150, 10, 1); for (let i = 0; i < 9; i++) { const xx = 22 + i * 32; o += `<line x1="150" y1="10" x2="${xx}" y2="45" stroke="var(--ink2)"/>` + node(xx, 45, 1); for (let j = 0; j < 3; j++) { const x2 = xx - 10 + j * 10; o += `<line x1="${xx}" y1="45" x2="${x2}" y2="80" stroke="var(--ink2)" opacity=".6"/><circle cx="${x2}" cy="80" r="2.5" fill="var(--ink2)"/>`; } } }
      $('[data-tr]').innerHTML = o; $('[data-tr]').setAttribute('aria-label', eng === 'az' ? '유망한 수만 골라 깊게 보는 좁은 나무' : '거의 모든 수를 넓게 보는 나무');
      $('[data-tm]').textContent = eng === 'az' ? '알파제로는 스톡피시보다 약 875분의 1만 살펴봤어요. 대신 신경망이 “좋아 보이는 수”를 골라 그쪽만 깊게 읽었어요.' : '스톡피시는 사람이 다듬은 평가 규칙으로 엄청나게 많은 수를 넓게 계산했어요. 그래도 100판에서 한 번도 이기지 못했어요.';
    };
    const ftk = ticker(el, api, dt => { fill = Math.min(1, fill + dt * 1.2); dots(); if (fill >= 1) return false; });
    $('[data-rs]').innerHTML = G.map(g => `<div class="hgh-bar"><span title="${g.vs || g.o}">vs ${g.vs || g.o}</span><span class="t" role="img" aria-label="${g.w}승 ${g.d}무 ${g.l}패"><i class="w" style="width:${g.w}%"></i><i class="d" style="width:${g.d}%"></i><i class="l" style="width:${g.l}%"></i></span><b>${g.w}-${g.d}-${g.l}</b></div>`).join('');
    $('[data-h]').addEventListener('input', e => { tk.stop(); hr = +e.target.value; tl(); });
    $('[data-pl]').addEventListener('click', () => { if (still()) { hr = 9; $('[data-h]').value = 9; tl(); return; } hr = 0; tk.start(); });
    onSeg(el, 'en', v => { eng = v; if (still()) { fill = 1; dots(); } else { fill = 0; ftk.start(); } });
    onResize($('[data-cv]'), api, dots);
    tl(); dots();
  };
  SP['2017-12'].title = '규칙만 주고 몇 시간: 세 게임의 최강을 넘다';
  SP['2017-12'].note = '시간·대국 결과·탐색 수는 알파제로 논문 · 나무 그림은 단순화한 예시';

  /* ======================================================================
     2018-07 · Dactyl (OpenAI "Learning dexterity", 2018-07-30): ~100 years of experience in 50 hours on 6,144 CPU cores + 8 GPUs;
     results table: no randomizations → max 6 / median 0 successes; all randomizations → max 50 / median 13 (motion tracking);
     no randomization needed ~3 years of simulated experience vs ~100 years with full randomization. The 2-D world plot is a 단순화한 예시.
     ====================================================================== */
  SP['2018-07'] = function (el, x, api) {
    style();
    const r0 = rng(730), REAL = [0.73, 0.31];
    let wd = 0, pts = [], tried = null;
    el.innerHTML = `<div class="hgh">
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 320 250" data-sv role="img"></svg><div class="hgh-leg"><span><i style="background:var(--blue)"></i>연습한 시뮬레이션 세계</span><span><i style="background:var(--yel)"></i>진짜 세상 (정확한 값은 모름)</span></div></div>
        <div class="hgh-col"><div class="hgh-p"><h4>진짜 세상의 마찰과 무게를 정확히 모른다면? ${EX}</h4><p>시뮬레이터는 현실과 조금씩 달라요. 그래서 OpenAI는 마찰·무게·색 같은 값을 매번 무작위로 바꾼 수많은 세계에서 연습시켰어요. 그러면 진짜 세상도 “여러 세계 중 하나”가 돼요.</p></div>
          <div class="hgh-sl"><label for="hgh-dr-w">무작위로 바꾸는 폭 <span data-wv></span></label><input id="hgh-dr-w" type="range" min="0" max="100" step="5" value="0" data-w></div>
          <div class="hgh-ctl"><button class="btn pri" data-go>진짜 손에서 시험하기</button></div>
          <div class="hgh-p" aria-live="polite" data-res><p class="small">폭을 정하고 시험해 보세요.</p></div></div></div>
      <h3>실제 결과: 연속으로 정육면체를 돌린 횟수</h3>
      <div class="hgh-p"><div class="hgh-bars">${bars([{ n: '무작위화 없음 · 최대', v: 6 }, { n: '무작위화 없음 · 중앙값', v: 0 }, { n: '전부 무작위화 · 최대', v: 50, hi: 1 }, { n: '전부 무작위화 · 중앙값', v: 13, hi: 1 }], 50, v => v + '회')}</div><p class="small" style="margin-top:8px">50회는 시험의 상한이에요(동작 추적 기준). 무작위화 없이 배우는 데는 시뮬레이션 경험 약 3년, 모든 무작위화를 넣고 같은 수준에 이르는 데는 약 100년이 걸렸어요.</p></div>
      <div class="hgh-stats"><div><b>약 100년</b><span>50시간 동안 모은 경험</span></div><div><b>약 17,500배</b><span>현실보다 빠른 연습 (100년 ÷ 50시간)</span></div><div><b>6,144개 + 8대</b><span>CPU 코어 + GPU</span></div><div><b>24 vs 7</b><span>손의 자유도 vs 보통 로봇 팔</span></div></div>
      <p class="hgh-src">결과표·경험 시간: OpenAI, “Learning Dexterity”(2018-07-30). 17,500배는 100년(876,000시간)을 50시간으로 나눈 값이에요. 위쪽 2차원 세계 그림과 성공 판정은 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const X = v => 30 + v * 270, Y = v => 220 - v * 200;
    const gen = () => { pts = []; const h = 0.04 + wd / 100 * 0.5; for (let i = 0; i < 90; i++) pts.push([clamp(0.4 + (r0() * 2 - 1) * h, 0, 1), clamp(0.55 + (r0() * 2 - 1) * h, 0, 1)]); };
    const draw = () => {
      const h = 0.04 + wd / 100 * 0.5, inside = Math.abs(REAL[0] - 0.4) < h && Math.abs(REAL[1] - 0.55) < h;
      let o = `<rect x="30" y="20" width="270" height="200" rx="8" fill="var(--bg3)" opacity=".5"/><text x="165" y="244" text-anchor="middle" font-size="11" fill="var(--ink2)">마찰 →</text><text x="12" y="120" font-size="11" fill="var(--ink2)" transform="rotate(-90 12 120)" text-anchor="middle">물체 무게 →</text>`;
      o += `<rect x="${X(Math.max(0, 0.4 - h))}" y="${Y(Math.min(1, 0.55 + h))}" width="${X(Math.min(1, 0.4 + h)) - X(Math.max(0, 0.4 - h))}" height="${Y(Math.max(0, 0.55 - h)) - Y(Math.min(1, 0.55 + h))}" rx="6" fill="color-mix(in srgb,var(--blue) 14%,transparent)"/>`;
      o += pts.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.4" fill="var(--blue)" opacity=".8"/>`).join('');
      o += `<text x="${X(0.4)}" y="${Y(0.55) - 10}" text-anchor="middle" font-size="10.5" fill="var(--ink)">시뮬레이터 기본값</text><circle cx="${X(0.4)}" cy="${Y(0.55)}" r="5" fill="var(--ink)"/>`;
      if (tried !== null || wd > 0) o += `<path d="M${X(REAL[0])} ${Y(REAL[1]) - 9} l2.6 6 6.4.4 -5 4 1.7 6.3 -5.7 -3.5 -5.7 3.5 1.7 -6.3 -5 -4 6.4 -.4z" fill="var(--yel)" stroke="var(--ink)" stroke-width="1"/><text x="${X(REAL[0])}" y="${Y(REAL[1]) + 20}" text-anchor="middle" font-size="10.5" fill="var(--ink)">진짜 세상</text>`;
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', `무작위화 폭 ${wd}%: 연습 세계 90개가 ${inside ? '진짜 세상을 감싸요' : '진짜 세상에 닿지 않아요'}`);
      $('[data-wv]').textContent = wd ? wd + '%' : '없음'; $('[data-w]').setAttribute('aria-valuetext', wd ? wd + '%' : '없음');
      if (tried !== null) $('[data-res]').innerHTML = tried ? `<h4>성공! 진짜 손에서도 계속 돌려요</h4><p>연습한 세계들이 진짜 세상을 감싸서, 처음 보는 조건도 “늘 하던 것 중 하나”가 됐어요.</p>` : `<h4>떨어뜨렸어요</h4><p>시뮬레이터 하나에만 딱 맞게 배워서, 마찰과 무게가 조금 다른 진짜 손에서는 금방 실패해요.</p>`;
      return inside;
    };
    $('[data-w]').addEventListener('input', e => { wd = +e.target.value; tried = null; $('[data-res]').innerHTML = '<p class="small">폭을 정하고 시험해 보세요.</p>'; gen(); draw(); });
    $('[data-go]').addEventListener('click', () => { const h = 0.04 + wd / 100 * 0.5; tried = Math.abs(REAL[0] - 0.4) < h && Math.abs(REAL[1] - 0.55) < h; draw(); });
    gen(); draw();
  };
  SP['2018-07'].title = '진짜 세상을 모를 땐, 세상을 여러 개 만들어 연습';
  SP['2018-07'].note = '결과표와 경험 시간은 OpenAI 발표 · 2차원 세계 그림은 단순화한 예시';

  /* ======================================================================
     2018-11 · BERT open source. Masking rule from Devlin et al. (arXiv 1810.04805 §3.1): 15% of tokens; of those 80% [MASK], 10% random,
     10% unchanged. Pre-training: BERT-Large on 16 Cloud TPUs, 4 days (paper §A.2); fine-tuning SQuAD ≈30 min on 1 Cloud TPU (Google blog).
     Sentence and random tokens are 단순화한 예시.
     ====================================================================== */
  SP['2018-11'] = function (el, x, api) {
    style(); const esc = api.esc;
    const W = '오늘 아침 도서관 앞 카페 에서 친구 와 함께 따뜻한 커피 를 마시며 새로 나온 소설 이야기 를 나눴 다 그리고 오후 에는 공원 을 천천히 걸었 다'.split(' ');
    const RND = ['사과', '달리', '파란', '숫자', '바다', '기차', '노래', '연필'];
    const r = rng(1811); let cur = [], tot = { m: 0, r: 0, k: 0 }, labs = 20, show = false;
    el.innerHTML = `<div class="hgh">
      <div class="hgh-p"><h4>BERT의 공부법: 빈칸 맞히기 ${EX}</h4><div class="hgh-chipline" data-tx aria-live="polite"></div>
        <div class="hgh-leg" style="margin-top:8px"><span><i style="background:var(--ink)"></i>[MASK]로 가림</span><span><i style="background:var(--yel)"></i>엉뚱한 단어로 바꿈</span><span><i style="background:color-mix(in srgb,var(--blue) 22%,var(--bg))"></i>그대로 두지만 맞혀야 함</span></div></div>
      <div class="hgh-ctl"><button class="btn pri" data-rl>15% 골라 가리기</button><button class="btn" data-r50>50번 굴리기</button><button class="btn" data-ans aria-pressed="false">정답 보기</button></div>
      <div class="hgh-two"><div class="hgh-p"><div class="hgh-bars" data-tot></div></div><div class="hgh-p"><p>모델은 고른 자리의 원래 단어를 맞혀야 해요. 일부는 그대로 두고 일부는 엉뚱한 단어로 바꾸는 이유는, 실제로 쓸 때는 [MASK]가 없기 때문이에요. 모델이 모든 단어를 의심하며 읽게 돼요.</p></div></div>
      <h3>한 번 크게 배운 모델을, 모두가 나눠 쓰면</h3>
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 320 150" data-cs role="img"></svg></div>
        <div class="hgh-col"><div class="hgh-sl"><label for="hgh-bt-n">질의응답 시스템을 만들려는 연구실 <span data-nv></span></label><input id="hgh-bt-n" type="range" min="1" max="100" step="1" value="20" data-n></div>
          <div class="hgh-big" data-sv></div><p class="small" style="margin:0" data-sm></p></div></div>
      <p class="hgh-src">가리는 규칙(15%, 그중 80%·10%·10%)과 사전학습 비용(BERT-Large, 클라우드 TPU 16대로 4일): Devlin 외, arXiv 1810.04805. 미세조정 30분(클라우드 TPU 1대): Google AI Blog “Open Sourcing BERT”(2018-11-02). TPU·시간은 두 값을 곱해 비교했고, 예문은 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const roll = () => { const n = Math.max(1, Math.round(W.length * 0.15)), idx = new Set(); while (idx.size < n) idx.add(Math.floor(r() * W.length)); cur = [...idx].map(i => { const p = r(), t = p < 0.8 ? 'm' : p < 0.9 ? 'r' : 'k'; tot[t]++; return { i, t, w: RND[Math.floor(r() * RND.length)] }; }); };
    const paint = () => {
      $('[data-tx]').innerHTML = W.map((w, i) => { const c = cur.find(o => o.i === i); if (!c) return `<span>${esc(w)}</span>`; const a = show ? ` → ${esc(w)}` : ''; return c.t === 'm' ? `<span class="m">[MASK]${a}</span>` : c.t === 'r' ? `<span class="y">${esc(c.w)}${a}</span>` : `<span class="o">${esc(w)}${show ? ' ✓' : ''}</span>`; }).join('');
      const s = tot.m + tot.r + tot.k || 1;
      $('[data-tot]').innerHTML = `<p class="small" style="margin:0">지금까지 고른 단어 ${tot.m + tot.r + tot.k}개는 어떻게 처리됐나</p>` + bars([{ n: '[MASK]', v: tot.m / s * 100, hi: 1 }, { n: '엉뚱한 단어', v: tot.r / s * 100, y: 1 }, { n: '그대로', v: tot.k / s * 100 }], 100, v => ko(v, 0) + '%');
    };
    const cost = () => {
      const pre = 16 * 96, ft = 0.5, a = labs * (pre + ft), b = pre + labs * ft;
      const H = v => Math.max(2, v / a * 110);
      $('[data-cs]').innerHTML = `<rect x="40" y="${130 - H(a)}" width="90" height="${H(a)}" rx="6" fill="var(--ink2)"/><rect x="190" y="${130 - H(b)}" width="90" height="${H(b)}" rx="6" fill="var(--blue)"/><text x="85" y="146" text-anchor="middle" font-size="11" fill="var(--ink)">모두 처음부터</text><text x="235" y="146" text-anchor="middle" font-size="11" fill="var(--ink)">공개 모델 미세조정</text><text x="85" y="${124 - H(a)}" text-anchor="middle" font-size="11" fill="var(--ink)">${ko(a, 0)}</text><text x="235" y="${124 - H(b)}" text-anchor="middle" font-size="11" fill="var(--ink)">${ko(b, 0)}</text>`;
      $('[data-cs]').setAttribute('aria-label', `TPU·시간 비교: 모두 처음부터 ${ko(a, 0)}, 공개 모델 ${ko(b, 0)}`);
      $('[data-nv]').textContent = labs + '곳'; $('[data-n]').setAttribute('aria-valuetext', labs + '곳');
      $('[data-sv]').innerHTML = `${ko(a / b, 0)}배<small>절약 (TPU·시간)</small>`;
      $('[data-sm]').textContent = `사전학습 한 번 = TPU 16대 × 96시간 = 1,536 TPU·시간. 미세조정은 0.5 TPU·시간이라 약 3,000분의 1이에요. 구글이 사전학습을 한 번 해서 공개하자, 나머지는 미세조정만 하면 됐어요.`;
    };
    $('[data-rl]').addEventListener('click', () => { roll(); paint(); });
    $('[data-r50]').addEventListener('click', () => { for (let k = 0; k < 50; k++) roll(); paint(); });
    $('[data-ans]').addEventListener('click', e => { show = !show; e.currentTarget.setAttribute('aria-pressed', String(show)); paint(); });
    $('[data-n]').addEventListener('input', e => { labs = +e.target.value; cost(); });
    roll(); paint(); cost();
  };
  SP['2018-11'].title = '빈칸 맞히기로 배운 모델, 누구나 30분에';
  SP['2018-11'].note = '가리기 규칙과 비용은 BERT 논문·구글 블로그 · 예문은 단순화한 예시';

  /* ======================================================================
     2018-12 · AlphaFold at CASP13 (month data). AlphaFold 1 predicted distances between residue pairs, then built a structure that
     agrees with them. Here a 20-bead 2-D chain (단순화한 예시) → its distance map; then a real gradient-descent fit rebuilds the shape
     from the map alone (rotation / mirror do not change distances).
     ====================================================================== */
  SP['2018-12'] = function (el, x, api) {
    style();
    const N = 20, T = [];
    for (let i = 0; i < N; i++) { if (i < 8) T.push([0, i]); else if (i < 12) { const a = Math.PI * (i - 7) / 5; T.push([0.9 - 0.9 * Math.cos(a), 7 + 0.9 * Math.sin(a) * 1.1]); } else T.push([1.8, 7 - (i - 12)]); }
    const S0 = T.map((_, i) => [i * 0.75, 0]);
    let f = 1, pick = [3, 16], C = null, it = 0, loss = 0;
    const dist = (A, i, j) => Math.hypot(A[i][0] - A[j][0], A[i][1] - A[j][1]);
    const cur = () => T.map((p, i) => [S0[i][0] + (p[0] - S0[i][0]) * f, S0[i][1] + (p[1] - S0[i][1]) * f]);
    el.innerHTML = `<div class="hgh">
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 300 220" data-ch role="img"></svg></div>
        <div class="hgh-col"><div class="hgh-p"><h4>단백질 사슬과 ‘거리 지도’ ${EX}</h4><p>아미노산 사슬이 접히면 멀리 떨어진 번호끼리도 가까워져요. 오른쪽 아래 지도는 모든 쌍의 거리를 칸 하나씩 칠한 것(가까울수록 진하게)이에요. 지도의 칸을 눌러 보세요.</p></div>
          <div class="hgh-sl"><label for="hgh-af-f">접힘 정도 <span data-fv></span></label><input id="hgh-af-f" type="range" min="0" max="100" step="1" value="100" data-f></div></div></div>
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 230 230" data-mp role="group" aria-label="20×20 거리 지도"></svg></div>
        <div class="hgh-col"><div class="hgh-p" aria-live="polite"><p data-pm></p></div>
          <div class="hgh-p"><h4>거꾸로: 지도만 보고 모양 맞추기</h4><p>알파폴드는 신경망으로 이 거리 지도를 예측한 뒤, 지도와 맞도록 구조를 조금씩 고쳐 나갔어요. 무작위로 흩은 점에서 시작해 직접 해 볼까요?</p></div>
          <div class="hgh-ctl"><button class="btn pri" data-fit>지도로 구조 맞추기 ▶</button></div><div class="hgh-big" data-ls></div></div></div>
      <div class="hgh-p"><div class="hgh-bars">${bars([{ n: '알파폴드 (보도 기준)', v: 25, hi: 1 }, { n: '2위 팀 (보도 기준)', v: 3 }, { n: '알파폴드 (논문 TM≥0.7)', v: 24, hi: 1 }, { n: '다음 방법 (논문)', v: 14 }], 43, v => v + '/43')}</div><p class="small" style="margin-top:8px">43개 중 가장 정확한(또는 고정확도) 구조를 낸 개수 · 참가 98팀</p></div>
      <p class="hgh-src">대회 결과: The Guardian 보도(2018-12-02), Senior 외 CASP13 논문(Proteins, 2019). 20개 구슬 사슬과 거리 지도는 단순화한 예시이고, ‘구조 맞추기’는 거리 오차를 줄이는 경사 하강법을 브라우저에서 실제로 돌린 결과예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const chain = (A, ghost) => {
      const xs = A.map(p => p[0]), ys = A.map(p => p[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, sc = Math.min(260 / Math.max(1, Math.max(...xs) - Math.min(...xs)), 180 / Math.max(1, Math.max(...ys) - Math.min(...ys)), 22);
      const P = A.map(p => [150 + (p[0] - mx) * sc, 110 - (p[1] - my) * sc]);
      let o = `<path d="${P.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')}" fill="none" stroke="var(--ink2)" stroke-width="3" stroke-linejoin="round"/>`;
      const [a, b] = pick; o += `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="var(--yel)" stroke-width="3" stroke-dasharray="5 4"/>`;
      P.forEach((p, i) => { const hi = i === a || i === b; o += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${hi ? 8 : 6.5}" fill="${hi ? 'var(--blueb)' : 'var(--blue)'}"/>`; if (hi) o += `<text x="${(p[0] + 12).toFixed(1)}" y="${(p[1] + (i === a ? -8 : 16)).toFixed(1)}" font-size="11" font-weight="700" fill="var(--ink)" stroke="var(--bg)" stroke-width="3" paint-order="stroke">${i + 1}</text>`; });
      if (ghost) o += `<text x="8" y="16" font-size="11" fill="var(--ink2)">${ghost}</text>`;
      $('[data-ch]').innerHTML = o;
    };
    const map = A => {
      const s = 10.5; let o = '';
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const d = dist(A, i, j), k = clamp(1 - d / 8, 0, 1), on = (i === pick[0] && j === pick[1]) || (i === pick[1] && j === pick[0]); o += `<rect x="${10 + j * s}" y="${10 + i * s}" width="${s - 1}" height="${s - 1}" rx="1.5" fill="color-mix(in srgb,var(--blue) ${Math.round(k * 90)}%,var(--bg3))" ${on ? 'stroke="var(--yel)" stroke-width="2"' : ''} data-ij="${i},${j}"/>`; }
      $('[data-mp]').innerHTML = o;
      const d = dist(A, pick[0], pick[1]);
      $('[data-pm]').innerHTML = `<b>${pick[0] + 1}번과 ${pick[1] + 1}번</b>: 사슬 번호로는 ${Math.abs(pick[1] - pick[0])}칸 떨어져 있지만, 실제 거리는 ${ko(d)}칸이에요. ${d < 2.2 && Math.abs(pick[1] - pick[0]) > 4 ? '접히면서 가까워진 쌍이에요. 이런 쌍이 구조의 열쇠예요.' : '지도에서 진한 칸일수록 가까운 쌍이에요.'}`;
    };
    const show = () => { const A = cur(); chain(A); map(A); $('[data-fv]').textContent = f * 100 | 0; $('[data-f]').setAttribute('aria-valuetext', `${f * 100 | 0}%`); };
    const D = () => { const A = cur(), M = []; for (let i = 0; i < N; i++) { M.push([]); for (let j = 0; j < N; j++) M[i].push(dist(A, i, j)); } return M; };
    let TM = D();
    const gd = k => { for (let s = 0; s < k; s++) { const g = C.map(() => [0, 0]); loss = 0; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const dx = C[i][0] - C[j][0], dy = C[i][1] - C[j][1], d = Math.hypot(dx, dy) + 1e-9, e = d - TM[i][j], w = 1 / (1 + TM[i][j]); loss += w * e * e; const gx = w * 2 * e * dx / d, gy = w * 2 * e * dy / d; g[i][0] += gx; g[i][1] += gy; g[j][0] -= gx; g[j][1] -= gy; } C.forEach((p, i) => { p[0] -= 0.02 * g[i][0]; p[1] -= 0.02 * g[i][1]; }); it++; } };
    const fitShow = () => { chain(C, `맞추는 중 · ${it}번 고침`); $('[data-ls]').innerHTML = `${ko(loss, 2)}<small>거리 지도와의 차이</small>`; };
    const tk = ticker(el, api, () => { gd(6); fitShow(); if (it >= 900 || loss < 0.002) { chain(C, it >= 900 || loss < 0.002 ? '완성: 지도와 같은 모양 (돌아가거나 뒤집혀도 거리는 같아요)' : ''); return false; } });
    $('[data-f]').addEventListener('input', e => { tk.stop(); f = +e.target.value / 100; TM = D(); show(); });
    $('[data-mp]').addEventListener('click', e => { const t = e.target.closest('[data-ij]'); if (!t) return; const [i, j] = t.dataset.ij.split(',').map(Number); if (i === j) return; pick = [Math.min(i, j), Math.max(i, j)]; tk.stop(); show(); });
    $('[data-mp]').setAttribute('tabindex', '0');
    $('[data-mp]').addEventListener('keydown', e => { const m = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key]; if (!m) return; e.preventDefault(); let [a, b] = pick; a = clamp(a + m[0], 0, N - 1); b = clamp(b + m[1], 0, N - 1); if (a === b) return; pick = [Math.min(a, b), Math.max(a, b)]; tk.stop(); show(); });
    $('[data-fit]').addEventListener('click', () => { const r = rng(1202 + it); C = T.map(() => [r() * 8, r() * 8]); it = 0; TM = D(); if (still()) { gd(900); fitShow(); chain(C, '완성: 지도와 같은 모양'); return; } tk.start(); });
    show();
  };
  SP['2018-12'].title = '거리 지도에서 구조로: 알파폴드의 첫걸음';
  SP['2018-12'].note = '대회 결과는 보도·논문 · 사슬과 지도는 단순화한 예시, 구조 맞추기는 실제 계산';

  /* ======================================================================
     2019-06 · XLNet permutation language modeling (Yang et al., arXiv 1906.08237): predict tokens in a sampled factorization order,
     each seeing only tokens earlier in that order — bidirectional context without [MASK]. Sentence = 단순화한 예시.
     ====================================================================== */
  SP['2019-06'] = function (el, x, api) {
    style(); const esc = api.esc;
    const TK = ['나는', '오늘', '서울에', '간다'], n = TK.length;
    let md = 'xl', ord = [2, 0, 3, 1], build = [], tgt = 3;
    el.innerHTML = `<div class="hgh">
      ${seg('md', '학습 방식', [['gpt', 'GPT: 왼쪽→오른쪽'], ['bert', 'BERT: 빈칸 맞히기'], ['xl', 'XLNet: 순서 섞기']], 'xl')}
      <div class="hgh-two"><div class="hgh-p"><h4>누가 누구를 볼 수 있나 ${EX}</h4><svg class="hgh-svg" viewBox="0 0 300 230" data-mx role="img"></svg><div class="hgh-leg"><span><i style="background:var(--blue)"></i>볼 수 있음</span><span><i style="background:var(--bg3)"></i>볼 수 없음</span></div></div>
        <div class="hgh-col"><div class="hgh-p"><div class="hgh-txt" data-tx></div></div>
          <div class="hgh-ctl" data-xc><button class="btn pri" data-sh>순서 섞기</button><span class="small">또는 단어를 차례로 눌러 순서 만들기</span></div>
          <div class="hgh-ctl" data-tc role="group" aria-label="맞힐 단어 고르기"></div>
          <div class="hgh-p" aria-live="polite"><p data-ms></p></div></div></div>
      <div class="hgh-stats"><div><b>4! = 24가지</b><span>단어 4개로 만들 수 있는 예측 순서</span></div><div><b>20개 과제</b><span>XLNet이 BERT를 앞섰다고 보고</span></div><div><b>GLUE 88.5</b><span>한 달 뒤 RoBERTa가 같은 점수 (더 오래·더 많이 학습)</span></div><div><b>160GB</b><span>RoBERTa 학습 글, BERT의 약 10배</span></div></div>
      <p class="hgh-src">순서 섞기 사전학습: Yang 외, “XLNet”(arXiv 1906.08237, 2019-06-19). RoBERTa: Liu 외(arXiv 1907.11692). 예문과 BERT의 가림 위치는 단순화한 예시예요. 실제로는 순서를 바꿔도 단어의 원래 위치 정보는 그대로 유지돼요.</p></div>`;
    const $ = q => el.querySelector(q);
    const see = (i, j) => { if (i === j) return false; if (md === 'gpt') return j < i; if (md === 'bert') { const M = [2, 3]; return M.includes(i) && !M.includes(j); } return ord.indexOf(j) < ord.indexOf(i); };
    const rows = () => md === 'bert' ? [2, 3] : md === 'gpt' ? [0, 1, 2, 3] : ord;
    const paint = () => {
      let o = ''; const cs = 52, x0 = 74, y0 = 34;
      TK.forEach((t, j) => { o += `<text x="${x0 + j * cs + cs / 2}" y="22" text-anchor="middle" font-size="12" fill="var(--ink2)">${esc(t)}</text>`; });
      TK.forEach((t, i) => { const pr = rows().includes(i); o += `<text x="${x0 - 6}" y="${y0 + i * cs + cs / 2 + 4}" text-anchor="end" font-size="12" fill="${pr ? 'var(--ink)' : 'var(--ink2)'}" font-weight="${i === tgt ? 700 : 400}">${esc(t)}${md === 'xl' ? ` (${ord.indexOf(i) + 1})` : ''}</text>`;
        TK.forEach((_, j) => { const v = pr && see(i, j); o += `<rect x="${x0 + j * cs + 2}" y="${y0 + i * cs + 2}" width="${cs - 4}" height="${cs - 4}" rx="8" fill="${v ? 'var(--blue)' : 'var(--bg3)'}" opacity="${pr ? (i === tgt ? 1 : 0.55) : 0.25}"/>`; if (i === j) o += `<text x="${x0 + j * cs + cs / 2}" y="${y0 + i * cs + cs / 2 + 4}" text-anchor="middle" font-size="11" fill="var(--ink)">맞힐 단어</text>`; }); });
      $('[data-mx]').innerHTML = o;
      $('[data-mx]').setAttribute('aria-label', `${esc(TK[tgt])}을(를) 맞힐 때 보이는 단어: ${TK.filter((_, j) => see(tgt, j)).join(', ') || '없음'}`);
      $('[data-tx]').innerHTML = TK.map((t, i) => { const lab = md === 'xl' ? `<sup style="font-size:12px;color:var(--ink2)">${build.length ? (build.includes(i) ? build.indexOf(i) + 1 : '') : ord.indexOf(i) + 1}</sup>` : ''; const m = md === 'bert' && (i === 2 || i === 3); return md === 'xl' ? `<button class="btn" data-tk="${i}" style="margin:2px" aria-label="${esc(t)}를 다음 순서로">${m ? '[MASK]' : esc(t)}${lab}</button>` : `<span style="padding:2px 6px;border-radius:6px;${m ? 'background:var(--ink);color:var(--bg);font:600 14px var(--mono)' : ''}">${m ? '[MASK]' : esc(t)}</span> `; }).join('');
      el.querySelectorAll('[data-tk]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.tk; if (build.includes(i)) return; build.push(i); if (build.length === n) { ord = build.slice(); build = []; } paint(); }));
      $('[data-tc]').innerHTML = '<span class="small">맞힐 단어:</span>' + rows().map(i => `<button class="btn" data-tg="${i}" aria-pressed="${i === tgt}">${esc(TK[i])}</button>`).join('');
      el.querySelectorAll('[data-tg]').forEach(b => b.addEventListener('click', () => { tgt = +b.dataset.tg; paint(); }));
      $('[data-xc]').hidden = md !== 'xl';
      const vis = TK.filter((_, j) => see(tgt, j));
      $('[data-ms]').innerHTML = md === 'gpt' ? `‘${esc(TK[tgt])}’를 맞힐 때 왼쪽(${vis.join(', ') || '아무것도'})만 봐요. 오른쪽 문맥은 영영 못 써요.` : md === 'bert' ? `‘서울에’와 ‘간다’를 함께 가리면, 둘은 서로를 모른 채 각각 맞혀야 해요. 게다가 실제 글에는 [MASK]가 없어서 학습과 사용이 어긋나요.` : `순서 ${ord.map(i => TK[i]).join(' → ')}. ‘${esc(TK[tgt])}’는 ${vis.length ? vis.join(', ') + '을(를) 보고' : '아무것도 보지 않고'} 맞혀요. 순서를 계속 바꾸면 결국 모든 단어가 양쪽 문맥을 다 배워요.`;
    };
    onSeg(el, 'md', v => { md = v; build = []; if (!rows().includes(tgt)) tgt = rows()[rows().length - 1]; paint(); });
    $('[data-sh]').addEventListener('click', () => { const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } ord = a; build = []; paint(); });
    paint();
  };
  SP['2019-06'].title = '순서를 섞어 맞히면 양쪽 문맥이 다 보인다';
  SP['2019-06'].note = 'XLNet 논문의 아이디어 · 예문은 단순화한 예시';

  /* ======================================================================
     2019-09 · Fine-Tuning LMs from Human Preferences (Ziegler et al., arXiv 1909.08593; OpenAI blog): humans pick the best of 4 samples,
     a reward model learns those picks, RL raises the reward; a sign-flip bug once optimized for the opposite. The 12 continuations, their
     scores and the tiny softmax policy are 단순화한 예시.
     ====================================================================== */
  const PF = [['따뜻한 햇살이 방 안 가득 쏟아졌다. 좋은 일이 생길 것 같았다.', .9, .6], ['차가운 바람이 들어왔다.', -.3, .1], ['밖은 평범했다.', 0, -.6], ['회색 구름이 낮게 깔리고 젖은 아스팔트 냄새가 올라왔다.', -.4, .9], ['새들이 지저귀었고 나는 미소를 지었다.', .8, .3], ['소음이 시끄러워 다시 닫았다. 짜증이 났다.', -.8, 0], ['분홍빛 노을이 강물 위에 번졌다. 마음이 차분해졌다.', .7, .9], ['아무 일도 없었다.', -.1, -.8], ['먼지가 들어와 기침이 났다.', -.6, .2], ['상쾌한 공기에 기분이 좋아졌다.', .7, -.1], ['골목에 노란 은행잎이 수북이 쌓여 바스락거렸다.', .3, .9], ['비가 쏟아져 계획이 모두 망가졌다.', -.9, .2]];
  SP['2019-09'] = function (el, x, api) {
    style(); const esc = api.esc;
    const r = rng(919); let w = [0, 0], th = [0, 0], four = [], picks = 0, flip = false, rlN = 0;
    const sm = (idx, v) => { const z = idx.map(i => Math.exp(PF[i][1] * v[0] + PF[i][2] * v[1])), s = z.reduce((a, b) => a + b, 0); return z.map(q => q / s); };
    const pol = () => sm(PF.map((_, i) => i), th);
    const draw4 = () => { const p = pol(), got = new Set(); let g = 0; while (got.size < 4 && g++ < 400) { let u = r(), k = 0; while (k < PF.length - 1 && u > p[k]) { u -= p[k]; k++; } got.add(k); } four = [...got]; };
    el.innerHTML = `<div class="hgh">
      <div class="hgh-two"><div class="hgh-col"><div class="hgh-p"><h4>1 · 사람이 4개 중 가장 좋은 글을 골라요 ${EX}</h4><p class="small" style="margin-bottom:8px">이어쓰기: “창문을 열자…” · 목표는 <b>밝고 긍정적인 글</b></p><div class="hgh-opt" data-op></div></div>
          <div class="hgh-ctl"><button class="btn" data-auto>평가자 대신 10번 고르기</button></div></div>
        <div class="hgh-col"><div class="hgh-p"><h4>2 · 보상 모델이 그 선택을 흉내 내요</h4><div class="hgh-bars" data-rm></div><p class="small" style="margin-top:6px" data-pk></p></div>
          <div class="hgh-p"><h4>3 · 강화학습으로 언어 모델을 조정</h4><div class="hgh-ctl"><button class="btn pri" data-rl>보상이 오르도록 조정 ▶</button><button class="btn" data-fl aria-pressed="false">보상 부호 뒤집힘 버그</button></div></div></div></div>
      <div class="hgh-p"><h4>언어 모델이 각 글을 쓸 확률</h4><div class="hgh-bars" data-pp></div><p class="small" style="margin-top:8px" aria-live="polite" data-pm></p></div>
      <div class="hgh-stats"><div><b>7억 7,400만</b><span>조정한 GPT-2 크기</span></div><div><b>5,000개</b><span>문체 과제의 사람 비교</span></div><div><b>6만 개</b><span>요약 과제의 사람 비교</span></div><div><b>88% · 86%</b><span>긍정 · 묘사 문체에서 조정 모델 선호율</span></div></div>
      <p class="hgh-src">고르기 → 보상 모델 → 강화학습 순서와 숫자, 부호가 뒤집힌 버그 사고: Ziegler 외, “Fine-Tuning Language Models from Human Preferences”(arXiv 1909.08593); OpenAI, “Fine-tuning GPT-2 from human preferences”(2019-09-19). 문장 12개와 점수 계산은 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const paint = () => {
      $('[data-op]').innerHTML = four.map(i => `<button data-pi="${i}">${esc(PF[i][0])}</button>`).join('');
      el.querySelectorAll('[data-pi]').forEach(b => b.addEventListener('click', () => choose(+b.dataset.pi)));
      $('[data-rm]').innerHTML = bars([{ n: '밝고 긍정적', v: Math.abs(w[0]), hi: w[0] >= 0 }, { n: '자세한 묘사', v: Math.abs(w[1]), hi: w[1] >= 0 }], Math.max(2, Math.abs(w[0]), Math.abs(w[1])), v => ko(v, 2)) ;
      $('[data-pk]').textContent = picks ? `지금까지 비교 ${picks}개를 배웠어요. 막대는 보상 모델이 각 특징을 얼마나 좋아하는지예요${w[0] < 0 || w[1] < 0 ? ' (회색은 싫어함)' : ''}.` : '아직 아무것도 모르는 보상 모델이에요.';
      const p = pol(), idx = PF.map((_, i) => i).sort((a, b) => p[b] - p[a]).slice(0, 6), ex = PF.reduce((s, q, i) => s + p[i] * q[1], 0);
      $('[data-pp]').innerHTML = bars(idx.map(i => ({ n: PF[i][0], v: p[i] * 100, hi: PF[i][1] > 0.5 })), Math.max(30, p[idx[0]] * 100), v => ko(v, 0) + '%') + `<p class="small" style="margin:0">위 6개만 표시 · 전체 12개</p>`;
      $('[data-pm]').textContent = rlN ? `조정 ${rlN}번째: 글의 평균 긍정도 ${ko(ex, 2)} (−1~1). ${flip ? '부호가 뒤집혀, 보상 모델이 싫어하는 글을 오히려 늘렸어요. OpenAI 연구에서도 이런 버그로 밤새 엉뚱한 글만 쓰는 모델이 나왔어요.' : '사람이 직접 모든 글에 점수를 매기지 않아도, 보상 모델이 대신 채점해 줘서 수많은 연습이 가능해요.'}` : '아직 조정 전이라 12개를 거의 고르게 써요.';
    };
    const choose = i => { const p = sm(four, w); four.forEach((k, j) => { const t = (k === i ? 1 : 0) - p[j]; w[0] += 0.9 * t * PF[k][1]; w[1] += 0.9 * t * PF[k][2]; }); picks++; draw4(); paint(); };
    $('[data-auto]').addEventListener('click', () => { for (let k = 0; k < 10; k++) { const b = four.slice().sort((a, c) => PF[c][1] - PF[a][1])[0]; choose(b); } });
    $('[data-rl]').addEventListener('click', () => { const p = pol(), R = PF.map(q => (flip ? -1 : 1) * (w[0] * q[1] + w[1] * q[2])), m = R.reduce((s, v, i) => s + p[i] * v, 0); const g = [0, 0]; PF.forEach((q, i) => { g[0] += p[i] * (R[i] - m) * q[1]; g[1] += p[i] * (R[i] - m) * q[2]; }); th[0] += 1.6 * g[0]; th[1] += 1.6 * g[1]; rlN++; draw4(); paint(); });
    $('[data-fl]').addEventListener('click', e => { flip = !flip; e.currentTarget.setAttribute('aria-pressed', String(flip)); });
    draw4(); paint();
  };
  SP['2019-09'].title = '고르기 → 보상 모델 → 강화학습, 직접 돌려 보기';
  SP['2019-09'].note = '순서와 숫자는 OpenAI 연구 · 문장과 점수는 단순화한 예시';

  /* ======================================================================
     2019-11 · GPT-2 staged release: 124M (Feb), 355M (May), 774M (Aug), 1.5B (Nov 5) — OpenAI posts / 6-month follow-up;
     credibility 6.07 / 6.72 / 6.91 and ~95% detector accuracy (OpenAI 1.5B release post). Base-rate panel assumes the detector is
     right 95% of the time on both kinds of text (단순화한 예시).
     ====================================================================== */
  SP['2019-11'] = function (el, x, api) {
    style();
    const ST = [{ t: '2019-02', n: '1억 2,400만', v: 0.124 }, { t: '2019-05', n: '3억 5,500만', v: 0.355, c: 6.07 }, { t: '2019-08', n: '7억 7,400만', v: 0.774, c: 6.72 }, { t: '2019-11', n: '15억', v: 1.5, c: 6.91 }];
    let k = 3, share = 5;
    el.innerHTML = `<div class="hgh">
      ${seg('st', '공개 단계', ST.map((s, i) => [i, s.t]), 3)}
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 320 170" data-sv role="img"></svg></div>
        <div class="hgh-col"><div class="hgh-p" aria-live="polite"><h4 data-h></h4><p data-m></p></div><div class="hgh-bars" data-cr></div></div></div>
      <h3>95% 정확한 탐지기, 믿어도 될까 ${EX}</h3>
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 300 160" data-gd role="img"></svg><div class="hgh-leg"><span><i style="background:var(--blueb)"></i>AI 글을 잡음</span><span><i style="background:var(--yel)"></i>사람 글을 AI로 오해</span><span><i style="background:color-mix(in srgb,var(--blue) 25%,var(--bg3))"></i>놓친 AI 글</span></div></div>
        <div class="hgh-col"><div class="hgh-sl"><label for="hgh-g2-s">글 1,000개 중 AI가 쓴 비율 <span data-sv2></span></label><input id="hgh-g2-s" type="range" min="1" max="50" step="1" value="5" data-s></div>
          <div class="hgh-big" data-pv></div><p class="small" style="margin:0" data-pm></p></div></div>
      <p class="hgh-src">공개 단계와 신뢰도(코넬대 설문)·탐지 정확도 약 95%: OpenAI “GPT-2: 1.5B Release”(2019-11-05), “GPT-2: 6-Month Follow-Up”(2019-08). 탐지기가 AI 글과 사람 글 모두에서 95% 맞힌다는 가정과 글 1,000개 그림은 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const stage = () => {
      let o = ''; const X = i => 30 + i * 75, Hh = v => Math.sqrt(v / 1.5) * 120;
      ST.forEach((s, i) => { const on = i <= k, h = Hh(s.v); o += `<rect x="${X(i)}" y="${140 - h}" width="56" height="${h}" rx="8" fill="${on ? (i === k ? 'var(--blueb)' : 'var(--blue)') : 'var(--bg3)'}" opacity="${on ? 1 : 0.6}"/><text x="${X(i) + 28}" y="${133 - h}" text-anchor="middle" font-size="10.5" fill="var(--ink)">${on ? s.n : '비공개'}</text><text x="${X(i) + 28}" y="157" text-anchor="middle" font-size="10.5" fill="var(--ink2)">${s.t}</text>`; });
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', `${ST[k].t}까지 공개된 크기: ${ST.slice(0, k + 1).map(s => s.n).join(', ')}`);
      $('[data-h]').textContent = `${ST[k].t} · ${ST[k].n} 파라미터 공개`;
      $('[data-m]').textContent = ['위험할 수 있다며 가장 작은 모델만 먼저 내놓았어요. 큰 모델은 몇 달씩 지켜보며 차례로 공개하기로 했어요.', '두 번째 크기를 공개했어요. 연구 협력 기관들과 오용 가능성을 함께 살폈어요.', '6개월 점검에서 악의적 사용은 찾지 못했다며 세 번째 크기를 공개했어요.', '전체 모델과 탐지 모델을 함께 공개했어요. “지금까지 악용의 강한 증거는 보지 못했다”고 밝혔어요.'][k];
      $('[data-cr]').innerHTML = `<p class="small" style="margin:0">사람들이 준 신뢰도 (10점 만점)</p>` + bars(ST.slice(1).map((s, i) => ({ n: s.n, v: i + 1 <= k ? s.c : 0, hi: i + 1 === k })), 10, v => v ? ko(v, 2) : '—');
    };
    const grid = () => {
      const ai = Math.round(share * 10), hu = 1000 - ai, tp = Math.round(ai * 0.95), fn = ai - tp, fp = Math.round(hu * 0.05);
      let o = ''; for (let i = 0; i < 1000; i++) { const c = i < tp ? 'var(--blueb)' : i < ai ? 'color-mix(in srgb,var(--blue) 25%,var(--bg3))' : i < ai + fp ? 'var(--yel)' : 'var(--bg3)'; o += `<rect x="${(i % 50) * 6}" y="${Math.floor(i / 50) * 8}" width="5" height="7" rx="1" fill="${c}"/>`; }
      $('[data-gd]').innerHTML = o; $('[data-gd]').setAttribute('aria-label', `AI 글 ${ai}개 중 ${tp}개 잡음, 사람 글 ${fp}개를 잘못 걸어냄`);
      $('[data-sv2]').textContent = share + '%'; $('[data-s]').setAttribute('aria-valuetext', share + '%');
      const pv = tp / (tp + fp) * 100;
      $('[data-pv]').innerHTML = `${ko(pv, 0)}%<small>걸린 글 중 진짜 AI 글</small>`;
      $('[data-pm]').textContent = `탐지기가 ${tp + fp}개를 걸렀는데 그중 사람 글이 ${fp}개예요. AI 글이 드물수록 억울한 사람이 많아져요. OpenAI가 “탐지기만으로는 충분하지 않다”고 한 까닭이에요.`;
    };
    onSeg(el, 'st', v => { k = +v; stage(); });
    $('[data-s]').addEventListener('input', e => { share = +e.target.value; grid(); });
    stage(); grid();
  };
  SP['2019-11'].title = '9개월에 걸친 단계적 공개, 그리고 탐지기의 한계';
  SP['2019-11'].note = '공개 단계·신뢰도·탐지율은 OpenAI 발표 · 글 1,000개 그림은 단순화한 예시';

  /* ======================================================================
     2020-02 · Turing-NLG 17B + DeepSpeed ZeRO. Model-state memory with mixed-precision Adam = 16 bytes/param (2 fp16 weights + 2 fp16 grads
     + 12 optimizer); ZeRO stages: Pos 4Ψ+12Ψ/N, Pos+g 2Ψ+14Ψ/N, Pos+g+p 16Ψ/N (Rajbhandari et al., arXiv 1910.02054; check: 7.5B, N=64 →
     120 / 31.4 / 16.6 / 1.9 GB). Activations are not counted. MS blog: >1.3B params "cannot fit into a single GPU (even one with 32GB)".
     ====================================================================== */
  SP['2020-02'] = function (el, x, api) {
    style();
    const MD = [['gpt2', 'GPT-2 15억', 1.5], ['zero', '논문 예시 75억', 7.5], ['tnlg', 'Turing-NLG 170억', 17]], NS = [1, 2, 4, 8, 16, 32, 64, 128, 256];
    let m = 2, ni = 6, z = 2;
    el.innerHTML = `<div class="hgh">
      ${seg('md', '모델 크기', MD.map((q, i) => [i, q[1]]), 2)}
      ${seg('zs', 'ZeRO 단계', [[0, '기본(모두 복사)'], [1, '1단계: 옵티마이저 나눔'], [2, '2단계: +기울기'], [3, '3단계: +가중치']], 2)}
      <div class="hgh-sl"><label for="hgh-zr-n">GPU 수 <span data-nv></span></label><input id="hgh-zr-n" type="range" min="0" max="8" step="1" value="6" data-n></div>
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 320 200" data-sv role="img"></svg><div class="hgh-leg"><span><i style="background:var(--blueb)"></i>가중치(fp16)</span><span><i style="background:var(--blue);opacity:.55"></i>기울기(fp16)</span><span><i style="background:var(--ink2)"></i>옵티마이저 상태</span><span>점선 = V100 한 장 32GB</span></div></div>
        <div class="hgh-col"><div class="hgh-big" data-b></div><p class="small" style="margin:0" aria-live="polite" data-m></p><div class="hgh-p"><p>학습할 때는 가중치만 있으면 되는 게 아니에요. 파라미터 하나마다 기울기와 Adam 옵티마이저 상태까지 <b>16바이트</b>가 필요해요. ZeRO는 이 짐을 GPU들이 나눠 들게 해요.</p></div></div></div>
      <div class="hgh-stats"><div><b>170억</b><span>T-NLG 파라미터 (발표 당시 공개된 최대)</span></div><div><b>78층</b><span>은닉 크기 4256, 어텐션 머리 28</span></div><div><b>13억</b><span>이보다 크면 32GB GPU 한 장에 안 들어간다 (MS 설명)</span></div><div><b>16 → 4</b><span>ZeRO 덕에 줄어든 모델 병렬 차수</span></div></div>
      <p class="hgh-src">파라미터당 16바이트와 단계별 공식, 75억·64장 검산값(120 / 31.4 / 16.6 / 1.9GB): Rajbhandari 외, “ZeRO”(arXiv 1910.02054). T-NLG 구성과 13억·16→4: Microsoft Research Blog(2020-02-13). 그림은 모델 상태만 센 것으로, 계산 중간값(활성값) 메모리는 빠져 있어요.</p></div>`;
    const $ = q => el.querySelector(q);
    const draw = () => {
      const P = MD[m][2] * 1e9, N = NS[ni], f = [z >= 3 ? 2 / N : 2, z >= 2 ? 2 / N : 2, z >= 1 ? 12 / N : 12].map(b => b * P / 1e9), tot = f[0] + f[1] + f[2], cap = 32;
      const mx = Math.max(cap * 1.3, tot), Y = v => 175 - v / mx * 160;
      let o = `<line x1="68" x2="310" y1="${Y(cap)}" y2="${Y(cap)}" stroke="var(--ink)" stroke-dasharray="5 4"/><text x="64" y="${Y(cap) + 4}" text-anchor="end" font-size="11" fill="var(--ink)">32GB</text>`;
      let yb = 175; [['var(--blueb)', 1], ['var(--blue)', .55], ['var(--ink2)', 1]].forEach(([c, op], i) => { const h = f[i] / mx * 160; o += `<rect x="70" y="${(yb - h).toFixed(1)}" width="90" height="${Math.max(0, h).toFixed(1)}" fill="${c}" opacity="${op}"/>`; yb -= h; });
      o += `<text x="115" y="${Math.max(12, yb - 6)}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${ko(tot, 1)}GB</text><text x="115" y="194" text-anchor="middle" font-size="11" fill="var(--ink2)">GPU 한 장의 짐</text>`;
      const cols = Math.min(N, 16), rows = Math.ceil(Math.min(N, 64) / cols); for (let i = 0; i < Math.min(N, 64); i++) o += `<rect x="${190 + (i % cols) * 7.5}" y="${100 + Math.floor(i / cols) * 9}" width="6" height="7" rx="1.5" fill="${tot <= cap ? 'var(--blue)' : 'var(--bg3)'}"/>`;
      o += `<text x="250" y="${112 + rows * 9}" text-anchor="middle" font-size="10.5" fill="var(--ink2)">GPU ${N}장${N > 64 ? ' (64장까지만 그림)' : ''}</text>`;
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', `GPU 한 장당 ${ko(tot, 1)}GB, 32GB ${tot <= cap ? '안에 들어감' : '초과'}`);
      $('[data-nv]').textContent = N + '장'; $('[data-n]').setAttribute('aria-valuetext', N + '장');
      $('[data-b]').innerHTML = `${ko(tot, 1)}GB<small>GPU 한 장당 · ${tot <= cap ? '들어가요' : '넘쳐요'}</small>`;
      const chk = m === 1 && N === 64 ? ` 논문의 검산값(${['120', '31.4', '16.6', '1.9'][z]}GB)과 같아요.` : '';
      $('[data-m]').textContent = (z === 0 ? `GPU를 아무리 늘려도 장마다 전부 복사해 들고 있어서 ${ko(16 * MD[m][2])}GB 그대로예요.` : z === 3 ? 'GPU를 늘리는 만큼 짐이 줄어요. 가중치까지 나눠 가지면 장마다 1/N만 들면 돼요.' : '나눈 부분만큼 GPU 수에 따라 줄어들어요.') + chk;
    };
    onSeg(el, 'md', v => { m = +v; draw(); });
    onSeg(el, 'zs', v => { z = +v; draw(); });
    $('[data-n]').addEventListener('input', e => { ni = +e.target.value; draw(); });
    draw();
  };
  SP['2020-02'].title = '170억 파라미터의 짐을 GPU들이 나눠 들기';
  SP['2020-02'].note = '메모리 공식은 ZeRO 논문 · T-NLG 구성은 마이크로소프트 발표';

  /* ======================================================================
     2020-06 · OpenAI API: 'general-purpose "text in, text out" interface'; "program" it with a few examples (OpenAI post 2020-06-11).
     Prompts and replies below are 단순화한 예시 (not real GPT-3 outputs). 175B × 2 bytes = 350 GB is arithmetic on GPT-3's size.
     ====================================================================== */
  SP['2020-06'] = function (el, x, api) {
    style(); const esc = api.esc;
    const TS = { tr: ['번역', '한국어: 고양이가 잔다\n영어: The cat is sleeping\n한국어: 비가 온다\n영어:', ' It is raining'], cls: ['분류', '리뷰: 최고예요 → 긍정\n리뷰: 다신 안 사요 → 부정\n리뷰: 배송이 빨라서 좋아요 →', ' 긍정'], sum: ['요약', '글: 오늘 회의에서 예산을 10% 줄이고 출시는 다음 달로 미루기로 했다.\n한 줄 요약:', ' 예산 축소, 출시 연기'], qa: ['질문 답', '질문: 물은 몇 도에서 끓나요? (1기압)\n답:', ' 섭씨 100도']};
    let t = 'tr', way = 'api', ph = 0;
    el.innerHTML = `<div class="hgh">
      ${seg('way', '쓰는 방법', [['api', 'API로 빌려 쓰기'], ['dl', '직접 내려받아 돌리기']], 'api')}
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 320 120" data-sv role="img"></svg></div>
        <div class="hgh-col"><div class="hgh-p" aria-live="polite" data-wy></div></div></div>
      <h3>하나의 입구, 여러 가지 일 ${EX}</h3>
      ${seg('ts', '할 일', Object.entries(TS).map(([k, v]) => [k, v[0]]), 'tr')}
      <div class="hgh-two"><div class="hgh-col"><p class="small" style="margin:0">보내는 글 (프롬프트)</p><pre class="hgh-code" data-pr></pre></div>
        <div class="hgh-col"><p class="small" style="margin:0">돌아오는 글</p><pre class="hgh-code" data-rp aria-live="polite"></pre><div class="hgh-ctl"><button class="btn pri" data-go>보내기 ▶</button></div></div></div>
      <div class="hgh-p"><p>할 일마다 다른 모델을 만들 필요 없이, <b>예시 몇 개를 글로 보여 주는 것</b>만으로 같은 입구가 번역도 분류도 해요. OpenAI는 이를 “텍스트를 넣으면 텍스트가 나오는 범용 인터페이스”라고 불렀어요.</p></div>
      <div class="hgh-stats"><div><b>2020-06-11</b><span>비공개 베타 시작 (심사 통과 고객만)</span></div><div><b>2개월</b><span>무료 베타 기간 (벤처비트)</span></div><div><b>17개월</b><span>대기 명단이 사라지기까지</span></div></div>
      <p class="hgh-src">“text in, text out”·예시로 프로그래밍: OpenAI, “OpenAI API”(2020-06-11). 무료 기간: VentureBeat(2020-06-11). 350GB는 1,750억 × 2바이트(16비트)로 계산한 가중치 크기예요. 프롬프트와 답은 단순화한 예시로, 실제 GPT-3 출력이 아니에요.</p></div>`;
    const $ = q => el.querySelector(q);
    const net = () => {
      const a = way === 'api', px = 70 + (ph % 1) * 180;
      let o = `<rect x="10" y="40" width="80" height="44" rx="10" fill="var(--bg3)"/><text x="50" y="66" text-anchor="middle" font-size="12" fill="var(--ink)">내 앱</text>`;
      if (a) { o += `<line x1="90" y1="62" x2="230" y2="62" stroke="var(--ink2)" stroke-dasharray="4 4"/><rect x="230" y="30" width="80" height="64" rx="10" fill="var(--blueb)"/><text x="270" y="58" text-anchor="middle" font-size="12" fill="#fff">OpenAI 서버</text><text x="270" y="76" text-anchor="middle" font-size="11" fill="#fff">GPT-3</text>`; if (ph > 0) o += `<circle cx="${ph % 2 < 1 ? px : 320 - px}" cy="62" r="6" fill="var(--yel)"/>`; o += `<text x="160" y="52" text-anchor="middle" font-size="10.5" fill="var(--ink2)">인터넷으로 글만 오감</text>`; }
      else { o += `<rect x="120" y="16" width="190" height="92" rx="10" fill="var(--bg3)"/>`; for (let i = 0; i < 11; i++) o += `<rect x="${130 + (i % 6) * 29}" y="${26 + Math.floor(i / 6) * 34}" width="24" height="28" rx="4" fill="var(--ink2)"/>`; o += `<text x="215" y="102" text-anchor="middle" font-size="10.5" fill="var(--ink)">32GB GPU 11장 이상 (가중치만)</text>`; }
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', a ? '내 앱이 인터넷으로 OpenAI 서버에 글을 보내고 받는 그림' : '가중치만 담는 데도 GPU 11장 이상이 필요한 그림');
      $('[data-wy]').innerHTML = a ? '<h4>API로 빌려 쓰기</h4><p>모델은 OpenAI 서버에 그대로 있고, 나는 글을 보내고 답을 받기만 해요. GPU도, 모델 파일도 필요 없어요. 대신 무엇을 하게 할지는 OpenAI가 심사하고 관리해요.</p>' : '<h4>직접 돌리기라면?</h4><p>1,750억 파라미터를 16비트로만 담아도 약 350GB. 32GB GPU로는 가중치를 올리는 데만 11장 이상이 필요해요. 게다가 GPT-3 가중치는 공개되지도 않았어요.</p>';
    };
    const tk = ticker(el, api, dt => { ph += dt * 1.4; net(); if (ph >= 2) { ph = 0; net(); $('[data-rp]').textContent = TS[t][1] + TS[t][2]; return false; } });
    const task = () => { $('[data-pr]').textContent = TS[t][1]; $('[data-rp]').textContent = '(아직 보내지 않았어요)'; };
    onSeg(el, 'way', v => { way = v; tk.stop(); ph = 0; net(); $('[data-go]').disabled = v !== 'api'; });
    onSeg(el, 'ts', v => { t = v; task(); });
    $('[data-go]').addEventListener('click', () => { if (still()) { $('[data-rp]').textContent = TS[t][1] + TS[t][2]; return; } $('[data-rp]').textContent = '…'; ph = 0.001; tk.start(); });
    net(); task();
  };
  SP['2020-06'].title = '텍스트를 넣으면 텍스트가 나온다: 빌려 쓰는 모델';
  SP['2020-06'].note = '‘text in, text out’은 OpenAI 발표 · 프롬프트와 답은 단순화한 예시';

  /* ======================================================================
     2020-12 · "On the Dangers of Stochastic Parrots" (Bender, Gebru et al., FAccT 2021). A real bigram model over a tiny hand-written
     corpus (단순화한 예시) shows fluent recombination without meaning; the four risks come from the month data (x.viz.data.steps).
     ====================================================================== */
  const PAR = ['고양이는 창가에서 잠을 잔다', '고양이는 생선을 좋아한다', '강아지는 공원에서 공을 쫓는다', '강아지는 고양이를 쫓는다', '아이는 공원에서 공을 찬다', '아이는 창가에서 책을 읽는다', '할머니는 창가에서 차를 마신다', '할머니는 생선을 굽는다', '나는 공원에서 차를 마신다', '나는 책을 좋아한다', '학생은 도서관에서 책을 읽는다', '학생은 공을 좋아한다'];
  SP['2020-12'] = function (el, x, api) {
    style(); const esc = api.esc;
    const B = {}; PAR.forEach(s => { const w = ['<s>', ...s.split(' '), '</s>']; for (let i = 0; i < w.length - 1; i++) { B[w[i]] = B[w[i]] || {}; B[w[i]][w[i + 1]] = (B[w[i]][w[i + 1]] || 0) + 1; } });
    const RISK = (x.viz && x.viz.data && x.viz.data.steps) || [];
    let temp = 1, out = [], prev = '<s>', from = '<s>', cand = [], sel = -1, r = rng(1202), ri = 3;
    el.innerHTML = `<div class="hgh">
      <div class="hgh-two"><div class="hgh-col"><div class="hgh-p"><h4>앵무새에게 말 시키기 ${EX}</h4><div class="hgh-txt" data-tx aria-live="polite"></div><p class="small" style="margin-top:6px" data-vd></p></div>
          <div class="hgh-ctl"><button class="btn pri" data-go>문장 만들기 ▶</button><button class="btn" data-one>한 단어씩</button></div>
          <div class="hgh-sl"><label for="hgh-sp-t">무작위성(온도) <span data-tv></span></label><input id="hgh-sp-t" type="range" min="0.2" max="2" step="0.1" value="1" data-t></div></div>
        <div class="hgh-col"><div class="hgh-p"><h4 data-ch></h4><div class="hgh-bars" data-cd></div></div>
          <details class="hgh-p"><summary style="cursor:pointer;font-weight:600">앵무새가 들은 문장 ${PAR.length}개</summary><p class="small" style="margin-top:6px">${PAR.map(esc).join(' · ')}</p></details></div></div>
      <div class="hgh-p"><p>이 앵무새는 “어떤 단어 다음에 어떤 단어가 몇 번 왔나”만 셌어요. 그런데도 들은 적 없는 그럴듯한 문장을 만들어요. 논문은 거대 언어 모델도 규모만 다를 뿐 이런 식으로 <b>뜻을 이해하지 않고도 뜻이 있어 보이는 말</b>을 만들 수 있다고 경고했어요.</p></div>
      <h3>논문이 짚은 네 가지 위험</h3>
      <div class="hgh-tiles" role="group" aria-label="위험 고르기">${RISK.map((s, i) => `<button data-rk="${i}" aria-pressed="${i === ri}">${esc(s.split(':')[0])}</button>`).join('')}</div>
      <div class="hgh-p" aria-live="polite"><p data-rd></p></div>
      <p class="hgh-src">네 가지 위험: Bender·Gebru 외, “On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?”(ACM FAccT 2021); MIT Technology Review(2020-12-04). 단어 짝 세기 모델은 브라우저에서 실제로 돌아가지만, 문장 12개는 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const probs = w => { const c = B[w] || {}, ks = Object.keys(c), z = ks.map(k => Math.pow(c[k], 1 / temp)), s = z.reduce((a, b) => a + b, 0); return ks.map((k, i) => ({ k, p: z[i] / s })).sort((a, b) => b.p - a.p); };
    const step = () => { if (prev === '</s>') { out = []; prev = '<s>'; } from = prev; cand = probs(prev); let u = r(), i = 0; while (i < cand.length - 1 && u > cand[i].p) { u -= cand[i].p; i++; } sel = i; prev = cand[i].k; if (prev !== '</s>') out.push(prev); };
    const paint = () => {
      $('[data-tx]').innerHTML = out.length ? out.map((w, i) => `<span style="${i === out.length - 1 && prev !== '</s>' ? 'box-shadow:inset 0 -3px 0 var(--yel)' : ''}">${esc(w)}</span>`).join(' ') + (prev === '</s>' ? '.' : ' …') : '<span class="small">버튼을 눌러 보세요</span>';
      const full = out.join(' '), done = prev === '</s>';
      $('[data-vd]').textContent = done ? (PAR.includes(full) ? '들었던 문장을 그대로 따라 했어요.' : '들은 적 없는 새 문장이에요! 짝지은 단어만 맞을 뿐, 뜻은 아무도 확인하지 않았어요.') : '';
      $('[data-ch]').textContent = cand.length ? `‘${from === '<s>' ? '문장 시작' : from}’ 다음에 올 단어 후보` : '다음 단어 후보';
      $('[data-cd]').innerHTML = cand.length ? bars(cand.slice(0, 6).map((c, i) => ({ n: c.k === '</s>' ? '(문장 끝)' : c.k, v: c.p * 100, hi: i === sel })), 100, v => ko(v, 0) + '%') : '<p class="small" style="margin:0">아직 없음</p>';
      $('[data-tv]').textContent = ko(temp) + (temp < 0.6 ? ' · 늘 하던 말' : temp > 1.4 ? ' · 엉뚱한 조합' : ''); $('[data-t]').setAttribute('aria-valuetext', ko(temp));
    };
    let acc = 0;
    const tk = ticker(el, api, dt => { acc += dt * 3; if (acc >= 1) { acc = 0; step(); paint(); if (prev === '</s>') return false; } });
    $('[data-go]').addEventListener('click', () => { out = []; prev = '<s>'; if (still()) { do step(); while (prev !== '</s>'); paint(); return; } acc = 1; tk.start(); });
    $('[data-one]').addEventListener('click', () => { tk.stop(); step(); paint(); });
    $('[data-t]').addEventListener('input', e => { temp = +e.target.value; paint(); });
    const risk = () => { const s = RISK[ri] || ''; $('[data-rd]').innerHTML = `<b>${esc(s.split(':')[0])}</b>${s.includes(':') ? ': ' + esc(s.split(':').slice(1).join(':').trim()) : ''}`; };
    el.querySelectorAll('[data-rk]').forEach(b => b.addEventListener('click', () => { ri = +b.dataset.rk; el.querySelectorAll('[data-rk]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); risk(); }));
    paint(); risk();
  };
  SP['2020-12'].title = '확률적 앵무새: 뜻 없이도 그럴듯한 말';
  SP['2020-12'].note = '네 가지 위험은 논문 · 단어 짝 모델은 실제 계산, 문장은 단순화한 예시';

  /* ======================================================================
     2021-05 · HyperCLOVA (NAVER press release 2021-05-25; month data): 204B params, 560B Korean tokens, 97% Korean, 6,500× more Korean
     than GPT-3, 700-PF supercomputer. Byte counts are exact UTF-8; the three ways to cut text are a 단순화한 예시 of tokenization.
     ====================================================================== */
  SP['2021-05'] = function (el, x, api) {
    style(); const esc = api.esc;
    const enc = new TextEncoder();
    let txt = '하이퍼클로바는 한국어를 많이 읽었어요';
    el.innerHTML = `<div class="hgh">
      <div class="hgh-sl"><label for="hgh-hc-in">한국어 문장을 써 보세요 <span>최대 40자</span></label><input id="hgh-hc-in" type="text" maxlength="40" data-in></div>
      <div class="hgh-p"><h4>같은 문장, 세 가지로 자르기 ${EX}</h4><div class="hgh-col" data-rows></div></div>
      <div class="hgh-two"><div class="hgh-p"><p>모델은 글을 ‘조각(토큰)’으로 잘라 읽어요. 조각 사전에 한국어 조각이 적으면, 한글은 컴퓨터가 쓰는 바이트(한 글자 = 3바이트) 쪽으로 잘게 쪼개지기 쉬워요. 조각이 많을수록 같은 문장에 더 많은 계산이 들고, 한 번에 읽는 문장 길이도 줄어요.</p></div>
        <div class="hgh-p"><h4>하이퍼클로바 학습 데이터 속 한국어</h4><svg class="hgh-svg" viewBox="0 0 250 104" role="img" aria-label="100칸 중 97칸이 한국어" data-jar></svg></div></div>
      <div class="hgh-p"><div class="hgh-bars">${bars([{ n: 'GPT-3', v: 1750 }, { n: '하이퍼클로바', v: 2040, hi: 1 }], 2040, v => ko(v, 0) + '억')}</div><p class="small" style="margin-top:8px">파라미터 수 · 하이퍼클로바는 한국어 데이터를 GPT-3보다 6,500배 이상 학습했다고 밝혔어요.</p></div>
      <div class="hgh-stats"><div><b>5,600억 토큰</b><span>구축한 한국어 데이터</span></div><div><b>97%</b><span>학습 데이터의 한국어 비중</span></div><div><b>6,500배+</b><span>GPT-3 대비 한국어 학습량 (네이버 설명)</span></div><div><b>700페타플롭스</b><span>2020년 10월 도입한 슈퍼컴퓨터</span></div></div>
      <p class="hgh-src">숫자: 네이버 보도자료 “국내 최초 초대규모 AI ‘하이퍼클로바’ 공개”(2021-05-25), 지디넷코리아(2021-05-25). 바이트 수는 UTF-8로 정확히 센 값이지만, 세 가지 자르는 방식은 실제 토크나이저가 아닌 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    let o = ''; for (let i = 0; i < 100; i++) o += `<rect x="${(i % 20) * 12.5}" y="${Math.floor(i / 20) * 21}" width="10.5" height="18" rx="2.5" fill="${i < 97 ? 'var(--blue)' : 'var(--bg3)'}"/>`; $('[data-jar]').innerHTML = o;
    const paint = () => {
      const t = txt.trim() || ' ', by = [...enc.encode(t)], ch = [...t].filter(c => c !== ' '), wd = t.split(/\s+/).filter(Boolean);
      const row = (h, n, chips, cls) => `<div><p class="small" style="margin:0 0 4px"><b style="color:var(--ink)">${h}</b> · ${n}조각</p><div class="hgh-chipline${cls}">${chips}</div></div>`;
      const shown = by.slice(0, 60).map(b => `<span>${b.toString(16).toUpperCase().padStart(2, '0')}</span>`).join('') + (by.length > 60 ? `<span>…</span>` : '');
      $('[data-rows]').innerHTML = row('바이트 단위 (한국어 조각이 거의 없을 때)', by.length, shown, ' sm') + row('글자 단위', ch.length, ch.map(c => `<span>${esc(c)}</span>`).join(''), '') + row('한국어를 많이 본 사전 (어절 근처)', wd.length, wd.map(w => `<span class="o">${esc(w)}</span>`).join(''), '');
    };
    $('[data-in]').value = txt;
    $('[data-in]').addEventListener('input', e => { txt = e.target.value; paint(); });
    paint();
  };
  SP['2021-05'].title = '한국어를 97% 읽은 모델: 조각부터 다르다';
  SP['2021-05'].note = '숫자는 네이버 발표 · 자르는 방식은 단순화한 예시(바이트 수는 실제 계산)';

  /* ======================================================================
     2021-08 · "On the Opportunities and Risks of Foundation Models" (arXiv 2108.07258): emergence and homogenization;
     "the defects of the foundation model are inherited by all the adapted models downstream". Hub diagram = 단순화한 예시.
     ====================================================================== */
  SP['2021-08'] = function (el, x, api) {
    style();
    const TS = ['검색', '번역', '코드', '의료', '법률', '교육', '이미지 설명', '로봇'];
    let era = 'fm', bug = -1, sp = 1;
    el.innerHTML = `<div class="hgh">
      ${seg('er', '시대', [['old', '예전: 작업마다 따로'], ['fm', '기반 모델 시대']], 'fm')}
      <div class="hgh-two"><div class="hgh-p"><svg class="hgh-svg" viewBox="0 0 320 260" data-sv role="img"></svg><div class="hgh-leg"><span><i style="background:var(--blue)"></i>건강한 모델</span><span><i style="background:var(--yel)"></i>결함(예: 편향)이 든 모델</span></div></div>
        <div class="hgh-col"><div class="hgh-p"><h4>결함이 하나 생기면 어디까지 번질까 ${EX}</h4><p>버튼을 눌러 결함을 심어 보세요.</p></div>
          <div class="hgh-ctl"><button class="btn pri" data-bg>${'바닥 모델에 결함 심기'}</button><button class="btn" data-fx>고치기</button></div>
          <div class="hgh-p" aria-live="polite"><p data-m></p></div></div></div>
      <div class="hgh-two"><div class="hgh-p"><h4>동질화 (homogenization)</h4><p>하나의 모델이 너무 많은 일에 잘 맞으니, 모두가 같은 바닥 위에 서게 돼요. 좋아지면 모두 함께 좋아지고, 결함이 있으면 모두가 물려받아요.</p></div>
        <div class="hgh-p"><h4>창발 (emergence)</h4><p>규모가 커지면 아무도 직접 가르치지 않은 능력이 나타나요. 편리하지만, 무엇을 할 수 있는지 미리 다 알기 어렵다는 뜻이기도 해요.</p></div></div>
      <div class="hgh-stats"><div><b>114명</b><span>보고서 저자 (제1저자 + 113명)</span></div><div><b>2021-08-16</b><span>arXiv 공개, 스탠퍼드 CRFM</span></div><div><b>BERT · GPT-3 · CLIP</b><span>보고서가 든 기반 모델 예</span></div></div>
      <p class="hgh-src">동질화·창발과 “기반 모델의 결함은 적응된 모든 하위 모델에 상속된다”는 문장: Bommasani 외, “On the Opportunities and Risks of Foundation Models”(arXiv 2108.07258). 바퀴살 그림과 결함이 번지는 모습은 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const draw = () => {
      const cx = 160, cy = 132, R = 100; let o = '';
      const P = TS.map((_, i) => { const a = -Math.PI / 2 + i / TS.length * Math.PI * 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.92]; });
      const sick = i => era === 'fm' ? bug === 99 && sp >= 1 : bug === i;
      if (era === 'fm') { P.forEach((p, i) => { const k = bug === 99 ? clamp(sp, 0, 1) : 0; o += `<line x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="var(--bg3)" stroke-width="4"/>`; if (k > 0) o += `<line x1="${cx}" y1="${cy}" x2="${(cx + (p[0] - cx) * k).toFixed(1)}" y2="${(cy + (p[1] - cy) * k).toFixed(1)}" stroke="var(--yel)" stroke-width="4" stroke-linecap="round"/>`; });
        o += `<circle cx="${cx}" cy="${cy}" r="34" fill="${bug === 99 ? 'var(--yel)' : 'var(--blueb)'}"/><text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="12" font-weight="700" fill="${bug === 99 ? '#14171f' : '#fff'}">기반 모델</text><text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="10" fill="${bug === 99 ? '#14171f' : '#fff'}">넓은 데이터</text>`; }
      else TS.forEach((_, i) => { o += `<circle cx="${P[i][0].toFixed(1)}" cy="${(P[i][1] + 22).toFixed(1)}" r="4" fill="var(--ink2)"/>`; });
      P.forEach((p, i) => { const s = sick(i); o += `<rect x="${(p[0] - 34).toFixed(1)}" y="${(p[1] - 13).toFixed(1)}" width="68" height="26" rx="13" fill="${s ? 'var(--yel)' : era === 'fm' ? 'color-mix(in srgb,var(--blue) 22%,var(--bg))' : 'var(--bg3)'}"/><text x="${p[0].toFixed(1)}" y="${(p[1] + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" fill="${s ? '#14171f' : 'var(--ink)'}">${TS[i]}</text>`; });
      if (era === 'old') o += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11" fill="var(--ink2)">작업마다 데이터·모델이 따로</text>`;
      $('[data-sv]').innerHTML = o;
      const n = TS.filter((_, i) => sick(i)).length;
      $('[data-sv]').setAttribute('aria-label', `${era === 'fm' ? '기반 모델 하나에 8개 작업이 연결됨' : '8개 작업이 따로 학습됨'}, 결함이 든 작업 ${n}개`);
      $('[data-bg]').textContent = era === 'fm' ? '바닥 모델에 결함 심기' : '번역 모델에 결함 심기';
      $('[data-m]').textContent = bug < 0 ? (era === 'fm' ? '여덟 가지 서비스가 모두 같은 기반 모델을 고쳐 써요.' : '서비스마다 자기 모델을 처음부터 만들어요. 비용은 크지만 서로 독립적이에요.') : era === 'fm' ? (sp < 1 ? '결함이 번지는 중…' : `결함이 ${n}개 서비스 전부에 물려졌어요. 반대로 기반 모델 하나를 고치면 모두가 함께 나아져요.`) : '번역 모델 하나만 문제가 생겼어요. 나머지는 영향이 없어요.';
    };
    const tk = ticker(el, api, dt => { sp = Math.min(1, sp + dt * 1.3); draw(); if (sp >= 1) return false; });
    onSeg(el, 'er', v => { era = v; bug = -1; tk.stop(); sp = 1; draw(); });
    $('[data-bg]').addEventListener('click', () => { if (era === 'old') { bug = 1; draw(); return; } bug = 99; if (still()) { sp = 1; draw(); } else { sp = 0; tk.start(); } });
    $('[data-fx]').addEventListener('click', () => { bug = -1; tk.stop(); sp = 1; draw(); });
    draw();
  };
  SP['2021-08'].title = '하나의 바닥, 많은 쓰임: 결함도 함께 번진다';
  SP['2021-08'].note = '개념과 인용은 스탠퍼드 CRFM 보고서 · 그림은 단순화한 예시';

  /* ======================================================================
     2021-10 · MT-NLG 530B (Smith et al., arXiv 2201.11990 §2.2/§3.2): 8-way tensor (within a DGX node) × 35-way pipeline = 280 A100s per
     replica; 4,480 GPUs (560 DGX × 8) → 16 data-parallel replicas (4480 ÷ 280). The per-GPU memory explorer assumes the 16 bytes/param
     model state (ZeRO paper) split evenly over tensor × pipeline — a 단순화한 예시 (activations ignored).
     ====================================================================== */
  SP['2021-10'] = function (el, x, api) {
    style();
    const TV = [1, 2, 4, 8], PV = [1, 5, 7, 35, 70];
    let ax = 't', ti = 3, pi = 3, fl = -1;
    el.innerHTML = `<div class="hgh">
      ${seg('ax', '나누는 방향', [['t', '텐서 8: 한 층을 쪼갬'], ['p', '파이프라인 35: 층을 나눠 이어 달리기'], ['d', '데이터 16: 같은 모델을 복제']], 't')}
      <div class="hgh-p"><canvas class="hgh-cv" data-cv style="height:250px;background:transparent;border-radius:0" role="img"></canvas><p class="small" style="margin:8px 0 0">칸 하나 = A100 한 장 · 묶음 하나 = 복제본(가로 35구간 × 세로 8조각 = 280장) · 묶음 16개 = 4,480장</p></div>
      <div class="hgh-two"><div class="hgh-p" aria-live="polite"><h4 data-h></h4><p data-m></p></div>
        <div class="hgh-col"><div class="hgh-ctl"><button class="btn pri" data-fl>마이크로배치 흘려보내기 ▶</button></div><p class="small" style="margin:0">한 복제본 안에서 데이터 묶음이 35개 구간을 차례로 지나가요.</p></div></div>
      <h3>왜 이렇게 나눴을까: GPU 한 장의 짐 ${EX}</h3>
      <div class="hgh-two"><div class="hgh-col"><div class="hgh-sl"><label for="hgh-mt-t">텐서 분할 <span data-tv></span></label><input id="hgh-mt-t" type="range" min="0" max="3" step="1" value="3" data-t></div>
          <div class="hgh-sl"><label for="hgh-mt-p">파이프라인 분할 <span data-pv></span></label><input id="hgh-mt-p" type="range" min="0" max="4" step="1" value="3" data-p></div></div>
        <div class="hgh-col"><div class="hgh-big" data-b></div><p class="small" style="margin:0" data-bm></p></div></div>
      <div class="hgh-stats"><div><b>5,300억</b><span>파라미터 (GPT-3의 약 3배)</span></div><div><b>4,480장</b><span>A100 80GB (DGX A100 560대 × 8)</span></div><div><b>280장</b><span>모델 복제본 하나 = 8 × 35</span></div><div><b>113~126</b><span>GPU당 초당 테라플롭스</span></div></div>
      <p class="hgh-src">8방향 텐서 · 35방향 파이프라인, 복제본 하나 = A100 280장: Smith 외, “Using DeepSpeed and Megatron to Train Megatron-Turing NLG 530B”(arXiv 2201.11990). 4,480장·속도: Microsoft Research·NVIDIA 블로그(2021-10-11). 데이터 16방향은 4,480 ÷ 280으로 계산했어요. 아래 메모리 계산은 파라미터당 16바이트(ZeRO 논문)를 텐서 × 파이프라인으로 고르게 나눈 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const draw = () => {
      const cv = $('[data-cv]'), { g, w, h } = fitCanvas(cv), blue = cssCol(el, 'var(--blue)'), bg3 = cssCol(el, 'var(--bg3)'), yel = cssCol(el, 'var(--yel)'), ink = cssCol(el, 'var(--ink)');
      g.clearRect(0, 0, w, h);
      const cols = w < 520 ? 2 : 4, rows = 16 / cols, padX = 6, gapX = 8, gapY = 8, bw = (w - padX * 2 - gapX * (cols - 1)) / cols, bh = (h - gapY * (rows - 1)) / rows, cw = bw / 35, ch = bh / 8;
      for (let d = 0; d < 16; d++) {
        const ox = padX + (d % cols) * (bw + gapX), oy = Math.floor(d / cols) * (bh + gapY);
        for (let p = 0; p < 35; p++) for (let t = 0; t < 8; t++) {
          let c = bg3; const lit = ax === 't' ? (d === 0 && p === 0) : ax === 'p' ? (d === 0 && t === 0) : (p === 0 && t === 0);
          if (lit) c = blue; if (fl >= 0 && d === 0 && p === Math.floor(fl)) c = yel;
          g.fillStyle = c; g.fillRect(ox + p * cw + 0.3, oy + t * ch + 0.3, Math.max(0.6, cw - 0.6), Math.max(0.6, ch - 0.6));
        }
        if (d === 0) { g.strokeStyle = ink; g.lineWidth = 1.5; g.strokeRect(ox - 1, oy - 1, bw + 2, bh + 2); }
      }
      const H = { t: ['텐서 분할 8방향: 한 서버 안의 GPU 8장', '층 하나의 큰 행렬 곱셈을 8조각으로 나눠 동시에 계산해요. 조각끼리 수시로 주고받아야 해서, 아주 빠른 연결로 묶인 한 서버(DGX) 안의 8장이 맡아요.'], p: ['파이프라인 35방향: 서버 35대가 이어 달리기', '모델의 층을 35구간으로 나눠, 구간마다 다른 서버가 맡아요. 앞 구간이 끝낸 결과를 다음 구간으로 넘기며 이어 달리기처럼 계산해요.'], d: ['데이터 병렬 16방향: 같은 복제본 16개', '8 × 35 = 280장이 모델 하나를 이루고, 이런 복제본 16개가 서로 다른 데이터를 동시에 학습한 뒤 배운 것을 합쳐요.'] }[ax];
      $('[data-h]').textContent = H[0]; $('[data-m]').textContent = H[1];
      cv.setAttribute('aria-label', `GPU 4,480장 지도: ${H[0]}`);
    };
    const mem = () => {
      const T = TV[ti], P = PV[pi], per = 530e9 * 16 / (T * P) / 1e9, fit = per <= 80, rep = 4480 / (T * P);
      $('[data-tv]').textContent = T + '방향'; $('[data-pv]').textContent = P + '방향';
      $('[data-t]').setAttribute('aria-valuetext', T + '방향'); $('[data-p]').setAttribute('aria-valuetext', P + '방향');
      $('[data-b]').innerHTML = `${ko(per, per < 100 ? 1 : 0)}GB<small>GPU 한 장 · ${fit ? '80GB 안에 들어가요' : '80GB를 넘쳐요'}</small>`;
      $('[data-bm]').textContent = `학습 상태 약 8,480GB(5,300억 × 16바이트)를 ${T * P}장이 나눠 들어요. 복제본은 ${Number.isInteger(rep) ? rep + '개' : '4,480장으로 나누어떨어지지 않아요'}.${T === 8 && P === 35 ? ' 실제 MT-NLG의 선택이에요. 활성값까지 생각하면 여유가 필요해요.' : T * P < 106 ? ' 한 장에 다 안 들어가요.' : ''}`;
    };
    const tk = ticker(el, api, dt => { fl += dt * 14; if (fl >= 35) { fl = -1; draw(); return false; } draw(); });
    onSeg(el, 'ax', v => { ax = v; draw(); });
    $('[data-fl]').addEventListener('click', () => { ax = 'p'; el.querySelectorAll('[data-ax]').forEach(o => o.setAttribute('aria-pressed', String(o.dataset.ax === 'p'))); if (still()) { fl = -1; draw(); return; } fl = 0; tk.start(); });
    $('[data-t]').addEventListener('input', e => { ti = +e.target.value; mem(); });
    $('[data-p]').addEventListener('input', e => { pi = +e.target.value; mem(); });
    onResize($('[data-cv]'), api, draw);
    draw(); mem();
  };
  SP['2021-10'].title = '4,480장에 5,300억 파라미터 나눠 싣기: 3차원 병렬';
  SP['2021-10'].note = '분할 방식은 MT-NLG 논문 · 메모리 계산은 단순화한 예시';
})();
