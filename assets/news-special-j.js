/* special scenes (j) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2016-08 DGX-1 GPU slots · 2016-12 Universe pixels → mouse · 2017-02 TF 1.0 dataflow graph + GPU scaling race ·
   2017-05 Elo gap → win odds · 2017-08 last-hit + climb to the pros · 2017-09 Face ID dots & matching · 2017-11 Waymo odometers ·
   2018-03 sentence vs document evaluation · 2018-08 benchmark vs The International · 2019-03 three Turing labs (conv, backprop, word vectors) ·
   2019-04 45,000 years of self-play · 2019-05 OECD five principles sorter · 2019-07 capped profit + compute doubling ·
   2020-03 Agent57 mean vs minimum + policy picker · 2020-07 cherry-picked demos · 2020-08 coin-flip judges ·
   2020-09 API vs licence doors · 2021-02 team timeline · 2021-07 AlphaFold DB scale + folding · 2021-11 waitlist vs sign-up.
   Facts come from the month object (x) or the primary sources named in each caption. Hand-made parts are tagged "단순화한 예시".
   Korean UI, 390px, keyboard reachable, prefers-reduced-motion, loops stop with the element. */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EX = '<span class="hgj-ex">단순화한 예시</span>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ko = (v, d = 1) => (+v).toLocaleString('ko-KR', { maximumFractionDigits: d });
  const CSS = `
.hgj{display:grid;gap:14px}
.hgj h3{font-size:18px;margin:6px 0 0}
.hgj h4{font-size:16px;margin:0 0 8px;line-height:1.35}
.hgj-p{background:var(--bg);border-radius:14px;padding:14px 16px;min-width:0}
.hgj-p p{margin:0;font-size:15px}
.hgj-p p+p{margin-top:8px}
.hgj-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hgj .seg{flex-wrap:wrap;max-width:100%}
.hgj-two{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start}
.hgj-col{display:grid;gap:12px;align-content:start;min-width:0}
.hgj-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hgj-ex{display:inline-block;font-size:12px;font-weight:600;padding:1px 8px;border-radius:999px;background:var(--bg3);color:var(--ink2);margin-left:6px;vertical-align:2px;white-space:nowrap}
.hgj [hidden]{display:none!important}
.hgj-sl{display:grid;gap:2px}
.hgj-sl label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}
.hgj-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hgj input[type=range]{width:100%;accent-color:var(--blue);min-height:32px;margin:0}
.hgj-big{font-size:30px;font-weight:700;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums}
.hgj-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hgj-svg{display:block;width:100%;height:auto}
.hgj-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px}
.hgj-stats div{background:var(--bg);border-radius:12px;padding:10px 12px}
.hgj-stats b{display:block;font-size:21px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.25}
.hgj-stats span{font-size:13px;color:var(--ink2)}
.hgj-bars{display:grid;gap:8px}
.hgj-bar{display:grid;grid-template-columns:9em minmax(0,1fr) 4.8em;gap:10px;align-items:center;font-size:14px}
.hgj-bar>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hgj-bar .t{position:relative;height:16px;border-radius:8px;background:var(--bg3);overflow:hidden}
.hgj-bar .t i{display:block;height:100%;background:var(--ink2);border-radius:0 8px 8px 0;transition:width .5s cubic-bezier(.2,.8,.2,1)}
.hgj-bar .t u{position:absolute;top:0;bottom:0;width:2px;background:var(--ink);opacity:.55}
.hgj-bar.hi .t i{background:var(--blue)}
.hgj-bar.y .t i{background:var(--yel)}
.hgj-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hgj-stage{position:relative;border-radius:16px;overflow:hidden;background:var(--bg);touch-action:manipulation}
.hgj-stage:focus-visible,.hgj-cv:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.hgj-cv{display:block;width:100%;border-radius:12px;background:var(--bg3)}
.hgj-chipline{display:flex;flex-wrap:wrap;gap:5px;align-items:center}
.hgj-chipline span{padding:3px 9px;border-radius:8px;background:var(--bg3);font-size:14px}
.hgj-chipline span.f{background:var(--blueb);color:#fff}
.hgj-chipline span.y{background:var(--yel);color:#14171f}
.hgj-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--ink2)}
.hgj-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.hgj-code{font:500 13px/1.7 var(--mono);background:var(--bg3);border-radius:12px;padding:10px 12px;overflow-wrap:anywhere;white-space:pre-wrap;margin:0}
.hgj-code b{color:var(--blue);font-weight:700}
.hgj-opt{display:grid;gap:6px}
.hgj .hgj-opt button{justify-content:flex-start;text-align:left;min-height:46px;height:auto;padding:9px 14px;border-radius:12px;background:var(--bg3);font-size:15px;font-weight:500;line-height:1.45}
.hgj .hgj-opt button:hover{background:color-mix(in srgb,var(--blue) 12%,var(--bg))}
.hgj .hgj-opt button.ok{background:var(--blueb);color:#fff}
.hgj .hgj-opt button.no{background:var(--ink2);color:var(--bg)}
.hgj-card{background:var(--bg);border-radius:16px;padding:14px 16px;display:grid;gap:6px;animation:hgjPop .35s both}
.hgj-slots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;background:var(--bg3);padding:10px;border-radius:12px}
.hgj .hgj-slots button{min-height:54px;height:auto;border-radius:8px;background:var(--bg);color:var(--ink2);font:600 13px var(--mono);justify-content:center;padding:4px}
.hgj-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.hgj .hgj-tabs button{min-height:56px;height:auto;border-radius:12px;background:var(--bg);font-size:14px;line-height:1.3;padding:8px;justify-content:center;text-align:center}
.hgj-grid{display:grid;gap:2px}
.hgj .hgj-grid button{min-height:0;height:auto;aspect-ratio:1;padding:0;border-radius:3px;background:var(--bg3)}
.hgj-fm{display:grid;gap:2px}
.hgj-fm i{display:block;aspect-ratio:1;border-radius:3px;background:var(--bg3)}
.hgj-doc{font-size:15px;line-height:1.8;word-break:keep-all}
.hgj-doc mark{background:var(--yel);color:#14171f;border-radius:4px;padding:0 3px}
.hgj-flow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.hgj-flow span{padding:6px 10px;border-radius:10px;background:var(--bg3);font-size:14px;transition:background .25s,color .25s}
.hgj-flow span.on{background:var(--blueb);color:#fff}
.hgj-flow span.done{background:color-mix(in srgb,var(--blue) 22%,var(--bg))}
.hgj-flow em{font-style:normal;color:var(--ink2)}
@keyframes hgjPop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(max-width:760px){.hgj-two{grid-template-columns:minmax(0,1fr)}.hgj-big{font-size:26px}}
@media(max-width:520px){.hgj .seg{border-radius:18px}.hgj .seg button{padding:0 10px;font-size:14px}.hgj-bar{grid-template-columns:6.8em minmax(0,1fr) 4.4em;font-size:13px}.hgj .hgj-tabs button{font-size:13px}}
@media(prefers-reduced-motion:reduce){.hgj *{animation:none!important;transition:none!important}}`;
  const style = () => { if (document.getElementById('hgj-css')) return; const s = document.createElement('style'); s.id = 'hgj-css'; s.textContent = CSS; document.head.appendChild(s); };
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const seg = (name, label, items, cur) => `<div class="seg" role="group" aria-label="${label}">${items.map(([v, t]) => `<button data-${name}="${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div>`;
  const onSeg = (el, name, fn) => el.querySelectorAll(`[data-${name}]`).forEach(b => b.addEventListener('click', () => { el.querySelectorAll(`[data-${name}]`).forEach(o => o.setAttribute('aria-pressed', String(o === b))); fn(b.dataset[name], b); }));
  const bars = (rows, max, fmtv) => rows.map(r => `<div class="hgj-bar${r.hi ? ' hi' : ''}${r.y ? ' y' : ''}"><span title="${r.n}">${r.n}</span><span class="t"><i style="width:${clamp(r.v / max * 100, 0, 100).toFixed(1)}%"></i>${r.m != null ? `<u style="left:${clamp(r.m / max * 100, 0, 99.5).toFixed(1)}%"></u>` : ''}</span><b>${fmtv ? fmtv(r.v) : ko(r.v)}</b></div>`).join('');
  const cssCol = (el, v) => { const s = document.createElement('span'); s.style.cssText = 'display:none;color:' + v; el.appendChild(s); const c = getComputedStyle(s).color; s.remove(); return c; };
  const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const fitCanvas = cv => { const w = cv.clientWidth || 300, h = cv.clientHeight || 150, d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, w, h }; };
  const onResize = (box, api, fn) => { if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => fn()); ro.observe(box); api.cleanup(() => ro.disconnect()); } };
  const cols = el => ({ ink: cssCol(el, 'var(--ink)'), ink2: cssCol(el, 'var(--ink2)'), bg: cssCol(el, 'var(--bg)'), bg3: cssCol(el, 'var(--bg3)'), blue: cssCol(el, 'var(--blue)'), yel: cssCol(el, 'var(--yel)') });
  const fillA = (g, c, a, fn) => { g.globalAlpha = a; g.fillStyle = c; fn(); g.globalAlpha = 1; };

  /* ======================================================================
     2016-08 · DGX-1 (month data): 8 × Tesla P100 16GB, 170 TFLOPS FP16 peak, $129,000, "250 x86 servers" claim, 15.3B transistors.
     Per-GPU peak = 170/8. The work-lane animation is a 단순화한 예시 (ideal scaling at peak).
     ====================================================================== */
  SP['2016-08'] = function (el, x, api) {
    style();
    const PER = 170 / 8; let on = [true, false, false, false, false, false, false, false], view = 'one', ph = 0, done = 0;
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-p"><h4>칸을 눌러 P100 GPU를 꽂아 보세요 ${EX}</h4>
        <div class="hgj-slots" role="group" aria-label="DGX-1의 GPU 여덟 칸">${on.map((_, i) => `<button data-s="${i}" aria-pressed="false" aria-label="GPU 칸 ${i + 1}">${i + 1}</button>`).join('')}</div>
        <canvas class="hgj-cv" data-cv style="height:104px;margin-top:10px" aria-hidden="true"></canvas>
        <div class="hgj-ctl" style="margin-top:10px"><button class="btn pri" data-all>8개 모두 꽂기</button><button class="btn" data-one>1개만</button></div></div>
        <div class="hgj-col"><div class="hgj-big" data-pf aria-live="polite"></div><p class="small" style="margin:0" data-pm></p><div class="hgj-bars" data-bars></div>
          <p class="small" style="margin:0">한 칸 = GPU 하나. 줄마다 흘러가는 네모는 GPU가 나눠 맡은 학습 묶음이에요. 최댓값 기준이라 실제 학습은 이보다 느려요.</p></div></div>
      <h3>“x86 서버 250대 분량”이라는 주장</h3>
      ${seg('vw', '비교 고르기', [['one', 'DGX-1 한 대'], ['many', 'x86 서버 250대']], 'one')}
      <div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 340 128" data-sv role="img"></svg><p class="small" style="margin:6px 0 0" data-vm></p></div>
      <div class="hgj-stats"><div><b>8개</b><span>Tesla P100 (각 16GB)</span></div><div><b>170 테라플롭스</b><span>FP16 최대 연산</span></div><div><b>12만 9천 달러</b><span>정가(보도)</span></div><div><b>153억 개</b><span>P100 한 개의 트랜지스터</span></div></div>
      <p class="hgj-src">GPU 한 개 값은 170 ÷ 8로 나눈 최댓값이고, 흐르는 그림은 단순화한 예시예요. 출처: NVIDIA 보도자료(2016-04-05, DGX-1·P100), TOP500 “NVIDIA Delivers DGX-1 to OpenAI”(2016-08-15). ‘250대’는 엔비디아의 주장이에요.</p></div>`;
    const $ = q => el.querySelector(q), cv = $('[data-cv]');
    const n = () => on.filter(Boolean).length;
    const paint = () => {
      const { g, w, h } = fitCanvas(cv), C = cols(el), k = n();
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) {
        const y = 6 + i * 12, a = on[i];
        fillA(g, a ? C.blue : C.ink2, a ? 0.12 : 0.08, () => g.fillRect(0, y, w, 9));
        if (!a) continue;
        g.fillStyle = C.blue;
        for (let j = 0; j < 7; j++) { const xx = ((ph * 60 + j * w / 7 + i * 13) % (w + 20)) - 20; g.fillRect(xx, y + 1, 14, 7); }
      }
      g.fillStyle = C.ink; g.font = '600 11px sans-serif'; g.textAlign = 'right'; g.fillText(`처리한 묶음 ${Math.floor(done)}`, w - 6, h - 2);
      return k;
    };
    const draw = () => {
      const k = n();
      el.querySelectorAll('[data-s]').forEach((b, i) => { b.setAttribute('aria-pressed', String(on[i])); b.textContent = on[i] ? 'P100' : String(i + 1); });
      $('[data-pf]').innerHTML = `${ko(k * PER, 1)}<small>테라플롭스 (FP16 최대)</small>`;
      $('[data-pm]').textContent = k ? `GPU ${k}개 · 메모리 ${16 * k}GB · GPU 한 개의 ${k}배` : 'GPU가 없으면 서버는 아무것도 못 해요.';
      $('[data-bars]').innerHTML = bars([{ n: 'P100 1개', v: PER }, { n: `지금 ${k}개`, v: k * PER, hi: true }, { n: 'DGX-1 가득', v: 170 }], 170, v => ko(v, 0));
      paint();
    };
    const tk = ticker(el, api, dt => { ph += dt; done += dt * n() * 2; paint(); });
    const vs = () => {
      let o = '';
      if (view === 'one') { o += `<rect x="110" y="20" width="120" height="88" rx="10" fill="var(--ink)"/>`; for (let i = 0; i < 8; i++) o += `<rect x="${122 + (i % 4) * 25}" y="${36 + Math.floor(i / 4) * 30}" width="20" height="22" rx="3" fill="var(--blueb)"/>`; o += `<text x="170" y="122" text-anchor="middle" font-size="12" fill="var(--ink2)">DGX-1 1대 · 12만 9천 달러</text>`; }
      else { for (let i = 0; i < 250; i++) o += `<rect x="${8 + (i % 25) * 13}" y="${8 + Math.floor(i / 25) * 10.4}" width="10" height="7.5" rx="1.5" fill="var(--ink2)" opacity=".55"/>`; o += `<text x="170" y="122" text-anchor="middle" font-size="12" fill="var(--ink2)">x86 서버 250대 (한 칸 = 1대)</text>`; }
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', view === 'one' ? 'GPU 8개가 든 서버 한 대' : '작은 서버 250대');
      $('[data-vm]').textContent = view === 'one' ? '엔비디아는 이 한 대가 x86 서버 250대 분량의 처리량을 낸다고 주장했어요. 딥러닝처럼 같은 계산을 크게 반복하는 일에 맞춘 비교예요.' : '방 하나를 채울 서버를 상자 하나로: 연구소가 데이터센터 없이도 큰 실험을 시작할 수 있게 됐다는 뜻이었어요.';
    };
    el.querySelectorAll('[data-s]').forEach((b, i) => b.addEventListener('click', () => { on[i] = !on[i]; draw(); }));
    $('[data-all]').addEventListener('click', () => { on = on.map(() => true); draw(); });
    $('[data-one]').addEventListener('click', () => { on = on.map((_, i) => i === 0); draw(); });
    onSeg(el, 'vw', v => { view = v; vs(); });
    onResize(cv, api, paint);
    draw(); vs(); if (!still()) tk.start();
  };
  SP['2016-08'].title = 'GPU 여덟 칸을 채우면';
  SP['2016-08'].note = '사양은 엔비디아 발표 · 흐름 그림은 단순화한 예시';

  /* ======================================================================
     2016-12 · Universe (month data): agents see VNC pixels and send keyboard/mouse; ~1,000 environments, 100 Flash games with
     reward rules, 80 Mini World of Bits web tasks. The "click the button" screen is a 단순화한 예시 in the spirit of MiniWoB.
     ====================================================================== */
  SP['2016-12'] = function (el, x, api) {
    style();
    const W = 160, H = 100, LB = ['확인', '취소', '다음', '이전', '저장'], r = rng(1205);
    let btns = [], target = '', cx = 80, cy = 50, eye = 'human', log = [], ep = 0, win = 0, flash = 0;
    el.innerHTML = `<div class="hgj">
      ${seg('eye', '화면 보기', [['human', '사람이 보는 화면'], ['agent', 'AI가 받는 픽셀']], 'human')}
      <div class="hgj-two"><div class="hgj-p"><canvas class="hgj-cv" data-cv tabindex="0" style="aspect-ratio:16/10;cursor:crosshair" role="img" aria-label="원격 화면. 화살표 키로 커서를 옮기고 Enter로 클릭해요"></canvas></div>
        <div class="hgj-col"><div class="hgj-p"><h4>웹 과제 하나 ${EX}</h4><p>화면 위쪽 지시를 읽고 맞는 버튼을 누르세요. AI도 똑같이 화면 픽셀만 보고, 마우스·키보드 신호를 보내 풀어야 했어요.</p></div>
          <pre class="hgj-code" data-log aria-live="polite"></pre>
          <div class="hgj-ctl"><button class="btn pri" data-rnd>무작위 에이전트 50번</button><button class="btn" data-new>새 과제</button></div><div class="hgj-big" data-sc></div></div></div>
      <h3>처음 담긴 환경 (한 칸 = 플래시 게임 1개)</h3>
      <div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 340 172" data-wf role="img" aria-label="플래시 게임 1,000개 중 보상 규칙이 붙은 100개"></svg><div class="hgj-leg" style="margin-top:6px"><span><i style="background:var(--blue)"></i>보상 규칙이 붙은 게임 100개</span><span><i style="background:var(--bg3)"></i>나머지</span><span><i style="background:var(--ink)"></i>웹 과제(MiniWoB) 80개</span></div></div>
      <p class="hgj-src">화면 과제는 MiniWoB 형식을 흉내 낸 단순화한 예시예요. 숫자: OpenAI “Universe”(2016-12-05), github.com/openai/universe. 보상 규칙이 있어야 강화학습이 바로 ‘잘했다/못했다’를 배울 수 있어요.</p></div>`;
    const $ = q => el.querySelector(q), cv = $('[data-cv]'), small = document.createElement('canvas'); small.width = 40; small.height = 25;
    const newTask = () => {
      const pick = LB.slice().sort(() => r() - 0.5).slice(0, 3); target = pick[Math.floor(r() * 3)];
      btns = pick.map((t, i) => ({ t, x: 10 + i * 50 + Math.floor(r() * 12), y: 38 + Math.floor(r() * 40), w: 34, h: 16 }));
    };
    const scene = (g, C) => {
      g.fillStyle = C.bg; g.fillRect(0, 0, W, H); g.fillStyle = C.bg3; g.fillRect(0, 0, W, 24);
      g.fillStyle = C.ink; g.font = '600 9px sans-serif'; g.textAlign = 'left'; g.fillText(`‘${target}’ 버튼을 누르세요`, 6, 15);
      btns.forEach(b => { g.fillStyle = C.blue; g.fillRect(b.x, b.y, b.w, b.h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '600 8px sans-serif'; g.fillText(b.t, b.x + b.w / 2, b.y + 11); });
    };
    const draw = () => {
      const { g, w, h } = fitCanvas(cv), C = cols(el), s = w / W;
      g.clearRect(0, 0, w, h);
      if (eye === 'human') { g.save(); g.scale(s, h / H); scene(g, C); g.restore(); }
      else { const sg = small.getContext('2d'); sg.setTransform(40 / W, 0, 0, 25 / H, 0, 0); scene(sg, C); g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, w, h); g.imageSmoothingEnabled = true; g.fillStyle = C.ink; g.font = '600 11px sans-serif'; g.textAlign = 'left'; g.fillText('40×25 픽셀로 줄인 화면 (예시)', 6, h - 6); }
      const px = cx * s, py = cy * h / H; g.fillStyle = flash > 0 ? C.yel : C.ink; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 10, py + 12); g.lineTo(px + 4, py + 11); g.lineTo(px, py + 16); g.closePath(); g.fill();
      $('[data-log]').textContent = log.slice(-5).join('\n') || 'PointerEvent(x, y, 버튼)  ← AI가 보내는 신호\nKeyEvent(키, 눌림)';
      $('[data-sc]').innerHTML = `${win}<small>/ ${ep}번 성공</small>`;
    };
    const click = (auto) => {
      const hit = btns.find(b => cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h), ok = hit && hit.t === target;
      ep++; if (ok) win++;
      if (!auto) { log.push(`PointerEvent(x=${Math.round(cx)}, y=${Math.round(cy)}, 버튼=1)`, `→ 보상 ${ok ? '+1  성공' : '0  ' + (hit ? '다른 버튼' : '빈 곳')}`); flash = 1; setTimeout(() => { flash = 0; if (el.isConnected) draw(); }, 200); }
      newTask();
    };
    cv.addEventListener('pointerdown', e => { const b = cv.getBoundingClientRect(); cx = (e.clientX - b.left) / b.width * W; cy = (e.clientY - b.top) / b.height * H; click(false); draw(); });
    cv.addEventListener('keydown', e => { const k = e.key, d = 4; if (k.startsWith('Arrow')) { e.preventDefault(); if (k === 'ArrowLeft') cx -= d; if (k === 'ArrowRight') cx += d; if (k === 'ArrowUp') cy -= d; if (k === 'ArrowDown') cy += d; cx = clamp(cx, 0, W); cy = clamp(cy, 0, H); log.push(`KeyEvent(${k}) → 커서 (${Math.round(cx)}, ${Math.round(cy)})`); draw(); } else if (k === 'Enter' || k === ' ') { e.preventDefault(); click(false); draw(); } });
    $('[data-rnd]').addEventListener('click', () => { const e0 = ep, w0 = win; for (let i = 0; i < 50; i++) { cx = r() * W; cy = r() * H; click(true); } log.push(`무작위 클릭 50번 → ${win - w0}번 성공 (${Math.round((win - w0) / (ep - e0) * 100)}%)`, '보상 신호를 보며 배워야 나아져요'); draw(); });
    $('[data-new]').addEventListener('click', () => { newTask(); draw(); });
    onSeg(el, 'eye', v => { eye = v; draw(); });
    let o = ''; for (let i = 0; i < 1000; i++) o += `<rect x="${(i % 50) * 6.8}" y="${Math.floor(i / 50) * 6.8}" width="5.6" height="5.6" rx="1" fill="${i < 100 ? 'var(--blue)' : 'var(--bg3)'}"/>`;
    for (let i = 0; i < 80; i++) o += `<rect x="${(i % 40) * 6.8}" y="${142 + Math.floor(i / 40) * 6.8}" width="5.6" height="5.6" rx="1" fill="var(--ink)"/>`;
    o += `<text x="340" y="168" text-anchor="end" font-size="10" fill="var(--ink2)">웹 과제 80개</text>`;
    $('[data-wf]').innerHTML = o;
    onResize(cv, api, draw); newTask(); draw();
  };
  SP['2016-12'].title = '픽셀을 보고 마우스를 누르는 AI';
  SP['2016-12'].note = '환경 수는 OpenAI 발표 · 화면 과제는 단순화한 예시';

  /* ======================================================================
     2017-02 · TensorFlow 1.0 (month data): Inception v3 7.3× on 8 GPUs, 58× on 64 GPUs; 6,000+ repos; XLA, tf.keras, tfdbg.
     Part A runs a real tiny graph (relu(xW+b)) in TF 1.x style; the numbers in W, b are a 단순화한 예시.
     ====================================================================== */
  SP['2017-02'] = function (el, x, api) {
    style();
    const Wm = [[0.5, -1], [1, 0.5]], B = [0.2, -0.3];
    let x1 = 1.5, st = 0, t = 0, race = 0;
    const N = { x: [30, 40], W: [30, 120], mm: [130, 80], b: [130, 150], add: [220, 115], relu: [305, 115] };
    const E = [['x', 'mm', 1], ['W', 'mm', 1], ['mm', 'add', 2], ['b', 'add', 2], ['add', 'relu', 3]];
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-p"><h4>먼저 그래프를 그리고, 나중에 흘려보내요 ${EX}</h4><svg class="hgj-svg" viewBox="0 0 340 180" data-g role="img" aria-label="계산 그래프: x와 W를 곱하고 b를 더한 뒤 relu"></svg>
        <div class="hgj-sl"><label for="hgj-tf-x">입력 x₁ <span data-xv></span></label><input id="hgj-tf-x" type="range" min="-2" max="2" step="0.5" value="1.5" data-x></div>
        <div class="hgj-ctl" style="margin-top:6px"><button class="btn pri" data-run>sess.run(y) ▶</button></div></div>
        <pre class="hgj-code" data-code></pre></div>
      <h3>GPU를 늘리면 얼마나 빨라질까 (Inception v3 학습)</h3>
      <div class="hgj-p"><div class="hgj-bars" data-rc></div><div class="hgj-leg" style="margin-top:8px"><span><i style="background:var(--blue)"></i>실제 보고된 속도</span><span><i style="background:var(--ink);width:3px"></i>GPU 수만큼 빨라졌다면(이상)</span></div>
        <div class="hgj-ctl" style="margin-top:10px"><button class="btn pri" data-go>같은 학습, 동시에 출발</button></div><p class="small" style="margin:8px 0 0" data-rm></p></div>
      <div class="hgj-stats"><div><b>6,000개+</b><span>텐서플로를 쓰던 공개 저장소</span></div><div><b>7.3배</b><span>GPU 8개</span></div><div><b>58배</b><span>GPU 64개(분산)</span></div><div><b>pip 한 줄</b><span>pip install tensorflow</span></div></div>
      <p class="hgj-src">그래프의 W·b 값은 단순화한 예시이고 계산은 실제로 해요(텐서플로 1.x 방식의 코드). 속도: Google Developers Blog “Announcing TensorFlow 1.0”(2017-02-15).</p></div>`;
    const $ = q => el.querySelector(q);
    const val = () => { const v = [x1, 1], mm = [v[0] * Wm[0][0] + v[1] * Wm[1][0], v[0] * Wm[0][1] + v[1] * Wm[1][1]], ad = [mm[0] + B[0], mm[1] + B[1]]; return { x: v, mm, add: ad, relu: ad.map(a => Math.max(0, a)) }; };
    const f2 = a => '[' + a.map(q => (+q.toFixed(2)).toString()).join(', ') + ']';
    const graph = () => {
      const V = val(), L = { x: 'x', W: 'W', mm: 'matmul', b: 'b', add: 'add', relu: 'relu → y' }, show = { x: st >= 1, W: true, b: true, mm: st >= 2, add: st >= 3, relu: st >= 4 };
      const txt = { x: f2(V.x), W: '2×2', b: f2(B), mm: f2(V.mm), add: f2(V.add), relu: f2(V.relu) };
      let o = '';
      E.forEach(([a, b, s]) => { const [x0, y0] = N[a], [x2, y2] = N[b], act = st === s; o += `<line x1="${x0}" y1="${y0}" x2="${x2}" y2="${y2}" stroke="${act ? 'var(--blue)' : 'var(--ink2)'}" stroke-width="${act ? 3 : 1.5}" opacity="${act ? 1 : .5}"/>`; if (act) { const p = clamp(t, 0, 1); o += `<circle cx="${x0 + (x2 - x0) * p}" cy="${y0 + (y2 - y0) * p}" r="6" fill="var(--blue)"/>`; } });
      Object.keys(N).forEach(k => { const [cx, cy] = N[k], op = k === 'mm' || k === 'add' || k === 'relu', lit = show[k] && st > 0; o += `<rect x="${cx - 28}" y="${cy - 14}" width="56" height="28" rx="${op ? 14 : 6}" fill="${lit ? 'color-mix(in srgb,var(--blue) 22%,var(--bg3))' : 'var(--bg3)'}"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">${L[k]}</text>`; if (show[k] && (st > 0 || k === 'W' || k === 'b')) o += `<text x="${cx}" y="${cy + 28}" text-anchor="middle" font-size="10" fill="var(--ink2)">${txt[k]}</text>`; });
      $('[data-g]').innerHTML = o;
      $('[data-code]').innerHTML = `x = tf.placeholder(tf.float32, [1, 2])\nW = tf.Variable([[0.5, -1.0], [1.0, 0.5]])\nb = tf.Variable([0.2, -0.3])\ny = tf.nn.relu(tf.matmul(x, W) + b)\n<span class="small"># ↑ 여기까지는 그래프만 그려요. 계산 0번</span>\n\nwith tf.Session() as sess:\n  sess.run(tf.global_variables_initializer())\n  print(sess.run(y, feed_dict={x: [[<b>${x1}</b>, 1.0]]}))\n${st >= 4 ? '<b>' + f2(V.relu) + '</b>' : '# 실행 전'}`;
      $('[data-xv]').textContent = x1;
    };
    const tk = ticker(el, api, dt => { t += dt * 1.6; if (t >= 1) { t = 0; st++; } graph(); if (st >= 4) { graph(); return false; } });
    $('[data-run]').addEventListener('click', () => { if (still()) { st = 4; graph(); return; } st = 1; t = 0; tk.stop(); tk.start(); });
    $('[data-x]').addEventListener('input', e => { x1 = +e.target.value; st = 0; tk.stop(); graph(); });
    const R = [{ n: 'GPU 1개', s: 1, g: 1 }, { n: 'GPU 8개', s: 7.3, g: 8 }, { n: 'GPU 64개(분산)', s: 58, g: 64 }], T = 5;
    const rc = () => {
      $('[data-rc]').innerHTML = R.map(q => { const p = clamp(race * q.s / T, 0, 1), m = q.g > 1 ? clamp(race * q.g / T, 0, 1) * 100 : null; return bars([{ n: q.n, v: p * 100, hi: true, m }], 100, v => v >= 99.9 ? `${ko(60 / q.s, 1)}분` : ko(v, 0) + '%'); }).join('');
      $('[data-rm]').textContent = race <= 0 ? '1개로 60분 걸리는 학습이라고 해 볼게요. GPU 8개면 7.3배, 64개면 58배 빨라졌다고 보고됐어요.' : race >= T ? `1개 60분 → 8개 약 ${ko(60 / 7.3, 1)}분 → 64개 약 ${ko(60 / 58, 1)}분. GPU 수 대비 효율은 둘 다 약 91%(7.3÷8, 58÷64). 나머지는 GPU끼리 주고받는 통신과 기다림에 들어가요.` : '달리는 중…';
    };
    const tr = ticker(el, api, dt => { race = Math.min(T, race + dt); rc(); if (race >= T) return false; });
    $('[data-go]').addEventListener('click', () => { if (still()) { race = T; rc(); return; } race = 0; tr.stop(); tr.start(); });
    graph(); rc();
  };
  SP['2017-02'].title = '그래프를 그리고 흘려보내기';
  SP['2017-02'].note = '속도는 구글 발표 · 그래프 값은 단순화한 예시';

  /* ======================================================================
     2017-05 · AlphaGo Master 3–0 Ke Jie (month data). DeepMind's later graph: Master ≈ 4,800 Elo vs AlphaGo Lee ≈ 3,700 (approx.).
     Win odds use the standard Elo formula E = 1 / (1 + 10^(−d/400)); the 100-game run is a random draw from that probability.
     ====================================================================== */
  SP['2017-05'] = function (el, x, api) {
    style();
    let d = 1100, res = [], k = 0, seed = 7;
    el.innerHTML = `<div class="hgj">
      <div class="hgj-p"><h4>우전의 사흘</h4><div class="hgj-chipline"><span>5월 23일 1국 · 알파고 승</span><span>25일 2국 · 알파고 승</span><span class="f">27일 3국 · 알파고 승 (3대 0)</span><span class="y">같은 날 대국 은퇴 발표</span></div></div>
      <h3>실력 점수(Elo) 차이가 승률로 바뀌는 법</h3>
      ${seg('pr', '비교 고르기', [['1100', '알파고 마스터 vs 알파고 리'], ['200', '200점 차'], ['0', '같은 실력']], '1100')}
      <div class="hgj-two"><div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 300 150" data-gr role="img"></svg><div class="hgj-leg" style="margin-top:6px"><span><i style="background:var(--blue)"></i>강한 쪽이 이김</span><span><i style="background:var(--yel)"></i>약한 쪽이 이김</span></div></div>
        <div class="hgj-col"><div class="hgj-sl"><label for="hgj-elo">점수 차 <span data-dv></span></label><input id="hgj-elo" type="range" min="0" max="1200" step="50" value="1100" data-d></div>
          <div class="hgj-big" data-e></div><p class="small" style="margin:0" data-em></p>
          <div class="hgj-ctl"><button class="btn pri" data-sim>100판 두어 보기</button></div></div></div>
      <div class="hgj-stats"><div><b>약 4,800</b><span>알파고 마스터 Elo (딥마인드 그래프 근삿값)</span></div><div><b>약 3,700</b><span>이세돌과 둔 알파고 리</span></div><div><b>50판</b><span>공개한 알파고끼리 대국</span></div><div><b>TPU 4개</b><span>마스터가 돌아간 장치</span></div></div>
      <p class="hgj-src">승률 = 1 ÷ (1 + 10^(−점수 차 ÷ 400)), 체스·바둑 순위에 쓰는 표준 Elo 식으로 계산해요. 100판은 그 확률로 뽑은 모의 대국이에요. 점수: DeepMind “AlphaGo Zero: Starting from scratch”(2017-10-18) 그래프 근삿값, “AlphaGo’s next move”(2017-05-27).</p></div>`;
    const $ = q => el.querySelector(q), E = () => 1 / (1 + Math.pow(10, -d / 400));
    const draw = () => {
      const e = E(); let o = '';
      for (let i = 0; i < 100; i++) { const cx = 15 + (i % 20) * 13.5, cy = 18 + Math.floor(i / 20) * 26, v = i < k ? res[i] : null; o += `<circle cx="${cx}" cy="${cy}" r="5.6" fill="${v == null ? 'var(--bg3)' : v ? 'var(--blue)' : 'var(--yel)'}"/>`; }
      const w = res.slice(0, k).filter(Boolean).length;
      o += `<text x="150" y="146" text-anchor="middle" font-size="12" fill="var(--ink)" font-weight="700">${k ? `강한 쪽 ${w}승 · 약한 쪽 ${k - w}승` : '아직 두지 않았어요'}</text>`;
      $('[data-gr]').innerHTML = o; $('[data-gr]').setAttribute('aria-label', `100판 중 ${k}판 진행, 강한 쪽 ${w}승`);
      $('[data-dv]').textContent = d + '점'; $('[data-e]').innerHTML = `${ko(e * 100, 1)}%<small>강한 쪽 기대 승률</small>`;
      $('[data-em]').textContent = d >= 1000 ? `${ko(d, 0)}점 차라면 약한 쪽은 ${ko(1 / (1 - e), 0)}판에 한 판쯤 이길까 말까예요. 커제와 싸운 알파고는 이세돌을 이긴 버전과도 이 정도 차이가 났어요.` : d === 0 ? '같은 실력이면 동전 던지기와 같아요.' : '점수 차 400점마다 이길 확률의 비(승:패)가 10배씩 벌어져요.';
    };
    const tk = ticker(el, api, dt => { k = Math.min(100, k + dt * 70); k = Math.floor(k * 10) / 10; draw(); if (k >= 100) return false; });
    const sim = () => { const r = rng(seed++), e = E(); res = Array.from({ length: 100 }, () => r() < e); if (still()) { k = 100; draw(); return; } k = 0; tk.stop(); tk.start(); };
    $('[data-sim]').addEventListener('click', sim);
    $('[data-d]').addEventListener('input', ev => { d = +ev.target.value; k = 0; res = []; tk.stop(); el.querySelectorAll('[data-pr]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.pr === d))); draw(); });
    onSeg(el, 'pr', v => { d = +v; $('[data-d]').value = d; k = 0; res = []; tk.stop(); draw(); });
    draw();
  };
  SP['2017-05'].title = '1,100점 차이는 몇 판에 한 번?';
  SP['2017-05'].note = 'Elo 식으로 계산 · 점수는 딥마인드 그래프 근삿값';

  /* ======================================================================
     2017-08 · OpenAI 1v1 Dota bot (month data): self-play; June 1.5k MMR tester → 3k (6/30) → 7.5k semi-pro (7/8) → Arteezy 10–0 (8/9)
     → Dendi 2–0 (8/11); SumaiL 6–0, CC&C 3–0. The last-hit mini game is a 단순화한 예시 of one 1v1 skill (timings are ours).
     ====================================================================== */
  SP['2017-08'] = function (el, x, api) {
    style();
    const DMG = 22, ST = [['2017-06', '1.5k MMR 테스터에게 승리'], ['2017-06-30', '3k MMR 테스터에게 대부분 승리'], ['2017-07-08', '7.5k 준프로에게 첫 승'], ['2017-08-09', '프로 Arteezy에게 10대 0'], ['2017-08-11', '전 세계 챔피언 Dendi에게 2대 0']];
    let hp = 100, cd = 0, wind = -1, n = 0, got = 0, miss = 0, msg = '공격 버튼(또는 스페이스)을 눌러 마지막 한 방을 노려요', lv = 4, r = rng(811), running = false;
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-stage" tabindex="0" data-st aria-label="막타 연습. 스페이스나 Enter로 공격해요"><canvas class="hgj-cv" data-cv style="height:150px" aria-hidden="true"></canvas></div>
        <div class="hgj-col"><div class="hgj-p"><h4>막타 연습 ${EX}</h4><p>1대1의 기본기: 적 미니언의 체력이 내 공격력(${DMG}) 밑으로 떨어진 순간 마지막 한 방을 넣어야 골드를 얻어요. 너무 일찍 치면 남이 가져가요. 공격엔 0.3초 준비 시간이 있어요.</p></div>
          <div class="hgj-ctl"><button class="btn pri" data-go>미니언 10마리 시작</button><button class="btn" data-hit>공격!</button></div>
          <div class="hgj-big" data-sc aria-live="polite"></div></div></div>
      <h3>셀프 플레이로 오른 계단</h3>
      <div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 340 150" data-lad role="img"></svg>
        <div class="hgj-sl"><label for="hgj-dota">날짜 <span data-lv></span></label><input id="hgj-dota" type="range" min="0" max="4" step="1" value="4" data-l></div></div>
      <div class="hgj-p"><h4>대회 직전 프로들과의 기록</h4><div class="hgj-bars">${bars([{ n: 'Arteezy', v: 10, hi: true }, { n: 'SumaiL', v: 6, hi: true }, { n: 'CC&C', v: 3, hi: true }, { n: 'Dendi(무대)', v: 2, hi: true }], 10, v => v + '대 0')}</div><p class="small" style="margin:8px 0 0">봇이 진 건 Pajkatt에게 한 판뿐이었어요. 그 뒤 행사장에서 사람들은 1,000판 넘게 두며 봇의 허점을 찾아냈어요.</p></div>
      <p class="hgj-src">막타 게임의 수치(공격력·준비 시간·체력)는 단순화한 예시예요. 기록: OpenAI “Dota 2”(2017-08-11), “More on Dota 2”(2017-08-16).</p></div>`;
    const $ = q => el.querySelector(q), cv = $('[data-cv]');
    const paint = () => {
      const { g, w, h } = fitCanvas(cv), C = cols(el); g.clearRect(0, 0, w, h);
      const cx = w * 0.62, cy = 78;
      g.fillStyle = C.ink2; g.beginPath(); g.arc(cx, cy, 20, 0, 7); g.fill();
      const bw = Math.min(220, w - 40), bx = w / 2 - bw / 2;
      g.fillStyle = C.bg3; g.fillRect(bx, 20, bw, 14); g.fillStyle = hp <= DMG ? C.yel : C.blue; g.fillRect(bx, 20, bw * clamp(hp, 0, 100) / 100, 14);
      g.fillStyle = C.ink; g.fillRect(bx + bw * DMG / 100, 16, 2, 22); g.font = '600 11px sans-serif'; g.textAlign = 'left'; g.fillText(`체력 ${Math.max(0, Math.round(hp))}`, bx, 50); g.textAlign = 'right'; g.fillText(`내 공격력 ${DMG} ↑`, bx + bw, 50);
      g.fillStyle = C.blue; g.beginPath(); g.arc(w * 0.22, cy + 10, 14, 0, 7); g.fill();
      if (wind >= 0) { g.strokeStyle = C.yel; g.lineWidth = 4; g.beginPath(); g.arc(w * 0.22, cy + 10, 20, -Math.PI / 2, -Math.PI / 2 + wind / 0.3 * Math.PI * 2); g.stroke(); }
      g.fillStyle = C.ink; g.textAlign = 'center'; g.font = '600 12px sans-serif'; g.fillText(msg, w / 2, h - 10);
      $('[data-sc]').innerHTML = `${got}<small>/ ${n}마리 막타 · 놓침 ${miss}</small>`;
    };
    const next = () => { n++; hp = 100; cd = 0.5; wind = -1; if (n > 10) { n = 10; running = false; msg = `끝! 10마리 중 ${got}마리. 봇은 이 감각을 스스로 대결하며 익혔어요`; return false; } return true; };
    const tk = ticker(el, api, dt => {
      cd -= dt; if (cd <= 0) { hp -= 5 + r() * 6; cd = 0.55; if (hp <= 0) { miss++; msg = '놓쳤어요: 아군 미니언이 마지막 한 방을 가져갔어요'; if (!next()) { paint(); return false; } } }
      if (wind >= 0) { wind += dt; if (wind >= 0.3) { wind = -1; if (hp <= DMG) { got++; msg = '막타 성공! +골드'; if (!next()) { paint(); return false; } } else { hp -= DMG; msg = '너무 일찍 쳤어요: 체력만 깎아 줬어요'; } } }
      paint();
    });
    const start = () => { n = 0; got = 0; miss = 0; running = true; next(); msg = '체력 막대가 노란색이 되면 공격!'; tk.stop(); tk.start(); };
    const hit = () => { if (!running) { start(); return; } if (wind < 0) wind = 0; };
    $('[data-go]').addEventListener('click', start); $('[data-hit]').addEventListener('click', hit);
    $('[data-st]').addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); hit(); } });
    const lad = () => {
      let o = ''; ST.forEach((s, i) => { const y = 132 - i * 28, a = i <= lv; o += `<rect x="${40 + i * 18}" y="${y - 10}" width="${300 - 40 - i * 18}" height="20" rx="6" fill="${a ? 'color-mix(in srgb,var(--blue) ' + (i === lv ? 30 : 12) + '%,var(--bg3))' : 'var(--bg3)'}"/><text x="${48 + i * 18}" y="${y + 4}" font-size="11" fill="var(--ink)" font-weight="${i === lv ? 700 : 400}">${s[1]}</text><text x="34" y="${y + 4}" text-anchor="end" font-size="9" fill="var(--ink2)">${s[0].slice(5)}</text>`; });
      const y = 132 - lv * 28; o += `<circle cx="320" cy="${y}" r="9" fill="var(--blue)"/><text x="320" y="${y + 4}" text-anchor="middle" font-size="9" fill="#fff" font-weight="700">봇</text>`;
      $('[data-lad]').innerHTML = o; $('[data-lad]').setAttribute('aria-label', ST[lv][0] + ' ' + ST[lv][1]); $('[data-lv]').textContent = ST[lv][0];
    };
    $('[data-l]').addEventListener('input', e => { lv = +e.target.value; lad(); });
    onResize(cv, api, paint); paint(); lad();
  };
  SP['2017-08'].title = '마지막 한 방, 그리고 두 달의 계단';
  SP['2017-08'].note = '기록은 OpenAI 발표 · 막타 게임은 단순화한 예시';

  /* ======================================================================
     2017-09 · A11 Bionic Neural Engine (month data): dual-core, 600 billion ops/s; Face ID. Apple Face ID Security Guide (2017-11):
     TrueDepth projects and reads over 30,000 infrared dots; random-person false match ≈ 1 in 1,000,000 (Touch ID 1 in 50,000).
     The 12-number face codes and the match threshold are a 단순화한 예시.
     ====================================================================== */
  SP['2017-09'] = function (el, x, api) {
    style();
    const me = [0.62, 0.41, 0.77, 0.30, 0.55, 0.68, 0.22, 0.81, 0.47, 0.66, 0.35, 0.58];
    const C2 = { me: me.slice(), gl: me.map((v, i) => i === 1 || i === 2 ? v + 0.09 : v + (i % 3 ? 0.02 : -0.02)), other: [0.40, 0.66, 0.52, 0.49, 0.31, 0.50, 0.61, 0.38, 0.70, 0.29, 0.58, 0.44], photo: me.map((v, i) => i < 6 ? v : 0.05) };
    const NM = { me: '등록한 나', gl: '안경 쓴 나', other: '다른 사람', photo: '내 얼굴 사진(평면)' };
    let cand = 'me', p = 1, secs = 1;
    const r = rng(912), dots = []; while (dots.length < 520) { const u = r() * 2 - 1, v = r() * 2 - 1; if (u * u + v * v * 0.8 < 1) dots.push([u, v]); }
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 200 220" data-f role="img" aria-label="얼굴에 적외선 점을 뿌린 모습"></svg><div class="hgj-ctl"><button class="btn pri" data-dot>점 투사 ▶</button></div></div>
        <div class="hgj-col"><div class="hgj-p"><h4>점 3만 개로 얼굴의 굴곡을 재요</h4><p>점 투사기가 눈에 안 보이는 적외선 점을 뿌리고, 적외선 카메라가 점이 찌그러진 모양으로 깊이를 읽어요. 그림의 점은 일부만 그렸어요. 가까운 곳(코)일수록 진하게.</p></div>
          ${seg('cd', '누가 잠금 해제를 시도할까', Object.entries(NM), 'me')}
          <div class="hgj-big" data-m aria-live="polite"></div><p class="small" style="margin:0" data-mm></p></div></div>
      <div class="hgj-p"><h4>뉴럴 엔진이 만든 얼굴 숫자 비교 ${EX}</h4><svg class="hgj-svg" viewBox="0 0 340 120" data-v role="img"></svg><div class="hgj-leg"><span><i style="background:var(--ink2)"></i>저장된 내 얼굴</span><span><i style="background:var(--blue)"></i>지금 카메라 앞</span><span>왼쪽 6칸 = 모양, 오른쪽 6칸 = 깊이</span></div></div>
      <h3>초당 6,000억 번이 얼마나 빠른가</h3>
      <div class="hgj-p"><div class="hgj-sl"><label for="hgj-ne">뉴럴 엔진이 일한 시간 <span data-sv></span></label><input id="hgj-ne" type="range" min="0" max="3" step="1" value="0" data-s></div><div class="hgj-big" data-y></div><p class="small" style="margin:0">사람이 1초에 한 번씩 쉬지 않고 계산한다고 치면 걸리는 시간이에요.</p></div>
      <div class="hgj-stats"><div><b>2개</b><span>뉴럴 엔진 코어</span></div><div><b>3만 개+</b><span>적외선 점</span></div><div><b>100만 분의 1</b><span>남이 Face ID로 열 확률(애플)</span></div><div><b>5만 분의 1</b><span>같은 기준, 지문 Touch ID</span></div></div>
      <p class="hgj-src">얼굴 숫자와 문턱은 단순화한 예시예요. 출처: CNBC(2017-09-12, 초당 6,000억 연산·듀얼코어), Apple “Face ID Security Guide”(2017-11, 점 3만 개 이상·100만 분의 1). 모든 비교는 휴대폰 안에서 해요.</p></div>`;
    const $ = q => el.querySelector(q);
    const face = () => {
      const flat = cand === 'photo'; let o = `<ellipse cx="100" cy="112" rx="78" ry="98" fill="var(--bg3)"/>`;
      const n = Math.floor(dots.length * p);
      for (let i = 0; i < n; i++) { const [u, v] = dots[i], dep = flat ? 0.3 : clamp(1 - (u * u * 1.4 + (v - 0.05) * (v - 0.05)) + (Math.abs(u) < 0.14 && v > -0.2 && v < 0.35 ? 0.4 : 0), 0, 1.2); o += `<circle cx="${(100 + u * 74).toFixed(1)}" cy="${(112 + v * 94).toFixed(1)}" r="${(1 + dep * 1.2).toFixed(2)}" fill="var(--blue)" opacity="${(0.25 + dep * 0.6).toFixed(2)}"/>`; }
      $('[data-f]').innerHTML = o;
    };
    const cmp = () => {
      const a = me, b = C2[cand], diff = a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length, m = clamp(1 - diff * 2.2, 0, 1) * 100, ok = m >= 85;
      let o = ''; a.forEach((v, i) => { const xx = 12 + i * 27 + (i >= 6 ? 6 : 0); o += `<rect x="${xx}" y="${104 - v * 90}" width="10" height="${v * 90}" rx="2" fill="var(--ink2)"/><rect x="${xx + 11}" y="${104 - b[i] * 90}" width="10" height="${b[i] * 90}" rx="2" fill="var(--blue)"/>`; });
      o += `<line x1="176" x2="176" y1="8" y2="108" stroke="var(--ink2)" stroke-dasharray="3 3"/>`;
      $('[data-v]').innerHTML = o; $('[data-v]').setAttribute('aria-label', `닮은 정도 ${Math.round(m)}%`);
      $('[data-m]').innerHTML = `${ko(m, 0)}%<small>${ok ? '잠금 해제' : '잠금 유지'}</small>`;
      $('[data-mm]').textContent = { me: '숫자 열두 개가 거의 겹쳐요. 문턱(85%, 예시)을 넘으면 열려요.', gl: '안경 때문에 몇 칸이 달라졌지만, 나머지가 맞아서 문턱을 넘어요.', other: '모양도 깊이도 달라 문턱 한참 아래예요.', photo: '모양 칸은 맞지만 깊이 칸이 평평해요. 사진으로는 3차원 굴곡을 흉내 낼 수 없어요.' }[cand];
    };
    const tk = ticker(el, api, dt => { p = Math.min(1, p + dt * 0.8); face(); if (p >= 1) return false; });
    $('[data-dot]').addEventListener('click', () => { if (still()) { p = 1; face(); return; } p = 0; tk.stop(); tk.start(); });
    onSeg(el, 'cd', v => { cand = v; face(); cmp(); });
    const SEC = [[1, '1초'], [60, '1분'], [3600, '1시간'], [86400, '하루']];
    const yr = () => { const [s, l] = SEC[secs], ops = 6e11 * s, y = ops / 31557600; $('[data-sv]').textContent = l; $('[data-y]').innerHTML = y >= 1e8 ? `${ko(y / 1e8, 1)}억<small>년</small>` : y >= 1e4 ? `${ko(y / 1e4, 1)}만<small>년</small>` : `${ko(y, 0)}<small>년</small>`; };
    $('[data-s]').addEventListener('input', e => { secs = +e.target.value; yr(); });
    secs = 0; face(); cmp(); yr();
  };
  SP['2017-09'].title = '점 3만 개와 초당 6,000억 번';
  SP['2017-09'].note = '수치는 애플 발표·보안 안내서 · 얼굴 숫자 비교는 단순화한 예시';

  /* ======================================================================
     2017-11 · Waymo driverless testing (month data): 3.5M+ real miles since 2009 in 20 US cities; 10M+ simulated miles per day;
     20,000+ test-track scenarios; employee rode in the back (AP). Crossing time 3.5/10 × 24 h = 8.4 h is arithmetic.
     ====================================================================== */
  SP['2017-11'] = function (el, x, api) {
    style();
    const REAL = 3.5e6, SIM = 1e7; let hrs = 0, road = 0;
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 300 200" data-car role="img" aria-label="위에서 본 미니밴. 운전석은 비어 있고 직원은 뒷좌석에 앉음"></svg></div>
        <div class="hgj-col"><div class="hgj-p"><h4>운전석이 비었어요</h4><p>2017년 10월 19일 피닉스 교외 챈들러에서, 운전석에 아무도 없는 미니밴이 공공도로를 달리기 시작했어요(AP). 직원은 뒷좌석에만 탔어요.</p></div>
          <div class="hgj-stats"><div><b>20곳</b><span>시험한 미국 도시</span></div><div><b>2만 개+</b><span>비공개 시험장 시나리오</span></div></div></div></div>
      <h3>계기판 두 개: 실제 도로 8년 vs 시뮬레이션 하루</h3>
      <div class="hgj-p"><div class="hgj-sl"><label for="hgj-wm">시뮬레이션 시계 <span data-hv></span></label><input id="hgj-wm" type="range" min="0" max="24" step="0.2" value="0" data-h></div>
        <div class="hgj-bars" data-b style="margin-top:8px"></div>
        <div class="hgj-ctl" style="margin-top:10px"><button class="btn pri" data-play>하루 돌려 보기 ▶</button></div>
        <div class="hgj-big" data-big style="margin-top:8px" aria-live="polite"></div><p class="small" style="margin:0" data-m></p></div>
      <p class="hgj-src">하루 1,000만 마일을 24시간에 고르게 나눈 계산이에요(8.4시간 = 3.5 ÷ 10 × 24). 출처: Waymo 블로그 “Waymo’s fully self-driving vehicles are here”(2017-11-07), AP(2017-11-07).</p></div>`;
    const $ = q => el.querySelector(q);
    const car = () => {
      let o = `<rect x="0" y="0" width="300" height="200" fill="var(--bg3)"/>`;
      for (let i = -1; i < 6; i++) o += `<rect x="146" y="${((i * 44 + road) % 264) - 44}" width="8" height="24" rx="2" fill="var(--bg)"/>`;
      o += `<rect x="72" y="36" width="62" height="130" rx="18" fill="var(--ink)"/><rect x="78" y="46" width="50" height="18" rx="6" fill="var(--ink2)" opacity=".6"/>`;
      o += `<rect x="80" y="74" width="20" height="20" rx="4" fill="none" stroke="var(--bg)" stroke-dasharray="3 2"/><text x="90" y="88" text-anchor="middle" font-size="9" fill="var(--bg)">빈</text><rect x="106" y="74" width="20" height="20" rx="4" fill="var(--ink2)"/>`;
      o += `<rect x="80" y="104" width="20" height="18" rx="4" fill="var(--ink2)"/><rect x="106" y="104" width="20" height="18" rx="4" fill="var(--ink2)"/><rect x="80" y="130" width="46" height="18" rx="4" fill="var(--ink2)"/><circle cx="116" cy="139" r="7" fill="var(--blue)"/>`;
      o += `<text x="178" y="84" font-size="12" fill="var(--ink)" font-weight="700">← 운전석: 비어 있음</text><text x="178" y="143" font-size="12" fill="var(--ink)">← 직원: 뒷좌석</text>`;
      $('[data-car]').innerHTML = o;
    };
    const draw = () => {
      const sim = SIM * hrs / 24;
      $('[data-hv]').textContent = `${ko(hrs, 1)}시간`; $('[data-h]').setAttribute('aria-valuetext', `${ko(hrs, 1)}시간`);
      $('[data-b]').innerHTML = bars([{ n: '실제 도로 누적', v: REAL }, { n: '시뮬레이션', v: sim, hi: true }], SIM, v => ko(v / 1e4, 0) + '만');
      $('[data-big]').innerHTML = `${ko(sim / 1e4, 0)}만<small>마일 (가상)</small>`;
      $('[data-m]').textContent = sim < REAL ? `실제 도로에서 2009년부터 쌓은 350만 마일을 따라잡는 중… (${ko(sim / REAL * 100, 0)}%)` : `약 8.4시간 만에 실제 8년여 누적을 넘었어요. 가상 세계에서는 드문 위험 상황을 원하는 만큼 다시 만들어 연습할 수 있어요.`;
    };
    const tk = ticker(el, api, dt => { hrs = Math.min(24, hrs + dt * 4); road += dt * 90; $('[data-h]').value = hrs; draw(); car(); if (hrs >= 24) return false; });
    $('[data-play]').addEventListener('click', () => { if (still()) { hrs = 24; $('[data-h]').value = 24; draw(); return; } if (hrs >= 24) hrs = 0; tk.stop(); tk.start(); });
    $('[data-h]').addEventListener('input', e => { tk.stop(); hrs = +e.target.value; draw(); });
    car(); draw();
  };
  SP['2017-11'].title = '빈 운전석과 두 개의 계기판';
  SP['2017-11'].note = '주행 거리는 웨이모 발표 · 시간 나누기는 단순 계산';

  /* ======================================================================
     2018-03 · Microsoft zh→en "human parity" on newstest2017; Läubli et al. (2018-08) argued for document-level evaluation.
     The four-sentence news piece and both translations are a 단순화한 예시 (Korean stands in for English output).
     ====================================================================== */
  SP['2018-03'] = function (el, x, api) {
    style();
    const HU = ['칭윈시가 새 다리를 개통했다.', '칭윈시는 이 다리 덕분에 출퇴근 시간이 줄 것이라고 밝혔다.', '다리의 길이는 2킬로미터다.', '시는 내년에 두 번째 다리를 착공한다.'];
    const MT = ['칭윈시가 새 교량을 개통했다.', '청운 시는 다리로 통근 시간이 줄 것이라고 말했다.', '그것의 길이는 2킬로미터다.', '도시는 내년에 두 번째 다리 공사를 시작한다.'];
    const MK = [[['교량']], [['청운 시']], [['그것의']], [['도시는']]];
    let mode = 'sent', i = 0, sv = { A: 0, B: 0, T: 0 }, dv = null, order = [0, 1, 0, 1], rev = false;
    el.innerHTML = `<div class="hgj">
      ${seg('md', '평가 방식', [['sent', '문장 하나씩 평가'], ['doc', '문서 전체로 평가']], 'sent')}
      <div class="hgj-p" data-box aria-live="polite"></div>
      <div class="hgj-two"><div class="hgj-p"><h4>내 채점 결과</h4><div class="hgj-bars" data-tl></div></div>
        <div class="hgj-col"><div class="hgj-ctl"><button class="btn" data-rv>어느 쪽이 기계였을까?</button><button class="btn" data-rs>처음부터</button></div><p class="small" style="margin:0" data-rm></p></div></div>
      <div class="hgj-p"><div class="hgj-chipline"><span>2018-03-14 · 마이크로소프트 “사람 수준” 발표 (중→영 뉴스, newstest2017)</span><span class="f">2018-08-21 · 문서 단위로 보면 사람 번역이 더 선호된다는 반론</span></div></div>
      <p class="hgj-src">짧은 기사와 두 번역은 단순화한 예시예요(실제 평가는 중국어→영어). 평가 방식의 차이: Hassan 외(arXiv 1803.05567, 2018-03-15), Läubli·Sennrich·Volk(arXiv 1808.07048, EMNLP 2018).</p></div>`;
    const $ = q => el.querySelector(q);
    const mark = (s, k) => rev ? MK[k][0].reduce((t, w) => t.replace(w, `<mark>${w}</mark>`), s) : s;
    const box = () => {
      if (mode === 'sent') {
        if (i >= 4) { $('[data-box]').innerHTML = `<h4>네 문장을 모두 채점했어요</h4><p>문장 하나씩 놓고 보면 두 번역 모두 말이 돼요. 이제 ‘문서 전체로 평가’를 눌러 보세요.</p>`; return; }
        const AB = order[i] ? [MT[i], HU[i]] : [HU[i], MT[i]];
        $('[data-box]').innerHTML = `<h4>문장 ${i + 1} / 4 · 어느 번역이 더 나은가요? ${EX}</h4><div class="hgj-opt"><button data-v="A">A · ${AB[0]}</button><button data-v="B">B · ${AB[1]}</button><button data-v="T">비슷해요</button></div>`;
        el.querySelectorAll('[data-box] [data-v]').forEach(b => b.addEventListener('click', () => { const v = b.dataset.v; sv[v === 'T' ? 'T' : (v === 'A') === !order[i] ? 'A' : 'B']++; i++; box(); tl(); const fb = el.querySelector('[data-box] button'); if (fb) fb.focus(); }));
      } else {
        $('[data-box]').innerHTML = `<h4>같은 기사, 문서 통째로 ${EX}</h4><div class="hgj-two"><div><p class="small">번역 가</p><p class="hgj-doc">${HU.join(' ')}</p></div><div><p class="small">번역 나</p><p class="hgj-doc">${MT.map(mark).join(' ')}</p></div></div><div class="hgj-ctl" style="margin-top:10px"><button class="btn" data-dv="A">가가 낫다</button><button class="btn" data-dv="B">나가 낫다</button><button class="btn" data-dv="T">비슷해요</button></div>`;
        el.querySelectorAll('[data-dv]').forEach(b => b.addEventListener('click', () => { dv = b.dataset.dv; tl(); }));
      }
    };
    const tl = () => {
      $('[data-tl]').innerHTML = bars([{ n: '사람 번역 우세', v: sv.A }, { n: '기계 번역 우세', v: sv.B }, { n: '비슷함', v: sv.T, hi: true }], 4, v => v + '문장') + (dv ? `<p class="small" style="margin:4px 0 0">문서 평가: ${dv === 'A' ? '가(사람)를 골랐어요' : dv === 'B' ? '나(기계)를 골랐어요' : '비슷하다고 했어요'}</p>` : '');
      $('[data-rm]').textContent = rev ? '나가 기계예요. 문장마다는 멀쩡하지만 같은 도시 이름이 ‘칭윈시’와 ‘청운 시’로 흔들리고, ‘교량/다리’, ‘그것의’, ‘도시는’처럼 앞 문장과 이어지지 않아요. 문서를 통째로 봐야 드러나는 실수예요.' : '문장 평가와 문서 평가에서 결론이 같았나요?';
    };
    onSeg(el, 'md', v => { mode = v; box(); });
    $('[data-rv]').addEventListener('click', () => { rev = true; if (mode !== 'doc') { mode = 'doc'; el.querySelectorAll('[data-md]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.md === 'doc'))); } box(); tl(); });
    $('[data-rs]').addEventListener('click', () => { i = 0; sv = { A: 0, B: 0, T: 0 }; dv = null; rev = false; box(); tl(); });
    box(); tl();
  };
  SP['2018-03'].title = '문장마다는 멀쩡한데, 문서로 보면';
  SP['2018-03'].note = '발표·반론은 논문 · 기사와 번역은 단순화한 예시';

  /* ======================================================================
     2018-08 · OpenAI Five (month data): Benchmark 2–1 vs 99.95th-percentile team; TI 2018 lost 0–2 to paiN and a Chinese all-star
     team; compute 8 (1v1) / 11 (June) / 35 (Aug) pfs-days; ahead for the first 20–35 min; third-party hero picks; invulnerable couriers removed.
     The win-probability curve is a 단순화한 예시 drawn from that summary, not OpenAI's numbers.
     ====================================================================== */
  SP['2018-08'] = function (el, x, api) {
    style();
    let ev = 'bm', m = 15;
    const RL = { bm: { t: '8월 5일 벤치마크', res: '2승 1패', rows: ['상대: 상위 99.95% 사람 팀 (4명은 전직 프로)', '정해진 영웅 풀 안에서 대결', '영웅마다 무적 운반자(쿠리어)'], win: true }, ti: { t: '8월 22~23일 세계 대회', res: '2패', rows: ['상대: paiN Gaming, 중국 스타 선수 팀', '영웅 조합을 제3자가 정함', '무적 운반자 제한이 빠짐'], win: false } };
    const curve = (t, win) => win ? clamp(0.62 + t / 60 * 0.4, 0, 0.97) : (t < 22 ? 0.6 + t / 22 * 0.12 : clamp(0.72 - (t - 22) / 13 * 0.55, 0.05, 1));
    el.innerHTML = `<div class="hgj">
      ${seg('ev', '경기 고르기', [['bm', '벤치마크 (8월 5일)'], ['ti', '세계 대회 (8월 22~23일)']], 'bm')}
      <div class="hgj-two"><div class="hgj-p"><h4>AI 팀의 승리 가능성, 시간에 따라 ${EX}</h4><svg class="hgj-svg" viewBox="0 0 320 170" data-c role="img"></svg>
        <div class="hgj-sl"><label for="hgj-five">경기 시간 <span data-mv></span></label><input id="hgj-five" type="range" min="0" max="45" step="1" value="15" data-m></div></div>
        <div class="hgj-col"><div class="hgj-big" data-r></div><div class="hgj-p" data-rl></div></div></div>
      <div class="hgj-p"><h4>학습에 쓴 계산 (페타플롭/s-일)</h4><div class="hgj-bars">${bars([{ n: '1대1 봇 (2017)', v: 8 }, { n: '6월 모델', v: 11 }, { n: '8월 벤치마크', v: 35, hi: true }], 35, v => v)}</div></div>
      <p class="hgj-src">곡선은 OpenAI 정리(“두 경기 모두 초반 20~35분은 이길 가능성이 높았지만 높은 수준의 전략 공세에 밀렸다”)를 그린 단순화한 예시예요. 기록: OpenAI “OpenAI Five Benchmark: Results”(2018-08-06), “The International 2018: Results”(2018-08-23).</p></div>`;
    const $ = q => el.querySelector(q);
    const draw = () => {
      const R = RL[ev], X = t => 30 + t / 45 * 280, Y = v => 150 - v * 135; let o = `<rect x="${X(20)}" y="10" width="${X(35) - X(20)}" height="140" fill="color-mix(in srgb,var(--blue) 8%,transparent)"/><line x1="30" x2="310" y1="${Y(0.5)}" y2="${Y(0.5)}" stroke="var(--ink2)" stroke-dasharray="3 3"/><text x="26" y="${Y(0.5) + 4}" text-anchor="end" font-size="10" fill="var(--ink2)">50%</text>`;
      let d = ''; for (let t = 0; t <= m; t += 0.5) d += `${t ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(curve(t, R.win)).toFixed(1)}`;
      o += `<path d="${d}" fill="none" stroke="var(--blue)" stroke-width="2.5"/><circle cx="${X(m)}" cy="${Y(curve(m, R.win))}" r="5" fill="var(--blue)"/>`;
      o += `<text x="${X(27.5)}" y="22" text-anchor="middle" font-size="10" fill="var(--ink2)">20~35분</text><text x="30" y="166" font-size="10" fill="var(--ink2)">0분</text><text x="310" y="166" text-anchor="end" font-size="10" fill="var(--ink2)">45분</text>`;
      $('[data-c]').innerHTML = o; $('[data-c]').setAttribute('aria-label', `${m}분, 승리 가능성 약 ${Math.round(curve(m, R.win) * 100)}%`);
      $('[data-mv]').textContent = m + '분';
      $('[data-r]').innerHTML = `${R.res}<small>${R.t}</small>`;
      $('[data-rl]').innerHTML = `<h4>규칙과 상대</h4>${R.rows.map(t => `<p>· ${t}</p>`).join('')}<p class="small" style="margin-top:8px">${ev === 'ti' ? (m < 20 ? '초반에는 AI가 앞서는 흐름이었어요…' : m <= 35 ? '이 구간에서 사람 팀의 큰 그림 전략이 판을 뒤집기 시작했어요.' : '끝내 높은 수준의 전략 공세에 밀려 졌어요.') : '제한된 규칙에서는 사람 상위 0.05% 팀도 이겼어요.'}</p>`;
    };
    onSeg(el, 'ev', v => { ev = v; draw(); });
    $('[data-m]').addEventListener('input', e => { m = +e.target.value; draw(); });
    draw();
  };
  SP['2018-08'].title = '20~35분, 그다음이 문제였다';
  SP['2018-08'].note = '결과·계산량은 OpenAI 발표 · 곡선은 단순화한 예시';

  /* ======================================================================
     2019-03 · ACM Turing Award 2018 to Bengio, Hinton, LeCun (month data; $1M, Google). Three hands-on labs, each a 단순화한 예시:
     LeCun → a real 3×3 convolution over an 8×8 image; Hinton → a tiny network trained live by backpropagation;
     Bengio → words as vectors (hand-placed) so similar words sit close.
     ====================================================================== */
  SP['2019-03'] = function (el, x, api) {
    style();
    const PEOPLE = { lc: '얀 르쿤 · 합성곱 신경망', gh: '제프리 힌턴 · 역전파로 배우는 신경망', yb: '요슈아 벤지오 · 언어 모델과 낱말 벡터' };
    let who = 'lc';
    el.innerHTML = `<div class="hgj">
      <div class="hgj-tabs" role="group" aria-label="수상자 고르기">${Object.entries(PEOPLE).map(([k, v]) => `<button data-w="${k}" aria-pressed="${k === who}">${v}</button>`).join('')}</div>
      <div data-lab></div>
      <div class="hgj-stats"><div><b>3명</b><span>2018년 튜링상 공동 수상</span></div><div><b>100만 달러</b><span>상금 (구글 후원)</span></div><div><b>2019-03-27</b><span>ACM 발표</span></div></div>
      <p class="hgj-src">세 실습은 각자의 대표 아이디어를 보여 주는 단순화한 예시예요(계산은 실제로 해요). 출처: ACM “Fathers of the Deep Learning Revolution Receive ACM A.M. Turing Award”(2019-03-27).</p></div>`;
    const $ = q => el.querySelector(q);
    let stop = () => {};
    const labLC = box => {
      const IMG = ['00000000', '01111110', '00000110', '00001100', '00011000', '00110000', '00110000', '00000000'].map(s => s.split('').map(Number));
      const F = { v: [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]], h: [[-1, -1, -1], [0, 0, 0], [1, 1, 1]], b: [[1, 1, 1], [1, 1, 1], [1, 1, 1]].map(r => r.map(v => v / 9)) };
      let f = 'v', pos = 36;
      box.innerHTML = `<div class="hgj-two"><div class="hgj-p"><h4>작은 창(필터)이 그림을 훑어요 ${EX}</h4><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center"><div class="hgj-grid" data-in style="grid-template-columns:repeat(8,1fr)" role="group" aria-label="8×8 그림. 칸을 눌러 칠하기"></div><span aria-hidden="true">→</span><div class="hgj-fm" data-out style="grid-template-columns:repeat(6,1fr)" aria-label="특징 지도"></div></div></div>
        <div class="hgj-col">${seg('ft', '필터 고르기', [['v', '세로 경계'], ['h', '가로 경계'], ['b', '흐리기']], 'v')}<div class="hgj-ctl"><button class="btn pri" data-scan>훑기 ▶</button></div><p class="small" style="margin:0">같은 3×3 창을 그림 전체에 재사용해요. 어디에 있든 같은 무늬를 찾아내는 이 아이디어가 1980년대 르쿤이 개발한 합성곱 신경망의 핵심이에요. 칸을 눌러 그림을 바꿔 보세요.</p></div></div>`;
      const ins = box.querySelector('[data-in]'), out = box.querySelector('[data-out]');
      const paint = () => {
        ins.innerHTML = IMG.flat().map((v, i) => { const r = Math.floor(i / 8), c = i % 8, pr = Math.floor(pos / 6), pc = pos % 6, inW = pos < 36 && r >= pr && r < pr + 3 && c >= pc && c < pc + 3; return `<button data-i="${i}" aria-pressed="${!!v}" aria-label="${r + 1}행 ${c + 1}열" style="${inW ? 'box-shadow:inset 0 0 0 2px var(--blue)' : ''}"></button>`; }).join('');
        const K = F[f]; let o = '';
        for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const idx = r * 6 + c; if (idx > pos && pos < 36) { o += '<i></i>'; continue; } let s = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) s += IMG[r + a][c + b] * K[a][b]; const v = clamp(Math.abs(s) / (f === 'b' ? 1 : 3), 0, 1); o += `<i style="background:${s >= 0 ? `color-mix(in srgb,var(--blue) ${Math.round(v * 100)}%,var(--bg3))` : `color-mix(in srgb,var(--ink) ${Math.round(v * 100)}%,var(--bg3))`}"></i>`; }
        out.innerHTML = o;
        ins.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; IMG[Math.floor(i / 8)][i % 8] ^= 1; pos = 36; paint(); const nb = ins.querySelector(`[data-i="${i}"]`); if (nb) nb.focus(); }));
      };
      let acc = 0; const tk = ticker(el, api, dt => { acc += dt; if (acc > 0.12) { acc = 0; pos++; paint(); } if (pos >= 36) { pos = 36; paint(); return false; } });
      onSeg(box, 'ft', v => { f = v; pos = 36; paint(); });
      box.querySelector('[data-scan]').addEventListener('click', () => { if (still()) { pos = 36; paint(); return; } pos = 0; tk.stop(); tk.start(); });
      paint(); return () => tk.stop();
    };
    const labGH = box => {
      const DS = { xor: [[-1, -1, 0], [-1, 1, 1], [1, -1, 1], [1, 1, 0], [-0.8, -0.6, 0], [-0.7, 0.9, 1], [0.8, -0.7, 1], [0.6, 0.8, 0]], ring: (() => { const a = [], r = rng(3); for (let i = 0; i < 40; i++) { const t = r() * 6.283, d = i % 2 ? 0.25 + r() * 0.3 : 0.75 + r() * 0.25; a.push([Math.cos(t) * d, Math.sin(t) * d, i % 2]); } return a; })() };
      const H = 8; let ds = 'xor', W1, b1, W2, b2, steps = 0, loss = 1;
      const init = () => { const r = rng(42); W1 = Array.from({ length: H }, () => [r() * 2 - 1, r() * 2 - 1]); b1 = Array.from({ length: H }, () => r() * 0.2 - 0.1); W2 = Array.from({ length: H }, () => r() * 2 - 1); b2 = 0; steps = 0; };
      const fwd = (x0, x1) => { const h = W1.map((w, j) => Math.tanh(w[0] * x0 + w[1] * x1 + b1[j])), z = h.reduce((s, v, j) => s + v * W2[j], b2); return { h, y: 1 / (1 + Math.exp(-z)) }; };
      const train = n => { const D = DS[ds], lr = 0.5; for (let k = 0; k < n; k++) { const gW1 = W1.map(() => [0, 0]), gb1 = b1.map(() => 0), gW2 = W2.map(() => 0); let gb2 = 0, L = 0; D.forEach(([a, b, t]) => { const { h, y } = fwd(a, b), e = y - t; L += -(t * Math.log(y + 1e-9) + (1 - t) * Math.log(1 - y + 1e-9)); gb2 += e; h.forEach((hv, j) => { gW2[j] += e * hv; const dh = e * W2[j] * (1 - hv * hv); gW1[j][0] += dh * a; gW1[j][1] += dh * b; gb1[j] += dh; }); }); const m = D.length; b2 -= lr * gb2 / m; for (let j = 0; j < H; j++) { W2[j] -= lr * gW2[j] / m; W1[j][0] -= lr * gW1[j][0] / m; W1[j][1] -= lr * gW1[j][1] / m; b1[j] -= lr * gb1[j] / m; } loss = L / m; steps++; } };
      box.innerHTML = `<div class="hgj-two"><div class="hgj-p"><canvas class="hgj-cv" data-cv style="aspect-ratio:1;max-width:320px;margin:auto" role="img" aria-label="신경망이 나눈 영역과 점들"></canvas></div>
        <div class="hgj-col"><div class="hgj-p"><h4>틀린 만큼 거꾸로 고쳐요 ${EX}</h4><p>파란 점과 진한 점을 가르는 선을 직선 하나로는 못 그어요. 숨은 층이 있는 신경망이 오차를 뒤에서 앞으로 나눠(역전파) 연결마다 조금씩 고치면, 굽은 경계가 생겨나요.</p></div>
          ${seg('ds', '문제 고르기', [['xor', 'XOR(대각선)'], ['ring', '원 안 / 밖']], 'xor')}
          <div class="hgj-ctl"><button class="btn pri" data-tr>학습 ▶</button><button class="btn" data-rs>처음부터</button></div><div class="hgj-big" data-l aria-live="off"></div></div></div>`;
      const cv = box.querySelector('[data-cv]');
      const paint = () => {
        if (!cv.isConnected) { if (tk) tk.stop(); return; }
        const { g, w, h } = fitCanvas(cv), C = cols(el), N = 28, s = w / N;
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const y = fwd(i / (N - 1) * 2.4 - 1.2, j / (N - 1) * 2.4 - 1.2).y; g.fillStyle = C.bg3; g.fillRect(i * s, j * s, s + 1, s + 1); fillA(g, C.blue, y * 0.55, () => g.fillRect(i * s, j * s, s + 1, s + 1)); }
        DS[ds].forEach(([a, b, t]) => { g.fillStyle = t ? C.blue : C.ink; g.beginPath(); g.arc((a + 1.2) / 2.4 * w, (b + 1.2) / 2.4 * h, 6, 0, 7); g.fill(); g.strokeStyle = C.bg; g.lineWidth = 2; g.stroke(); });
        box.querySelector('[data-l]').innerHTML = `${ko(loss, 3)}<small>오차 · 고친 횟수 ${ko(steps, 0)}</small>`;
        box.querySelector('[data-tr]').textContent = tk && tk.on ? '멈춤 ❚❚' : '학습 ▶';
      };
      const tk = ticker(el, api, () => { train(15); paint(); if (steps > 4000) { paint(); return false; } });
      box.querySelector('[data-tr]').addEventListener('click', () => { if (still()) { train(1500); paint(); return; } if (tk.on) tk.stop(); else tk.start(); paint(); });
      box.querySelector('[data-rs]').addEventListener('click', () => { tk.stop(); init(); loss = 1; paint(); });
      onSeg(box, 'ds', v => { ds = v; tk.stop(); init(); loss = 1; paint(); });
      onResize(cv, api, paint); init(); paint(); return () => tk.stop();
    };
    const labYB = box => {
      const WD = { 커피: [70, 40], 차: [92, 58], 우유: [60, 70], 물: [100, 82], 주스: [80, 30], 바위: [250, 140], 돌: [270, 120], 자동차: [220, 40], 버스: [245, 28] };
      const P = { 커피: 46, 차: 27, 우유: 12, 물: 8, 주스: 6, 바위: 0.1 };
      let sel = '커피';
      box.innerHTML = `<div class="hgj-two"><div class="hgj-p"><h4>비슷한 낱말은 가까운 자리에 ${EX}</h4><svg class="hgj-svg" viewBox="0 0 320 170" data-sv role="img"></svg><div class="hgj-ctl" data-ws>${Object.keys(WD).map(w => `<button class="btn" data-word="${w}" aria-pressed="${w === sel}">${w}</button>`).join('')}</div></div>
        <div class="hgj-col"><div class="hgj-p"><h4>“아침마다 따뜻한 ___ 한 잔을 마신다”</h4><div class="hgj-bars">${bars(Object.entries(P).map(([n, v]) => ({ n, v, hi: n === '커피' })), 50, v => v + '%')}</div></div><p class="small" style="margin:0">낱말마다 숫자 묶음(벡터)을 주면, ‘커피’ 다음에 올 말을 배운 것이 가까이 있는 ‘차’에도 번져요. 처음 보는 문장도 그럴듯하게 이어 갈 수 있는 이유예요. 벤지오의 신경망 언어 모델 연구가 이 길을 열었어요.</p></div></div>`;
      const paint = () => {
        const [sx, sy] = WD[sel], near = Object.keys(WD).filter(w => w !== sel).sort((a, b) => Math.hypot(WD[a][0] - sx, WD[a][1] - sy) - Math.hypot(WD[b][0] - sx, WD[b][1] - sy)).slice(0, 2);
        let o = ''; near.forEach(w => { o += `<line x1="${sx}" y1="${sy}" x2="${WD[w][0]}" y2="${WD[w][1]}" stroke="var(--blue)" stroke-width="2"/>`; });
        Object.entries(WD).forEach(([w, [a, b]]) => { const on = w === sel, nr = near.includes(w); o += `<circle cx="${a}" cy="${b}" r="${on ? 8 : 6}" fill="${on ? 'var(--blue)' : nr ? 'color-mix(in srgb,var(--blue) 50%,var(--bg3))' : 'var(--ink2)'}"/><text x="${a}" y="${b - 11}" text-anchor="middle" font-size="12" fill="var(--ink)" font-weight="${on ? 700 : 400}">${w}</text>`; });
        box.querySelector('[data-sv]').innerHTML = o; box.querySelector('[data-sv]').setAttribute('aria-label', `${sel}와 가장 가까운 낱말: ${near.join(', ')}`);
      };
      box.querySelectorAll('[data-word]').forEach(b => b.addEventListener('click', () => { sel = b.dataset.word; box.querySelectorAll('[data-word]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); paint(); }));
      paint(); return () => {};
    };
    const show = () => { stop(); const box = $('[data-lab]'); stop = (who === 'lc' ? labLC : who === 'gh' ? labGH : labYB)(box); };
    el.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => { who = b.dataset.w; el.querySelectorAll('[data-w]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); show(); }));
    show();
  };
  SP['2019-03'].title = '세 사람의 세 가지 아이디어, 직접 돌려 보기';
  SP['2019-03'].note = '수상 정보는 ACM 발표 · 세 실습은 단순화한 예시';

  /* ======================================================================
     2019-04 · OpenAI Five Finals (month data): 2–0 vs OG; 800 pfs-days; ~45,000 years of self-play over 10 months; 99.4% of 7,000+
     public games (arXiv 1912.06680). Per-day pace uses 10 months ≈ 304 days; the even monthly spread and the shuffle are 단순화한 예시.
     ====================================================================== */
  SP['2019-04'] = function (el, x, api) {
    style();
    let mo = 10, seed = 1;
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-p"><h4>10개월 동안 쌓인 자기 대국 시간</h4><div class="hgj-sl"><label for="hgj-og">학습 기간 <span data-mv></span></label><input id="hgj-og" type="range" min="0" max="10" step="0.5" value="10" data-m></div><div class="hgj-big" data-y aria-live="polite"></div><svg class="hgj-svg" viewBox="0 0 320 70" data-t role="img"></svg><p class="small" style="margin:0">10개월을 약 304일로 셈하면 하루에 약 148년치 게임을 한 셈이에요. 고르게 나눈 것은 단순화한 예시예요.</p></div>
        <div class="hgj-col"><div class="hgj-p"><h4>학습 계산 (로그 눈금)</h4><div class="hgj-bars">${bars([{ n: '1대1 봇 (2017)', v: Math.log10(8) }, { n: '2018년 6월', v: Math.log10(11) }, { n: '2018년 8월', v: Math.log10(35) }, { n: '2019년 4월 Finals', v: Math.log10(800), hi: true }], Math.log10(1000), v => ko(Math.pow(10, v), 0))}</div><p class="small" style="margin:8px 0 0">단위: 페타플롭/s-일. 8개월 전보다 20배 넘게 커졌어요.</p></div>
          <div class="hgj-big">2 : 0<small>세계 챔피언 OG 상대</small></div></div></div>
      <h3>공개 대전 7,000판 (한 칸 = 1판)</h3>
      <div class="hgj-p"><canvas class="hgj-cv" data-cv style="aspect-ratio:100/70" role="img" aria-label="7,000판 중 진 판 약 42판을 노란색으로 표시"></canvas><div class="hgj-leg" style="margin-top:6px"><span><i style="background:var(--blue)"></i>AI 승리</span><span><i style="background:var(--yel)"></i>사람이 이긴 판 (약 42판)</span></div><div class="hgj-ctl" style="margin-top:8px"><button class="btn" data-sh>다시 섞기</button></div></div>
      <p class="hgj-src">99.4%를 7,000판에 적용하면 진 판은 약 42판이에요(실제는 7,000판 이상). 진 판의 위치는 무작위 예시예요. 출처: OpenAI “OpenAI Five defeats Dota 2 world champions”(2019-04-15), Berner 외 “Dota 2 with Large Scale Deep Reinforcement Learning”(arXiv 1912.06680).</p></div>`;
    const $ = q => el.querySelector(q), cv = $('[data-cv]');
    const yrs = () => {
      const y = 45000 * mo / 10; $('[data-mv]').textContent = `${mo}개월`; $('[data-y]').innerHTML = `${ko(y, 0)}<small>년치 게임</small>`;
      let o = `<rect x="0" y="22" width="320" height="14" rx="7" fill="var(--bg3)"/><rect x="0" y="22" width="${320 * mo / 10}" height="14" rx="7" fill="var(--blue)"/>`;
      o += `<text x="0" y="60" font-size="11" fill="var(--ink2)">0년</text><text x="320" y="60" text-anchor="end" font-size="11" fill="var(--ink2)">45,000년</text><text x="0" y="14" font-size="11" fill="var(--ink)">달력으로 ${mo}개월 = 게임 속 ${ko(y, 0)}년</text>`;
      $('[data-t]').innerHTML = o; $('[data-t]').setAttribute('aria-label', `${mo}개월 동안 ${Math.round(y)}년치`);
    };
    const grid = () => {
      const { g, w, h } = fitCanvas(cv), C = cols(el), r = rng(seed), lose = new Set(); while (lose.size < 42) lose.add(Math.floor(r() * 7000));
      const cw = w / 100, ch = h / 70; g.clearRect(0, 0, w, h);
      g.fillStyle = C.blue; for (let i = 0; i < 7000; i++) if (!lose.has(i)) g.fillRect((i % 100) * cw, Math.floor(i / 100) * ch, cw - 0.6, ch - 0.6);
      g.fillStyle = C.yel; lose.forEach(i => g.fillRect((i % 100) * cw - 1, Math.floor(i / 100) * ch - 1, cw + 1.4, ch + 1.4));
    };
    $('[data-m]').addEventListener('input', e => { mo = +e.target.value; yrs(); });
    $('[data-sh]').addEventListener('click', () => { seed++; grid(); });
    onResize(cv, api, grid); yrs(); grid();
  };
  SP['2019-04'].title = '4만 5,000년의 연습, 7,000판의 시험';
  SP['2019-04'].note = '수치는 OpenAI 발표·논문 · 진 판 배치는 단순화한 예시';

  /* ======================================================================
     2019-05 · OECD Recommendation on AI (month data): 42 adherents (36 OECD + 6), five values-based principles (names per OECD.AI).
     The five case cards are a 단순화한 예시.
     ====================================================================== */
  SP['2019-05'] = function (el, x, api) {
    style();
    const PR = [['g', '포용적 성장·지속 가능한 발전·웰빙'], ['h', '인권·민주적 가치 (공정성·사생활 포함)'], ['t', '투명성·설명 가능성'], ['s', '견고성·보안·안전'], ['a', '책임성']];
    const CASES = [['대출 심사 AI가 거절 이유를 신청자에게 전혀 알려 주지 않아요.', 't'], ['얼굴 인식 AI가 특정 집단의 얼굴을 훨씬 자주 틀려요.', 'h'], ['배달 로봇이 센서가 고장 나도 멈추지 않고 계속 달려요.', 's'], ['AI 사고가 났는데 개발사도 운영사도 “우리 책임이 아니다”라고 해요.', 'a'], ['AI 도입의 이익이 일부에게만 가고, 환경 부담은 아무도 따지지 않아요.', 'g']];
    const r = rng(522), ord = CASES.map((_, i) => i).sort(() => r() - 0.5);
    let i = 0, score = 0, ans = null, lit = 0;
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-p"><h4>함께한 나라 42곳 (점 하나 = 한 나라)</h4><svg class="hgj-svg" viewBox="0 0 300 110" data-c role="img" aria-label="OECD 회원국 36개국과 비회원 6개국"></svg><div class="hgj-leg"><span><i style="background:var(--blue)"></i>OECD 회원국 36</span><span><i style="background:var(--ink)"></i>비회원 6: 아르헨티나·브라질·콜롬비아·코스타리카·페루·루마니아</span></div></div>
        <div class="hgj-col"><div class="hgj-p"><h4>다섯 가지 가치 원칙</h4>${PR.map((p, k) => `<p>${k + 1}. ${p[1]}</p>`).join('')}</div></div></div>
      <h3>이 사례는 어느 원칙에 걸릴까요? ${EX}</h3>
      <div data-q aria-live="polite"></div>
      <p class="hgj-src">원칙 이름은 OECD.AI “OECD AI Principles overview” 기준, 사례는 단순화한 예시예요(실제 사례는 여러 원칙에 함께 걸리기도 해요). 출처: OECD “Forty-two countries adopt new OECD Principles on Artificial Intelligence”(2019-05-22), OECD/LEGAL/0449.</p></div>`;
    const $ = q => el.querySelector(q);
    const dots = () => { let o = ''; for (let k = 0; k < 42; k++) { const on = k < lit; o += `<circle cx="${18 + (k % 14) * 20.5}" cy="${20 + Math.floor(k / 14) * 32}" r="${on ? 8 : 6}" fill="${!on ? 'var(--bg3)' : k < 36 ? 'var(--blue)' : 'var(--ink)'}"/>`; } $('[data-c]').innerHTML = o; };
    const q = () => {
      if (i >= ord.length) { $('[data-q]').innerHTML = `<div class="hgj-card"><h4>${score} / 5 맞혔어요</h4><p>다섯 원칙은 법이 아니라 권고지만, 한 달 뒤 G20 오사카 정상회의의 ‘G20 AI 원칙’의 바탕이 됐고, 2023년과 2024년에 개정됐어요.</p><div class="hgj-ctl"><button class="btn" data-again>다시 풀기</button></div></div>`; $('[data-again]').addEventListener('click', () => { i = 0; score = 0; ans = null; q(); }); return; }
      const [txt, k] = CASES[ord[i]];
      $('[data-q]').innerHTML = `<div class="hgj-card"><p class="small">사례 ${i + 1} / 5</p><p style="font-size:17px;font-weight:600">${txt}</p><div class="hgj-opt">${PR.map(p => `<button data-p="${p[0]}" class="${ans ? (p[0] === k ? 'ok' : p[0] === ans ? 'no' : '') : ''}" ${ans ? 'aria-disabled="true"' : ''}>${p[1]}</button>`).join('')}</div>${ans ? `<p>${ans === k ? '맞아요!' : '이 사례의 중심은 파란 원칙이에요.'}</p><div class="hgj-ctl"><button class="btn pri" data-nx>다음 사례</button></div>` : ''}</div>`;
      el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { if (ans) return; ans = b.dataset.p; if (ans === k) score++; q(); const nx = $('[data-nx]'); if (nx) nx.focus(); }));
      const nx = $('[data-nx]'); if (nx) nx.addEventListener('click', () => { i++; ans = null; q(); });
    };
    const tk = ticker(el, api, dt => { lit = Math.min(42, lit + dt * 30); dots(); if (lit >= 42) return false; });
    if (still()) { lit = 42; dots(); } else { dots(); tk.start(); }
    q();
  };
  SP['2019-05'].title = '42개국의 다섯 원칙, 사례에 맞춰 보기';
  SP['2019-05'].note = '원칙·국가 수는 OECD 문서 · 사례는 단순화한 예시';

  /* ======================================================================
     2019-07 · Microsoft $1B into OpenAI (month data) on the OpenAI LP capped-profit structure (first-round investors capped at 100×);
     "AI and Compute": doubling every 3.4 months (timeline in month data). Payout split and growth curve are arithmetic / 단순화한 예시.
     ====================================================================== */
  SP['2019-07'] = function (el, x, api) {
    style();
    let mul = 2.3, mon = 12;
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-p"><h4>수익 상한 회사: 100배까지만 ${EX}</h4><svg class="hgj-svg" viewBox="0 0 300 190" data-tank role="img"></svg>
        <div class="hgj-sl"><label for="hgj-cap">회사가 만들어 낸 가치 <span data-mv></span></label><input id="hgj-cap" type="range" min="0" max="3" step="0.05" value="2.3" data-m></div></div>
        <div class="hgj-col"><div class="hgj-big" data-iv></div><div class="hgj-big" data-nv></div><p class="small" style="margin:0">첫 투자자는 넣은 돈의 100배까지만 돌려받고, 넘치는 몫은 비영리 OpenAI로 가는 구조예요. 마이크로소프트의 10억 달러는 이 구조 위에서 들어왔고, 보도에 따르면 여러 해에 걸쳐 나눠 들어가는 방식이었어요.</p></div></div>
      <h3>왜 이렇게까지 큰돈이 필요했을까: 계산이 3.4개월마다 두 배</h3>
      <div class="hgj-two"><div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 300 150" data-gr role="img"></svg><div class="hgj-sl"><label for="hgj-dbl">지난 시간 <span data-tv></span></label><input id="hgj-dbl" type="range" min="0" max="36" step="1" value="12" data-t></div></div>
        <div class="hgj-col"><div class="hgj-big" data-g></div><p class="small" style="margin:0" data-gm></p></div></div>
      <div class="hgj-stats"><div><b>10억 달러</b><span>마이크로소프트 투자 (2019-07-22)</span></div><div><b>애저</b><span>OpenAI의 독점 클라우드</span></div><div><b>100배</b><span>첫 투자자 수익 상한</span></div></div>
      <p class="hgj-src">물탱크와 성장 곡선은 발표된 규칙(100배 상한, 3.4개월마다 두 배)으로 계산한 단순화한 예시예요. 출처: OpenAI “OpenAI LP”(2019-03-11), “Microsoft invests in and partners with OpenAI”(2019-07-22), OpenAI “AI and Compute”(2018-05-16).</p></div>`;
    const $ = q => el.querySelector(q);
    const tank = () => {
      const v = Math.pow(10, mul), inv = Math.min(v, 100), np = Math.max(0, v - 100), Y = q => 175 - Math.log10(1 + q) / Math.log10(1001) * 160;
      let o = `<rect x="40" y="15" width="90" height="160" rx="10" fill="var(--bg3)"/><rect x="170" y="15" width="90" height="160" rx="10" fill="var(--bg3)"/>`;
      o += `<rect x="40" y="${Y(inv)}" width="90" height="${175 - Y(inv)}" rx="10" fill="var(--blue)"/><rect x="170" y="${Y(np)}" width="90" height="${175 - Y(np)}" rx="10" fill="var(--ink)"/>`;
      o += `<line x1="34" x2="136" y1="${Y(100)}" y2="${Y(100)}" stroke="var(--yel)" stroke-width="3"/><text x="85" y="${Y(100) - 6}" text-anchor="middle" font-size="11" fill="var(--ink)" font-weight="700">상한 100배</text>`;
      o += `<text x="85" y="188" text-anchor="middle" font-size="11" fill="var(--ink2)">투자자 몫</text><text x="215" y="188" text-anchor="middle" font-size="11" fill="var(--ink2)">비영리로 넘침</text>`;
      if (np > 0) o += `<path d="M132 ${Y(100) + 4} Q150 ${Y(100) - 10} 168 ${Y(100) + 10}" fill="none" stroke="var(--ink2)" stroke-width="2"/>`;
      $('[data-tank]').innerHTML = o; $('[data-tank]').setAttribute('aria-label', `투자자 ${Math.round(inv)}배, 비영리 ${Math.round(np)}배`);
      $('[data-mv]').textContent = `투자금의 ${ko(v, 0)}배`;
      $('[data-iv]').innerHTML = `${ko(inv, 0)}배<small>투자자가 받는 몫</small>`; $('[data-nv]').innerHTML = `${ko(np, 0)}배<small>비영리 몫</small>`;
    };
    const growth = () => {
      const X = m => 20 + m / 36 * 270, Y = v => 135 - Math.log2(v) / Math.log2(Math.pow(2, 36 / 3.4)) * 120;
      let d = ''; for (let m = 0; m <= 36; m += 0.5) d += `${m ? 'L' : 'M'}${X(m).toFixed(1)} ${Y(Math.pow(2, m / 3.4)).toFixed(1)}`;
      let o = `<path d="${d}" fill="none" stroke="var(--ink2)" stroke-width="1.5" opacity=".5"/>`;
      let d2 = ''; for (let m = 0; m <= mon; m += 0.5) d2 += `${m ? 'L' : 'M'}${X(m).toFixed(1)} ${Y(Math.pow(2, m / 3.4)).toFixed(1)}`;
      o += `<path d="${d2}" fill="none" stroke="var(--blue)" stroke-width="3"/><circle cx="${X(mon)}" cy="${Y(Math.pow(2, mon / 3.4))}" r="5" fill="var(--blue)"/>`;
      [0, 12, 24, 36].forEach(m => { o += `<text x="${X(m)}" y="148" text-anchor="middle" font-size="10" fill="var(--ink2)">${m}개월</text>`; });
      $('[data-gr]').innerHTML = o; $('[data-gr]').setAttribute('aria-label', `${mon}개월 뒤 약 ${Math.round(Math.pow(2, mon / 3.4))}배`);
      const g = Math.pow(2, mon / 3.4); $('[data-tv]').textContent = mon + '개월'; $('[data-g]').innerHTML = `${g >= 100 ? ko(g, 0) : ko(g, 1)}배<small>필요한 계산 (세로 로그 눈금)</small>`;
      $('[data-gm]').textContent = mon === 0 ? '오늘을 1로 놓아요.' : `3.4개월마다 두 배면 ${mon}개월에 ${mon >= 12 ? '연구소 혼자 감당하기 어려운 ' : ''}${g >= 100 ? ko(g, 0) : ko(g, 1)}배가 돼요. 1년이면 약 11.5배, 2년이면 약 133배예요.`;
    };
    $('[data-m]').addEventListener('input', e => { mul = +e.target.value; tank(); });
    $('[data-t]').addEventListener('input', e => { mon = +e.target.value; growth(); });
    tank(); growth();
  };
  SP['2019-07'].title = '100배 상한과 3.4개월마다 두 배';
  SP['2019-07'].note = '규칙은 OpenAI 발표 · 탱크·곡선은 그 규칙으로 계산한 예시';

  /* ======================================================================
     2020-03 · Agent57 (month data): human-normalized score = (agent − random) / (human − random); first to beat the human baseline on
     all 57 Atari games; many policies (exploratory → exploitative) in one network plus a controller that picks among them.
     The 12 game bars and the bandit (UCB) picker are 단순화한 예시.
     ====================================================================== */
  SP['2020-03'] = function (el, x, api) {
    style();
    const OLD = [1850, 920, 640, 410, 380, 300, 260, 190, 140, 60, 12, 0], NEW = [1700, 880, 610, 420, 390, 310, 270, 210, 180, 140, 125, 108];
    let ag = 'old', env = 'hard', cnt = [0, 0, 0, 0], sum = [0, 0, 0, 0], T = 0;
    const POL = ['탐험 아주 많이', '탐험 조금', '반반', '점수만 노림'], MEAN = { easy: [0.2, 0.45, 0.6, 0.8], hard: [0.7, 0.4, 0.2, 0.05] };
    el.innerHTML = `<div class="hgj">
      <div class="hgj-p"><h4>인간 정규화 점수</h4><p style="font-family:var(--mono);font-size:14px">(AI 점수 − 무작위 점수) ÷ (사람 점수 − 무작위 점수) × 100%</p><p class="small">0%는 아무렇게나 누르는 수준, 100%는 사람 기준선이에요. 게임마다 점수 단위가 달라도 같은 자로 잴 수 있어요.</p></div>
      <h3>평균이 높다고 다 잘하는 건 아니에요 ${EX}</h3>
      ${seg('ag', '에이전트', [['old', '이전 에이전트'], ['new', 'Agent57']], 'old')}
      <div class="hgj-two"><div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 320 170" data-g role="img"></svg></div>
        <div class="hgj-col"><div class="hgj-stats"><div><b data-mean></b><span>평균 (게임 12개)</span></div><div><b data-min></b><span>가장 못한 게임</span></div><div><b data-ok></b><span>사람 기준(100%) 넘은 게임</span></div></div><p class="small" style="margin:0" data-mm></p></div></div>
      <h3>어떤 정책을 쓸지 스스로 고르기 ${EX}</h3>
      ${seg('env', '게임 종류', [['hard', '보상이 멀리 숨은 게임'], ['easy', '보상이 가까운 게임']], 'hard')}
      <div class="hgj-two"><div class="hgj-p"><div class="hgj-bars" data-b></div></div>
        <div class="hgj-col"><div class="hgj-ctl"><button class="btn pri" data-run>시도 200번 ▶</button><button class="btn" data-rs>초기화</button></div><p class="small" style="margin:0" data-bm></p></div></div>
      <p class="hgj-src">게임 막대 값과 정책 고르기(UCB 방식의 단순 조절기)는 단순화한 예시예요. 실제 Agent57은 탐험 정도와 시간 할인이 다른 여러 정책을 한 신경망에 담고, 학습 중 메타 조절기가 고릅니다. 출처: DeepMind 블로그(2020-03-31), Badia 외 arXiv 2003.13350.</p></div>`;
    const $ = q => el.querySelector(q);
    const games = () => {
      const D = ag === 'old' ? OLD : NEW, Y = v => 150 - Math.log10(1 + v) / Math.log10(2001) * 140;
      let o = `<line x1="0" x2="320" y1="${Y(100)}" y2="${Y(100)}" stroke="var(--ink)" stroke-dasharray="4 3"/><text x="318" y="${Y(100) - 4}" text-anchor="end" font-size="10" fill="var(--ink)">사람 기준 100%</text>`;
      D.forEach((v, i) => { o += `<rect x="${8 + i * 26}" y="${Y(v)}" width="20" height="${150 - Y(v)}" rx="3" fill="${v < 100 ? 'var(--yel)' : 'var(--blue)'}"/><text x="${18 + i * 26}" y="164" text-anchor="middle" font-size="9" fill="var(--ink2)">${String.fromCharCode(65 + i)}</text>`; });
      $('[data-g]').innerHTML = o; $('[data-g]').setAttribute('aria-label', `게임 12개 점수, 사람 기준 미달 ${D.filter(v => v < 100).length}개`);
      const mean = D.reduce((a, b) => a + b, 0) / D.length;
      $('[data-mean]').textContent = ko(mean, 0) + '%'; $('[data-min]').textContent = ko(Math.min(...D), 0) + '%'; $('[data-ok]').textContent = D.filter(v => v >= 100).length + ' / 12';
      $('[data-mm]').textContent = ag === 'old' ? '평균은 어마어마하지만, 탐험이 어려운 몇 게임(노란색)에서는 사람에 한참 못 미쳐요.' : '평균은 비슷해도 가장 못한 게임까지 100%를 넘었어요. Agent57이 내세운 것이 바로 이 ‘전부’예요.';
    };
    const pick = () => { for (let k = 0; k < 4; k++) if (!cnt[k]) return k; let b = 0, bv = -1; for (let k = 0; k < 4; k++) { const v = sum[k] / cnt[k] + Math.sqrt(2 * Math.log(T) / cnt[k]); if (v > bv) { bv = v; b = k; } } return b; };
    const r = rng(331);
    const step = () => { const k = pick(); T++; cnt[k]++; sum[k] += r() < MEAN[env][k] ? 1 : 0; };
    const bd = () => { $('[data-b]').innerHTML = bars(POL.map((n, k) => ({ n, v: cnt[k], hi: cnt[k] === Math.max(...cnt) && T > 0 })), Math.max(10, ...cnt), v => v + '번'); const best = cnt.indexOf(Math.max(...cnt)); $('[data-bm]').textContent = T ? `${T}번 중 ‘${POL[best]}’을 가장 많이 골랐어요. ${env === 'hard' ? '보상이 멀리 숨은 게임에선 많이 돌아다녀야 점수를 찾아요.' : '보상이 가까운 게임에선 점수만 노리는 편이 이득이에요.'} 조절기는 잘 통한 정책을 더 자주 쓰면서, 덜 써 본 정책도 가끔 시험해요.` : '조절기가 네 정책을 번갈아 써 보며 어느 쪽이 보상을 더 주는지 배워요.'; };
    const tk = ticker(el, api, () => { for (let i = 0; i < 4; i++) step(); bd(); if (T >= 200) return false; });
    const reset = () => { cnt = [0, 0, 0, 0]; sum = [0, 0, 0, 0]; T = 0; tk.stop(); bd(); };
    $('[data-run]').addEventListener('click', () => { reset(); if (still()) { while (T < 200) step(); bd(); return; } tk.start(); });
    $('[data-rs]').addEventListener('click', reset);
    onSeg(el, 'ag', v => { ag = v; games(); }); onSeg(el, 'env', v => { env = v; reset(); });
    games(); bd();
  };
  SP['2020-03'].title = '평균이 아니라 가장 못한 게임까지';
  SP['2020-03'].note = '점수 정의는 딥마인드 논문 · 막대와 정책 고르기는 단순화한 예시';

  /* ======================================================================
     2020-07 · GPT-3 demo wave (month data): closed beta demos went viral; Altman: "The GPT-3 hype is way too much"; 175B parameters.
     The best-of-k selection is probability arithmetic: P(shown demo is good) = 1 − (1 − p)^k; the cards are a 단순화한 예시.
     ====================================================================== */
  SP['2020-07'] = function (el, x, api) {
    style();
    let p = 30, k = 8, all = false, seed = 1;
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-col"><div class="hgj-sl"><label for="hgj-p">한 번 뽑았을 때 좋은 답이 나올 확률 <span data-pv></span></label><input id="hgj-p" type="range" min="5" max="90" step="5" value="30" data-p></div>
          <div class="hgj-sl"><label for="hgj-k">몇 번 뽑아서 가장 좋은 것만 올리나 <span data-kv></span></label><input id="hgj-k" type="range" min="1" max="20" step="1" value="8" data-k></div>
          <div class="hgj-big" data-big aria-live="polite"></div><p class="small" style="margin:0" data-m></p></div>
        <div class="hgj-p"><h4>소셜 미디어 피드 ${EX}</h4><div data-feed style="display:grid;gap:6px"></div>
          <div class="hgj-ctl" style="margin-top:8px"><button class="btn" data-all aria-pressed="false">뒤에 숨은 시도 보기</button><button class="btn" data-re>새 피드</button></div></div></div>
      <div class="hgj-p"><p style="font-size:17px;font-weight:600">“The GPT-3 hype is way too much.”</p><p class="small">샘 올트먼 OpenAI CEO, 2020년 7월 하순 트위터. 약점이 있고 가끔 어처구니없는 실수를 한다고 덧붙였어요.</p></div>
      <p class="hgj-src">좋은 데모가 보일 확률 = 1 − (1 − p)^k로 계산해요. 피드 카드는 단순화한 예시예요. 출처: MIT Technology Review(2020-07-20), Synced(2020-08-04, 올트먼 발언), GPT-3 175B는 Brown 외 arXiv 2005.14165.</p></div>`;
    const $ = q => el.querySelector(q);
    const TOP = ['짧은 설명만으로 웹 화면 코드를 써 줬어요', '어려운 계약서를 쉬운 말로 바꿔 줬어요', '셰익스피어풍 시를 지었어요', '질문에 척척 답했어요', '디자인 시안을 글로 만들었어요'];
    const draw = () => {
      const pr = p / 100, show = 1 - Math.pow(1 - pr, k), r = rng(seed);
      $('[data-pv]').textContent = p + '%'; $('[data-kv]').textContent = k + '번';
      $('[data-big]').innerHTML = `${ko(show * 100, 0)}%<small>피드에 ‘놀라운 데모’가 보일 확률</small>`;
      $('[data-m]').textContent = `실제 실력은 ${p}%인데, ${k}번 중 최고만 올리면 보는 사람은 ${ko(show * 100, 0)}%짜리로 느껴요. 데모 열풍과 ‘생각이 없다’는 평가가 동시에 나온 이유예요.`;
      let o = '';
      for (let c = 0; c < 5; c++) { const tries = Array.from({ length: k }, () => r() < pr), good = tries.some(Boolean); o += `<div class="hgj-card" style="background:var(--bg3);padding:10px 12px"><p style="font-size:14px;margin:0">${good ? '✨ ' + TOP[c] : '😐 그럴듯하지만 엉뚱한 답'}</p>${all ? `<div class="hgj-chipline" style="margin-top:6px" aria-label="시도 ${k}번 중 좋은 답 ${tries.filter(Boolean).length}번">${tries.map(t => `<span class="${t ? 'f' : ''}" style="padding:2px 6px;font-size:11px">${t ? '좋음' : '실수'}</span>`).join('')}</div>` : ''}</div>`; }
      $('[data-feed]').innerHTML = o;
    };
    $('[data-p]').addEventListener('input', e => { p = +e.target.value; draw(); });
    $('[data-k]').addEventListener('input', e => { k = +e.target.value; draw(); });
    $('[data-all]').addEventListener('click', e => { all = !all; e.currentTarget.setAttribute('aria-pressed', String(all)); e.currentTarget.textContent = all ? '숨은 시도 감추기' : '뒤에 숨은 시도 보기'; draw(); });
    $('[data-re]').addEventListener('click', () => { seed++; draw(); });
    draw();
  };
  SP['2020-07'].title = '골라 올린 데모, 숨은 시도들';
  SP['2020-07'].note = '확률은 단순 계산 · 피드는 단순화한 예시 · 발언은 보도';

  /* ======================================================================
     2020-08 · GPT-3 fake blog (month data): #1 on Hacker News; of dozens of comments only 3–4 suspected AI; ~26,000 visitors in ~2 weeks.
     GPT-3 paper (Brown et al.): people judged 175B news articles at 52% accuracy (control model 86%, chance 50%).
     The 100-article run is a random draw at that accuracy; the comment strip is a 단순화한 예시.
     ====================================================================== */
  SP['2020-08'] = function (el, x, api) {
    style();
    const J = { ctrl: ['일부러 못 만든 모델 글', 86], g3: ['GPT-3 175B 글', 52], coin: ['동전 던지기', 50] };
    let j = 'g3', res = [], k = 0, seed = 5;
    el.innerHTML = `<div class="hgj">
      <h3>사람은 AI가 쓴 기사를 가려낼까 (기사 100편, 한 칸 = 한 편)</h3>
      ${seg('j', '무엇을 판별할까', Object.entries(J).map(([a, b]) => [a, b[0]]), 'g3')}
      <div class="hgj-two"><div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 300 150" data-g role="img"></svg><div class="hgj-leg" style="margin-top:6px"><span><i style="background:var(--blue)"></i>맞게 판별</span><span><i style="background:var(--yel)"></i>틀림</span></div></div>
        <div class="hgj-col"><div class="hgj-big" data-a aria-live="polite"></div><p class="small" style="margin:0" data-m></p><div class="hgj-ctl"><button class="btn pri" data-go>100편 판별해 보기</button></div></div></div>
      <h3>해커뉴스 1위 글의 댓글 ${EX}</h3>
      <div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 320 70" data-cm role="img" aria-label="수십 개 댓글 중 AI라고 의심한 댓글 3~4개, 그마저 비추천"></svg><p class="small" style="margin:6px 0 0">수십 개 댓글 가운데 “AI가 쓴 것 같다”고 의심한 건 3~4개뿐이었고, 그 댓글들은 오히려 비추천을 받았어요(전체 댓글 수는 그림용).</p></div>
      <div class="hgj-stats"><div><b>1위</b><span>첫 글의 해커뉴스 순위</span></div><div><b>약 2만 6천 명</b><span>약 2주간 블로그 방문자(본인 공개)</span></div><div><b>약 2주</b><span>거의 매일 글을 올린 기간</span></div></div>
      <p class="hgj-src">판별 정확도: Brown 외 “Language Models are Few-Shot Learners”(arXiv 2005.14165) 뉴스 기사 판별 실험. 100편은 그 확률로 뽑은 모의 실험이에요. 블로그: MIT Technology Review(2020-08-14).</p></div>`;
    const $ = q => el.querySelector(q);
    const draw = () => {
      let o = ''; for (let i = 0; i < 100; i++) { const v = i < k ? res[i] : null; o += `<rect x="${(i % 20) * 15}" y="${Math.floor(i / 20) * 26}" width="12" height="20" rx="3" fill="${v == null ? 'var(--bg3)' : v ? 'var(--blue)' : 'var(--yel)'}"/>`; }
      const c = res.slice(0, Math.floor(k)).filter(Boolean).length;
      $('[data-g]').innerHTML = o; $('[data-g]').setAttribute('aria-label', `${Math.floor(k)}편 중 ${c}편 맞힘`);
      $('[data-a]').innerHTML = `${J[j][1]}%<small>평균 판별 정확도</small>`;
      $('[data-m]').textContent = (k ? `이번 모의 판별: ${Math.floor(k)}편 중 ${c}편 맞힘. ` : '') + (j === 'g3' ? '52%는 동전 던지기(50%)와 거의 같아요. 사람이 쓴 글과 구별이 안 된다는 뜻이에요.' : j === 'ctrl' ? '어색하게 만든 모델 글은 사람들이 꽤 잘 알아봤어요.' : '아무 근거 없이 찍어도 절반은 맞아요.');
    };
    const tk = ticker(el, api, dt => { k = Math.min(100, k + dt * 80); draw(); if (k >= 100) return false; });
    const go = () => { const r = rng(seed++); res = Array.from({ length: 100 }, () => r() < J[j][1] / 100); if (still()) { k = 100; draw(); return; } k = 0; tk.stop(); tk.start(); };
    $('[data-go]').addEventListener('click', go);
    onSeg(el, 'j', v => { j = v; k = 0; res = []; tk.stop(); draw(); });
    let o = ''; const sus = [5, 13, 22, 29]; for (let i = 0; i < 32; i++) { const s = sus.includes(i); o += `<rect x="${(i % 16) * 20}" y="${Math.floor(i / 16) * 34 + 4}" width="16" height="26" rx="4" fill="${s ? 'var(--yel)' : 'var(--bg3)'}" opacity="${s ? 0.5 : 1}"/>${s ? `<text x="${(i % 16) * 20 + 8}" y="${Math.floor(i / 16) * 34 + 22}" text-anchor="middle" font-size="11" fill="var(--ink)">▼</text>` : ''}`; }
    $('[data-cm]').innerHTML = o;
    draw();
  };
  SP['2020-08'].title = '52%: 동전 던지기와 다르지 않은 눈';
  SP['2020-08'].note = '판별 정확도는 GPT-3 논문 · 판별 실험·댓글 그림은 단순화한 예시';

  /* ======================================================================
     2020-09 · Microsoft exclusive GPT-3 licence (month data): MS may use GPT-3 in its own products; OpenAI keeps the API;
     The Register: not offered on rival clouds; terms undisclosed. The door diagram is a 단순화한 예시.
     ====================================================================== */
  SP['2020-09'] = function (el, x, api) {
    style();
    const RO = { dev: ['API 이용 개발자', [1, 0, 0], '문장을 보내고 답을 받아요. 모델 안쪽(코드·가중치)은 볼 수 없어요. 계약 뒤에도 API는 그대로 유지됐어요.'], ms: ['마이크로소프트', [1, 1, 0], 'API와 함께, GPT-3 기술을 자기 제품과 서비스 안에 넣어 쓸 수 있는 독점 라이선스를 얻었어요.'], cloud: ['다른 클라우드 (구글 클라우드·AWS 등)', [0, 0, 0], '더 레지스터 보도에 따르면 GPT-3를 자기 클라우드 상품으로 내놓을 수 없게 됐어요.'] };
    let role = 'dev', t = 0;
    el.innerHTML = `<div class="hgj">
      ${seg('ro', '누구의 눈으로 볼까', Object.entries(RO).map(([a, b]) => [a, b[0]]), 'dev')}
      <div class="hgj-two"><div class="hgj-p"><h4>GPT-3로 들어가는 세 개의 문 ${EX}</h4><svg class="hgj-svg" viewBox="0 0 320 200" data-sv role="img"></svg></div>
        <div class="hgj-col"><div class="hgj-p" data-ex aria-live="polite"></div>
          <div class="hgj-p"><h4>이어진 흐름</h4><div class="hgj-chipline"><span>2019-07 · 10억 달러 투자</span><span>2020-06-11 · API 베타</span><span class="f">2020-09-22 · 독점 라이선스</span><span>2021-06-29 · Copilot</span></div></div></div></div>
      <p class="hgj-src">문 그림은 단순화한 예시이고, 계약 금액 등 세부 조건은 공개되지 않았어요. 출처: Official Microsoft Blog(2020-09-22), OpenAI(2020-09-22), The Register(2020-09-23).</p></div>`;
    const $ = q => el.querySelector(q);
    const DOORS = [['API: 문장 보내고 답 받기', 40], ['자기 제품 안에 넣기 (라이선스)', 100], ['다른 클라우드 상품으로 팔기', 160]];
    const draw = () => {
      const acc = RO[role][1]; let o = `<rect x="226" y="60" width="84" height="80" rx="14" fill="var(--ink)"/><text x="268" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="var(--bg)">GPT-3</text><text x="268" y="116" text-anchor="middle" font-size="10" fill="var(--bg)">175B</text>`;
      DOORS.forEach(([lb, y], i) => { const a = acc[i]; o += `<path d="M150 ${y} C190 ${y} 200 100 226 100" fill="none" stroke="${a ? 'var(--blue)' : 'var(--ink2)'}" stroke-width="${a ? 3 : 1.5}" ${a ? '' : 'stroke-dasharray="4 4" opacity=".5"'}/><rect x="6" y="${y - 18}" width="144" height="36" rx="10" fill="${a ? 'color-mix(in srgb,var(--blue) 18%,var(--bg3))' : 'var(--bg3)'}"/><text x="14" y="${y + 4}" font-size="11" fill="var(--ink)">${a ? '✓' : '✕'} ${lb}</text>`;
        if (a && !still()) { const q = (t + i * 0.33) % 1, bx = q < 0.5 ? 150 + q * 2 * 40 : 190 + (q - 0.5) * 2 * 36, by = q < 0.5 ? y : y + (100 - y) * (q - 0.5) * 2; o += `<circle cx="${bx}" cy="${by}" r="4" fill="var(--blue)"/>`; } });
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', `${RO[role][0]}: ` + DOORS.map((d, i) => (acc[i] ? '열림 ' : '닫힘 ') + d[0]).join(', '));
      $('[data-ex]').innerHTML = `<h4>${RO[role][0]}</h4><p>${RO[role][2]}</p>`;
    };
    const tk = ticker(el, api, dt => { t += dt * 0.6; draw(); });
    onSeg(el, 'ro', v => { role = v; draw(); });
    draw(); if (!still()) tk.start();
  };
  SP['2020-09'].title = '같은 모델, 세 개의 문';
  SP['2020-09'].note = '계약 내용은 발표·보도 · 문 그림은 단순화한 예시';

  /* ======================================================================
     2021-02 · Google Ethical AI (month data): Gebru out (2020-12-02); Mitchell's access locked (2021-01); Mitchell fired and 10 Google
     Research teams regrouped under Marian Croak (2021-02-19); "Stochastic Parrots" at FAccT (2021-03). Facts only; no opinion.
     ====================================================================== */
  SP['2021-02'] = function (el, x, api) {
    style();
    const EV = [['2020-12-02', '팀닛 게브루, 회사를 떠나게 된 사실을 공개', '공동 리더 두 명 중 한 명이 떠났어요.'], ['2021-01', '마거릿 미첼, 회사 계정 접근이 막힌 채 조사', '남은 공동 리더도 조사를 받게 됐어요. 악시오스는 회사 이메일 사용에 대한 조사라고 보도했어요.'], ['2021-02-19', '미첼 해고 · 10개 팀 재편', '구글은 행동 강령 위반을 이유로 들었어요. 같은 날 윤리 AI 팀을 포함한 구글 리서치 10개 팀이 마리안 크로크 부사장 아래로 모였어요.'], ['2021-03', '‘확률적 앵무새’ 논문 FAccT 발표', '갈등의 발단이 된 논문은 결국 학회에서 발표됐어요.']];
    let s = 0;
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-p"><svg class="hgj-svg" viewBox="0 0 320 200" data-o role="img"></svg></div>
        <div class="hgj-col"><div class="hgj-big" data-d></div><div class="hgj-p" data-t aria-live="polite"></div>
          <div class="hgj-ctl"><button class="btn" data-pv aria-label="이전 사건">◀ 이전</button><button class="btn pri" data-nx aria-label="다음 사건">다음 ▶</button></div></div></div>
      <div class="hgj-p"><p>질문은 하나로 모여요. AI의 위험을 연구하는 사람들이 그 AI를 만드는 회사 안에 있을 때, 연구는 얼마나 독립적일 수 있을까요?</p></div>
      <p class="hgj-src">출처: Fortune·VentureBeat·Axios·TechCrunch(모두 2021-02-19). 10개 팀은 벤처비트 보도 기준이에요. 그림은 조직 변화를 보여 주는 단순화한 예시예요.</p></div>`;
    const $ = q => el.querySelector(q);
    const draw = () => {
      const [d, t, m] = EV[s]; let o = '';
      const lead = (cx, gone, nm) => `<circle cx="${cx}" cy="40" r="20" fill="${gone ? 'var(--bg3)' : 'var(--blue)'}"/><text x="${cx}" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="${gone ? 'var(--ink2)' : '#fff'}">${nm}</text><text x="${cx}" y="76" text-anchor="middle" font-size="10" fill="var(--ink2)">${gone ? '떠남' : s === 1 && nm === '미첼' ? '조사 중' : '공동 리더'}</text>`;
      o += lead(110, s >= 0, '게브루') + lead(210, s >= 2, '미첼');
      if (s === 1) o += `<circle cx="210" cy="40" r="24" fill="none" stroke="var(--ink2)" stroke-dasharray="3 3"/>`;
      const grp = s >= 2;
      if (grp) o += `<rect x="40" y="104" width="240" height="88" rx="14" fill="color-mix(in srgb,var(--blue) 10%,var(--bg3))"/><text x="160" y="186" text-anchor="middle" font-size="11" fill="var(--ink)">마리안 크로크 부사장 아래로</text>`;
      for (let i = 0; i < 10; i++) { const tx = grp ? 58 + (i % 5) * 44 : 16 + i * 30, ty = grp ? 116 + Math.floor(i / 5) * 30 : 130 + (i % 2) * 26; o += `<rect x="${tx}" y="${ty}" width="${grp ? 36 : 24}" height="22" rx="5" fill="${i === 0 ? 'var(--ink)' : 'var(--ink2)'}" opacity="${i === 0 ? 1 : .55}" style="transition:all .5s"/>`; }
      o += `<text x="${grp ? 76 : 28}" y="${grp ? 131 : 145}" text-anchor="middle" font-size="9" fill="var(--bg)">윤리</text>`;
      $('[data-o]').innerHTML = o; $('[data-o]').setAttribute('aria-label', `${d}: ${t}`);
      $('[data-d]').innerHTML = `${d}<small>${s + 1} / 4</small>`; $('[data-t]').innerHTML = `<h4>${t}</h4><p>${m}</p>`;
      $('[data-pv]').disabled = s === 0; $('[data-nx]').disabled = s === 3;
    };
    $('[data-pv]').addEventListener('click', () => { s = Math.max(0, s - 1); draw(); });
    $('[data-nx]').addEventListener('click', () => { s = Math.min(3, s + 1); draw(); });
    draw();
  };
  SP['2021-02'].title = '석 달 사이, 공동 리더 두 명이 떠나다';
  SP['2021-02'].note = '사실은 2021-02-19 보도 · 조직 그림은 단순화한 예시';

  /* ======================================================================
     2021-07 · AlphaFold DB (month data): ~350,000 structures at launch (human ~20,000 + 20 organisms), 98.5% of human proteins,
     214M+ by the 2023 NAR paper. The pLDDT bands (>90, 70–90, 50–70, <50) follow the AlphaFold DB legend.
     The folding chain is a 단순화한 예시 (not a real protein).
     ====================================================================== */
  SP['2021-07'] = function (el, x, api) {
    style();
    const NB = 46; let f = 0, yr = '2021', fill = 1;
    const path = (() => { const a = []; for (let i = 0; i < NB; i++) { const t = i / (NB - 1), ang = t * 9.5, rad = 18 + 46 * Math.abs(Math.sin(t * 3.1)); a.push([Math.cos(ang) * rad * (0.6 + 0.4 * Math.cos(t * 5)), Math.sin(ang) * rad * 0.75]); } return a; })();
    const conf = Array.from({ length: NB }, (_, i) => i < 4 || i > NB - 5 ? 40 : i > 18 && i < 24 ? 62 : i % 7 === 0 ? 80 : 93);
    el.innerHTML = `<div class="hgj">
      <div class="hgj-two"><div class="hgj-p"><h4>한 줄 사슬이 접혀 모양이 돼요 ${EX}</h4><svg class="hgj-svg" viewBox="-160 -100 320 200" data-ch role="img" aria-label="아미노산 사슬이 접히는 모습"></svg>
        <div class="hgj-sl"><label for="hgj-fold">접기 <span data-fv></span></label><input id="hgj-fold" type="range" min="0" max="100" step="1" value="0" data-f></div>
        <div class="hgj-ctl"><button class="btn pri" data-play>접기 ▶</button></div>
        <div class="hgj-leg" style="margin-top:6px"><span><i style="background:var(--blue)"></i>예측 신뢰 매우 높음(&gt;90)</span><span><i style="background:color-mix(in srgb,var(--blue) 45%,var(--bg3))"></i>높음(70~90)</span><span><i style="background:var(--yel)"></i>낮음(50~70)</span><span><i style="background:var(--ink2)"></i>매우 낮음(&lt;50)</span></div></div>
        <div class="hgj-col"><div class="hgj-p"><p>단백질은 아미노산이 한 줄로 이어진 사슬이고, 어떻게 접히느냐가 하는 일을 정해요. 알파폴드는 서열만 보고 접힌 모양과, 부분마다 얼마나 확신하는지(pLDDT)를 함께 내놓아요. 사슬 끝처럼 흐느적거리는 부분은 확신이 낮게 나와요.</p></div>
          <div class="hgj-stats"><div><b>98.5%</b><span>예측 구조가 생긴 사람 단백질</span></div><div><b>약 2만 개</b><span>사람 단백질 전체</span></div><div><b>20개</b><span>함께 담긴 다른 생물 (대장균·초파리·생쥐 등)</span></div></div></div></div>
      <h3>데이터베이스의 크기 (점 하나 = 구조 1만 개)</h3>
      ${seg('yr', '시점', [['2021', '2021년 7월 출시'], ['2023', '2023년 논문']], '2021')}
      <div class="hgj-p"><canvas class="hgj-cv" data-cv style="height:230px" role="img" aria-label="구조 수를 점으로 표시"></canvas><div class="hgj-big" data-n style="margin-top:8px" aria-live="polite"></div><p class="small" style="margin:0" data-m></p></div>
      <p class="hgj-src">사슬 모양과 신뢰도 배치는 단순화한 예시예요(신뢰도 구간은 AlphaFold DB 범례). 숫자: EMBL “AlphaFold database launch”(2021-07-22), TechCrunch(2021-07-22, 98.5%), Varadi 외 Nucleic Acids Research(2024판, 2억 1400만 개 이상).</p></div>`;
    const $ = q => el.querySelector(q), cv = $('[data-cv]');
    const cc = c => c > 90 ? 'var(--blue)' : c > 70 ? 'color-mix(in srgb,var(--blue) 45%,var(--bg3))' : c > 50 ? 'var(--yel)' : 'var(--ink2)';
    const chain = () => {
      const e = f * f * (3 - 2 * f), P = path.map((p, i) => { const sx = -150 + i * (300 / (NB - 1)); return [sx + (p[0] - sx) * e, p[1] * e]; });
      let o = `<path d="${P.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')}" fill="none" stroke="var(--ink2)" stroke-width="2" opacity=".5"/>`;
      P.forEach((p, i) => { o += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.2" fill="${f > 0.95 ? cc(conf[i]) : 'var(--ink2)'}"/>`; });
      $('[data-ch]').innerHTML = o; $('[data-fv]').textContent = Math.round(f * 100) + '%';
    };
    const dots = () => {
      const { g, w, h } = fitCanvas(cv), C = cols(el), tot = yr === '2021' ? 35 : 21400, n = Math.floor(tot * fill), s = Math.max(1, Math.floor(Math.sqrt(w * (h - 4) / 21400) * 10) / 10), per = Math.max(1, Math.floor(w / s));
      g.clearRect(0, 0, w, h);
      if (yr === '2021') { g.fillStyle = C.blue; for (let i = 0; i < n; i++) { g.beginPath(); g.arc(12 + (i % 12) * 18, 14 + Math.floor(i / 12) * 18, 6, 0, 7); g.fill(); } g.fillStyle = C.yel; for (let i = 0; i < 2; i++) { g.beginPath(); g.arc(12 + i * 18, 14, 6, 0, 7); g.fill(); } }
      else { g.fillStyle = C.blue; for (let i = 0; i < n; i++) g.fillRect((i % per) * s, Math.floor(i / per) * s, s - 0.5, s - 0.5); g.fillStyle = C.yel; g.fillRect(0, 0, s * 35 - 0.5, s - 0.5); }
      $('[data-n]').innerHTML = yr === '2021' ? `약 35만<small>개 구조 (점 35개)</small>` : `2억 1,400만+<small>개 구조 (점 21,400개)</small>`;
      $('[data-m]').textContent = yr === '2021' ? '노란 점 두 개 = 사람 단백질 약 2만 개. 출시 때는 사람과 20개 생물의 단백질이었어요.' : '2년 남짓 만에 약 611배. 맨 윗줄 노란 띠가 2021년 출시분 전체(35점)예요. 출시 때 몇 달 안에 1억 개 이상으로 늘리겠다던 계획을 훌쩍 넘었어요.';
    };
    const tk = ticker(el, api, dt => { f = Math.min(1, f + dt * 0.5); $('[data-f]').value = Math.round(f * 100); chain(); if (f >= 1) return false; });
    const tg = ticker(el, api, dt => { fill = Math.min(1, fill + dt * 0.8); dots(); if (fill >= 1) return false; });
    $('[data-play]').addEventListener('click', () => { if (still()) { f = 1; $('[data-f]').value = 100; chain(); return; } f = 0; tk.stop(); tk.start(); });
    $('[data-f]').addEventListener('input', e => { tk.stop(); f = +e.target.value / 100; chain(); });
    onSeg(el, 'yr', v => { yr = v; if (still()) { fill = 1; dots(); return; } fill = 0; tg.stop(); tg.start(); });
    onResize(cv, api, dots); chain(); dots();
  };
  SP['2021-07'].title = '사슬 하나를 접는 일, 2억 번';
  SP['2021-07'].note = '구조 수는 EMBL·논문 · 사슬 그림은 단순화한 예시';

  /* ======================================================================
     2021-11 · OpenAI API without waitlist (month data): beta 2020-06-11 → open 2021-11-18 (17 months) in supported countries; tens of
     thousands of developers; safeguards: free content filter, pre-launch app review, misuse monitoring, prohibited categories
     (hate, harassment, violence, self-harm, spam, malware). The app-idea checker and the waiting queue are a 단순화한 예시.
     ====================================================================== */
  SP['2021-11'] = function (el, x, api) {
    style();
    const F0 = ['신청서 내기', '대기 명단', '심사', '키 받기', '앱 만들기', '출시 전 검토', '출시'], F1 = ['가입', '키 받기', '앱 만들기', '출시 전 검토', '출시'];
    const IDEAS = { blog: ['블로그 글 초안 도우미', true, ''], code: ['코드 설명 도우미', true, ''], spam: ['광고 메일 대량 자동 발송', false, '스팸'], hate: ['특정 집단을 비하하는 글 생성기', false, '증오'], mal: ['악성코드 자동 작성기', false, '악성코드'] };
    let era = '2020', st = -1, wait = 0, idea = 'blog', tq = 0;
    el.innerHTML = `<div class="hgj">
      ${seg('era', '시점', [['2020', '2020년 6월 베타'], ['2021', '2021년 11월 이후']], '2020')}
      <div class="hgj-p"><h4>개발자 한 명의 여정 ${EX}</h4><div class="hgj-flow" data-fl aria-live="polite"></div><div class="hgj-ctl" style="margin-top:10px"><button class="btn pri" data-go>출발 ▶</button></div><p class="small" style="margin:8px 0 0" data-fm></p></div>
      <h3>대기 명단은 없어져도, 검토는 남았어요</h3>
      <div class="hgj-two"><div class="hgj-col">${seg('id', '앱 아이디어', Object.entries(IDEAS).map(([a, b]) => [a, b[0]]), 'blog')}</div>
        <div class="hgj-card" data-rv aria-live="polite"></div></div>
      <div class="hgj-stats"><div><b>17개월</b><span>비공개 베타에서 공개까지</span></div><div><b>수만 명</b><span>이미 쓰던 개발자</span></div><div><b>지원 국가</b><span>에서만 바로 가입</span></div></div>
      <p class="hgj-src">여정의 단계와 아이디어 판정은 단순화한 예시예요. 안전장치와 금지 범주: OpenAI “OpenAI’s API now available with no waitlist”(2021-11-18), Axios(2021-11-18).</p></div>`;
    const $ = q => el.querySelector(q);
    const fl = () => {
      const F = era === '2020' ? F0 : F1;
      $('[data-fl]').innerHTML = F.map((s, i) => `<span class="${i === st ? 'on' : i < st ? 'done' : ''}">${s}${i === 1 && era === '2020' && st === 1 ? ` · 앞에 ${Math.max(0, Math.ceil(wait))}명` : ''}</span>${i < F.length - 1 ? '<em>→</em>' : ''}`).join('');
      $('[data-fm]').textContent = st < 0 ? (era === '2020' ? '베타 때는 신청 후 대기 명단에서 차례를 기다리고 심사를 받아야 했어요.' : '지원 국가의 개발자라면 가입하자마자 키를 받아요.') : st >= F.length - 1 ? (era === '2020' ? '긴 기다림 끝에 출시! (대기 인원은 예시)' : '대기 없이 바로. 하지만 출시 전 검토는 여전히 거쳐요.') : '';
    };
    const tk = ticker(el, api, dt => { const F = era === '2020' ? F0 : F1; tq += dt; if (era === '2020' && st === 1 && wait > 0) { wait -= dt * 60; fl(); return; } if (tq > 0.6) { tq = 0; st++; fl(); } if (st >= F.length - 1) { fl(); return false; } });
    $('[data-go]').addEventListener('click', () => { const F = era === '2020' ? F0 : F1; st = 0; wait = era === '2020' ? 180 : 0; tq = 0; if (still()) { st = F.length - 1; fl(); return; } tk.stop(); tk.start(); fl(); });
    onSeg(el, 'era', v => { era = v; st = -1; tk.stop(); fl(); });
    const rv = () => { const [n, ok, cat] = IDEAS[idea]; $('[data-rv]').innerHTML = `<h4>${n}</h4><p>${ok ? '✓ 금지 범주에 해당하지 않아요. 무료 콘텐츠 필터를 붙이고 <b>출시 전 앱 검토</b>를 통과하면 내놓을 수 있어요. 출시 뒤에도 오용 감시는 계속돼요.' : `✕ 금지 범주 ‘${cat}’에 해당해요. 대기 명단이 없어도 이런 앱은 만들 수 없어요.`}</p><p class="small">금지 범주 예: 증오 · 괴롭힘 · 폭력 · 자해 · 스팸 · 악성코드</p>`; };
    onSeg(el, 'id', v => { idea = v; rv(); });
    fl(); rv();
  };
  SP['2021-11'].title = '기다림은 사라지고, 검토는 남다';
  SP['2021-11'].note = '안전장치는 OpenAI 발표 · 여정과 판정은 단순화한 예시';
})();
