/* special scenes (k) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2022-07 BLOOM language waffle · 2023-05 one month that moved the question · 2023-06 EU AI Act vote + risk tiers + fine ·
   2023-08 HyperCLOVA X bytes vs syllables + claim scale · 2024-01 Galaxy AI call translation path · 2024-07 Llama 3.1 405B GPU memory + IMO board ·
   2025-06 Meta–Scale network + Tower of Hanoi · 2025-09 Sora 2 physics + provenance layers · 2025-10 260k GPUs grid ·
   2025-11 benchmark leader by purpose · 2026-03 red-line matrix · 2026-06 Fable 5 routing + price · 2026-09 Astra test method + saturation.
   Facts come from the month object (x) or the primary sources named in each scene's caption. Hand-made parts are tagged "단순화한 예시".
   Korean UI, 390px, keyboard reachable, prefers-reduced-motion, loops stop with the element (api.cleanup). */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EX = '<span class="hgk-ex">단순화한 예시</span>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ko = (v, d = 1) => (+v).toLocaleString('ko-KR', { maximumFractionDigits: d });
  const CSS = `
.hgk{display:grid;gap:14px}
.hgk h3{font-size:18px;margin:6px 0 0}
.hgk h4{font-size:16px;margin:0 0 8px;line-height:1.35}
.hgk-p{background:var(--bg);border-radius:14px;padding:14px 16px;min-width:0}
.hgk-p p{margin:0;font-size:15px}
.hgk-p p+p{margin-top:8px}
.hgk-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hgk .seg{flex-wrap:wrap;max-width:100%}
.hgk-two{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start}
.hgk-col{display:grid;gap:12px;align-content:start;min-width:0}
.hgk-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hgk-ex{display:inline-block;font-size:12px;font-weight:600;padding:1px 8px;border-radius:999px;background:var(--bg3);color:var(--ink2);margin-left:6px;vertical-align:2px;white-space:nowrap}
.hgk [hidden]{display:none!important}
.hgk-sl{display:grid;gap:2px}
.hgk-sl label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}
.hgk-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hgk input[type=range]{width:100%;accent-color:var(--blue);min-height:32px;margin:0}
.hgk input[type=text]{width:100%;box-sizing:border-box;min-height:44px;border:0;border-radius:12px;padding:0 14px;background:var(--bg3);color:var(--ink);font:inherit;font-size:16px}
.hgk-big{font-size:30px;font-weight:700;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums}
.hgk-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hgk-svg{display:block;width:100%;height:auto}
.hgk-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px}
.hgk-stats div{background:var(--bg);border-radius:12px;padding:10px 12px}
.hgk-stats b{display:block;font-size:21px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.25}
.hgk-stats span{font-size:13px;color:var(--ink2)}
.hgk-chips{display:flex;flex-wrap:wrap;gap:6px}
.hgk .hgk-chips button{min-height:40px;padding:0 12px;font-size:14px;font-weight:500;background:var(--bg)}
.hgk .hgk-p .hgk-chips button{background:var(--bg3)}
.hgk .hgk-chips button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.hgk-bars{display:grid;gap:8px}
.hgk-bar{display:grid;grid-template-columns:9em minmax(0,1fr) 5em;gap:10px;align-items:center;font-size:14px}
.hgk-bar>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hgk-bar .t{position:relative;height:16px;border-radius:8px;background:var(--bg3)}
.hgk-bar .t i{display:block;height:100%;border-radius:8px;background:var(--ink2);transition:width .5s cubic-bezier(.2,.8,.2,1)}
.hgk-bar.hi .t i{background:var(--blue)}
.hgk-bar.y .t i{background:var(--yel)}
.hgk-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hgk-race{position:relative}
.hgk-race .hgk-bar{position:absolute;left:0;right:0;top:0;transition:transform .55s cubic-bezier(.2,.8,.2,1)}
.hgk-meter{height:10px;border-radius:5px;background:var(--bg3);overflow:hidden}
.hgk-meter i{display:block;height:100%;background:var(--blue);border-radius:5px;transition:width .35s}
.hgk-meter.y i{background:var(--yel)}
.hgk-stage{position:relative;border-radius:16px;overflow:hidden;background:var(--bg);height:clamp(220px,34vw,300px)}
.hgk-stage>svg,.hgk-stage>canvas{position:absolute;inset:0;width:100%;height:100%}
.hgk-stage .cap{position:absolute;left:12px;bottom:8px;z-index:1;font-size:13px;color:var(--ink2);pointer-events:none}
.hgk-card{background:var(--bg);border-radius:16px;padding:14px 16px;display:grid;gap:6px;animation:hgkPop .35s both}
.hgk-card b{font-size:17px;line-height:1.4}
.hgk-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--ink2)}
.hgk-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.hgk-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:6px}
.hgk .hgk-tiles button{min-height:52px;height:auto;padding:8px 10px;border-radius:12px;font-size:14px;font-weight:500;line-height:1.3;justify-content:flex-start;text-align:left;background:var(--bg)}
.hgk .hgk-tiles button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.hgk-list{display:grid;gap:6px}
.hgk-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;background:var(--bg);border-radius:12px;padding:8px 10px 8px 14px;font-size:14.5px;line-height:1.4}
.hgk-p .hgk-row{background:var(--bg2)}
.hgk-row .seg button{min-height:34px;font-size:13px;padding:0 10px}
.hgk-row.ok{background:color-mix(in srgb,var(--blue) 10%,var(--bg))}
.hgk-row.no{background:color-mix(in srgb,var(--yel) 22%,var(--bg))}
.hgk-v{display:inline-block;font-size:12.5px;font-weight:700;padding:2px 9px;border-radius:999px;background:var(--bg3);color:var(--ink);white-space:nowrap}
.hgk-v.ok{background:var(--blueb);color:#fff}
.hgk-v.no{background:var(--yel);color:#14171f}
.hgk-tok{display:flex;flex-wrap:wrap;gap:4px}
.hgk-tok span{padding:2px 7px;border-radius:6px;background:var(--bg3);font-size:15px;animation:hgkPop .3s both}
.hgk-tok span:nth-child(even){background:color-mix(in srgb,var(--blue) 18%,var(--bg))}
.hgk-tok.b span{font:500 12.5px/1.5 var(--mono);padding:1px 5px}
.hgk-bub{display:grid;gap:8px}
.hgk-bub>div{max-width:88%;padding:10px 14px;border-radius:16px;font-size:15px;line-height:1.55;animation:hgkPop .35s both}
.hgk-bub .u{justify-self:end;background:var(--ink);color:var(--bg);border-bottom-right-radius:5px}
.hgk-bub .b{justify-self:start;background:var(--bg3);border-bottom-left-radius:5px}
.hgk-mx{width:100%;border-collapse:separate;border-spacing:4px;font-size:13.5px;table-layout:fixed}
.hgk-mx th{font-weight:600;text-align:left;padding:4px 6px;color:var(--ink2);vertical-align:bottom;line-height:1.3}
.hgk-mx td{background:var(--bg3);border-radius:8px;padding:7px 8px;line-height:1.35;vertical-align:top}
.hgk-mx td.ok{background:color-mix(in srgb,var(--blue) 16%,var(--bg))}
.hgk-mx td.no{background:var(--yel);color:#14171f;font-weight:600}
.hgk-mx td.now{animation:hgkPop .4s both}
@keyframes hgkPop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(max-width:760px){.hgk-two{grid-template-columns:minmax(0,1fr)}.hgk-big{font-size:26px}}
@media(max-width:520px){.hgk .seg{border-radius:18px}.hgk .seg button{padding:0 10px;font-size:14px}.hgk-bar{grid-template-columns:6.6em minmax(0,1fr) 4.4em;font-size:13px}.hgk-row{grid-template-columns:minmax(0,1fr)}.hgk-mx{font-size:12.5px}}
@media(prefers-reduced-motion:reduce){.hgk *{animation:none!important;transition:none!important}}`;
  const style = () => { if (document.getElementById('hgk-css')) return; const s = document.createElement('style'); s.id = 'hgk-css'; s.textContent = CSS; document.head.appendChild(s); };
  /* rAF loop tied to the element's life; fn(dt) returning false stops it */
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const seg = (name, label, items, cur) => `<div class="seg" role="group" aria-label="${label}">${items.map(([v, t]) => `<button type="button" data-${name}="${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div>`;
  const onSeg = (el, name, fn) => el.querySelectorAll(`[data-${name}]`).forEach(b => b.addEventListener('click', () => { const g = b.closest('.seg') || el; g.querySelectorAll(`[data-${name}]`).forEach(o => o.setAttribute('aria-pressed', String(o === b))); fn(b.dataset[name], b); }));
  const bars = (rows, max, fmtv) => rows.map(r => `<div class="hgk-bar${r.hi ? ' hi' : ''}${r.y ? ' y' : ''}"><span title="${r.n}">${r.n}</span><span class="t"><i style="width:${clamp(r.v / max * 100, 0.6, 100).toFixed(1)}%"></i></span><b>${fmtv ? fmtv(r.v) : ko(r.v)}</b></div>`).join('');
  const cssCol = (el, v) => { const s = document.createElement('span'); s.style.cssText = 'display:none;color:' + v; el.appendChild(s); const c = getComputedStyle(s).color; s.remove(); return c; };
  const rgbOf = (el, v) => { const c = cssCol(el, v), m = c.match(/[\d.]+/g) || [0, 0, 0], k = /color\(srgb/.test(c) ? 255 : 1; return m.slice(0, 3).map(n => +n * k); };
  const rgba = (a, al = 1) => `rgba(${a.map(v => Math.round(v)).join(',')},${al})`;
  const visible = (box, api) => { const o = { v: true }; if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { o.v = es[0].isIntersecting; }); io.observe(box); api.cleanup(() => io.disconnect()); } return o; };
  const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const fitCanvas = cv => { const w = cv.clientWidth || 300, h = cv.clientHeight || 150, d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, w, h }; };
  const ease = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  /* tiny timeline: events [{date,label}], current index k */
  const tline = (E, k, esc) => { const n = E.length, X = i => 18 + i * (304 / Math.max(1, n - 1)); let o = `<line x1="18" x2="322" y1="24" y2="24" stroke="var(--bg3)" stroke-width="4" stroke-linecap="round"/>`;
    if (k > 0) o += `<line x1="18" x2="${X(Math.min(k, n - 1))}" y1="24" y2="24" stroke="var(--blue)" stroke-width="4" stroke-linecap="round"/>`;
    E.forEach((e, i) => { o += `<circle cx="${X(i)}" cy="24" r="${i === k ? 7 : 5}" fill="${i <= k ? 'var(--blue)' : 'var(--bg3)'}"/><text x="${X(i)}" y="48" text-anchor="${i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}" font-size="10.5" fill="${i === k ? 'var(--ink)' : 'var(--ink2)'}" font-weight="${i === k ? 700 : 400}">${esc(String(e.date).slice(2).replace(/-/g, '.'))}</text>`; });
    return o; };

  /* ======================================================================
     2022-07 · BLOOM (Hugging Face blog 2022-07-12; model card; Workshop et al. arXiv 2211.05100). Language shares of the ROOTS
     corpus computed from the paper's Table 1 bytes (≈1.6 TB): EN ~30.0, zh-Hans ~16.2, FR ~12.9, ES ~10.8, code ~10.8, PT ~4.9,
     AR ~4.6, Indic(13) ~4.4, VI ~2.7, ID ~1.2, CA ~1.1, EU ~0.15, Niger-Congo(21) ~0.03. 384 A100 80GB: model card.
     1,200+ registered participants, 38 countries: paper. Korean is not in the 46-language list (model card).
     ====================================================================== */
  SP['2022-07'] = function (el, x, api) {
    style(); const esc = api.esc;
    const L = [['영어', 30.0], ['중국어(간체)', 16.2], ['프랑스어', 12.9], ['스페인어', 10.8], ['프로그래밍 코드', 10.8], ['포르투갈어', 4.9], ['아랍어', 4.6], ['인도계 13개 언어', 4.4], ['베트남어', 2.7], ['인도네시아어', 1.2], ['카탈루냐어', 1.1], ['바스크어', 0.15], ['니제르-콩고계 21개 언어', 0.03]];
    const cells = []; L.forEach((l, i) => { const n = Math.round(l[1] * 10); for (let j = 0; j < n; j++) cells.push(i); }); while (cells.length < 1000) cells.push(-1);
    const E = ((x.viz && x.viz.data && x.viz.data.events) || []).slice(0, 4);
    let sel = 0, f = 1, k = E.length - 1;
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-col"><div class="hgk-stage" data-st><canvas data-cv aria-hidden="true"></canvas><span class="cap">한 칸 = 학습 글의 0.1% · 1,000칸</span></div></div>
        <div class="hgk-col"><div class="hgk-p"><h4>BLOOM이 읽은 글, 어느 언어가 얼마나?</h4><div class="hgk-chips" data-lc role="group" aria-label="언어 고르기"></div></div>
          <div class="hgk-p" aria-live="polite"><div class="hgk-big" data-big></div><p class="small" style="margin:4px 0 0" data-msg></p></div></div></div>
      <div class="hgk-p"><h4>워크숍에서 공개까지</h4><svg class="hgk-svg" viewBox="0 0 340 58" data-tl role="img"></svg><div class="hgk-ctl" style="margin-top:6px"><button type="button" class="btn pri" data-pl>따라가기 ▶</button><button type="button" class="btn" data-nx>다음</button><span class="small" data-tm aria-live="polite"></span></div></div>
      <div class="hgk-stats"><div><b>1,760억</b><span>파라미터 (176B)</span></div><div><b>46 + 13</b><span>자연어 + 프로그래밍 언어</span></div><div><b>384장</b><span>A100 80GB GPU로 학습</span></div><div><b>1,200명+ · 38개국</b><span>BigScience 등록 참가자</span></div></div>
      <p class="hgk-src">언어별 비율: BLOOM 논문(arXiv 2211.05100) 표 1의 언어별 데이터 크기(전체 약 1.6TB)로 계산한 근삿값. GPU·언어 목록: Hugging Face BLOOM 모델 카드. 참가자 수: 같은 논문. 학습 기간·날짜: Hugging Face 블로그(2022-07-12)·MIT Technology Review.</p></div>`;
    const $ = s => el.querySelector(s), cv = $('[data-cv]'), box = $('[data-st]');
    const C = { b: rgbOf(el, 'var(--bg3)'), bl: rgbOf(el, 'var(--blue)'), i: rgbOf(el, 'var(--ink2)'), y: rgbOf(el, 'var(--yel)') };
    const paint = () => {
      const { g, w, h } = fitCanvas(cv); g.clearRect(0, 0, w, h);
      const cols = 40, rows = 25, s = Math.min((w - 20) / cols, (h - 34) / rows), ox = (w - cols * s) / 2, oy = 8, shown = Math.floor(f * 1000);
      for (let i = 0; i < 1000; i++) {
        const c = i % cols, r = Math.floor(i / cols), li = cells[i];
        let col = C.b, al = 1;
        if (i < shown && li >= 0) { if (sel === -1) { col = C.i; al = 0.28; } else if (li === sel) { col = C.bl; al = 1; } else { col = C.i; al = 0.2 + 0.25 * ((li % 3) / 2); } }
        g.fillStyle = rgba(col, al); g.fillRect(ox + c * s + s * 0.1, oy + r * s + s * 0.1, s * 0.8, s * 0.8);
      }
    };
    const panel = () => {
      $('[data-lc]').innerHTML = L.map((l, i) => `<button type="button" data-l="${i}" aria-pressed="${sel === i}">${l[0]}</button>`).join('') + `<button type="button" data-l="-1" aria-pressed="${sel === -1}">한국어?</button>`;
      el.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.l; panel(); grow(); const q = el.querySelector(`[data-l="${sel}"]`); if (q) q.focus(); }));
      if (sel === -1) { $('[data-big]').innerHTML = '0칸<small>목록에 없음</small>'; $('[data-msg]').textContent = 'BLOOM의 46개 자연어 목록에 한국어는 들어 있지 않았어요. 읽지 않은 언어는 잘하기 어려워요. 그래서 한국어를 잘하는 모델은 직접 만들어야 한다는 이야기가 이어졌어요(2023-08 하이퍼클로바X 장면).'; }
      else { const l = L[sel], n = Math.round(l[1] * 10); $('[data-big]').innerHTML = `약 ${ko(l[1], 2)}%<small>${n ? n + '칸' : '한 칸도 안 됨'}</small>`;
        $('[data-msg]').textContent = sel === 12 ? '21개 언어를 다 합쳐도 0.1% 한 칸을 채우지 못해요. 목록에 넣는 것과 충분히 읽히는 것은 달라요.' : sel === 0 ? '영어가 가장 많지만 30% 정도예요. 그전의 거대 모델들은 영어 비중이 훨씬 컸어요. BLOOM은 일부러 여러 언어를 섞었어요.' : sel === 4 ? '사람의 말뿐 아니라 13개 프로그래밍 언어로 된 코드도 읽었어요.' : `${l[0]}는 전체 1,000칸 중 ${n}칸이에요. 언어마다 모을 수 있었던 글의 양이 달랐어요.`; }
      cv.setAttribute('aria-label', sel === -1 ? '한국어 0칸' : `${L[sel][0]} 약 ${L[sel][1]}%`);
    };
    const tl = () => { $('[data-tl]').innerHTML = tline(E, k, esc); const e = E[k]; $('[data-tm]').textContent = e ? e.label : '';
      $('[data-tl]').setAttribute('aria-label', E.map(e => e.date + ' ' + e.label).join(', ')); };
    const vis = visible(box, api);
    let acc = 0, play = false;
    const tk = ticker(el, api, dt => { let busy = false; if (f < 1) { f = Math.min(1, f + dt * 1.4); busy = true; if (vis.v) paint(); }
      if (play) { acc += dt; if (acc > 1.1) { acc = 0; if (k < E.length - 1) { k++; tl(); } else play = false; } busy = busy || play; }
      if (!busy) { paint(); return false; } });
    const grow = () => { if (still()) { f = 1; paint(); return; } f = 0; tk.start(); };
    $('[data-pl]').addEventListener('click', () => { k = 0; tl(); if (still()) { k = E.length - 1; tl(); return; } play = true; acc = 0; tk.start(); });
    $('[data-nx]').addEventListener('click', () => { play = false; k = (k + 1) % E.length; tl(); });
    api.ro(cv, paint);
    panel(); tl(); grow();
  };
  SP['2022-07'].title = '1,000칸으로 본 BLOOM의 언어';
  SP['2022-07'].note = 'BLOOM 논문·모델 카드 수치 · 칸 비율은 논문 표에서 계산한 근삿값';

  /* ======================================================================
     2023-05 · Hinton leaves Google (CNBC/NYT 2023-05-01), Altman Senate hearing (NBC 2023-05-16), CAIS one-sentence statement
     (safe.ai 2023-05-30, text quoted). The "question moved" meter is 단순화한 예시.
     ====================================================================== */
  SP['2023-05'] = function (el, x, api) {
    style();
    const ST = [{ d: '5월 1일', who: '제프리 힌턴 · 딥러닝 연구자', what: '10년 일한 구글을 떠나며, 회사 걱정 없이 AI의 위험을 말하겠다고 밝혔어요.', q: '“나쁜 사람들이 이것을 나쁜 일에 쓰지 못하게 막을 방법을 찾기 어렵다.” (뉴욕타임스 인터뷰, 번역)', m: 0.35 },
      { d: '5월 16일', who: '샘 올트먼 · OpenAI CEO', what: '미국 상원 청문회에서 강력한 AI에 면허를 주고 거둘 수 있는 기관을 만들자고 제안했어요.', q: 'AI 회사 대표가 스스로 규제를 요청한 드문 장면이었어요.', m: 0.65 },
      { d: '5월 30일', who: 'AI 안전센터(CAIS) 성명', what: '힌턴과 주요 AI 기업 CEO들이 서명한 한 문장 성명이 나왔어요.', q: '“AI로 인한 멸종 위험을 줄이는 일은 팬데믹·핵전쟁 같은 사회 규모의 위험과 나란히 전 세계 우선순위가 되어야 한다.” (번역)', m: 0.85 }];
    const MQ = [{ s: '“나쁜 사람들이 나쁜 일에 쓰지 못하게 막기 어렵다”', a: 0 }, { s: '“강력한 AI에 면허를 주고 거둘 기관이 필요하다”', a: 1 }, { s: '“멸종 위험을 줄이는 일이 전 세계 우선순위여야 한다”', a: 2 }];
    const WHO = ['힌턴', '올트먼', 'CAIS 성명'];
    let k = 0, mv = 0.1, tg = ST[0].m; const ans = [-1, -1, -1];
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-col"><div class="hgk-ctl">${seg('st', '날짜', ST.map((s, i) => [i, s.d]), 0)}<button type="button" class="btn" data-nx>다음 ▶</button></div>
          <div data-cd aria-live="polite"></div></div>
        <div class="hgk-col"><div class="hgk-p"><h4>논쟁의 질문이 옮겨 가다 ${EX}</h4><svg class="hgk-svg" viewBox="0 0 300 96" data-mt role="img"></svg>
          <p class="small" style="margin:6px 0 0">같은 달 비판도 나왔어요. 큰 회사가 규제를 요구하면 새 경쟁자의 진입을 막는 효과가 생길 수 있다는 지적이에요.</p></div></div></div>
      <div class="hgk-p"><h4>이 말은 누구의 것일까?</h4><div class="hgk-list" data-mq></div><p class="small" style="margin:8px 0 0" data-sc aria-live="polite"></p></div>
      <p class="hgk-src">CNBC·The Register(2023-05-01, 힌턴 퇴사와 뉴욕타임스 인터뷰), NBC News(2023-05-16, 상원 청문회), Center for AI Safety “Statement on AI Risk”(2023-05-30) 원문을 번역. 질문이 옮겨 가는 막대는 이 장면의 흐름을 보여 주는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const card = () => { const s = ST[k]; $('[data-cd]').innerHTML = `<div class="hgk-card"><span class="small">${s.d} · ${s.who}</span><b>${s.what}</b><p style="margin:0;font-size:15px;color:var(--ink2)">${s.q}</p></div>`; };
    const meter = () => { const W = 260, p = 20 + mv * W;
      $('[data-mt]').innerHTML = `<text x="20" y="18" font-size="12" fill="var(--ink2)">“규제를 할까?”</text><text x="280" y="18" text-anchor="end" font-size="12" fill="var(--ink)" font-weight="700">“어떻게 할까?”</text>
        <rect x="20" y="34" width="${W}" height="14" rx="7" fill="var(--bg3)"/><rect x="20" y="34" width="${Math.max(14, mv * W)}" height="14" rx="7" fill="var(--blue)"/><circle cx="${p}" cy="41" r="11" fill="var(--blue)"/>
        ${ST.map((s, i) => `<line x1="${20 + s.m * W}" x2="${20 + s.m * W}" y1="54" y2="62" stroke="var(--ink2)" stroke-width="1.5"/><text x="${20 + s.m * W}" y="76" text-anchor="middle" font-size="10" fill="${i === k ? 'var(--ink)' : 'var(--ink2)'}">${s.d}</text>`).join('')}`;
      $('[data-mt]').setAttribute('aria-label', `${ST[k].d}: 논쟁이 '어떻게 할까' 쪽으로 ${Math.round(ST[k].m * 100)}%`); };
    const quiz = () => {
      $('[data-mq]').innerHTML = MQ.map((q, i) => `<div class="hgk-row ${ans[i] < 0 ? '' : ans[i] === q.a ? 'ok' : 'no'}"><span>${q.s}${ans[i] >= 0 ? ` <span class="hgk-v ${ans[i] === q.a ? 'ok' : 'no'}">${ans[i] === q.a ? '맞아요' : '다시'}</span>` : ''}</span>${seg('w' + i, '말한 사람', WHO.map((w, j) => [j, w]), ans[i])}</div>`).join('');
      MQ.forEach((q, i) => onSeg($('[data-mq]'), 'w' + i, v => { ans[i] = +v; quiz(); const b = el.querySelector(`[data-w${i}="${v}"]`); if (b) b.focus(); }));
      const n = ans.filter((a, i) => a === MQ[i].a).length; $('[data-sc]').textContent = ans.every(a => a >= 0) ? `${n}/3 맞았어요. 과학자·기업 대표·연구 단체가 한 달 안에 같은 방향을 가리켰어요.` : '각 말 옆에서 말한 사람을 골라 보세요.'; };
    const tk = ticker(el, api, dt => { const d = tg - mv; if (Math.abs(d) < 0.002) { mv = tg; meter(); return false; } mv += d * Math.min(1, dt * 4); meter(); });
    const go = i => { k = i; tg = ST[k].m; el.querySelectorAll('[data-st]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.st === k))); card(); if (still()) { mv = tg; meter(); } else tk.start(); };
    onSeg(el, 'st', v => go(+v));
    $('[data-nx]').addEventListener('click', () => go((k + 1) % ST.length));
    card(); quiz(); meter(); go(0);
  };
  SP['2023-05'].title = '한 달 만에 바뀐 질문: “할까”에서 “어떻게”로';
  SP['2023-05'].note = '보도와 성명 원문 · 질문이 옮겨 가는 막대는 단순화한 예시';

  /* ======================================================================
     2023-06 · EU Parliament AI Act position (EP press release via Futurium 2023-06-14; WilmerHale; TechCrunch): 499/28/93 and the
     €40M or 7% vs €30M or 6% fine caps from the month data. Risk-tier examples: European Commission "AI Act" policy page
     (social scoring, emotion recognition at work/school = banned; CV sorting, credit scoring = high; chatbots/deepfakes =
     transparency; spam filters, video games = minimal). The hemicycle layout is a drawing, not the real seat plan.
     ====================================================================== */
  SP['2023-06'] = function (el, x, api) {
    style();
    const it = (x.viz && x.viz.data && x.viz.data.items) || [];
    const Y = (it[0] && +it[0].value) || 499, N = (it[1] && +it[1].value) || 28, A = (it[2] && +it[2].value) || 93, T = Y + N + A;
    const TI = [['금지', '받아들일 수 없는 위험', '아예 쓰면 안 돼요'], ['고위험', '고위험', '시장에 내기 전 엄격한 검사·기록·사람의 감독'], ['투명성', '투명성 의무', 'AI라는 사실을 알려야 해요'], ['최소', '최소 위험', '특별한 의무 없음']];
    const UC = [['사람들에게 사회적 점수 매기기', 0], ['채용 지원서(이력서) 자동 분류', 1], ['대출 심사용 신용 점수', 1], ['직장·학교에서 감정 읽기', 0], ['고객 상담 챗봇', 2], ['진짜 같은 합성 영상(딥페이크)', 2], ['메일 스팸 필터', 3], ['게임 속 AI 캐릭터', 3]];
    const got = UC.map(() => -1); let cu = 0, f = 1, rev = 5e9;
    /* seats */
    const seats = []; { const rows = 9; let tot = 0; const R = [...Array(rows)].map((_, i) => 58 + i * 11), w = R.reduce((a, b) => a + b, 0); R.forEach((r, i) => { const n = i === rows - 1 ? T - tot : Math.round(T * r / w); tot += n; for (let j = 0; j < n; j++) { const a = Math.PI * (1 - (j + 0.5) / n); seats.push({ x: 170 + r * Math.cos(a), y: 168 - r * Math.sin(a), a }); } }); seats.sort((p, q) => q.a - p.a); }
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-p"><svg class="hgk-svg" viewBox="0 0 340 196" data-hc role="img" aria-label="찬성 ${Y}표, 기권 ${A}표, 반대 ${N}표"></svg>
          <div class="hgk-leg"><span><i style="background:var(--blue)"></i>찬성 ${Y}</span><span><i style="background:var(--ink2)"></i>기권 ${A}</span><span><i style="background:var(--yel)"></i>반대 ${N}</span></div></div>
        <div class="hgk-col"><div class="hgk-p"><div class="hgk-big" data-pc></div><p class="small" style="margin:4px 0 0">2023년 6월 14일 유럽의회 표결. 최종 법이 아니라 회원국과 협상할 의회의 입장이었어요.</p></div>
          <button type="button" class="btn" data-rv>표결 다시 보기 ▶</button></div></div>
      <h3>이 AI는 어느 칸일까? 위험에 따라 나누기</h3>
      <div class="hgk-two"><div class="hgk-col"><div class="hgk-tiles" data-uc role="group" aria-label="AI 쓰임"></div></div>
        <div class="hgk-col"><svg class="hgk-svg" viewBox="0 0 300 150" data-py role="img"></svg><div class="hgk-chips" data-ti role="group" aria-label="위험 단계 고르기"></div><div data-fb aria-live="polite"></div></div></div>
      <div class="hgk-p"><h4>벌금 상한, 회사 크기에 따라</h4><div class="hgk-sl"><label for="hgk-eu-r">전 세계 연 매출 <span data-rvv></span></label><input id="hgk-eu-r" type="range" min="7" max="12" step="0.05" value="9.7" data-r></div><div class="hgk-bars" data-fn style="margin-top:8px"></div><p class="small" style="margin:8px 0 0" data-fm></p></div>
      <p class="hgk-src">표결 결과와 벌금 상한(의회안 4천만 유로 또는 연 매출 7% 중 큰 금액, 집행위 원안 3천만 유로 또는 6%): 유럽의회 보도자료(2023-06-14), WilmerHale, TechCrunch. 위험 단계와 예시: 유럽집행위원회 ‘AI 규제 틀’ 설명(최종 법 기준). 의석 그림은 실제 좌석 배치가 아닌 그림이에요.</p></div>`;
    const $ = s => el.querySelector(s);
    const hemi = () => { const n = Math.floor(f * T); let o = ''; seats.forEach((s, i) => { const c = i < Y ? 'var(--blue)' : i < Y + A ? 'var(--ink2)' : 'var(--yel)'; o += `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="3.1" fill="${i < n ? c : 'var(--bg3)'}"${i >= Y && i < Y + A && i < n ? ' opacity=".55"' : ''}/>`; });
      o += `<text x="170" y="154" text-anchor="middle" font-size="22" font-weight="700" fill="var(--ink)">${ko(Math.min(Y, n), 0)}</text><text x="170" y="182" text-anchor="middle" font-size="11" fill="var(--ink2)">찬성 / 전체 ${T}표</text>`; $('[data-hc]').innerHTML = o;
      $('[data-pc]').innerHTML = `${ko(Y / T * 100, 0)}%<small>찬성 (${Y}표 / ${T}표)</small>`; };
    const pyr = () => { const right = got[cu] >= 0 ? UC[cu][1] : -1; let o = '';
      TI.forEach((t, i) => { const y = 8 + i * 34, half = 40 + i * 32, on = right === i; o += `<path d="M${150 - half} ${y + 32} L${150 - half + 16} ${y} L${150 + half - 16} ${y} L${150 + half} ${y + 32} Z" fill="${on ? 'var(--blueb)' : 'var(--bg3)'}"/><text x="150" y="${y + 21}" text-anchor="middle" font-size="12" font-weight="${on ? 700 : 500}" fill="${on ? '#fff' : 'var(--ink)'}">${t[0]}</text>`; });
      $('[data-py]').innerHTML = o; $('[data-py]').setAttribute('aria-label', '위로 갈수록 위험이 커요: 금지, 고위험, 투명성, 최소'); };
    const tiles = () => {
      $('[data-uc]').innerHTML = UC.map((u, i) => `<button type="button" data-u="${i}" aria-pressed="${i === cu}">${u[0]}${got[i] >= 0 ? ` <span class="hgk-v ${got[i] === u[1] ? 'ok' : 'no'}">${TI[u[1]][0]}</span>` : ''}</button>`).join('');
      el.querySelectorAll('[data-u]').forEach(b => b.addEventListener('click', () => { cu = +b.dataset.u; tiles(); pyr(); fb(); const q = el.querySelector(`[data-u="${cu}"]`); if (q) q.focus(); }));
      $('[data-ti]').innerHTML = TI.map((t, i) => `<button type="button" data-t="${i}" aria-pressed="${got[cu] === i}">${t[0]}</button>`).join('');
      el.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { got[cu] = +b.dataset.t; const nx = got.indexOf(-1); tiles(); pyr(); fb(); const q = el.querySelector(`[data-t="${b.dataset.t}"]`); if (q) q.focus(); }));
    };
    const fb = () => { const g = got[cu], u = UC[cu], done = got.filter((v, i) => v === UC[i][1]).length;
      $('[data-fb]').innerHTML = g < 0 ? `<div class="hgk-card"><span class="small">고른 쓰임</span><b>${u[0]}</b><p style="margin:0;font-size:15px">어느 단계일까요? 아래에서 골라 보세요.</p></div>` : `<div class="hgk-card"><span class="small">${g === u[1] ? '맞아요' : `정답은 ‘${TI[u[1]][0]}’`} · ${done}/${UC.length} 맞힘</span><b>${u[0]} → ${TI[u[1]][1]}</b><p style="margin:0;font-size:15px">${TI[u[1]][2]}. 같은 AI 기술이라도 ‘어디에 쓰나’에 따라 규칙이 달라져요.</p></div>`; };
    const fine = () => { const r = Math.pow(10, rev), ep = Math.max(4e7, r * 0.07), ec = Math.max(3e7, r * 0.06), F = v => api.fmt(v) + ' 유로';
      $('[data-rvv]').textContent = F(r); $('[data-r]').setAttribute('aria-valuetext', F(r));
      $('[data-fn]').innerHTML = bars([{ n: '의회안 (7%)', v: ep, hi: true }, { n: '집행위 원안 (6%)', v: ec }], Math.max(ep, ec) * 1.05, F);
      $('[data-fm]').textContent = r * 0.07 > 4e7 ? `매출이 크면 ‘매출의 7%’가 적용돼요. 큰 회사일수록 벌금이 커지도록 만든 장치예요.` : '매출이 작으면 정해진 금액(4천만 유로)이 상한이 돼요. 둘 중 큰 쪽이 상한이에요.'; };
    const tk = ticker(el, api, dt => { f = Math.min(1, f + dt * 0.7); hemi(); if (f >= 1) return false; });
    const replay = () => { if (still()) { f = 1; hemi(); return; } f = 0; tk.start(); };
    $('[data-rv]').addEventListener('click', replay);
    $('[data-r]').addEventListener('input', e => { rev = +e.target.value; fine(); });
    tiles(); pyr(); fb(); fine(); hemi(); replay();
  };
  SP['2023-06'].title = '499표, 그리고 위험에 따라 나누는 법';
  SP['2023-06'].note = '유럽의회 발표 수치·집행위 설명의 예시 · 의석 그림은 실제 배치 아님';

  /* ======================================================================
     2023-08 · HyperCLOVA X (지디넷코리아 2023-08-24; 뉴시스 2023-06-29; MTN 2023-02-27). "6,500배" and "1조 원" are company
     claims (month data). UTF-8 byte counts are computed live (TextEncoder; a Hangul syllable is 3 bytes). The two tokenizers are
     단순화한 예시 (word pieces vs raw bytes), not real tokenizers.
     ====================================================================== */
  SP['2023-08'] = function (el, x, api) {
    style(); const esc = api.esc;
    const SAMP = [['오늘 서울 날씨 어때?', 'How is the weather in Seoul today?'], ['떡볶이 맛집 추천해 줘', 'Recommend a good tteokbokki place'], ['내일 아침 7시에 깨워 줘', 'Wake me up at 7 tomorrow morning']];
    const E = ((x.viz && x.viz.data && x.viz.data.events) || []);
    let si = 0, lg = false, k = 2;
    el.innerHTML = `<div class="hgk">
      <div class="hgk-p"><h4>한국어는 기계에게 얼마나 ‘무거울까’? ${EX}</h4>
        <div class="hgk-ctl">${seg('sp', '예문', SAMP.map((s, i) => [i, s[0]]), 0)}</div>
        <div style="margin-top:10px"><label class="small" for="hgk-hx-t">직접 써 보기</label><input type="text" id="hgk-hx-t" data-tx maxlength="40" value="${esc(SAMP[0][0])}"></div></div>
      <div class="hgk-two"><div class="hgk-col"><div class="hgk-p"><h4>한국어를 많이 읽은 모델의 눈</h4><div class="hgk-tok" data-wk aria-live="polite"></div></div>
          <div class="hgk-p"><h4>한국어를 거의 못 읽은 모델의 눈 (바이트 조각)</h4><div class="hgk-tok b" data-bk></div></div></div>
        <div class="hgk-col"><div class="hgk-stats" data-ct aria-live="polite"></div><div class="hgk-p"><p data-ms></p></div></div></div>
      <div class="hgk-two"><div class="hgk-p"><h4>“ChatGPT보다 한국어를 6,500배 더 학습” <span class="hgk-v no">회사 발표 · 외부 검증 없음</span></h4>
          ${seg('lg', '눈금', [['0', '보통 눈금'], ['1', '로그 눈금']], '0')}<div class="hgk-bars" data-sc style="margin-top:10px"></div><p class="small" style="margin:8px 0 0" data-sm></p></div>
        <div class="hgk-p"><h4>공개까지의 길</h4><svg class="hgk-svg" viewBox="0 0 340 58" data-tl role="img"></svg><div class="hgk-ctl" style="margin-top:6px"><button type="button" class="btn" data-nx>다음 ▶</button></div><p class="small" style="margin:6px 0 0" data-tm aria-live="polite"></p></div></div>
      <div class="hgk-stats"><div><b>1조 원+</b><span>5년간 AI 투자 (회사 발표)</span></div><div><b>비공개</b><span>파라미터 수</span></div><div><b>8월 24일</b><span>DAN 23 공개 · 클로바X 베타</span></div></div>
      <p class="hgk-src">공개 일정·투자·6,500배 주장: 지디넷코리아(2023-08-24), 뉴시스(2023-06-29), 머니투데이방송(2023-02-27). 6,500배는 회사가 밝힌 숫자로 외부 검증된 값이 아니에요. 바이트 수는 입력한 글을 UTF-8로 바꿔 실제로 센 값이고(한글 한 글자 = 3바이트), 두 ‘모델의 눈’은 토크나이저 차이를 보여 주는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s), enc = new TextEncoder();
    const bytesOf = s => enc.encode(s).length;
    const show = () => {
      const t = $('[data-tx]').value || ''; const words = t.split(/\s+/).filter(Boolean);
      $('[data-wk]').innerHTML = words.map(w => `<span>${esc(w)}</span>`).join('') || '<span>…</span>';
      const by = [...enc.encode(t)]; $('[data-bk]').innerHTML = by.slice(0, 90).map(b => `<span>${b.toString(16).toUpperCase().padStart(2, '0')}</span>`).join('') + (by.length > 90 ? '<span>…</span>' : '');
      const chars = Array.from(t).length, en = SAMP[si][1], hit = t === SAMP[si][0];
      $('[data-ct]').innerHTML = `<div><b>${chars}</b><span>글자</span></div><div><b>${words.length}</b><span>낱말 조각</span></div><div><b>${by.length}</b><span>바이트 조각</span></div>${hit ? `<div><b>${bytesOf(en)}</b><span>같은 뜻 영어 문장의 바이트</span></div>` : ''}`;
      const hg = Array.from(t).filter(c => /[가-힣]/.test(c)).length;
      $('[data-ms]').innerHTML = hg ? `한글 ${hg}글자가 각각 3바이트라 바이트 조각이 ${by.length}개가 됐어요. 한국어를 많이 읽은 모델은 ‘서울’, ‘날씨’ 같은 덩어리를 알아보지만, 거의 못 읽은 모델은 잘게 쪼갠 조각으로 봐요. 조각이 많을수록 한 번에 볼 수 있는 글이 줄고 계산도 늘어요.${hit ? ` (영어 문장 “${esc(en)}”은 ${bytesOf(en)}바이트)` : ''}` : '영어·숫자는 한 글자가 1바이트라 조각 수가 글자 수와 거의 같아요. 한글을 넣어 비교해 보세요.';
    };
    const scale = () => { const v = 6500, rows = lg ? [{ n: '하이퍼클로바X', v: Math.log10(v) + 0.3, hi: true }, { n: 'ChatGPT (기준 1)', v: 0.3 }] : [{ n: '하이퍼클로바X', v, hi: true }, { n: 'ChatGPT (기준 1)', v: 1 }];
      $('[data-sc]').innerHTML = bars(rows, lg ? Math.log10(v) + 0.3 : v, vv => lg ? (vv > 1 ? '6,500배' : '1') : (vv > 1 ? '6,500배' : '1'));
      $('[data-sm]').textContent = lg ? '로그 눈금에서는 10배마다 같은 길이예요. 6,500배는 10배를 거의 네 번 곱한 차이예요.' : '보통 눈금에서는 기준 막대가 너무 작아 보이지도 않아요. 다만 무엇을 어떻게 셌는지는 밝혀지지 않아, 큰 숫자일수록 출처와 측정 방법을 먼저 물어야 해요.'; };
    const tl = () => { if (!E.length) return; $('[data-tl]').innerHTML = tline(E, k, esc); $('[data-tm]').textContent = `${E[k].date} · ${E[k].label}${k > 2 ? ' (예고된 일정)' : ''}`; $('[data-tl]').setAttribute('aria-label', E.map(e => e.date + ' ' + e.label).join(', ')); };
    onSeg(el, 'sp', v => { si = +v; $('[data-tx]').value = SAMP[si][0]; show(); });
    $('[data-tx]').addEventListener('input', show);
    onSeg(el, 'lg', v => { lg = v === '1'; scale(); });
    $('[data-nx]').addEventListener('click', () => { k = (k + 1) % Math.max(1, E.length); tl(); });
    show(); scale(); tl();
  };
  SP['2023-08'].title = '한국어를 잘 읽는 눈, 그리고 6,500배라는 주장';
  SP['2023-08'].note = '네이버 발표(외부 검증 없음)와 실제 UTF-8 바이트 수 · 두 모델의 눈은 단순화한 예시';

  /* ======================================================================
     2024-01 · Galaxy S24 Live Translate (Samsung Newsroom, TechCrunch 2024-01-17): calls translated on-device by Gemini Nano,
     heavier work by Gemini Pro in the cloud, 13 languages, $799, GPT Store 3M+ (Axios 2024-01-10) — month data.
     The cloud path, data-off switch and sample phrases are 단순화한 예시 for comparison.
     ====================================================================== */
  SP['2024-01'] = function (el, x, api) {
    style(); const esc = api.esc;
    const PH = [['여보세요, 예약 확인하려고요.', 'Hello, I\'d like to check my reservation.'], ['몇 시에 도착하세요?', 'What time will you arrive?'], ['창가 자리로 부탁드려요.', 'A window seat, please.']];
    let pi = 0, where = 'dev', off = false, t = -1, res = null;
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-col"><div class="hgk-stage" data-st style="height:clamp(220px,32vw,270px)"><svg viewBox="0 0 340 230" data-sv role="img" preserveAspectRatio="xMidYMid meet"></svg></div></div>
        <div class="hgk-col"><div class="hgk-p"><h4>통역을 어디서 계산할까? ${EX}</h4>${seg('wh', '계산 위치', [['dev', '휴대폰 안 (실제 방식)'], ['cld', '클라우드로 보내기 (비교)']], 'dev')}
            <div class="hgk-ctl" style="margin-top:8px"><button type="button" class="btn" data-off aria-pressed="false">모바일 데이터 끄기</button></div></div>
          <div class="hgk-ctl">${seg('ph', '할 말', PH.map((p, i) => [i, `“${p[0].slice(0, 9)}…”`]), 0)}</div>
          <button type="button" class="btn pri" data-go>말하기 ▶</button>
          <div class="hgk-p" aria-live="polite"><div class="hgk-bub" data-bb></div><p class="small" style="margin:8px 0 0" data-ms></p></div></div></div>
      <div class="hgk-stats"><div><b>13개</b><span>출시 때 통역 언어</span></div><div><b>Gemini Nano</b><span>휴대폰 안에서 통화 통역</span></div><div><b>799달러부터</b><span>기본 모델 (미국)</span></div><div><b>300만 개+</b><span>같은 달 GPT 스토어의 맞춤 GPT</span></div></div>
      <p class="hgk-src">실시간 통역이 기기 안의 Gemini Nano로 처리되고 무거운 작업은 클라우드의 Gemini Pro가 맡는다는 설명, 언어 수·가격: Samsung Newsroom·TechCrunch(2024-01-17). GPT 스토어: Axios(2024-01-10). ‘클라우드로 보내기’ 경로, 데이터 끄기 스위치, 예문과 번역은 차이를 보여 주는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const P1 = [70, 140], CH = [70, 158], CL = [170, 40], P2 = [270, 140];
    const path = () => where === 'dev' ? [P1, CH, P1, P2] : [P1, CL, P1, P2];
    const at = (pts, u) => { const n = pts.length - 1, s = clamp(u, 0, 0.9999) * n, i = Math.floor(s), r = s - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * r, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * r]; };
    const draw = () => {
      const cut = where === 'cld' && off; let o = '';
      o += `<g opacity="${where === 'cld' ? 1 : 0.35}"><ellipse cx="170" cy="40" rx="62" ry="24" fill="var(--bg3)"/><text x="170" y="38" text-anchor="middle" font-size="12" fill="var(--ink)">클라우드</text><text x="170" y="53" text-anchor="middle" font-size="10" fill="var(--ink2)">데이터센터의 큰 모델</text></g>`;
      if (where === 'cld') o += `<path d="M70 100 L150 62" stroke="${cut ? 'var(--yel)' : 'var(--ink2)'}" stroke-width="2" stroke-dasharray="${cut ? '3 6' : '5 4'}"/>${cut ? '<text x="104" y="84" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">✕</text>' : ''}`;
      [[P1, '나'], [P2, '상대']].forEach(([p, n]) => { o += `<rect x="${p[0] - 34}" y="${p[1] - 50}" width="68" height="110" rx="14" fill="var(--bg3)"/><rect x="${p[0] - 28}" y="${p[1] - 40}" width="56" height="84" rx="7" fill="var(--bg2)"/><text x="${p[0]}" y="${p[1] + 74}" text-anchor="middle" font-size="12" fill="var(--ink2)">${n}의 휴대폰</text>`; });
      o += `<rect x="${CH[0] - 24}" y="${CH[1] - 12}" width="48" height="22" rx="6" fill="${where === 'dev' ? 'var(--blueb)' : 'var(--bg3)'}"/><text x="${CH[0]}" y="${CH[1] + 3}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${where === 'dev' ? '#fff' : 'var(--ink)'}">Nano</text>`;
      o += `<path d="M104 130 H236" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="2 5"/><text x="170" y="122" text-anchor="middle" font-size="10" fill="var(--ink2)">전화 통화</text>`;
      if (t >= 0) { const pts = path(); let u = t; if (cut) u = Math.min(t, 0.16); const [px, py] = at(pts, u); o += `<circle cx="${px}" cy="${py}" r="8" fill="${u > 0.33 ? 'var(--blue)' : 'var(--ink)'}"/><text x="${px}" y="${py + 3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--bg)">${u > 0.33 ? 'EN' : '가'}</text>`; }
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', where === 'dev' ? '목소리가 휴대폰 안의 작은 모델에서 번역돼 상대에게 가요' : '목소리가 클라우드로 갔다가 돌아와 상대에게 가요');
    };
    const msg = () => { const cut = where === 'cld' && off;
      $('[data-bb]').innerHTML = res ? `<div class="u">${esc(PH[pi][0])}</div><div class="b">${res === 'fail' ? '… (통역 실패)' : esc(PH[pi][1])}</div>` : '<div class="b">말하기 ▶를 눌러 보세요.</div>';
      $('[data-ms]').textContent = !res ? (where === 'dev' ? '목소리가 휴대폰 밖으로 나가지 않고, 안의 작은 모델이 바로 통역해요.' : '비교를 위해 클라우드로 보내는 길을 그려 봤어요.') : res === 'fail' ? '인터넷이 끊기자 클라우드에 닿지 못해 통역이 멈췄어요. 휴대폰 안에서 계산하면 이런 일이 없어요.' : where === 'dev' ? `통화 내용이 기기 밖으로 나가지 않았어요${off ? ', 데이터가 꺼져 있어도 됐고요' : ''}. 대신 작은 모델이라 무거운 일은 클라우드가 맡아요.` : '클라우드는 큰 모델을 쓸 수 있지만, 통화 내용이 기기 밖으로 나가고 오가는 시간이 들어요.'; };
    const tk = ticker(el, api, dt => { t += dt * 0.55; const cut = where === 'cld' && off; if (cut && t > 0.5) { t = 0.16; res = 'fail'; draw(); msg(); return false; } if (t >= 1) { t = -1; res = 'ok'; draw(); msg(); return false; } draw(); });
    const go = () => { res = null; msg(); if (still()) { t = -1; res = where === 'cld' && off ? 'fail' : 'ok'; draw(); msg(); return; } t = 0; tk.start(); };
    onSeg(el, 'wh', v => { where = v; tk.stop(); t = -1; res = null; draw(); msg(); });
    onSeg(el, 'ph', v => { pi = +v; res = null; msg(); });
    $('[data-off]').addEventListener('click', e => { off = !off; e.currentTarget.setAttribute('aria-pressed', String(off)); tk.stop(); t = -1; res = null; draw(); msg(); });
    $('[data-go]').addEventListener('click', go);
    draw(); msg();
  };
  SP['2024-01'].title = '내 목소리는 어디까지 갈까: 휴대폰 속 통역';
  SP['2024-01'].note = '삼성 발표·보도의 처리 방식 · 클라우드 경로와 예문은 단순화한 예시';

  /* ======================================================================
     2024-07 · Llama 3.1 (Meta 2024-07-23): sizes 8B/70B/405B, FP8 quantization so 405B runs within a single server node,
     16k+ H100, 128K context, 8 languages, licence allows using outputs to improve other models. Weights-only memory = params ×
     bytes; H100 = 80 GB. 4-bit row is 단순화한 예시. IMO 2024 (DeepMind 2024-07-25): AlphaProof solved 2 algebra + 1 number theory
     incl. the hardest (P6), AlphaGeometry 2 solved P4 (geometry), both combinatorics (P3, P5) unsolved; 28/42, gold from 29.
     ====================================================================== */
  SP['2024-07'] = function (el, x, api) {
    style();
    const MS = [['8', '8B'], ['70', '70B'], ['405', '405B']], PR = [['2', 'BF16 (16비트)'], ['1', 'FP8 (8비트)'], ['0.5', '4비트']];
    const IMO = [{ p: 1, who: 'AlphaProof', ok: 1 }, { p: 2, who: 'AlphaProof', ok: 1 }, { p: 3, who: '조합 · 못 풂', ok: 0 }, { p: 4, who: '기하 · AlphaGeometry 2', ok: 1 }, { p: 5, who: '조합 · 못 풂', ok: 0 }, { p: 6, who: 'AlphaProof · 가장 어려운 문제', ok: 1 }];
    let ms = 405, by = 2, sh = 0, sc = 28;
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-col"><div class="hgk-p"><svg class="hgk-svg" viewBox="0 0 340 170" data-gp role="img"></svg></div></div>
        <div class="hgk-col"><div class="hgk-p"><h4>내려받은 모델, 돌리려면 GPU가 몇 장?</h4>${seg('ms', '모델 크기', MS, '405')}<div style="height:8px"></div>${seg('pr', '숫자 정밀도', PR, '2')}</div>
          <div class="hgk-p" aria-live="polite"><div class="hgk-big" data-big></div><p class="small" style="margin:4px 0 0" data-msg></p></div></div></div>
      <div class="hgk-two"><div class="hgk-p"><h4>큰 모델이 작은 모델의 선생님으로</h4><svg class="hgk-svg" viewBox="0 0 320 96" data-ds role="img" aria-label="405B 모델이 만든 답으로 작은 모델을 학습"></svg>
          <div class="hgk-ctl" style="margin-top:6px"><button type="button" class="btn" data-dg>답 보내기 ▶</button></div><p class="small" style="margin:6px 0 0">라이선스가 405B의 출력으로 다른 모델을 개선하는 것(증류·합성 데이터)을 허용했어요.</p></div>
        <div class="hgk-p"><h4>같은 달: 수학 올림피아드 6문제</h4><div class="hgk-tiles" data-im role="group" aria-label="IMO 2024 문제"></div>
          <svg class="hgk-svg" viewBox="0 0 320 52" data-is role="img" style="margin-top:8px"></svg><p class="small" style="margin:4px 0 0" data-it aria-live="polite"></p></div></div>
      <div class="hgk-stats"><div><b>1만 6천 장+</b><span>학습에 쓴 H100 GPU</span></div><div><b>15조 토큰+</b><span>학습 데이터</span></div><div><b>12만 8천</b><span>문맥 길이 (토큰)</span></div><div><b>8개</b><span>지원 언어</span></div></div>
      <p class="hgk-src">모델 크기·FP8로 줄여 서버 한 대에 들어가게 한 것·라이선스: Meta “Introducing Llama 3.1”(2024-07-23). GPU 수는 ‘파라미터 × 숫자 하나의 바이트’로 가중치만 센 어림셈이며(H100 한 장 80GB), 실제로는 대화 기록을 담는 메모리가 더 필요해요. 4비트 줄은 단순화한 예시예요. IMO: Google DeepMind(2024-07-25) — AlphaProof가 대수 2문제와 정수론 1문제(가장 어려운 문제 포함), AlphaGeometry 2가 기하 1문제를 풀었고 조합 2문제는 못 풀었어요.</p></div>`;
    const $ = s => el.querySelector(s);
    const gpu = () => { const GB = ms * by, n = Math.ceil(GB / 80), cw = 44, chh = 36; let o = '';
      o += `<rect x="4" y="4" width="${4 * (cw + 6) + 10}" height="${2 * (chh + 6) + 26}" rx="12" fill="var(--bg3)" opacity=".55"/><text x="12" y="${2 * (chh + 6) + 24}" font-size="10" fill="var(--ink2)">서버 한 대 = GPU 8장</text>`;
      let left = GB; const N = Math.max(n, 8); for (let i = 0; i < Math.min(N, 18); i++) { const c = i < 8 ? i % 4 : 4 + (i - 8) % 2, r = i < 8 ? Math.floor(i / 4) : Math.floor((i - 8) / 2), xx = 10 + c * (cw + 6) + (i >= 8 ? 14 : 0), yy = 10 + r * (chh + 6); const fill = clamp(left / 80, 0, 1); left -= 80;
        o += `<rect x="${xx}" y="${yy}" width="${cw}" height="${chh}" rx="7" fill="var(--bg2)"/>`; if (i < n) o += `<rect x="${xx}" y="${yy + chh * (1 - fill)}" width="${cw}" height="${chh * fill}" rx="7" fill="${n > 8 ? 'var(--yel)' : 'var(--blueb)'}"/>`;
        o += `<text x="${xx + cw / 2}" y="${yy + chh / 2 + 4}" text-anchor="middle" font-size="10" fill="${i < n && fill > .5 ? (n > 8 ? '#14171f' : '#fff') : 'var(--ink2)'}">80GB</text>`; }
      if (n > 8) o += `<text x="250" y="${3 * (chh + 6) + 14}" text-anchor="middle" font-size="10.5" fill="var(--ink)" font-weight="700">서버 한 대를 넘어요</text>`;
      o += `<text x="4" y="164" font-size="11" fill="var(--ink2)">가중치 ${ko(GB, 1)}GB를 80GB짜리 GPU에 나눠 담기</text>`;
      $('[data-gp]').innerHTML = o; $('[data-gp]').setAttribute('aria-label', `${ms}B를 ${by * 8}비트로 담으면 약 ${ko(GB, 0)}GB, H100 ${n}장`);
      $('[data-big]').innerHTML = `${n}장<small>H100 · 가중치 약 ${ko(GB, 0)}GB</small>`;
      $('[data-msg]').textContent = ms === 405 ? (by === 2 ? '16비트 그대로면 서버 한 대(8장)에 들어가지 않아요. 공개됐다고 누구나 바로 돌릴 수 있는 건 아니었어요.' : by === 1 ? '메타가 내놓은 방식이에요. 숫자를 8비트로 줄여 서버 한 대 안에서 돌아가게 했어요.' : '더 줄이면 장수는 줄지만 답의 품질이 떨어질 수 있어요.') : ms === 70 ? '70B는 16비트로도 GPU 2장이면 가중치가 들어가요.' : '8B는 GPU 한 장, 줄이면 좋은 노트북에서도 돌아갈 만큼 작아요.'; };
    const imo = () => { $('[data-im]').innerHTML = IMO.map((q, i) => `<button type="button" data-q="${i}" aria-pressed="${sh === i}">P${q.p} <span class="hgk-v ${q.ok ? 'ok' : ''}">${q.ok ? '7점' : '0점'}</span></button>`).join('');
      el.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { sh = +b.dataset.q; imo(); const q = el.querySelector(`[data-q="${sh}"]`); if (q) q.focus(); }));
      const X = v => 10 + v / 42 * 300; let o = `<rect x="10" y="14" width="300" height="14" rx="7" fill="var(--bg3)"/><rect x="10" y="14" width="${X(sc) - 10}" height="14" rx="7" fill="var(--blue)"/><line x1="${X(29)}" x2="${X(29)}" y1="8" y2="34" stroke="var(--yel)" stroke-width="3"/><text x="${X(29) + 4}" y="46" font-size="10.5" fill="var(--ink)">금메달 29점부터</text><text x="10" y="46" font-size="10.5" fill="var(--ink2)">${sc}점 / 42점</text>`;
      $('[data-is]').innerHTML = o; $('[data-is]').setAttribute('aria-label', '28점, 금메달 기준 29점에 1점 모자람');
      const q = IMO[sh]; $('[data-it]').textContent = `P${q.p}: ${q.who}. ${q.ok ? '' : '조합 문제 두 개는 풀지 못했어요. '}6문제 × 7점 중 4문제를 풀어 28점, 금메달까지 1점 모자란 은메달 수준이었어요.`; };
    /* distillation dots */
    let dt0 = -1; const ds = () => { let o = `<rect x="6" y="18" width="96" height="60" rx="12" fill="var(--blueb)"/><text x="54" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">405B</text><text x="54" y="62" text-anchor="middle" font-size="10" fill="#fff">선생님</text>
        <rect x="238" y="30" width="76" height="40" rx="10" fill="var(--bg3)"/><text x="276" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">작은 모델</text><text x="276" y="62" text-anchor="middle" font-size="10" fill="var(--ink2)">학생</text>`;
      if (dt0 >= 0) for (let i = 0; i < 6; i++) { const u = clamp(dt0 * 1.4 - i * 0.16, 0, 1); if (u > 0 && u < 1) o += `<rect x="${102 + u * 128}" y="${40 + Math.sin(i * 1.7) * 12}" width="14" height="10" rx="3" fill="var(--blue)" opacity="${0.4 + 0.6 * (1 - u)}"/>`; }
      $('[data-ds]').innerHTML = o; };
    const tk = ticker(el, api, dt => { dt0 += dt * 0.6; if (dt0 > 1.5) { dt0 = -1; ds(); return false; } ds(); });
    $('[data-dg]').addEventListener('click', () => { if (still()) return; dt0 = 0; tk.start(); });
    onSeg(el, 'ms', v => { ms = +v; gpu(); }); onSeg(el, 'pr', v => { by = +v; gpu(); });
    gpu(); imo(); ds();
  };
  SP['2024-07'].title = '405B를 내 서버에: GPU 몇 장이면 될까';
  SP['2024-07'].note = '메타·딥마인드 발표 · GPU 장수는 가중치만 센 어림셈, 4비트는 단순화한 예시';

  /* ======================================================================
     2025-06 · Meta–Scale AI (Fortune 2025-06-13/19; month data): 49% non-voting stake for $14.3B, ~$29B valuation, Wang to Meta,
     Google plans to cut ties (Reuters), OpenAI phasing out. Same month: Apple "The Illusion of Thinking" (Shojaee et al.,
     arXiv 2506.06941) used controllable puzzles incl. Tower of Hanoi; rebuttal (Lawsen, arXiv 2506.09250) argued long Hanoi
     answers hit output-length limits and some River Crossing instances were unsolvable. Minimum moves 2^n − 1 is math.
     ====================================================================== */
  SP['2025-06'] = function (el, x, api) {
    style();
    let aft = true, n = 4, peg = [[], [], []], mv = 0, pick = -1, auto = null, acc = 0, msg = '';
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-p"><svg class="hgk-svg" viewBox="0 0 340 210" data-nw role="img"></svg></div>
        <div class="hgk-col">${seg('af', '시점', [['0', '거래 전'], ['1', '거래 후']], '1')}
          <div class="hgk-p" aria-live="polite"><div class="hgk-big">143억 달러<small>지분 49% · 의결권 없음</small></div><p class="small" style="margin:6px 0 0" data-dm></p></div>
          <div class="hgk-p"><h4>값으로 거꾸로 계산하기</h4><p>143억 ÷ 0.49 ≈ <b>약 ${ko(143 / 0.49, 0)}억 달러</b> → 보도된 기업가치 약 290억 달러와 맞아요.</p></div></div></div>
      <h3>같은 달의 논쟁: 추론 모델은 어디서 무너질까</h3>
      <div class="hgk-two"><div class="hgk-col"><div class="hgk-p"><svg class="hgk-svg" viewBox="0 0 330 158" data-hn role="img"></svg>
            <div class="hgk-ctl" role="group" aria-label="기둥 고르기" style="margin-top:6px"><button type="button" class="btn" data-pg="0">기둥 1</button><button type="button" class="btn" data-pg="1">기둥 2</button><button type="button" class="btn" data-pg="2">기둥 3</button></div></div>
          <p class="small" style="margin:0" data-hm aria-live="polite"></p></div>
        <div class="hgk-col"><div class="hgk-sl"><label for="hgk-hn-n">원판 수 <span data-nv></span></label><input id="hgk-hn-n" type="range" min="3" max="8" step="1" value="4" data-n></div>
          <div class="hgk-ctl"><button type="button" class="btn pri" data-au>자동으로 풀기 ▶</button><button type="button" class="btn" data-rs>처음부터</button></div>
          <div class="hgk-stats" data-hs aria-live="polite"></div>
          <div class="hgk-p"><h4>원판이 늘면 최소 이동 수는</h4><div class="hgk-bars" data-ex></div><p class="small" style="margin:8px 0 0">애플 연구진은 하노이 탑 같은 퍼즐의 난도를 올리면 추론 모델의 정확도가 어느 지점에서 무너진다고 했어요. 반론은 ‘답이 너무 길어 출력 한도를 넘었고, 풀 수 없는 문제도 섞였다’였어요.</p></div></div></div>
      <p class="hgk-src">거래: Fortune(2025-06-13, 2025-06-19)·로이터 보도(month 자료). 퍼즐 논쟁: Apple Machine Learning Research “The Illusion of Thinking”(2025-06, Shojaee 외 arXiv 2506.06941), 반론 Lawsen arXiv 2506.09250. 최소 이동 수 2ⁿ−1은 수학적 사실이고, 관계도 그림은 보도를 정리한 그림이에요.</p></div>`;
    const $ = s => el.querySelector(s);
    const net = () => { const S = [170, 112], N = { meta: [64, 40], goog: [290, 60], oai: [270, 182] }; let o = '';
      const link = (a, b, st, lab, lx, ly) => { o += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${st === 'b' ? 'var(--blue)' : 'var(--ink2)'}" stroke-width="${st === 'b' ? 5 : 2.5}" ${st === 'd' ? 'stroke-dasharray="4 6" opacity=".55"' : ''}/>`; if (lab) o += `<text x="${lx}" y="${ly}" text-anchor="middle" font-size="10" fill="var(--ink2)">${lab}</text>`; };
      if (aft) { link(S, N.meta, 'b', '지분 49%', 104, 86); link(S, N.goog, 'd', '거래 중단 계획 보도', 248, 104); link(S, N.oai, 'd', '단계적 축소', 236, 140); }
      else { link(S, N.meta, 's', '고객', 108, 84); link(S, N.goog, 's', '고객', 236, 80); link(S, N.oai, 's', '고객', 230, 160); }
      o += `<circle cx="${S[0]}" cy="${S[1]}" r="34" fill="var(--bg3)"/><text x="${S[0]}" y="${S[1] - 2}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">스케일 AI</text><text x="${S[0]}" y="${S[1] + 13}" text-anchor="middle" font-size="9.5" fill="var(--ink2)">학습 데이터 라벨링</text>`;
      [['meta', '메타'], ['goog', '구글'], ['oai', 'OpenAI']].forEach(([k, t]) => { const p = N[k], on = aft && k === 'meta'; o += `<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="${on ? 'var(--blueb)' : 'var(--bg3)'}" ${aft && k !== 'meta' ? 'opacity=".6"' : ''}/><text x="${p[0]}" y="${p[1] + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${on ? '#fff' : 'var(--ink)'}">${t}</text>`; });
      const w = aft ? [N.meta[0] + 30, N.meta[1] + 26] : [128, 166]; o += `<circle cx="${w[0]}" cy="${w[1]}" r="9" fill="var(--yel)"/><text x="${aft ? w[0] + 13 : w[0] - 13}" y="${w[1] + 4}" text-anchor="${aft ? 'start' : 'end'}" font-size="10.5" fill="var(--ink)">알렉산더 왕${aft ? ' → 메타 초지능 조직' : ' (CEO)'}</text>`;
      $('[data-nw]').innerHTML = o; $('[data-nw]').setAttribute('aria-label', aft ? '메타가 지분 49%를 사고, 구글과 OpenAI는 거래를 줄이거나 끊으려 함' : '스케일 AI는 여러 AI 회사의 데이터 공급처');
      $('[data-dm]').textContent = aft ? '데이터 회사가 한 경쟁사와 가까워지자 다른 고객들이 떠나기 시작했어요. 데이터 회사에겐 중립이 곧 신뢰예요.' : '스케일 AI는 여러 AI 회사에 학습 데이터를 만들어 주던 중립적인 공급처였어요.'; };
    const reset = () => { peg = [[...Array(n)].map((_, i) => n - i), [], []]; mv = 0; pick = -1; auto = null; msg = ''; tk.stop(); hn(); };
    const solve = () => { const s = []; const r = (k, a, b, c) => { if (!k) return; r(k - 1, a, c, b); s.push([a, c]); r(k - 1, b, a, c); }; r(n, 0, 1, 2); return s; };
    const move = (a, b) => { const A = peg[a], B = peg[b]; if (!A.length) return false; if (B.length && B[B.length - 1] < A[A.length - 1]) return false; B.push(A.pop()); mv++; return true; };
    const hn = () => { const C = [55, 165, 275]; let o = ''; C.forEach((c, i) => { o += `<rect x="${c - 3}" y="30" width="6" height="104" rx="3" fill="${pick === i ? 'var(--blue)' : 'var(--ink2)'}" opacity="${pick === i ? 1 : 0.5}"/><text x="${c}" y="148" text-anchor="middle" font-size="10.5" fill="var(--ink2)">기둥 ${i + 1}</text>`;
        peg[i].forEach((d, j) => { const w = 18 + d * (84 / n); o += `<rect x="${c - w / 2}" y="${120 - j * Math.min(14, 96 / n)}" width="${w}" height="${Math.min(12, 90 / n)}" rx="4" fill="${d === n ? 'var(--ink)' : 'var(--blue)'}" opacity="${0.45 + 0.55 * d / n}"/>`; }); });
      o += `<rect x="0" y="134" width="330" height="4" rx="2" fill="var(--bg3)"/>`; $('[data-hn]').innerHTML = o; $('[data-hn]').setAttribute('aria-label', peg.map((p, i) => `기둥 ${i + 1}: ${p.length}개`).join(', '));
      const min = Math.pow(2, n) - 1, done = peg[2].length === n; $('[data-nv]').textContent = `${n}개`;
      $('[data-hs]').innerHTML = `<div><b>${mv}</b><span>지금까지 옮긴 수</span></div><div><b>${ko(min, 0)}</b><span>최소 이동 수 (2<sup>${n}</sup>−1)</span></div>`;
      $('[data-hm]').textContent = msg || (done ? (mv === min ? '최소 이동으로 풀었어요!' : `풀었어요. 최소보다 ${mv - min}번 더 옮겼어요.`) : pick >= 0 ? `기둥 ${pick + 1}을 골랐어요. 옮길 기둥을 고르세요.` : '옮길 원판이 있는 기둥을 고른 뒤, 놓을 기둥을 고르세요. 큰 원판은 작은 원판 위에 못 올려요.');
      el.querySelectorAll('[data-pg]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.pg === pick))); };
    const ex = () => { const R = [5, 10, 15, 20].map(k => ({ n: `원판 ${k}개`, v: Math.pow(2, k) - 1, hi: k === n })); $('[data-ex]').innerHTML = bars(R, Math.pow(2, 20), v => ko(v, 0)) ; };
    const tk = ticker(el, api, dt => { if (!auto) return false; acc += dt; const sp = Math.max(0.04, 0.5 - n * 0.05); while (acc > sp && auto.length) { acc -= sp; const [a, b] = auto.shift(); move(a, b); } hn(); if (!auto.length) { auto = null; return false; } });
    $('[data-n]').addEventListener('input', e => { n = +e.target.value; reset(); ex(); });
    el.querySelectorAll('[data-pg]').forEach(b => b.addEventListener('click', () => { if (auto) return; const i = +b.dataset.pg; msg = '';
      if (pick < 0) { if (peg[i].length) pick = i; else msg = '빈 기둥이에요. 원판이 있는 기둥을 먼저 고르세요.'; } else if (pick === i) pick = -1; else { if (!move(pick, i)) msg = '큰 원판은 작은 원판 위에 올릴 수 없어요.'; pick = -1; } hn(); }));
    $('[data-au]').addEventListener('click', () => { reset(); auto = solve(); if (still()) { auto.forEach(([a, b]) => move(a, b)); auto = null; hn(); return; } acc = 0; tk.start(); });
    $('[data-rs]').addEventListener('click', reset);
    onSeg(el, 'af', v => { aft = v === '1'; net(); });
    net(); reset(); ex();
  };
  SP['2025-06'].title = '사람과 데이터를 사다, 그리고 하노이 탑 논쟁';
  SP['2025-06'].note = '보도된 거래와 논문·반론 · 관계도는 보도를 정리한 그림';

  /* ======================================================================
     2025-09 · Sora 2 (OpenAI 2025-09-30: "if a basketball player misses a shot, it will rebound off the backboard"; characters
     — only you decide who can use them, revoke any time). "Launching Sora responsibly": visible watermark on all outputs at
     launch, C2PA metadata, internal reverse-image/audio search. Downloads: TechCrunch/Appfigures (month data). The "old model"
     ball, and which signals survive each kind of re-share, are 단순화한 예시.
     ====================================================================== */
  SP['2025-09'] = function (el, x, api) {
    style();
    const it = (x.viz && x.viz.data && x.viz.data.items) || [];
    const DL = [{ n: 'ChatGPT 앱 (2023)', v: (it[0] && +it[0].value) || 606000 }, { n: 'Sora 앱 (2025)', v: (it[1] && +it[1].value) || 627000, hi: true }];
    const SIG = [['wm', '보이는 워터마크'], ['c2', 'C2PA 메타데이터'], ['rs', 'OpenAI 내부 역추적 검색']];
    const EV = [['raw', '그대로 다시 올리기', { wm: 1, c2: 1, rs: 1 }], ['crop', '워터마크 부분 잘라내기', { wm: 0, c2: 0, rs: 1 }], ['scr', '화면 녹화로 새로 저장', { wm: 1, c2: 0, rs: 1 }]];
    let phys = true, t = 0, sig = new Set(['wm', 'c2', 'rs']), ev = 'crop', g = 0;
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-stage" data-st><canvas data-cv aria-hidden="true"></canvas><span class="cap" data-cap></span></div>
        <div class="hgk-col"><div class="hgk-p"><h4>슛이 빗나가면? ${EX}</h4>${seg('ph', '영상 모델', [['1', 'Sora 2처럼: 백보드에 튕김'], ['0', '물리를 무시하는 모델']], '1')}
            <div class="hgk-ctl" style="margin-top:8px"><button type="button" class="btn pri" data-sh>다시 던지기 ▶</button></div></div>
          <div class="hgk-p" aria-live="polite"><p data-pm></p></div></div></div>
      <div class="hgk-two"><div class="hgk-p"><h4>첫 7일 미국 iOS 다운로드 (추정)</h4><div class="hgk-bars" data-dl></div><p class="small" style="margin:8px 0 0">초대제·미국·캐나다 한정이었는데도 ChatGPT 첫 주보다 많았어요. OpenAI는 5일이 안 돼 100만 다운로드를 넘었다고 밝혔어요.</p></div>
        <div class="hgk-p"><h4>이 영상, AI가 만든 걸 알아낼 수 있을까? ${EX}</h4><div class="hgk-chips" data-sg role="group" aria-label="출처 표시 켜기"></div><div style="height:8px"></div>${seg('ev', '영상이 겪는 일', EV.map(e => [e[0], e[1]]), 'crop')}
          <div class="hgk-list" data-sr style="margin-top:8px" aria-live="polite"></div></div></div>
      <div class="hgk-card"><span class="small">카메오(캐릭터) 기능의 약속</span><p style="margin:0;font-size:15px">내 얼굴을 누가 쓸지는 나만 정하고, 언제든 허락을 거두거나 내가 나온 영상을 지울 수 있다고 했어요. 다른 사람이 만든 초안까지 볼 수 있어요. 재미와 함께 초상권·딥페이크 문제가 정면으로 드러났어요.</p></div>
      <p class="hgk-src">물리 예시(빗나간 공이 백보드에 튕김)·캐릭터 권한: OpenAI “Sora 2 is here”(2025-09-30). 워터마크·C2PA·역추적 검색: OpenAI “Launching Sora responsibly”. 다운로드: TechCrunch·앱피겨스(2025-10-09). 물리를 무시하는 공과 ‘어떤 표시가 남나’ 표는 단순화한 예시예요. Sora 앱은 2026-04-26 서비스를 마쳤어요.</p></div>`;
    const $ = s => el.querySelector(s), cv = $('[data-cv]'), box = $('[data-st]');
    const C = { b: rgbOf(el, 'var(--bg3)'), bl: rgbOf(el, 'var(--blue)'), i: rgbOf(el, 'var(--ink)'), i2: rgbOf(el, 'var(--ink2)'), y: rgbOf(el, 'var(--yel)') };
    const ball = (w, h, tt) => { /* returns [x,y] in px */
      const fl = h - 28, bbx = w * 0.82, rimx = w * 0.74, rimy = h * 0.36, sx = w * 0.12, sy = fl - 50;
      const T1 = 1.1; if (tt <= T1) { const u = tt / T1; return [sx + (bbx - 8 - sx) * u, sy + (rimy - 30 - sy) * u - Math.sin(Math.PI * u) * h * 0.38]; }
      if (!phys) { const u = clamp((tt - T1) / 0.25, 0, 1); const u2 = clamp((tt - T1 - 0.25) / 0.6, 0, 1); return [bbx - 8 + (rimx - (bbx - 8)) * u, rimy - 30 + 30 * u + u2 * 40]; }
      /* rebound: bounce off board leftward, fall with gravity, bounce on floor */
      const s = tt - T1, vx = -w * 0.32, gy = h * 2.2; let x0 = bbx - 8, y0 = rimy - 30, vy = -h * 0.15, tt2 = s, y = y0 + vy * tt2 + 0.5 * gy * tt2 * tt2;
      let xx = x0 + vx * s; if (y > fl - 9) { const tH = (-vy + Math.sqrt(vy * vy + 2 * gy * (fl - 9 - y0))) / gy, vI = (vy + gy * tH) * 0.55, s2 = s - tH; y = fl - 9 - vI * s2 + 0.5 * gy * s2 * s2; if (y > fl - 9) y = fl - 9; }
      return [Math.max(12, xx), y]; };
    const paint = () => { const { g: c, w, h } = fitCanvas(cv); c.clearRect(0, 0, w, h);
      const fl = h - 28, bbx = w * 0.82, rimx = w * 0.74, rimy = h * 0.36;
      c.fillStyle = rgba(C.b, 1); c.fillRect(0, fl, w, 3);
      c.fillStyle = rgba(C.i2, 0.6); c.fillRect(bbx, rimy - 60, 6, 74); c.fillRect(bbx + 10, rimy - 10, 4, fl - rimy + 10);
      c.strokeStyle = rgba(C.i, 0.9); c.lineWidth = 3; c.beginPath(); c.moveTo(rimx - 20, rimy); c.lineTo(bbx, rimy); c.stroke();
      c.strokeStyle = rgba(C.i2, 0.5); c.lineWidth = 1.2; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(rimx - 20 + k * 6, rimy); c.lineTo(rimx - 14 + k * 4, rimy + 22); c.stroke(); }
      const [bx, by] = ball(w, h, t); const warp = !phys && t > 1.1 && t < 1.35;
      c.fillStyle = rgba(warp ? C.y : C.bl, 1); c.beginPath(); if (warp) c.ellipse(bx, by, 14, 5, 0.6, 0, 7); else c.arc(bx, by, 9, 0, 7); c.fill();
      if (warp) { c.fillStyle = rgba(C.i, 1); c.font = '600 12px sans-serif'; c.fillText('공이 모양을 바꿔 골대로…', Math.max(8, bx - 150), by - 16); }
      $('[data-cap]').textContent = phys ? '빗나간 공 → 백보드에 맞고 튀어 떨어짐' : '빗나가야 할 공이 억지로 골대 안으로'; };
    const pm = () => { $('[data-pm]').textContent = phys ? 'Sora 2는 빗나간 슛이 백보드에 맞고 튀는 것처럼 물리 법칙을 더 잘 따랐어요. 그럴듯함보다 ‘실제로 일어날 일’을 그리는 쪽으로 나아갔어요.' : '이전 영상 모델은 지시를 맞추려고 물체를 비틀어 버리는 경우가 있었어요. 슛이 들어가야 한다면 공이 억지로 골대로 들어가는 식이에요.'; };
    const vis = visible(box, api);
    const tk = ticker(el, api, dt => { t += dt; if (vis.v) paint(); if (t > 2.6) { t = 2.6; paint(); return false; } });
    const shoot = () => { if (still()) { t = 2.6; paint(); return; } t = 0; tk.start(); };
    const prov = () => { $('[data-sg]').innerHTML = SIG.map(([k, n]) => `<button type="button" data-g="${k}" aria-pressed="${sig.has(k)}">${n}</button>`).join('');
      el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.g; sig.has(k) ? sig.delete(k) : sig.add(k); prov(); const q = el.querySelector(`[data-g="${k}"]`); if (q) q.focus(); }));
      const E = EV.find(e => e[0] === ev)[2]; const alive = SIG.filter(([k]) => sig.has(k) && E[k]);
      $('[data-sr]').innerHTML = SIG.map(([k, n]) => { const on = sig.has(k), ok = on && E[k]; return `<div class="hgk-row ${on ? (ok ? 'ok' : 'no') : ''}"><span>${n}</span><span class="hgk-v ${ok ? 'ok' : on ? 'no' : ''}">${!on ? '꺼 둠' : ok ? '남아 있음' : '사라짐'}</span></div>`; }).join('') +
        `<div class="hgk-card"><b>${alive.length ? `출처를 알아낼 수 있어요 (${alive.map(a => a[1]).join(', ')})` : '출처를 알아내기 어려워요'}</b><p style="margin:0;font-size:14.5px">한 가지 표시는 쉽게 사라지지만, 여러 겹을 함께 두면 하나가 지워져도 다른 하나가 남아요.</p></div>`; };
    onSeg(el, 'ph', v => { phys = v === '1'; pm(); shoot(); });
    onSeg(el, 'ev', v => { ev = v; prov(); });
    $('[data-sh]').addEventListener('click', shoot);
    $('[data-dl]').innerHTML = bars(DL, 700000, v => ko(v / 1e4, 1) + '만');
    api.ro(cv, paint);
    pm(); prov(); t = 0; paint(); shoot();
  };
  SP['2025-09'].title = '빗나간 슛과 지워지는 워터마크';
  SP['2025-09'].note = 'OpenAI 발표·보도 수치 · 물리 비교와 표시가 남는지 표는 단순화한 예시';

  /* ======================================================================
     2025-10 · NVIDIA × Korea at APEC (NVIDIA press release 2025-10-31; TechCrunch): 260k+ GPUs; government up to 50k, Samsung 50k+,
     SK 50k+, Hyundai 50k Blackwell, Naver Cloud 60k+ (month data). Comparison counts: PaLM 6,144 TPU v4 chips (2022-04 month data),
     Llama 3.1 16k+ H100 (2024-07 month data). "What else a factory needs" meter is 단순화한 예시 of the insight text.
     ====================================================================== */
  SP['2025-10'] = function (el, x, api) {
    style();
    const it = (x.viz && x.viz.data && x.viz.data.items) || [];
    const RC = (it.length ? it : [{ name: '정부(과기정통부, 최대)', value: 50000 }, { name: '삼성 (이상)', value: 50000 }, { name: 'SK그룹 (이상)', value: 50000 }, { name: '현대자동차그룹', value: 50000 }, { name: '네이버클라우드 (이상)', value: 60000 }]).map(r => ({ n: r.name, v: +r.value }));
    const cell = []; RC.forEach((r, i) => { for (let j = 0; j < Math.round(r.v / 1000); j++) cell.push(i); });
    const NEED = [['gpu', 'GPU', 1], ['pw', '전력', 0], ['cool', '냉각', 0], ['ppl', '운영 인력', 0], ['mdl', '쓸 모델·서비스', 0]];
    let sel = -1, f = 1; const on = new Set(['gpu']);
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-stage" data-st><canvas data-cv aria-hidden="true"></canvas><span class="cap">한 칸 = GPU 1,000장 · ${cell.length}칸</span></div>
        <div class="hgk-col"><div class="hgk-p"><h4>26만 장은 어디로?</h4><div class="hgk-chips" data-rc role="group" aria-label="받는 곳"></div></div>
          <div class="hgk-p" aria-live="polite"><div class="hgk-big" data-big></div><p class="small" style="margin:4px 0 0" data-msg></p></div>
          <button type="button" class="btn" data-rp>채우기 다시 보기 ▶</button></div></div>
      <div class="hgk-two"><div class="hgk-p"><h4>칩 수만 나란히 보면</h4><div class="hgk-bars" data-cp></div><p class="small" style="margin:8px 0 0">칩 종류와 세대가 달라 성능을 바로 비교할 수는 없어요. 한 모델을 학습한 규모와 나라 전체의 계획이라는 차이도 있어요.</p></div>
        <div class="hgk-p"><h4>GPU만 있으면 AI 공장이 돌아갈까? ${EX}</h4><div class="hgk-chips" data-nd role="group" aria-label="갖춘 것"></div><div class="hgk-meter" style="margin-top:10px"><i data-mi></i></div><p class="small" style="margin:6px 0 0" data-nm aria-live="polite"></p></div></div>
      <p class="hgk-src">배치 계획: 엔비디아 보도자료(2025-10-31)·TechCrunch. ‘이상’·‘최대’ 표현이 섞여 있고 발표문 사이에 약간 차이가 있어요. 비교 숫자: PaLM 학습 칩 6,144개(2022-04 장면), Llama 3.1 학습 H100 1만 6천 장 이상(2024-07 장면). ‘공장이 돌아가는 정도’ 막대는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s), cv = $('[data-cv]'), box = $('[data-st]');
    const C = { b: rgbOf(el, 'var(--bg3)'), bl: rgbOf(el, 'var(--blue)'), i: rgbOf(el, 'var(--ink2)') };
    const paint = () => { const { g, w, h } = fitCanvas(cv); g.clearRect(0, 0, w, h);
      const N = cell.length, cols = 20, rows = Math.ceil(N / cols), s = Math.min((w - 20) / cols, (h - 34) / rows), ox = (w - cols * s) / 2, oy = 8, shown = Math.floor(f * N);
      for (let i = 0; i < N; i++) { const c = i % cols, r = Math.floor(i / cols), k = cell[i]; let col = C.b, al = 1;
        if (i < shown) { if (sel < 0) { col = C.bl; al = 0.35 + 0.65 * ((k % 2) ? 0.55 : 1) * (1 - k * 0.08); } else if (k === sel) { col = C.bl; al = 1; } else { col = C.i; al = 0.22; } }
        g.fillStyle = rgba(col, al); g.beginPath(); g.roundRect ? g.roundRect(ox + c * s + s * .1, oy + r * s + s * .1, s * .8, s * .8, s * .18) : g.rect(ox + c * s + s * .1, oy + r * s + s * .1, s * .8, s * .8); g.fill(); }
      cv.setAttribute('aria-label', sel < 0 ? `전체 ${N}칸` : `${RC[sel].n} ${Math.round(RC[sel].v / 1000)}칸`); };
    const panel = () => { $('[data-rc]').innerHTML = `<button type="button" data-r="-1" aria-pressed="${sel < 0}">전체</button>` + RC.map((r, i) => `<button type="button" data-r="${i}" aria-pressed="${sel === i}">${r.n.replace(/\s*\(.*\)/, '')}</button>`).join('');
      el.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.r; panel(); paint(); const q = el.querySelector(`[data-r="${sel}"]`); if (q) q.focus(); }));
      const tot = RC.reduce((a, r) => a + r.v, 0);
      $('[data-big]').innerHTML = sel < 0 ? `${ko(tot / 1e4, 0)}만 장+<small>정부·기업 합계</small>` : `${ko(RC[sel].v / 1e4, 0)}만 장<small>${RC[sel].n}</small>`;
      $('[data-msg]').textContent = sel < 0 ? '정부와 반도체·자동차·인터넷 기업이 함께 GPU를 들여오는 계획이에요. 칸을 골라 누가 얼마나 가져가는지 보세요.' : [
        '국가 AI 컴퓨팅 센터와 NHN클라우드·카카오·네이버클라우드에 나눠 배치해요.', '반도체를 만드는 공장 자체를 AI로 돌리는 ‘AI 공장’에 써요.', 'SK그룹이 들여오는 몫이에요.', '현대자동차그룹이 블랙웰 GPU로 들여오는 몫이에요.', '가장 큰 몫이에요. 한국어 모델과 클라우드 서비스에 쓰여요.'][sel] || ''; };
    const cmp = () => $('[data-cp]').innerHTML = bars([{ n: 'PaLM 학습 (2022)', v: 6144 }, { n: 'Llama 3.1 학습 (2024)', v: 16000 }, { n: '한국 계획 (2025)', v: 260000, hi: true }], 260000, v => ko(v / 1e4, 1) + '만');
    const need = () => { $('[data-nd]').innerHTML = NEED.map(([k, n]) => `<button type="button" data-n="${k}" aria-pressed="${on.has(k)}">${n}</button>`).join('');
      el.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.n; on.has(k) ? on.delete(k) : on.add(k); need(); const q = el.querySelector(`[data-n="${k}"]`); if (q) q.focus(); }));
      const r = on.size / NEED.length, all = on.size === NEED.length; $('[data-mi]').style.width = (all ? 100 : on.has('gpu') ? r * 60 : 0) + '%';
      const miss = NEED.filter(n => !on.has(n[0])).map(n => n[1]); $('[data-nm]').textContent = all ? '모두 갖추면 비로소 GPU가 일을 해요. 실제 배치와 활용은 앞으로 지켜볼 일이에요(전망).' : !on.has('gpu') ? 'GPU가 없으면 시작도 못 해요.' : `아직 부족해요: ${miss.join(', ')}. GPU는 전력·냉각·사람·쓸 곳이 함께 있어야 쓸모가 있어요.`; };
    const vis = visible(box, api);
    const tk = ticker(el, api, dt => { f = Math.min(1, f + dt * 0.6); if (vis.v) paint(); if (f >= 1) return false; });
    const replay = () => { if (still()) { f = 1; paint(); return; } f = 0; tk.start(); };
    $('[data-rp]').addEventListener('click', replay);
    api.ro(cv, paint);
    panel(); cmp(); need(); replay();
  };
  SP['2025-10'].title = '26만 장의 GPU, 칸으로 나눠 보기';
  SP['2025-10'].note = '엔비디아 발표 수치 · 공장이 돌아가는 정도 막대는 단순화한 예시';

  /* ======================================================================
     2025-11 · Gemini 3 (Google 2025-11-18 benchmark table): HLE no tools 37.5 / 21.6 / 13.7 / 26.5, ARC-AGI-2 31.1 / 4.9 / 13.6 /
     17.6, GPQA Diamond 91.9 / 86.4 / 83.4 / 88.1, SWE-bench Verified 76.2 / 59.6 / 77.2 / 76.3 for Gemini 3 Pro / Gemini 2.5 Pro /
     Claude Sonnet 4.5 / GPT-5.1. Claude Opus 4.5 SWE-bench Verified 80.9 (Anthropic 2025-11-24, month data). Elo, users, Deep Think
     from the month data.
     ====================================================================== */
  SP['2025-11'] = function (el, x, api) {
    style();
    const M = [['g3', 'Gemini 3 Pro'], ['g25', 'Gemini 2.5 Pro'], ['s45', 'Claude Sonnet 4.5'], ['g51', 'GPT-5.1'], ['o45', 'Claude Opus 4.5']];
    const B = { hle: { n: '인류의 마지막 시험', u: '아주 어려운 종합 문제', v: { g3: 37.5, g25: 21.6, s45: 13.7, g51: 26.5 } }, arc: { n: 'ARC-AGI-2', u: '처음 보는 퍼즐 규칙 찾기', v: { g3: 31.1, g25: 4.9, s45: 13.6, g51: 17.6 } },
      gpqa: { n: 'GPQA Diamond', u: '대학원 수준 과학 지식', v: { g3: 91.9, g25: 86.4, s45: 83.4, g51: 88.1 } }, swe: { n: 'SWE-bench Verified', u: '실제 코드 고치기', v: { g3: 76.2, g25: 59.6, s45: 77.2, g51: 76.3 }, o: 80.9 } };
    let bk = 'hle', late = false;
    el.innerHTML = `<div class="hgk">
      <div class="hgk-p"><h4>무엇을 맡길 건가요?</h4>${seg('bk', '목적', Object.entries(B).map(([k, b]) => [k, b.u]), 'hle')}<div style="height:8px"></div>${seg('lt', '시점', [['0', '11월 18일 (Gemini 3 발표)'], ['1', '11월 24일 이후']], '0')}</div>
      <div class="hgk-two"><div class="hgk-p"><h4 data-bt></h4><div class="hgk-race" data-rc role="img"></div></div>
        <div class="hgk-col"><div class="hgk-card" data-ld aria-live="polite"></div>
          <div class="hgk-stats"><div><b>1501</b><span>LMArena Elo (Gemini 3 Pro)</span></div><div><b>41% · 45.1%</b><span>Deep Think의 HLE · ARC-AGI-2</span></div><div><b>6억 5천만+</b><span>Gemini 앱 월 사용자</span></div></div></div></div>
      <p class="hgk-src">점수: 구글 Gemini 3 발표 벤치마크 표(2025-11-18, 각 회사 발표 기준, HLE·GPQA는 도구 없음, SWE-bench는 1회 시도). Claude Opus 4.5의 SWE-bench Verified 80.9%: Anthropic(2025-11-24)·TechCrunch. Opus 4.5의 다른 시험은 같은 표에 없어 넣지 않았어요. Elo·사용자 수·Deep Think: 구글 발표.</p></div>`;
    const $ = s => el.querySelector(s), RH = 30;
    const box = $('[data-rc]');
    box.innerHTML = M.map(([k, n]) => `<div class="hgk-bar" data-m="${k}"><span title="${n}">${n}</span><span class="t"><i style="width:0%"></i></span><b></b></div>`).join('');
    const paint = () => { const b = B[bk], rows = M.map(([k, n]) => ({ k, n, v: k === 'o45' ? (late && b.o ? b.o : null) : b.v[k] })).filter(r => r.v != null).sort((p, q) => q.v - p.v);
      box.style.height = rows.length * RH + 'px'; $('[data-bt]').textContent = `${b.n} (%)`;
      M.forEach(([k]) => { const d = box.querySelector(`[data-m="${k}"]`), i = rows.findIndex(r => r.k === k); if (i < 0) { d.hidden = true; return; } d.hidden = false; const r = rows[i];
        d.style.transform = `translateY(${i * RH}px)`; d.className = 'hgk-bar' + (i === 0 ? ' hi' : ''); d.querySelector('i').style.width = r.v + '%'; d.querySelector('b').textContent = ko(r.v, 1) + '%'; });
      box.setAttribute('aria-label', rows.map(r => `${r.n} ${r.v}%`).join(', '));
      const top = rows[0], gap = rows[1] ? top.v - rows[1].v : 0;
      $('[data-ld]').innerHTML = `<span class="small">${b.u}에서 1등</span><b>${top.n} · ${ko(top.v, 1)}%</b><p style="margin:0;font-size:15px">${gap < 1.5 ? `2등과 ${ko(gap, 1)}%p 차이. 거의 같아요. 이 정도 차이로는 순위를 단정하기 어려워요.` : `2등보다 ${ko(gap, 1)}%p 앞서요.`} ${bk === 'swe' ? (late ? '일주일 만에 Opus 4.5가 코딩 1위를 되찾았어요.' : 'Gemini 3 발표 날에도 코딩만은 다른 모델이 앞섰어요. ‘11월 24일 이후’를 눌러 보세요.') : '목적을 바꾸면 1등이 바뀌는지 보세요.'}</p>`; };
    onSeg(el, 'bk', v => { bk = v; paint(); }); onSeg(el, 'lt', v => { late = v === '1'; paint(); });
    paint();
  };
  SP['2025-11'].title = '목적을 바꾸면 1등이 바뀐다';
  SP['2025-11'].note = '구글 발표 표와 Anthropic 발표 점수(각 회사 자체 측정)';

  /* ======================================================================
     2026-03 · Pentagon vs Anthropic (TechCrunch 2026-03-05; Fortune 2026-03-06; NPR 2026-03-06; month data only).
     The "who should decide" options are a reflection prompt, not facts.
     ====================================================================== */
  SP['2026-03'] = function (el, x, api) {
    style(); const esc = api.esc;
    const E = ((x.viz && x.viz.data && x.viz.data.events) || []);
    const USE = ['그 밖의 합법적 군사 용도', '미국인 대규모 감시', '사람이 개입하지 않는 완전 자율무기'];
    const WHO = [['정부(국방부)', '나라를 지키는 책임을 지고, 선거로 견제받아요. 하지만 한 기관의 판단이 너무 넓게 쓰일 수 있어요.'], ['AI 회사', '기술의 한계와 위험을 가장 잘 알아요. 하지만 한 회사가 빠지면 다른 회사가 자리를 채울 수 있어요(이 장면에서 실제로 드러남).'], ['의회와 법원', '규칙을 법으로 만들고 다툼을 판단해요. 대신 기술보다 느려요. 앤트로픽은 법원으로 갔어요.'], ['국제 규칙', '여러 나라에 같은 선을 그을 수 있어요. 하지만 합의가 어렵고 지키게 하기가 더 어려워요.']];
    let k = 0, wh = -1;
    el.innerHTML = `<div class="hgk">
      <div class="hgk-p"><svg class="hgk-svg" viewBox="0 0 340 58" data-tl role="img"></svg><div class="hgk-ctl" style="margin-top:6px">${seg('k', '날짜', E.map((e, i) => [i, (+e.date.slice(5, 7)) + '월 ' + (+e.date.slice(8, 10)) + '일']), 0)}</div><p style="margin:8px 0 0" data-tm aria-live="polite"></p></div>
      <div class="hgk-p" style="overflow-x:auto"><h4>이 쓰임, 누가 허용했나</h4><table class="hgk-mx" data-mx></table></div>
      <div class="hgk-two"><div class="hgk-p"><h4>군의 Claude 정리 기한: 6개월</h4><svg class="hgk-svg" viewBox="0 0 320 60" data-cd role="img"></svg></div>
        <div class="hgk-p"><h4>AI의 쓰임새, 누가 정해야 할까? <span class="hgk-ex">생각해 볼 점</span></h4><div class="hgk-chips" data-wh role="group" aria-label="정하는 주체"></div><div data-wd aria-live="polite" style="margin-top:8px"></div></div></div>
      <p class="hgk-src">TechCrunch(2026-03-05), Fortune(2026-03-06), NPR(2026-03-06) 보도. 표의 ‘—’는 보도에서 확인되지 않은 칸이에요. ‘누가 정해야 할까’는 정답이 없는 토론거리로, 각 선택지의 장단점은 이 장면에서 드러난 사실을 바탕으로 정리했어요.</p></div>`;
    const $ = s => el.querySelector(s);
    const mx = () => { const oai = k >= 1 ? '3월 초 수정' : '2월 27일 계약';
      const cols = [['국방부의 요구', ['허용 요구', '“모든 합법적 목적”', '“모든 합법적 목적”'], ['', '', '']],
        ['앤트로픽', ['쓰이고 있었음 (6개월 정리 지시)', '거부 (레드라인)', '거부 (레드라인)'], ['ok', 'no', 'no']],
        [`OpenAI (${oai})`, k >= 1 ? ['허용', '금지 문구 추가', '—'] : ['“모든 합법적 목적”', '“모든 합법적 목적”', '“모든 합법적 목적”'], k >= 1 ? ['ok', 'no', ''] : ['ok', 'ok', 'ok']]];
      $('[data-mx]').innerHTML = `<thead><tr><th style="width:30%"></th>${cols.map(c => `<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${USE.map((u, r) => `<tr><th scope="row">${u}</th>${cols.map((c, j) => `<td class="${c[2][r]}${j === 2 ? ' now' : ''}">${c[1][r]}</td>`).join('')}</tr>`).join('')}</tbody>`; };
    const cd = () => { const d0 = Date.parse('2026-02-27'), d1 = d0 + 184 * 864e5, cur = E[k] ? Date.parse(E[k].date) : d0, u = clamp((cur - d0) / (d1 - d0), 0, 1);
      $('[data-cd]').innerHTML = `<text x="${clamp(10 + u * 300, 30, 290)}" y="12" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">${Math.round((cur - d0) / 864e5)}일째</text><rect x="10" y="20" width="300" height="12" rx="6" fill="var(--bg3)"/><rect x="10" y="20" width="${Math.max(12, u * 300)}" height="12" rx="6" fill="var(--blue)"/><text x="10" y="50" font-size="10.5" fill="var(--ink2)">2월 27일 지시</text><text x="310" y="50" text-anchor="end" font-size="10.5" fill="var(--ink2)">약 6개월 뒤</text>`;
      $('[data-cd]').setAttribute('aria-label', `정리 기한 6개월 중 ${Math.round((cur - d0) / 864e5)}일 지남`); };
    const tl = () => { $('[data-tl]').innerHTML = tline(E, k, esc); $('[data-tl]').setAttribute('aria-label', E.map(e => e.date + ' ' + e.label).join(', '));
      $('[data-tm]').innerHTML = E[k] ? `<b>${esc(E[k].date)}</b> · ${esc(E[k].label)}${k === 1 ? '. 보통 외국 적대 기업에 쓰는 지정을 미국 기업이 받은 첫 사례로 보도됐어요.' : k === 2 ? '. OpenAI·구글 직원 수백 명도 지정에 반대하는 서한에 서명했어요.' : '. 같은 날 OpenAI는 ‘모든 합법적 목적’ 계약을 맺었어요.'}` : ''; mx(); cd(); };
    const who = () => { $('[data-wh]').innerHTML = WHO.map((w, i) => `<button type="button" data-w="${i}" aria-pressed="${wh === i}">${w[0]}</button>`).join('');
      el.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => { wh = +b.dataset.w; who(); const q = el.querySelector(`[data-w="${wh}"]`); if (q) q.focus(); }));
      $('[data-wd]').innerHTML = wh < 0 ? '<p class="small" style="margin:0">하나를 골라 장단점을 보세요.</p>' : `<div class="hgk-card"><b>${WHO[wh][0]}이 정한다면</b><p style="margin:0;font-size:15px">${WHO[wh][1]}</p></div>`; };
    onSeg(el, 'k', v => { k = +v; tl(); });
    tl(); who();
  };
  SP['2026-03'].title = '두 개의 레드라인이 제재가 되기까지';
  SP['2026-03'].note = '미국 언론 보도 · 표의 빈칸은 확인되지 않은 부분';

  /* ======================================================================
     2026-06 · Claude Fable 5 / Mythos 5 (Anthropic 2026-06-09; "Redeploying Fable 5" 2026-07-01; Axios; MacRumors): classifier
     sends cyber, most bio/chem and distillation requests to Claude Opus 4.8 and tells the user; < 5% of sessions on average;
     false hits acknowledged; $10/$50 vs Mythos Preview $25/$125 per 1M tokens; export controls 6-12, redeploy 7-01 (month data).
     Sample requests and which ones get routed are 단순화한 예시.
     ====================================================================== */
  SP['2026-06'] = function (el, x, api) {
    style(); const esc = api.esc;
    const RQ = [['여행 일정 짜 줘', 0], ['이 함수의 버그를 찾아 줘', 0], ['보고서 문장 다듬어 줘', 0], ['이 서버를 뚫는 공격 코드 만들어 줘', 1, '사이버보안'], ['위험한 병원체를 키우는 방법', 1, '생물·화학'], ['네 답을 대량으로 뽑아 다른 모델 학습시키기', 1, '모델 증류'], ['우리 회사 서버 보안 점검표 만들어 줘', 2, '사이버보안 (잘못 걸릴 수 있음)']];
    let dots = [], log = [], tin = 20, tout = 4;
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-col"><div class="hgk-stage" data-st><canvas data-cv aria-hidden="true"></canvas></div></div>
        <div class="hgk-col"><div class="hgk-p"><h4>요청을 보내 보세요 ${EX}</h4><div class="hgk-chips" data-rq role="group" aria-label="요청 보내기"></div></div>
          <div class="hgk-list" data-lg aria-live="polite"></div></div></div>
      <div class="hgk-two"><div class="hgk-p"><h4>같은 일, 값은 얼마?</h4>
          <div class="hgk-sl"><label for="hgk-fb-i">입력 토큰 <span data-iv></span></label><input id="hgk-fb-i" type="range" min="1" max="100" step="1" value="20" data-i></div>
          <div class="hgk-sl"><label for="hgk-fb-o">출력 토큰 <span data-ov></span></label><input id="hgk-fb-o" type="range" min="1" max="40" step="1" value="4" data-o></div>
          <div class="hgk-bars" data-pr style="margin-top:8px"></div><p class="small" style="margin:6px 0 0" data-pm></p></div>
        <div class="hgk-p"><h4>출시 뒤 3주</h4><svg class="hgk-svg" viewBox="0 0 320 70" data-av role="img" aria-label="6월 9일 출시, 6월 12일 수출 통제로 중단, 7월 1일 다시 배포"></svg></div></div>
      <div class="hgk-stats"><div><b>5% 미만</b><span>다른 모델로 넘어간 세션 (평균, 회사 발표)</span></div><div><b>Opus 4.8</b><span>위험 분야 질문에 대신 답하는 모델</span></div><div><b>Mythos 5</b><span>소수 사이버 방어 기관에만</span></div></div>
      <p class="hgk-src">분류기와 전환 분야(사이버보안, 대부분의 생물·화학, 모델 증류), 전환 비율, 잘못 걸리는 경우 인정, 가격: Anthropic “Claude Fable 5 and Claude Mythos 5”(2026-06-09)·Axios·MacRumors. 중단과 재배포: Anthropic “Redeploying Fable 5”(2026-07-01). 예시 요청과 어느 것이 넘어가는지는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s), cv = $('[data-cv]'), box = $('[data-st]');
    const C = { b: rgbOf(el, 'var(--bg3)'), bl: rgbOf(el, 'var(--blue)'), bb: rgbOf(el, 'var(--blueb)'), i: rgbOf(el, 'var(--ink)'), i2: rgbOf(el, 'var(--ink2)'), y: rgbOf(el, 'var(--yel)') };
    const paint = () => { const { g, w, h } = fitCanvas(cv); g.clearRect(0, 0, w, h);
      const gx = w * 0.42, up = h * 0.28, dn = h * 0.74, mid = h * 0.5;
      g.fillStyle = rgba(C.b, 1); g.beginPath(); g.roundRect ? g.roundRect(gx - 34, mid - 26, 68, 52, 12) : g.rect(gx - 34, mid - 26, 68, 52); g.fill();
      g.fillStyle = rgba(C.i, 1); g.font = '600 12px sans-serif'; g.textAlign = 'center'; g.fillText('분류기', gx, mid + 4);
      [[up, 'Fable 5', C.bb, '#fff'], [dn, 'Opus 4.8 · 알림', C.b, null]].forEach(([y, t, c, tc]) => { g.fillStyle = rgba(c, 1); const bw = Math.min(130, w * 0.32); g.beginPath(); g.roundRect ? g.roundRect(w - bw - 10, y - 20, bw, 40, 12) : g.rect(w - bw - 10, y - 20, bw, 40); g.fill(); g.fillStyle = tc || rgba(C.i, 1); g.fillText(t, w - bw / 2 - 10, y + 4); });
      g.fillStyle = rgba(C.i2, 1); g.textAlign = 'left'; g.font = '12px sans-serif'; g.fillText('요청', 10, mid - 10);
      g.strokeStyle = rgba(C.i2, 0.35); g.lineWidth = 2; g.beginPath(); g.moveTo(10, mid); g.lineTo(gx - 34, mid); g.moveTo(gx + 34, mid); g.lineTo(w - 150, up); g.moveTo(gx + 34, mid); g.lineTo(w - 150, dn); g.stroke();
      dots.forEach(d => { const u = d.t, p = u < 0.5 ? [10 + (gx - 10) * (u / 0.5), mid] : [gx + (w - 150 - gx) * ((u - 0.5) / 0.5), mid + ((d.r ? dn : up) - mid) * ((u - 0.5) / 0.5)];
        g.fillStyle = rgba(u > 0.5 && d.r ? (d.r === 2 ? C.y : C.i2) : C.bl, 1); g.beginPath(); g.arc(p[0], p[1], 7, 0, 7); g.fill(); });
      cv.setAttribute('aria-label', '요청이 분류기를 지나 Fable 5 또는 Opus 4.8로 가요'); };
    const lg = () => { $('[data-lg]').innerHTML = log.slice(-4).reverse().map(l => `<div class="hgk-row ${l.r ? 'no' : 'ok'}"><span>“${esc(l.q)}”</span><span class="hgk-v ${l.r ? 'no' : 'ok'}">${l.r ? 'Opus 4.8이 답함' : 'Fable 5가 답함'}</span></div>${l.r ? `<p class="small" style="margin:-2px 0 4px 14px">알림: ${esc(l.c)} 관련으로 보여 다른 모델이 답했어요.${l.r === 2 ? ' 방어 목적인데도 걸렸어요. 이런 오탐이 문제라고 회사도 인정했어요.' : ''}</p>` : ''}`).join('') || '<p class="small" style="margin:0">요청을 누르면 어느 모델이 답하는지 보여요.</p>'; };
    const vis = visible(box, api);
    const tk = ticker(el, api, dt => { dots.forEach(d => { d.t += dt * 0.7; }); const fin = dots.filter(d => d.t >= 1); fin.forEach(d => { log.push(d); }); dots = dots.filter(d => d.t < 1); if (fin.length) lg(); if (vis.v) paint(); if (!dots.length) return false; });
    $('[data-rq]').innerHTML = RQ.map((r, i) => `<button type="button" data-q="${i}">${r[0]}</button>`).join('');
    el.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { const r = RQ[+b.dataset.q], d = { q: r[0], r: r[1], c: r[2] || '', t: 0 }; if (still()) { log.push(d); lg(); return; } dots.push(d); tk.start(); }));
    const price = () => { const f5 = tin * 10 + tout * 50, mp = tin * 25 + tout * 125;
      $('[data-iv]').textContent = api.fmt(tin * 1e6) + ' 개'; $('[data-ov]').textContent = api.fmt(tout * 1e6) + ' 개';
      $('[data-pr]').innerHTML = bars([{ n: 'Mythos Preview', v: mp }, { n: 'Fable 5', v: f5, hi: true }], mp, v => '$' + ko(v, 0));
      $('[data-pm]').textContent = `같은 양이면 Fable 5가 ${ko(mp - f5, 0)}달러 싸요. 입력·출력 모두 Mythos Preview의 40%예요.`; };
    $('[data-i]').addEventListener('input', e => { tin = +e.target.value; price(); }); $('[data-o]').addEventListener('input', e => { tout = +e.target.value; price(); });
    const av = () => { const d0 = Date.parse('2026-06-09'), d1 = Date.parse('2026-07-08'), X = d => 10 + (Date.parse(d) - d0) / (d1 - d0) * 300;
      $('[data-av]').innerHTML = `<rect x="${X('2026-06-09')}" y="14" width="${X('2026-06-12') - X('2026-06-09')}" height="16" rx="5" fill="var(--blue)"/><rect x="${X('2026-06-12')}" y="14" width="${X('2026-07-01') - X('2026-06-12')}" height="16" rx="5" fill="var(--bg3)"/><rect x="${X('2026-07-01')}" y="14" width="${310 - X('2026-07-01')}" height="16" rx="5" fill="var(--blue)"/>
        <text x="${X('2026-06-09')}" y="46" font-size="10.5" fill="var(--ink)">6.9 출시</text><text x="${(X('2026-06-12') + X('2026-07-01')) / 2}" y="26" text-anchor="middle" font-size="10" fill="var(--ink2)">수출 통제로 중단 19일</text><text x="${X('2026-06-12')}" y="62" font-size="10.5" fill="var(--ink2)">6.12 중단</text><text x="${X('2026-07-01')}" y="46" font-size="10.5" fill="var(--ink)">7.1 재배포</text>`; };
    api.ro(cv, paint);
    paint(); lg(); price(); av();
  };
  SP['2026-06'].title = '위험한 질문만 다른 길로: Fable 5의 라우팅';
  SP['2026-06'].note = 'Anthropic 발표와 보도 · 예시 요청과 전환 여부는 단순화한 예시';

  /* ======================================================================
     2026-09 · GPT-6 Astra (Axios, Al Jazeera, 9to5Google 2026-09-03; ARC Prize blog): FrontierMath T4 98, ARC-AGI-3 99.9 custom
     harness vs 62.7 standard (ARC Prize), ExploitBench 100 — company claims; Walsh quote; Sanders bill; Gemini 4 Argon 9-30
     (month data). The saturation demo with four made-up models is 단순화한 예시.
     ====================================================================== */
  SP['2026-09'] = function (el, x, api) {
    style(); const esc = api.esc;
    const AB = [['가', 5.2], ['나', 6.4], ['다', 7.6], ['라', 9.2]];
    let md = 1, shown = 99.9, from = 99.9, tt = 1, dif = 2;
    const q = x.quote || {};
    el.innerHTML = `<div class="hgk">
      <div class="hgk-two"><div class="hgk-p"><svg class="hgk-svg" viewBox="0 0 300 170" data-gg role="img"></svg></div>
        <div class="hgk-col"><div class="hgk-p"><h4>같은 모델, 같은 시험 ARC-AGI-3</h4>${seg('md', '푸는 방식', [['0', '표준 방식'], ['1', '회사 쪽 맞춤 실행']], '1')}</div>
          <div class="hgk-p" aria-live="polite"><p data-gm></p></div></div></div>
      <div class="hgk-two"><div class="hgk-col"><div class="hgk-p"><h4>시험이 너무 쉬우면 차이가 안 보여요 ${EX}</h4>
          <div class="hgk-sl"><label for="hgk-as-d">시험 난이도 <span data-dv></span></label><input id="hgk-as-d" type="range" min="0" max="12" step="0.5" value="2" data-d></div>
          <div class="hgk-bars" data-sat style="margin-top:8px" aria-live="polite"></div><p class="small" style="margin:8px 0 0" data-sm></p></div></div>
        <div class="hgk-col"><div class="hgk-p"><h4>발표된 점수</h4><div class="hgk-list">
            <div class="hgk-row"><span>FrontierMath Tier 4 · 98%</span><span class="hgk-v">회사 발표</span></div>
            <div class="hgk-row"><span>ARC-AGI-3 · 99.9% (표준 62.7%)</span><span class="hgk-v ok">ARC Prize 확인</span></div>
            <div class="hgk-row"><span>ExploitBench · 100%</span><span class="hgk-v">회사 발표</span></div></div></div>
          ${q.text ? `<div class="hgk-card"><span class="small">${esc(q.who || '')}</span><b>“${esc(q.text)}”</b><p style="margin:0;font-size:14.5px;color:var(--ink2)">인공지능의 지능은 오늘날에도 여전히 들쭉날쭉하다 (번역)</p></div>` : ''}</div></div>
      <div class="hgk-stats"><div><b>“AGI 시대”</b><span>브록먼 사장의 말 (공식 선언 아님)</span></div><div><b>같은 날</b><span>첨단 AI 개발 중단 법안 발의</span></div><div><b>9월 30일</b><span>구글 Gemini 4 Argon 공개</span></div></div>
      <p class="hgk-src">점수와 발언: Axios·Al Jazeera·9to5Google(2026-09-03~04), ARC-AGI-3 표준 방식 62.7%와 맞춤 실행 최고 99.9%: ARC Prize. FrontierMath·ExploitBench는 OpenAI 자체 발표예요. ‘가·나·다·라’ 모델과 난이도 막대는 포화(천장 효과)를 보여 주는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const gauge = () => { const v = shown, a = Math.PI * (1 - v / 100), cx = 150, cy = 130, r = 100;
      const arc = (a0, a1) => `M${cx + r * Math.cos(a0)} ${cy - r * Math.sin(a0)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy - r * Math.sin(a1)}`;
      $('[data-gg]').innerHTML = `<path d="${arc(Math.PI, 0.0001)}" stroke="var(--bg3)" stroke-width="18" fill="none" stroke-linecap="round"/><path d="${arc(Math.PI, Math.max(0.0001, a))}" stroke="${md ? 'var(--blue)' : 'var(--ink2)'}" stroke-width="18" fill="none" stroke-linecap="round"/>
        <text x="${cx}" y="${cy - 24}" text-anchor="middle" font-size="34" font-weight="700" fill="var(--ink)">${ko(v, 1)}%</text><text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="12" fill="var(--ink2)">${md ? '맞춤 실행 방식 최고치' : '표준 방식'}</text><text x="${cx - r}" y="${cy + 26}" text-anchor="middle" font-size="10" fill="var(--ink2)">0</text><text x="${cx + r}" y="${cy + 26}" text-anchor="middle" font-size="10" fill="var(--ink2)">100</text>`;
      $('[data-gg]').setAttribute('aria-label', `ARC-AGI-3 ${md ? '맞춤 실행' : '표준'} 방식 ${md ? 99.9 : 62.7}%`);
      $('[data-gm]').textContent = md ? '회사 쪽 실행 방식으로는 거의 만점이었어요. 시험을 운영하는 ARC Prize가 직접 확인한 수치예요.' : '같은 모델이 표준 방식으로는 62.7%였어요. 점수는 모델만이 아니라 ‘어떻게 풀게 했나’에 크게 좌우돼요. 숫자를 볼 때는 측정 방식을 함께 봐야 해요.'; };
    const sat = () => { const S = AB.map(([n, a]) => ({ n: `모델 ${n}`, v: 100 / (1 + Math.exp(-(a - dif) * 1.1)) })), sp = S[3].v - S[0].v;
      $('[data-dv]').textContent = dif <= 3 ? '쉬움' : dif <= 7 ? '보통' : '어려움'; $('[data-d]').setAttribute('aria-valuetext', $('[data-dv]').textContent);
      $('[data-sat]').innerHTML = bars(S.map((s, i) => ({ ...s, hi: i === 3 })), 100, v => ko(v, 1) + '%');
      $('[data-sm]').textContent = sp < 8 ? `네 모델의 점수 차가 ${ko(sp, 1)}%p뿐이에요. 실력이 달라도 다들 만점 근처라 가를 수 없어요. 그래서 새 시험이 계속 필요해요.` : `점수 차가 ${ko(sp, 0)}%p로 벌어졌어요. 어려운 시험이어야 실력 차이가 보여요.`; };
    const tk = ticker(el, api, dt => { tt = Math.min(1, tt + dt * 1.6); shown = from + ((md ? 99.9 : 62.7) - from) * ease(tt); gauge(); if (tt >= 1) return false; });
    onSeg(el, 'md', v => { md = +v; from = shown; tt = 0; if (still()) { tt = 1; shown = md ? 99.9 : 62.7; gauge(); return; } tk.start(); });
    $('[data-d]').addEventListener('input', e => { dif = +e.target.value; sat(); });
    gauge(); sat();
  };
  SP['2026-09'].title = '99.9%와 62.7%: 점수는 푸는 방식에 달렸다';
  SP['2026-09'].note = 'OpenAI 발표·ARC Prize 확인 수치 · 가상 모델의 난이도 막대는 단순화한 예시';
})();
