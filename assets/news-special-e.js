/* special scenes (e) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2017-01 sparse MoE gate · 2022-05 Gato tokens · 2022-08 Stable Diffusion denoising · 2022-09 Whisper spectrogram→text ·
   2022-10 chip export rule checker · 2023-10 training-compute threshold · 2024-08 EU AI Act risk sorter · 2024-10 Nobel (Hopfield + AlphaFold) ·
   2026-05 unit distances on a lattice · 2026-08 Korean foundation model scoring.
   Facts come from the month object (x) or from the primary sources named in each scene's caption and header comment.
   Hand-made parts are tagged "단순화한 예시". Korean UI, 390px, keyboard reachable, prefers-reduced-motion, loops stop with the element. */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const has3D = () => !!(window.THREE && window.HG3D && HG3D.ok && HG3D.ok());
  const EX = '<span class="hge-ex">단순화한 예시</span>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ko = (v, d = 1) => (+v).toLocaleString('ko-KR', { maximumFractionDigits: d });
  const CSS = `
.hge{display:grid;gap:14px}
.hge h3{font-size:18px;margin:6px 0 0}
.hge h4{font-size:16px;margin:0 0 8px;line-height:1.35}
.hge-p{background:var(--bg);border-radius:14px;padding:14px 16px}
.hge-p p{margin:0;font-size:15px}
.hge-p p+p{margin-top:8px}
.hge-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hge .seg{flex-wrap:wrap;max-width:100%}
.hge-two{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:14px;align-items:start}
.hge-col{display:grid;gap:12px;align-content:start}
.hge-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hge-ex{display:inline-block;font-size:12px;font-weight:600;padding:1px 8px;border-radius:999px;background:var(--bg3);color:var(--ink2);margin-left:6px;vertical-align:2px;white-space:nowrap}
.hge [hidden]{display:none!important}
.hge-sl{display:grid;gap:2px}
.hge-sl label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}
.hge-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hge input[type=range]{width:100%;accent-color:var(--blue);min-height:32px;margin:0}
.hge-big{font-size:32px;font-weight:700;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums}
.hge-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hge-svg{display:block;width:100%;height:auto}
.hge-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px}
.hge-stats div{background:var(--bg);border-radius:12px;padding:10px 12px}
.hge-stats b{display:block;font-size:21px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.25}
.hge-stats span{font-size:13px;color:var(--ink2)}
.hge-chips{display:flex;flex-wrap:wrap;gap:6px}
.hge .hge-chips button{min-height:40px;padding:0 12px;font-size:14px;font-weight:500;background:var(--bg)}
.hge-bars{display:grid;gap:8px}
.hge-bar{display:grid;grid-template-columns:9em minmax(0,1fr) 4.4em;gap:10px;align-items:center;font-size:14px}
.hge-bar>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hge-bar .t{position:relative;height:16px;border-radius:8px;background:var(--bg3)}
.hge-bar .t i{display:block;height:100%;border-radius:8px;background:var(--ink2);transition:width .5s cubic-bezier(.2,.8,.2,1)}
.hge-bar.hi .t i{background:var(--blue)}
.hge-bar.y .t i{background:var(--yel)}
.hge-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hge-moe{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.hge-moe div{background:var(--bg);border-radius:12px;padding:8px 6px;text-align:center;font-size:12px;line-height:1.3;transition:background .3s,color .3s}
.hge-moe div b{display:block;font-size:13px}
.hge-moe div i{display:block;height:4px;border-radius:2px;margin:5px auto 0;background:var(--bg3);overflow:hidden}
.hge-moe div i s{display:block;height:100%;background:var(--ink2)}
.hge-moe div.on{background:var(--ink);color:var(--bg)}
.hge-moe div.on i{background:color-mix(in srgb,var(--bg) 30%,transparent)}.hge-moe div.on i s{background:var(--yel)}
.hge-tks{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:5.5em;align-content:flex-start}
.hge-tks span{min-width:26px;padding:3px 7px;border-radius:7px;font:600 12.5px/1.4 var(--mono);text-align:center}.hge-tks span:last-child{animation:hgePop .3s both}
.hge-tks .txt{background:var(--bg3)}
.hge-tks .img{background:color-mix(in srgb,var(--blue) 22%,var(--bg))}
.hge-tks .dis{background:var(--ink2);color:var(--bg)}
.hge-tks .con{background:color-mix(in srgb,var(--yel) 55%,var(--bg))}
.hge-tks .sep{background:none;color:var(--ink2)}
.hge-tks .out{background:var(--ink);color:var(--bg)}
.hge-leg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:6px;font-size:13px}
.hge-leg div{display:flex;gap:8px;align-items:flex-start;background:var(--bg);border-radius:10px;padding:8px 10px}
.hge-leg i{flex:0 0 14px;height:14px;border-radius:4px;margin-top:3px}
.hge-cv{display:block;width:100%;height:auto;border-radius:12px;background:var(--bg3);image-rendering:auto}
.hge-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.hge-pair figure{margin:0;display:grid;gap:6px}
.hge-pair figcaption{font-size:13px;color:var(--ink2)}
.hge-spec{position:relative;border-radius:12px;overflow:hidden;background:var(--bg3)}
.hge-spec canvas{display:block;width:100%;height:150px}
.hge-spec+.ax{font-size:13px;color:var(--ink2);margin:-6px 0 0}
.hge-out{display:flex;flex-wrap:wrap;gap:5px;min-height:3em;align-items:center}
.hge-out span{padding:4px 9px;border-radius:8px;background:var(--bg3);font-size:15px}.hge-out span:last-child{animation:hgePop .3s both}
.hge-out span.sp{font:600 12px var(--mono);background:var(--ink);color:var(--bg)}
.hge-out span.cur{background:var(--blueb);color:#fff}
.hge-stack{display:flex;height:26px;border-radius:9px;overflow:hidden;background:var(--bg3)}
.hge-stack i{display:block;height:100%}
.hge-card{background:var(--bg);border-radius:16px;padding:16px;display:grid;gap:6px;min-height:7.2em;animation:hgePop .35s both}
.hge-card b{font-size:19px;line-height:1.35}
.hge-tiers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.hge .hge-tiers button{display:grid;justify-items:start;text-align:left;gap:0;height:auto;min-height:56px;padding:8px 14px;border-radius:14px;background:var(--bg);font-size:15px;line-height:1.35}
.hge .hge-tiers button small{font-size:12px;font-weight:400;color:var(--ink2)}
.hge-res{font-size:15px}
.hge-res b.ok{color:var(--ok)}.hge-res b.no{color:var(--cor)}
.hge-hop{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px;max-width:300px;width:100%;aspect-ratio:1;outline-offset:4px}
.hge .hge-hop button{min-height:0;height:auto;padding:0;border:0;border-radius:4px;aspect-ratio:1;background:var(--bg3);transition:background .15s}
.hge .hge-hop button.on{background:var(--ink)}
.hge .hge-hop button.fl{background:var(--blue)}
.hge .hge-hop button:focus-visible{outline:3px solid var(--yel);outline-offset:1px}
.hge-meter{height:10px;border-radius:5px;background:var(--bg3);overflow:hidden}
.hge-meter i{display:block;height:100%;background:var(--blue);border-radius:5px;transition:width .2s}
.hge-stage{position:relative;border-radius:16px;overflow:hidden;background:var(--bg);height:clamp(250px,40vw,340px);touch-action:pan-y}
.hge-stage>svg,.hge-stage canvas{position:absolute;inset:0;width:100%;height:100%}
.hge-stage canvas{cursor:grab}
.hge-stage .cap{position:absolute;left:12px;bottom:10px;z-index:1;font-size:13px;color:var(--ink2);pointer-events:none}
.hge-seq{font:600 13px/1.6 var(--mono);letter-spacing:.08em;overflow-wrap:anywhere;color:var(--ink2)}
@keyframes hgePop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(max-width:760px){.hge-two{grid-template-columns:minmax(0,1fr)}.hge-big{font-size:27px}}
@media(max-width:520px){.hge .seg{border-radius:18px}.hge .seg button{padding:0 10px;font-size:14px}.hge-bar{grid-template-columns:6.6em minmax(0,1fr) 3.8em;font-size:13px}.hge-tiers{grid-template-columns:minmax(0,1fr)}.hge-spec canvas{height:120px}}
@media(prefers-reduced-motion:reduce){.hge *{animation:none!important;transition:none!important}}`;
  const style = () => { if (document.getElementById('hge-css')) return; const s = document.createElement('style'); s.id = 'hge-css'; s.textContent = CSS; document.head.appendChild(s); };
  /* rAF loop tied to the element's life; fn(dt) returning false stops it */
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const pressAll = (root, sel, test) => root.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', String(!!test(b))));
  const bars = (rows, max, fmtv) => rows.map(r => `<div class="hge-bar${r.hi ? ' hi' : ''}${r.y ? ' y' : ''}"><span title="${r.n}">${r.n}</span><span class="t"><i style="width:${clamp(r.v / max * 100, 0, 100).toFixed(1)}%"></i></span><b>${fmtv ? fmtv(r.v) : ko(r.v)}</b></div>`).join('');
  /* resolve a CSS colour (vars, light-dark) to [r,g,b] */
  const rgb = (el, v) => { const s = document.createElement('span'); s.style.cssText = 'display:none;color:' + v; el.appendChild(s); const c = getComputedStyle(s).color; s.remove(); const m = c.match(/[\d.]+/g) || [0, 0, 0]; const k = /color\(srgb/.test(c) ? 255 : 1; return m.slice(0, 3).map(n => +n * k); };
  const sci = v => { const e = Math.floor(Math.log10(v)), m = v / 10 ** e; return `${m.toFixed(m < 9.95 ? 1 : 0)} × 10<sup>${e}</sup>`; };
  const hash = s => { const x = Math.sin(s * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const visible = (box, api) => { const o = { v: true }; if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { o.v = es[0].isIntersecting; }); io.observe(box); api.cleanup(() => io.disconnect()); } return o; };

  /* ======================================================================
     2017-01 · Sparsely-gated Mixture of Experts (Shazeer et al., arXiv 1701.06538).
     Paper: trainable gating picks a few experts per input (noisy top-k); it notes the gate "tends to converge to a state where it always
     produces large weights for the same few experts" (self-reinforcing) and adds importance/load losses to balance. 137B, thousands of experts:
     month data. 16 experts, 8 words, gate scores and the balance dynamics are 단순화한 예시.
     ====================================================================== */
  const MOE_TOK = [{ w: '축구', t: 0 }, { w: '골', t: 0 }, { w: '김치', t: 1 }, { w: '굽다', t: 1 }, { w: '함수', t: 2 }, { w: '변수', t: 2 }, { w: '비', t: 3 }, { w: '구름', t: 3 }];
  const MOE_AFF = [[1, 5, 9], [2, 6, 13], [3, 10, 14], [0, 7, 11]];
  const moeLogit = (ti, e) => { const a = MOE_AFF[MOE_TOK[ti].t], k = a.indexOf(e); return (k >= 0 ? 2.4 - k * 0.55 : 0) + (hash(ti * 31 + e * 7 + 1) - 0.5) * 1.6; };
  SP['2017-01'] = function (el, x, api) {
    style(); const esc = api.esc;
    let tok = 0, k = 2, bal = true, bias = Array(16).fill(0), use = Array(16).fill(0), fed = 0, goal = 0;
    el.innerHTML = `<div class="hge">
      <div class="hge-p"><h4>단어 하나를 고르면, 게이트가 전문가 몇 명만 깨워요 ${EX}</h4>
        <div class="hge-chips" role="group" aria-label="들어오는 단어">${MOE_TOK.map((t, i) => `<button data-t="${i}" aria-pressed="${i === 0}">${esc(t.w)}</button>`).join('')}</div></div>
      <div class="hge-two"><div class="hge-moe" data-grid aria-live="polite"></div>
        <div class="hge-col"><div class="hge-sl"><label for="hge-mk">한 번에 깨울 전문가 수 k <span data-kv></span></label><input id="hge-mk" type="range" min="1" max="4" step="1" value="2" data-k></div>
          <div class="hge-stats" data-st></div><p class="small" style="margin:0" data-msg></p></div></div>
      <h3>단어를 계속 흘려보내면: 일이 고르게 나뉠까?</h3>
      <div class="hge-ctl"><div class="seg" role="group" aria-label="균형 장치"><button data-b="1" aria-pressed="true">균형 손실 켬</button><button data-b="0" aria-pressed="false">균형 손실 끔</button></div><button class="btn pri" data-run>▶ 단어 300개 흘려보내기</button><button data-rs>비우기</button></div>
      <div class="hge-p"><svg class="hge-svg" viewBox="0 0 320 112" data-hist role="img" aria-label="전문가별로 맡은 단어 수"></svg><p class="small" style="margin-top:6px" data-hm></p></div>
      <div class="hge-stats"><div><b>1,370억</b><span>MoE 층 하나의 최대 파라미터</span></div><div><b>수천 명</b><span>전문가 수 · 입력마다 몇 명만 계산</span></div><div><b>1,000배+</b><span>계산을 크게 늘리지 않고 키운 용량 (논문 주장)</span></div></div>
      <p class="hge-src">단어·전문가 16명·점수·쏠림 움직임은 단순화한 예시예요. 실제 전문가는 ‘스포츠 담당’처럼 사람이 붙인 이름이 없어요. 게이트가 몇 명만 고르는 방식, 같은 전문가만 계속 뽑히는 쏠림이 스스로 강해진다는 관찰, 이를 막는 균형 손실은 Shazeer 외, “Outrageously Large Neural Networks”(arXiv 1701.06538, 2017-01-23)에서 가져왔어요.</p></div>`;
    const $ = s => el.querySelector(s);
    const gate = (ti, withBias) => { const lg = [...Array(16)].map((_, e) => moeLogit(ti, e) + (withBias ? bias[e] : 0)); const top = lg.map((_, e) => e).sort((a, b) => lg[b] - lg[a]).slice(0, k); const ex = top.map(e => Math.exp(lg[e] - lg[top[0]])), s = ex.reduce((a, b) => a + b, 0); return { lg, top, w: ex.map(v => v / s) }; };
    const one = () => {
      const g = gate(tok, false), mx = Math.max(...g.lg), mn = Math.min(...g.lg);
      $('[data-grid]').innerHTML = g.lg.map((v, e) => { const i = g.top.indexOf(e); return `<div class="${i >= 0 ? 'on' : ''}"><b>전문가 ${e + 1}</b>${i >= 0 ? Math.round(g.w[i] * 100) + '% 섞음' : '쉼'}<i><s style="width:${((v - mn) / (mx - mn || 1) * 100).toFixed(0)}%"></s></i></div>`; }).join('');
      $('[data-kv]').textContent = `${k}명 / 16명`; $('[data-k]').setAttribute('aria-valuetext', `${k}명`);
      $('[data-st]').innerHTML = `<div><b>${k} / 16</b><span>계산한 전문가</span></div><div><b>${Math.round(k / 16 * 100)}%</b><span>이 층에서 실제로 한 계산</span></div><div><b>100%</b><span>보관하는 파라미터 (모두 그대로)</span></div>`;
      $('[data-msg]').textContent = `‘${MOE_TOK[tok].w}’에는 전문가 ${g.top.map(e => e + 1).join('·')}번이 깨어나 답을 점수만큼 섞어요. 막대는 게이트 점수예요. 나머지는 이 단어 동안 쉬어요.`;
    };
    const hist = () => {
      const mx = Math.max(1, ...use), tot = use.reduce((a, b) => a + b, 0), share = tot ? Math.max(...use) / tot : 0, busy = use.filter(v => v > 0).length;
      $('[data-hist]').innerHTML = use.map((v, e) => { const h = v / mx * 84, xx = 6 + e * 19.5; return `<rect x="${xx}" y="${90 - h}" width="15" height="${Math.max(1, h)}" rx="3" fill="${v === Math.max(...use) && v ? 'var(--blue)' : 'var(--ink2)'}" opacity="${v ? 1 : .3}"/><text x="${xx + 7.5}" y="106" text-anchor="middle" font-size="9" fill="var(--ink2)">${e + 1}</text>`; }).join('');
      $('[data-hm]').textContent = !tot ? '막대는 전문가마다 맡은 단어 수예요. 흘려보내기를 눌러 보세요.' : `단어 ${fed}개 · 일한 전문가 ${busy}명 · 가장 바쁜 전문가가 맡은 몫 ${Math.round(share * 100)}% (고르면 ${Math.round(k / 16 * 100)}%쯤). ` + (bal ? '균형 손실이 한가한 전문가를 끌어올려 일이 고르게 나뉘어요.' : '한번 많이 뽑힌 전문가가 더 많이 배우고, 그래서 또 뽑혀요. 나머지 전문가는 거의 놀아요.');
    };
    const feed = () => {
      const ti = Math.floor(Math.random() * MOE_TOK.length), g = gate(ti, true); g.top.forEach(e => use[e]++); fed++;
      if (bal) { const mean = fed * k / 16; for (let e = 0; e < 16; e++) bias[e] = clamp(-1.4 * (use[e] / Math.max(1, mean) - 1), -3, 3); }
      else g.top.forEach(e => { bias[e] = Math.min(6, bias[e] + 0.05); });
    };
    const tk = ticker(el, api, () => { for (let i = 0; i < 4 && fed < goal; i++) feed(); hist(); if (fed >= goal) { $('[data-run]').disabled = false; return false; } });
    const reset = () => { tk.stop(); bias = Array(16).fill(0); use = Array(16).fill(0); fed = 0; goal = 0; $('[data-run]').disabled = false; hist(); };
    el.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { tok = +b.dataset.t; pressAll(el, '[data-t]', o => o === b); one(); }));
    $('[data-k]').addEventListener('input', e => { k = +e.target.value; one(); reset(); });
    el.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => { bal = b.dataset.b === '1'; pressAll(el, '[data-b]', o => o === b); reset(); }));
    $('[data-rs]').addEventListener('click', reset);
    $('[data-run]').addEventListener('click', () => { reset(); goal = 300; if (still()) { while (fed < goal) feed(); hist(); return; } $('[data-run]').disabled = true; tk.start(); });
    one(); hist();
  };
  SP['2017-01'].title = '전문가는 수천 명, 일하는 건 몇 명';
  SP['2017-01'].note = 'MoE 논문 설명 · 단어와 점수는 단순화한 예시';

  /* ======================================================================
     2022-05 · Gato (Reed et al., arXiv 2205.06175): everything becomes tokens for one 1.2B decoder.
     Paper: text = SentencePiece 32,000 subwords [0,32000); images = non-overlapping 16×16 patches; discrete values [0,1024);
     continuous values mu-law (F(x)=sgn(x)·log(|x|μ+1)/log(Mμ+1), μ=100, M=256) → 1024 uniform bins → shifted to [32000,33024);
     timestep = observation tokens, separator, action tokens; context 1024 tokens; 450+ of 604 tasks above 50% expert score.
     Token sequences per task (counts, words, ids) are 단순화한 예시.
     ====================================================================== */
  const GI = n => Array(n).fill(['img', '▦']);
  const GATO = [
    { n: '아타리 게임', s: [...GI(8), ['sep', '|'], ['dis', '3'], ...GI(8), ['sep', '|'], ['dis', '3'], ...GI(8), ['sep', '|'], ['dis', '0', 1]], m: '게임 화면을 16×16 패치로 자르고, 누른 버튼은 0–1,023 사이 정수 하나로 적어요. 다음 버튼 토큰을 맞히는 것이 곧 게임을 하는 것이에요.' },
    { n: '그림 설명', s: [...GI(12), ['txt', '고양이'], ['txt', '가'], ['txt', ' 소파', 1], ['txt', ' 위에', 1], ['txt', ' 누워', 1], ['txt', ' 있다', 1]], m: '사진 패치 뒤에 이어질 글 토큰을 하나씩 예측해요. 언어 모델이 다음 단어를 맞히는 것과 같은 일이에요.' },
    { n: '대화', s: [['txt', '오늘'], ['txt', ' 날씨'], ['txt', ' 어때'], ['txt', '?'], ['txt', ' 맑', 1], ['txt', '고', 1], ['txt', ' 따뜻', 1], ['txt', '해요', 1]], m: '글만 있는 대화도 똑같은 줄 위에 놓여요. 같은 가중치가 대답 토큰을 고르죠.' },
    { n: '로봇 팔 블록 쌓기', s: [...GI(6), ['con', '32611'], ['con', '32508'], ['con', '32377'], ['sep', '|'], ['con', '32530', 1], ['con', '32466', 1], ...GI(6), ['con', '32640'], ['con', '32501'], ['con', '32372'], ['sep', '|'], ['con', '32544', 1], ['con', '32470', 1]], m: '카메라 패치와 관절 값(연속값) 다음에 움직일 양을 토큰으로 예측해요. 연속값은 아래 슬라이더처럼 32,000번대 토큰이 돼요.' }];
  const GLEG = [['txt', '글 토큰', '0–31,999 (낱말 조각 32,000개)'], ['img', '그림 패치', '16×16 픽셀 조각, 순서대로'], ['dis', '이산값', '버튼 같은 정수 0–1,023'], ['con', '연속값', 'μ-law → 1,024칸 → 32,000–33,023'], ['out', '모델이 예측할 자리', '행동 또는 다음 글']];
  const muF = v => Math.sign(v) * Math.log(Math.abs(v) * 100 + 1) / Math.log(256 * 100 + 1);
  const muInv = y => Math.sign(y) * (Math.pow(256 * 100 + 1, Math.abs(y)) - 1) / 100;
  SP['2022-05'] = function (el, x, api) {
    style(); const esc = api.esc;
    let task = 0, shown = 0, acc = 0, val = 0.8;
    el.innerHTML = `<div class="hge">
      <div class="hge-ctl"><div class="seg" role="group" aria-label="과제 고르기">${GATO.map((g, i) => `<button data-g="${i}" aria-pressed="${i === 0}">${g.n}</button>`).join('')}</div></div>
      <div class="hge-p"><h4>모두 한 줄의 토큰이 되어, 같은 1.2B 모델로 ${EX}</h4><div class="hge-tks" data-tks aria-live="polite"></div>
        <p class="small" style="margin-top:10px" data-gm></p><div class="hge-meter" style="margin-top:10px" aria-hidden="true"><i data-ctx></i></div><p class="small" style="margin-top:4px" data-ctxm></p></div>
      <div class="hge-leg">${GLEG.map(([c, a, b]) => `<div><i class="${c}" style="background:${{ txt: 'var(--bg3)', img: 'color-mix(in srgb,var(--blue) 22%,var(--bg))', dis: 'var(--ink2)', con: 'color-mix(in srgb,var(--yel) 55%,var(--bg))', out: 'var(--ink)' }[c]}"></i><span><b>${a}</b><br>${b}</span></div>`).join('')}</div>
      <h3>로봇 관절 값은 어떻게 토큰이 될까</h3>
      <div class="hge-two"><div class="hge-p"><svg class="hge-svg" viewBox="0 0 320 150" data-mu role="img" aria-label="μ-law 곡선"></svg></div>
        <div class="hge-col"><div class="hge-sl"><label for="hge-gv">관절 값 <span data-vv></span></label><input id="hge-gv" type="range" min="-60" max="60" step="0.1" value="0.8" data-v></div>
          <div class="hge-big" data-tok></div><p class="small" style="margin:0" data-mm></p></div></div>
      <div class="hge-stats"><div><b>604개</b><span>하나의 가중치로 배운 과제</span></div><div><b>450개+</b><span>전문가 점수의 50%를 넘은 과제</span></div><div><b>1.2B</b><span>로봇 실시간 제어를 위해 작게</span></div><div><b>1,024</b><span>한 번에 보는 토큰 수(문맥)</span></div></div>
      <p class="hge-src">과제별 토큰 줄(개수·낱말·번호)은 단순화한 예시예요. 토큰 범위, 16×16 패치, μ-law 식(μ=100, M=256)과 1,024칸, 관찰→구분자→행동 순서, 문맥 1,024토큰, 604·450개는 Reed 외, “A Generalist Agent”(arXiv 2205.06175, 2022-05-12) 본문과 부록 B에서 가져왔어요.</p></div>`;
    const $ = s => el.querySelector(s);
    const drawT = () => {
      const g = GATO[task];
      $('[data-tks]').innerHTML = g.s.slice(0, shown).map(([c, t, o]) => `<span class="${o ? 'out' : c}" title="${c}">${esc(t)}</span>`).join('');
      $('[data-gm]').textContent = g.m;
      $('[data-ctx]').style.width = clamp(shown / g.s.length * 100, 0, 100) + '%';
      $('[data-ctxm]').textContent = `이 예시 줄 ${shown} / ${g.s.length}토큰. 실제로는 한 번에 최대 1,024토큰까지 보며, 이전 시점들이 줄줄이 이어져요.`;
    };
    const drawMu = () => {
      const W = 320, H = 150, L = 34, R = 10, T = 10, B = 26, sx = v => L + (v + 60) / 120 * (W - L - R), sy = y => T + (1 - (y + 1) / 2) * (H - T - B);
      let p = ''; for (let i = 0; i <= 120; i++) { const v = -60 + i; p += `${i ? 'L' : 'M'}${sx(v).toFixed(1)} ${sy(muF(v)).toFixed(1)}`; }
      const f = muF(val), bin = Math.min(1023, Math.floor((f + 1) / 2 * 1024));
      let o = `<line x1="${L}" x2="${W - R}" y1="${sy(0)}" y2="${sy(0)}" stroke="var(--line)"/><line x1="${sx(0)}" x2="${sx(0)}" y1="${T}" y2="${H - B}" stroke="var(--line)"/>`;
      for (let b = 0; b <= 1024; b += 64) { const y = sy(b / 512 - 1); o += `<line x1="${L - 4}" x2="${L}" y1="${y}" y2="${y}" stroke="var(--ink2)"/>`; }
      o += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="2.5"/><line x1="${sx(val)}" x2="${sx(val)}" y1="${sy(f)}" y2="${H - B}" stroke="var(--ink2)" stroke-dasharray="3 3"/><line x1="${L}" x2="${sx(val)}" y1="${sy(f)}" y2="${sy(f)}" stroke="var(--ink2)" stroke-dasharray="3 3"/><circle cx="${sx(val)}" cy="${sy(f)}" r="5.5" fill="var(--yel)" stroke="var(--ink)" stroke-width="1.5"/>`;
      o += `<text x="${L}" y="${H - 8}" font-size="11" fill="var(--ink2)">−60</text><text x="${W - R}" y="${H - 8}" font-size="11" text-anchor="end" fill="var(--ink2)">+60</text><text x="${sx(0)}" y="${H - 8}" font-size="11" text-anchor="middle" fill="var(--ink2)">0 · 원래 값</text><text x="${L - 6}" y="${T + 8}" font-size="11" text-anchor="end" fill="var(--ink2)">+1</text><text x="${L - 6}" y="${H - B}" font-size="11" text-anchor="end" fill="var(--ink2)">−1</text>`;
      $('[data-mu]').innerHTML = o;
      const lo = muInv(bin / 512 - 1), hi = muInv((bin + 1) / 512 - 1);
      $('[data-vv]').textContent = ko(val, 1); $('[data-v]').setAttribute('aria-valuetext', ko(val, 1));
      $('[data-tok]').innerHTML = `토큰 ${(32000 + bin).toLocaleString('ko-KR')}<small>칸 ${bin} / 1,023</small>`;
      $('[data-mm]').textContent = `μ-law로 ${f.toFixed(3)}이 되고, 1,024칸 중 ${bin}번 칸에 들어가요. 이 칸이 덮는 원래 값은 약 ${lo.toFixed(Math.abs(lo) < 1 ? 3 : 2)} ~ ${hi.toFixed(Math.abs(hi) < 1 ? 3 : 2)}이에요. 0 근처는 촘촘하게, 큰 값은 성기게 나눠 작은 움직임을 정밀하게 적어요.`;
    };
    const tk = ticker(el, api, dt => { acc += dt; if (acc > 0.09) { acc = 0; shown++; drawT(); } if (shown >= GATO[task].s.length) return false; });
    const play = () => { tk.stop(); if (still()) { shown = GATO[task].s.length; drawT(); return; } shown = 0; acc = 0; drawT(); tk.start(); };
    el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { task = +b.dataset.g; pressAll(el, '[data-g]', o => o === b); play(); }));
    $('[data-v]').addEventListener('input', e => { val = +e.target.value; drawMu(); });
    drawMu(); play();
  };
  SP['2022-05'].title = '게임도, 그림도, 로봇 팔도 토큰 한 줄로';
  SP['2022-05'].note = 'Gato 논문 수치 · 토큰 줄은 단순화한 예시';

  /* ======================================================================
     2022-08 · Stable Diffusion: from noise to picture, step by step.
     Facts: Stability AI release post (2022-08-22): 6.9 GB VRAM at release; model card (CompVis/stable-diffusion-v1-4): 512×512,
     autoencoder factor 8, latents H/8×W/8×4, text encoder ViT-L/14 (CLIP). Month data: ~1,000 researchers, 138 days after DALL·E 2.
     The pictures are drawn by code and "denoised" by mixing the known picture with noise (x_t = √ā·x0 + √(1−ā)·ε): 단순화한 예시.
     ====================================================================== */
  const SDN = 96;
  const SD_SC = [
    { n: '노을 진 산과 호수', f: (u, v) => { const sky = [0.98 - v * 0.5, 0.55 - v * 0.25, 0.35 + v * 0.35]; let c = sky; const sd = Math.hypot(u - 0.66, v - 0.38); if (sd < 0.09) c = [1, 0.86, 0.55]; const m = 0.55 - 0.13 * Math.sin(u * 7) - 0.07 * Math.sin(u * 15 + 1); if (v > m) c = [0.25 + u * 0.1, 0.18, 0.32]; if (v > 0.68) { const r = 1.36 - v; c = r < m && Math.abs(Math.sin(v * 90)) > 0.3 ? [0.3, 0.2, 0.36] : [0.55 - (v - 0.68) * 0.6, 0.38, 0.55]; if (Math.hypot(u - 0.66, (1.36 - v) - 0.38) < 0.08 && Math.sin(v * 70) > 0) c = [1, 0.8, 0.5]; } return c; } },
    { n: '밤바다의 등대', f: (u, v) => { let c = [0.05 + v * 0.1, 0.08 + v * 0.12, 0.25 + v * 0.2]; if (hash(Math.floor(u * 60) * 97 + Math.floor(v * 60)) > 0.985 && v < 0.6) c = [0.95, 0.95, 0.85]; const beam = v > 0.16 && v < 0.34 && Math.abs((v - 0.25) - (u - 0.62) * 0.12) < 0.03 + Math.abs(u - 0.62) * 0.12 && u < 0.62; if (beam) c = c.map((q, i) => q + [0.5, 0.45, 0.2][i]); if (v > 0.68) c = [0.04, 0.12 + Math.sin(u * 40 + v * 30) * 0.03, 0.3]; if (u > 0.58 && u < 0.66 && v > 0.25 && v < 0.72) c = Math.floor(v * 18) % 2 ? [0.92, 0.92, 0.9] : [0.82, 0.18, 0.18]; if (u > 0.57 && u < 0.67 && v > 0.19 && v < 0.26) c = [1, 0.9, 0.5]; if (v > 0.7 && u > 0.46 && u < 0.8 && v < 0.78) c = [0.18, 0.2, 0.22]; return c; } },
    { n: '들판 위 빨간 풍선', f: (u, v) => { let c = [0.45 + v * 0.3, 0.7 + v * 0.15, 0.95]; const cl = Math.hypot((u - 0.22) * 1.3, v - 0.2) < 0.08 || Math.hypot((u - 0.3) * 1.3, v - 0.18) < 0.09; if (cl) c = [0.98, 0.98, 1]; const hill = 0.7 - 0.08 * Math.sin(u * 4 + 0.5); if (v > hill) c = [0.3, 0.62 - (v - hill) * 0.4, 0.25]; if (Math.abs(u - 0.6 - Math.sin(v * 14) * 0.012) < 0.006 && v > 0.48 && v < 0.82) c = [0.25, 0.25, 0.25]; const b = Math.hypot((u - 0.6) / 0.85, v - 0.36); if (b < 0.12) c = [0.88 - b * 1.5, 0.15, 0.17]; if (Math.hypot(u - 0.56, v - 0.31) < 0.025) c = [1, 0.6, 0.6]; return c; } }];
  SP['2022-08'] = function (el, x, api) {
    style();
    let sc = 0, step = 0, seed = 1, playing = false;
    el.innerHTML = `<div class="hge">
      <div class="hge-ctl"><span class="small" style="font-weight:600">프롬프트</span><div class="hge-chips" role="group" aria-label="프롬프트 고르기">${SD_SC.map((s, i) => `<button data-s="${i}" aria-pressed="${i === 0}">“${s.n}”</button>`).join('')}</div></div>
      <div class="hge-pair"><figure><canvas class="hge-cv" width="${SDN}" height="${SDN}" data-c0 role="img"></canvas><figcaption>지금 그림 (잡음이 섞인 상태) ${EX}</figcaption></figure>
        <figure><canvas class="hge-cv" width="${SDN}" height="${SDN}" data-c1 role="img" aria-label="모델이 짐작하는 완성본"></canvas><figcaption>이 단계에서 모델이 짐작하는 완성본</figcaption></figure></div>
      <div class="hge-sl"><label for="hge-sd">잡음 걷어내기 단계 <span data-sv></span></label><input id="hge-sd" type="range" min="0" max="50" step="1" value="0" data-st></div>
      <div class="hge-ctl"><button class="btn pri" data-play>▶ 50단계 그리기</button><button data-seed>새 씨앗(잡음) 뽑기</button></div>
      <div class="hge-p"><p data-msg></p></div>
      <div class="hge-stats"><div><b>512×512</b><span>학습한 그림 크기 (v1)</span></div><div><b>64×64×4</b><span>실제로 잡음을 걷는 ‘잠재’ 공간 · 48배 작게</span></div><div><b>6.9GB</b><span>공개 때 필요한 그래픽 메모리</span></div><div><b>약 1,000명</b><span>일반 공개 전 먼저 받은 연구자</span></div></div>
      <p class="hge-src">그림은 코드로 그렸고, 잡음 걷기는 정답 그림과 잡음을 섞는 비율만 바꾼 단순화한 예시예요(실제 모델은 매 단계 잡음을 예측해 빼요). 6.9GB: Stability AI “Stable Diffusion Public Release”(2022-08-22) · 512×512·8배 축소·4채널 잠재: Hugging Face CompVis/stable-diffusion-v1-4 모델 카드.</p></div>`;
    const $ = s => el.querySelector(s), c0 = $('[data-c0]').getContext('2d'), c1 = $('[data-c1]').getContext('2d');
    const img0 = new Float32Array(SDN * SDN * 3), blur = new Float32Array(SDN * SDN * 3), eps = new Float32Array(SDN * SDN * 3);
    const build = () => {
      const f = SD_SC[sc].f; for (let j = 0; j < SDN; j++) for (let i = 0; i < SDN; i++) { const c = f((i + 0.5) / SDN, (j + 0.5) / SDN); for (let k = 0; k < 3; k++) img0[(j * SDN + i) * 3 + k] = clamp(c[k], 0, 1); }
      const R = 10; for (let j = 0; j < SDN; j++) for (let i = 0; i < SDN; i++) { const a = [0, 0, 0]; let n = 0; for (let y = Math.max(0, j - R); y <= Math.min(SDN - 1, j + R); y += 2) for (let xx = Math.max(0, i - R); xx <= Math.min(SDN - 1, i + R); xx += 2) { for (let k = 0; k < 3; k++) a[k] += img0[(y * SDN + xx) * 3 + k]; n++; } for (let k = 0; k < 3; k++) blur[(j * SDN + i) * 3 + k] = a[k] / n; }
    };
    const noise = () => { let s = seed * 9301 + 49297; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < eps.length; i++) { const u = Math.max(1e-6, r()), v = r(); eps[i] = Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); } };
    const id0 = c0.createImageData(SDN, SDN), id1 = c1.createImageData(SDN, SDN);
    const draw = () => {
      const t = 1 - step / 50, ab = Math.cos(t * Math.PI / 2) ** 2, sa = Math.sqrt(ab), sn = Math.sqrt(1 - ab), conf = Math.pow(ab, 0.6);
      for (let p = 0, q = 0; p < SDN * SDN; p++, q += 4) for (let k = 0; k < 3; k++) {
        const i = p * 3 + k, x0 = img0[i] * 2 - 1, xt = sa * x0 + sn * eps[i];
        id0.data[q + k] = clamp((xt + 1) / 2, 0, 1) * 255;
        id1.data[q + k] = clamp(blur[i] * (1 - conf) + img0[i] * conf, 0, 1) * 255 * (0.35 + 0.65 * Math.min(1, step / 6 + 0.2)) + (1 - (0.35 + 0.65 * Math.min(1, step / 6 + 0.2))) * 128;
        id0.data[q + 3] = id1.data[q + 3] = 255;
      }
      c0.putImageData(id0, 0, 0); c1.putImageData(id1, 0, 0);
      $('[data-st]').value = step; $('[data-st]').setAttribute('aria-valuetext', `${step}단계, 잡음 ${Math.round(sn * 100)}%`);
      $('[data-sv]').textContent = `${step} / 50 · 남은 잡음 ${Math.round(sn * 100)}%`;
      $('[data-c0]').setAttribute('aria-label', `${SD_SC[sc].n} 그림, ${step}단계, 잡음 ${Math.round(sn * 100)}%`);
      $('[data-play]').textContent = playing ? '❚❚ 멈춤' : '▶ 50단계 그리기';
      $('[data-msg]').innerHTML = step === 0 ? '<b>0단계</b>: 씨앗에서 뽑은 순수한 잡음이에요. 같은 씨앗이면 같은 그림이 나와요.' : step < 15 ? `<b>${step}단계</b>: 큰 색 덩어리와 구도가 먼저 정해져요. 모델이 짐작하는 완성본도 아직 흐릿해요.` : step < 40 ? `<b>${step}단계</b>: 모양의 경계가 드러나고, 프롬프트 “${SD_SC[sc].n}”에 맞는 내용이 자리를 잡아요.` : `<b>${step}단계</b>: 마지막 단계들은 잔잔한 세부만 다듬어요. 실제로는 64×64×4 잠재를 다 걷은 뒤 디코더가 512×512 그림으로 키워요.`;
    };
    let acc = 0; const tk = ticker(el, api, dt => { acc += dt; if (acc > 0.06) { acc = 0; step++; draw(); } if (step >= 50) { playing = false; draw(); return false; } });
    const stop = () => { tk.stop(); playing = false; };
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { sc = +b.dataset.s; pressAll(el, '[data-s]', o => o === b); stop(); build(); draw(); }));
    $('[data-st]').addEventListener('input', e => { stop(); step = +e.target.value; draw(); });
    $('[data-seed]').addEventListener('click', () => { seed++; noise(); draw(); });
    $('[data-play]').addEventListener('click', () => { if (playing) { stop(); draw(); return; } if (still()) { step = 50; draw(); return; } if (step >= 50) step = 0; playing = true; tk.start(); draw(); });
    build(); noise(); draw();
  };
  SP['2022-08'].title = '잡음에서 그림까지, 단계를 넘겨 보기';
  SP['2022-08'].note = 'Stability AI·모델 카드 수치 · 그림과 단계는 단순화한 예시';

  /* ======================================================================
     2022-09 · Whisper: log-Mel spectrogram → encoder → decoder writes special tokens then text.
     Facts (Radford et al., arXiv 2212.04356; OpenAI post 2022-09-21): audio resampled to 16 kHz, 80-channel log-Mel on 25 ms windows,
     10 ms stride, 30-second segments; tokens <|startoftranscript|>, language token (99 languages), <|transcribe|>/<|translate|>,
     <|notimestamps|>. Data: 680k h total, 117k h non-English (96 languages), 125k h X→en translation (month data); English ≈ the rest.
     The spectrogram is synthesised and the token↔sound highlight is 단순화한 예시. Whisper is not streaming: it reads the chunk, then writes.
     ====================================================================== */
  const WH = [
    { n: '“안녕하세요”', sy: [[20, 50, 18, 40], [56, 92, 22, 46], [100, 130, 30, 52], [136, 170, 20, 50], [176, 220, 16, 34]], tr: [['안녕', 0, 1], ['하세요', 2, 4], ['.', 4, 4]], en: [['Hello', 0, 4], ['.', 4, 4]] },
    { n: '“내일 비가 와요”', sy: [[16, 46, 24, 52], [50, 80, 16, 52], [104, 132, 14, 54], [136, 166, 30, 48], [186, 218, 18, 36], [222, 262, 16, 34]], tr: [['내일', 0, 1], [' 비가', 2, 3], [' 와요', 4, 5], ['.', 5, 5]], en: [['It', 4, 5], [' will', 4, 5], [' rain', 2, 3], [' tomorrow', 0, 1], ['.', 5, 5]] }];
  SP['2022-09'] = function (el, x, api) {
    style(); const esc = api.esc;
    let ut = 0, mode = 'tr', nz = 15, ph = 'idle', head = 0, out = 0, acc = 0, hl = null;
    const D = ((x.viz && x.viz.data && x.viz.data.items) || []);
    const tot = (D[0] && +D[0].value) || 680000, trn = (D[1] && +D[1].value) || 125000, nen = (D[2] && +D[2].value) || 117000, en = tot - trn - nen;
    el.innerHTML = `<div class="hge">
      <div class="hge-ctl"><div class="hge-chips" role="group" aria-label="들려줄 말">${WH.map((u, i) => `<button data-u="${i}" aria-pressed="${i === 0}">${u.n}</button>`).join('')}</div>
        <div class="seg" role="group" aria-label="할 일"><button data-md="tr" aria-pressed="true">받아쓰기</button><button data-md="en" aria-pressed="false">영어로 번역</button></div></div>
      <div class="hge-spec"><canvas width="300" height="80" data-cv role="img"></canvas></div><p class="ax">세로: 높은 소리가 위 (멜 80칸) · 가로: 시간 (10ms마다 한 줄) ${EX}</p>
      <div class="hge-sl"><label for="hge-wn">주변 잡음 <span data-nv></span></label><input id="hge-wn" type="range" min="0" max="100" step="5" value="15" data-nz></div>
      <div class="hge-ctl"><button class="btn pri" data-go>▶ 듣고 적기</button></div>
      <div class="hge-p"><h4 data-ph>디코더가 쓰는 줄</h4><div class="hge-out" data-out aria-live="polite"></div><p class="small" style="margin-top:8px" data-msg></p></div>
      <h3>위스퍼가 들은 68만 시간</h3>
      <div class="hge-stack" role="img" aria-label="영어 받아쓰기 약 ${ko(en / 1e4, 1)}만 시간, 다른 언어를 영어로 번역 ${ko(trn / 1e4, 1)}만 시간, 영어 외 96개 언어 ${ko(nen / 1e4, 1)}만 시간"><i style="width:${en / tot * 100}%;background:var(--ink2)"></i><i style="width:${trn / tot * 100}%;background:var(--blue)"></i><i style="width:${nen / tot * 100}%;background:var(--yel)"></i></div>
      <div class="hge-leg"><div><i style="background:var(--ink2)"></i><span><b>영어 받아쓰기</b><br>약 ${ko(en / 1e4, 1)}만 시간 (나머지)</span></div><div><i style="background:var(--blue)"></i><span><b>다른 언어 → 영어 번역</b><br>${ko(trn / 1e4, 1)}만 시간</span></div><div><i style="background:var(--yel)"></i><span><b>영어 외 96개 언어</b><br>${ko(nen / 1e4, 1)}만 시간</span></div></div>
      <p class="hge-src">스펙트로그램 무늬와 ‘이 토큰이 들은 곳’ 표시는 단순화한 예시예요. 16kHz·멜 80칸·25ms 창·10ms 간격·30초 조각·특수 토큰: Radford 외, “Robust Speech Recognition via Large-Scale Weak Supervision”(arXiv 2212.04356) · 학습 시간: OpenAI “Introducing Whisper”(2022-09-21).</p></div>`;
    const $ = s => el.querySelector(s), cv = $('[data-cv]'), g = cv.getContext('2d'), id = g.createImageData(300, 80);
    const lo = rgb(el, 'var(--bg3)'), hi = rgb(el, 'var(--blue)'), top = rgb(el, 'var(--ink)');
    const base = new Float32Array(300 * 80), rn = new Float32Array(300 * 80);
    for (let i = 0; i < rn.length; i++) rn[i] = hash(i * 0.731 + 3);
    const build = () => {
      base.fill(0); WH[ut].sy.forEach(([a, b, f1, f2], si) => {
        const p = 3.2 + si * 0.25;
        for (let c = a; c < b; c++) { const env = Math.sin((c - a) / (b - a) * Math.PI) ** 0.6;
          for (let r = 0; r < 80; r++) { let e = 0; for (let h = 1; h * p < 80; h++) e += Math.exp(-(((r - h * p) / 0.9) ** 2)); const fm = Math.exp(-(((r - f1 / 2.2) / 5) ** 2)) + 0.8 * Math.exp(-(((r - f2 / 1.1) / 7) ** 2)) + 0.25; base[r * 300 + c] = Math.max(base[r * 300 + c], e * fm * env); }
          if (c - a < 6) for (let r = 40; r < 80; r++) base[r * 300 + c] = Math.max(base[r * 300 + c], 0.35 * hash(r * 13 + c));
        } });
    };
    const draw = () => {
      const k = nz / 100, sy = WH[ut].sy;
      for (let r = 0; r < 80; r++) for (let c = 0; c < 300; c++) {
        let v = base[r * 300 + c] + k * (0.25 + 0.55 * rn[r * 300 + c]) * (1 - r / 120); v = clamp(v, 0, 1.2);
        if (ph === 'read' && c > head) v *= 0.35;
        if (hl && !(c >= sy[hl[0]][0] - 2 && c <= sy[hl[1]][1] + 2)) v *= 0.4;
        const q = ((79 - r) * 300 + c) * 4, t = Math.min(1, v * 1.7), t2 = Math.max(0, v * 1.7 - 1) * 3;
        for (let j = 0; j < 3; j++) id.data[q + j] = lo[j] + (hi[j] - lo[j]) * t + (top[j] - hi[j]) * Math.min(1, t2);
        id.data[q + 3] = 255;
      }
      g.putImageData(id, 0, 0);
      if (ph === 'read') { g.fillStyle = `rgb(${top.join(',')})`; g.fillRect(Math.min(299, head), 0, 1.5, 80); }
      cv.setAttribute('aria-label', `${WH[ut].n}의 스펙트로그램${nz ? `, 잡음 ${nz}%` : ''}`);
      $('[data-nv]').textContent = `${nz}%`; $('[data-nz]').setAttribute('aria-valuetext', `${nz}%`);
    };
    const toks = () => {
      const T = WH[ut][mode], sp = ['<|startoftranscript|>', '<|ko|>', mode === 'tr' ? '<|transcribe|>' : '<|translate|>', '<|notimestamps|>'];
      const all = [...sp.map(s => ['sp', s]), ...T.map(t => ['t', t[0], t]), ['sp', '<|endoftext|>']];
      $('[data-out]').innerHTML = all.slice(0, out).map(([c, s], i) => `<span class="${c === 'sp' ? 'sp' : i === out - 1 && ph === 'write' ? 'cur' : ''}">${esc(s)}</span>`).join('');
      const cur = all[out - 1];
      $('[data-ph]').textContent = ph === 'read' ? '인코더가 30초 조각 전체를 읽는 중…' : ph === 'write' ? '디코더가 토큰을 하나씩 쓰는 중' : '디코더가 쓰는 줄';
      $('[data-msg]').textContent = ph === 'idle' ? '‘듣고 적기’를 눌러 보세요. 위스퍼는 소리를 먼저 끝까지 읽고, 그다음에 글을 써요.' : ph === 'read' ? '소리는 16kHz로 맞춘 뒤 멜 80칸 그림으로 바뀌어요. 30초면 3,000줄이에요.' : cur && cur[0] === 'sp' ? (out === 2 ? '첫 토큰들은 지시예요. 모델이 먼저 언어를 알아맞혀(<|ko|>) 적어 둬요.' : out === 3 ? (mode === 'tr' ? '<|transcribe|>: 들은 언어 그대로 받아쓰라는 뜻이에요.' : '<|translate|>: 같은 모델에 지시만 바꿔 영어로 옮기게 해요.') : out === 4 ? '<|notimestamps|>: 이번에는 시간 표시 없이 글만 써요.' : '말이 끝났어요.') : `밝게 남은 부분이 이 토큰을 쓸 때 주로 들은 곳이에요${mode === 'en' ? '. 번역은 어순이 바뀌어 뒤쪽 소리부터 쓰기도 해요' : ''}.` + (nz >= 60 ? ' 잡음이 커도 여러 환경의 실제 소리로 배워 잘 버티는 편이지만, 너무 크면 틀릴 수 있어요.' : '');
      return all;
    };
    const tk = ticker(el, api, dt => {
      acc += dt;
      if (ph === 'read') { head += dt * 160; if (head >= 300) { ph = 'write'; acc = 0; } draw(); return; }
      if (ph === 'write' && acc > 0.45) { acc = 0; out++; const all = toks(), c = all[out - 1]; hl = c && c[0] === 't' ? [c[2][1], c[2][2]] : null; draw(); if (out >= all.length) { ph = 'done'; hl = null; draw(); toks(); return false; } }
    });
    const reset = () => { tk.stop(); ph = 'idle'; out = 0; hl = null; head = 0; build(); draw(); toks(); };
    const go = () => { tk.stop(); hl = null; if (still()) { ph = 'done'; out = 99; draw(); out = toks().length; toks(); return; } ph = 'read'; head = 0; out = 0; acc = 0; toks(); tk.start(); };
    el.querySelectorAll('[data-u]').forEach(b => b.addEventListener('click', () => { ut = +b.dataset.u; pressAll(el, '[data-u]', o => o === b); reset(); }));
    el.querySelectorAll('[data-md]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.md; pressAll(el, '[data-md]', o => o === b); reset(); }));
    $('[data-nz]').addEventListener('input', e => { nz = +e.target.value; draw(); if (ph === 'done') toks(); });
    $('[data-go]').addEventListener('click', go);
    reset();
  };
  SP['2022-09'].title = '소리 그림을 읽고, 지시 토큰 다음에 글을 쓴다';
  SP['2022-09'].note = 'Whisper 논문·OpenAI 수치 · 소리 그림은 단순화한 예시';

  /* ======================================================================
     2022-10 · US export rule checker.
     87 FR 62186 (2022-10-13) ECCN 3A090.a: ICs with "aggregate bidirectional transfer rate over all inputs and outputs of 600 Gbyte/s or more"
     AND bit length × TOPS ("processing performance") of 4800 or more. 88 FR 73458 (2023-10-25) revised 3A090.a to TPP ≥ 4800, or TPP ≥ 1600
     with performance density ≥ 5.92 (density rule not modelled here). Chips (NVIDIA datasheets): A100 312 TFLOPS dense FP16 tensor, NVLink 600 GB/s;
     A800 same compute, NVLink 400 GB/s (Lenovo Press LP1813; made for China after the 2022 rule; blocked under the 2023 rule, Tom's Hardware 2023-10);
     H100 SXM 989 TFLOPS dense FP16, NVLink 900 GB/s. TPP here = FP16 TFLOPS × 16 (simplified).
     ====================================================================== */
  const CHIPS = [{ n: 'A100', f: 312, b: 600 }, { n: 'A800', f: 312, b: 400 }, { n: 'H100', f: 989, b: 900 }];
  SP['2022-10'] = function (el, x, api) {
    style(); const esc = api.esc;
    let f = 312, b = 600, rule = 2022, pick = 0;
    const ev = (x.viz && x.viz.data && x.viz.data.events) || [];
    el.innerHTML = `<div class="hge">
      <div class="hge-ctl"><div class="seg" role="group" aria-label="규칙 고르기"><button data-r="2022" aria-pressed="true">2022년 10월 규칙</button><button data-r="2023" aria-pressed="false">2023년 10월 보강</button></div></div>
      <div class="hge-two"><div class="hge-p" style="padding:8px"><svg class="hge-svg" viewBox="0 0 340 250" data-ch role="img" style="cursor:crosshair;touch-action:none"></svg></div>
        <div class="hge-col"><div class="hge-chips" role="group" aria-label="칩 고르기">${CHIPS.map((c, i) => `<button data-c="${i}" aria-pressed="${i === 0}">${c.n}</button>`).join('')}<button data-c="-1" aria-pressed="false">내 칩 설계</button></div>
          <div class="hge-sl"><label for="hge-cf">계산 성능 (FP16 TFLOPS) <span data-fv></span></label><input id="hge-cf" type="range" min="0" max="1100" step="1" value="312" data-f></div>
          <div class="hge-sl"><label for="hge-cb">칩끼리 잇는 속도 (GB/s) <span data-bv></span></label><input id="hge-cb" type="range" min="0" max="1000" step="10" value="600" data-b></div>
          <div class="hge-p" aria-live="polite" data-vd></div></div></div>
      <div class="hge-chips" aria-label="시행 순서">${ev.map(e => `<span class="hge-ex" style="margin:0;font-size:13px;padding:4px 10px;white-space:normal">${esc(e.date)} · ${esc(e.label)}</span>`).join('')}</div>
      <p class="hge-src">‘처리 성능’은 FP16 TFLOPS×16비트로 단순하게 계산했고, 2023년 규칙의 ‘성능 밀도’ 조건(TPP 1,600 이상이면서 밀도 5.92 이상)은 그리지 않았어요. 기준값: 미 연방관보 87 FR 62186(2022-10-13) ECCN 3A090.a, 88 FR 73458(2023-10-25) · 칩 수치: NVIDIA A100 데이터시트(FP16 312 TFLOPS, NVLink 600GB/s), H100 SXM 사양(희소성 없이 989 TFLOPS, NVLink 900GB/s), A800 NVLink 400GB/s: Lenovo Press LP1813 · A800·H800 수출 금지: Tom's Hardware(2023-10), NVIDIA SEC 공시(2023-10-17).</p></div>`;
    const $ = s => el.querySelector(s), svg = $('[data-ch]');
    const L = 42, R = 12, T = 12, B = 34, W = 340, H = 250, sx = v => L + v / 1000 * (W - L - R), sy = v => T + (1 - v / 1100) * (H - T - B);
    const blocked = (ff, bb) => ff * 16 >= 4800 && (rule === 2023 || bb >= 600);
    const draw = () => {
      const th = 300;
      let o = `<rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="var(--bg2)" rx="6"/>`;
      const rx = rule === 2023 ? 0 : 600; o += `<rect x="${sx(rx)}" y="${sy(1100)}" width="${sx(1000) - sx(rx)}" height="${sy(th) - sy(1100)}" fill="var(--cor)" opacity=".16"/>`;
      o += `<line x1="${L}" x2="${W - R}" y1="${sy(th)}" y2="${sy(th)}" stroke="var(--ink2)" stroke-dasharray="4 3"/><text x="${L + 5}" y="${sy(th) + 14}" font-size="10.5" fill="var(--ink2)">처리 성능 4,800 = 300 TFLOPS</text>`;
      if (rule === 2022) o += `<line x1="${sx(600)}" x2="${sx(600)}" y1="${T}" y2="${H - B}" stroke="var(--ink2)" stroke-dasharray="4 3"/><text x="${sx(600) - 4}" y="${T + 12}" font-size="10.5" text-anchor="end" fill="var(--ink2)">600 GB/s</text>`;
      o += `<text x="${sx(rx) + 6}" y="${sy(1100) + 16}" font-size="12" font-weight="700" fill="var(--ink)">허가 필요 영역</text>`;
      [0, 250, 500, 750, 1000].forEach(v => o += `<text x="${sx(v)}" y="${H - B + 14}" font-size="10.5" text-anchor="middle" fill="var(--ink2)">${v}</text>`);
      [0, 300, 600, 900].forEach(v => o += `<text x="${L - 5}" y="${sy(v) + 4}" font-size="10.5" text-anchor="end" fill="var(--ink2)">${v}</text>`);
      o += `<text x="${(L + W - R) / 2}" y="${H - 4}" font-size="11" text-anchor="middle" fill="var(--ink2)">칩끼리 잇는 속도 GB/s →</text><text x="11" y="${(T + H - B) / 2}" font-size="11" text-anchor="middle" fill="var(--ink2)" transform="rotate(-90 11 ${(T + H - B) / 2})">TFLOPS →</text>`;
      CHIPS.forEach((c, i) => { if (i === pick) return; o += `<circle cx="${sx(c.b)}" cy="${sy(c.f)}" r="5" fill="var(--ink2)" opacity=".55"/><text x="${sx(c.b) + 7}" y="${sy(c.f) - 7}" font-size="11" fill="var(--ink2)">${c.n}</text>`; });
      const bl = blocked(f, b), nm = pick >= 0 ? CHIPS[pick].n : '내 칩';
      o += `<circle cx="${sx(b)}" cy="${sy(f)}" r="8" fill="${bl ? 'var(--cor)' : 'var(--blue)'}" stroke="var(--bg)" stroke-width="2"/><text x="${sx(b) + (b > 800 ? -12 : 12)}" y="${sy(f) - 8}" font-size="12.5" font-weight="700" text-anchor="${b > 800 ? 'end' : 'start'}" fill="var(--ink)">${nm}</text>`;
      svg.innerHTML = o; svg.setAttribute('aria-label', `${nm}: 계산 ${f} TFLOPS, 연결 ${b} GB/s, ${rule}년 규칙에서 ${bl ? '수출 허가 필요' : '통과'}`);
      $('[data-f]').value = f; $('[data-b]').value = b; $('[data-fv]').textContent = `${f} · 처리 성능 ${(f * 16).toLocaleString('ko-KR')}`; $('[data-bv]').textContent = `${b}`;
      const why = rule === 2022 ? `2022년 규칙은 두 조건을 <b>모두</b> 넘어야 막아요: 처리 성능 4,800 이상 <b>그리고</b> 연결 속도 600GB/s 이상.` : `2023년 보강은 연결 속도 조건을 빼고 처리 성능(TPP)으로 봐요. 4,800 이상이면 연결이 느려도 막혀요.`;
      const story = pick === 1 ? (rule === 2022 ? ' A800은 A100과 계산은 같고 연결만 400GB/s로 낮춰 2022년 기준을 비켜 갔어요.' : ' 2023년 보강으로 A800도 막혔어요.') : pick === 0 ? ' A100은 두 기준을 모두 넘어 바로 막혔어요.' : '';
      $('[data-vd]').innerHTML = `<p class="hge-big" style="font-size:24px"><span aria-hidden="true" style="display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:8px;vertical-align:2px;background:${bl ? 'var(--cor)' : 'var(--blue)'}"></span>${bl ? '중국 수출 허가 필요' : '규칙 통과'}</p><p>${why}${story}</p>`;
    };
    const setPick = i => { pick = i; pressAll(el, '[data-c]', o => +o.dataset.c === i); if (i >= 0) { f = CHIPS[i].f; b = CHIPS[i].b; } draw(); };
    el.querySelectorAll('[data-r]').forEach(bt => bt.addEventListener('click', () => { rule = +bt.dataset.r; pressAll(el, '[data-r]', o => o === bt); draw(); }));
    el.querySelectorAll('[data-c]').forEach(bt => bt.addEventListener('click', () => setPick(+bt.dataset.c)));
    $('[data-f]').addEventListener('input', e => { f = +e.target.value; if (pick >= 0) setPick(-1); else draw(); });
    $('[data-b]').addEventListener('input', e => { b = +e.target.value; if (pick >= 0) setPick(-1); else draw(); });
    let drag = false; const at = e => { const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * W, py = (e.clientY - r.top) / r.height * H; b = Math.round(clamp((px - L) / (W - L - R) * 1000, 0, 1000) / 10) * 10; f = Math.round(clamp((1 - (py - T) / (H - T - B)) * 1100, 0, 1100)); if (pick >= 0) setPick(-1); else draw(); };
    svg.addEventListener('pointerdown', e => { drag = true; try { svg.setPointerCapture(e.pointerId); } catch (_) { } at(e); });
    svg.addEventListener('pointermove', e => { if (drag) at(e); }); svg.addEventListener('pointerup', () => { drag = false; });
    draw();
  };
  SP['2022-10'].title = '이 칩은 수출할 수 있을까: 규칙 검사기';
  SP['2022-10'].note = '미 연방관보 기준값·NVIDIA 사양 · 처리 성능 계산은 단순화';

  /* ======================================================================
     2023-10 · EO 14110 reporting thresholds: 1e26 ops (general), 1e23 (mainly biological sequence data), month data.
     Training compute ≈ 6 × parameters × tokens (Kaplan et al. 2020 approximation). Reported: GPT-3 3.14e23 FLOPs (Brown et al. 2020,
     175B, 300B tokens); Llama 3.1 405B 3.8e25 FLOPs on 15.6T tokens (Meta, "The Llama 3 Herd of Models", 2024).
     GPU estimate: H100 SXM dense BF16 989 TFLOPS (NVIDIA datasheet) at an assumed 40% utilisation: 단순화한 예시.
     ====================================================================== */
  const CMP = [{ n: 'GPT-3 (2020)', p: 175e9, d: 300e9, rep: '보고값 3.14×10²³' }, { n: 'Llama 3.1 405B (2024)', p: 405e9, d: 15.6e12, rep: '보고값 3.8×10²⁵' }];
  SP['2023-10'] = function (el, x, api) {
    style();
    let lp = Math.log10(175e9), ld = Math.log10(300e9), lg = 4;
    el.innerHTML = `<div class="hge">
      <div class="hge-chips" role="group" aria-label="모델 고르기">${CMP.map((c, i) => `<button data-m="${i}" aria-pressed="${i === 0}">${c.n}</button>`).join('')}</div>
      <div class="hge-two"><div class="hge-col"><div class="hge-sl"><label for="hge-cp">파라미터 수 <span data-pv></span></label><input id="hge-cp" type="range" min="8" max="13" step="0.01" value="${lp}" data-p></div>
          <div class="hge-sl"><label for="hge-cd">학습 토큰 수 <span data-dv></span></label><input id="hge-cd" type="range" min="9" max="14" step="0.01" value="${ld}" data-d></div>
          <div class="hge-p"><p class="small">학습 계산량 ≈ 6 × 파라미터 × 토큰</p><p class="hge-big" data-c></p><p data-vd></p></div></div>
        <div class="hge-p"><svg class="hge-svg" viewBox="0 0 300 220" data-rl role="img"></svg></div></div>
      <h3>그만큼 계산하려면 GPU가 얼마나? ${EX}</h3>
      <div class="hge-two"><div class="hge-sl"><label for="hge-cg">H100 GPU 수 <span data-gv></span></label><input id="hge-cg" type="range" min="2" max="5.3" step="0.01" value="4" data-g></div><div class="hge-p"><p class="hge-big" data-days></p><p class="small" data-dm></p></div></div>
      <p class="hge-src">6×파라미터×토큰은 널리 쓰는 어림셈이에요(Kaplan 외 2020). GPT-3 3.14×10²³: Brown 외(2020, arXiv 2005.14165 부록 D) · Llama 3.1 405B 3.8×10²⁵·15.6조 토큰: Meta “The Llama 3 Herd of Models”(2024, arXiv 2407.21783) · H100 SXM BF16 989 TFLOPS(희소성 없이, 희소성 포함 1,979의 절반): NVIDIA H100 사양 · 이용률 40%는 가정이에요. 기준선: 행정명령 14110(2023-10-30).</p></div>`;
    const $ = s => el.querySelector(s);
    const big = v => v >= 1e12 ? ko(v / 1e12, 1) + '조' : v >= 1e8 ? ko(v / 1e8, 0) + '억' : ko(v, 0);
    const draw = () => {
      const P = 10 ** lp, Dd = 10 ** ld, C = 6 * P * Dd, lc = Math.log10(C);
      $('[data-pv]').textContent = big(P) + '개'; $('[data-dv]').textContent = big(Dd) + '개';
      $('[data-p]').setAttribute('aria-valuetext', big(P) + '개'); $('[data-d]').setAttribute('aria-valuetext', big(Dd) + '개');
      $('[data-c]').innerHTML = sci(C) + '<small>회 연산</small>';
      const over = C >= 1e26, bio = C >= 1e23;
      $('[data-vd]').innerHTML = over ? '<b>보고 대상</b>: 일반 AI 기준 10²⁶을 넘었어요. 학습 계획과 레드팀 결과를 정부에 알려야 했어요.' : `일반 기준 10²⁶까지 <b>${ko(1e26 / C, 0)}배</b> 남았어요.${bio ? ' 다만 주로 생물 서열로 학습한 모델이라면 10²³ 기준을 넘어 보고 대상이에요.' : ''}`;
      const W = 300, H = 220, x0 = 60, y = v => 200 - (v - 20) / 8 * 185;
      let o = `<line x1="${x0}" x2="${x0}" y1="${y(28)}" y2="${y(20)}" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>`;
      for (let e = 20; e <= 28; e++) o += `<line x1="${x0 - 8}" x2="${x0 - 3}" y1="${y(e)}" y2="${y(e)}" stroke="var(--ink2)"/><text x="${x0 - 12}" y="${y(e) + 4}" font-size="11" text-anchor="end" fill="var(--ink2)">10${String(e).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])}</text>`;
      o += `<rect x="${x0 + 3}" y="${y(28)}" width="${W - x0 - 10}" height="${y(26) - y(28)}" fill="var(--cor)" opacity=".12"/><line x1="${x0}" x2="${W - 6}" y1="${y(26)}" y2="${y(26)}" stroke="var(--cor)" stroke-width="2"/><text x="${W - 8}" y="${y(26) - 6}" font-size="11.5" font-weight="700" text-anchor="end" fill="var(--ink)">일반 모델 보고 기준 10²⁶</text>`;
      o += `<line x1="${x0}" x2="${W - 6}" y1="${y(23)}" y2="${y(23)}" stroke="var(--ink2)" stroke-dasharray="4 3"/><text x="${W - 8}" y="${y(23) - 6}" font-size="11" text-anchor="end" fill="var(--ink2)">생물 서열 모델 기준 10²³</text>`;
      CMP.forEach(c => { const v = Math.log10(6 * c.p * c.d); o += `<circle cx="${x0}" cy="${y(v)}" r="4" fill="var(--ink2)"/><text x="${x0 + 10}" y="${y(v) + 14}" font-size="10.5" fill="var(--ink2)">${c.n.split(' (')[0]}</text>`; });
      o += `<circle cx="${x0}" cy="${y(clamp(lc, 20, 28))}" r="8" fill="${over ? 'var(--cor)' : 'var(--blue)'}" stroke="var(--bg)" stroke-width="2"/>`;
      $('[data-rl]').innerHTML = o; $('[data-rl]').setAttribute('aria-label', `로그 눈금 위 학습 계산량 10의 ${lc.toFixed(1)}제곱`);
      const G = Math.round(10 ** lg), days = C / (G * 989e12 * 0.4 * 86400);
      $('[data-gv]').textContent = G.toLocaleString('ko-KR') + '장'; $('[data-g]').setAttribute('aria-valuetext', G.toLocaleString('ko-KR') + '장');
      $('[data-days]').innerHTML = days < 1 ? `${ko(days * 24, 1)}<small>시간</small>` : days < 730 ? `${ko(days, 0)}<small>일</small>` : `${ko(days / 365, 0)}<small>년</small>`;
      $('[data-dm]').textContent = `H100 ${G.toLocaleString('ko-KR')}장이 성능의 40%로 쉬지 않고 돌 때. 10²⁶은 같은 조건에서 ${ko(1e26 / (G * 989e12 * 0.4 * 86400), 0)}일이에요.`;
    };
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { const c = CMP[+b.dataset.m]; lp = Math.log10(c.p); ld = Math.log10(c.d); $('[data-p]').value = lp; $('[data-d]').value = ld; pressAll(el, '[data-m]', o => o === b); draw(); }));
    $('[data-p]').addEventListener('input', e => { lp = +e.target.value; pressAll(el, '[data-m]', () => false); draw(); });
    $('[data-d]').addEventListener('input', e => { ld = +e.target.value; pressAll(el, '[data-m]', () => false); draw(); });
    $('[data-g]').addEventListener('input', e => { lg = +e.target.value; draw(); });
    draw();
  };
  SP['2023-10'].title = '내 모델은 10²⁶을 넘을까: 계산량 자';
  SP['2023-10'].note = '행정명령·논문 보고값 · GPU 이용률은 가정';

  /* ======================================================================
     2024-08 · EU AI Act risk sorter. Tiers and examples from the European Commission page "AI Act" (digital-strategy.ec.europa.eu,
     regulatory framework for AI): unacceptable (social scoring, emotion recognition in workplaces/education, untargeted scraping for
     facial recognition databases), high (CV-sorting software, exam scoring, credit scoring, robot-assisted surgery), transparency
     (chatbots, AI-generated content, deepfakes), minimal (spam filters, AI-enabled video games). Dates, fines: month data.
     ====================================================================== */
  const AIT = [
    { n: '금지', s: '받아들일 수 없는 위험', d: '2025년 2월 2일부터 금지. 어기면 최대 연 매출 7% 또는 3,500만 유로 중 큰 금액.' },
    { n: '고위험', s: '엄격한 의무', d: '출시 전 위험 평가, 좋은 데이터, 기록 남기기, 사람의 감독, 정확성·보안 같은 의무를 지켜야 해요.' },
    { n: '투명성 의무', s: '알려야 하는 위험', d: '사람이 기계와 대화 중임을 알리고, AI가 만든 내용은 알아볼 수 있게 표시해야 해요.' },
    { n: '최소 위험', s: '추가 의무 없음', d: '대부분의 AI가 여기에 속해요. 따로 지킬 의무가 없어요.' }];
  const AIC = [['사람들의 행동을 점수로 매겨 불이익을 주는 사회적 점수', 0], ['입사 지원자의 이력서를 자동으로 걸러 내는 소프트웨어', 1], ['고객 상담 챗봇', 2], ['스팸 메일 거르개', 3], ['직장이나 학교에서 감정을 읽어 내는 AI', 0], ['시험 답안을 채점하는 AI', 1], ['실제 인물처럼 꾸민 딥페이크 영상', 2], ['AI가 들어간 비디오 게임', 3], ['인터넷·CCTV 얼굴 사진을 마구 모아 얼굴 인식 DB 만들기', 0], ['대출을 위한 신용 점수 AI', 1], ['로봇 보조 수술의 안전 부품', 1], ['AI로 만든 그림·글 (생성 콘텐츠)', 2]];
  SP['2024-08'] = function (el, x, api) {
    style(); const esc = api.esc;
    let i = 0, ans = [];
    el.innerHTML = `<div class="hge">
      <div class="hge-two"><div class="hge-col"><div class="hge-card" data-card aria-live="polite"></div>
          <div class="hge-tiers" role="group" aria-label="위험 단계 고르기">${AIT.map((t, k) => `<button data-k="${k}"><span>${t.n}</span><small>${t.s}</small></button>`).join('')}</div>
          <div class="hge-p hge-res" data-res aria-live="polite"><p>이 AI는 어느 단계일까요? 용도를 보고 골라 보세요.</p></div></div>
        <div class="hge-p"><svg class="hge-svg" viewBox="0 0 300 250" data-pyr role="img"></svg></div></div>
      <div class="hge-ctl"><button data-again>처음부터</button><span class="small" data-sc></span></div>
      <div class="hge-stats"><div><b>523 : 46</b><span>유럽의회 찬성 대 반대 (기권 49)</span></div><div><b>2024-08-01</b><span>발효</span></div><div><b>2025-02-02</b><span>금지 조항 적용</span></div><div><b>2025-08-02</b><span>범용 AI 모델 규칙 적용</span></div></div>
      <p class="hge-src">단계 이름과 사례는 유럽연합 집행위원회 ‘AI Act’ 안내 페이지(digital-strategy.ec.europa.eu)의 예시를 옮겼어요. 표결·날짜·벌금은 유럽의회 보도자료(2024-03-13)와 집행위 시행 일정표에서 가져왔어요. 실제 분류는 쓰임새와 조건에 따라 달라질 수 있어요.</p></div>`;
    const $ = s => el.querySelector(s);
    const draw = () => {
      const done = i >= AIC.length, c = AIC[Math.min(i, AIC.length - 1)];
      $('[data-card]').innerHTML = done ? `<span class="small">다 분류했어요</span><b>${ans.filter(a => a.ok).length} / ${AIC.length} 맞힘</b><span class="small">‘처음부터’로 다시 해 볼 수 있어요.</span>` : `<span class="small">카드 ${i + 1} / ${AIC.length}</span><b>${esc(c[0])}</b>`;
      el.querySelectorAll('[data-k]').forEach(b => b.disabled = done);
      const cnt = [0, 0, 0, 0]; ans.forEach(a => cnt[a.t]++);
      let o = ''; const rows = [[150, 18, 38, 62], [150, 62, 86, 112], [150, 112, 136, 168], [150, 168, 190, 232]];
      rows.forEach(([cx, y0, , y1], k) => { const w0 = 18 + (y0 - 18) * 0.58, w1 = 18 + (y1 - 18) * 0.58, last = ans.length && ans[ans.length - 1].t === k;
        o += `<path d="M${cx - w0} ${y0}L${cx + w0} ${y0}L${cx + w1} ${y1 - 3}L${cx - w1} ${y1 - 3}Z" fill="${k === 0 ? 'var(--ink)' : `color-mix(in srgb,var(--blue) ${[0, 88, 40, 16][k]}%,var(--bg3))`}" opacity="${last ? 1 : .88}"/>`;
        o += `<text x="${cx}" y="${(y0 + y1) / 2 + 2}" font-size="12.5" font-weight="700" text-anchor="middle" fill="${k < 2 ? 'var(--bg)' : 'var(--ink)'}">${AIT[k].n}${cnt[k] ? ` · ${cnt[k]}` : ''}</text>`; });
      $('[data-pyr]').innerHTML = o + `<text x="150" y="246" font-size="11" text-anchor="middle" fill="var(--ink2)">위로 갈수록 위험이 크고 규칙이 엄격해요</text>`;
      $('[data-pyr]').setAttribute('aria-label', '위험 피라미드: ' + AIT.map((t, k) => `${t.n} ${cnt[k]}장`).join(', '));
      $('[data-sc]').textContent = ans.length ? `맞힌 카드 ${ans.filter(a => a.ok).length} / ${ans.length}` : '';
    };
    el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => {
      if (i >= AIC.length) return; const k = +b.dataset.k, c = AIC[i], ok = k === c[1];
      ans.push({ t: c[1], ok }); i++;
      $('[data-res]').innerHTML = `<p><b class="${ok ? 'ok' : 'no'}">${ok ? '맞아요' : '아쉬워요'}</b> · ‘${esc(c[0])}’은(는) <b>${AIT[c[1]].n}</b>이에요.</p><p class="small">${AIT[c[1]].d}</p>`;
      draw();
    }));
    $('[data-again]').addEventListener('click', () => { i = 0; ans = []; $('[data-res]').innerHTML = '<p>이 AI는 어느 단계일까요? 용도를 보고 골라 보세요.</p>'; draw(); });
    draw();
  };
  SP['2024-08'].title = '이 AI는 어느 칸일까: 위험 피라미드 분류';
  SP['2024-08'].note = 'EU 집행위 안내의 사례 · 표결·일정은 공식 발표';

  /* ======================================================================
     2024-10 · Nobel week. Physics: Hopfield network (associative memory: store patterns in weights, recall from a damaged cue by
     lowering energy) — the simulation is a real Hopfield net (Hebb rule, asynchronous updates) on 100 cells with 3 hand-drawn patterns
     (단순화한 예시). Chemistry: AlphaFold2 predicts 3D structure from sequence; ~200M structures, 2M+ users in 190 countries (Nobel press
     release, month data). The folding chain is a hand-made shape, not a real protein (단순화한 예시).
     ====================================================================== */
  const HOP = {
    '하트': ['..........', '.##....##.', '####..####', '##########', '##########', '.########.', '..######..', '...####...', '....##....', '..........'],
    '집': ['....##....', '...####...', '..######..', '.########.', '##########', '.#......#.', '.#.##...#.', '.#.##.###.', '.#....###.', '.########.'],
    '웃는 얼굴': ['..######..', '.#......#.', '#..#..#..#', '#..#..#..#', '#........#', '#.#....#.#', '#..####..#', '#........#', '.#......#.', '..######..']};
  function foldGL(box, N, pos) {
    const T = THREE, dark = (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
    const r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); box.appendChild(r.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, 0.1, 200);
    sc.add(new T.HemisphereLight(0xffffff, 0x50586a, 0.95)); const sun = new T.DirectionalLight(0xffffff, 0.7); sun.position.set(6, 10, 8); sc.add(sun);
    const geo = new T.SphereGeometry(0.42, 18, 12), mA = new T.MeshStandardMaterial({ color: dark ? 0x7d92ff : 0x1f3bd6, roughness: 0.4 }), mB = new T.MeshStandardMaterial({ color: dark ? 0xa9b1c6 : 0x4a5162, roughness: 0.5 }), mY = new T.MeshStandardMaterial({ color: 0xffc933, roughness: 0.4 });
    const grp = new T.Group(); sc.add(grp); const balls = [];
    for (let i = 0; i < N; i++) { const m = new T.Mesh(geo, i === 0 ? mY : (i < 14 || (i >= 18 && i < 32)) ? mA : mB); grp.add(m); balls.push(m); }
    const lg = new T.BufferGeometry(), arr = new Float32Array(N * 3); lg.setAttribute('position', new T.BufferAttribute(arr, 3));
    const lm = new T.LineBasicMaterial({ color: dark ? 0xeef1fa : 0x14171f, transparent: true, opacity: 0.55 }); grp.add(new T.Line(lg, lm));
    let yaw = 0.5, W = 1, H = 1, dead = false;
    const draw = () => { if (dead) return; const d = 26 / Math.min(1, Math.max(0.55, W / H)); cam.position.set(Math.sin(yaw) * d, 4, Math.cos(yaw) * d); cam.lookAt(0, 0, 0); r.render(sc, cam); };
    const size = () => { W = box.clientWidth; H = box.clientHeight; if (!W || !H || dead) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); draw(); };
    const ro = new ResizeObserver(size); ro.observe(box); size();
    return { cv: r.domElement,
      set(t) { const p = pos(t); p.forEach((q, i) => { balls[i].position.set(q[0], q[1], q[2]); arr[i * 3] = q[0]; arr[i * 3 + 1] = q[1]; arr[i * 3 + 2] = q[2]; }); lg.attributes.position.needsUpdate = true; draw(); },
      turn(d) { yaw += d; draw(); },
      kill() { if (dead) return; dead = true; ro.disconnect(); geo.dispose(); lg.dispose(); [mA, mB, mY, lm].forEach(m => m.dispose()); r.dispose(); r.domElement.remove(); } };
  }
  function foldSVG(box, N, pos) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '-16 -12 32 24'); svg.setAttribute('aria-hidden', 'true'); box.appendChild(svg);
    let yaw = 0.5, last = 0;
    const draw = () => { const p = pos(last).map(q => [q[0] * Math.cos(yaw) - q[2] * Math.sin(yaw), -q[1], q[0] * Math.sin(yaw) + q[2] * Math.cos(yaw)]);
      svg.innerHTML = `<path d="${p.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(2)} ${q[1].toFixed(2)}`).join('')}" fill="none" stroke="var(--ink2)" stroke-width=".18"/>` + p.map((q, i) => [q, i]).sort((a, b) => a[0][2] - b[0][2]).map(([q, i]) => `<circle cx="${q[0].toFixed(2)}" cy="${q[1].toFixed(2)}" r=".45" fill="${i === 0 ? 'var(--yel)' : (i < 14 || (i >= 18 && i < 32)) ? 'var(--blue)' : 'var(--ink2)'}"/>`).join(''); };
    return { cv: svg, set(t) { last = t; draw(); }, turn(d) { yaw += d; draw(); }, kill() { svg.remove(); } };
  }
  SP['2024-10'] = function (el, x, api) {
    style();
    const names = Object.keys(HOP), pats = names.map(k => HOP[k].join('').split('').map(c => c === '#' ? 1 : -1)), N = 100;
    const Wt = Array.from({ length: N }, () => new Float32Array(N));
    pats.forEach(p => { for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) if (a !== b) Wt[a][b] += p[a] * p[b] / N; });
    let s = pats[0].slice(), tab = 'h', foc = 0, order = [], oi = 0, acc = 0, flipped = -1, ft = 0, view = null, fplay = false;
    el.innerHTML = `<div class="hge">
      <div class="hge-ctl"><div class="seg" role="group" aria-label="발견 고르기"><button data-tab="h" aria-pressed="true">물리학상 · 홉필드 네트워크</button><button data-tab="a" aria-pressed="false">화학상 · 알파폴드</button></div></div>
      <div data-ph>
        <div class="hge-two"><div class="hge-col" style="justify-items:center"><div class="hge-hop" role="grid" aria-label="10×10 칸. 화살표로 움직이고 Enter나 Space로 칸을 뒤집어요." data-grid></div></div>
          <div class="hge-col"><div class="hge-chips" role="group" aria-label="저장된 기억 보기">${names.map((n, i) => `<button data-p="${i}">${n}</button>`).join('')}</div>
            <div class="hge-ctl"><button data-nz>잡음 30% 섞기</button><button class="btn pri" data-run>▶ 기억 떠올리기</button></div>
            <div class="hge-p"><p class="small">에너지가 낮아진 정도 (막대가 길수록 저장된 기억에 가까워요)</p><div class="hge-meter" aria-hidden="true"><i data-en></i></div><p style="margin-top:8px" data-hm aria-live="polite"></p></div></div></div>
        <p class="small" style="margin:8px 0 0">세 그림을 칸들 사이의 연결 세기(가중치)에 겹쳐 저장했어요. 망가진 그림에서 시작해도 칸 하나씩 ‘이웃들의 투표’를 따라 바뀌며 에너지가 낮은 골짜기, 곧 가장 닮은 기억으로 굴러가요. 힌턴의 볼츠만 머신은 이 생각에 확률을 더해 데이터를 배우게 했어요.</p></div>
      <div data-pa hidden>
        <div class="hge-two"><div class="hge-stage" data-st role="img" aria-label="아미노산 사슬이 접히는 그림"><span class="cap">끌어서 돌리기 · 노란 구슬이 사슬의 시작</span></div>
          <div class="hge-col"><div class="hge-p"><p class="small">입력: 아미노산 서열 ${EX}</p><p class="hge-seq">MKTAYIAKQR QISFVKSHFS RQLEERLGLI EVQAPILSRV</p></div>
            <div class="hge-sl"><label for="hge-af">접힘 <span data-fv></span></label><input id="hge-af" type="range" min="0" max="100" step="1" value="0" data-f></div>
            <div class="hge-ctl"><button class="btn pri" data-fp>▶ 접어 보기</button></div><p class="small" style="margin:0" data-fm></p></div></div></div>
      <div class="hge-stats"><div><b>1980년대</b><span>홉필드 네트워크·볼츠만 머신</span></div><div><b>약 2억 개</b><span>AlphaFold2로 구조를 예측한 단백질</span></div><div><b>200만 명+</b><span>190개국의 사용자</span></div><div><b>하루 차이</b><span>물리학상 10-08 · 화학상 10-09</span></div></div>
      <p class="hge-src">홉필드 네트워크는 실제로 계산해요(헤브 규칙으로 세 그림 저장, 칸을 하나씩 갱신). 그림 세 개와 접히는 사슬 모양은 단순화한 예시이며 실제 단백질이 아니에요. 수치: 노벨위원회 물리학상(2024-10-08)·화학상(2024-10-09) 보도자료.</p></div>`;
    const $ = q => el.querySelector(q), grid = $('[data-grid]');
    grid.innerHTML = [...Array(N)].map((_, k) => `<button role="gridcell" tabindex="${k ? -1 : 0}" data-i="${k}" aria-label="${Math.floor(k / 10) + 1}행 ${k % 10 + 1}열"></button>`).join('');
    const cells = [...grid.children];
    const energy = () => { let e = 0; for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) e -= 0.5 * Wt[a][b] * s[a] * s[b]; return e; };
    const eMin = Math.min(...pats.map(p => { let e = 0; for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) e -= 0.5 * Wt[a][b] * p[a] * p[b]; return e; }));
    const paint = () => {
      cells.forEach((c, k) => { c.className = (s[k] > 0 ? 'on' : '') + (k === flipped ? ' fl' : ''); c.setAttribute('aria-pressed', String(s[k] > 0)); });
      const e = energy(), best = pats.map(p => p.reduce((a, v, k) => a + (v === s[k] ? 1 : 0), 0)), bi = best.indexOf(Math.max(...best));
      $('[data-en]').style.width = clamp((e - 0) / (eMin || -1) * 100, 2, 100) + '%';
      $('[data-hm]').textContent = order.length ? `떠올리는 중… 가장 닮은 기억: ${names[bi]} (${best[bi]}% 일치)` : best[bi] === 100 ? `‘${names[bi]}’ 기억과 100% 같아요.` : `가장 닮은 기억: ‘${names[bi]}’ ${best[bi]}% 일치`;
    };
    const stepOne = () => { const a = order[oi++]; let h = 0; for (let b = 0; b < N; b++) h += Wt[a][b] * s[b]; const nv = h >= 0 ? 1 : -1; flipped = nv !== s[a] ? a : -1; s[a] = nv; };
    const sweep = () => { order = [...Array(N).keys()].sort(() => Math.random() - 0.5); oi = 0; };
    let changed = 0, rounds = 0;
    const tk = ticker(el, api, dt => {
      if (tab !== 'h') return false; acc += dt; let n = 0;
      while (acc > 0.012 && n < 6) { acc -= 0.012; n++; if (oi >= N) { rounds++; if (!changed || rounds > 8) { order = []; flipped = -1; paint(); $('[data-run]').disabled = false; return false; } changed = 0; sweep(); } stepOne(); if (flipped >= 0) changed++; }
      paint();
    });
    const run = () => { tk.stop(); sweep(); changed = 0; rounds = 0; if (still()) { for (let r = 0; r < 8; r++) { let ch = 0; sweep(); while (oi < N) { stepOne(); if (flipped >= 0) ch++; } if (!ch) break; } order = []; flipped = -1; paint(); return; } $('[data-run]').disabled = true; acc = 0; tk.start(); };
    const halt = () => { tk.stop(); order = []; flipped = -1; $('[data-run]').disabled = false; };
    el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { halt(); s = pats[+b.dataset.p].slice(); paint(); }));
    $('[data-nz]').addEventListener('click', () => { halt(); for (let k = 0; k < N; k++) if (Math.random() < 0.3) s[k] = -s[k]; paint(); });
    $('[data-run]').addEventListener('click', run);
    const flip = k => { halt(); s[k] = -s[k]; paint(); };
    cells.forEach((c, k) => c.addEventListener('click', () => flip(k)));
    grid.addEventListener('keydown', e => { const mv = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 10, ArrowUp: -10 }[e.key]; if (mv == null) return; e.preventDefault(); const nf = clamp(foc + mv, 0, N - 1); cells[foc].tabIndex = -1; foc = nf; cells[foc].tabIndex = 0; cells[foc].focus(); });
    grid.addEventListener('focusin', e => { const k = +(e.target.dataset.i || 0); cells[foc].tabIndex = -1; foc = k; cells[foc].tabIndex = 0; });
    /* AlphaFold tab: straight chain → hand-made fold (two helices + loops + strand) */
    const FN = 40;
    const target = [...Array(FN)].map((_, i) => {
      if (i < 14) { const a = i * 1.75; return [-2.4 + 1.5 * Math.cos(a), -4.2 + i * 0.6, 1.5 * Math.sin(a)]; }
      if (i < 18) { const u = (i - 13) / 5; return [-2.4 + u * 4.8, 4.2 + Math.sin(u * Math.PI) * 1.6, -0.6]; }
      if (i < 32) { const k = i - 18, a = k * 1.75 + 1; return [2.4 + 1.5 * Math.cos(a), 4 - k * 0.6, 1.5 * Math.sin(a)]; }
      const k = i - 32; return [1.6 - k * 0.85, -4.6 + Math.sin(k * 1.2) * 0.4, 3.2]; });
    const posAt = t => { const u = t * t * (3 - 2 * t); return target.map((q, i) => { const st = [(i - FN / 2) * 0.8, 0, 0], tw = (1 - u) * u * 3; return [st[0] + (q[0] - st[0]) * u + Math.sin(i * 0.7) * tw, st[1] + (q[1] - st[1]) * u + Math.cos(i * 0.5) * tw, st[2] + (q[2] - st[2]) * u]; }); };
    let fold = 0, vis = { v: true }, drag = null;
    const fdraw = () => { if (!view) return; view.set(fold); $('[data-f]').value = Math.round(fold * 100); $('[data-fv]').textContent = `${Math.round(fold * 100)}%`; $('[data-f]').setAttribute('aria-valuetext', `${Math.round(fold * 100)}%`); $('[data-fp]').textContent = fplay ? '❚❚ 멈춤' : '▶ 접어 보기';
      $('[data-fm]').textContent = fold < 0.05 ? '서열은 한 줄 글자일 뿐이에요. 이 줄이 어떤 3차원 모양으로 접힐지가 50년 묵은 문제였어요.' : fold < 0.95 ? '알파폴드2는 진화 정보와 아미노산 쌍 사이의 관계를 보고 거리를 추론하며 모양을 다듬어요.' : '파란 나선 두 개와 회색 고리·가닥. 모양이 곧 기능이라, 구조를 알면 약과 효소 연구가 빨라져요.'; };
    const ftk = ticker(el, api, dt => { if (tab !== 'a' || !view) return false; if (fplay) { fold = Math.min(1, fold + dt * 0.35); if (fold >= 1) fplay = false; } if (vis.v && !still()) view.turn(dt * 0.3); if (vis.v || fplay) fdraw(); if (!fplay && still()) return false; });
    const initA = () => {
      if (view) return; const box = $('[data-st]');
      try { view = has3D() ? foldGL(box, FN, posAt) : null; } catch (e) { view = null; }
      if (!view) view = foldSVG(box, FN, posAt);
      api.cleanup(() => view && view.kill()); vis = visible(box, api);
      const cv = view.cv; cv.addEventListener('pointerdown', e => { drag = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (_) { } }); cv.addEventListener('pointermove', e => { if (drag == null) return; view.turn((e.clientX - drag) * 0.01); drag = e.clientX; if (!ftk.on) fdraw(); }); cv.addEventListener('pointerup', () => { drag = null; });
    };
    $('[data-f]').addEventListener('input', e => { fplay = false; fold = +e.target.value / 100; fdraw(); });
    $('[data-fp]').addEventListener('click', () => { if (fplay) { fplay = false; fdraw(); return; } if (still()) { fold = 1; fdraw(); return; } if (fold >= 1) fold = 0; fplay = true; ftk.start(); });
    el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; pressAll(el, '[data-tab]', o => o === b); $('[data-ph]').hidden = tab !== 'h'; $('[data-pa]').hidden = tab !== 'a'; if (tab === 'a') { halt(); initA(); fdraw(); if (!still()) ftk.start(); } }));
    paint();
  };
  SP['2024-10'].title = '같은 주의 두 노벨상: 기억하는 그물과 접히는 사슬';
  SP['2024-10'].note = '노벨위원회 발표 · 그림과 사슬은 단순화한 예시';

  /* ======================================================================
     2026-05 · Erdős unit distance problem. Pair counts on a k×k integer grid are computed exactly (scale the grid so the chosen distance
     becomes 1). Exponents: Erdős's lattice gives n^(1+c/log log n) (exponent → 1); new construction ≥ n^(1+δ), δ = 0.014 (Sawin's
     refinement); upper bound O(n^(4/3)) (Spencer–Szemerédi–Trotter 1984). Month data + OpenAI post 2026-05-20.
     ====================================================================== */
  SP['2026-05'] = function (el, x, api) {
    style();
    let k = 8, m = 0;
    el.innerHTML = `<div class="hge">
      <div class="hge-two"><div class="hge-p" style="padding:8px"><svg class="hge-svg" viewBox="0 0 300 300" data-g role="img"></svg></div>
        <div class="hge-col"><div class="hge-sl"><label for="hge-uk">격자 크기 <span data-kv></span></label><input id="hge-uk" type="range" min="3" max="14" step="1" value="8" data-k></div>
          <p class="small" style="margin:0">어떤 거리를 ‘1’로 삼을까요? (격자를 줄여 그 거리를 1로 맞춰요)</p><div class="hge-chips" role="group" aria-label="거리 고르기" data-ms></div>
          <div class="hge-p"><p class="hge-big" data-cnt></p><p class="small" data-msg></p></div></div></div>
      <h3>점이 많아질수록 ‘점 하나당 단위 거리 짝’은?</h3>
      <div class="hge-p"><svg class="hge-svg" viewBox="0 0 320 120" data-gr role="img" aria-label="격자 크기별 점 하나당 최대 짝 수"></svg><p class="small" style="margin-top:6px">격자에서 가장 좋은 거리를 고를 때 점 하나당 짝 수예요(직접 계산). 아주 천천히 늘어요. 에르되시는 이런 격자가 사실상 최선이라 봤어요.</p></div>
      <div class="hge-p"><p class="small" style="margin-bottom:8px">짝 수 ≈ n의 몇 제곱? (지수 비교)</p><div class="hge-bars">${bars([{ n: '에르되시 격자: 1 + c/log log n → 1', v: 1.0 }, { n: '2026 AI 구성: 1 + δ, δ = 0.014', v: 1.014, hi: 1 }, { n: '증명된 상한 4/3 (1984)', v: 4 / 3 }], 4 / 3, v => v.toFixed(3))}</div>
        <p class="small" style="margin-top:8px">0.014는 작아 보여도, n이 커질수록 ‘1에 가까워진다’는 예상과 달리 1보다 확실히 큰 지수를 끝까지 지킨다는 뜻이에요. 그래서 추측이 뒤집혔어요.</p></div>
      <p class="hge-src">격자의 짝 수는 이 페이지에서 직접 센 값이에요. 지수 1+c/log log n은 에르되시(1946)의 격자 구성, δ=0.014(윌 소인의 정밀화)와 상한 O(n^(4/3))는 OpenAI 발표(2026-05-20)와 이 달 자료에서 가져왔어요. 막대 길이는 지수 비교용이에요.</p></div>`;
    const $ = s => el.querySelector(s);
    const counts = kk => { const pts = []; for (let i = 0; i < kk; i++) for (let j = 0; j < kk; j++) pts.push([i, j]); const c = new Map(); for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) { const d = (pts[a][0] - pts[b][0]) ** 2 + (pts[a][1] - pts[b][1]) ** 2; c.set(d, (c.get(d) || 0) + 1); } return { pts, c }; };
    const draw = () => {
      const { pts, c } = counts(k), top = [...c.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 5);
      if (!c.has(m)) m = top[0][0];
      $('[data-ms]').innerHTML = [...new Set([1, ...top.map(t => t[0])])].slice(0, 6).map(d => `<button data-m="${d}" aria-pressed="${d === m}">√${d} · ${c.get(d) || 0}쌍</button>`).join('');
      $('[data-ms]').querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { m = +b.dataset.m; draw(); }));
      const S = 270 / Math.max(1, k - 1), o0 = 15, P = q => [o0 + q[0] * S, o0 + q[1] * S];
      let o = ''; const n = pts.length; let e = 0;
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const d = (pts[a][0] - pts[b][0]) ** 2 + (pts[a][1] - pts[b][1]) ** 2; if (d !== m) continue; e++; const [x1, y1] = P(pts[a]), [x2, y2] = P(pts[b]); o += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--blue)" stroke-width="${k > 10 ? 1 : 1.5}" opacity=".55"/>`; }
      o += pts.map(q => { const [cx, cy] = P(q); return `<circle cx="${cx}" cy="${cy}" r="${k > 10 ? 2.6 : 3.6}" fill="var(--ink)"/>`; }).join('');
      $('[data-g]').innerHTML = o; $('[data-g]').setAttribute('aria-label', `${k}×${k} 격자 ${n}개 점, 거리 √${m}인 짝 ${e}개`);
      $('[data-kv]').textContent = `${k}×${k} = 점 ${n}개`; $('[data-k]').setAttribute('aria-valuetext', `점 ${n}개`);
      $('[data-cnt]').innerHTML = `${e.toLocaleString('ko-KR')}<small>쌍 · 점 하나당 ${(e / n).toFixed(2)}</small>`;
      const best = top[0][0];
      $('[data-msg]').textContent = m === best ? `이 격자에서는 √${best}이 가장 많이 나오는 거리예요. ${best} = 여러 방법의 ‘두 제곱수의 합’이라 방향이 많아요.` : `√${best}을 골라 보세요. 더 많은 짝이 생겨요.`;
    };
    const graph = () => { const xs = []; for (let kk = 3; kk <= 14; kk++) { const { pts, c } = counts(kk); xs.push([kk, Math.max(...c.values()) / pts.length]); }
      const mx = Math.max(...xs.map(q => q[1])); let o = '';
      xs.forEach(([kk, v], i) => { const bx = 18 + i * 25, h = v / mx * 80; o += `<rect x="${bx}" y="${96 - h}" width="17" height="${h}" rx="3" fill="${kk === k ? 'var(--blue)' : 'var(--ink2)'}" opacity="${kk === k ? 1 : .55}"/><text x="${bx + 8.5}" y="112" font-size="9.5" text-anchor="middle" fill="var(--ink2)">${kk * kk}</text><text x="${bx + 8.5}" y="${92 - h}" font-size="9" text-anchor="middle" fill="var(--ink2)">${v.toFixed(1)}</text>`; });
      $('[data-gr]').innerHTML = o; };
    $('[data-k]').addEventListener('input', e => { k = +e.target.value; m = 0; draw(); graph(); });
    draw(); graph();
  };
  SP['2026-05'].title = '거리가 정확히 1인 짝은 최대 몇 개일까';
  SP['2026-05'].note = 'OpenAI 발표·수학자 검증 수치 · 격자 짝 수는 직접 계산';

  /* ======================================================================
     2026-08 · Korean sovereign foundation model, 2nd evaluation. Weights 40 (AAII 25 + NIA 15) / experts 35 / users 25; AAII scores;
     Motif 65.8 total; citizen panel 200 selected, 185 responded (month data: Edaily, Money Today, Asia Economy 2026-08-18).
     The two teams and their sub-scores are 가상 (단순화한 예시) to show how weights can flip a ranking.
     ====================================================================== */
  const KT = [{ n: '가 팀 (지표 강함)', s: [92, 70, 48] }, { n: '나 팀 (사용자 강함)', s: [66, 72, 86] }];
  SP['2026-08'] = function (el, x, api) {
    style(); const esc = api.esc;
    const D = (x.viz && x.viz.data && x.viz.data.items) || [];
    let w = [40, 35, 25];
    el.innerHTML = `<div class="hge">
      <h3 style="margin:0">글로벌 지표(AAII)로 본 거리</h3>
      <div class="hge-p"><div class="hge-bars">${bars(D.map(d => ({ n: esc(d.name), v: +d.value, hi: /모티프|솔라|A\.X|EXAONE/.test(d.name) })), 70, v => v + '점')}</div><p class="small" style="margin-top:8px">파란 막대가 한국 모델이에요. 지표 1위였던 모티프 3도 종합 65.8점으로 탈락했어요. 사용자 평가가 낮았기 때문이에요.</p></div>
      <h3>배점을 바꾸면 순위가 바뀔까? ${EX}</h3>
      <div class="hge-two"><div class="hge-col">${['벤치마크 (AAII 25 + NIA 15)', '전문가 평가', '사용자 평가 (국민 평가단 포함)'].map((t, i) => `<div class="hge-sl"><label for="hge-kw${i}">${t} <span data-wv="${i}"></span></label><input id="hge-kw${i}" type="range" min="0" max="60" step="5" value="${w[i]}" data-w="${i}"></div>`).join('')}<div class="hge-ctl"><button data-off>실제 배점 40 · 35 · 25로</button></div></div>
        <div class="hge-col"><div class="hge-p" data-tm aria-live="polite"></div></div></div>
      <div class="hge-stats"><div><b>40 · 35 · 25</b><span>벤치마크 · 전문가 · 사용자 (100점)</span></div><div><b>185 / 200명</b><span>국민 평가단 응답 / 선정</span></div><div><b>3팀</b><span>3차 진출 · 최종 2팀 선정 예정</span></div><div><b>약 1,000장</b><span>팀당 B200 GPU 지원 (보도)</span></div></div>
      <p class="hge-src">가 팀·나 팀과 세부 점수는 배점의 효과를 보여 주려 만든 가상의 예시예요(실제 팀 점수 아님). 배점·AAII 점수·65.8점·평가단 인원은 이데일리·머니투데이·아시아경제(2026-08-18) 보도에서 가져왔어요.</p></div>`;
    const $ = s => el.querySelector(s);
    const draw = () => {
      const sum = w.reduce((a, b) => a + b, 0) || 1, nw = w.map(v => v / sum * 100), tot = KT.map(t => t.s.reduce((a, v, i) => a + v * nw[i] / 100, 0)), win = tot[0] >= tot[1] ? 0 : 1;
      w.forEach((v, i) => { $(`[data-wv="${i}"]`).textContent = `${v} → ${nw[i].toFixed(0)}점`; $(`[data-w="${i}"]`).setAttribute('aria-valuetext', `${v}, 환산 ${nw[i].toFixed(0)}점`); });
      $('[data-tm]').innerHTML = `<div class="hge-bars">${bars(KT.map((t, i) => ({ n: t.n, v: tot[i], hi: i === win })), 100, v => v.toFixed(1))}</div>
        <p class="small" style="margin-top:10px">세부 점수(만점 대비 %): ${KT.map(t => `${t.n.split(' (')[0]} ${t.s.join(' · ')}`).join(' / ')}</p>
        <p style="margin-top:8px"><b>${KT[win].n.split(' (')[0]}</b>이 앞서요. ${Math.abs(tot[0] - tot[1]) < 1.5 ? '차이가 아주 작아요. 배점 몇 점이 결과를 가를 수 있어요.' : win === 0 ? '벤치마크 비중이 크면 지표에 강한 팀이 유리해요.' : '사용자 평가 비중이 크면 실제로 쓰기 좋은 팀이 유리해요.'}</p>`;
    };
    el.querySelectorAll('[data-w]').forEach(s => s.addEventListener('input', e => { w[+s.dataset.w] = +e.target.value; draw(); }));
    $('[data-off]').addEventListener('click', () => { w = [40, 35, 25]; w.forEach((v, i) => { $(`[data-w="${i}"]`).value = v; }); draw(); });
    draw();
  };
  SP['2026-08'].title = '점수는 높은데 왜 떨어졌을까: 배점 실험';
  SP['2026-08'].note = '보도된 배점·AAII 점수 · 두 팀은 가상의 단순화한 예시';
})();
