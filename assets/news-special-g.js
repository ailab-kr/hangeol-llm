/* special scenes (g) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2016-07 layer norm (live deep stack) · 2017-04 sentiment neuron · 2018-01 ULMFiT gradual unfreezing · 2018-02 ELMo context vectors ·
   2018-04 OpenAI Charter assist clause · 2018-09 BigGAN truncation trick · 2019-08 Megatron model-parallel split (three.js) · 2019-10 T5 text-to-text ·
   2020-04 Blender skill mixer · 2020-10 ViT image → patches · 2021-04 EU AI Act risk sorter · 2021-09 FLAN held-out instruction tuning ·
   2021-12 Gopher vs RETRO retrieval (live search over this site's facts) · 2023-04 Italy ChatGPT block.
   Facts come from the month object (x) or the primary sources named in each scene's caption. Hand-made parts are tagged "단순화한 예시".
   Korean UI, 390px, keyboard reachable, prefers-reduced-motion, loops stop with the element, WebGL disposed via api.cleanup. */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const has3D = () => !!(window.THREE && window.HG3D && HG3D.ok && HG3D.ok());
  const EX = '<span class="hgg-ex">단순화한 예시</span>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ko = (v, d = 1) => (+v).toLocaleString('ko-KR', { maximumFractionDigits: d });
  const CSS = `
.hgg{display:grid;gap:14px}
.hgg h3{font-size:18px;margin:6px 0 0}
.hgg h4{font-size:16px;margin:0 0 8px;line-height:1.35}
.hgg-p{background:var(--bg);border-radius:14px;padding:14px 16px;min-width:0}
.hgg-p p{margin:0;font-size:15px}
.hgg-p p+p{margin-top:8px}
.hgg-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hgg .seg{flex-wrap:wrap;max-width:100%}
.hgg-two{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start}
.hgg-col{display:grid;gap:12px;align-content:start;min-width:0}
.hgg-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hgg-ex{display:inline-block;font-size:12px;font-weight:600;padding:1px 8px;border-radius:999px;background:var(--bg3);color:var(--ink2);margin-left:6px;vertical-align:2px;white-space:nowrap}
.hgg [hidden]{display:none!important}
.hgg-sl{display:grid;gap:2px}
.hgg-sl label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}
.hgg-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hgg input[type=range]{width:100%;accent-color:var(--blue);min-height:32px;margin:0}
.hgg input[type=text]{width:100%;min-height:44px;padding:0 12px;font:inherit;font-size:15px}
.hgg-big{font-size:30px;font-weight:700;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums}
.hgg-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hgg-svg{display:block;width:100%;height:auto}
.hgg-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px}
.hgg-stats div{background:var(--bg);border-radius:12px;padding:10px 12px}
.hgg-stats b{display:block;font-size:21px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.25}
.hgg-stats span{font-size:13px;color:var(--ink2)}
.hgg-chips{display:flex;flex-wrap:wrap;gap:6px}
.hgg .hgg-chips button{min-height:40px;padding:0 12px;font-size:14px;font-weight:500;background:var(--bg)}
.hgg-bars{display:grid;gap:8px}
.hgg-bar{display:grid;grid-template-columns:9em minmax(0,1fr) 4.4em;gap:10px;align-items:center;font-size:14px}
.hgg-bar>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hgg-bar .t{position:relative;height:16px;border-radius:8px;background:var(--bg3)}
.hgg-bar .t i{display:block;height:100%;border-radius:8px;background:var(--ink2);transition:width .5s cubic-bezier(.2,.8,.2,1)}
.hgg-bar.hi .t i{background:var(--blue)}
.hgg-bar.y .t i{background:var(--yel)}
.hgg-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hgg-meter{height:10px;border-radius:5px;background:var(--bg3);overflow:hidden}
.hgg-meter i{display:block;height:100%;background:var(--blue);border-radius:5px;transition:width .35s}
.hgg-meter.y i{background:var(--yel)}
.hgg-stage{position:relative;border-radius:16px;overflow:hidden;background:var(--bg);height:clamp(240px,38vw,330px);touch-action:pan-y}
.hgg-stage>svg,.hgg-stage>canvas{position:absolute;inset:0;width:100%;height:100%}
.hgg-stage .cap{position:absolute;left:12px;bottom:10px;z-index:1;font-size:13px;color:var(--ink2);pointer-events:none}
.hgg-cv{display:block;width:100%;border-radius:12px;background:var(--bg3);touch-action:manipulation}
.hgg-chipline{display:flex;flex-wrap:wrap;gap:5px;align-items:center;min-height:2.4em}
.hgg-chipline span{padding:3px 9px;border-radius:8px;background:var(--bg3);font-size:15px;transition:background .2s,color .2s}
.hgg-chipline span.k{font:600 13px var(--mono);background:var(--ink);color:var(--bg)}
.hgg-chipline span.o{background:color-mix(in srgb,var(--blue) 22%,var(--bg))}
.hgg-chipline span.f{background:var(--blueb);color:#fff}
.hgg-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--ink2)}
.hgg-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.hgg-card{background:var(--bg);border-radius:16px;padding:14px 16px;display:grid;gap:6px;animation:hggPop .35s both}
.hgg-card b{font-size:17px;line-height:1.4}
.hgg-grid{display:grid;grid-template-columns:4.4em repeat(6,minmax(0,1fr));gap:4px;font-size:13px;align-items:center}
.hgg .hgg-grid button{min-height:40px;padding:0;justify-content:center;font-size:14px;font-weight:500;border-radius:8px;background:var(--bg3);font-variant-numeric:tabular-nums}
.hgg .hgg-grid button.g{background:color-mix(in srgb,var(--blue) 26%,var(--bg))}
.hgg .hgg-grid button.out{opacity:.32}
.hgg-grid>span{color:var(--ink2);white-space:nowrap}
.hgg-txt{font-size:18px;line-height:1.9;word-break:keep-all;overflow-wrap:anywhere;min-height:3.8em}
.hgg-txt span{border-radius:4px;padding:2px 0;transition:background .25s}
.hgg-txt span.cur{box-shadow:inset 0 -3px 0 var(--yel)}
.hgg-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,128px),1fr));gap:6px}
.hgg .hgg-tiles button{min-height:52px;height:auto;padding:8px 10px;border-radius:12px;font-size:14px;font-weight:500;line-height:1.3;justify-content:center;text-align:center;background:var(--bg)}
.hgg .hgg-tiles button.on{background:color-mix(in srgb,var(--blue) 24%,var(--bg))}
.hgg .hgg-tiles button.on2{background:var(--blueb);color:#fff}
.hgg-bub{display:grid;gap:8px}
.hgg-bub>div{max-width:88%;padding:10px 14px;border-radius:16px;font-size:15px;line-height:1.55;animation:hggPop .35s both}
.hgg-bub .u{justify-self:end;background:var(--ink);color:var(--bg);border-bottom-right-radius:5px}
.hgg-bub .b{justify-self:start;background:var(--bg);border-bottom-left-radius:5px}
.hgg-bub .b em{font-style:normal;border-radius:4px;padding:0 2px}
.hgg-bub .b em.p0{background:color-mix(in srgb,var(--blue) 16%,transparent)}
.hgg-bub .b em.p1{box-shadow:inset 0 -2px 0 var(--blue)}
.hgg-bub .b em.p2{background:color-mix(in srgb,var(--yel) 30%,transparent)}
.hgg-dots{display:inline-flex;gap:4px}.hgg-dots i{width:7px;height:7px;border-radius:50%;background:var(--ink2);animation:hggBlink 1s infinite}
.hgg-dots i:nth-child(2){animation-delay:.15s}.hgg-dots i:nth-child(3){animation-delay:.3s}
.hgg-db{display:flex;flex-wrap:wrap;gap:3px}
.hgg-db i{width:11px;height:11px;border-radius:3px;background:var(--bg3);transition:background .2s,transform .2s}
.hgg-db i.s{background:color-mix(in srgb,var(--blue) 35%,var(--bg))}
.hgg-db i.h{background:var(--blueb);transform:scale(1.25)}
.hgg mark{background:color-mix(in srgb,var(--blue) 22%,transparent);color:inherit;border-radius:3px;padding:0 1px}
.hgg-hit{display:grid;gap:4px;background:var(--bg);border-radius:12px;padding:10px 14px;font-size:14.5px;line-height:1.55;animation:hggPop .35s both}
.hgg-hit a{font:600 12px var(--mono)}
.hgg-mono{font:500 14px/1.6 var(--mono);overflow-wrap:anywhere}
.hgg-pulse{animation:hggPulse 1.4s ease-in-out infinite}
@keyframes hggPop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@keyframes hggBlink{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes hggPulse{0%,100%{opacity:1}50%{opacity:.62}}
@media(max-width:760px){.hgg-two{grid-template-columns:minmax(0,1fr)}.hgg-big{font-size:26px}}
@media(max-width:520px){.hgg .seg{border-radius:18px}.hgg .seg button{padding:0 10px;font-size:14px}.hgg-bar{grid-template-columns:6.6em minmax(0,1fr) 3.8em;font-size:13px}.hgg-grid{grid-template-columns:3.4em repeat(6,minmax(0,1fr))}.hgg .hgg-grid button{font-size:12.5px}.hgg-txt{font-size:16px}}
@media(prefers-reduced-motion:reduce){.hgg *{animation:none!important;transition:none!important}}`;
  const style = () => { if (document.getElementById('hgg-css')) return; const s = document.createElement('style'); s.id = 'hgg-css'; s.textContent = CSS; document.head.appendChild(s); };
  /* rAF loop tied to the element's life; fn(dt) returning false stops it */
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const seg = (name, label, items, cur) => `<div class="seg" role="group" aria-label="${label}">${items.map(([v, t]) => `<button data-${name}="${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div>`;
  const onSeg = (el, name, fn) => el.querySelectorAll(`[data-${name}]`).forEach(b => b.addEventListener('click', () => { el.querySelectorAll(`[data-${name}]`).forEach(o => o.setAttribute('aria-pressed', String(o === b))); fn(b.dataset[name], b); }));
  const bars = (rows, max, fmtv) => rows.map(r => `<div class="hgg-bar${r.hi ? ' hi' : ''}${r.y ? ' y' : ''}"><span title="${r.n}">${r.n}</span><span class="t"><i style="width:${clamp(r.v / max * 100, 0, 100).toFixed(1)}%"></i></span><b>${fmtv ? fmtv(r.v) : ko(r.v)}</b></div>`).join('');
  const cssCol = (el, v) => { const s = document.createElement('span'); s.style.cssText = 'display:none;color:' + v; el.appendChild(s); const c = getComputedStyle(s).color; s.remove(); return c; };
  const rgbOf = (el, v) => { const c = cssCol(el, v), m = c.match(/[\d.]+/g) || [0, 0, 0], k = /color\(srgb/.test(c) ? 255 : 1; return m.slice(0, 3).map(n => +n * k); };
  const rgbs = a => `rgb(${a.map(v => Math.round(v)).join(',')})`;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const visible = (box, api) => { const o = { v: true }; if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { o.v = es[0].isIntersecting; }); io.observe(box); api.cleanup(() => io.disconnect()); } return o; };
  const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const gauss = r => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r());
  const fitCanvas = cv => { const w = cv.clientWidth || 300, h = cv.clientHeight || 150, d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, w, h }; };
  const avg = a => a.reduce((s, v) => s + v, 0) / a.length;

  /* ======================================================================
     2016-07 · Layer Normalization (Ba, Kiros, Hinton, arXiv 1607.06450). Part A runs a real 24-layer random linear stack (48 units)
     with and without per-layer normalisation; part B shows which values LN (one sample, all units) vs BN (one unit, the mini-batch)
     average over. Weights, inputs and the 4×6 table are 단순화한 예시.
     ====================================================================== */
  SP['2016-07'] = function (el, x, api) {
    style();
    const L = 24, n = 48, r = rng(1607), W = [...Array(L)].map(() => Float64Array.from({ length: n * n }, () => gauss(r) / Math.sqrt(n))), x0 = Array.from({ length: n }, () => gauss(r));
    const run = (gain, norm) => { let v = x0.slice(); const sd = []; for (let l = 0; l < L; l++) { const M = W[l], o = new Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < n; j++) s += M[i * n + j] * v[j]; o[i] = gain * s; } sd.push(Math.sqrt(avg(o.map(q => q * q)))); v = o; if (norm) { const m = avg(v), s = Math.sqrt(avg(v.map(q => (q - m) ** 2))) + 1e-12; v = v.map(q => (q - m) / s); } } return { sd, v }; };
    const mag = v => v >= 1e6 ? '100만 배 넘게' : v >= 10 ? ko(v, 0) + '배' : v >= 1 ? ko(v, 2) + '배' : v < 1e-6 ? '100만분의 1 아래' : `1/${ko(1 / v, 0)}`;
    const T = [[2, -1, 0.5, 3, 1.5, -0.5], [8, 6, 7.5, 9, 5, 6.5], [-3, 0, -1.5, 1, -2, -0.5], [1, 1, 4, -2, 0, 2]];
    let gain = 1.25, norm = false, md = 'ln', bs = 4, ci = [1, 2], pulse = -1, memo = null;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-two"><div class="hgg-p"><svg class="hgg-svg" viewBox="0 0 340 200" data-ch role="img" aria-label="층마다 들어오는 값의 크기를 그린 선 그래프"></svg>
          <div class="hgg-leg"><span><i style="background:var(--blue)"></i>지금 보는 방식</span><span><i style="background:var(--bg3)"></i>다른 방식</span></div></div>
        <div class="hgg-col"><div class="hgg-p"><h4>24층을 쌓으면 값은 어떻게 될까? ${EX}</h4><p>층마다 값이 조금씩만 커지거나 작아져도, 층을 쌓으면 그 배율이 곱해져 폭발하거나 사라져요. 층 정규화는 매 층에서 평균 0, 흩어짐 1로 다시 맞춰 줘요.</p></div>
          ${seg('nm', '정규화 켜고 끄기', [['0', '정규화 없음'], ['1', '층 정규화']], '0')}
          <div class="hgg-sl"><label for="hgg-ln-g">층마다 값이 커지는 배율 <span data-gv></span></label><input id="hgg-ln-g" type="range" min="0.7" max="1.5" step="0.05" value="1.25" data-g></div>
          <div class="hgg-big" data-big></div><p class="small" style="margin:0" data-msg></p>
          <div class="hgg-ctl"><button class="btn pri" data-pl>신호 흘려보내기 ▶</button></div></div></div>
      <div class="hgg-p"><h4>마지막 층이 다음으로 넘기는 값 48개</h4><svg class="hgg-svg" viewBox="0 0 340 64" data-strip role="img" aria-label="마지막 층 값들의 분포"></svg></div>
      <h3>무엇끼리 평균을 낼까: 배치 정규화와 층 정규화 ${EX}</h3>
      <div class="hgg-two"><div class="hgg-p"><div class="hgg-grid" data-tb role="group" aria-label="문장 4개 × 값 6개 표, 칸을 누르면 함께 평균 내는 칸이 칠해져요"></div></div>
        <div class="hgg-col">${seg('md', '정규화 방식', [['ln', '층 정규화(가로)'], ['bn', '배치 정규화(세로)']], 'ln')}
          <div class="hgg-sl"><label for="hgg-ln-b">묶음(미니배치) 크기 <span data-bv></span></label><input id="hgg-ln-b" type="range" min="1" max="4" step="1" value="4" data-b></div>
          <div class="hgg-p" aria-live="polite"><p data-tm></p></div></div></div>
      <p class="hgg-src">위 그래프는 무작위 가중치 24층을 브라우저에서 실제로 계산한 결과예요(가중치·입력·표의 숫자는 단순화한 예시). 층 정규화가 한 샘플 안의 값들로 평균·흩어짐을 계산해 묶음 크기와 무관하고 순환 신경망에 쓰기 쉽다는 점: Ba·Kiros·Hinton, “Layer Normalization”(arXiv 1607.06450, 2016-07-21).</p></div>`;
    const $ = s => el.querySelector(s);
    const draw = () => {
      if (!memo || memo.g !== gain) memo = { g: gain, A: run(gain, false), B: run(gain, true) };
      const { A, B } = memo, cur = norm ? B : A, oth = norm ? A : B;
      const X = i => 34 + i * (296 / (L - 1)), Y = v => 14 + (3 - clamp(Math.log10(v), -3, 3)) / 6 * 160;
      const line = s => s.sd.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
      let o = '';
      [-3, -2, -1, 0, 1, 2, 3].forEach(k => { o += `<line x1="34" x2="330" y1="${Y(10 ** k)}" y2="${Y(10 ** k)}" stroke="var(--bg3)"/><text x="30" y="${Y(10 ** k) + 4}" text-anchor="end" font-size="10" fill="var(--ink2)">${k === 0 ? '1' : k > 0 ? '10' + '⁰¹²³'[k] : '10⁻' + '⁰¹²³'[-k]}</text>`; });
      o += `<line x1="34" x2="330" y1="${Y(1)}" y2="${Y(1)}" stroke="var(--ink2)" stroke-dasharray="3 3" opacity=".6"/>`;
      o += `<path d="${line(oth)}" fill="none" stroke="var(--bg3)" stroke-width="3"/><path d="${line(cur)}" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/>`;
      if (pulse >= 0) { const i = Math.min(L - 1, Math.floor(pulse)); o += `<circle cx="${X(i)}" cy="${Y(cur.sd[i])}" r="7" fill="var(--yel)" stroke="var(--ink)" stroke-width="1.5"/>`; }
      o += `<text x="182" y="196" text-anchor="middle" font-size="11" fill="var(--ink2)">층 번호 (1 → 24) · 세로: 들어온 값의 크기(로그 눈금)</text>`;
      $('[data-ch]').innerHTML = o;
      const last = cur.sd[L - 1];
      $('[data-gv]').textContent = `× ${gain.toFixed(2)}`; $('[data-g]').setAttribute('aria-valuetext', `층마다 ${gain.toFixed(2)}배`);
      $('[data-big]').innerHTML = `${mag(last)}<small>24층째 값의 크기</small>`;
      $('[data-msg]').textContent = norm ? '층마다 평균·흩어짐을 다시 맞추니, 배율을 어떻게 바꿔도 크기가 늘 비슷하게 유지돼요. 그래서 깊게 쌓아도 학습이 안정돼요.'
        : gain > 1.05 ? `층마다 ${gain.toFixed(2)}배씩 곱해져 값이 폭발했어요. 이러면 학습 신호도 함께 커져서 학습이 망가지기 쉬워요.` : gain < 0.95 ? '층마다 조금씩 줄어든 값이 거의 0으로 사라졌어요. 위층은 아무 정보도 받지 못해요.' : '배율이 딱 1 근처일 때만 버텨요. 실제 학습 중에는 이 균형이 계속 깨져요.';
      const v = cur.v, lo = v.filter(q => q < -3).length, hi = v.filter(q => q > 3).length; let s = `<line x1="20" x2="320" y1="34" y2="34" stroke="var(--bg3)" stroke-width="2"/>`;
      [-3, 0, 3].forEach(k => { s += `<text x="${170 + k * 50}" y="60" text-anchor="middle" font-size="10" fill="var(--ink2)">${k}</text>`; });
      v.forEach((q, i) => { const xx = 170 + clamp(q, -3.1, 3.1) * 50; s += `<circle cx="${xx.toFixed(1)}" cy="${(22 + (i % 5) * 6).toFixed(1)}" r="3.6" fill="${Math.abs(q) > 3 ? 'var(--yel)' : 'var(--blue)'}" opacity=".85"/>`; });
      if (lo) s += `<text x="8" y="16" font-size="11" fill="var(--ink)">◀ ${lo}개 밖</text>`; if (hi) s += `<text x="332" y="16" text-anchor="end" font-size="11" fill="var(--ink)">${hi}개 밖 ▶</text>`;
      if (!lo && !hi && Math.max(...v.map(Math.abs)) < 0.05) s += `<text x="170" y="14" text-anchor="middle" font-size="11" fill="var(--ink)">모두 0 근처에 뭉쳐 버렸어요</text>`;
      $('[data-strip]').innerHTML = s;
    };
    const table = () => {
      const [ri, cj] = ci, grp = md === 'ln' ? T[ri].map((_, j) => [ri, j]) : T.slice(0, bs).map((_, i) => [i, cj]);
      const inG = (i, j) => grp.some(([a, b]) => a === i && b === j);
      let o = '<span></span>' + T[0].map((_, j) => `<span style="text-align:center">값${j + 1}</span>`).join('');
      T.forEach((row, i) => { o += `<span>문장 ${i + 1}</span>` + row.map((v, j) => `<button data-c="${i},${j}" aria-pressed="${i === ri && j === cj}" class="${inG(i, j) && !(i === ri && j === cj) ? 'g' : ''}${i >= bs ? ' out' : ''}" aria-label="문장 ${i + 1} 값${j + 1}: ${v}"${i >= bs ? ' disabled' : ''}>${v}</button>`).join(''); });
      $('[data-tb]').innerHTML = o;
      const vals = grp.map(([a, b]) => T[a][b]), m = avg(vals), s = Math.sqrt(avg(vals.map(q => (q - m) ** 2))), z = s < 1e-9 ? 0 : (T[ri][cj] - m) / s;
      $('[data-bv]').textContent = `${bs}문장`;
      $('[data-tm]').innerHTML = `${md === 'ln' ? `층 정규화는 <b>같은 문장 안의 값 ${vals.length}개</b>로만 평균을 내요. 다른 문장이 몇 개 있든 상관없어요.` : `배치 정규화는 <b>같은 자리의 값을 묶음 속 문장 ${vals.length}개</b>에서 모아 평균을 내요.`}<br>평균 ${ko(m, 2)}, 흩어짐 ${ko(s, 2)} → 고른 값 <b>${ko(z, 2)}</b>` +
        (md === 'bn' && bs === 1 ? '<br>묶음에 문장이 하나뿐이면 흩어짐이 0이라, 어떤 값이든 0이 되어 정보가 사라져요. 문장마다 길이가 다른 순환 신경망에서도 이런 일이 생겨 층 정규화가 필요했어요.' : md === 'ln' && bs === 1 ? '<br>묶음이 하나여도 층 정규화는 그대로 잘 작동해요.' : '');
    };
    const tk = ticker(el, api, dt => { pulse += dt * 14; if (pulse >= L) { pulse = -1; draw(); return false; } draw(); });
    onSeg(el, 'nm', v => { norm = v === '1'; draw(); });
    onSeg(el, 'md', v => { md = v; table(); });
    $('[data-g]').addEventListener('input', e => { gain = +e.target.value; draw(); });
    $('[data-b]').addEventListener('input', e => { bs = +e.target.value; if (ci[0] >= bs) ci = [bs - 1, ci[1]]; table(); });
    $('[data-tb]').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b || b.disabled) return; ci = b.dataset.c.split(',').map(Number); table(); const f = $(`[data-c="${ci.join(',')}"]`); if (f) f.focus(); });
    $('[data-pl]').addEventListener('click', () => { if (still()) { pulse = L - 1; draw(); pulse = -1; return; } pulse = 0; tk.start(); });
    draw(); table();
  };
  SP['2016-07'].title = '층마다 고르게: 깊이 쌓아도 터지지 않는 값';
  SP['2016-07'].note = '논문의 아이디어를 실제로 계산 · 가중치와 표는 단순화한 예시';

  /* ======================================================================
     2017-04 · Sentiment neuron (OpenAI blog; Radford et al. arXiv 1704.01444): 82M Amazon reviews, 4,096-unit mLSTM, SST 91.8% vs 90.2%,
     30–100× fewer labels (month data). The neuron trace here is a tiny keyword reader run char by char, and the "fixed neuron" reviews
     are hand-written — both 단순화한 예시 of what the paper showed.
     ====================================================================== */
  const SN_POS = ['좋아', '좋고', '좋았', '좋은', '빠르', '빨랐', '훌륭', '만족', '최고', '추천', '살게', '괜찮', '편해', '예뻐'], SN_NEG = ['고장', '실망', '별로', '느려', '최악', '환불', '아쉬', '불편', '안 돼', '망가'];
  const SN_REV = ['배송이 빠르고 품질이 정말 좋아요. 다시 살게요!', '처음엔 좋았는데 일주일 만에 고장 났어요. 너무 실망입니다.', '디자인은 별로지만 소리가 훌륭해서 결국 만족해요.'];
  const SN_GEN = ['포장을 뜯자마자 실망했어요. 설명과 다르고 이틀 만에 고장 났어요. 환불하고 싶어요.', '기대보다 아쉬웠어요. 쓸 만은 하지만 다시 사지는 않을 것 같아요.', '어제 받았어요. 크기는 설명과 같고 색은 회색이에요.', '생각보다 괜찮아요. 가격에 비해 쓸 만하고 배송도 빨랐어요.', '정말 최고예요! 품질이 훌륭하고 매일 쓰고 있어요. 강력 추천합니다.'];
  const snTrace = t => { let a = 0; const out = []; for (let i = 0; i < t.length; i++) { a *= 0.985; const st = w => i - w.length + 1 >= 0 && t.startsWith(w, i - w.length + 1); SN_POS.forEach(w => { if (st(w)) a += 1.15; }); SN_NEG.forEach(w => { if (st(w)) a -= 1.3; }); out.push(Math.tanh(a)); } return out; };
  SP['2017-04'] = function (el, x, api) {
    style(); const esc = api.esc;
    let txt = SN_REV[0], tr = snTrace(txt), k = txt.length, gen = 2;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-ctl">${seg('rv', '리뷰 고르기', SN_REV.map((_, i) => [i, `리뷰 ${i + 1}`]), 0)}<button class="btn pri" data-pl>한 글자씩 읽기 ▶</button></div>
      <div class="hgg-p"><h4>모델이 한 글자씩 읽을 때, 뉴런 하나의 값 ${EX}</h4><div class="hgg-txt" data-tx aria-live="off"></div>
        <svg class="hgg-svg" viewBox="0 0 340 90" data-sp role="img" aria-label="글자마다 감정 뉴런 값의 변화"></svg>
        <div class="hgg-leg"><span><i style="background:color-mix(in srgb,var(--blue) 55%,transparent)"></i>긍정 쪽으로 켜짐</span><span><i style="background:color-mix(in srgb,var(--ink) 30%,transparent)"></i>부정 쪽으로 켜짐</span></div></div>
      <div class="hgg-sl"><label for="hgg-sn-in">직접 써 보기 <span>최대 80자</span></label><input id="hgg-sn-in" type="text" maxlength="80" placeholder="예: 화면은 좋은데 배터리가 아쉬워요" data-in></div>
      <div class="hgg-two"><div class="hgg-p" aria-live="polite"><h4>뉴런 값을 손으로 고정하면 ${EX}</h4><p data-gen style="font-size:17px;line-height:1.6"></p></div>
        <div class="hgg-col"><div class="hgg-sl"><label for="hgg-sn-g">감정 뉴런 값 <span data-gv></span></label><input id="hgg-sn-g" type="range" min="0" max="4" step="1" value="2" data-g></div>
          <p class="small" style="margin:0">OpenAI는 이 뉴런 값을 억지로 바꾸자 모델이 쓰는 리뷰의 분위기도 함께 바뀌는 것을 보였어요. 아무도 ‘감정’을 가르친 적이 없는데도요.</p></div></div>
      <div class="hgg-stats"><div><b>8,200만 개</b><span>읽힌 아마존 리뷰 (다음 글자 맞히기만)</span></div><div><b>4,096개</b><span>mLSTM 단위 수, 그중 하나가 감정</span></div><div><b>91.8%</b><span>SST 감정 분류 (이전 최고 90.2%)</span></div><div><b>30~100배</b><span>더 적은 정답 예시로 같은 성능</span></div></div>
      <p class="hgg-src">글자마다 움직이는 값은 몇몇 낱말에 반응하는 작은 규칙으로 흉내 낸 단순화한 예시예요(실제 뉴런은 영어 리뷰에서 저절로 생겼어요). 숫자: OpenAI, “Unsupervised Sentiment Neuron”(2017-04-06); Radford 외, arXiv 1704.01444.</p></div>`;
    const $ = s => el.querySelector(s);
    const paint = () => {
      $('[data-tx]').innerHTML = [...txt].map((c, i) => { const v = i < k ? tr[i] : 0, bg = i >= k ? 'transparent' : v >= 0 ? `color-mix(in srgb,var(--blue) ${Math.round(v * 55)}%,transparent)` : `color-mix(in srgb,var(--ink) ${Math.round(-v * 30)}%,transparent)`; return `<span style="background:${bg}"${i === k - 1 && k < txt.length ? ' class="cur"' : ''}>${esc(c)}</span>`; }).join('');
      const n = Math.max(1, txt.length - 1), X = i => 10 + i / n * 320, Y = v => 45 - v * 36;
      let o = `<line x1="10" x2="330" y1="45" y2="45" stroke="var(--bg3)" stroke-width="2"/><text x="332" y="14" text-anchor="end" font-size="10" fill="var(--ink2)">긍정</text><text x="332" y="86" text-anchor="end" font-size="10" fill="var(--ink2)">부정</text>`;
      if (k > 0) { o += `<path d="${tr.slice(0, k).map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('')}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${X(k - 1)}" cy="${Y(tr[k - 1])}" r="5" fill="var(--yel)" stroke="var(--ink)" stroke-width="1.2"/>`; }
      $('[data-sp]').innerHTML = o;
      if (k >= txt.length) { const f = tr[tr.length - 1] || 0; $('[data-sp]').setAttribute('aria-label', `마지막 뉴런 값 ${ko(f, 2)}: ${f > 0.2 ? '긍정' : f < -0.2 ? '부정' : '중립'}`); }
    };
    const genP = () => { const L = ['강한 부정', '약한 부정', '중립', '약한 긍정', '강한 긍정']; $('[data-gv]').textContent = L[gen]; $('[data-g]').setAttribute('aria-valuetext', L[gen]); $('[data-gen]').textContent = SN_GEN[gen]; };
    let acc = 0;
    const tk = ticker(el, api, dt => { acc += dt * 16; while (acc >= 1 && k < txt.length) { acc -= 1; k++; } paint(); if (k >= txt.length) return false; });
    const setT = t => { txt = t || ' '; tr = snTrace(txt); };
    const play = () => { if (still()) { k = txt.length; paint(); return; } k = 0; acc = 0; tk.start(); };
    onSeg(el, 'rv', v => { setT(SN_REV[+v]); $('[data-in]').value = ''; play(); });
    $('[data-pl]').addEventListener('click', play);
    $('[data-in]').addEventListener('input', e => { const t = e.target.value.trim(); if (!t) return; setT(t); k = txt.length; tk.stop(); paint(); el.querySelectorAll('[data-rv]').forEach(b => b.setAttribute('aria-pressed', 'false')); });
    $('[data-g]').addEventListener('input', e => { gen = +e.target.value; genP(); });
    paint(); genP();
  };
  SP['2017-04'].title = '다음 글자만 맞혔는데 생긴 감정 뉴런';
  SP['2017-04'].note = 'OpenAI 발표 수치 · 글자별 값과 생성 문장은 단순화한 예시';

  /* ======================================================================
     2018-01 · ULMFiT (Howard & Ruder, arXiv 1801.06146): three stages "LM pre-training / LM fine-tuning / Classifier fine-tuning";
     discriminative fine-tuning η^(l-1) = η^l / 2.6; gradual unfreezing from the last layer, one epoch per step (paper §3.2–3.3).
     Error-rate pairs from the month viz (paper tables). The "forgetting" meter is a 단순화한 예시.
     ====================================================================== */
  SP['2018-01'] = function (el, x, api) {
    style();
    const BL = ['임베딩', 'LSTM 1층', 'LSTM 2층', 'LSTM 3층', '분류기'];
    const ST = [{ n: '1 · 일반 언어 모델 학습', d: '위키백과 글 28,595개(약 1억 300만 단어)', t: '다음 단어 맞히기' }, { n: '2 · 목표 글로 다듬기', d: '목표 과제의 글 (예: 영화평, 정답 표시 없이)', t: '다음 단어 맞히기' }, { n: '3 · 분류기 미세조정', d: '정답이 달린 영화평 (100개만으로도)', t: '긍정·부정 맞히기' }];
    let s = 0, ep = 0, grad = true;
    el.innerHTML = `<div class="hgg">
      ${seg('st', '학습 단계', ST.map((o, i) => [i, o.n]), 0)}
      <div class="hgg-two"><div class="hgg-p"><svg class="hgg-svg" viewBox="0 0 340 260" data-sv role="img"></svg></div>
        <div class="hgg-col"><div class="hgg-p" aria-live="polite"><h4 data-h></h4><p data-d></p></div>
          <div data-s3 class="hgg-col"><div class="hgg-ctl">${seg('gr', '푸는 방법', [['1', '위층부터 차례로'], ['0', '한꺼번에']], '1')}<button class="btn pri" data-ep>한 에포크 ▶</button><button data-rs>처음부터</button></div>
            <div><p class="small" style="margin:0 0 4px">미리 배운 지식을 잊어버릴 위험 ${EX}</p><div class="hgg-meter y"><i data-fg></i></div></div></div></div></div>
      <h3>결과: 분류 오류율 (낮을수록 좋음)</h3><div class="hgg-p"><div class="hgg-bars" data-bars></div></div>
      <div class="hgg-stats"><div><b>18~24%</b><span>대부분 데이터셋에서 줄어든 오류</span></div><div><b>÷2.6</b><span>한 층 내려갈 때마다 줄이는 학습률</span></div><div><b>100개</b><span>정답 예시로 10배 자료를 쓴 처음부터 학습과 비슷</span></div></div>
      <p class="hgg-src">단계 이름, 층마다 2.6으로 나누는 학습률, 맨 위층부터 한 에포크씩 푸는 방법, 오류율: Howard·Ruder, “Universal Language Model Fine-tuning for Text Classification”(arXiv 1801.06146, ACL 2018). 층 그림과 ‘잊어버릴 위험’ 막대는 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const draw = () => {
      const live = s < 2 ? [0, 1, 2, 3] : (grad ? [4, 3, 2, 1, 0].slice(0, Math.min(5, ep + 1)) : [0, 1, 2, 3, 4]), top = s < 2 ? 3 : 4, has = i => i < 4 || s === 2;
      let o = '';
      BL.forEach((b, i) => { if (!has(i)) return; const y = 214 - i * 44, on = live.includes(i), kk = top - i, lr = 1 / 2.6 ** kk;
        o += `<rect x="20" y="${y}" width="170" height="36" rx="10" fill="${on ? 'var(--blueb)' : 'var(--bg3)'}"${on && !still() ? ' class="hgg-pulse"' : ''}/><text x="34" y="${y + 23}" font-size="13" font-weight="600" fill="${on ? '#fff' : 'var(--ink2)'}">${b}${on ? '' : ' · 고정'}</text>`;
        if (on) o += `<rect x="204" y="${y + 10}" width="${(120 * lr).toFixed(1)}" height="16" rx="5" fill="var(--blue)" opacity=".85"/><text x="${210 + 120 * lr}" y="${y + 23}" font-size="11" fill="var(--ink)">${kk ? 'η÷' + ko(2.6 ** kk, 1) : 'η'}</text>`; });
      o += `<text x="20" y="252" font-size="11" fill="var(--ink2)">파란 층 = 이번에 학습 · 오른쪽 막대 = 층별 학습률</text>`;
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', `${ST[s].n}: 학습 중인 층 ${live.map(i => BL[i]).join(', ')}`);
      $('[data-h]').textContent = ST[s].n;
      $('[data-d]').innerHTML = `<b>자료</b> ${ST[s].d}<br><b>과제</b> ${ST[s].t}<br>` + (s === 0 ? '여기서 배운 문법·뜻이 모든 과제의 밑바탕이 돼요. 한 번만 하면 돼요.' : s === 1 ? '과제 글의 말투에 맞게 다듬어요. 아래층일수록 일반적인 지식이라 학습률을 2.6배씩 줄여 살살 고쳐요.' : grad ? `위층부터 한 층씩 풀어요. 지금 에포크 ${ep + 1}: ${live.length}개 층 학습 중.` : '모든 층을 한꺼번에 풀면 새 분류기의 큰 오차가 아래층까지 흔들어, 미리 배운 지식을 잊기 쉬워요.');
      $('[data-s3]').hidden = s !== 2; $('[data-ep]').disabled = !grad || ep >= 4;
      $('[data-fg]').style.width = (s < 2 ? 10 : grad ? 12 + ep * 4 : 78) + '%';
    };
    const it = (x.viz && x.viz.data && x.viz.data.items) || [];
    $('[data-bars]').innerHTML = bars(it.map(o => ({ n: o.name, v: o.value, hi: /ULMFiT/.test(o.name) })), 7, v => v + '%');
    onSeg(el, 'st', v => { s = +v; ep = 0; draw(); });
    onSeg(el, 'gr', v => { grad = v === '1'; ep = 0; draw(); });
    $('[data-ep]').addEventListener('click', () => { if (ep < 4) ep++; draw(); });
    $('[data-rs]').addEventListener('click', () => { ep = 0; draw(); });
    draw();
  };
  SP['2018-01'].title = '미리 배운 언어 모델을 세 단계로 고쳐 쓰기';
  SP['2018-01'].note = '논문의 단계·학습률 규칙·오류율 · 층 그림은 단순화한 예시';

  /* ======================================================================
     2018-02 · ELMo (Peters et al., arXiv 1802.05365). Table 4 "play": GloVe neighbours (playing, game, games, played, players, plays,
     player, Play, football, multiplayer) vs biLM nearest-neighbour sentences — quoted. The 2-D map positions and the Korean "배" set are
     단순화한 예시. SQuAD F1 81.1 / 84.4 / 85.8 from the month data.
     ====================================================================== */
  const EL_SET = {
    en: { z: [[78, 74, '야구 경기의 플레이'], [262, 74, '연극 작품']], glove: 'playing, game, games, played, players, plays, player, Play, football, multiplayer',
      s: [{ w: ['Chico', 'Ruiz', 'made', 'a', 'spectacular', 'play', 'on', "Alusik's", 'grounder'], t: 5, z: 0, nb: 'Kieffer, the only junior in the group, was commended for his ability to hit in the clutch …' },
        { w: ['Olivia', 'De', 'Havilland', 'signed', 'to', 'do', 'a', 'Broadway', 'play', 'for', 'Garson'], t: 8, z: 1, nb: '… they were actors who had been handed fat roles in a successful play …' }] },
    ko: { z: [[66, 66, '몸의 배'], [274, 66, '타는 배'], [170, 178, '먹는 배']], glove: '선박, 복부, 과일, 항구, 사과 (뜻이 섞인 이웃)',
      s: [{ w: ['배가', '고파서', '밥을', '먹었다'], t: 0, z: 0, nb: '‘배가 아파서 병원에 갔다’의 배' }, { w: ['배를', '타고', '섬에', '갔다'], t: 0, z: 1, nb: '‘항구에 배가 들어왔다’의 배' }, { w: ['잘', '익은', '배를', '깎아', '먹었다'], t: 2, z: 2, nb: '‘사과와 배를 샀다’의 배' }] }
  };
  SP['2018-02'] = function (el, x, api) {
    style(); const esc = api.esc;
    let lg = 'en', si = 0, f = -1, b = -1, done = false, acc = 0;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-ctl">${seg('lg', '예문 묶음', [['en', '영어 play (논문 표 4)'], ['ko', '한국어 배']], 'en')}</div>
      <div class="hgg-chips" data-ss role="group" aria-label="문장 고르기"></div>
      <div class="hgg-p"><h4>양쪽에서 읽어 와 가운데서 만나기</h4><div class="hgg-chipline" data-tk aria-live="off"></div><p class="small" style="margin:6px 0 0">→ 앞에서 읽는 언어 모델 · ← 뒤에서 읽는 언어 모델. 둘이 목표 낱말에서 만나 그 문장만의 표현을 만들어요.</p></div>
      <div class="hgg-two"><div class="hgg-p"><svg class="hgg-svg" viewBox="0 0 340 230" data-mp role="img" aria-label="낱말 뜻 지도"></svg>
          <div class="hgg-leg"><span><i style="background:var(--ink2)"></i>고정 벡터: 문장과 상관없이 한 점</span><span><i style="background:var(--blue)"></i>ELMo: 문장마다 다른 점</span></div></div>
        <div class="hgg-col"><div class="hgg-p" aria-live="polite" data-nb></div><div class="hgg-ctl"><button class="btn pri" data-pl>다시 읽기 ▶</button></div></div></div>
      <h3>SQuAD 질의응답 F1</h3><div class="hgg-p"><div class="hgg-bars" data-bars></div></div>
      <p class="hgg-src">영어 예문과 이웃(GloVe 이웃 낱말, biLM 가장 가까운 문장): Peters 외, “Deep contextualized word representations”(arXiv 1802.05365) 표 4. 지도 위 위치와 한국어 ‘배’ 예문은 단순화한 예시예요. F1 81.1→85.8(기존 최고 84.4): 같은 논문 표 1.</p></div>`;
    const $ = q => el.querySelector(q);
    const S = () => EL_SET[lg], cur = () => S().s[si];
    const chips = () => { $('[data-ss]').innerHTML = S().s.map((o, i) => `<button data-si="${i}" aria-pressed="${i === si}">${esc(o.w.join(' '))}</button>`).join(''); };
    const mp = $('[data-mp]');
    mp.innerHTML = '<g data-bg></g><line data-ln stroke="var(--blue)" stroke-dasharray="3 4" opacity="0"/><g data-dot style="transition:transform .8s cubic-bezier(.2,.7,.2,1);transform:translate(170px,118px)"><circle r="10" fill="var(--blue)"/><circle r="10" fill="none" stroke="var(--bg)" stroke-width="2"/></g>';
    const map = () => {
      const st = S(), c = cur(); let o = '';
      st.z.forEach(([zx, zy, t], i) => { o += `<circle cx="${zx}" cy="${zy}" r="46" fill="${done && i === c.z ? 'color-mix(in srgb,var(--blue) 14%,var(--bg))' : 'var(--bg3)'}" opacity=".9"/><text x="${zx}" y="${zy + (zy > 120 ? 34 : -30)}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink2)">${t}</text>`; });
      o += `<circle cx="170" cy="118" r="8" fill="var(--ink2)"/><text x="170" y="142" text-anchor="middle" font-size="11" fill="var(--ink2)">고정 벡터 ‘${lg === 'en' ? 'play' : '배'}’</text>`;
      const [zx, zy] = st.z[c.z], tx = done ? zx + (si % 2 ? 8 : -8) : 170, ty = done ? zy + 6 : 118;
      mp.querySelector('[data-bg]').innerHTML = o; mp.querySelector('[data-dot]').style.transform = `translate(${tx}px,${ty}px)`;
      const ln = mp.querySelector('[data-ln]'); ['x1', 170, 'y1', 118, 'x2', tx, 'y2', ty].reduce((k, v, i) => { if (i % 2) ln.setAttribute(k, v); return v; }, ''); ln.setAttribute('opacity', done ? '.6' : '0');
      $('[data-nb]').innerHTML = `<h4>가까운 이웃은?</h4><p><b>고정 벡터</b>: ${esc(st.glove)}<br><span class="small">문장이 달라도 늘 같은 이웃이에요.</span></p><p><b>ELMo</b>: ${done ? esc(c.nb) : '읽는 중…'}<br><span class="small">${done ? `‘${esc(st.z[c.z][2])}’ 뜻의 문장 곁으로 갔어요.` : ''}</span></p>`;
    };
    const toks = () => { const c = cur(); $('[data-tk]').innerHTML = c.w.map((w, i) => `<span class="${i === c.t ? (done ? 'f' : 'o') : (i <= f || i >= b) && !done ? 'o' : ''}">${i === f && !done ? '→ ' : ''}${esc(w)}${i === b && !done ? ' ←' : ''}</span>`).join(''); };
    const tk = ticker(el, api, dt => { acc += dt; if (acc < 0.32) return; acc = 0; const c = cur(); if (f < c.t) f++; if (b > c.t) b--; if (f >= c.t && b <= c.t) { done = true; toks(); map(); return false; } toks(); });
    const go = () => { const c = cur(); done = false; f = -1; b = c.w.length; map(); if (still()) { done = true; toks(); map(); return; } toks(); acc = 0; tk.start(); };
    onSeg(el, 'lg', v => { lg = v; si = 0; chips(); go(); });
    $('[data-ss]').addEventListener('click', e => { const bt = e.target.closest('[data-si]'); if (!bt) return; si = +bt.dataset.si; chips(); $(`[data-si="${si}"]`).focus(); go(); });
    $('[data-pl]').addEventListener('click', go);
    const it = (x.viz && x.viz.data && x.viz.data.items) || [];
    $('[data-bars]').innerHTML = bars(it.map(o => ({ n: o.name, v: o.value, hi: /ELMo/.test(o.name) })), 90, v => ko(v, 1));
    chips(); go();
  };
  SP['2018-02'].title = '같은 낱말, 문장마다 다른 자리';
  SP['2018-02'].note = '영어 예문·이웃은 논문 표 4 · 지도와 한국어 예문은 단순화한 예시';

  /* ======================================================================
     2018-04 · OpenAI Charter (openai.com/charter, 2018-04-09). Headings quoted: Broadly distributed benefits, Long-term safety,
     Technical leadership, Cooperative orientation. Clause quoted: "if a value-aligned, safety-conscious project comes close to building
     AGI before we do, we commit to stop competing with and start assisting this project" … "a typical triggering condition might be
     'a better-than-even chance of success in the next two years.'" The race and the safety-time meter are 단순화한 예시.
     ====================================================================== */
  SP['2018-04'] = function (el, x, api) {
    style();
    const PR = [['폭넓게 나누는 이익', 'Broadly distributed benefits', 'AGI가 모든 사람에게 이롭게 쓰이도록 영향력을 쓰고, 인류를 해치거나 힘을 지나치게 한곳에 몰아주는 쓰임은 돕지 않겠다는 약속이에요.'],
      ['장기적 안전', 'Long-term safety', 'AGI를 안전하게 만드는 연구를 하겠다고 했어요. 늦은 단계의 개발이 안전 조치를 할 시간이 없는 경주로 바뀌는 것을 걱정하며, 아래의 ‘멈추고 돕기’ 약속을 바로 이 원칙에 넣었어요.'],
      ['기술적 선도', 'Technical leadership', 'AGI가 사회에 미칠 영향을 제대로 다루려면 정책·안전을 말하는 것만으로는 모자라고, 기술의 최전선에 있어야 한다고 봤어요.'],
      ['협력 지향', 'Cooperative orientation', '다른 연구·정책 기관과 적극 협력하고 공공재를 제공하겠다고 했어요. 안전 우려 때문에 앞으로는 전통적인 논문 공개가 줄어들 수 있다고도 적었어요.']];
    let pi = 1, va = true, sc = true, p = 35, a = 0, b = 0, acc = 0;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-tiles" data-pr role="group" aria-label="헌장의 네 원칙">${PR.map((o, i) => `<button data-pi="${i}" aria-pressed="${i === pi}"><span><b>${o[0]}</b><br><span class="small">${o[1]}</span></span></button>`).join('')}</div>
      <div class="hgg-p" aria-live="polite"><p data-pd></p></div>
      <h3>‘멈추고 돕기’ 약속을 직접 켜 보기 ${EX}</h3>
      <div class="hgg-two"><div class="hgg-p"><div class="hgg-bars" data-race></div><p class="small" style="margin:10px 0 4px">안전 조치에 쓸 수 있는 시간</p><div class="hgg-meter"><i data-sf></i></div></div>
        <div class="hgg-col"><div class="hgg-ctl"><button data-tg="va" aria-pressed="true">가치가 맞는 프로젝트</button><button data-tg="sc" aria-pressed="true">안전을 중시하는 프로젝트</button></div>
          <div class="hgg-sl"><label for="hgg-ch-p">상대가 2년 안에 성공할 가능성 <span data-pv></span></label><input id="hgg-ch-p" type="range" min="0" max="100" step="5" value="35" data-p></div>
          <div class="hgg-ctl"><button class="btn pri" data-go>경주 시작 ▶</button><button data-rs>처음으로</button></div>
          <div class="hgg-p" aria-live="polite"><p data-st></p></div></div></div>
      <blockquote class="nq sm" style="margin:0">“a better-than-even chance of success in the next two years”<cite>OpenAI 헌장이 든 ‘전형적인 발동 조건’ 예시</cite></blockquote>
      <p class="hgg-src">원칙 이름과 인용: OpenAI, “OpenAI Charter”(2018-04-09). 헌장은 구체적인 내용을 ‘사례별 합의’로 정하겠다고 적었어요. 막대 경주와 ‘안전 조치 시간’은 조항의 논리를 보여 주는 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const coop = () => va && sc && p > 50;
    const draw = () => {
      $('[data-pd]').innerHTML = `<b>${PR[pi][0]}</b> · ${PR[pi][2]}`;
      $('[data-pv]').textContent = `${p}%`; $('[data-p]').setAttribute('aria-valuetext', `${p}퍼센트`);
      $('[data-race]').innerHTML = bars([{ n: 'OpenAI', v: a, hi: !coop() }, { n: '다른 프로젝트', v: b, hi: coop() }], 100, v => Math.round(v) + '%');
      $('[data-sf]').style.width = (coop() ? 78 : clamp(60 - p * 0.45, 12, 60)) + '%';
      const why = !va ? '가치가 맞지 않는 상대라 약속이 발동하지 않아요.' : !sc ? '안전을 중시하지 않는 상대라 약속이 발동하지 않아요.' : p <= 50 ? `성공 가능성이 ${p}%로 ‘반반보다 높음’에 못 미쳐 계속 경쟁해요.` : '세 조건이 모두 맞았어요. OpenAI는 경쟁을 멈추고 상대 프로젝트를 도와요.';
      $('[data-st]').innerHTML = `<b>${coop() ? '경쟁 멈춤 → 돕기' : '경쟁 중'}</b><br>${why}${a >= 100 || b >= 100 ? '<br>한쪽이 결승선에 닿았어요. ‘처음으로’를 눌러 조건을 바꿔 다시 해 보세요.' : ''}`;
    };
    const tk = ticker(el, api, dt => { acc += dt; if (acc < 0.05) return; const d = acc; acc = 0; if (coop()) b += d * (6 + p * 0.1 + 8); else { a += d * 10; b += d * (4 + p * 0.12); } a = Math.min(100, a); b = Math.min(100, b); draw(); if (a >= 100 || b >= 100) return false; });
    $('[data-pr]').addEventListener('click', e => { const bt = e.target.closest('[data-pi]'); if (!bt) return; pi = +bt.dataset.pi; el.querySelectorAll('[data-pi]').forEach(o => o.setAttribute('aria-pressed', String(o === bt))); draw(); });
    el.querySelectorAll('[data-tg]').forEach(bt => bt.addEventListener('click', () => { const on = bt.getAttribute('aria-pressed') !== 'true'; bt.setAttribute('aria-pressed', String(on)); if (bt.dataset.tg === 'va') va = on; else sc = on; draw(); }));
    $('[data-p]').addEventListener('input', e => { p = +e.target.value; draw(); });
    $('[data-go]').addEventListener('click', () => { if (a >= 100 || b >= 100) { a = 0; b = 0; } if (still()) { a = coop() ? a : 100; b = coop() ? 100 : Math.min(100, 40 + p * 0.5); draw(); return; } tk.start(); });
    $('[data-rs]').addEventListener('click', () => { tk.stop(); a = 0; b = 0; draw(); });
    draw();
  };
  SP['2018-04'].title = '네 원칙과 ‘경쟁을 멈추고 돕겠다’는 약속';
  SP['2018-04'].note = 'OpenAI 헌장 원문 · 경주 그림은 단순화한 예시';

  /* ======================================================================
     2018-09 · BigGAN (Brock, Donahue, Simonyan, arXiv 1809.11096). Truncation trick quoted: z from a truncated normal, values above a
     threshold resampled; "improvement in individual sample quality at the cost of reduction in overall sample variety". Table 2,
     BigGAN-deep 128×128 (FID / IS): no truncation 5.7 / 124.5, min FID 6.3 / 148.1, valid IS 7.4 / 166.5, max IS 25 / 253;
     previous best (SAGAN) IS 52.52 / FID 18.65 (month data). The flower "generator" is a 단순화한 예시 that really resamples z.
     ====================================================================== */
  SP['2018-09'] = function (el, x, api) {
    style();
    const TS = [0.04, 0.1, 0.25, 0.5, 1, 1.5, 2, 3, Infinity], D = 6, N = 12;
    const PT = [{ n: '자르지 않음', f: 5.7, i: 124.5, d: '훈련 때와 같은 z를 그대로 써요. 다양하지만 가끔 이상한 그림이 섞여요.' }, { n: 'FID 최저', f: 6.3, i: 148.1, d: '조금 잘라 내자 품질과 다양성을 함께 재는 FID가 가장 좋아졌어요.' }, { n: '실제 사진만큼 IS', f: 7.4, i: 166.5, d: 'IS가 실제 검증 사진의 IS와 같아지도록 자른 지점. 발표된 대표 수치가 여기예요.' }, { n: 'IS 최대', f: 25, i: 253, d: '아주 세게 자르면 한 장 한 장은 선명해 IS는 최고지만, 다양성이 사라져 FID가 크게 나빠져요.' }];
    let ti = 8, seed = 11, ph = 0, pk = 2, Z = [];
    el.innerHTML = `<div class="hgg">
      <div class="hgg-two"><div class="hgg-p"><canvas class="hgg-cv" data-cv role="img" aria-label="잘라 내기 정도에 따라 달라지는 꽃 그림 12장"></canvas></div>
        <div class="hgg-col"><div class="hgg-p"><h4>입력 잡음 z를 얼마나 잘라 낼까? ${EX}</h4><p>생성기는 무작위 숫자 묶음 z를 그림으로 바꿔요. BigGAN은 z의 값 중 기준보다 큰 것을 <b>다시 뽑아</b> 가운데 쪽만 쓰게 했어요. 기준을 낮출수록 그림은 깔끔해지고, 서로 닮아 가요.</p></div>
          <div class="hgg-sl"><label for="hgg-bg-t">잘라 내는 기준 <span data-tv></span></label><input id="hgg-bg-t" type="range" min="0" max="8" step="1" value="8" data-t></div>
          <div><p class="small" style="margin:0 0 4px">다양성</p><div class="hgg-meter"><i data-dv></i></div></div>
          <div><p class="small" style="margin:0 0 4px">이상한 그림 비율</p><div class="hgg-meter y"><i data-wd></i></div></div>
          <div class="hgg-ctl"><button data-rs>새로 뽑기</button></div></div></div>
      <h3>실제 측정: 자를수록 IS는 오르고, 너무 자르면 FID가 무너져요</h3>
      <div class="hgg-two"><div class="hgg-p"><svg class="hgg-svg" viewBox="0 0 340 210" data-ch role="img" aria-label="BigGAN-deep의 FID와 IS 변화"></svg></div>
        <div class="hgg-col">${seg('pk', '측정 지점', PT.map((o, i) => [i, o.n]), 2)}<div class="hgg-p" aria-live="polite"><p data-pd></p></div></div></div>
      <div class="hgg-stats"><div><b>166.5</b><span>인셉션 점수 IS (이전 최고 52.52)</span></div><div><b>7.4</b><span>FID (이전 최고 18.65, 낮을수록 좋음)</span></div><div><b>+46%</b><span>배치만 8배로 키워 오른 IS</span></div></div>
      <p class="hgg-src">잘라 내기 방법·효과와 4개 지점의 수치(BigGAN-deep, 128×128, 표 2), 이전 최고 기록: Brock·Donahue·Simonyan, “Large Scale GAN Training for High Fidelity Natural Image Synthesis”(arXiv 1809.11096). 꽃 생성기는 z를 실제로 다시 뽑아 그리는 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q), cv = $('[data-cv]');
    const C = { a: rgbOf(el, 'var(--ink2)'), b: rgbOf(el, 'var(--blue)'), y: rgbOf(el, 'var(--yel)'), bg: rgbOf(el, 'var(--bg3)') };
    const sample = () => { const t = TS[ti]; Z = []; for (let s = 0; s < N; s++) { const z = []; for (let d = 0; d < D; d++) { const r = rng(seed * 7919 + s * 131 + d * 17 + 1); let v = gauss(r), n = 0; while (Math.abs(v) > t && n++ < 600) v = gauss(r); z.push(clamp(v, -t, t)); } Z.push(z); } };
    const flower = (g, cx, cy, R, z) => {
      const P = clamp(Math.round(6 + z[0] * 1.6), 3, 11), len = R * clamp(0.66 + 0.13 * z[1], 0.25, 1), wd = clamp(0.42 + 0.12 * z[2], 0.12, 0.8), rot = z[3] * 0.7 + ph * (0.6 + 0.1 * z[5]), hue = 1 / (1 + Math.exp(-1.6 * z[4])), cr = R * clamp(0.17 + 0.05 * z[5], 0.05, 0.32);
      const art = Math.max(0, Math.max(...z.map(Math.abs)) - 1.8), rr = rng(Math.round((z[0] + 9) * 1e4 + (z[1] + 9) * 97));
      g.fillStyle = rgbs(mix(C.a, C.b, hue)); g.globalAlpha = 0.84;
      for (let i = 0; i < P; i++) { const a = rot + i / P * Math.PI * 2, L = len * (1 + art * 0.7 * (rr() - 0.5)), w = wd * Math.PI / P * 1.6 * (1 + art * 0.8 * (rr() - 0.5));
        g.beginPath(); g.moveTo(cx, cy); for (let k = 0; k <= 12; k++) { const t = -w + 2 * w * k / 12, rad = L * Math.cos(t / w * Math.PI / 2) * (1 + art * 0.45 * (rr() - 0.5)); g.lineTo(cx + Math.cos(a + t) * rad, cy + Math.sin(a + t) * rad); } g.closePath(); g.fill(); }
      g.globalAlpha = 1; g.fillStyle = rgbs(C.y); g.beginPath(); g.arc(cx + art * R * 0.25 * (rr() - 0.5), cy + art * R * 0.2 * (rr() - 0.5), cr, 0, 7); g.fill();
    };
    const paint = () => {
      const cols = (cv.clientWidth || 300) < 330 ? 3 : 4, rows = N / cols; cv.style.aspectRatio = `${cols}/${rows}`;
      const { g, w, h } = fitCanvas(cv), cw = w / cols, chh = h / rows; g.clearRect(0, 0, w, h);
      Z.forEach((z, i) => { const cx = (i % cols + 0.5) * cw, cy = (Math.floor(i / cols) + 0.5) * chh; flower(g, cx, cy, Math.min(cw, chh) * 0.42, z); });
    };
    const stats = () => { let s = 0, c = 0; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { s += Math.hypot(...Z[i].map((v, k) => v - Z[j][k])); c++; } const dv = clamp(s / c / Math.sqrt(2 * D), 0, 1), wd = Z.filter(z => Math.max(...z.map(Math.abs)) > 1.8).length;
      $('[data-dv]').style.width = (dv * 100).toFixed(0) + '%'; $('[data-wd]').style.width = (wd / N * 100).toFixed(0) + '%';
      const t = TS[ti]; $('[data-tv]').textContent = t === Infinity ? '자르지 않음' : `|z| ≤ ${t}`; $('[data-t]').setAttribute('aria-valuetext', t === Infinity ? '자르지 않음' : `기준 ${t}`);
      cv.setAttribute('aria-label', `꽃 그림 12장 · 다양성 ${Math.round(dv * 100)}% · 이상한 그림 ${wd}장`); };
    const chart = () => {
      const X = f => 44 + f / 30 * 280, Y = i => 178 - i / 270 * 160; let o = '';
      [0, 100, 200].forEach(v => { o += `<line x1="44" x2="330" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--bg3)"/><text x="38" y="${Y(v) + 4}" text-anchor="end" font-size="10" fill="var(--ink2)">${v}</text>`; });
      [0, 10, 20, 30].forEach(v => { o += `<text x="${X(v)}" y="194" text-anchor="middle" font-size="10" fill="var(--ink2)">${v}</text>`; });
      o += `<text x="186" y="208" text-anchor="middle" font-size="10.5" fill="var(--ink2)">FID (왼쪽일수록 좋음)</text><text x="12" y="14" font-size="10.5" fill="var(--ink2)">IS (위일수록 좋음)</text>`;
      o += `<circle cx="${X(18.65)}" cy="${Y(52.52)}" r="6" fill="var(--ink2)"/><text x="${X(18.65) + 9}" y="${Y(52.52) + 4}" font-size="11" fill="var(--ink2)">이전 최고</text>`;
      o += `<path d="${PT.map((q, i) => `${i ? 'L' : 'M'}${X(q.f)} ${Y(q.i)}`).join('')}" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`;
      PT.forEach((q, i) => { o += `<circle cx="${X(q.f)}" cy="${Y(q.i)}" r="${i === pk ? 8 : 5}" fill="${i === pk ? 'var(--yel)' : 'var(--blue)'}" stroke="${i === pk ? 'var(--ink)' : 'none'}" stroke-width="1.5"/>`; });
      $('[data-ch]').innerHTML = o; const q = PT[pk]; $('[data-pd]').innerHTML = `<b>${q.n}</b> · IS ${q.i}, FID ${q.f}<br>${q.d}`;
    };
    const vis = visible(cv, api);
    const tk = ticker(el, api, dt => { if (still()) return false; if (!vis.v) return; ph += dt * 0.35; paint(); });
    const all = () => { sample(); stats(); paint(); };
    $('[data-t]').addEventListener('input', e => { ti = +e.target.value; all(); });
    $('[data-rs]').addEventListener('click', () => { seed++; all(); });
    onSeg(el, 'pk', v => { pk = +v; chart(); });
    api.ro ? api.ro(cv, paint) : null;
    all(); chart(); if (!still()) tk.start();
  };
  SP['2018-09'].title = '잘라 낼수록 선명하고, 서로 닮아 가는 그림';
  SP['2018-09'].note = '논문 표 2 수치 · 꽃 생성기는 단순화한 예시';

  /* ======================================================================
     2019-08 · Megatron-LM (NVIDIA ADLR; Shoeybi et al. arXiv 1909.08053): 8.3B params, 512 V100 32GB, 8-way model × 64-way data
     parallel, 15.1 PFLOPS, 76% scaling (month data). Column-parallel first GEMM / row-parallel second GEMM so an MLP block needs one
     all-reduce forward (paper §3). 16 bytes/param for mixed-precision Adam: Rajbhandari et al., ZeRO (arXiv 1910.02054). Activation
     memory is ignored. The 3-D towers are a 단순화한 예시 layout (64 groups × 8 GPUs).
     ====================================================================== */
  function megState() {
    const N = 512, h = new Float32Array(N).fill(0.06), hc = new Float32Array(N), yc = new Float32Array(N);
    return { N, h, hc, yc, step(dt, mode, snap) {
      let moving = false; const k = snap ? 1 : 1 - Math.exp(-dt * 7);
      for (let i = 0; i < N; i++) { const tw = i >> 3, f = i & 7; let th, tc, ty;
        if (mode === 0) { th = tw === 0 ? (f === 0 ? 0.42 * 4.15 : 0.0001) : 0.06; tc = 0; ty = tw === 0 && f === 0 ? 1 : 0; }
        else if (mode === 1) { th = tw === 0 ? 0.42 : 0.06; tc = tw === 0 ? 1 : 0; ty = 0; } else { th = 0.42; tc = 1; ty = 0; }
        h[i] += (th - h[i]) * k; hc[i] += (tc - hc[i]) * k; yc[i] += (ty - yc[i]) * k; if (Math.abs(th - h[i]) > 0.003 || Math.abs(tc - hc[i]) > 0.01 || Math.abs(ty - yc[i]) > 0.01) moving = true; }
      return moving; }, pos(i) { const tw = i >> 3, f = i & 7; return { gx: tw & 7, gz: tw >> 3, f, y: f * 0.5 * clamp((h[i] - 0.06) / 0.36, 0, 1) }; } };
  }
  function megGL(box, S) {
    const T = THREE, dark = (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
    const r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); box.appendChild(r.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.1, 200);
    sc.add(new T.HemisphereLight(0xffffff, 0x50586a, 0.95)); const sun = new T.DirectionalLight(0xffffff, 0.6); sun.position.set(6, 14, 8); sc.add(sun);
    const geo = new T.BoxGeometry(1, 1, 1), mat = new T.MeshStandardMaterial({ roughness: 0.5 }), mesh = new T.InstancedMesh(geo, mat, S.N); sc.add(mesh);
    const base = new T.Color(dark ? 0x232a3a : 0xdfe3ea), hot = new T.Color(dark ? 0x7d92ff : 0x3451ff), lite = new T.Color(dark ? 0xc6cfff : 0x9aa8ff), yel = new T.Color(0xf5c542), c = new T.Color(), m4 = new T.Matrix4();
    let W = 1, H = 1, dead = false, yaw = 0.8;
    const sync = wave => { for (let i = 0; i < S.N; i++) { const p = S.pos(i), hh = Math.max(0.0001, S.h[i]); m4.makeScale(1.05, hh, 1.05); m4.setPosition((p.gx - 3.5) * 1.6, p.y + hh / 2, (p.gz - 3.5) * 1.6); mesh.setMatrixAt(i, m4);
      c.copy(base).lerp(hot, S.hc[i]); if (wave) { const d = (p.gx + p.gz) - wave, a = Math.exp(-d * d / 2.5); c.lerp(lite, a * 0.7 * S.hc[i]); } c.lerp(yel, S.yc[i]); mesh.setColorAt(i, c); }
      mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; };
    const draw = () => { if (dead) return; const d = 27 / Math.min(1, Math.max(0.62, W / H)); cam.position.set(Math.sin(yaw) * d, d * 0.62, Math.cos(yaw) * d); cam.lookAt(0, 1.2, 0); r.render(sc, cam); };
    const size = () => { W = box.clientWidth; H = box.clientHeight; if (!W || !H || dead) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); draw(); };
    const ro = new ResizeObserver(size); ro.observe(box); sync(0); size();
    return { cv: r.domElement, frame(wave) { sync(wave); draw(); }, turn(d) { yaw += d; draw(); }, kill() { if (dead) return; dead = true; ro.disconnect(); geo.dispose(); mat.dispose(); r.dispose(); r.domElement.remove(); } };
  }
  function megCV(box, S) {
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); box.appendChild(cv);
    const B = rgbOf(box, 'var(--bg3)'), Hh = rgbOf(box, 'var(--blue)'), Y = rgbOf(box, 'var(--yel)');
    return { cv, frame(wave) { const { g, w, h } = fitCanvas(cv); g.clearRect(0, 0, w, h); const s = Math.min(w / 15, h / 12), ox = w / 2, oy = h * 0.4;
      const order = [...Array(S.N).keys()].sort((a, b) => { const p = S.pos(a), q = S.pos(b); return (p.gx + p.gz) - (q.gx + q.gz) || p.f - q.f; });
      order.forEach(i => { const p = S.pos(i), hh = S.h[i]; if (hh < 0.001) return; let col = mix(B, Hh, S.hc[i]); if (wave) { const d = (p.gx + p.gz) - wave; col = mix(col, [255, 255, 255], Math.exp(-d * d / 2.5) * 0.35 * S.hc[i]); } col = mix(col, Y, S.yc[i]);
        const cx = ox + (p.gx - p.gz) * s * 0.8, cy = oy + (p.gx + p.gz) * s * 0.4 - p.y * s * 0.9, top = cy - hh * s * 0.9, a = s * 0.42, b = s * 0.21;
        g.fillStyle = rgbs(col.map(v => v * 0.78)); g.beginPath(); g.moveTo(cx - a, top); g.lineTo(cx, top + b); g.lineTo(cx, cy + b); g.lineTo(cx - a, cy); g.fill();
        g.fillStyle = rgbs(col.map(v => v * 0.9)); g.beginPath(); g.moveTo(cx + a, top); g.lineTo(cx, top + b); g.lineTo(cx, cy + b); g.lineTo(cx + a, cy); g.fill();
        g.fillStyle = rgbs(col); g.beginPath(); g.moveTo(cx, top - b); g.lineTo(cx + a, top); g.lineTo(cx, top + b); g.lineTo(cx - a, top); g.fill(); }); },
      turn() { }, kill() { cv.remove(); } };
  }
  SP['2019-08'] = function (el, x, api) {
    style();
    const S = megState(), NEED = 8.3e9 * 16 / 1e9;
    const MD = [{ n: '한 대에 통째로', t: `모델 상태를 GPU 한 대에 담으려면 약 ${ko(NEED, 1)}GB가 필요해요. V100 한 대는 32GB라 4배 넘게 넘쳐요.` }, { n: '8대에 나눠 담기', t: `행렬을 세로로 8조각 내 GPU 8대에 나눠 담으면 한 대에 약 ${ko(NEED / 8, 1)}GB. 이제 들어가요. 이것이 ‘모델 병렬’이에요.` }, { n: '512대 함께', t: '8대 한 묶음을 64벌 복제해 서로 다른 글을 동시에 학습하고, 기울기를 모아 맞춰요(데이터 병렬). 8 × 64 = 512대.' }];
    let mode = 0, view = null, wave = 0, drag = null;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-ctl">${seg('md', '나누는 방법', MD.map((o, i) => [i, o.n]), 0)}</div>
      <div class="hgg-two"><div class="hgg-stage" data-st role="img" aria-label="GPU 512대를 8대씩 64묶음으로 쌓은 그림"><span class="cap">끌어서 돌리기 · 한 칸 = GPU 한 대</span></div>
        <div class="hgg-col"><div class="hgg-p" aria-live="polite"><h4 data-h></h4><p data-t></p></div>
          <div><p class="small" style="margin:0 0 4px" data-mm></p><div class="hgg-meter" data-mb><i data-mi></i></div></div>
          <div class="hgg-p"><svg class="hgg-svg" viewBox="0 0 320 120" data-mx role="img"></svg></div></div></div>
      <div class="hgg-stats"><div><b>83억 개</b><span>파라미터 (BERT의 24배, GPT-2의 5.6배)</span></div><div><b>512대</b><span>V100 GPU = 모델 병렬 8 × 데이터 병렬 64</span></div><div><b>15.1 PF/s</b><span>유지한 연산 속도</span></div><div><b>76%</b><span>GPU 한 대 대비 확장 효율</span></div></div>
      <p class="hgg-src">모델 크기·GPU 수·병렬 방식·속도·효율: NVIDIA ADLR “MegatronLM”(2019-08-13), Shoeybi 외 arXiv 1909.08053. 혼합 정밀도 Adam 학습에 파라미터당 16바이트가 든다는 계산: Rajbhandari 외, ZeRO(arXiv 1910.02054). 활성값 메모리는 빼고 셈한 단순화한 예시이며, 3D 배치도 단순화한 그림이에요.</p></div>`;
    const $ = q => el.querySelector(q), box = $('[data-st]');
    const panel = () => { const m = MD[mode], per = mode === 0 ? NEED : NEED / 8; $('[data-h]').textContent = m.n; $('[data-t]').textContent = m.t;
      $('[data-mm]').textContent = `GPU 한 대에 필요한 메모리 ${ko(per, 1)}GB / 32GB`; $('[data-mb]').className = 'hgg-meter' + (per > 32 ? ' y' : ''); $('[data-mi]').style.width = clamp(per / 32 * 100, 0, 100) + '%';
      let o = '<text x="6" y="14" font-size="11" fill="var(--ink2)">입력 X</text><rect x="6" y="22" width="46" height="70" rx="6" fill="var(--bg3)"/><text x="64" y="62" font-size="16" fill="var(--ink2)">×</text><text x="84" y="14" font-size="11" fill="var(--ink2)">가중치 A (세로로 8조각)</text>';
      for (let k = 0; k < 8; k++) o += `<rect x="${84 + k * 27}" y="22" width="25" height="70" rx="5" fill="${mode === 0 ? 'var(--yel)' : k % 2 ? 'var(--blueb)' : 'color-mix(in srgb,var(--blue) 55%,var(--bg))'}"/>${mode ? `<text x="${96.5 + k * 27}" y="108" text-anchor="middle" font-size="9.5" fill="var(--ink2)">GPU${k + 1}</text>` : ''}`;
      if (!mode) o += '<text x="192" y="112" text-anchor="middle" font-size="10.5" fill="var(--ink2)">통째로 한 대에 → 넘침</text>';
      $('[data-mx]').innerHTML = o; $('[data-mx]').setAttribute('aria-label', mode ? '가중치 행렬을 세로로 8조각 내 GPU 8대가 하나씩 맡아요. MLP 블록 하나에 앞으로 갈 때 결과를 한 번만 모아요.' : '가중치 행렬 전체를 GPU 한 대가 맡아요.'); };
    const vis = visible(box, api);
    const tk = ticker(el, api, dt => { const mv = S.step(dt, mode); if (mode === 2 && !still()) wave = (wave + dt * 6) % 20; else wave = 0; if (view && vis.v) { if (!drag && !still()) view.turn(dt * 0.1); view.frame(wave); } if (!mv && (mode !== 2 || still()) && !drag) return false; });
    try { view = has3D() ? megGL(box, S) : null; } catch (e) { view = null; }
    if (!view) view = megCV(box, S);
    api.cleanup(() => view && view.kill());
    const cv = view.cv; cv.addEventListener('pointerdown', e => { drag = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (_) { } }); cv.addEventListener('pointermove', e => { if (drag == null) return; view.turn((e.clientX - drag) * 0.01); drag = e.clientX; view.frame(wave); }); cv.addEventListener('pointerup', () => { drag = null; });
    onSeg(el, 'md', v => { mode = +v; panel(); if (still()) { S.step(0, mode, true); view.frame(0); } else tk.start(); });
    S.step(0, mode, true); view.frame(0); panel(); if (!still()) tk.start();
  };
  SP['2019-08'].title = '한 대에 안 들어가는 모델을 512대에 나눠 담기';
  SP['2019-08'].note = '엔비디아 발표·논문 수치 · 메모리 계산과 3D 배치는 단순화한 예시';

  /* ======================================================================
     2019-10 · T5 (Raffel et al., arXiv 1910.10683). Real input/target pairs from §2.4: "translate English to German: That is good." →
     "Das ist gut."; "mnli premise: I hate pigeons. hypothesis: My feelings towards pigeons are filled with animosity." → "entailment";
     STS-B scores rounded to the nearest 0.2 and written as text (2.57 → "2.6"). CoLA and summarize examples are 단순화한 예시.
     ====================================================================== */
  SP['2019-10'] = function (el, x, api) {
    style(); const esc = api.esc;
    const TK = [{ n: '번역', p: 'translate English to German:', i: 'That is good.', o: 'Das ist gut.', g: '영어를 독일어로 옮겨요.', real: 1 },
      { n: '추론', p: 'mnli premise:', i: 'I hate pigeons. hypothesis: My feelings towards pigeons are filled with animosity.', o: 'entailment', g: '앞 문장이 뒤 문장을 뒷받침하면 ‘entailment(함의)’라는 낱말을 글로 써요.', real: 1 },
      { n: '유사도 점수', p: 'stsb sentence1:', i: 'A cat is sitting on the mat. sentence2: The cat sat on a mat.', o: null, g: '두 문장이 얼마나 비슷한지(0~5) 숫자도 0.2 단위로 반올림한 ‘글자’로 써요.', real: 0 },
      { n: '문법 판단', p: 'cola sentence:', i: 'The books is on the table.', o: 'unacceptable', g: '문법이 맞는지도 낱말 하나로 답해요.', real: 0 },
      { n: '요약', p: 'summarize:', i: 'Google researchers released T5, which treats every language task as text in, text out, along with C4, a cleaned 750GB web text dataset.', o: 'Google released T5 and the C4 dataset.', g: '긴 글을 짧은 글로 바꿔요.', real: 0 }];
    let ti = 0, sv = 2.57, k = 0, wait = 0;
    el.innerHTML = `<div class="hgg">
      ${seg('tk', '과제 고르기', TK.map((o, i) => [i, o.n]), 0)}
      <div class="hgg-p"><h4>넣는 글 <span class="small" data-real></span></h4><div class="hgg-chipline hgg-mono" data-in></div></div>
      <div class="hgg-p" style="display:flex;align-items:center;gap:12px;justify-content:center;padding:18px"><span class="small">↓</span><b data-mdl style="padding:10px 22px;border-radius:999px;background:var(--ink);color:var(--bg)">T5 · 같은 모델, 같은 학습 방법</b><span class="small">↓</span></div>
      <div class="hgg-p" aria-live="polite"><h4>나오는 글</h4><div class="hgg-chipline hgg-mono" data-out></div><p class="small" style="margin:8px 0 0" data-g></p></div>
      <div class="hgg-sl" data-sw hidden><label for="hgg-t5-s">사람이 매긴 비슷함 점수 <span data-sv></span></label><input id="hgg-t5-s" type="range" min="0" max="5" step="0.01" value="2.57" data-s></div>
      <h3>SuperGLUE 평균: 사람 점수에 바짝</h3><div class="hgg-p"><div class="hgg-bars" data-bars></div></div>
      <div class="hgg-stats"><div><b>110억 개</b><span>가장 큰 T5의 파라미터</span></div><div><b>750GB</b><span>새로 만든 영어 웹 글 C4</span></div><div><b>1가지</b><span>형식: 글 넣고 글 받기</span></div></div>
      <p class="hgg-src">번역·추론 예와 STS-B를 0.2 단위 글자로 바꾸는 규칙: Raffel 외, “Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer”(arXiv 1910.10683) 2.4절. 문법 판단·요약 예문은 같은 접두어 형식으로 만든 단순화한 예시예요. 점수: 이 달의 자료(논문 표).</p></div>`;
    const $ = q => el.querySelector(q);
    const outOf = () => TK[ti].o == null ? (Math.round(sv * 5) / 5).toFixed(1) : TK[ti].o;
    const paint = () => { const t = TK[ti], o = outOf();
      $('[data-in]').innerHTML = `<span class="k">${esc(t.p)}</span><span>${esc(t.i)}</span>`;
      $('[data-out]').innerHTML = k > 0 ? `<span class="f">${esc(o.slice(0, k))}</span>` : '<span class="hgg-dots" aria-label="생성 중"><i></i><i></i><i></i></span>';
      $('[data-g]').textContent = t.g; $('[data-real]').textContent = t.real ? '(논문의 실제 예)' : '(단순화한 예시)';
      $('[data-mdl]').className = k < o.length && !still() ? 'hgg-pulse' : ''; $('[data-sw]').hidden = t.o != null;
      $('[data-sv]').textContent = `${sv.toFixed(2)} → 글자 “${outOf()}”`; };
    const tk = ticker(el, api, dt => { const o = outOf(); if (wait > 0) { wait -= dt; paint(); return; } k = Math.min(o.length, k + Math.max(1, Math.round(dt * 28))); paint(); if (k >= o.length) return false; });
    const go = () => { if (still()) { k = outOf().length; paint(); return; } k = 0; wait = 0.55; paint(); tk.start(); };
    onSeg(el, 'tk', v => { ti = +v; go(); });
    $('[data-s]').addEventListener('input', e => { sv = +e.target.value; k = outOf().length; $('[data-s]').setAttribute('aria-valuetext', `${sv.toFixed(2)}점, 출력 ${outOf()}`); paint(); });
    const d = (x.viz && x.viz.data) || {}, it = (d.items || []).map(o => ({ n: o.name, v: o.value, hi: /T5/.test(o.name) }));
    if (d.human) it.push({ n: '사람', v: d.human, y: true });
    $('[data-bars]').innerHTML = bars(it, 100, v => ko(v, 1));
    go();
  };
  SP['2019-10'].title = '번역도, 판단도, 점수도 모두 ‘글 넣고 글 받기’';
  SP['2019-10'].note = '논문의 실제 입력·출력 예 · 일부 예문은 단순화한 예시';

  /* ======================================================================
     2020-04 · Blender (Meta AI blog "A state-of-the-art open source chatbot", 2020-04-29): Blended Skill Talk mixes "engaging use of
     personality", "engaging use of knowledge", "display of empathy". Human evals: 75% would rather have a long conversation with Blender
     than Meena, 67% say it sounds more human; vs human-human chats preferred 49% (BST) / 36% (public conversations only). Sizes
     90M / 2.7B / 9.4B (month data). Chat lines are 단순화한 예시.
     ====================================================================== */
  SP['2020-04'] = function (el, x, api) {
    style(); const esc = api.esc;
    const SC = [{ u: '요즘 마라톤 연습을 시작했는데 무릎이 좀 아파요.', e: '시작하자마자 아프면 속상하죠. 그래도 시작한 것 자체가 멋져요!', p: '저도 달리기를 좋아해서 주말마다 공원을 뛰어요.', k: '처음에는 거리를 조금씩 늘리는 게 좋다고들 해요. 통증이 이어지면 전문가에게 보이는 게 안전하고요.' },
      { u: '다음 주에 처음으로 혼자 제주도에 가요.', e: '혼자 떠나는 첫 여행이라니 설레면서도 조금 긴장되겠어요.', p: '저는 바다보다 산이 좋아서, 가면 한라산부터 오를 것 같아요.', k: '제주도는 한국에서 가장 큰 섬이고, 한라산이 그 한가운데 있어요.' },
      { u: '키우던 강아지가 많이 아파서 마음이 무거워요.', e: '가족 같은 강아지가 아프면 정말 마음이 무겁죠. 곁에 있어 주는 것만으로도 큰 힘이 될 거예요.', p: '저도 어릴 때 강아지를 키워서 그 마음이 조금은 짐작돼요.', k: '나이 든 개는 정기 검진으로 병을 일찍 찾는 경우가 많다고 해요.' }];
    let si = 0, on = { e: true, p: true, k: true }, wait = 0;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-ctl">${seg('sc', '대화 고르기', SC.map((_, i) => [i, `대화 ${i + 1}`]), 0)}</div>
      <div class="hgg-two"><div class="hgg-p"><h4>세 가지 대화 기술을 섞어 보기 ${EX}</h4><div class="hgg-bub" data-ch aria-live="polite"></div></div>
        <div class="hgg-col"><div class="hgg-ctl" role="group" aria-label="대화 기술 켜고 끄기"><button data-sk="e" aria-pressed="true">공감</button><button data-sk="p" aria-pressed="true">개성</button><button data-sk="k" aria-pressed="true">지식</button></div>
          <div class="hgg-leg"><span><i style="background:color-mix(in srgb,var(--yel) 45%,var(--bg))"></i>공감</span><span><i style="background:color-mix(in srgb,var(--blue) 25%,var(--bg))"></i>개성</span><span><i style="box-shadow:inset 0 -3px 0 var(--blue);background:var(--bg)"></i>지식</span></div>
          <div class="hgg-p"><p>Blender는 공개 대화 자료로 먼저 배운 뒤, 이 세 기술이 함께 담긴 대화 자료(Blended Skill Talk)로 다듬었어요. 기술을 꺼 보면 대답이 얼마나 밋밋해지는지 느껴져요.</p></div></div></div>
      <h3>사람 평가에서는</h3><div class="hgg-p"><div class="hgg-bars" data-bars></div></div>
      <div class="hgg-stats"><div><b>94억 개</b><span>가장 큰 모델 (기존 최대의 3.6배)</span></div><div><b>15억 개</b><span>학습한 대화 예시</span></div><div><b>27억 > 94억</b><span>사람 평가에선 작은 모델이 약간 더 나았어요</span></div></div>
      <p class="hgg-src">세 가지 기술 이름과 75%·67%·49%·36%: Facebook AI, “A state-of-the-art open source chatbot”(2020-04-29). 크기와 학습량: 이 달의 자료. 대화 문장은 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const reply = () => { const s = SC[si], parts = [['e', 'p2'], ['p', 'p0'], ['k', 'p1']].filter(([k]) => on[k]).map(([k, c]) => `<em class="${c}">${esc(s[k])}</em>`); return parts.length ? parts.join(' ') : '그렇군요.'; };
    const paint = () => { const s = SC[si]; $('[data-ch]').innerHTML = `<div class="u">${esc(s.u)}</div>` + (wait > 0 ? '<div class="b"><span class="hgg-dots" aria-label="입력 중"><i></i><i></i><i></i></span></div>' : `<div class="b">${reply()}</div>`); };
    const tk = ticker(el, api, dt => { wait -= dt; if (wait <= 0) { paint(); return false; } });
    const go = () => { if (still()) { wait = 0; paint(); return; } wait = 0.7; paint(); tk.start(); };
    onSeg(el, 'sc', v => { si = +v; go(); });
    el.querySelectorAll('[data-sk]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.sk; on[k] = !on[k]; b.setAttribute('aria-pressed', String(on[k])); go(); }));
    $('[data-bars]').innerHTML = bars([{ n: 'Meena보다 오래 대화하고 싶다', v: 75, hi: 1 }, { n: 'Meena보다 사람 같다', v: 67, hi: 1 }, { n: '사람끼리 대화보다 낫다 (BST로 다듬음)', v: 49, hi: 1 }, { n: '사람끼리 대화보다 낫다 (공개 대화만)', v: 36 }], 100, v => v + '%');
    go();
  };
  SP['2020-04'].title = '공감·개성·지식을 섞은 대화 모델';
  SP['2020-04'].note = '페이스북 AI 발표 수치 · 대화 문장은 단순화한 예시';

  /* ======================================================================
     2020-10 · ViT (Dosovitskiy et al., arXiv 2010.11929, "An Image is Worth 16x16 Words"): image → fixed-size patches → linear
     embedding + position, with an extra learnable [class] token. A 224×224 image with 16×16 patches gives 14×14 = 196 patches
     (arithmetic). Compute bars from the month viz (paper Table 2). The picture is a 단순화한 예시 drawn in the browser.
     ====================================================================== */
  SP['2020-10'] = function (el, x, api) {
    style();
    const PS = [56, 32, 16, 8], IMG = 224;
    let ps = 16, p = 0, dir = 0, pick = -1;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-ctl">${seg('ps', '조각 크기', PS.map(v => [v, `${v}×${v}`]), 16)}<button class="btn pri" data-go>조각 내서 줄 세우기 ▶</button></div>
      <div class="hgg-p"><canvas class="hgg-cv" data-cv role="img" aria-label="그림을 조각으로 잘라 한 줄로 세우는 모습"></canvas><p class="small" style="margin:8px 0 0">그림의 조각을 누르면 그 조각이 줄의 몇 번째 ‘낱말’이 되는지 보여요. ${EX}</p></div>
      <div class="hgg-two"><div class="hgg-p" aria-live="polite"><p data-msg></p></div><div class="hgg-stats" data-st></div></div>
      <h3>비슷한 정확도를 내는 데 든 사전학습 계산</h3><div class="hgg-p"><div class="hgg-bars" data-bars></div></div>
      <p class="hgg-src">조각 → 낱말처럼 줄 세우기, 맨 앞의 [CLS] 분류용 토큰, 위치 정보: Dosovitskiy 외, “An Image is Worth 16x16 Words”(arXiv 2010.11929, 2020-10-22). 조각 수는 224×224 그림 기준 계산(224÷16 = 14, 14×14 = 196)이에요. 계산량 막대: 같은 논문 표 2. 그림은 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q), cv = $('[data-cv]');
    const off = document.createElement('canvas'); off.width = off.height = IMG;
    const K = { ink: cssCol(el, 'var(--ink)'), bg: cssCol(el, 'var(--bg)'), yel: cssCol(el, 'var(--yel)') };
    const pic = () => { const g = off.getContext('2d'), sky = rgbOf(el, 'var(--bg3)'), bl = rgbOf(el, 'var(--blue)'), ink = rgbOf(el, 'var(--ink)'), ink2 = rgbOf(el, 'var(--ink2)'), y = rgbOf(el, 'var(--yel)');
      const gr = g.createLinearGradient(0, 0, 0, 150); gr.addColorStop(0, rgbs(mix(sky, bl, 0.35))); gr.addColorStop(1, rgbs(sky)); g.fillStyle = gr; g.fillRect(0, 0, IMG, IMG);
      g.fillStyle = rgbs(y); g.beginPath(); g.arc(168, 52, 24, 0, 7); g.fill();
      g.fillStyle = rgbs(mix(ink2, sky, 0.35)); g.beginPath(); g.moveTo(0, 150); g.lineTo(60, 78); g.lineTo(118, 150); g.fill();
      g.fillStyle = rgbs(ink2); g.beginPath(); g.moveTo(70, 150); g.lineTo(140, 92); g.lineTo(224, 150); g.fill();
      g.fillStyle = rgbs(mix(bl, sky, 0.55)); g.fillRect(0, 150, IMG, 74);
      g.fillStyle = rgbs(ink); g.fillRect(36, 150, 54, 44); g.beginPath(); g.moveTo(30, 152); g.lineTo(63, 120); g.lineTo(96, 152); g.fill();
      g.fillStyle = rgbs(y); g.fillRect(50, 162, 12, 12); g.fillStyle = rgbs(mix(sky, bl, 0.2)); g.fillRect(70, 172, 12, 22);
      g.fillStyle = rgbs(bl); g.beginPath(); g.ellipse(160, 196, 34, 9, 0, 0, 7); g.fill(); };
    const ease = t => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    let L = null;
    const lay = () => { const W = cv.clientWidth || 320, S = Math.min(W, 300), g = IMG / ps, n = g * g, R = n <= 16 ? 1 : n <= 49 ? 2 : n <= 196 ? 4 : 8, per = Math.ceil((n + 1) / R), ts = Math.max(2, Math.min(S / g * 0.92, (W - 4) / per - 2)), yS = S + 18, H = yS + R * (ts + 2) + 6; cv.style.height = H + 'px'; L = { W, S, g, n, per, ts, yS, x0: (W - S) / 2 }; };
    const draw = () => { if (!L) lay(); const { g: c, w } = fitCanvas(cv), { S, g, n, per, ts, yS, x0 } = L, cs = S / g; c.clearRect(0, 0, w, cv.clientHeight);
      c.fillStyle = 'rgba(128,128,128,.12)'; c.fillRect(x0, 0, S, S);
      const seqPos = j => [2 + (j % per) * (ts + 2), yS + Math.floor(j / per) * (ts + 2)];
      if (p > 0.3) { const [sx, sy] = seqPos(0), a = clamp((p - 0.3) / 0.3, 0, 1); c.globalAlpha = a; c.fillStyle = K.ink; c.fillRect(sx, sy, ts, ts); if (ts >= 18) { c.fillStyle = K.bg; c.font = `600 ${Math.min(11, ts * 0.32)}px sans-serif`; c.textAlign = 'center'; c.fillText('CLS', sx + ts / 2, sy + ts / 2 + 4); } c.globalAlpha = 1; }
      for (let i = 0; i < n; i++) { const r = Math.floor(i / g), q = i % g, t = ease(clamp((p - i / n * 0.6) / 0.4, 0, 1)), gap = Math.min(3, cs * 0.08) * Math.min(1, p * 4), [sx, sy] = seqPos(i + 1);
        const dx = x0 + q * cs + gap / 2, dy = r * cs + gap / 2, dz = cs - gap, X = dx + (sx - dx) * t, Y = dy + (sy - dy) * t, Z = dz + (ts - dz) * t;
        c.drawImage(off, q * ps, r * ps, ps, ps, X, Y, Z, Z);
        if (i === pick) { c.strokeStyle = K.yel; c.lineWidth = 3; c.strokeRect(dx, dy, dz, dz); c.strokeRect(sx - 1, sy - 1, ts + 2, ts + 2); } }
      if (p === 0) { c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1; for (let k = 1; k < g; k++) { c.beginPath(); c.moveTo(x0 + k * cs, 0); c.lineTo(x0 + k * cs, S); c.moveTo(x0, k * cs); c.lineTo(x0 + S, k * cs); c.stroke(); } } };
    const info = () => { const g = IMG / ps, n = g * g;
      $('[data-st]').innerHTML = `<div><b>${ko(n)}개</b><span>조각 = 낱말 (${g}×${g})</span></div><div><b>${ko(n + 1)}개</b><span>[CLS] 포함 줄 길이</span></div><div><b>${ko((n + 1) ** 2)}쌍</b><span>어텐션이 살피는 짝 (줄 길이²)</span></div>`;
      $('[data-msg]').innerHTML = (pick >= 0 ? `고른 조각: ${Math.floor(pick / g) + 1}행 ${pick % g + 1}열 → 줄의 <b>${pick + 2}번째</b> 자리 ([CLS] 다음). 자리 번호(위치 정보)를 함께 넣어야 모델이 원래 어디 있던 조각인지 알아요.<br>` : '') +
        (ps === 16 ? '논문 제목의 ‘16×16 낱말’이 바로 이 크기예요. 224×224 그림이 196개 낱말짜리 문장이 돼요.' : ps > 16 ? '조각이 크면 줄이 짧아 계산은 가볍지만, 한 조각에 많은 것이 뭉개져 들어가요.' : '조각이 작으면 세밀하지만 줄이 4배 길어지고, 어텐션 계산은 약 16배로 늘어요.');
      $('[data-go]').textContent = dir > 0 || p >= 1 ? '다시 그림으로 ◀' : '조각 내서 줄 세우기 ▶'; };
    const tk = ticker(el, api, dt => { p = clamp(p + dir * dt / 1.6, 0, 1); draw(); if (p <= 0 || p >= 1) { dir = 0; info(); return false; } });
    onSeg(el, 'ps', v => { ps = +v; pick = -1; L = null; draw(); info(); });
    $('[data-go]').addEventListener('click', () => { const to = p >= 0.5 ? -1 : 1; if (still()) { p = to > 0 ? 1 : 0; draw(); info(); return; } dir = to; info(); tk.start(); });
    cv.addEventListener('click', e => { if (!L) return; const b = cv.getBoundingClientRect(), mx = e.clientX - b.left - L.x0, my = e.clientY - b.top, cs = L.S / L.g; if (p > 0 || mx < 0 || my < 0 || mx >= L.S || my >= L.S) return; pick = Math.floor(my / cs) * L.g + Math.floor(mx / cs); draw(); info(); });
    api.ro(cv, () => { L = null; draw(); });
    $('[data-bars]').innerHTML = bars(((x.viz && x.viz.data && x.viz.data.items) || []).map(o => ({ n: o.name, v: o.value, hi: /ViT/.test(o.name) })), 13000, v => ko(v, 0));
    pic(); draw(); info();
  };
  SP['2020-10'].title = '그림을 16×16 조각으로 잘라 문장처럼 읽기';
  SP['2020-10'].note = '논문의 방식과 수치 · 그림은 단순화한 예시';

  /* ======================================================================
     2021-04 · EU AI Act proposal (European Commission press release IP/21/1682, 2021-04-21). Examples quoted from the Commission:
     unacceptable — "social scoring" by governments; high-risk — CV-sorting software for recruitment, scoring of exams, robot-assisted
     surgery, credit scoring denying a loan, verification of travel documents; limited — chatbots ("aware that they are interacting with a
     machine"); minimal — AI-enabled video games, spam filters. Fine: €30M or 6% of global turnover (month data). Final Regulation (EU)
     2024/1689 Art. 99(3): €35M or 7%.
     ====================================================================== */
  SP['2021-04'] = function (el, x, api) {
    style();
    const TI = ['용납할 수 없는 위험', '고위험', '제한된 위험', '최소 위험'], TD = ['금지', '다섯 가지 의무를 지켜야 출시', 'AI라는 사실을 알려야 함', '자유롭게 사용'];
    const CA = [['정부가 시민에게 매기는 ‘사회 점수’', 0], ['채용 때 이력서를 걸러 내는 소프트웨어', 1], ['시험 채점에 쓰는 AI', 1], ['대출을 막을 수도 있는 신용 평가', 1], ['로봇 보조 수술에 들어간 AI', 1], ['여행 문서가 진짜인지 확인하는 AI', 1], ['사람과 대화하는 챗봇', 2], ['AI가 들어간 비디오 게임', 3], ['스팸 필터', 3]];
    let ci = 0, got = [], ans = -1, score = 0, rev = 9;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-two"><div class="hgg-p"><svg class="hgg-svg" viewBox="0 0 340 236" data-py role="img"></svg></div>
        <div class="hgg-col"><div class="hgg-card" data-cd aria-live="polite"></div>
          <div class="hgg-tiles" data-tr role="group" aria-label="위험 단계 고르기">${TI.map((t, i) => `<button data-t="${i}" aria-pressed="false">${t}</button>`).join('')}</div>
          <div class="hgg-ctl"><button class="btn pri" data-nx>다음 ▶</button><button data-rs>처음부터</button></div></div></div>
      <h3>가장 무거운 위반의 벌금 상한</h3>
      <div class="hgg-two"><div class="hgg-col"><div class="hgg-sl"><label for="hgg-eu-r">회사의 전 세계 연 매출 <span data-rv></span></label><input id="hgg-eu-r" type="range" min="7" max="12" step="0.1" value="9" data-r></div>
          <p class="small" style="margin:0">3,000만 유로와 매출의 6% 중 <b>더 큰 금액</b>까지예요. 작은 회사엔 정액이, 큰 회사엔 비율이 기준이 돼요.</p></div>
        <div class="hgg-p" aria-live="polite"><div class="hgg-big" data-fn></div><p class="small" data-fw style="margin:4px 0 0"></p></div></div>
      <p class="hgg-src">위험 단계와 예시: 유럽연합 집행위원회 보도자료(2021-04-21, IP/21/1682). 벌금 3,000만 유로·6%: 2021년 제안 기준(이 달의 자료). 2024년 확정된 법(규정 2024/1689 제99조)은 3,500만 유로 또는 7%로 올렸어요.</p></div>`;
    const $ = q => el.querySelector(q);
    const eur = v => v >= 1e8 ? `${ko(v / 1e8, 1)}억 유로` : `${ko(v / 1e4, 0)}만 유로`;
    const pyr = () => { let o = ''; const cx = 170;
      for (let i = 0; i < 4; i++) { const y = 10 + i * 52, w0 = 60 + i * 68, w1 = 60 + (i + 1) * 68, n = got.filter(g => g === i).length, hot = ans >= 0 && CA[ci][1] === i;
        o += `<path d="M${cx - w0 / 2} ${y}L${cx + w0 / 2} ${y}L${cx + w1 / 2} ${y + 48}L${cx - w1 / 2} ${y + 48}Z" fill="${hot ? 'var(--blueb)' : i === 0 ? 'var(--ink)' : `color-mix(in srgb,var(--blue) ${36 - i * 10}%,var(--bg3))`}"/>`;
        const fc = hot ? '#fff' : i === 0 ? 'var(--bg)' : 'var(--ink)';
        o += `<text x="${cx}" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${fc}">${TI[i]}</text><text x="${cx}" y="${y + 38}" text-anchor="middle" font-size="10.5" fill="${fc}" opacity=".82">${TD[i]}${n ? ` · ${n}개` : ''}</text>`; }
      $('[data-py]').innerHTML = o; $('[data-py]').setAttribute('aria-label', `위험 피라미드: ${TI.map((t, i) => `${t} ${got.filter(g => g === i).length}개`).join(', ')}`); };
    const card = () => { const done = ci >= CA.length;
      $('[data-cd]').innerHTML = done ? `<b>모두 분류했어요! ${score} / ${CA.length} 맞힘</b><span class="small">대부분의 AI는 맨 아래 ‘최소 위험’이고, 규제는 위로 갈수록 무거워져요.</span>` :
        `<span class="small">${ci + 1} / ${CA.length} · 이 AI는 어느 단계일까요?</span><b>${CA[ci][0]}</b>` + (ans < 0 ? '' : `<span class="hgg-res">${ans === CA[ci][1] ? '<b>맞았어요.</b>' : `<b>아쉬워요.</b> 제안서는 <b>${TI[CA[ci][1]]}</b>으로 봤어요.`} ${TD[CA[ci][1]]}.</span>`);
      el.querySelectorAll('[data-t]').forEach((b, i) => { b.disabled = done || ans >= 0; b.setAttribute('aria-pressed', String(ans === i)); }); $('[data-nx]').disabled = done || ans < 0; pyr(); };
    const fine = () => { const R = 10 ** rev, f = Math.max(3e7, R * 0.06); $('[data-rv]').textContent = eur(R); $('[data-r]').setAttribute('aria-valuetext', eur(R));
      $('[data-fn]').innerHTML = `${eur(f)}<small>까지</small>`; $('[data-fw]').textContent = R * 0.06 > 3e7 ? `매출의 6%(${eur(R * 0.06)})가 3,000만 유로보다 커서 비율이 기준이에요.` : `매출의 6%(${eur(R * 0.06)})가 작아서 정액 3,000만 유로가 기준이에요.`; };
    $('[data-tr]').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || ans >= 0 || ci >= CA.length) return; ans = +b.dataset.t; if (ans === CA[ci][1]) score++; got.push(CA[ci][1]); card(); $('[data-nx]').focus(); });
    $('[data-nx]').addEventListener('click', () => { ci++; ans = -1; card(); const f = el.querySelector('[data-t]:not([disabled])'); if (f) f.focus(); });
    $('[data-rs]').addEventListener('click', () => { ci = 0; got = []; ans = -1; score = 0; card(); });
    $('[data-r]').addEventListener('input', e => { rev = +e.target.value; fine(); });
    card(); fine();
  };
  SP['2021-04'].title = '위험이 클수록 무거운 규칙: AI 분류해 보기';
  SP['2021-04'].note = '유럽연합 집행위원회 발표의 예시와 벌금 기준';

  /* ======================================================================
     2021-09 · FLAN (Wei et al., arXiv 2109.01652): 62 datasets in 12 task clusters; each cluster held out while instruction-tuning on
     the rest; for models of 8B and smaller "instruction tuning actually hurts performance on held-out tasks" (sizes 422M, 2B, 8B, 68B,
     137B; helps at ~100B scale). Translation template quoted: "Please translate this sentence to French: 'The dog runs.'" The Korean
     NLI templates are 단순화한 예시. 20/25 vs zero-shot GPT-3 from the month data.
     ====================================================================== */
  SP['2021-09'] = function (el, x, api) {
    style(); const esc = api.esc;
    const CL = ['자연어 추론', '상식', '감정', '바꿔 말하기', '닫힌 책 질의응답', '구조 → 글', '번역', '독해', '상식 독해', '대명사 풀기', '기타', '요약'];
    const P = '개 한 마리가 공원에서 공을 쫓고 있다.', H = '동물이 밖에 있다.';
    const TP = [`전제: ${P}\n가설: ${H}\n전제가 가설을 뒷받침하나요? 선택지: 예 / 아니오`, `${P}\n이 문장을 바탕으로 “${H}”라고 말할 수 있을까요?`, `다음 두 문장을 읽고, 첫 문장이 참이면 둘째 문장도 참인지 답하세요.\n1) ${P}\n2) ${H}`, `Please translate this sentence to French: 'The dog runs.'`];
    const SZ = [['422M', '4.2억', -1], ['2B', '20억', -1], ['8B', '80억', -1], ['68B', '680억', 1], ['137B', '1,370억', 1]];
    let tp = 0, ho = 0, run = -1, acc = 0, sz = 4;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-two"><div class="hgg-p"><h4>같은 문제를 ‘지시문’으로 바꾸기</h4><p data-tp style="white-space:pre-line;font-size:16px;line-height:1.6"></p><p class="small" style="margin-top:8px" data-tpn></p></div>
        <div class="hgg-col"><div class="hgg-ctl"><button class="btn pri" data-nt>다른 말투로 ▶</button></div><p class="small" style="margin:0">작업 하나마다 이렇게 여러 말투의 지시문 틀을 만들어, 60개가 넘는 데이터셋을 ‘지시를 읽고 따르는’ 연습 문제로 바꿨어요.</p></div></div>
      <h3>시험 볼 묶음 하나를 통째로 빼고 배우기</h3>
      <div class="hgg-tiles" data-cl role="group" aria-label="시험에서 뺄 작업 묶음 고르기">${CL.map((c, i) => `<button data-c="${i}" aria-pressed="${i === ho}">${c}</button>`).join('')}</div>
      <div class="hgg-two"><div class="hgg-p" aria-live="polite"><p data-hm></p></div><div class="hgg-ctl"><button class="btn pri" data-go>지시 튜닝 ▶</button></div></div>
      <h3>모델 크기에 따라</h3>
      <div class="hgg-two"><div class="hgg-col">${seg('sz', '모델 크기', SZ.map((s, i) => [i, s[1]]), 4)}</div><div class="hgg-p" aria-live="polite"><p data-sm></p></div></div>
      <div class="hgg-stats"><div><b>1,370억</b><span>사전학습 모델의 파라미터</span></div><div><b>62개 · 12묶음</b><span>지시문으로 바꾼 데이터셋</span></div><div><b>20 / 25</b><span>GPT-3 영 샷보다 나은 데이터셋 (첫 판 19개)</span></div></div>
      <p class="hgg-src">62개 데이터셋·12개 묶음, 묶음 빼고 시험하기, 80억 이하에선 오히려 성능이 떨어졌다는 결과, 번역 지시문 예: Wei 외, “Finetuned Language Models Are Zero-Shot Learners”(arXiv 2109.01652). 묶음 이름은 논문 그림을 우리말로 옮겼고, 한국어 추론 지시문은 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const paint = () => {
      $('[data-tp]').textContent = TP[tp]; $('[data-tpn]').textContent = tp === 3 ? '논문에 실린 번역 지시문 예' : `자연어 추론 문제, 말투 ${tp + 1} (단순화한 예시)`;
      el.querySelectorAll('[data-c]').forEach((b, i) => { b.setAttribute('aria-pressed', String(i === ho)); b.className = run >= 0 && i !== ho && (i - (i > ho)) <= run ? (i - (i > ho)) === run ? 'on2' : 'on' : ''; });
      $('[data-hm]').innerHTML = run < 0 ? `<b>${CL[ho]}</b>은 학습에 한 번도 쓰지 않고 남겨 둬요. 나머지 11개 묶음으로만 지시 튜닝한 뒤, 처음 보는 이 종류의 작업을 지시문만 보고 풀게 해요.`
        : run < 11 ? `나머지 묶음으로 학습 중… ${run + 1} / 11` : `학습 끝! 이제 <b>${CL[ho]}</b> 문제를 예시 없이 지시문만 주고 시험해요. 논문은 이렇게 잰 25개 데이터셋 중 20개에서 GPT-3 영 샷보다 나았어요.`;
      const s = SZ[sz]; $('[data-sm]').innerHTML = s[2] > 0 ? `<b>${s[1]} 파라미터</b>: 지시 튜닝 뒤 처음 보는 작업 성능이 <b>올라갔어요</b>. 큰 모델은 배운 지시 따르기를 새 작업에도 옮겨 써요.` : `<b>${s[1]} 파라미터</b>: 논문에 따르면 80억 이하 모델은 지시 튜닝 뒤 처음 보는 작업에서 <b>오히려 떨어졌어요</b>. 학습한 작업들로 용량이 꽉 차 버린다고 풀이했어요.`;
    };
    const tk = ticker(el, api, dt => { acc += dt; if (acc < 0.18) return; acc = 0; run++; paint(); if (run >= 11) return false; });
    $('[data-nt]').addEventListener('click', () => { tp = (tp + 1) % TP.length; paint(); });
    $('[data-cl]').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; ho = +b.dataset.c; run = -1; tk.stop(); paint(); });
    $('[data-go]').addEventListener('click', () => { if (still()) { run = 11; paint(); return; } run = -1; acc = 0; tk.start(); });
    onSeg(el, 'sz', v => { sz = +v; paint(); });
    paint(); void esc;
  };
  SP['2021-09'].title = '지시문으로 배우면 처음 보는 일도 한다';
  SP['2021-09'].note = '논문의 실험 설계와 결과 · 한국어 지시문은 단순화한 예시';

  /* ======================================================================
     2021-12 · Gopher & RETRO (DeepMind blog 2021-12-08; Rae et al. arXiv 2112.11446; Borgeaud et al. arXiv 2112.04426): Gopher 280B,
     152 tasks, MassiveText 10.5TB; RETRO retrieves from a 2-trillion-token database and matches GPT-3/Jurassic-1 on the Pile with
     25× fewer parameters (month data). Here the "database" is every fact sentence of this site's months (window.NEWS) and the
     retriever is a live character-bigram overlap search — a 단순화한 예시 of retrieval (RETRO uses frozen BERT embeddings).
     ====================================================================== */
  SP['2021-12'] = function (el, x, api) {
    style(); const esc = api.esc;
    const NEWS = (window.NEWS && window.NEWS.length ? window.NEWS : [x]);
    const CH = []; NEWS.forEach(m => { CH.push({ id: m.id, t: m.title }); (m.what || []).forEach(t => CH.push({ id: m.id, t })); });
    const bg = s => { const o = new Set(), t = s.toLowerCase(); for (let i = 0; i < t.length - 1; i++) { const b = t.slice(i, i + 2); if (!/[\s.,·'"“”‘’()?!~:]/.test(b)) o.add(b); } return o; };
    CH.forEach(c => { c.b = bg(c.t); });
    const QS = ['알파고는 이세돌을 몇 대 몇으로 이겼나?', 'C4 데이터는 몇 GB인가?', '이탈리아에서 ChatGPT가 다시 열린 날은?', '메가트론은 GPU를 몇 대 썼나?'];
    let q = QS[0], mode = 'r', sweep = -1, hits = [], acc = 0;
    const ids = [...new Set(NEWS.map(m => m.id))];
    el.innerHTML = `<div class="hgg">
      <div class="hgg-ctl">${seg('md', '답하는 방식', [['r', '찾아보며 답하기 (RETRO식)'], ['g', '외운 것만으로 (Gopher식)']], 'r')}</div>
      <div class="hgg-chips" data-qs role="group" aria-label="질문 고르기">${QS.map((s, i) => `<button data-q="${i}" aria-pressed="${i === 0}">${esc(s)}</button>`).join('')}</div>
      <div class="hgg-ctl" style="flex-wrap:nowrap"><input type="text" maxlength="60" aria-label="직접 질문하기" placeholder="직접 질문해 보기 (예: 트랜스포머 논문)" data-in><button class="btn pri" data-go>찾기</button></div>
      <div class="hgg-p"><h4>데이터베이스: 이 사이트의 ${ids.length}개 달, 문장 ${ko(CH.length)}개 ${EX}</h4><div class="hgg-db" data-db aria-hidden="true">${ids.map(i => `<i data-id="${i}" title="${i}"></i>`).join('')}</div></div>
      <div class="hgg-col" data-res aria-live="polite"></div>
      <div class="hgg-two"><div class="hgg-p"><h4>Gopher: 키우면 무엇이 좋아졌나</h4><p><b>크게 좋아짐</b> · 독해, 사실 확인, 유해 언어 판별</p><p><b>조금만 좋아짐</b> · 논리·수학 추론</p></div>
        <div class="hgg-stats"><div><b>2,800억</b><span>Gopher 파라미터</span></div><div><b>152개</b><span>평가한 작업</span></div><div><b>2조 토큰</b><span>RETRO가 찾아보는 데이터베이스</span></div><div><b>25배 적게</b><span>GPT-3와 비슷한 성능에 필요한 파라미터</span></div></div></div>
      <p class="hgg-src">Gopher·RETRO 수치: 딥마인드 블로그(2021-12-08), Rae 외 arXiv 2112.11446, Borgeaud 외 arXiv 2112.04426. 이 검색은 사이트의 사실 문장에서 겹치는 두 글자 묶음을 세는 단순화한 예시예요(RETRO는 문장 임베딩으로 이웃 조각을 찾아요).</p></div>`;
    const $ = s => el.querySelector(s);
    const mark = (t, qb) => { let o = ''; const lo = t.toLowerCase(); for (let i = 0; i < t.length; i++) { const on = qb.has(lo.slice(i, i + 2)) || (i > 0 && qb.has(lo.slice(i - 1, i + 1))); o += on ? `<mark>${esc(t[i])}</mark>` : esc(t[i]); } return o.replace(/<\/mark><mark>/g, ''); };
    const search = () => { const qb = bg(q); hits = CH.map(c => { let s = 0; c.b.forEach(b => { if (qb.has(b)) s++; }); return { c, s: s / Math.sqrt(c.b.size + 4) }; }).filter(h => h.s > 0).sort((a, b) => b.s - a.s).slice(0, 3); return qb; };
    const show = () => {
      const db = el.querySelectorAll('[data-db] i'), hi = new Set(hits.map(h => h.c.id));
      db.forEach((d, i) => { d.className = mode !== 'r' ? '' : sweep >= 0 ? (i <= sweep ? 's' : '') : hi.has(d.dataset.id) ? 'h' : ''; });
      if (mode === 'g') { $('[data-res]').innerHTML = `<div class="hgg-hit"><b>찾아보지 않고 답하려면</b><span>이 사실들을 모두 파라미터 안에 외워 둬야 해요. 새 소식이 생기면 다시 학습해야 하고, 무엇을 보고 답했는지도 보여 줄 수 없어요. Gopher는 2,800억 개 파라미터로 이 길을 갔어요.</span></div>`; return; }
      if (sweep >= 0) { $('[data-res]').innerHTML = '<div class="hgg-hit"><span>데이터베이스를 훑는 중… <span class="hgg-dots"><i></i><i></i><i></i></span></span></div>'; return; }
      const qb = bg(q), mx = hits.length ? hits[0].s : 1;
      $('[data-res]').innerHTML = hits.length ? hits.map((h, k) => `<div class="hgg-hit"><a href="#n-${h.c.id}">${h.c.id.replace('-', '.')} · 이웃 ${k + 1}</a><span>${mark(h.c.t, qb)}</span><div class="hgg-meter" aria-hidden="true"><i style="width:${(h.s / mx * 100).toFixed(0)}%"></i></div></div>`).join('') + '<p class="small" style="margin:0">모델은 이 이웃 문장들을 함께 읽고 답을 써요. 칠해진 글자가 질문과 겹친 부분이에요.</p>' : '<div class="hgg-hit"><span>겹치는 문장을 찾지 못했어요. 다른 낱말로 물어보세요.</span></div>';
    };
    const tk = ticker(el, api, dt => { acc += dt; sweep = Math.floor(acc / 0.6 * ids.length); if (sweep >= ids.length) { sweep = -1; show(); return false; } show(); });
    const go = () => { search(); if (mode !== 'r' || still()) { sweep = -1; show(); return; } acc = 0; sweep = 0; tk.start(); };
    onSeg(el, 'md', v => { mode = v; tk.stop(); sweep = -1; go(); });
    $('[data-qs]').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; q = QS[+b.dataset.q]; el.querySelectorAll('[data-q]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); $('[data-in]').value = ''; go(); });
    const ask = () => { const v = $('[data-in]').value.trim(); if (!v) return; q = v; el.querySelectorAll('[data-q]').forEach(o => o.setAttribute('aria-pressed', 'false')); go(); };
    $('[data-go]').addEventListener('click', ask); $('[data-in]').addEventListener('keydown', e => { if (e.key === 'Enter') ask(); });
    go();
  };
  SP['2021-12'].title = '다 외울까, 찾아보며 답할까';
  SP['2021-12'].note = '딥마인드 발표 수치 · 검색은 이 사이트의 사실 문장으로 만든 단순화한 예시';

  /* ======================================================================
     2023-04 · Italy's Garante vs ChatGPT (month data: TechCrunch 2023-04-28, Al Jazeera, Reuters via TimesLIVE 2023-04-13):
     temporary processing ban 2023-03-31; concerns: legal basis for training data under GDPR, no age check for under-13s; deadline
     2023-04-30; OpenAI added privacy notice, age verification, opt-out from data use; service back 2023-04-28; EDPB task force.
     The phone mock-up and the "unlock only when all measures are on" rule are 단순화한 예시.
     ====================================================================== */
  SP['2023-04'] = function (el, x, api) {
    style();
    const MS = ['개인정보 처리 안내문 공개', '나이 확인 (13세 미만 막기)', '내 데이터 학습 사용을 거부하는 장치'];
    const EV = [[0, '가란테, 일시 처리 금지 명령 → OpenAI가 이탈리아 접속 차단'], [13, '보도: 4월 30일까지 요구 사항을 지키면 재개 가능'], [28, 'OpenAI 조치 후 이탈리아에서 서비스 재개']];
    let d = 0, ok = [false, false, false], acc = 0;
    el.innerHTML = `<div class="hgg">
      <div class="hgg-two"><div class="hgg-p" style="display:grid;place-items:center"><div data-ph style="width:min(100%,230px);aspect-ratio:9/15;border-radius:28px;background:var(--ink);padding:12px;display:grid"><div data-sc style="border-radius:18px;background:var(--bg);padding:14px;display:grid;align-content:center;gap:10px;text-align:center;font-size:14px;transition:background .3s"></div></div></div>
        <div class="hgg-col"><div class="hgg-sl"><label for="hgg-it-d">날짜 <span data-dv></span></label><input id="hgg-it-d" type="range" min="0" max="28" step="1" value="0" data-d></div>
          <div class="hgg-ctl"><button class="btn pri" data-pl>날짜 흘려보내기 ▶</button></div>
          <div class="hgg-p" aria-live="polite"><p data-ev></p></div>
          <div class="hgg-p"><h4>당국이 문제 삼은 점</h4><div class="hgg-chipline"><span>학습 데이터의 법적 근거가 불분명 (GDPR)</span><span>13세 미만을 막는 나이 확인이 없음</span></div></div></div></div>
      <h3>OpenAI가 더한 조치를 켜 보기 ${EX}</h3>
      <div class="hgg-tiles" data-ms role="group" aria-label="OpenAI 조치">${MS.map((m, i) => `<button data-m="${i}" aria-pressed="false">${m}</button>`).join('')}</div>
      <div class="hgg-stats"><div><b>약 4주</b><span>차단 기간 (3/31 ~ 4/28)</span></div><div><b>13세</b><span>나이 확인으로 막아야 할 기준</span></div><div><b>EDPB</b><span>유럽 감독기구 협의체가 ChatGPT 전담팀 구성</span></div></div>
      <p class="hgg-src">날짜·문제 삼은 점·OpenAI의 조치: TechCrunch(2023-04-28), Al Jazeera(2023-04-28), Reuters 보도(2023-04-13) 등 이 달의 출처. 휴대폰 화면과 ‘조치를 모두 켜야 열린다’는 규칙은 흐름을 보여 주는 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const paint = () => {
      const dt = new Date(2023, 2, 31 + d), all = ok.every(Boolean), open = d >= 28 && all, left = MS.filter((_, i) => !ok[i]);
      $('[data-dv]').textContent = `${dt.getMonth() + 1}월 ${dt.getDate()}일 (차단 ${d}일째)`; $('[data-d]').setAttribute('aria-valuetext', `${dt.getMonth() + 1}월 ${dt.getDate()}일`);
      const ev = EV.filter(e => e[0] <= d).pop();
      $('[data-ev]').innerHTML = `<b>${ev[1]}</b>` + (d >= 28 && !all ? `<br>하지만 아직 빠진 조치가 있어요: ${left.join(', ')}. 실제로는 이 조치들을 더한 뒤에 다시 열렸어요.` : d < 28 && all ? '<br>조치는 갖췄어요. 날짜를 4월 28일까지 옮겨 보세요.' : '');
      $('[data-sc]').style.background = open ? 'var(--bg)' : 'var(--bg3)';
      $('[data-sc]').innerHTML = open ? `<b style="font-size:16px">ChatGPT</b><div style="justify-self:end;background:var(--ink);color:var(--bg);padding:6px 10px;border-radius:12px 12px 4px 12px">Ciao!</div><div style="justify-self:start;background:var(--bg3);padding:6px 10px;border-radius:12px 12px 12px 4px;text-align:left">다시 만나서 반가워요.</div><span class="small">${ok.filter(Boolean).length}가지 조치 적용</span>`
        : `<b style="font-size:16px">접속할 수 없어요</b><span class="small">이탈리아에서는 지금 ChatGPT를 쓸 수 없습니다.</span><div class="hgg-meter" aria-hidden="true"><i style="width:${(d / 28 * 100).toFixed(0)}%"></i></div><span class="small">조치 ${ok.filter(Boolean).length} / 3</span>`;
      $('[data-ph]').setAttribute('aria-label', open ? 'ChatGPT가 다시 열린 화면' : '접속이 막힌 화면'); $('[data-ph]').setAttribute('role', 'img');
    };
    const tk = ticker(el, api, dt => { acc += dt; if (acc < 0.12) return; acc = 0; d = Math.min(28, d + 1); $('[data-d]').value = d; paint(); if (d >= 28) return false; });
    $('[data-d]').addEventListener('input', e => { d = +e.target.value; tk.stop(); paint(); });
    $('[data-pl]').addEventListener('click', () => { if (d >= 28) d = 0; if (still()) { d = 28; $('[data-d]').value = d; paint(); return; } acc = 0; tk.start(); });
    $('[data-ms]').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; const i = +b.dataset.m; ok[i] = !ok[i]; b.setAttribute('aria-pressed', String(ok[i])); paint(); });
    paint();
  };
  SP['2023-04'].title = '막혔다가 다시 열리기까지 4주';
  SP['2023-04'].note = '언론 보도 기반 · 조치 켜기 규칙은 단순화한 예시';
})();
