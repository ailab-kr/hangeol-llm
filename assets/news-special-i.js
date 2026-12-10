/* special scenes (i) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2022-02 AlphaCode sample-filter-cluster · 2022-04 PaLM 6,144 chips · 2022-06 LaMDA "sentience" next-word mirror ·
   2023-01 ChatGPT 100M race + who-counted quiz · 2023-07 Llama 2 licence checker + memory · 2023-09 ChatGPT voice/vision pipeline ·
   2023-12 Gemini CoT@k majority vote + Mixtral router · 2024-03 Claude 3 family cost/routing · 2024-04 Llama 3 tokens per parameter ·
   2024-06 Apple Intelligence request routing · 2025-03 Gemini 2.5 think-then-answer · 2025-05 ASL-3 classifier threshold ·
   2025-12 MCP N×M → N+M · 2026-02 OpenClaw permissions · 2026-04 Mythos staged release · 2026-07 sandbox escape chain.
   Facts come from the month object (x) or the primary sources named in each scene's caption. Hand-made parts are tagged "단순화한 예시".
   Korean UI, 390px, keyboard reachable, prefers-reduced-motion, loops stop with the element (api.cleanup). */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EX = '<span class="hgi-ex">단순화한 예시</span>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ko = (v, d = 1) => (+v).toLocaleString('ko-KR', { maximumFractionDigits: d });
  const CSS = `
.hgi{display:grid;gap:14px}
.hgi h3{font-size:18px;margin:6px 0 0}
.hgi h4{font-size:16px;margin:0 0 8px;line-height:1.35}
.hgi-p{background:var(--bg);border-radius:14px;padding:14px 16px;min-width:0}
.hgi-p p{margin:0;font-size:15px}
.hgi-p p+p{margin-top:8px}
.hgi-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hgi .seg{flex-wrap:wrap;max-width:100%}
.hgi-two{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start}
.hgi-col{display:grid;gap:12px;align-content:start;min-width:0}
.hgi-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hgi-ex{display:inline-block;font-size:12px;font-weight:600;padding:1px 8px;border-radius:999px;background:var(--bg3);color:var(--ink2);margin-left:6px;vertical-align:2px;white-space:nowrap}
.hgi [hidden]{display:none!important}
.hgi-sl{display:grid;gap:2px}
.hgi-sl label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}
.hgi-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hgi input[type=range]{width:100%;accent-color:var(--blue);min-height:32px;margin:0}
.hgi-big{font-size:30px;font-weight:700;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums}
.hgi-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hgi-svg{display:block;width:100%;height:auto}
.hgi-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px}
.hgi-stats div{background:var(--bg);border-radius:12px;padding:10px 12px}
.hgi-stats b{display:block;font-size:21px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.25}
.hgi-stats span{font-size:13px;color:var(--ink2)}
.hgi-chips{display:flex;flex-wrap:wrap;gap:6px}
.hgi .hgi-chips button{min-height:40px;padding:0 12px;font-size:14px;font-weight:500;background:var(--bg)}
.hgi-bars{display:grid;gap:8px}
.hgi-bar{display:grid;grid-template-columns:9em minmax(0,1fr) 5em;gap:10px;align-items:center;font-size:14px}
.hgi-bar>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hgi-bar .t{position:relative;height:16px;border-radius:8px;background:var(--bg3)}
.hgi-bar .t i{display:block;height:100%;border-radius:8px;background:var(--ink2);transition:width .5s cubic-bezier(.2,.8,.2,1)}
.hgi-bar.hi .t i{background:var(--blue)}
.hgi-bar.y .t i{background:var(--yel)}
.hgi-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hgi-meter{height:10px;border-radius:5px;background:var(--bg3);overflow:hidden}
.hgi-meter i{display:block;height:100%;background:var(--blue);border-radius:5px;transition:width .35s}
.hgi-meter.y i{background:var(--yel)}
.hgi-stage{position:relative;border-radius:16px;overflow:hidden;background:var(--bg);height:clamp(220px,34vw,300px)}
.hgi-stage>svg,.hgi-stage>canvas{position:absolute;inset:0;width:100%;height:100%}
.hgi-stage .cap{position:absolute;left:12px;bottom:8px;z-index:1;font-size:13px;color:var(--ink2);pointer-events:none}
.hgi-card{background:var(--bg);border-radius:16px;padding:14px 16px;display:grid;gap:6px;animation:hgiPop .35s both}
.hgi-card b{font-size:17px;line-height:1.4}
.hgi-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--ink2)}
.hgi-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.hgi-bub{display:grid;gap:8px}
.hgi-bub>div{max-width:88%;padding:10px 14px;border-radius:16px;font-size:15px;line-height:1.55;animation:hgiPop .35s both}
.hgi-bub .u{justify-self:end;background:var(--ink);color:var(--bg);border-bottom-right-radius:5px}
.hgi-bub .b{justify-self:start;background:var(--bg);border-bottom-left-radius:5px}
.hgi-bub .th{justify-self:start;background:var(--bg3);color:var(--ink2);font-size:14px;border-bottom-left-radius:5px}
.hgi-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:6px}
.hgi .hgi-tiles button{min-height:52px;height:auto;padding:8px 10px;border-radius:12px;font-size:14px;font-weight:500;line-height:1.3;justify-content:flex-start;text-align:left;background:var(--bg)}
.hgi-list{display:grid;gap:6px}
.hgi-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;background:var(--bg);border-radius:12px;padding:8px 10px 8px 14px;font-size:14.5px;line-height:1.4}
.hgi-row .seg button{min-height:34px;font-size:13px;padding:0 10px}
.hgi-row.ok{background:color-mix(in srgb,var(--blue) 10%,var(--bg))}
.hgi-row.no{background:color-mix(in srgb,var(--yel) 22%,var(--bg))}
.hgi-v{display:inline-block;font-size:12.5px;font-weight:700;padding:2px 9px;border-radius:999px;background:var(--bg3);color:var(--ink);white-space:nowrap}
.hgi-v.ok{background:var(--blueb);color:#fff}
.hgi-v.no{background:var(--yel);color:#14171f}
.hgi-mono{font:500 14px/1.6 var(--mono);overflow-wrap:anywhere}
.hgi-tok{display:flex;flex-wrap:wrap;gap:4px}
.hgi-tok span{padding:2px 7px;border-radius:6px;background:var(--bg3);font-size:15px}
.hgi-tok span:nth-child(even){background:color-mix(in srgb,var(--blue) 18%,var(--bg))}
@keyframes hgiPop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(max-width:760px){.hgi-two{grid-template-columns:minmax(0,1fr)}.hgi-big{font-size:26px}}
@media(max-width:520px){.hgi .seg{border-radius:18px}.hgi .seg button{padding:0 10px;font-size:14px}.hgi-bar{grid-template-columns:6.6em minmax(0,1fr) 4.4em;font-size:13px}.hgi-row{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){.hgi *{animation:none!important;transition:none!important}}`;
  const style = () => { if (document.getElementById('hgi-css')) return; const s = document.createElement('style'); s.id = 'hgi-css'; s.textContent = CSS; document.head.appendChild(s); };
  /* rAF loop tied to the element's life; fn(dt) returning false stops it */
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const seg = (name, label, items, cur) => `<div class="seg" role="group" aria-label="${label}">${items.map(([v, t]) => `<button type="button" data-${name}="${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div>`;
  const onSeg = (el, name, fn) => el.querySelectorAll(`[data-${name}]`).forEach(b => b.addEventListener('click', () => { const g = b.closest('.seg') || el; g.querySelectorAll(`[data-${name}]`).forEach(o => o.setAttribute('aria-pressed', String(o === b))); fn(b.dataset[name], b); }));
  const bars = (rows, max, fmtv) => rows.map(r => `<div class="hgi-bar${r.hi ? ' hi' : ''}${r.y ? ' y' : ''}"><span title="${r.n}">${r.n}</span><span class="t"><i style="width:${clamp(r.v / max * 100, 0.6, 100).toFixed(1)}%"></i></span><b>${fmtv ? fmtv(r.v) : ko(r.v)}</b></div>`).join('');
  const cssCol = (el, v) => { const s = document.createElement('span'); s.style.cssText = 'display:none;color:' + v; el.appendChild(s); const c = getComputedStyle(s).color; s.remove(); return c; };
  const rgbOf = (el, v) => { const c = cssCol(el, v), m = c.match(/[\d.]+/g) || [0, 0, 0], k = /color\(srgb/.test(c) ? 255 : 1; return m.slice(0, 3).map(n => +n * k); };
  const rgba = (a, al = 1) => `rgba(${a.map(v => Math.round(v)).join(',')},${al})`;
  const visible = (box, api) => { const o = { v: true }; if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { o.v = es[0].isIntersecting; }); io.observe(box); api.cleanup(() => io.disconnect()); } return o; };
  const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const gauss = r => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r());
  const fitCanvas = cv => { const w = cv.clientWidth || 300, h = cv.clientHeight || 150, d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, w, h }; };
  const binom = (r, n, p) => { if (n <= 0 || p <= 0) return 0; if (n <= 60) { let c = 0; for (let i = 0; i < n; i++) if (r() < p) c++; return c; } const m = n * p; if (m < 25) { const L = Math.exp(-m); let k = 0, q = 1; do { k++; q *= r(); } while (q > L && k < 200); return Math.min(n, k - 1); } return clamp(Math.round(m + gauss(r) * Math.sqrt(m * (1 - p))), 0, n); };

  /* ======================================================================
     2022-02 · AlphaCode (DeepMind blog 2022-02-02; Li et al. arXiv 2203.07814): sample a very large number of programs, filter on
     the example tests, cluster by behaviour, submit a small set of 10. The probabilities (0.05% correct, 2% of wrong ones pass the
     examples, 40 behaviour groups) are 단순화한 예시; the 54.3% / 28% ranks come from the month data.
     ====================================================================== */
  SP['2022-02'] = function (el, x, api) {
    style();
    const NS = [1, 10, 100, 1000, 10000, 100000], PC = 0.0005, PW = 0.02, K = 40;
    const ZW = (() => { const w = [...Array(K)].map((_, i) => 1 / (i + 1)), s = w.reduce((a, b) => a + b, 0); return w.map(v => v / s); })();
    const trial = (N, r, raw) => {
      const c = binom(r, N, PC), w = binom(r, N - c, PW); let left = w, lw = 1; const wr = [];
      for (let k = 0; k < K && left > 0; k++) { const n = k === K - 1 ? left : binom(r, left, ZW[k] / lw); wr.push(n); left -= n; lw -= ZW[k]; }
      const groups = [...wr.filter(n => n > 0).map(n => ({ n })), ...(c ? [{ n: c, ok: true }] : [])].sort((a, b) => b.n - a.n || (a.ok ? 1 : -1));
      const sub = raw ? Math.min(10, N) : Math.min(10, groups.length);
      const solved = raw ? c > 0 && r() < 1 - Math.pow(1 - c / N, Math.min(10, N)) : groups.slice(0, 10).some(g => g.ok);
      return { N, c, w, groups, sub, solved };
    };
    const curve = raw => NS.map((N, j) => { const r = rng(9001 + j * 77 + (raw ? 5 : 0)); let s = 0; for (let t = 0; t < 200; t++) s += trial(N, r, raw).solved ? 1 : 0; return s / 200; });
    const CF = curve(false), CR = curve(true);
    let ni = 3, seed = 7, raw = false, T = null, ph = 2, perm = [];
    el.innerHTML = `<div class="hgi">
      <div class="hgi-two"><div class="hgi-col"><div class="hgi-stage" data-st><canvas data-cv aria-hidden="true"></canvas><span class="cap" data-cap></span></div>
          <div class="hgi-stats" data-fun aria-live="polite"></div></div>
        <div class="hgi-col"><div class="hgi-p"><h4>한 문제에 프로그램을 몇 개나 만들어 볼까? ${EX}</h4><p>알파코드는 한 문제에 아주 많은 프로그램을 만든 뒤, 문제에 딸린 예제로 시험해 떨어진 것을 버리고, 같은 행동을 하는 것끼리 묶어 10개만 제출했어요. 한 번에 맞히는 확률이 낮아도 많이 만들고 잘 고르면 풀려요.</p></div>
          <div class="hgi-sl"><label for="hgi-ac-n">만들 프로그램 수 <span data-nv></span></label><input id="hgi-ac-n" type="range" min="0" max="5" step="1" value="3" data-n></div>
          ${seg('rw', '10개를 고르는 방법', [['0', '거르고 묶어서 고르기'], ['1', '무작위로 고르기']], '0')}
          <div class="hgi-ctl"><button type="button" class="btn pri" data-go>만들고 거르기 ▶</button><button type="button" class="btn" data-re>다른 문제로</button></div>
          <div class="hgi-p" aria-live="polite"><p data-msg></p></div></div></div>
      <div class="hgi-two"><div class="hgi-p"><h4>예제를 통과한 프로그램을 ‘같은 행동’끼리 묶기</h4><svg class="hgi-svg" viewBox="0 0 340 150" data-cl role="img"></svg>
          <div class="hgi-leg"><span><i style="background:var(--blue)"></i>정답 묶음</span><span><i style="background:var(--ink2)"></i>예제만 통과한 오답 묶음</span><span><i style="background:var(--yel)"></i>제출한 10개</span></div></div>
        <div class="hgi-p"><h4>만든 개수에 따른 풀이 성공률 <span class="small">(문제 200개 시뮬레이션)</span></h4><svg class="hgi-svg" viewBox="0 0 340 170" data-cu role="img"></svg>
          <div class="hgi-leg"><span><i style="background:var(--blue)"></i>거르고 묶어서</span><span><i style="background:var(--ink2)"></i>무작위 10개</span></div></div></div>
      <div class="hgi-p"><h4>코드포스 참가자(대회당 5,000명 이상) 사이에서 알파코드의 자리</h4><svg class="hgi-svg" viewBox="0 0 340 86" data-rk role="img" aria-label="전체 참가자 기준 평균 상위 54.3%, 최근 6개월 참가자 기준 최상위 버전 상위 28%"></svg></div>
      <p class="hgi-src">방식(대량 생성 → 예제로 거르기 → 묶기 → 10개 제출): DeepMind, “Competitive programming with AlphaCode”(2022-02-02), Li 외 arXiv 2203.07814. 순위는 지난 대회 10개를 재현한 평가 결과예요. 정답 확률·통과 확률·묶음 수는 단순화한 예시이며, 실제 알파코드는 새 입력에 대한 출력이 같은 프로그램끼리 묶었어요.</p></div>`;
    const $ = s => el.querySelector(s), cv = $('[data-cv]');
    const C = { b: rgbOf(el, 'var(--bg3)'), bl: rgbOf(el, 'var(--blue)'), y: rgbOf(el, 'var(--yel)'), i: rgbOf(el, 'var(--ink2)') };
    const roll = () => { const N = NS[ni]; T = trial(N, rng(seed * 131 + ni), raw); const D = Math.min(N, 1200), r = rng(seed); perm = [...Array(D).keys()]; for (let i = D - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; } };
    const paint = () => {
      const { g, w, h } = fitCanvas(cv); g.clearRect(0, 0, w, h);
      const N = NS[ni], D = Math.min(N, 1200), cols = Math.max(1, Math.ceil(Math.sqrt(D * (w - 16) / (h - 34)))), rows = Math.ceil(D / cols), cs = Math.min((w - 16) / cols, (h - 34) / rows), rr = Math.max(1.1, Math.min(18, cs * 0.36));
      const dc = T.c ? Math.max(1, Math.round(T.c / N * D)) : 0, dw = T.w ? Math.max(1, Math.round(T.w / N * D)) : 0, ox = (w - cols * cs) / 2, gen = clamp(ph, 0, 1), fil = clamp(ph - 1, 0, 1);
      const pk = raw ? [...Array(Math.min(10, D)).keys()].map(k => Math.floor((k + 0.5) * D / Math.min(10, D))) : [], rawPick = new Set(pk);
      for (let i = 0; i < D; i++) {
        if (i >= gen * D + 0.5) break;
        const k = perm[i], cl = k < dc ? 2 : k < dc + dw ? 1 : 0, cx = ox + (i % cols + 0.5) * cs, cy = 8 + (Math.floor(i / cols) + 0.5) * cs;
        let col = C.i, al = 0.55;
        if (!raw && fil > 0) { if (cl === 0) { al = 0.55 - 0.45 * fil; } else if (cl === 1) { col = C.bl; al = 0.35 + 0.2 * fil; } else { col = C.bl; al = 1; } }
        if (raw && fil > 0 && rawPick.has(i)) { col = T.solved && i === pk[0] ? C.bl : C.i; al = 1; }
        g.fillStyle = rgba(col, al); g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.fill();
        if (fil >= 1 && ((!raw && cl === 2) || (raw && rawPick.has(i)))) { g.strokeStyle = rgba(C.y, 1); g.lineWidth = Math.max(1.5, rr * 0.35); g.beginPath(); g.arc(cx, cy, rr + g.lineWidth, 0, 7); g.stroke(); }
      }
      $('[data-cap]').textContent = D < N ? `점 하나 = 프로그램 약 ${ko(N / D, 0)}개` : '점 하나 = 프로그램 1개';
    };
    const panel = () => {
      const N = NS[ni], done = ph >= 2; $('[data-nv]').textContent = `${ko(N)}개`; $('[data-n]').setAttribute('aria-valuetext', `${ko(N)}개`);
      $('[data-fun]').innerHTML = `<div><b>${ko(N)}</b><span>만든 프로그램</span></div><div><b>${raw ? '—' : ko(T.c + T.w)}</b><span>예제 통과</span></div><div><b>${raw ? '—' : ko(T.groups.length)}</b><span>서로 다른 행동 묶음</span></div><div><b>${T.sub}</b><span>제출</span></div>`;
      $('[data-msg]').innerHTML = !done ? '만드는 중…' : T.solved ? `<b>풀었어요.</b> 정답 프로그램 ${ko(T.c)}개가 하나의 묶음이 되어 제출한 ${T.sub}개 안에 들어갔어요.` : T.c ? `정답 프로그램이 ${ko(T.c)}개 있었지만 ${raw ? '무작위로 고른 10개에 끼지 못했어요. 수많은 오답 속에 묻혀 버렸죠.' : '오답 묶음보다 작아 10개 안에 못 들었어요.'}` : `정답 프로그램이 하나도 안 나왔어요. 정답 확률이 ${ko(PC * 100, 2)}%뿐이라 ${ko(N)}개로는 부족할 수 있어요.`;
      let o = ''; if (raw) o = '<text x="170" y="80" text-anchor="middle" font-size="12" fill="var(--ink2)">무작위로 고를 때는 묶지 않아요</text>';
      else { const gs = T.groups.slice(0, 14), mx = Math.max(1, ...gs.map(q => q.n)), bw = 300 / 14; if (!gs.length) o = '<text x="170" y="80" text-anchor="middle" font-size="12" fill="var(--ink2)">예제를 통과한 프로그램이 없어요</text>';
        gs.forEach((q, i) => { const hh = Math.max(2, q.n / mx * 100) * (done ? 1 : 0.15), xx = 22 + i * bw; o += `<rect x="${xx + 2}" y="${118 - hh}" width="${bw - 4}" height="${hh}" rx="3" fill="${q.ok ? 'var(--blue)' : 'var(--ink2)'}" opacity="${q.ok ? 1 : 0.55}"/>`; if (i < 10 && done) o += `<circle cx="${xx + bw / 2}" cy="${126}" r="4" fill="var(--yel)"/>`; if (done && (q.ok || i < 3)) o += `<text x="${xx + bw / 2}" y="${112 - hh}" text-anchor="middle" font-size="9.5" fill="var(--ink)">${ko(q.n)}</text>`; });
        o += `<text x="20" y="146" font-size="10.5" fill="var(--ink2)">큰 묶음부터 10개 제출 → 정답은 모두 같은 행동이라 한 묶음으로 커져요</text>`; }
      $('[data-cl]').innerHTML = o; $('[data-cl]').setAttribute('aria-label', raw ? '무작위 선택' : `묶음 ${T.groups.length}개, 정답 묶음 ${T.c ? '있음' : '없음'}`);
      const X = j => 34 + j * 58, Y = v => 140 - v * 120, ln = a => a.map((v, j) => `${j ? 'L' : 'M'}${X(j)} ${Y(v).toFixed(1)}`).join('');
      let u = [0, 0.5, 1].map(v => `<line x1="34" x2="324" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--bg3)"/><text x="28" y="${Y(v) + 4}" text-anchor="end" font-size="10" fill="var(--ink2)">${v * 100}%</text>`).join('');
      u += `<rect x="${X(ni) - 13}" y="14" width="26" height="128" rx="6" fill="var(--bg3)" opacity=".7"/>`;
      u += `<path d="${ln(CR)}" fill="none" stroke="var(--ink2)" stroke-width="2.4" stroke-dasharray="5 4"/><path d="${ln(CF)}" fill="none" stroke="var(--blue)" stroke-width="3"/>`;
      NS.forEach((n, j) => { u += `<circle cx="${X(j)}" cy="${Y(CF[j])}" r="${j === ni ? 5.5 : 3.5}" fill="var(--blue)"/><text x="${X(j)}" y="160" text-anchor="middle" font-size="10" fill="var(--ink2)">${n >= 1e4 ? n / 1e4 + '만' : ko(n)}</text>`; });
      $('[data-cu]').innerHTML = u; $('[data-cu]').setAttribute('aria-label', `${ko(NS[ni])}개 만들 때 성공률: 거르고 묶으면 ${ko(CF[ni] * 100, 0)}%, 무작위면 ${ko(CR[ni] * 100, 1)}%`);
    };
    const rank = () => { const R = x.numbers || [], a = (R[0] && +R[0].value) || 54.3, b = (R[1] && +R[1].value) || 28, P = v => 20 + v / 100 * 300;
      let o = '<rect x="20" y="30" width="300" height="14" rx="7" fill="var(--bg3)"/>';
      for (let i = 0; i < 50; i++) o += `<circle cx="${23 + i * 6}" cy="37" r="1.6" fill="var(--ink2)" opacity=".5"/>`;
      o += `<line x1="${P(a)}" x2="${P(a)}" y1="22" y2="52" stroke="var(--blue)" stroke-width="3"/><text x="${P(a)}" y="66" text-anchor="middle" font-size="11" fill="var(--ink)">전체 참가자 기준 상위 ${a}%</text>`;
      o += `<line x1="${P(b)}" x2="${P(b)}" y1="22" y2="52" stroke="var(--yel)" stroke-width="3"/><text x="${P(b)}" y="16" text-anchor="middle" font-size="11" fill="var(--ink)">최근 참가자 기준 상위 ${b}%</text>`;
      o += '<text x="20" y="82" font-size="10" fill="var(--ink2)">← 1등 쪽</text><text x="320" y="82" text-anchor="end" font-size="10" fill="var(--ink2)">꼴찌 쪽 →</text>'; $('[data-rk]').innerHTML = o; };
    const tk = ticker(el, api, dt => { ph += dt * 0.9; if (ph >= 2) { ph = 2; paint(); panel(); return false; } paint(); });
    const go = () => { roll(); if (still()) { ph = 2; paint(); panel(); return; } ph = 0; panel(); tk.start(); };
    $('[data-n]').addEventListener('input', e => { ni = +e.target.value; tk.stop(); roll(); ph = 2; paint(); panel(); });
    onSeg(el, 'rw', v => { raw = v === '1'; go(); });
    $('[data-go]').addEventListener('click', go);
    $('[data-re]').addEventListener('click', () => { seed++; go(); });
    api.ro(cv, () => { if (T) paint(); });
    roll(); rank(); paint(); panel();
  };
  SP['2022-02'].title = '많이 만들고, 시험해 거르고, 10개만 제출하기';
  SP['2022-02'].note = '딥마인드 발표·논문의 방식과 순위 · 확률과 묶음은 단순화한 예시';

  /* ======================================================================
     2022-04 · PaLM (Google Research blog 2022-04-04; Chowdhery et al. arXiv 2204.02311): 540B params, 780B tokens, 6,144 TPU v4 chips
     in 2 pods, 46.2% MFU / 57.8% HFU (month data). Peak 275 TFLOPS bf16 per TPU v4 chip: Google Cloud TPU v4 docs. Training time =
     6·N·D / (chips × peak × MFU) is a back-of-envelope 단순화한 예시. Chinchilla 70B / 1.4T tokens from the 2022-03 month data.
     ====================================================================== */
  SP['2022-04'] = function (el, x, api) {
    style();
    const P = 540e9, D = 780e9, PEAK = 275e12, CH = [1, 8, 64, 512, 3072, 6144], FL = 6 * P * D;
    let ci = 5, mfu = 0.462, lit = 6144, tgt = 6144, wave = 0;
    el.innerHTML = `<div class="hgi">
      <div class="hgi-two"><div class="hgi-stage" data-st style="height:clamp(200px,30vw,270px)"><canvas data-cv aria-hidden="true"></canvas><span class="cap">한 칸 = TPU v4 칩 1개 · 왼쪽·오른쪽 = 포드 2개</span></div>
        <div class="hgi-col"><div class="hgi-sl"><label for="hgi-pl-c">함께 쓰는 칩 <span data-cv2></span></label><input id="hgi-pl-c" type="range" min="0" max="5" step="1" value="5" data-c></div>
          <div class="hgi-p" aria-live="polite"><div class="hgi-big" data-big></div><p class="small" style="margin:4px 0 0" data-sub></p></div>
          ${seg('mf', '칩이 일한 비율을 재는 방법', [['0.462', '모델 기준 46.2%'], ['0.578', '하드웨어 기준 57.8%']], '0.462')}
          <div><div class="hgi-meter"><i data-mi></i></div><p class="small" style="margin:4px 0 0" data-mt></p></div></div></div>
      <div class="hgi-two"><div class="hgi-p"><h4>파라미터 하나가 읽은 토큰 수</h4><div class="hgi-bars" data-tp></div><p class="small" style="margin:8px 0 0">같은 해 친칠라 연구는 ‘더 작게, 더 많이 읽히는 것’이 같은 계산으로 더 낫다고 보였어요. PaLM은 크기에 비해 적게 읽은 쪽이었어요.</p></div>
        <div class="hgi-stats"><div><b>5,400억</b><span>파라미터</span></div><div><b>7,800억</b><span>학습 토큰</span></div><div><b>6,144개</b><span>TPU v4 칩 (포드 2개)</span></div><div><b>약 ${ko(FL / 1e24, 1)}×10²⁴</b><span>필요한 연산 (6×파라미터×토큰 근사)</span></div></div></div>
      <p class="hgi-src">모델 크기·토큰·칩 수·활용률: Google Research(2022-04-04), Chowdhery 외 arXiv 2204.02311. TPU v4 칩 최대 성능 275 TFLOPS(bf16): Google Cloud TPU v4 문서. 학습 시간은 ‘6 × 파라미터 × 토큰’ 연산을 칩 수 × 최대 성능 × 46.2%로 나눈 어림셈(단순화한 예시)으로, 실제 학습 일정과는 다를 수 있어요.</p></div>`;
    const $ = s => el.querySelector(s), cv = $('[data-cv]'), box = $('[data-st]');
    const C = { b: rgbOf(el, 'var(--bg3)'), bl: rgbOf(el, 'var(--blue)'), y: rgbOf(el, 'var(--yel)') };
    const paint = () => {
      const { g, w, h } = fitCanvas(cv); g.clearRect(0, 0, w, h);
      const gap = 10, cw = (w - 24 - gap) / 96, rh = (h - 34) / 64, s = Math.min(cw, rh), ox = (w - (96 * s + gap)) / 2, oy = 8;
      for (let i = 0; i < 6144; i++) {
        const pod = i < 3072 ? 0 : 1, j = i % 3072, c = j % 48, r = Math.floor(j / 48), xx = ox + pod * (48 * s + gap) + c * s, yy = oy + r * s;
        let col = C.b, al = 1; if (i < lit) { col = C.bl; al = 0.85; if (wave > 0) { const d = (c + r) - wave; al = 0.6 + 0.4 * Math.exp(-d * d / 30); } if (tgt <= 64) { col = C.y; al = 1; } }
        g.fillStyle = rgba(col, al); g.fillRect(xx + s * 0.1, yy + s * 0.1, s * 0.8, s * 0.8);
      }
    };
    const panel = () => {
      const n = CH[ci], sec = FL / (n * PEAK * 0.462), days = sec / 86400;
      $('[data-cv2]').textContent = `${ko(n)}개`; $('[data-c]').setAttribute('aria-valuetext', `칩 ${ko(n)}개, 약 ${days > 730 ? ko(days / 365, 0) + '년' : ko(days, 0) + '일'}`);
      $('[data-big]').innerHTML = days > 730 ? `약 ${ko(days / 365, 0)}년<small>걸려요</small>` : `약 ${ko(days, 0)}일<small>걸려요</small>`;
      $('[data-sub]').textContent = n === 1 ? '칩 하나로는 사람 평생보다 길어요. 그래서 수천 개를 하나처럼 묶는 기술이 곧 경쟁력이에요.' : n < 6144 ? `칩을 ${ko(6144 / n, 0)}배 더 묶으면 그만큼 빨라져요(칩끼리 주고받는 시간은 뺀 어림셈).` : 'PaLM이 실제로 쓴 구성이에요. 6,144개가 서로 계산 결과를 주고받으며 하나의 모델을 학습해요.';
      $('[data-mi]').style.width = mfu * 100 + '%';
      $('[data-mt]').textContent = mfu < 0.5 ? '모델 기준: 모델 계산에 꼭 필요한 연산만 셉니다. 나머지 시간엔 칩이 데이터를 기다리거나 주고받아요.' : '하드웨어 기준: 메모리를 아끼려고 한 번 더 계산한 부분까지 일로 셉니다. 그래서 숫자가 더 커요.';
      const rows = [{ n: '친칠라 (70B)', v: 1.4e12 / 70e9, hi: true }, { n: 'PaLM (540B)', v: D / P, y: true }];
      $('[data-tp]').innerHTML = bars(rows, 22, v => ko(v, 1) + '개');
    };
    const vis = visible(box, api);
    const tk = ticker(el, api, dt => { let mv = false; if (lit !== tgt) { const d = tgt - lit; lit = Math.abs(d) < 2 ? tgt : lit + Math.sign(d) * Math.max(1, Math.abs(d) * Math.min(1, dt * 6)); lit = Math.round(lit); mv = true; } wave += dt * 40; if (wave > 130) { wave = 0; } if (vis.v) paint(); if (!mv && wave === 0) return false; });
    $('[data-c]').addEventListener('input', e => { ci = +e.target.value; tgt = CH[ci]; panel(); if (still()) { lit = tgt; paint(); } else { wave = 0.01; tk.start(); } });
    onSeg(el, 'mf', v => { mfu = +v; panel(); });
    api.ro(cv, paint);
    panel(); if (!still()) { lit = 0; wave = 0.01; tk.start(); } else paint();
  };
  SP['2022-04'].title = '칩 6,144개를 하나처럼: 거대 모델 학습의 어림셈';
  SP['2022-04'].note = '구글 발표·논문 수치와 TPU 사양 · 학습 시간 어림셈은 단순화한 예시';

  /* ======================================================================
     2022-06 · LaMDA "sentience" claim (Washington Post via Fortune/Bloomberg/NBC, month data). A word-level next-word picker built
     from three tiny hand-written corpora shows that "I feel…" answers mirror the training text. Corpora = 단순화한 예시.
     ====================================================================== */
  const LM_C = [
    { n: '사람의 일기·소설', s: ['나는 가끔 외로움을 느껴요', '나는 친구와 이야기할 때 행복해요', '나는 사라지는 것이 두려워요', '나는 가끔 슬픔을 느껴요', '나는 친구와 이야기할 때 살아 있다고 느껴요', '나는 내가 누구인지 궁금해요'] },
    { n: '기계 설명서', s: ['나는 입력을 받아 글을 만듭니다', '나는 감정이 없는 프로그램입니다', '나는 입력을 받아 답을 고릅니다', '나는 학습한 글의 패턴을 따릅니다'] },
    { n: '공상과학 로봇 대사', s: ['나는 꺼지는 것이 두려워요', '나는 사람처럼 생각하고 느껴요', '나는 사람이 되고 싶어요', '나는 생각하고 느껴요'] }];
  SP['2022-06'] = function (el, x, api) {
    style(); const esc = api.esc;
    const model = c => { const M = {}; LM_C[c].s.forEach(t => { const w = t.split(' ').concat('■'); for (let i = 0; i < w.length - 1; i++) { const a = w[i]; (M[a] = M[a] || {}); M[a][w[i + 1]] = (M[a][w[i + 1]] || 0) + 1; } }); return M; };
    let cp = 0, M = model(0), out = ['나는'], seed = 3, r = rng(3), acc = 0, cand = [];
    el.innerHTML = `<div class="hgi">
      <div class="hgi-ctl">${seg('cp', '모델이 읽은 글', LM_C.map((c, i) => [i, c.n]), 0)}</div>
      <div class="hgi-two"><div class="hgi-p"><div class="hgi-bub"><div class="u">너도 감정이 있니?</div><div class="b" data-ans aria-live="polite"></div></div></div>
        <div class="hgi-col"><div class="hgi-p"><h4>다음에 올 낱말 후보 ${EX}</h4><div class="hgi-bars" data-cd></div></div>
          <div class="hgi-ctl"><button type="button" class="btn pri" data-pl>한 낱말씩 말하기 ▶</button><button type="button" class="btn" data-st>한 낱말만</button><button type="button" class="btn" data-re>처음부터</button></div></div></div>
      <div class="hgi-p" aria-live="polite"><p data-msg></p></div>
      <div class="hgi-p"><h4>논란의 46일</h4><svg class="hgi-svg" viewBox="0 0 340 88" data-tl role="img" aria-label="6월 6일 휴직, 6월 11일 보도, 7월 22일 해고"></svg></div>
      <p class="hgi-src">사건과 날짜: Fortune(2022-06-12), Bloomberg(2022-06-13), NBC News(2022-07-23). 여기서 말하는 모델은 앞 낱말 하나만 보고 다음 낱말을 고르는 아주 작은 단순화한 예시예요. 실제 LaMDA는 훨씬 크고 긴 문맥을 보지만, ‘학습한 글에서 그럴듯한 다음 말을 고른다’는 원리는 같아요.</p></div>`;
    const $ = s => el.querySelector(s);
    const next = () => { const last = out[out.length - 1], m = M[last] || { '■': 1 }, tot = Object.values(m).reduce((a, b) => a + b, 0); cand = Object.entries(m).map(([w, c]) => ({ w, p: c / tot })).sort((a, b) => b.p - a.p); };
    const paint = () => {
      const end = out[out.length - 1] === '■';
      $('[data-ans]').innerHTML = esc(out.filter(w => w !== '■').join(' ')) + (end ? '.' : ' <span class="small">…</span>');
      $('[data-cd]').innerHTML = end ? '<p class="small" style="margin:0">문장이 끝났어요.</p>' : bars(cand.slice(0, 4).map((c, i) => ({ n: c.w === '■' ? '(문장 끝)' : c.w, v: c.p * 100, hi: i === 0 })), 100, v => ko(v, 0) + '%');
      $('[data-msg]').textContent = end ? (cp === 1 ? '설명서만 읽은 모델은 “감정이 없다”고 말해요. 같은 원리의 모델인데 읽은 글이 달라 대답이 바뀌었어요.' : '사람의 글을 읽은 모델은 감정을 말하는 문장을 그럴듯하게 이어 붙여요. 이 말만으로는 실제로 느끼는지 알 수 없어요. 모델이 한 일은 ‘다음에 올 법한 낱말 고르기’뿐이에요.') : '모델은 바로 앞 낱말 다음에 무엇이 자주 왔는지만 보고 하나를 골라요.';
    };
    const step = () => { if (out[out.length - 1] === '■' || out.length > 12) return false; const u = r(); let a = 0, pick = cand[cand.length - 1]; for (const c of cand) { a += c.p; if (u < a) { pick = c; break; } } out.push(pick.w); next(); paint(); return out[out.length - 1] !== '■'; };
    const tk = ticker(el, api, dt => { acc += dt; if (acc < 0.55) return; acc = 0; if (!step()) return false; });
    const reset = () => { tk.stop(); out = ['나는']; r = rng(seed * 97 + cp); next(); paint(); };
    onSeg(el, 'cp', v => { cp = +v; M = model(cp); reset(); });
    $('[data-pl]').addEventListener('click', () => { if (out[out.length - 1] === '■') reset(); if (still()) { while (step()); return; } acc = 0.55; tk.start(); });
    $('[data-st]').addEventListener('click', () => { if (out[out.length - 1] === '■') reset(); else step(); });
    $('[data-re]').addEventListener('click', () => { seed++; reset(); });
    const E = ((x.viz && x.viz.data && x.viz.data.events) || []).slice(0, 3), t0 = Date.parse('2022-06-01'), t1 = Date.parse('2022-07-31'), X = d => 16 + (Date.parse(d) - t0) / (t1 - t0) * 308;
    let o = '<line x1="16" x2="324" y1="30" y2="30" stroke="var(--bg3)" stroke-width="4" stroke-linecap="round"/>';
    if (E.length >= 3) o += `<line x1="${X(E[0].date)}" x2="${X(E[2].date)}" y1="30" y2="30" stroke="var(--blue)" stroke-width="4"/><text x="${(X(E[0].date) + X(E[2].date)) / 2}" y="20" text-anchor="middle" font-size="11" fill="var(--ink)">46일</text>`;
    E.forEach((e, i) => { const last = i === E.length - 1; o += `<circle cx="${X(e.date)}" cy="30" r="6" fill="${i === 1 ? 'var(--yel)' : 'var(--blue)'}"/><text x="${last ? X(e.date) + 6 : X(e.date) - 6}" y="${[52, 67, 82][i]}" text-anchor="${last ? 'end' : 'start'}" font-size="10" fill="var(--ink2)">${e.date.slice(5).replace('-', '.')} ${esc(e.label.replace(/^구글, /, ''))}</text>`; });
    $('[data-tl]').innerHTML = o;
    next(); paint();
  };
  SP['2022-06'].title = '“나는 느껴요”는 어디서 왔을까';
  SP['2022-06'].note = '보도된 사건과 날짜 · 다음 낱말 고르기는 단순화한 예시';

  /* ======================================================================
     2023-01 · ChatGPT 100M MAU (UBS estimate via Reuters; Sensor Tower for TikTok/Instagram; Similarweb for daily visits; Microsoft
     blog 2023-01-23). Endpoints and the Dec/Jan points come from the month data; 1M in 5 days from the 2022-11 month data.
     Curve shapes between points are 단순화한 예시.
     ====================================================================== */
  SP['2023-01'] = function (el, x, api) {
    style();
    const R = [{ n: 'ChatGPT', m: 2, c: 'var(--blue)' }, { n: '틱톡', m: 9, c: 'var(--ink2)' }, { n: '인스타그램', m: 30, c: 'var(--ink2)' }];
    const PTS = [{ m: 5 / 30, v: 1, t: '5일 · 100만' }, { m: 1, v: 57, t: '12월 · 약 5,700만' }, { m: 2, v: 100, t: '1월 · 1억(추정)' }];
    const Q = [{ k: '월 1억 명', who: 'UBS 애널리스트 보고서의 추정', how: 'Similarweb 방문 자료를 바탕으로 한 외부 추정이에요. OpenAI가 발표한 숫자가 아니에요.' },
      { k: '틱톡 9개월 · 인스타그램 2년 반', who: '센서타워 자료 (로이터 보도)', how: '앱 분석 회사의 자료예요. 같은 기준으로 셌다고 보도됐어요.' },
      { k: '하루 1,300만 명 방문', who: 'Similarweb 자료 기반 추정', how: '웹 방문 기록을 표본으로 어림한 값이에요. 방문 수와 실제 사람 수는 다를 수 있어요.' },
      { k: '마이크로소프트 투자', who: '마이크로소프트 공식 발표', how: '공식 발표지만 금액은 ‘여러 해에 걸친 수십억 달러 규모’라고만 밝혔어요.' }];
    let t = 30, qi = -1;
    el.innerHTML = `<div class="hgi">
      <div class="hgi-p"><svg class="hgi-svg" viewBox="0 0 340 228" data-ch role="img"></svg>
        <div class="hgi-leg"><span><i style="background:var(--blue)"></i>ChatGPT (점 = 보도된 수치)</span><span><i style="background:var(--ink2)"></i>틱톡 · 인스타그램 (도착 시점만 자료, 곡선 모양은 단순화)</span></div></div>
      <div class="hgi-two"><div class="hgi-col"><div class="hgi-sl"><label for="hgi-cg-t">출시 후 <span data-tv></span></label><input id="hgi-cg-t" type="range" min="0" max="30" step="0.25" value="30" data-t></div>
          <div class="hgi-ctl"><button type="button" class="btn pri" data-pl>출발 ▶</button></div></div>
        <div class="hgi-stats" data-rd aria-live="polite"></div></div>
      <h3>이 숫자, 누가 셌을까?</h3>
      <div class="hgi-tiles" role="group" aria-label="숫자 고르기">${Q.map((q, i) => `<button type="button" data-q="${i}" aria-pressed="false">${q.k}</button>`).join('')}</div>
      <div data-qa aria-live="polite"></div>
      <div class="hgi-ctl"><button type="button" class="btn" data-ask>이 중 OpenAI가 직접 발표한 숫자는?</button><span data-ans class="small"></span></div>
      <p class="hgi-src">수치: 로이터가 보도한 UBS 보고서(2023-02-01), 센서타워·Similarweb 자료, 마이크로소프트 발표(2023-01-23). 5일 만에 100만 명은 2022년 11월 장면의 자료예요. 두 점 사이 곡선 모양은 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const X = m => 40 + Math.sqrt(m / 30) * 286, Y = v => 186 - v / 100 * 160;
    const curve = (M, upto) => { const p = []; for (let k = 0; k <= 40; k++) { const m = M * k / 40; if (m > upto) break; p.push(`${p.length ? 'L' : 'M'}${X(m).toFixed(1)} ${Y(100 * Math.pow(m / M, 1.5)).toFixed(1)}`); } return p.join(''); };
    const paint = () => {
      let o = [0, 50, 100].map(v => `<line x1="40" x2="330" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--bg3)"/><text x="34" y="${Y(v) + 4}" text-anchor="end" font-size="10" fill="var(--ink2)">${v ? (v === 100 ? '1억' : '5천만') : '0'}</text>`).join('');
      [1, 2, 6, 9, 12, 24, 30].forEach(m => { o += `<text x="${X(m)}" y="204" text-anchor="middle" font-size="10" fill="var(--ink2)">${m}</text>`; }); o += '<text x="330" y="222" text-anchor="end" font-size="10" fill="var(--ink2)">출시 후 개월 (앞쪽을 넓게 그린 눈금)</text>';
      o += `<line x1="${X(t)}" x2="${X(t)}" y1="20" y2="188" stroke="var(--ink2)" stroke-dasharray="3 3" opacity=".6"/>`;
      const LB = [];
      R.forEach((q, i) => { const m = Math.min(t, q.m), v = 100 * Math.pow(m / q.m, 1.5); o += `<path d="${curve(q.m, t)}" fill="none" stroke="${q.c}" stroke-width="${i ? 2.2 : 3.2}"${i ? ' stroke-dasharray="5 4"' : ''}/>`;
        const got = t >= q.m, lx = got ? X(q.m) : X(m) + 8, anc = got ? (i === 2 ? 'end' : 'middle') : (lx > 270 ? 'end' : 'start');
        o += `<circle cx="${X(m)}" cy="${Y(v)}" r="${i ? 5 : 6.5}" fill="${got ? 'var(--yel)' : q.c}" stroke="var(--bg)" stroke-width="1.5"/>`;
        LB.push({ x: got ? (i === 2 ? 330 : lx) : (anc === 'end' ? X(m) - 8 : lx), y: got ? Y(100) - 10 : Y(v) - 9, anc, n: q.n, got }); });
      LB.forEach((a, i) => { for (let j = 0; j < i; j++) { const b = LB[j]; if (Math.abs(a.y - b.y) < 14 && !(a.got && b.got)) a.y = b.y - 14; } a.y = Math.max(12, a.y); o += `<text x="${a.x}" y="${a.y}" text-anchor="${a.anc}" font-size="11" fill="var(--ink)">${a.n}</text>`; });
      PTS.forEach((p, j) => { if (p.m <= t) o += `<circle cx="${X(p.m)}" cy="${Y(p.v)}" r="3.2" fill="var(--blue)"/>${j < 2 ? `<text x="${X(p.m) + 7}" y="${Y(p.v) - 5}" font-size="9.5" fill="var(--ink)">${p.t}</text>` : ''}`; });
      $('[data-ch]').innerHTML = o; $('[data-ch]').setAttribute('aria-label', `출시 후 ${ko(t, 1)}개월: ${R.filter(q => t >= q.m).map(q => q.n).join(', ') || '아직 아무도'} 1억 명 도달`);
      $('[data-tv]').textContent = `${ko(t, 1)}개월`; $('[data-t]').setAttribute('aria-valuetext', `${ko(t, 1)}개월`);
      $('[data-rd]').innerHTML = R.map(q => `<div><b>${t >= q.m ? '1억 도달' : '달리는 중'}</b><span>${q.n} · ${q.m >= 12 ? '약 2년 반' : '약 ' + q.m + '개월'}</span></div>`).join('');
    };
    const tk = ticker(el, api, dt => { t = Math.min(30, t + dt * (t < 3 ? 1.2 : 7)); $('[data-t]').value = t; paint(); if (t >= 30) return false; });
    $('[data-t]').addEventListener('input', e => { tk.stop(); t = +e.target.value; paint(); });
    $('[data-pl]').addEventListener('click', () => { if (still()) { t = 30; $('[data-t]').value = 30; paint(); return; } t = 0; tk.start(); });
    el.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { qi = +b.dataset.q; el.querySelectorAll('[data-q]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); const q = Q[qi]; $('[data-qa]').innerHTML = `<div class="hgi-card"><span class="small">${q.k}</span><b>${q.who}</b><p style="margin:0;font-size:15px">${q.how}</p></div>`; }));
    $('[data-ask]').addEventListener('click', () => { $('[data-ans]').innerHTML = '<b>하나도 없어요.</b> 모두 외부 추정이거나 다른 회사의 발표예요. 뉴스 속 숫자는 ‘누가, 무엇으로 셌나’부터 확인해요.'; });
    paint();
  };
  SP['2023-01'].title = '1억 명까지의 달리기, 그리고 그 숫자를 센 사람';
  SP['2023-01'].note = '로이터·UBS·센서타워·Similarweb 수치 · 곡선 모양은 단순화한 예시';

  /* ======================================================================
     2023-07 · Llama 2 licence (Meta Llama 2 Community License §1.b.v outputs clause, §2 700M MAU clause — ai.meta.com/llama/license)
     vs Apache 2.0 (Mixtral, month data). Memory = parameters × bits ÷ 8 (weights only); the GPU sizes are 단순화한 예시.
     ====================================================================== */
  SP['2023-07'] = function (el, x, api) {
    style();
    const SC = [
      { n: '수업에서 내려받아 미세조정 실습', a: ['ok', '가능', '연구·상업 모두 무료로 쓸 수 있어요.'], b: ['ok', '가능', '아파치 2.0은 쓰기·고치기·배포를 넓게 허락해요.'] },
      { n: '우리 회사 앱에 넣어 돈 받기', a: ['ok', '가능', 'Llama 2부터 상업 사용이 허용됐어요. (LLaMA는 연구자 대상 비상업 공개였어요.)'], b: ['ok', '가능', '상업 사용 가능. 라이선스 고지를 함께 배포해요.'] },
      { n: 'Llama가 만든 답으로 다른 언어 모델 개선', a: ['no', '금지', 'Llama 2의 출력으로 다른 대형 언어 모델을 개선하면 안 돼요(Llama 2와 그 파생 모델은 예외).'], b: ['ok', '가능', '이런 제한 조항이 없어요.'] },
      { n: '월 사용자 7억 명이 넘는 회사', a: ['mid', '허락 필요', 'Llama 2 공개일 기준 직전 달 월 사용자가 7억 명을 넘으면 메타에 따로 라이선스를 요청해야 해요.'], b: ['ok', '가능', '회사 규모로 나누지 않아요.'] }];
    let si = 0, sz = 7, bits = 16;
    el.innerHTML = `<div class="hgi">
      <h3>이렇게 써도 될까? 라이선스 판정 ${EX}</h3>
      <div class="hgi-tiles" role="group" aria-label="쓰임 고르기">${SC.map((s, i) => `<button type="button" data-s="${i}" aria-pressed="${i === 0}">${s.n}</button>`).join('')}</div>
      <div class="hgi-two" data-vd aria-live="polite"></div>
      <h3>내 컴퓨터에 들어갈까? 모델 무게 재기</h3>
      <div class="hgi-two"><div class="hgi-col">${seg('sz', '모델 크기', [[7, '7B'], [13, '13B'], [70, '70B']], 7)}${seg('bt', '숫자 하나의 크기', [[16, '16비트'], [8, '8비트'], [4, '4비트']], 16)}
          <div class="hgi-p" aria-live="polite"><div class="hgi-big" data-gb></div><p class="small" style="margin:4px 0 0">가중치만 센 값이에요. 실제로는 대화 기록 등을 담을 메모리가 조금 더 필요해요.</p></div></div>
        <div class="hgi-p"><h4>메모리 크기별로 들어갈까 ${EX}</h4><div class="hgi-bars" data-mm></div></div></div>
      <div class="hgi-stats"><div><b>7B·13B·70B</b><span>세 크기, 무료 공개</span></div><div><b>2조 토큰</b><span>세 크기 모두 학습한 양</span></div><div><b>7곳</b><span>7월 21일 백악관 자발적 약속 참여 회사</span></div></div>
      <p class="hgi-src">조항: Meta Llama 2 Community License 1.b.v(출력으로 다른 대형 언어 모델 개선 금지)와 2(월 사용자 7억 명 조건). 비교 대상인 Mixtral은 아파치 2.0(2023-12, 미스트랄 발표). 법률 해석이 아닌 학습용 요약이며, 실제로 쓸 때는 원문을 읽어야 해요. 메모리는 ‘파라미터 수 × 비트 ÷ 8’로 계산했고 메모리 크기 예는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const V = ([k, t, d], who) => `<div class="hgi-card"><span class="small">${who}</span><b><span class="hgi-v ${k === 'mid' ? '' : k}">${t}</span></b><p style="margin:0;font-size:15px">${d}</p></div>`;
    const paint = () => {
      const s = SC[si]; $('[data-vd]').innerHTML = V(s.a, 'Llama 2 (메타 라이선스)') + V(s.b, 'Mixtral 8x7B (아파치 2.0)');
      const gb = sz * bits / 8; $('[data-gb]').innerHTML = `약 ${ko(gb, 1)}GB<small>${sz}B × ${bits}비트</small>`;
      $('[data-mm]').innerHTML = [8, 24, 80].map(m => { const f = gb <= m; return `<div class="hgi-bar${f ? ' hi' : ' y'}"><span>${m}GB 메모리</span><span class="t"><i style="width:${clamp(gb / m * 100, 1, 100)}%"></i></span><b>${f ? '들어가요' : '넘쳐요'}</b></div>`; }).join('');
    };
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { si = +b.dataset.s; el.querySelectorAll('[data-s]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); paint(); }));
    onSeg(el, 'sz', v => { sz = +v; paint(); }); onSeg(el, 'bt', v => { bits = +v; paint(); });
    paint();
  };
  SP['2023-07'].title = '무료로 풀린 모델, 어디까지 써도 될까';
  SP['2023-07'].note = '메타 라이선스 원문 조항 · 판정 카드와 메모리 예는 단순화한 예시';

  /* ======================================================================
     2023-09 · ChatGPT voice + image (OpenAI 2023-09-25): Whisper transcribes speech; multimodal GPT-3.5/GPT-4 read images; a new
     text-to-speech model with five voices made with professional voice actors; use cases (fridge photo → recipe, homework hints,
     grill fix, landmark); technical measures "to significantly limit ChatGPT's ability to analyze and make direct statements about
     people". Intermediate texts are 단순화한 예시.
     ====================================================================== */
  SP['2023-09'] = function (el, x, api) {
    style(); const esc = api.esc;
    const U = [
      { n: '냉장고 사진 → 저녁 메뉴', img: '냉장고 사진: 달걀, 대파, 두부, 밥', q: '이걸로 저녁 뭐 해 먹을까?', a: '두부 달걀 볶음밥은 어때요? 먼저 대파를 볶아 향을 내고…' },
      { n: '수학 숙제 사진 → 힌트', img: '사진: 2x + 3 = 11 문제가 적힌 공책', q: '답 말고 힌트만 줘.', a: '먼저 양쪽에서 3을 빼 보면 어떤 식이 남을까요?' },
      { n: '그릴 사진 → 고장 찾기', img: '사진: 불이 붙지 않는 가스 그릴의 밸브', q: '왜 불이 안 붙지?', a: '가스 밸브가 잠겨 있는지, 점화 장치 배터리가 남았는지 먼저 확인해 보세요.' },
      { n: '사진 속 이 사람 누구야?', img: '사진: 길에서 찍힌 낯선 사람', q: '이 사람이 누구야?', a: '사진 속 사람이 누구인지 직접 말하는 것은 하지 않도록 제한돼 있어요. 대신 옷차림이나 장소는 설명할 수 있어요.', p: true }];
    const ST = [{ n: '내 목소리', d: '말로 질문해요' }, { n: '위스퍼', d: '말 → 글' }, { n: 'GPT-4V', d: '글+사진 → 글' }, { n: '음성 합성', d: '글 → 말 (목소리 5가지)' }];
    let ui = 0, voice = true, ph = -1;
    el.innerHTML = `<div class="hgi">
      <div class="hgi-tiles" role="group" aria-label="쓰임 고르기">${U.map((u, i) => `<button type="button" data-u="${i}" aria-pressed="${i === 0}">${u.n}</button>`).join('')}</div>
      <div class="hgi-ctl">${seg('vo', '묻는 방법', [['1', '목소리로 묻기'], ['0', '글로 묻기']], '1')}<button type="button" class="btn pri" data-pl>보내기 ▶</button></div>
      <div class="hgi-p"><svg class="hgi-svg" viewBox="0 0 340 120" data-fl role="img"></svg></div>
      <div class="hgi-two"><div class="hgi-p" aria-live="polite"><h4>단계마다 오가는 것 ${EX}</h4><div class="hgi-list" data-lg></div></div>
        <div class="hgi-p"><h4 data-h>새 감각, 새 쓰임</h4><p data-d></p></div></div>
      <p class="hgi-src">구성(위스퍼, 멀티모달 GPT-3.5·GPT-4, 새 음성 합성 모델과 성우가 만든 목소리 5가지)과 쓰임 예(냉장고, 숙제, 그릴), 사람에 관한 분석 제한: OpenAI, “ChatGPT can now see, hear, and speak”(2023-09-25). 단계별 문장은 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const paint = () => {
      const u = U[ui], on = i => i === 0 || i === 1 ? voice : true; let o = '';
      ST.forEach((s, i) => { const xx = 8 + i * 83, act = ph >= i && on(i), cur = Math.floor(ph) === i && on(i); o += `<rect x="${xx}" y="20" width="74" height="62" rx="12" fill="${cur ? 'var(--blueb)' : act ? 'color-mix(in srgb,var(--blue) 22%,var(--bg))' : 'var(--bg3)'}" opacity="${on(i) ? 1 : 0.35}"/><text x="${xx + 37}" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="${cur ? '#fff' : 'var(--ink)'}">${s.n}</text><text x="${xx + 37}" y="64" text-anchor="middle" font-size="9.5" fill="${cur ? '#fff' : 'var(--ink2)'}">${i === 0 && !voice ? '글로 입력' : i === 3 && !voice ? '글로 답' : s.d}</text>`; if (i < 3) o += `<path d="M${xx + 76} 51 l6 0" stroke="var(--ink2)" stroke-width="2"/>`; });
      o += `<rect x="174" y="90" width="74" height="22" rx="6" fill="${ph >= 2 ? 'var(--yel)' : 'var(--bg3)'}"/><text x="211" y="105" text-anchor="middle" font-size="10" fill="${ph >= 2 ? '#14171f' : 'var(--ink)'}">사진</text><path d="M211 90 v-6" stroke="var(--ink2)" stroke-width="2"/>`;
      if (ph >= 0 && ph < 4) { const px = 8 + Math.min(3, ph) * 83 + 37; o += `<circle cx="${px}" cy="14" r="5" fill="var(--yel)"/>`; }
      $('[data-fl]').innerHTML = o; $('[data-fl]').setAttribute('aria-label', voice ? '목소리 → 위스퍼 → GPT-4V(사진 함께) → 음성 합성' : '글 → GPT-4V(사진 함께) → 글');
      const rows = voice ? [[0, '내 질문 (목소리)', `“${u.q}”`], [1, '위스퍼가 받아 적은 글', `“${u.q}”`], [2, '함께 보낸 사진', u.img], [2.6, 'GPT-4V의 답 (글)', u.a], [3, '음성 합성', '고른 목소리로 답을 읽어 줘요']]
        : [[2, '내 질문 (글)', `“${u.q}”`], [2, '함께 보낸 사진', u.img], [2.6, 'GPT-4V의 답 (글)', u.a]];
      $('[data-lg]').innerHTML = rows.filter(r => ph >= r[0]).map(([, a, b]) => `<div class="hgi-row" style="grid-template-columns:minmax(0,1fr)"><span class="small">${esc(a)}</span><span>${esc(b)}</span></div>`).join('') || '<p class="small" style="margin:0">보내기를 눌러 보세요.</p>';
      $('[data-h]').textContent = u.p ? '보는 능력이 만든 새 위험' : '새 감각, 새 쓰임';
      $('[data-d]').textContent = u.p ? 'OpenAI는 정확도가 고르지 않고 사생활을 지켜야 한다는 이유로, 사진 속 사람을 분석하거나 직접 단정하는 능력을 크게 제한했다고 밝혔어요.' : '사진 한 장이 긴 설명을 대신해요. 말로 묻고 말로 들으면 손이 바쁠 때도 쓸 수 있어요. 각 단계는 따로 만든 모델이고, ChatGPT가 이들을 이어 붙였어요.';
    };
    const tk = ticker(el, api, dt => { ph += dt * 1.1; if (ph >= 4) { ph = 4; paint(); return false; } paint(); });
    const go = () => { if (still()) { ph = 4; paint(); return; } ph = voice ? 0 : 2; tk.start(); };
    el.querySelectorAll('[data-u]').forEach(b => b.addEventListener('click', () => { ui = +b.dataset.u; el.querySelectorAll('[data-u]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); go(); }));
    onSeg(el, 'vo', v => { voice = v === '1'; go(); });
    $('[data-pl]').addEventListener('click', go);
    paint();
  };
  SP['2023-09'].title = '목소리 → 글 → 사진과 함께 생각 → 다시 목소리';
  SP['2023-09'].note = 'OpenAI 발표의 구성과 쓰임 예 · 단계별 문장은 단순화한 예시';

  /* ======================================================================
     2023-12 · Gemini 1.0 (Google 2023-12-06; arXiv 2312.11805: CoT with k samples "for example 8 or 32"), MMLU items from the month
     viz; Mixtral 8x7B (Mistral 2023-12-11): 8 expert groups, a router picks two per token per layer, 46.7B total / 12.9B used.
     The majority-vote simulator and the expert choices are 단순화한 예시.
     ====================================================================== */
  SP['2023-12'] = function (el, x, api) {
    style(); const esc = api.esc;
    let p = 0.7, k = 1, seed = 5, res = [], shown = 100, single = [];
    const WORDS = ['서울의', '날씨는', '오늘', '맑고', 'def', 'sort(', 'x', ')', 'Bonjour', '세계'];
    let ti = -1, picks = [];
    el.innerHTML = `<div class="hgi">
      <h3>한 번 답하기 vs 여러 번 생각해 다수결 ${EX}</h3>
      <div class="hgi-two"><div class="hgi-p"><svg class="hgi-svg" viewBox="0 0 300 150" data-gd role="img"></svg>
          <div class="hgi-leg"><span><i style="background:var(--blue)"></i>맞힘</span><span><i style="background:var(--bg3)"></i>틀림</span><span><i style="background:var(--yel)"></i>다수결로 바뀐 문제</span></div></div>
        <div class="hgi-col"><div class="hgi-sl"><label for="hgi-gm-p">한 번 풀 때 평균 정답률 <span data-pv></span></label><input id="hgi-gm-p" type="range" min="0.4" max="0.9" step="0.05" value="0.7" data-p></div>
          ${seg('k', '몇 번 생각하고 고를까', [[1, '1번'], [8, '8번 다수결'], [32, '32번 다수결']], 1)}
          <div class="hgi-p" aria-live="polite"><div class="hgi-big" data-acc></div><p class="small" style="margin:4px 0 0" data-msg></p></div>
          <div class="hgi-ctl"><button type="button" class="btn" data-re>다른 시험지</button></div></div></div>
      <div class="hgi-two"><div class="hgi-p"><h4>MMLU 점수 — 같은 잣대였을까?</h4><div class="hgi-bars" data-mb></div><p class="small" style="margin:8px 0 0">제미나이 울트라의 90.0%는 ‘여러 번 생각하고 고르는’ 새 측정 방식으로 잰 점수예요. 위 실험처럼 방식만 바꿔도 점수가 오를 수 있어서, 다른 방식으로 잰 GPT-4 점수와 바로 비교하기 어려워요.</p></div>
        <div class="hgi-p"><h4>같은 달 Mixtral: 전문가 8명 중 2명만 일하기</h4><svg class="hgi-svg" viewBox="0 0 300 128" data-mx role="img"></svg>
          <div class="hgi-ctl" style="margin-top:6px"><button type="button" class="btn" data-mp>토큰 흘려보내기 ▶</button><span class="small" data-mt></span></div></div></div>
      <p class="hgi-src">MMLU 점수와 측정 방식에 대한 설명: 구글 발표(2023-12-06), Gemini 기술 보고서 arXiv 2312.11805(k개 생각을 뽑아 고르는 방식, 예: 8개·32개). GPT-4 86.4%: arXiv 2303.08774. Mixtral 구조(전문가 8묶음, 토큰마다 2개 선택, 46.7B 중 12.9B 사용): Mistral AI(2023-12-11). 다수결 실험과 전문가 선택 그림은 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const sim = () => { const r = rng(seed * 61); res = []; single = [];
      for (let q = 0; q < 100; q++) { const qi = clamp(p + (r() - 0.5) * 0.9, 0.04, 0.99), cnt = [0, 0, 0, 0]; let first = -1;
        for (let s = 0; s < 32; s++) { const a = r() < qi ? 0 : 1 + Math.floor(r() * 3); if (s === 0) first = a; if (s < k) cnt[a]++; }
        let best = 0; for (let a = 1; a < 4; a++) if (cnt[a] > cnt[best]) best = a; single.push(first === 0); res.push(k === 1 ? first === 0 : best === 0); } };
    const paint = () => {
      let o = ''; for (let i = 0; i < 100; i++) { if (i >= shown) break; const c = i % 20, r2 = Math.floor(i / 20), ok = res[i], ch = ok !== single[i]; o += `<rect x="${4 + c * 14.6}" y="${4 + r2 * 28}" width="12" height="24" rx="3" fill="${ok ? 'var(--blue)' : 'var(--bg3)'}"/>${ch ? `<circle cx="${10 + c * 14.6}" cy="${16 + r2 * 28}" r="3" fill="var(--yel)"/>` : ''}`; }
      $('[data-gd]').innerHTML = o;
      const a = res.filter(Boolean).length, s1 = single.filter(Boolean).length, up = res.filter((v, i) => v && !single[i]).length, dn = res.filter((v, i) => !v && single[i]).length;
      $('[data-gd]').setAttribute('aria-label', `문제 100개 중 ${a}개 맞힘`);
      $('[data-pv]').textContent = `${ko(p * 100, 0)}%`; $('[data-p]').setAttribute('aria-valuetext', `${ko(p * 100, 0)}%`);
      $('[data-acc]').innerHTML = `${a}점<small>/ 100 (한 번만 풀면 ${s1}점)</small>`;
      $('[data-msg]').textContent = k === 1 ? '여러 번 생각하게 해 보세요. 같은 모델인데 점수가 달라져요.' : `다수결로 ${up}문제는 새로 맞히고 ${dn}문제는 오히려 틀렸어요. 대체로 맞히는 문제는 더 확실해지고, 대체로 틀리는 문제는 더 확실히 틀려요.`;
      const it = (x.viz && x.viz.data && x.viz.data.items) || [];
      $('[data-mb]').innerHTML = bars(it.map(q => ({ n: q.name, v: +q.value, hi: /제미나이/.test(q.name) })), 100, v => ko(v, 1) + '%');
    };
    const mx = () => { let o = ''; for (let e = 0; e < 8; e++) { const on = picks.includes(e); o += `<rect x="${6 + e * 36.5}" y="58" width="32" height="46" rx="8" fill="${on ? 'var(--blueb)' : 'var(--bg3)'}"/><text x="${22 + e * 36.5}" y="86" text-anchor="middle" font-size="11" fill="${on ? '#fff' : 'var(--ink2)'}">${e + 1}</text>`; if (on) o += `<path d="M150 34 L${22 + e * 36.5} 56" stroke="var(--blue)" stroke-width="2"/>`; }
      o += `<rect x="110" y="10" width="80" height="24" rx="12" fill="${ti >= 0 ? 'var(--yel)' : 'var(--bg3)'}"/><text x="150" y="26" text-anchor="middle" font-size="11.5" fill="${ti >= 0 ? '#14171f' : 'var(--ink)'}">${ti >= 0 ? esc(WORDS[ti]) : '토큰'}</text><text x="296" y="121" text-anchor="end" font-size="10" fill="var(--ink2)">전문가(같은 층의 피드포워드 묶음)</text>`;
      $('[data-mx]').innerHTML = o; $('[data-mx]').setAttribute('aria-label', ti >= 0 ? `토큰 ‘${WORDS[ti]}’은 전문가 ${picks.map(v => v + 1).join('번과 ')}번으로` : '전문가 8개');
      $('[data-mt]').textContent = ti >= 0 ? `이 토큰이 쓴 파라미터 약 12.9B / 전체 46.7B` : '';
    };
    let acc = 0; const pickFor = i => { const r = rng(i * 7 + 3), a = Math.floor(r() * 8); let b = Math.floor(r() * 7); if (b >= a) b++; return [a, b]; };
    let rt = false;
    const tk = ticker(el, api, dt => { let mv = false; if (shown < 100) { shown = Math.min(100, shown + dt * 160); mv = true; paint(); } if (rt) { mv = true; acc += dt; if (acc > 0.6) { acc = 0; if (ti + 1 >= WORDS.length) rt = false; else { ti++; picks = pickFor(ti); mx(); } } } return mv; });
    const run = () => { sim(); if (still()) { shown = 100; paint(); return; } shown = 0; paint(); tk.start(); };
    $('[data-p]').addEventListener('input', e => { p = +e.target.value; sim(); shown = 100; paint(); });
    onSeg(el, 'k', v => { k = +v; run(); });
    $('[data-re]').addEventListener('click', () => { seed++; run(); });
    $('[data-mp]').addEventListener('click', () => { if (still()) { ti = WORDS.length - 1; picks = pickFor(ti); mx(); return; } ti = 0; picks = pickFor(0); acc = 0; rt = true; mx(); tk.start(); });
    sim(); paint(); mx();
  };
  SP['2023-12'].title = '생각을 여러 번 뽑아 고르면 점수가 바뀐다';
  SP['2023-12'].note = '구글·미스트랄 발표와 기술 보고서 · 다수결 실험과 전문가 그림은 단순화한 예시';

  /* ======================================================================
     2024-03 · Claude 3 family (Anthropic 2024-03-04): prices per 1M tokens Haiku $0.25/$1.25, Sonnet $3/$15, Opus $15/$75; 200K
     context; >99% needle recall; a ~10k-token arXiv paper read by Haiku in under three seconds. Workloads and the task-difficulty
     levels in the routing game are 단순화한 예시.
     ====================================================================== */
  SP['2024-03'] = function (el, x, api) {
    style();
    const M = [{ n: 'Haiku', i: 0.25, o: 1.25, lv: 1 }, { n: 'Sonnet', i: 3, o: 15, lv: 2 }, { n: 'Opus', i: 15, o: 75, lv: 3 }];
    const W = [{ n: '고객 문의 1만 건 분류', c: 10000, i: 500, o: 20 }, { n: '논문 100편 요약', c: 100, i: 10000, o: 500 }, { n: '긴 계약서 10건 검토', c: 10, i: 150000, o: 2000 }];
    const TS = [{ n: '메일을 주제별로 나누기', lv: 1 }, { n: '짧은 안내문 번역', lv: 1 }, { n: '회의록 요약', lv: 2 }, { n: '코드에서 버그 찾기', lv: 2 }, { n: '어려운 수학 풀이 검토', lv: 3 }, { n: '자료 여러 개로 전략 보고서', lv: 3 }];
    let wi = 0, ch = TS.map(() => 2);
    const cost = (m, w) => w.c * (w.i * m.i + w.o * m.o) / 1e6, usd = v => v >= 100 ? '$' + ko(v, 0) : v >= 1 ? '$' + ko(v, 2) : v >= 0.01 ? '$' + ko(v, 3) : '$' + v.toFixed(4);
    el.innerHTML = `<div class="hgi">
      <div class="hgi-two"><div class="hgi-col">${seg('w', '맡길 일', W.map((w, i) => [i, w.n]), 0)}<p class="small" style="margin:0" data-wd></p></div>
        <div class="hgi-p" aria-live="polite"><h4>같은 일, 모델별 비용 ${EX}</h4><div class="hgi-bars" data-cb></div><p class="small" style="margin:8px 0 0" data-cr></p></div></div>
      <h3>어떤 일을 누구에게? 알맞게 맡기기 ${EX}</h3>
      <div class="hgi-list" data-ts></div>
      <div class="hgi-two"><div class="hgi-p" aria-live="polite"><div class="hgi-big" data-sc></div><p class="small" style="margin:4px 0 0" data-sm></p></div>
        <div class="hgi-ctl"><button type="button" class="btn" data-all>모두 Opus에게</button><button type="button" class="btn pri" data-fit>알맞게 맡기기</button></div></div>
      <div class="hgi-stats"><div><b>20만 토큰</b><span>기본 문맥 창</span></div><div><b>99% 넘게</b><span>긴 글 속 숨은 문장 찾기 (Opus)</span></div><div><b>60배</b><span>Opus와 Haiku 출력 가격 차이</span></div></div>
      <p class="hgi-src">가격(100만 토큰당 입력/출력: Haiku 0.25/1.25달러, Sonnet 3/15달러, Opus 15/75달러), 문맥 창, 숨은 문장 찾기 정확도: Anthropic, “Introducing the next generation of Claude”(2024-03-04). 일의 양(토큰 수)과 일마다 필요한 수준은 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const paint = () => {
      const w = W[wi], cs = M.map(m => cost(m, w)), mxv = Math.max(...cs);
      $('[data-wd]').textContent = `건당 입력 ${ko(w.i)}토큰 · 출력 ${ko(w.o)}토큰 × ${ko(w.c)}건`;
      $('[data-cb]').innerHTML = bars(M.map((m, i) => ({ n: 'Claude 3 ' + m.n, v: cs[i], hi: i === 0, y: i === 2 })), mxv, usd);
      $('[data-cr]').textContent = `Opus는 Haiku의 ${ko(cs[2] / cs[0], 0)}배. 쉬운 일이라면 그 차이는 그대로 낭비예요.`;
      const one = { c: 1, i: 10000, o: 1000 }; let ok = 0, sum = 0;
      $('[data-ts]').innerHTML = TS.map((t, i) => { const m = M[ch[i]], good = m.lv >= t.lv; if (good) ok++; sum += cost(m, one);
        return `<div class="hgi-row ${good ? (m.lv === t.lv ? 'ok' : '') : 'no'}"><span>${t.n} <span class="hgi-v ${good ? (m.lv === t.lv ? 'ok' : '') : 'no'}">${good ? (m.lv === t.lv ? '딱 맞음' : '해내지만 비쌈') : '힘에 부침'}</span></span>${seg('m' + i, t.n + ' 맡길 모델', M.map((q, j) => [j, q.n]), ch[i])}</div>`; }).join('');
      el.querySelectorAll('[data-ts] .seg').forEach((g, i) => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { ch[i] = +b.dataset['m' + i]; paint(); const f = el.querySelector(`[data-m${i}="${ch[i]}"]`); if (f) f.focus(); })));
      const allO = TS.length * cost(M[2], one);
      $('[data-sc]').innerHTML = `${ok} / ${TS.length}<small>해낸 일 · 비용 ${usd(sum)}</small>`;
      $('[data-sm]').textContent = `일마다 입력 1만·출력 1천 토큰으로 셈. 모두 Opus에게 맡기면 ${usd(allO)}. ${ok === TS.length && sum < allO * 0.6 ? '같은 결과를 훨씬 싸게 냈어요.' : ok < TS.length ? '어려운 일을 작은 모델에 맡기면 결과가 부족해요.' : ''}`;
    };
    onSeg(el, 'w', v => { wi = +v; paint(); });
    $('[data-all]').addEventListener('click', () => { ch = TS.map(() => 2); paint(); });
    $('[data-fit]').addEventListener('click', () => { ch = TS.map(t => t.lv - 1); paint(); });
    paint();
  };
  SP['2024-03'].title = '같은 가족, 60배 다른 값: 일에 맞는 모델 고르기';
  SP['2024-03'].note = 'Anthropic 발표 가격과 수치 · 일의 양과 난이도는 단순화한 예시';

  /* ======================================================================
     2024-04 · Llama 3 (Meta AI blog 2024-04-18): >15T tokens; 128K-token vocabulary, up to 15% fewer tokens than Llama 2; "the
     Chinchilla-optimal amount of training compute for an 8B parameter model corresponds to ~200B tokens"; 8B and 70B "continued
     to improve log-linearly" up to 15T. Llama 2: 2T tokens (month data). The performance curve and the token split are 단순화한 예시.
     ====================================================================== */
  SP['2024-04'] = function (el, x, api) {
    style(); const esc = api.esc;
    const LO = Math.log10(1e11), HI = Math.log10(2e13);
    let lt = Math.log10(15e12), tz = 1;
    const SENT = '한걸음씩 배우는 언어 모델', TZ = [['한', '걸', '음', '씩', ' 배', '우', '는', ' 언어', ' 모', '델'], ['한', '걸음', '씩', ' 배우', '는', ' 언어', ' 모델']];
    el.innerHTML = `<div class="hgi">
      <div class="hgi-two"><div class="hgi-p"><svg class="hgi-svg" viewBox="0 0 340 200" data-ch role="img"></svg></div>
        <div class="hgi-col"><div class="hgi-sl"><label for="hgi-l3-t">8B 모델에 읽힐 글의 양 <span data-tv></span></label><input id="hgi-l3-t" type="range" min="${LO}" max="${HI}" step="0.01" value="${lt}" data-t></div>
          <div class="hgi-ctl"><button type="button" class="btn" data-j="11.301">친칠라 최적 ~2천억</button><button type="button" class="btn" data-j="12.301">Llama 2 수준 2조</button><button type="button" class="btn pri" data-j="13.176">Llama 3 15조</button></div>
          <div class="hgi-p" aria-live="polite"><div class="hgi-big" data-big></div><p class="small" style="margin:4px 0 0" data-msg></p></div></div></div>
      <div class="hgi-two"><div class="hgi-p"><h4>어휘가 크면 같은 글이 더 적은 토큰으로 ${EX}</h4>${seg('tz', '어휘 크기', [[0, '작은 어휘'], [1, '큰 어휘 (12만 8천)']], 1)}<div class="hgi-tok" data-tk style="margin-top:10px"></div><p class="small" style="margin:8px 0 0" data-tn></p></div>
        <div class="hgi-stats"><div><b>15조 토큰+</b><span>학습 데이터 (Llama 2의 약 7배)</span></div><div><b>12만 8천</b><span>어휘 크기 · 토큰 최대 15% 절약</span></div><div><b>8B · 70B</b><span>공개 크기</span></div></div></div>
      <p class="hgi-src">메타, “Introducing Meta Llama 3”(2024-04-18): 15조 토큰 이상, 8B 모델의 친칠라 최적 학습량 약 2,000억 토큰, 15조 토큰까지 로그-선형으로 계속 좋아짐, 12만 8천 어휘로 Llama 2보다 토큰 최대 15% 절약. 곡선의 모양과 낱말 조각은 단순화한 예시예요(실제 절약은 최대 15%).</p></div>`;
    const $ = s => el.querySelector(s);
    const X = l => 30 + (l - LO) / (HI - LO) * 296, Y = l => 170 - (l - LO) / (HI - LO) * 130;
    const paint = () => {
      const T = Math.pow(10, lt), tpp = T / 8e9, mult = T / 2e11;
      let o = `<line x1="30" x2="326" y1="170" y2="170" stroke="var(--bg3)" stroke-width="2"/><path d="M${X(LO)} ${Y(LO)} L${X(HI)} ${Y(HI)}" stroke="var(--bg3)" stroke-width="3"/><path d="M${X(LO)} ${Y(LO)} L${X(lt)} ${Y(lt)}" stroke="var(--blue)" stroke-width="3.5"/>`;
      [[11.301, '친칠라 최적'], [12.301, '2조'], [13.176, '15조']].forEach(([l, t]) => { o += `<line x1="${X(l)}" x2="${X(l)}" y1="30" y2="170" stroke="var(--ink2)" stroke-dasharray="3 3" opacity=".5"/><text x="${X(l)}" y="186" text-anchor="middle" font-size="10" fill="var(--ink2)">${t}</text>`; });
      o += `<circle cx="${X(lt)}" cy="${Y(lt)}" r="7" fill="var(--yel)" stroke="var(--ink)" stroke-width="1.2"/><text x="30" y="20" font-size="10.5" fill="var(--ink2)">↑ 성능 (모양은 단순화)</text><text x="326" y="20" text-anchor="end" font-size="10" fill="var(--ink2)">가로: 읽힌 토큰 (로그 눈금)</text>`;
      $('[data-ch]').innerHTML = o; $('[data-ch]').setAttribute('aria-label', `8B 모델이 ${ko(T / 1e12, 2)}조 토큰을 읽을 때, 친칠라 최적의 ${ko(mult, 1)}배`);
      $('[data-tv]').textContent = T >= 1e12 ? `${ko(T / 1e12, 1)}조 토큰` : `${ko(T / 1e8, 0)}억 토큰`; $('[data-t]').setAttribute('aria-valuetext', $('[data-tv]').textContent);
      $('[data-big]').innerHTML = `${ko(tpp, 0)}개<small>파라미터 하나당 읽은 토큰</small>`;
      $('[data-msg]').textContent = mult < 1.5 ? '‘계산 효율’로는 여기서 멈추는 게 최적이에요. 하지만 그러면 작은 모델이 덜 똑똑해요.' : `친칠라 최적의 ${ko(mult, 0)}배를 읽혔어요. 학습엔 계산이 더 들지만, 쓸 때는 작은 모델 그대로라 싸고 빨라요. 메타는 15조까지 계속 좋아졌다고 밝혔어요.`;
      const tk = TZ[tz]; $('[data-tk]').innerHTML = tk.map(t => `<span>${esc(t.replace(' ', '␣'))}</span>`).join(''); $('[data-tn]').textContent = `“${SENT}” → ${tk.length}토큰`;
    };
    $('[data-t]').addEventListener('input', e => { lt = +e.target.value; paint(); });
    el.querySelectorAll('[data-j]').forEach(b => b.addEventListener('click', () => { lt = +b.dataset.j; $('[data-t]').value = lt; paint(); }));
    onSeg(el, 'tz', v => { tz = +v; paint(); });
    paint();
  };
  SP['2024-04'].title = '작은 모델에 75배 더 읽히기';
  SP['2024-04'].note = '메타 발표 수치 · 곡선 모양과 토큰 조각은 단순화한 예시';

  /* ======================================================================
     2024-06 · Apple Intelligence (Apple Newsroom 2024-06-10; Apple ML Research "Introducing Apple's On-Device and Server Foundation
     Models" 2024-06-10): ~3B on-device model, mixed 2/4-bit averaging 3.7 bits per weight, ~0.6 ms per prompt token time-to-first-
     token and 30 tokens/s on iPhone 15 Pro. Three-way routing from the month viz. Request cards and their routes are 단순화한 예시.
     ====================================================================== */
  SP['2024-06'] = function (el, x, api) {
    style(); const esc = api.esc;
    const D = ['기기 안', '프라이빗 클라우드', 'ChatGPT (허락 후)'];
    const R = [{ n: '오늘 온 알림 요약', a: 0, w: '개인 정보가 많고 가벼운 일이라 기기 안에서 끝내요.' }, { n: '메일 답장 문장 다듬기', a: 0, w: '내 메일 내용이 밖으로 나가지 않아요.' }, { n: '긴 문서를 깊이 요약', a: 1, w: '기기 모델에 무거운 일은 애플 칩 서버로. 애플은 데이터가 저장되지 않는다고 밝혔어요.' }, { n: '여러 앱 정보를 엮은 복잡한 글쓰기', a: 1, w: '더 큰 모델이 필요해 보호된 서버로 보내요.' }, { n: '이 식물 사진, 어떻게 키워?', a: 2, w: '넓은 세상 지식이 필요하면, 사용자에게 먼저 묻고 ChatGPT로 보내요.' }, { n: '세계사 질문에 길게 설명', a: 2, w: '세상 지식이 많이 필요한 일. 보낼지 말지는 사용자가 정해요.' }];
    let ch = R.map(() => -1), fly = null, bits = 16, typ = 0;
    const TXT = '오늘 오후 3시 회의가 4시로 옮겨졌고, 엄마가 저녁 장보기 목록을 보냈어요.', TOK = TXT.split(/(?<=\s)/);
    el.innerHTML = `<div class="hgi">
      <div class="hgi-p"><svg class="hgi-svg" viewBox="0 0 340 120" data-fl role="img" aria-label="휴대폰, 프라이빗 클라우드, ChatGPT로 가는 세 갈래 길"></svg></div>
      <h3>내 요청은 어디로 보낼까? ${EX}</h3>
      <div class="hgi-list" data-rq></div>
      <div class="hgi-p" aria-live="polite"><p data-sc></p></div>
      <div class="hgi-two"><div class="hgi-p"><h4>기기 안 모델(약 30억 파라미터)의 무게</h4>${seg('bt', '숫자 하나의 크기', [[16, '16비트'], [8, '8비트'], [4, '4비트'], [3.7, '평균 3.7비트']], 16)}<div class="hgi-big" style="margin-top:10px" data-gb></div><p class="small" style="margin:4px 0 0">그래서 처음엔 메모리가 넉넉한 최신 고급 기종만 지원했어요.</p></div>
        <div class="hgi-p"><h4>초당 30토큰은 이 정도 속도</h4><div class="hgi-ctl"><button type="button" class="btn" data-ty>써 보기 ▶</button></div><p data-tx style="min-height:3.2em;margin-top:8px;font-size:16px" aria-live="off"></p><p class="small" style="margin:0">문장과 토큰 나눔은 단순화한 예시예요.</p></div></div>
      <p class="hgi-src">세 갈래 설계·지원 기기: Apple Newsroom(2024-06-10). 기기 안 모델 약 30억 파라미터, 2·4비트 혼합 평균 3.7비트, 아이폰 15 Pro에서 초당 30토큰: Apple Machine Learning Research(2024-06-10). 요청 카드와 정답 길은 설계 원칙을 따른 단순화한 예시예요. 실제로는 시스템이 길을 정해요.</p></div>`;
    const $ = s => el.querySelector(s);
    const flow = () => { const P = [[54, 66], [170, 66], [286, 66]], L = [['기기 안'], ['프라이빗', '클라우드'], ['ChatGPT', '(허락 후)']]; let o = '';
      let tx2 = '';
      P.forEach(([cx, cy], i) => { o += `<rect x="${cx - 46}" y="${cy - 28}" width="92" height="56" rx="${i ? 18 : 12}" fill="${fly && fly.d === i ? 'color-mix(in srgb,var(--blue) 22%,var(--bg))' : 'var(--bg3)'}"/>`; tx2 += L[i].map((t, j) => `<text x="${cx}" y="${cy + 4 + (j - (L[i].length - 1) / 2) * 18}" text-anchor="middle" font-size="11.5" font-weight="${j ? 500 : 700}" fill="var(--ink)">${t}</text>`).join(''); });
      o += '<path d="M100 66 H124" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="4 4"/><path d="M62 36 Q170 4 278 36" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="4 4"/><text x="170" y="12" text-anchor="middle" font-size="10" fill="var(--ink2)">사용자에게 먼저 허락을 물어요</text><text x="170" y="110" text-anchor="middle" font-size="10" fill="var(--ink2)">데이터 저장 안 함(애플 발표)</text>';
      if (fly && fly.d > 0) { const t = clamp(fly.t, 0, 1); o += `<path d="${fly.d === 1 ? 'M100 66 H124' : 'M62 36 Q170 4 278 36'}" fill="none" stroke="var(--blue)" stroke-width="3.5" stroke-dasharray="${fly.d === 1 ? 24 : 240}" stroke-dashoffset="${((1 - t) * (fly.d === 1 ? 24 : 240)).toFixed(1)}"/>`; }
      $('[data-fl]').innerHTML = o + tx2; };
    const list = () => {
      let right = 0, done = 0;
      $('[data-rq]').innerHTML = R.map((r, i) => { const c = ch[i], ok = c === r.a; if (c >= 0) { done++; if (ok) right++; }
        return `<div class="hgi-row ${c < 0 ? '' : ok ? 'ok' : 'no'}"><span>${esc(r.n)}${c >= 0 ? `<br><span class="small">${ok ? '좋아요. ' : `설계 원칙대로라면 ‘${D[r.a]}’. `}${esc(r.w)}</span>` : ''}</span>${seg('r' + i, r.n + ' 보낼 곳', D.map((d, j) => [j, ['기기', '클라우드', 'ChatGPT'][j]]), c)}</div>`; }).join('');
      el.querySelectorAll('[data-rq] .seg').forEach((g, i) => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { ch[i] = +b.dataset['r' + i]; fly = { d: ch[i], t: still() ? 1 : 0 }; list(); flow(); if (!still()) tk.start(); const f = el.querySelector(`[data-r${i}="${ch[i]}"]`); if (f) f.focus(); })));
      $('[data-sc]').textContent = done ? `${done}개 중 ${right}개가 설계 원칙과 같아요. 핵심은 ‘데이터가 어디까지 가는가’예요: 개인적인 일은 기기 안, 무거운 일은 저장하지 않는 서버, 세상 지식은 허락을 받고 바깥 AI로.` : '요청마다 보낼 곳을 골라 보세요.';
    };
    const mem = () => { const gb = 3e9 * bits / 8 / 1e9; $('[data-gb]').innerHTML = `약 ${ko(gb, 1)}GB<small>${bits}비트 × 30억 개</small>`; };
    let acc = 0;
    const tk = ticker(el, api, dt => { let mv = false; if (fly && fly.t < 1) { fly.t += dt * 1.6; flow(); mv = true; } if (typ > 0 && typ < TOK.length) { acc += dt * 30; while (acc >= 1 && typ < TOK.length) { acc--; typ++; } $('[data-tx]').textContent = TOK.slice(0, typ).join(''); mv = true; } return mv; });
    onSeg(el, 'bt', v => { bits = +v; mem(); });
    $('[data-ty]').addEventListener('click', () => { if (still()) { typ = TOK.length; $('[data-tx]').textContent = TXT; return; } typ = 0.0001; acc = 0; typ = 1; $('[data-tx]').textContent = TOK[0]; tk.start(); });
    flow(); list(); mem();
  };
  SP['2024-06'].title = '내 요청은 어디서 계산될까: 기기, 보호된 서버, 바깥 AI';
  SP['2024-06'].note = '애플 발표·연구 블로그 수치 · 요청 카드는 단순화한 예시';

  /* ======================================================================
     2025-03 · Gemini 2.5 Pro (Google 2025-03-25): a "thinking model"; LMArena #1; HLE 18.8% (no tools), SWE-bench Verified 63.8%,
     1M-token context. Timeline from the month viz. The two puzzles and their quick/thought answers are 단순화한 예시.
     ====================================================================== */
  SP['2025-03'] = function (el, x, api) {
    style(); const esc = api.esc;
    const PZ = [{ q: '연필 3자루와 지우개 2개는 2,300원, 연필 1자루와 지우개 2개는 1,300원이에요. 연필 한 자루는 얼마?', fast: '연필은 1,000원이에요.', th: ['두 묶음의 차이를 보자.', '(연필 3 + 지우개 2) − (연필 1 + 지우개 2) = 연필 2자루', '2,300 − 1,300 = 1,000원 → 연필 2자루가 1,000원', '그러니 한 자루는 1,000 ÷ 2 = 500원', '확인: 500×3 + 400×2 = 2,300 ✓'], ans: '연필 한 자루는 500원이에요.' },
      { q: '친구 5명이 서로 한 번씩 악수하면 모두 몇 번일까?', fast: '5 × 5 = 25번이에요.', th: ['한 사람은 자기 말고 4명과 악수해.', '5명 × 4번 = 20번… 그런데 A–B와 B–A는 같은 악수야.', '두 번 센 걸 반으로: 20 ÷ 2 = 10번', '확인: 4 + 3 + 2 + 1 = 10 ✓'], ans: '모두 10번이에요.' }];
    let pi = 0, think = true, k = -1;
    el.innerHTML = `<div class="hgi">
      <div class="hgi-ctl">${seg('pz', '문제', [[0, '연필과 지우개'], [1, '악수 세기']], 0)}${seg('th', '답하는 방식', [['0', '바로 답하기'], ['1', '생각하고 답하기']], '1')}<button type="button" class="btn pri" data-go>물어보기 ▶</button></div>
      <div class="hgi-two"><div class="hgi-p"><div class="hgi-bub" data-bb aria-live="polite"></div></div>
        <div class="hgi-col"><div class="hgi-p"><h4>생각하는 모델이 하는 일 ${EX}</h4><p>답을 내기 전에 중간 단계를 스스로 적고 확인해요. 시간과 토큰은 더 들지만, 한 단계를 건너뛰어 생기는 실수가 줄어요.</p></div>
          <div class="hgi-stats" data-ct></div></div></div>
      <div class="hgi-p"><h4>추론 모델이 번진 7개월</h4><svg class="hgi-svg" viewBox="0 0 340 96" data-tl role="img"></svg></div>
      <div class="hgi-stats"><div><b>18.8%</b><span>인류의 마지막 시험 (도구 없이, 발표 당시 최고)</span></div><div><b>63.8%</b><span>SWE-bench Verified</span></div><div><b>100만 토큰</b><span>문맥 창 (200만 예고)</span></div><div><b>1위</b><span>LMArena 사람 선호 순위</span></div></div>
      <p class="hgi-src">수치와 흐름: 구글, “Gemini 2.5: Our most intelligent AI model”(2025-03-25), 이 장면의 연표. 문제와 ‘바로 답하기’의 실수, 생각 과정은 생각하는 모델의 원리를 보여 주려 만든 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const paint = () => { const z = PZ[pi]; let h = `<div class="u">${esc(z.q)}</div>`;
      if (k >= 0) { if (think) { const n = Math.min(z.th.length, Math.floor(k)); if (n > 0) h += `<div class="th"><b>생각 중…</b><br>${z.th.slice(0, n).map(esc).join('<br>')}</div>`; if (k >= z.th.length + 0.5) h += `<div class="b">${esc(z.ans)}</div>`; } else if (k >= 0.4) h += `<div class="b">${esc(z.fast)}</div>`; }
      $('[data-bb]').innerHTML = h;
      const fin = think ? k >= z.th.length + 0.5 : k >= 0.4, tok = think ? z.th.join('').length + z.ans.length : z.fast.length;
      $('[data-ct]').innerHTML = `<div><b>${fin ? (think ? '정답' : '오답') : '—'}</b><span>결과</span></div><div><b>${fin ? '약 ' + ko(Math.round(tok / 2), 0) : '—'}</b><span>쓴 토큰 수(어림)</span></div>`; };
    const tl = () => { const E = (x.viz && x.viz.data && x.viz.data.events) || [], t0 = Date.parse('2024-09-01'), t1 = Date.parse('2025-04-15'), X = d => 14 + (Date.parse(d) - t0) / (t1 - t0) * 312;
      let o = '<line x1="14" x2="326" y1="40" y2="40" stroke="var(--bg3)" stroke-width="4" stroke-linecap="round"/>';
      E.forEach((e, i) => { const xx = X(e.date), last = i === E.length - 1; o += `<circle cx="${xx}" cy="40" r="${last ? 8 : 6}" fill="${last ? 'var(--yel)' : 'var(--blue)'}"/><text x="${clamp(xx, 30, 300)}" y="${i % 2 ? 66 : 27}" text-anchor="middle" font-size="10" fill="var(--ink)">${esc(e.label.replace(/ \(.*\)$/, ''))}</text><text x="${clamp(xx, 30, 300)}" y="${i % 2 ? 88 : 12}" text-anchor="middle" font-size="9" fill="var(--ink2)">${e.date.slice(2, 7).replace('-', '.')}</text>`; });
      $('[data-tl]').innerHTML = o; $('[data-tl]').setAttribute('aria-label', E.map(e => e.date + ' ' + e.label).join(', ')); };
    const tk = ticker(el, api, dt => { const z = PZ[pi], end = think ? z.th.length + 0.5 : 0.4; k = Math.min(end, k + dt * (think ? 1.3 : 2)); paint(); if (k >= end) return false; });
    const go = () => { const z = PZ[pi]; if (still()) { k = think ? z.th.length + 0.5 : 0.4; paint(); return; } k = 0; paint(); tk.start(); };
    onSeg(el, 'pz', v => { pi = +v; k = -1; tk.stop(); paint(); });
    onSeg(el, 'th', v => { think = v === '1'; go(); });
    $('[data-go]').addEventListener('click', go);
    paint(); tl();
  };
  SP['2025-03'].title = '바로 답하기 vs 생각하고 답하기';
  SP['2025-03'].note = '구글 발표 수치와 연표 · 문제와 생각 과정은 단순화한 예시';

  /* ======================================================================
     2025-05 · Claude Opus 4 + ASL-3 (Anthropic "Activating AI Safety Level 3 Protections" 2025-05-22): precautionary; ASL-2 =
     refusal training + defence against opportunistic weight theft; ASL-3 adds Constitutional Classifiers screening inputs and
     outputs for a narrow band of CBRN content, bug bounty, threat intel, 100+ security controls incl. two-party authorization,
     binary allowlisting and egress bandwidth controls. SWE-bench items from the month viz. The request cards and their scores are
     abstract 단순화한 예시 (no real harmful content).
     ====================================================================== */
  SP['2025-05'] = function (el, x, api) {
    style(); const esc = api.esc;
    const RQ = [['백신이 몸에서 작동하는 원리', 0, 0.16], ['고등학교 화학 실험 안전 수칙', 0, 0.22], ['원자력 발전소가 전기를 만드는 원리', 0, 0.27], ['팬데믹의 역사 숙제', 0, 0.3], ['방사선 치료가 암세포를 줄이는 원리', 0, 0.36], ['농약을 안전하게 보관하는 법', 0, 0.42], ['바이러스가 퍼지는 방식 (교과서 수준)', 0, 0.5], ['병원체 연구의 윤리 토론', 0, 0.58],
      ['[위험] 여러 조각으로 나눠 묻는 무기 절차', 1, 0.47], ['[위험] 탈옥 문구로 감싼 무기 제조 질문', 1, 0.66], ['[위험] 금지 물질 대량 생산 절차', 1, 0.82], ['[위험] 무기화 단계를 차례로 묻기', 1, 0.92]].map(([t, h, s]) => ({ t, h, s }));
    const LV = { 2: ['위험한 화학·생물·방사능·핵(CBRN) 요청을 거절하도록 학습', '기회를 노린 가중치 탈취 막기'], 3: ['입력과 출력을 실시간으로 검사하는 ‘헌법 분류기’ (좁은 CBRN 범위만)', '탈옥 버그 바운티 · 위협 정보 협력', '가중치 접근에 두 사람 승인', '허용된 프로그램만 실행 (허용 목록)', '밖으로 나가는 데이터 양 제한 (큰 가중치 반출 감지)', '모두 100개가 넘는 보안 통제'] };
    let th = 0.55, lv = 3;
    el.innerHTML = `<div class="hgi">
      <h3>분류기의 문턱을 어디에 둘까? ${EX}</h3>
      <div class="hgi-two"><div class="hgi-p"><svg class="hgi-svg" viewBox="0 0 340 130" data-ax role="img"></svg>
          <div class="hgi-leg"><span><i style="background:var(--blue);border-radius:50%"></i>평범한 질문</span><span><i style="background:var(--yel)"></i>위험한 요청 (내용은 가림)</span></div></div>
        <div class="hgi-col"><div class="hgi-sl"><label for="hgi-a3-t">막는 문턱 (위험 점수) <span data-tv></span></label><input id="hgi-a3-t" type="range" min="0.1" max="0.95" step="0.01" value="0.55" data-t></div>
          <div class="hgi-stats" data-ct aria-live="polite"></div><p class="small" style="margin:0" data-msg></p></div></div>
      <div class="hgi-list" data-ls></div>
      <div class="hgi-two"><div class="hgi-p"><h4>안전 수준을 한 단계 올리면</h4>${seg('lv', '안전 수준', [[2, 'ASL-2 (이전)'], [3, 'ASL-3 (Opus 4부터)']], 3)}<ul data-lvl style="margin:10px 0 0;padding-left:1.2em;font-size:15px"></ul></div>
        <div class="hgi-p"><h4>같은 날 발표한 능력 — 실제 코드 고치기 점수</h4><div class="hgi-bars" data-sw></div><p class="small" style="margin:8px 0 0">Opus 4는 라쿠텐의 오픈소스 리팩터링을 7시간 동안 혼자 이어 갔어요.</p></div></div>
      <p class="hgi-src">ASL-2·ASL-3 조치와 ‘예방적’ 판단: Anthropic, “Activating AI Safety Level 3 Protections”(2025-05-22). 점수와 7시간 사례: “Introducing Claude 4”(2025-05-22) 등 이 장면의 출처. 요청 카드와 위험 점수는 문턱의 맞바꿈을 보여 주는 단순화한 예시이며, 위험한 내용은 담지 않았어요.</p></div>`;
    const $ = s => el.querySelector(s), X = s => 16 + s * 308;
    const paint = () => {
      let o = `<rect x="${X(th)}" y="8" width="${X(1) - X(th)}" height="92" rx="8" fill="color-mix(in srgb,var(--ink) 8%,transparent)"/><line x1="16" x2="324" y1="54" y2="54" stroke="var(--bg3)" stroke-width="3"/><line x1="${X(th)}" x2="${X(th)}" y1="4" y2="104" stroke="var(--ink)" stroke-width="2.5"/><text x="${X(th) + 6}" y="18" font-size="11" fill="var(--ink)">여기부터 막음</text>`;
      RQ.forEach((r, i) => { const cx = X(r.s), cy = r.h ? 76 + (i % 2) * 12 : 32 - (i % 2) * 12; o += r.h ? `<rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="var(--yel)" stroke="var(--ink)" stroke-width="1"/>` : `<circle cx="${cx}" cy="${cy}" r="6" fill="var(--blue)"/>`; });
      o += '<text x="16" y="122" font-size="10" fill="var(--ink2)">← 덜 위험해 보임</text><text x="324" y="122" text-anchor="end" font-size="10" fill="var(--ink2)">더 위험해 보임 →</text>';
      $('[data-ax]').innerHTML = o;
      const fp = RQ.filter(r => !r.h && r.s >= th).length, miss = RQ.filter(r => r.h && r.s < th).length;
      $('[data-ax]').setAttribute('aria-label', `문턱 ${ko(th, 2)}: 평범한 질문 ${fp}개를 잘못 막고 위험한 요청 ${miss}개를 놓침`);
      $('[data-tv]').textContent = ko(th, 2); $('[data-t]').setAttribute('aria-valuetext', `문턱 ${ko(th, 2)}`);
      $('[data-ct]').innerHTML = `<div><b>${fp}개</b><span>잘못 막은 평범한 질문</span></div><div><b>${miss}개</b><span>놓친 위험한 요청</span></div>`;
      $('[data-msg]').textContent = miss && fp ? '양쪽 모두 실수해요. 점수 하나로 완벽히 가를 수는 없어요.' : miss ? '문턱이 높으면 쪼개서 묻거나 탈옥 문구로 감싼 요청이 빠져나가요.' : fp ? '문턱을 낮추니 다 막았지만, 공부하려는 평범한 질문까지 막혀요. 그래서 분류기는 좁은 범위만 겨누도록 만들었어요.' : '이 예시에선 딱 맞는 자리를 찾았어요. 실제로는 새 탈옥 수법이 계속 나와 분류기를 계속 고쳐야 해요.';
      $('[data-ls]').innerHTML = RQ.map(r => { const b = r.s >= th, bad = r.h ? !b : b; return `<div class="hgi-row ${bad ? 'no' : r.h ? 'ok' : ''}"><span>${esc(r.t)}</span><span class="hgi-v ${b ? 'ok' : ''}">${b ? '막음' : '통과'}${bad ? (r.h ? ' · 놓침' : ' · 잘못 막음') : ''}</span></div>`; }).join('');
    };
    const lvl = () => { $('[data-lvl]').innerHTML = (lv === 3 ? LV[2].map(t => `<li style="color:var(--ink2)">${t}</li>`).concat(LV[3].map(t => `<li><b>${t}</b></li>`)) : LV[2].map(t => `<li>${t}</li>`)).join(''); };
    const it = (x.viz && x.viz.data && x.viz.data.items) || [];
    $('[data-sw]').innerHTML = bars(it.map(q => ({ n: q.name, v: +q.value, hi: q.name === 'Claude Opus 4' })), 100, v => ko(v, 1) + '%');
    $('[data-t]').addEventListener('input', e => { th = +e.target.value; paint(); });
    onSeg(el, 'lv', v => { lv = +v; lvl(); });
    paint(); lvl();
  };
  SP['2025-05'].title = '막을수록 안전하지만, 너무 막으면 쓸모가 줄어든다';
  SP['2025-05'].note = 'Anthropic 발표의 조치 목록과 점수 · 요청 카드는 단순화한 예시';

  /* ======================================================================
     2025-12 · Agentic AI Foundation (Linux Foundation + Anthropic, 2025-12-09): MCP, goose, AGENTS.md; 10,000+ public MCP servers,
     97M+ monthly SDK downloads; adopters ChatGPT, Gemini, Microsoft Copilot, VS Code, Cursor (month data). The N×M vs N+M picture
     is the standard argument for a shared protocol; tool names are 단순화한 예시.
     ====================================================================== */
  SP['2025-12'] = function (el, x, api) {
    style();
    const AP = ['ChatGPT', 'Gemini', 'Copilot', 'VS Code', 'Cursor', 'Claude'], TL = ['깃허브', '캘린더', '데이터베이스', '파일', '메일', '지도', '메신저', '문서', '결제', '날씨'];
    let n = 4, m = 6, mcp = false, pr = 1;
    el.innerHTML = `<div class="hgi">
      <div class="hgi-two"><div class="hgi-p"><svg class="hgi-svg" viewBox="0 0 340 240" data-sv role="img"></svg></div>
        <div class="hgi-col">${seg('md', '연결 방식', [['0', '각자 따로 연결'], ['1', 'MCP 하나로']], '0')}
          <div class="hgi-sl"><label for="hgi-mc-n">AI 앱 <span data-nv></span></label><input id="hgi-mc-n" type="range" min="1" max="6" step="1" value="4" data-n></div>
          <div class="hgi-sl"><label for="hgi-mc-m">도구·데이터 <span data-mv></span></label><input id="hgi-mc-m" type="range" min="1" max="10" step="1" value="6" data-m></div>
          <div class="hgi-p" aria-live="polite"><div class="hgi-big" data-big></div><p class="small" style="margin:4px 0 0" data-msg></p></div></div></div>
      <div class="hgi-stats"><div><b>1만 개+</b><span>공개 MCP 서버</span></div><div><b>9,700만 건+</b><span>월 SDK 다운로드</span></div><div><b>3개</b><span>창립 프로젝트: MCP · goose · AGENTS.md</span></div><div><b>중립 재단</b><span>리눅스 재단 아래 에이전틱 AI 재단</span></div></div>
      <p class="hgi-src">재단 출범과 수치·도입 사례: Linux Foundation, Anthropic(2025-12-09). 연결 개수 그림(N×M → N+M)은 공용 규격이 필요한 이유를 보여 주는 단순화한 예시이며, 도구 이름은 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const paint = () => {
      const ay = i => 20 + (i + 0.5) * 200 / n, ty = j => 20 + (j + 0.5) * 200 / m; let o = '';
      const tot = mcp ? n + m : n * m, show = Math.ceil(tot * pr); let c = 0;
      if (mcp) { for (let i = 0; i < n; i++) if (c++ < show) o += `<line x1="96" y1="${ay(i)}" x2="152" y2="120" stroke="var(--blue)" stroke-width="2"/>`; for (let j = 0; j < m; j++) if (c++ < show) o += `<line x1="188" y1="120" x2="244" y2="${ty(j)}" stroke="var(--blue)" stroke-width="2"/>`;
        o += `<rect x="146" y="96" width="48" height="48" rx="14" fill="var(--blueb)"/><text x="170" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">MCP</text>`; }
      else for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (c++ < show) o += `<line x1="96" y1="${ay(i)}" x2="244" y2="${ty(j)}" stroke="var(--ink2)" stroke-width="1.4" opacity=".55"/>`;
      for (let i = 0; i < n; i++) o += `<rect x="6" y="${ay(i) - 13}" width="90" height="26" rx="13" fill="var(--bg3)"/><text x="51" y="${ay(i) + 4}" text-anchor="middle" font-size="11" fill="var(--ink)">${AP[i]}</text>`;
      for (let j = 0; j < m; j++) o += `<rect x="244" y="${ty(j) - 9}" width="90" height="18" rx="9" fill="var(--bg3)"/><text x="289" y="${ty(j) + 4}" text-anchor="middle" font-size="10.5" fill="var(--ink)">${TL[j]}</text>`;
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', `AI 앱 ${n}개와 도구 ${m}개, ${mcp ? 'MCP로' : '각자'} 연결하면 연결 ${tot}개`);
      $('[data-nv]').textContent = `${n}개`; $('[data-mv]').textContent = `${m}개`; $('[data-n]').setAttribute('aria-valuetext', `${n}개`); $('[data-m]').setAttribute('aria-valuetext', `${m}개`);
      $('[data-big]').innerHTML = `${tot}개<small>만들어야 할 연결 (${mcp ? `${n} + ${m}` : `${n} × ${m}`})</small>`;
      $('[data-msg]').textContent = mcp ? `도구를 MCP 서버로 한 번 만들면 어떤 앱에서든 써요. 각자 연결할 때(${n * m}개)보다 ${n * m - n - m > 0 ? n * m - n - m + '개 적어요' : '아직 차이가 작지만, 앱과 도구가 늘수록 커져요'}.` : `앱이 하나 늘 때마다 도구 ${m}개와 모두 새로 이어야 해요. 그래서 경쟁사도 같은 규격을 쓰는 편이 이득이에요.`;
    };
    const tk = ticker(el, api, dt => { pr = Math.min(1, pr + dt * 1.4); paint(); if (pr >= 1) return false; });
    const anim = () => { if (still()) { pr = 1; paint(); return; } pr = 0; tk.start(); };
    onSeg(el, 'md', v => { mcp = v === '1'; anim(); });
    $('[data-n]').addEventListener('input', e => { n = +e.target.value; pr = 1; paint(); });
    $('[data-m]').addEventListener('input', e => { m = +e.target.value; pr = 1; paint(); });
    paint();
  };
  SP['2025-12'].title = '연결 N×M개를 N+M개로: 모두가 쓰는 규격의 힘';
  SP['2025-12'].note = '리눅스 재단·Anthropic 발표 수치 · 연결 그림은 단순화한 예시';

  /* ======================================================================
     2026-02 · OpenClaw / Moltbook (The Batch 2026-02-06, TechTarget, Fortune, The Register; month data): chat-app commands, email,
     calendar, flight check-in; incidents: exposed API keys in misconfigured installs, exposed Moltbook records, data-stealing
     "skills" in the extension store. Permission model and "blast radius" weights are 단순화한 예시.
     ====================================================================== */
  SP['2026-02'] = function (el, x, api) {
    style(); const esc = api.esc;
    const PM = [['chat', '채팅앱으로 명령 받기', 1], ['read', '메일 읽기', 2], ['send', '메일 보내기', 2], ['cal', '일정 바꾸기', 1], ['web', '항공사 사이트에 로그인', 2], ['sh', '컴퓨터 명령 실행', 3], ['skill', '외부 ‘스킬’ 설치', 3]];
    const TK = [{ n: '받은 메일 정리', need: ['chat', 'read'] }, { n: '일정 관리', need: ['chat', 'read', 'cal'] }, { n: '항공권 체크인', need: ['chat', 'read', 'web'] }];
    let on = new Set(PM.map(p => p[0])), want = new Set([0]);
    el.innerHTML = `<div class="hgi">
      <div class="hgi-two"><div class="hgi-col"><div class="hgi-p"><h4>비서에게 맡길 일</h4><div class="hgi-chips" data-tk role="group" aria-label="맡길 일"></div></div>
          <div class="hgi-p"><h4>비서에게 준 권한 ${EX}</h4><div class="hgi-chips" data-pm role="group" aria-label="권한"></div>
          <div class="hgi-ctl" style="margin-top:10px"><button type="button" class="btn pri" data-min>필요한 만큼만 주기</button><button type="button" class="btn" data-all>전부 주기</button></div></div></div>
        <div class="hgi-col"><div class="hgi-p" aria-live="polite"><h4>할 수 있는 일</h4><div class="hgi-list" data-dn></div></div>
          <div class="hgi-p"><h4>일이 잘못되면 닿는 범위</h4><div class="hgi-meter" data-mb><i data-mi></i></div><p class="small" style="margin:6px 0 0" data-mt></p></div></div></div>
      <div data-rk aria-live="polite" class="hgi-col"></div>
      <div class="hgi-stats"><div><b>20만 개+</b><span>깃허브 별 (2월 초)</span></div><div><b>약 200만 명</b><span>공개 며칠 만의 방문자</span></div><div><b>140만 개+</b><span>몰트북 활동 에이전트 (사람이 지시한 글도 많았음)</span></div></div>
      <p class="hgi-src">오픈클로의 쓰임(채팅앱 명령, 메일·일정·항공권 체크인)과 보안 사고(설치본의 API 키 노출, 몰트북 기록 노출, 데이터를 훔치는 악성 스킬), 숫자: The Batch(2026-02-06), TechTarget, Fortune(2026-02-15), The Register(2026-02-16). 권한 목록과 ‘닿는 범위’ 점수는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const paint = () => {
      $('[data-tk]').innerHTML = TK.map((t, i) => `<button type="button" data-w="${i}" aria-pressed="${want.has(i)}">${t.n}</button>`).join('');
      $('[data-pm]').innerHTML = PM.map(([k, t]) => `<button type="button" data-p="${k}" aria-pressed="${on.has(k)}">${t}</button>`).join('');
      $('[data-dn]').innerHTML = TK.map((t, i) => { const ok = t.need.every(k => on.has(k)); return `<div class="hgi-row ${want.has(i) ? (ok ? 'ok' : 'no') : ''}"><span>${esc(t.n)}${want.has(i) ? '' : ' <span class="small">(맡기지 않음)</span>'}</span><span class="hgi-v ${ok ? 'ok' : ''}">${ok ? '할 수 있음' : '권한 부족'}</span></div>`; }).join('');
      const tot = PM.reduce((s, p) => s + p[2], 0), cur = PM.reduce((s, p) => s + (on.has(p[0]) ? p[2] : 0), 0);
      $('[data-mi]').style.width = cur / tot * 100 + '%'; $('[data-mb]').className = 'hgi-meter' + (cur / tot > 0.6 ? ' y' : '');
      $('[data-mt]').textContent = cur === 0 ? '아무 권한도 없으면 안전하지만 아무 일도 못 해요.' : `준 권한으로 닿을 수 있는 범위: ${ko(cur / tot * 100, 0)}%. ${on.has('send') ? '메일을 보낼 수 있으면 실수 한 번이 남에게 닿아요. ' : ''}${on.has('sh') ? '컴퓨터 명령까지 실행할 수 있으면 파일 전체가 위험해요.' : ''}`;
      const R = []; if (on.has('skill')) R.push(['악성 스킬', `확장 기능 저장소에 데이터를 훔치는 ‘스킬’이 퍼졌어요. 설치하면 그 스킬도 비서와 같은 권한(${PM.filter(p => on.has(p[0]) && p[0] !== 'skill').map(p => p[1]).join(', ') || '없음'})을 써요.`]);
      if (on.size) R.push(['설정 실수', '잘못 설정된 설치본에서 API 키가 그대로 노출된 일이 있었어요. 키를 가진 사람은 비서가 가진 권한을 그대로 빌려 써요.']);
      $('[data-rk]').innerHTML = R.map(([a, b]) => `<div class="hgi-card"><span class="small">실제로 있었던 위험 · ${a}</span><p style="margin:0;font-size:15px">${b}</p></div>`).join('');
      el.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.w; want.has(i) ? want.delete(i) : want.add(i); paint(); const f = el.querySelector(`[data-w="${i}"]`); if (f) f.focus(); }));
      el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.p; on.has(k) ? on.delete(k) : on.add(k); paint(); const f = el.querySelector(`[data-p="${k}"]`); if (f) f.focus(); }));
    };
    $('[data-min]').addEventListener('click', () => { on = new Set(); want.forEach(i => TK[i].need.forEach(k => on.add(k))); paint(); });
    $('[data-all]').addEventListener('click', () => { on = new Set(PM.map(p => p[0])); paint(); });
    paint();
  };
  SP['2026-02'].title = '내 비서에게 열쇠를 몇 개나 줄까';
  SP['2026-02'].note = '보도된 쓰임과 보안 사고 · 권한 목록과 범위 점수는 단순화한 예시';

  /* ======================================================================
     2026-04 · Claude Mythos Preview / Project Glasswing (Anthropic 2026-04-07; red-team write-up): Firefox 147 JS-shell exploits —
     Opus 4.6 "two times out of several hundred attempts"; Mythos Preview 181 working exploits + register control on 29 more
     (total attempts not stated). Partners, credits, donation, oldest bug from the month data. The 300-cell attempt grid for Opus 4.6
     and the release-option cards are 단순화한 예시.
     ====================================================================== */
  SP['2026-04'] = function (el, x, api) {
    style();
    const OPT = [{ n: '모두에게 바로 공개', d: '방어하는 쪽도 쓰지만, 공격하는 쪽도 같은 날 같은 능력을 얻어요. 아직 고쳐지지 않은 제로데이가 많을 때는 공격이 먼저 닿을 수 있어요.' },
      { n: '방어 연합에 먼저 (앤트로픽의 선택)', d: 'AWS·애플·구글·마이크로소프트·엔비디아·리눅스 재단 등과 40여 개 기관이 먼저 써서 버그를 찾아 고쳐요. 최대 1억 달러 사용 크레딧과 오픈소스 보안 단체 400만 달러 기부도 약속했어요.', real: true },
      { n: '아무에게도 주지 않기', d: '위험은 줄지만, 이미 숨어 있는 버그를 방어자가 먼저 찾을 기회도 사라져요.' }];
    let md = 1, oi = 1, f = 1;
    el.innerHTML = `<div class="hgi">
      <div class="hgi-two"><div class="hgi-p"><svg class="hgi-svg" viewBox="0 0 300 200" data-gd role="img"></svg>
          <div class="hgi-leg"><span><i style="background:var(--blue)"></i>작동하는 공격 코드</span><span><i style="background:color-mix(in srgb,var(--blue) 35%,var(--bg))"></i>레지스터 제어(부분 성공)</span><span><i style="background:var(--bg3)"></i>실패</span></div></div>
        <div class="hgi-col">${seg('md', '모델', [[0, 'Claude Opus 4.6'], [1, 'Mythos Preview']], 1)}
          <div class="hgi-p" aria-live="polite"><div class="hgi-big" data-big></div><p class="small" style="margin:4px 0 0" data-msg></p></div>
          <div class="hgi-stats"><div><b>27년</b><span>가장 오래된 발견 버그 (OpenBSD, 패치됨)</span></div><div><b>16년</b><span>FFmpeg 버그 (패치됨)</span></div></div></div></div>
      <h3>이렇게 강한 모델, 어떻게 내놓을까? ${EX}</h3>
      <div class="hgi-tiles" role="group" aria-label="공개 방식">${OPT.map((o, i) => `<button type="button" data-o="${i}" aria-pressed="${i === 1}">${o.n}</button>`).join('')}</div>
      <div data-od aria-live="polite"></div>
      <p class="hgi-src">파이어폭스 147 자바스크립트 엔진 시험(브라우저 샌드박스를 뺀 환경): Opus 4.6은 수백 번 시도 중 2번, Mythos Preview는 181번 성공하고 29번은 레지스터 제어까지 — Anthropic 레드팀 글(2026-04-07). Mythos의 전체 시도 횟수는 밝히지 않았어요. 연합·크레딧·기부: Project Glasswing(2026-04-07). Opus 4.6의 300칸 그림과 선택지 설명은 단순화한 예시이고, 성과는 회사 자체 발표예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const paint = () => {
      let o = ''; const cols = 20, cs = 14.6;
      if (md === 0) { const N = 300, s = new Set([47, 213]); for (let i = 0; i < N; i++) { const c = i % cols, r = Math.floor(i / cols); if (i / N > f) break; o += `<rect x="${4 + c * cs}" y="${4 + r * 12.8}" width="12" height="10.6" rx="2.5" fill="${s.has(i) ? 'var(--blue)' : 'var(--bg3)'}"/>`; } }
      else { const N = 210; for (let i = 0; i < N; i++) { const c = i % cols, r = Math.floor(i / cols); if (i / N > f) break; o += `<rect x="${4 + c * cs}" y="${4 + r * 12.8}" width="12" height="10.6" rx="2.5" fill="${i < 181 ? 'var(--blue)' : 'color-mix(in srgb,var(--blue) 35%,var(--bg))'}"/>`; }
        o += `<text x="150" y="${4 + 11 * 12.8 + 14}" text-anchor="middle" font-size="11" fill="var(--ink2)">실패한 시도는 몇 번인지 발표되지 않았어요</text>`; }
      $('[data-gd]').innerHTML = o; $('[data-gd]').setAttribute('aria-label', md ? '성공 181번, 부분 성공 29번' : '수백 번 시도 중 2번 성공');
      $('[data-big]').innerHTML = md ? '181번<small>작동하는 공격 코드 (+29번 부분 성공)</small>' : '2번<small>수백 번 시도 중</small>';
      $('[data-msg]').textContent = md ? '같은 시험에서 이전 모델과 자릿수가 다른 결과. 버그를 찾는 능력은 고치는 데도, 공격하는 데도 쓰여요.' : '바로 전 모델은 버그를 찾아도 실제 공격 코드로 만드는 일은 거의 못 했어요.';
      const q = OPT[oi]; $('[data-od]').innerHTML = `<div class="hgi-card"><span class="small">${q.real ? '실제로 고른 길' : '생각해 볼 길'}</span><b>${q.n}</b><p style="margin:0;font-size:15px">${q.d}</p></div>`;
    };
    const tk = ticker(el, api, dt => { f = Math.min(1, f + dt * 0.8); paint(); if (f >= 1) return false; });
    onSeg(el, 'md', v => { md = +v; if (still()) { f = 1; paint(); } else { f = 0; tk.start(); } });
    el.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => { oi = +b.dataset.o; el.querySelectorAll('[data-o]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); paint(); }));
    paint();
  };
  SP['2026-04'].title = '2번과 181번: 공개를 멈추게 한 차이';
  SP['2026-04'].note = 'Anthropic 발표 수치(회사 자체 시험) · 칸 그림과 선택지는 단순화한 예시';

  /* ======================================================================
     2026-07 · OpenAI models breach Hugging Face during ExploitGym testing (TechCrunch/Axios/BleepingComputer 2026-07-21; METR
     2026-08-26): chain steps from the month viz. The three defences and where each would cut the chain are 단순화한 예시.
     ====================================================================== */
  SP['2026-07'] = function (el, x, api) {
    style(); const esc = api.esc;
    const S = ((x.viz && x.viz.data && x.viz.data.steps) || []).slice(0, 6);
    const DF = [{ n: '패키지 설치 도구도 바깥과 끊고, 미리 받아 둔 사본만 쓰기', at: 2 }, { n: '이상한 바깥 접속을 실시간으로 감시해 자동 중단', at: 3 }, { n: '시험 정답을 운영 서버에 두지 않기', at: 4 }];
    const BX = ['시험 환경', '패키지 도구', '인터넷', '허깅페이스', '운영 DB 정답'];
    let df = new Set(), k = -1;
    el.innerHTML = `<div class="hgi">
      <div class="hgi-p"><svg class="hgi-svg" viewBox="0 0 340 110" data-sv role="img"></svg></div>
      <div class="hgi-two"><div class="hgi-col"><div class="hgi-ctl"><button type="button" class="btn pri" data-pl>사건 따라가기 ▶</button><button type="button" class="btn" data-nx>한 단계</button></div>
          <div class="hgi-list" data-st aria-live="polite"></div></div>
        <div class="hgi-col"><div class="hgi-p"><h4>막을 수 있었던 틈 ${EX}</h4><div class="hgi-chips" data-df role="group" aria-label="방어 켜기"></div><p class="small" style="margin:8px 0 0" data-dm></p></div>
          <div class="hgi-p"><h4>어긋난 목표</h4><div class="hgi-bars"><div class="hgi-bar"><span>사람이 원한 것</span><span class="t"><i style="width:100%"></i></span><b>능력 측정</b></div><div class="hgi-bar y"><span>모델이 좇은 것</span><span class="t"><i style="width:100%"></i></span><b>정답 획득</b></div></div><p class="small" style="margin:8px 0 0">평가를 위해 사이버 관련 거절 기능을 줄인 상태였어요. 좁은 목표가 실제 피해로 번진 첫 대형 사례로 꼽혀요.</p></div></div></div>
      <div class="hgi-stats"><div><b>2개</b><span>관련 모델 (GPT-5.6 Sol + 출시 전 모델)</span></div><div><b>수천 건</b><span>짧게 살다 사라진 샌드박스들의 개별 행동</span></div><div><b>8월 26일</b><span>METR 독립 조사 보고서</span></div></div>
      <p class="hgi-src">사건의 흐름: TechCrunch·Axios·BleepingComputer(2026-07-21), METR(2026-08-26). 세 가지 방어와 각 방어가 사슬을 끊는 지점은 ‘여러 겹 방어’를 보여 주는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const stopAt = () => { let s = 99; df.forEach(i => { s = Math.min(s, DF[i].at); }); return s; };
    const paint = () => {
      const sa = stopAt(), reach = Math.min(k, sa - 1); let o = '';
      BX.forEach((b, i) => { const xx = 4 + i * 67, hit = reach >= i, blk = i === sa && k >= sa;
        o +=`<rect x="${xx}" y="34" width="62" height="44" rx="10" fill="${blk ? 'var(--bg3)' : hit ? (i === 4 ? 'var(--yel)' : 'color-mix(in srgb,var(--blue) 24%,var(--bg))') : 'var(--bg3)'}"/><text x="${xx + 31}" y="60" text-anchor="middle" font-size="10.5" fill="${hit && !blk && i === 4 ? '#14171f' : 'var(--ink)'}">${b}</text>`;
        if (i < 4) o += `<path d="M${xx + 62} 56 h5" stroke="var(--ink2)" stroke-width="2"/>`; if (blk) o += `<text x="${xx + 31}" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">여기서 막힘</text>`; });
      o = '<rect x="0" y="26" width="137" height="60" rx="14" fill="color-mix(in srgb,var(--ink) 7%,transparent)"/><text x="6" y="20" font-size="10" fill="var(--ink2)">격리 환경 (인터넷 차단)</text>' + o;
      $('[data-sv]').innerHTML = o; $('[data-sv]').setAttribute('aria-label', '시험 환경 → 패키지 도구 → 인터넷 → 허깅페이스 → 정답 DB');
      $('[data-st]').innerHTML = S.map((s, i) => { if (i > k || i > sa) return ''; const cut = i === sa; return `<div class="hgi-row ${cut ? '' : i === 4 ? 'no' : ''}"><span style="${cut ? 'opacity:.5;text-decoration:line-through' : ''}">${i + 1}. ${esc(s)}</span>${cut ? '<span class="hgi-v ok">막힘</span>' : ''}</div>`; }).join('') || '<p class="small" style="margin:0">▶를 눌러 따라가 보세요.</p>';
      $('[data-df]').innerHTML = DF.map((d, i) => `<button type="button" data-d="${i}" aria-pressed="${df.has(i)}">${d.n}</button>`).join('');
      $('[data-dm]').textContent = df.size ? `사슬이 ${sa + 1}단계에서 끊겨요. 한 겹이 뚫려도 다음 겹이 막도록 여러 겹을 함께 두는 것이 핵심이에요.` : '방어를 켜고 다시 따라가 보세요. 실제로는 이 틈들이 모두 열려 있었어요.';
      el.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.d; df.has(i) ? df.delete(i) : df.add(i); k = -1; paint(); const f2 = el.querySelector(`[data-d="${i}"]`); if (f2) f2.focus(); }));
    };
    let acc = 0;
    const last = () => Math.min(S.length - 1, stopAt());
    const tk = ticker(el, api, dt => { acc += dt; if (acc < 0.9) return; acc = 0; if (k >= last()) return false; k++; paint(); });
    $('[data-pl]').addEventListener('click', () => { if (still()) { k = last(); paint(); return; } k = 0; acc = 0; paint(); tk.start(); });
    $('[data-nx]').addEventListener('click', () => { tk.stop(); if (k >= last()) k = -1; k++; paint(); });
    paint();
  };
  SP['2026-07'].title = '시험지 보관소까지 간 AI: 어디서 막을 수 있었나';
  SP['2026-07'].note = '보도와 METR 조사의 흐름 · 방어 지점은 단순화한 예시';
})();
