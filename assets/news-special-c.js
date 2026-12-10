/* special scenes (c) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2018-10 BERT masked words · 2019-02 GPT-2 staged release · 2020-11 AlphaFold 2 folding · 2021-01 CLIP matching ·
   2022-03 Chinchilla compute-optimal · 2024-02 Gemini 1.5 needle in a haystack · 2024-11 MCP connector · 2025-07 IMO gold ·
   2026-01 Korea AI Basic Act obligations.
   Facts come from the month object (x) or from the primary sources named in each scene's caption.
   Hand-made parts are tagged "단순화한 예시". Korean UI, 390px, keyboard reachable, prefers-reduced-motion, loops stop with the element. */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const has3D = () => !!(window.THREE && window.HG3D && HG3D.ok && HG3D.ok());
  const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const PAL = () => isDark() ? { ink: 0xeef1fa, ink2: 0xa9b1c6, blue: 0x7d92ff, bg: 0x0c1020 } : { ink: 0x14171f, ink2: 0x4a5162, blue: 0x1f3bd6, bg: 0xffffff };
  const EX = '<span class="hgc-ex">단순화한 예시</span>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const rng = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const ko = (v, d = 1) => (+v).toLocaleString('ko-KR', { maximumFractionDigits: d });
  const CSS = `
.hgc{display:grid;gap:14px}
.hgc h3{font-size:18px;margin:6px 0 0}
.hgc h4{font-size:16px;margin:0 0 8px;line-height:1.35}
.hgc-p{background:var(--bg);border-radius:14px;padding:14px 16px}
.hgc-p p{margin:0;font-size:15px}
.hgc-p p+p{margin-top:8px}
.hgc-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hgc .seg{flex-wrap:wrap;max-width:100%}
.hgc-two{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:14px;align-items:start}
.hgc-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hgc-ex{display:inline-block;font-size:12px;font-weight:600;padding:1px 8px;border-radius:999px;background:var(--bg3);color:var(--ink2);margin-left:6px;vertical-align:2px;white-space:nowrap}
.hgc .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.hgc-sl{display:grid;gap:2px}
.hgc-sl label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}
.hgc-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hgc input[type=range]{width:100%;accent-color:var(--blue);min-height:32px;margin:0}
.hgc-big{font-size:34px;font-weight:700;letter-spacing:-.03em;line-height:1.1;font-variant-numeric:tabular-nums}
.hgc-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hgc-svg{display:block;width:100%;height:auto}
.hgc-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px}
.hgc-stats div{background:var(--bg);border-radius:12px;padding:10px 12px}
.hgc-stats b{display:block;font-size:22px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.2}
.hgc-stats span{font-size:13px;color:var(--ink2)}
.hgc-toks{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:19px;line-height:1.3}
.hgc-toks>span{padding:6px 12px;border-radius:10px;background:var(--bg3);transition:background .3s,color .3s,opacity .3s}
.hgc-toks>span.m{background:var(--blueb);color:#fff;font-weight:700}
.hgc-toks>span.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--bg3) 0 6px,var(--bg2) 6px 12px)}
.hgc-toks>span.new{animation:hgcPop .45s both}
.hgc-toks.sm{font-size:16px;gap:6px}
.hgc-toks.sm>span{padding:4px 9px}
.hgc-cands{display:grid;gap:4px}
.hgc .hgc-cand{display:grid;grid-template-columns:6.6em minmax(0,1fr) 3.3em;gap:10px;align-items:center;min-height:40px;padding:0 10px;border-radius:12px;background:transparent;font-size:15px;font-weight:500;text-align:left;width:100%}
.hgc .hgc-cand:hover{background:var(--bg2)}
.hgc .hgc-cand[aria-pressed=true]{background:var(--bg3);font-weight:700}
.hgc-cand .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hgc-cand .t{height:12px;border-radius:6px;background:var(--bg3);overflow:hidden}
.hgc-cand .t i{display:block;height:100%;border-radius:6px;background:var(--ink2);transition:width .6s cubic-bezier(.2,.8,.2,1)}
.hgc-cand.ans .t i{background:var(--blue)}
.hgc-cand b{text-align:right;font-variant-numeric:tabular-nums}
.hgc-tl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.hgc .hgc-st{display:grid;justify-items:center;gap:4px;padding:10px 6px;border-radius:14px;min-height:0;height:auto;background:var(--bg);font-size:14px;font-weight:500;text-align:center}
.hgc .hgc-st[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.hgc-st i{display:block;border-radius:50%;background:var(--ink2);transition:background .3s}
.hgc-st[aria-pressed=true] i{background:var(--blue)}
.hgc-st b{font-size:16px;font-variant-numeric:tabular-nums}
.hgc-st small{font-size:12px;opacity:.75}
.hgc-dots{display:grid;grid-template-columns:repeat(25,minmax(0,1fr));gap:3px;max-width:420px}
.hgc-dots i{aspect-ratio:1;border-radius:50%;background:var(--bg3);transition:background .25s}
.hgc-dots i.on{background:var(--blue)}
.hgc-fac{display:grid;gap:6px}
.hgc .hgc-fac button{justify-content:flex-start;text-align:left;border-radius:12px;font-size:14px;font-weight:500;min-height:44px;height:auto;padding:8px 12px;line-height:1.35}
.hgc .hgc-fac button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.hgc-stage{position:relative;border-radius:16px;overflow:hidden;background:var(--bg);height:clamp(280px,52vw,420px);touch-action:pan-y}
.hgc-stage>svg{position:absolute;inset:0;width:100%;height:100%}
.hgc-stage canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab}
.hgc-legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--ink2);align-items:center}
.hgc-legend i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:5px;vertical-align:-1px}
.hgc-bars{display:grid;gap:8px}
.hgc-bar{display:grid;grid-template-columns:7.5em minmax(0,1fr) 3.6em;gap:10px;align-items:center;font-size:14px}
.hgc-bar .t{position:relative;height:16px;border-radius:8px;background:var(--bg3)}
.hgc-bar .t i{display:block;height:100%;border-radius:8px;background:var(--ink2);transition:width .5s cubic-bezier(.2,.8,.2,1)}
.hgc-bar.hi .t i{background:var(--blue)}
.hgc-bar .t em{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--yel)}
.hgc-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hgc-pics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.hgc .hgc-pic{display:grid;justify-items:center;gap:4px;padding:8px;min-height:0;height:auto;border-radius:14px;background:var(--bg2);font-size:13px;font-weight:500}
.hgc .hgc-pic svg{width:100%;max-width:92px;height:auto;display:block}
.hgc .hgc-pic[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.hgc .hgc-pic.ok,.hgc .hgc-cap.ok{background:color-mix(in srgb,var(--blue) 16%,var(--bg))}
.hgc-caps{display:flex;flex-wrap:wrap;gap:8px}
.hgc .hgc-cap{border-radius:12px;font-size:15px;font-weight:500;background:var(--bg2)}
.hgc .hgc-cap[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.hgc-cap .k,.hgc-pic .k{font:700 12px var(--mono);color:var(--blue)}
.hgc-mx{display:grid;grid-template-columns:3.4em repeat(4,minmax(0,1fr));gap:4px;font-size:13px}
.hgc-mx>div{border-radius:8px;padding:6px 2px;text-align:center;font-variant-numeric:tabular-nums;transition:background .4s,color .4s}
.hgc-mx .h{color:var(--ink2);font-weight:600;display:flex;align-items:center;justify-content:center;line-height:1.2}
.hgc-mx .h svg{width:30px;height:30px}
.hgc-mx .c.d{box-shadow:inset 0 0 0 2px var(--ink)}
.hgc-plot{position:relative;background:var(--bg);border-radius:14px}
.hgc-hay{display:grid;grid-template-columns:repeat(25,minmax(0,1fr));gap:3px}
.hgc-hay i{aspect-ratio:1;border-radius:3px;background:var(--bg3);cursor:pointer;transition:background .25s,opacity .25s}
.hgc-hay i.in{background:color-mix(in srgb,var(--blue) 30%,var(--bg3))}
.hgc-hay i.scan{background:var(--blue)}
.hgc-hay i.nd{background:var(--yel)!important;box-shadow:0 0 0 2px var(--ink)}
.hgc-doc{position:relative;height:230px;overflow:auto;border-radius:14px;background:var(--bg);padding:6px 14px;scroll-behavior:smooth}
.hgc-doc>div{padding:8px 0;transition:opacity .3s}
.hgc-doc>div.out{opacity:.3}
.hgc-doc>div.scan{background:color-mix(in srgb,var(--blue) 10%,transparent);border-radius:8px}
.hgc-doc small{display:block;font:600 11px var(--mono);color:var(--ink2)}
.hgc-doc i{display:block;height:7px;border-radius:4px;background:var(--bg3);margin:6px 0}
.hgc-doc mark{display:block;background:var(--yel);color:#14171f;border-radius:6px;padding:4px 8px;font-size:14px;margin:6px 0}
.hgc-log{font:13px/1.55 var(--mono);background:var(--bg);border-radius:14px;padding:12px 14px;margin:0;min-height:12em;white-space:pre-wrap;overflow-wrap:anywhere}
.hgc-log div{padding:3px 0;animation:hgcPop .35s both}
.hgc-log .who{font-family:inherit;font-weight:700;color:var(--blue)}
.hgc-log .c{color:var(--ink2)}
.hgc-probs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.hgc-probs>div{background:var(--bg);border-radius:12px;padding:8px 6px;text-align:center;font-size:13px}
.hgc-probs b{display:block;font-size:15px}
.hgc-probs .pts{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;margin-top:6px}
.hgc-probs .pts i{height:9px;border-radius:2px;background:var(--bg3);transition:background .2s}
.hgc-probs .pts i.on{background:var(--blue)}
.hgc-proof{display:grid;gap:6px;counter-reset:st}
.hgc-proof>div{background:var(--bg);border-radius:12px;padding:10px 12px 10px 40px;position:relative;font-size:15px;opacity:.25;transition:opacity .4s}
.hgc-proof>div.on{opacity:1}
.hgc-proof>div::before{counter-increment:st;content:counter(st);position:absolute;left:10px;top:10px;width:22px;height:22px;border-radius:50%;background:var(--bg3);display:grid;place-items:center;font-size:12px;font-weight:700}
.hgc-proof>div.on::before{content:"✓";background:var(--blueb);color:#fff}
.hgc-proof code{background:none;padding:0;white-space:pre-wrap;font-size:13.5px}
.hgc-roles{display:grid;gap:6px}
.hgc .hgc-roles button{display:block;width:100%;text-align:left;border-radius:14px;font-size:15px;font-weight:500;height:auto;min-height:48px;padding:10px 14px;line-height:1.4}
.hgc .hgc-roles button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.hgc-roles button b{display:block;font-size:15px}
.hgc-roles button span{font-size:13px;opacity:.75}
.hgc-ob{display:grid;gap:6px}
.hgc .hgc-ob button{display:grid;grid-template-columns:26px minmax(0,1fr);gap:10px;align-items:start;text-align:left;border-radius:12px;background:var(--bg2);font-size:15px;font-weight:500;height:auto;min-height:48px;padding:10px 12px;line-height:1.4;width:100%}
.hgc-ob button .bx{width:22px;height:22px;border-radius:6px;background:var(--bg3);display:grid;place-items:center;font-size:14px;color:#fff;margin-top:1px}
.hgc-ob button[aria-pressed=true] .bx{background:var(--blueb)}
.hgc-ob button[aria-pressed=true] .tx{color:var(--ink2);text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--ink2) 50%,transparent)}
.hgc-ob button small{display:block;color:var(--ink2);font-size:12px;font-weight:600;margin-top:2px}
.hgc-ob h4{margin:8px 0 2px;font-size:14px;color:var(--ink2)}
.hgc-meter{height:10px;border-radius:5px;background:var(--bg3);overflow:hidden}
.hgc-meter i{display:block;height:100%;background:var(--blue);border-radius:5px;transition:width .4s}
@keyframes hgcPop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(max-width:760px){.hgc-two{grid-template-columns:minmax(0,1fr)}.hgc-big{font-size:28px}}
@media(max-width:520px){.hgc .seg{border-radius:18px}.hgc .seg button{padding:0 10px;font-size:14px}.hgc-toks{font-size:17px}.hgc .hgc-cand{grid-template-columns:5.6em minmax(0,1fr) 3em;padding:0 6px}.hgc-pics{gap:5px}.hgc .hgc-pic{padding:5px;font-size:12px}.hgc-st b{font-size:14px}.hgc-probs{grid-template-columns:repeat(3,minmax(0,1fr))}.hgc-bar{grid-template-columns:5.8em minmax(0,1fr) 3.2em}.hgc-mx{grid-template-columns:2.6em repeat(4,minmax(0,1fr));font-size:12px}.hgc-mx .h svg{width:24px;height:24px}}
@media(prefers-reduced-motion:reduce){.hgc *{animation:none!important;transition:none!important}.hgc-doc{scroll-behavior:auto}}`;
  const style = () => { if (document.getElementById('hgc-css')) return; const s = document.createElement('style'); s.id = 'hgc-css'; s.textContent = CSS; document.head.appendChild(s); };
  /* rAF loop tied to the element's life; fn(dt) returning false stops it */
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const pressAll = (root, sel, test) => root.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', String(!!test(b))));

  /* ======================================================================
     2018-10 · BERT: hide a word, read left-only vs both sides (probabilities 단순화한 예시)
     Training detail (15% of tokens chosen; of those 80% → [MASK], 10% random, 10% unchanged): BERT paper §3.1,
     https://arxiv.org/abs/1810.04805
     ====================================================================== */
  const BS = [
    { toks: ['어제', '[M]', '책을', '세', '권', '빌렸다'], m: 1, ans: '도서관에서',
      cand: ['도서관에서', '서점에서', '학교에서', '친구에게', '집에서', '인터넷으로'],
      p: [[7, 4, 14, 9, 11, 5], [25, 27, 9, 8, 4, 6], [27, 28, 7, 8, 3, 6], [29, 29, 6, 8, 3, 6], [71, 2, 5, 14, 1, 1]],
      why: '‘빌렸다’를 보는 순간 서점(사는 곳)이 확 줄고 도서관이 올라가요. 결정적인 단서가 빈칸보다 한참 오른쪽에 있었어요.' },
    { toks: ['[M]', '짖으면서', '꼬리를', '흔들었다'], m: 0, ans: '강아지가',
      cand: ['강아지가', '개가', '백구가', '고양이가', '나는', '오늘'],
      p: [[3, 2, 1, 2, 6, 5], [41, 33, 6, 1, 0.3, 0.5], [46, 36, 6, 1, 0.2, 0.3], [48, 37, 6, 1, 0.1, 0.2]],
      why: '빈칸이 문장 맨 앞이면 왼쪽에는 아무것도 없어요. 왼쪽만 읽는 모델은 그냥 흔한 첫 단어를 찍을 수밖에 없지만, 오른쪽 ‘짖으면서’ 한 단어로 답이 거의 정해져요.' },
    { toks: ['목이', '말라서', '냉장고에서', '시원한', '[M]', '꺼내', '벌컥벌컥', '마셨다'], m: 4, ans: '물을',
      cand: ['물을', '음료수를', '우유를', '콜라를', '수박을', '아이스크림을'],
      p: [[30, 14, 10, 7, 11, 9], [33, 16, 11, 8, 10, 9], [52, 20, 12, 8, 1, 1], [55, 20, 12, 9, 0.5, 0.5]],
      why: '왼쪽만 봐도 ‘물’이 유력하지만, ‘벌컥벌컥 마셨다’를 보면 먹는 것(수박, 아이스크림)이 떨어져 나가요. 양쪽을 보면 확신이 커져요.' }
  ];
  const BTRAIN = '구글 연구진은 문장 속 단어 일부를 가리고 그 단어를 맞히는 연습으로 모델이 양쪽 문맥을 함께 보도록 가르쳤다 이 방법 덕분에 BERT는 여러 언어 시험에서 기록을 새로 썼다'.split(' ');
  SP['2018-10'] = function (el, x, api) {
    style(); const esc = api.esc;
    let si = 0, mode = 'both', k = 0, guess = -1, shown = false, prevK = -1, tm = 0, maskSet = [], maskShow = false;
    const R = () => BS[si].toks.length - 1 - BS[si].m;
    el.innerHTML = `<div class="hgc">
      <div class="hgc-ctl"><div class="seg" role="group" aria-label="문장 고르기">${BS.map((s, i) => `<button data-s="${i}" aria-pressed="${i === 0}">문장 ${i + 1}</button>`).join('')}</div>
        <div class="seg" role="group" aria-label="읽는 방향"><button data-m="left" aria-pressed="false">← 왼쪽만 (GPT식)</button><button data-m="both" aria-pressed="true">↔ 양쪽 (BERT식)</button></div></div>
      <div class="hgc-p"><div class="hgc-toks" data-sent></div></div>
      <div class="hgc-sl"><label for="hgc-bk">빈칸 오른쪽에서 보이는 단어 <span data-kv></span></label><input id="hgc-bk" type="range" min="0" step="1" value="0" data-k></div>
      <div class="hgc-two"><div class="hgc-p"><h4>빈칸에 들어갈 말, 모델의 추측 ${EX}</h4><div class="hgc-cands" data-c role="group" aria-label="후보. 눌러서 내 추측 고르기"></div></div>
        <div class="hgc-p" data-msg aria-live="polite"></div></div>
      <div class="hgc-ctl"><button class="btn pri" data-play>▶ 오른쪽 단어 하나씩 열기</button><button data-reveal>정답 보기</button></div>
      <h3>BERT의 연습 문제: 단어의 15%를 가리고 맞히기</h3>
      <div class="hgc-p"><div class="hgc-toks sm" data-mask></div><div class="hgc-ctl" style="margin-top:12px"><button data-remask>다른 단어 가리기</button><button data-mshow aria-pressed="false">가린 단어 보기</button></div>
        <p class="small" style="margin-top:8px">정답이 따로 필요 없어요. 글만 있으면 스스로 문제를 만들 수 있어서, BERT는 책 8억 단어와 위키백과 25억 단어로 이 연습을 했어요.</p></div>
      <p class="hgc-src">후보와 확률은 단순화한 예시예요(손으로 정한 숫자). 실제 BERT는 영어 낱말 조각(토큰) 단위로, 고른 토큰의 80%는 [MASK]로, 10%는 아무 단어로 바꾸고 10%는 그대로 둬요. 출처: Devlin 외, “BERT: Pre-training of Deep Bidirectional Transformers”(arXiv 1810.04805, 2018-10-11) 3.1절 · 학습 자료 크기는 같은 논문.</p></div>`;
    const $ = s => el.querySelector(s), sl = $('[data-k]'), playB = $('[data-play]');
    const draw = () => {
      const S = BS[si], r = R(), kk = mode === 'left' ? 0 : k;
      sl.max = r; sl.value = kk; sl.disabled = mode === 'left';
      $('[data-kv]').textContent = mode === 'left' ? '왼쪽만 보는 모드: 0개' : `${kk} / ${r}개`;
      sl.setAttribute('aria-valuetext', `오른쪽 단어 ${kk}개 보임`);
      $('[data-sent]').innerHTML = S.toks.map((t, i) => {
        if (i === S.m) return `<span class="m">${shown ? esc(S.ans) : '[ ? ]'}<span class="sr">${shown ? '' : '빈칸'}</span></span>`;
        if (i > S.m && i - S.m > kk) return `<span class="hid"><span aria-hidden="true">${esc(t)}</span><span class="sr">가려진 단어</span></span>`;
        return `<span class="${i > S.m && i - S.m === kk && kk > prevK ? 'new' : ''}">${esc(t)}</span>`;
      }).join('');
      const p = S.p[kk], mx = Math.max(...p), ai = S.cand.indexOf(S.ans);
      const C = $('[data-c]');
      if (!C.children.length || C.dataset.si !== String(si)) {
        C.dataset.si = si;
        C.innerHTML = S.cand.map((c, i) => `<button class="hgc-cand" data-g="${i}" aria-pressed="false"><span class="n">${esc(c)}</span><span class="t"><i></i></span><b></b></button>`).join('');
        C.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { guess = +b.dataset.g; draw(); }));
      }
      [...C.children].forEach((b, i) => { b.querySelector('i').style.width = (p[i] / mx * 100).toFixed(1) + '%'; b.querySelector('b').textContent = (p[i] < 1 ? '<1' : Math.round(p[i])) + '%'; b.classList.toggle('ans', shown && i === ai); b.setAttribute('aria-pressed', String(i === guess)); b.setAttribute('aria-label', `${S.cand[i]} ${Math.round(p[i])}퍼센트${i === guess ? ', 내 추측' : ''}`); });
      const top = p.indexOf(mx), left = S.toks.slice(0, S.m).join(' ');
      let m = mode === 'left'
        ? `<h4>왼쪽만 보면</h4><p>${left ? `‘${esc(left)}’까지만 보고 맞혀요.` : '빈칸 왼쪽에 단어가 하나도 없어요.'} 가장 그럴듯한 말은 ‘${esc(S.cand[top])}’(${Math.round(mx)}%)예요.</p><p class="small">GPT처럼 왼쪽에서 오른쪽으로 쓰는 모델은 학습할 때 뒤쪽 단어를 볼 수 없어요. ‘양쪽’을 눌러 보세요.</p>`
        : `<h4>양쪽을 보면 · 오른쪽 ${kk}단어</h4><p>지금 1위는 ‘${esc(S.cand[top])}’(${Math.round(mx)}%)예요.${kk === R() ? ' ' + esc(S.why) : ' 오른쪽 단어를 더 열면 추측이 어떻게 바뀌는지 보세요.'}</p>`;
      if (guess >= 0) m += `<p class="small">내 추측: ‘${esc(S.cand[guess])}’${shown ? (guess === ai ? ' · 정답!' : ` · 정답은 ‘${esc(S.ans)}’`) : ' · ‘정답 보기’로 확인해 보세요.'}</p>`;
      else m += '<p class="small">후보를 눌러 내 추측을 먼저 골라 보세요.</p>';
      $('[data-msg]').innerHTML = m; prevK = kk;
    };
    const tk = ticker(el, api, dt => { tm += dt; if (tm < 0.9) return; tm = 0; if (k >= R()) { stop(); return false; } k++; draw(); if (k >= R()) { stop(); return false; } });
    const stop = () => { tk.stop(); playB.textContent = '▶ 오른쪽 단어 하나씩 열기'; };
    playB.addEventListener('click', () => {
      if (tk.on) return stop();
      if (mode === 'left') { mode = 'both'; pressAll(el, '[data-m]', b => b.dataset.m === 'both'); }
      if (still()) { k = R(); draw(); return; }
      k = 0; prevK = -1; tm = 0; draw(); playB.textContent = '❚❚ 멈춤'; tk.start();
    });
    sl.addEventListener('input', () => { stop(); k = +sl.value; draw(); });
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { stop(); si = +b.dataset.s; k = mode === 'left' ? 0 : 0; guess = -1; shown = false; prevK = 99; pressAll(el, '[data-s]', o => o === b); draw(); }));
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { stop(); mode = b.dataset.m; if (mode === 'both' && k === 0) k = R(); prevK = 99; pressAll(el, '[data-m]', o => o === b); draw(); }));
    $('[data-reveal]').addEventListener('click', () => { shown = !shown; $('[data-reveal]').textContent = shown ? '정답 가리기' : '정답 보기'; draw(); });
    /* masked-LM practice */
    const r = rng(7);
    const remask = () => { const n = BTRAIN.length, c = Math.max(1, Math.round(n * 0.15)), set = new Set(); while (set.size < c) set.add(Math.floor(r() * n)); maskSet = [...set]; drawMask(); };
    const drawMask = () => { $('[data-mask]').innerHTML = BTRAIN.map((w, i) => maskSet.includes(i) ? `<span class="m">${maskShow ? esc(w) : '[MASK]'}</span>` : `<span>${esc(w)}</span>`).join(''); };
    $('[data-remask]').addEventListener('click', remask);
    $('[data-mshow]').addEventListener('click', e => { maskShow = !maskShow; e.currentTarget.setAttribute('aria-pressed', String(maskShow)); drawMask(); });
    remask(); draw();
  };
  SP['2018-10'].title = '빈칸 맞히기: 왼쪽만 vs 양쪽';
  SP['2018-10'].note = '확률은 단순화한 예시 · 방법은 BERT 논문';

  /* ======================================================================
     2019-02 · GPT-2 staged release
     Sizes/dates: 124M (2019-02-14), 355M (2019-05), 774M (2019-08-20), 1.5B (2019-11-05).
       https://openai.com/index/better-language-models/ (Feb; small model announced as 117M)
       https://openai.com/index/gpt-2-6-month-follow-up/ (2019-08-20: "staged release of our medium 355M model in May", 774M now)
       https://openai.com/index/gpt-2-1-5b-release/ (2019-11-05: credibility 6.91/10 vs 6.72 (774M), 6.07 (355M), Cornell survey;
       detector ~95% "not high enough accuracy for standalone detection"; "We've seen no strong evidence of misuse so far.")
       openai/gpt-2 README: 117M/345M were later corrected to 124M/355M.
     The balance weights are 단순화한 예시.
     ====================================================================== */
  const G2 = [
    { d: '2019-02-14', n: 124e6, nm: '1억 2,400만', lab: '작은 모델', did: '악용 우려를 이유로 전체 모델 대신 가장 작은 모델만 공개했어요. 큰 모델이 쓴 글은 예시로만 보여 줬어요. (발표 당시에는 1억 1,700만으로 표기했다가 나중에 1억 2,400만으로 바로잡았어요.)', knew: '아직 아는 것이 거의 없었어요. 이렇게 그럴듯한 글을 쓰는 공개 모델은 처음이었어요.' },
    { d: '2019-05', n: 355e6, nm: '3억 5,500만', lab: '중간 모델', did: '5월에 중간 크기 모델을 공개했어요. 큰 모델은 계속 보류했어요.', knew: '작은 모델이 풀린 뒤 몇 달 동안 지켜보며 다음 단계를 정했어요.' },
    { d: '2019-08-20', n: 774e6, nm: '7억 7,400만', lab: '큰 모델', did: '8월 20일 7억 7,400만 모델을 공개하고, 6개월 동안 배운 점을 보고서로 냈어요.', knew: '그사이 다른 곳에서도 비슷한 크기의 모델이 나오기 시작했어요.' },
    { d: '2019-11-05', n: 1.5e9, nm: '15억', lab: '전체 모델', did: '11월 5일 15억 전체 모델을 공개하며 단계적 공개를 마쳤어요.', knew: '코넬대 조사에서 사람들이 매긴 글의 ‘믿을 만함’ 점수(10점 만점)는 15억 6.91, 7억 7,400만 6.72, 3억 5,500만 6.07이었어요. 기계가 쓴 글을 가려내는 탐지기는 약 95%를 맞혔지만 “혼자 쓰기엔 부족한” 수준이었어요. 그리고 “지금까지 악용의 강한 증거는 보지 못했다”고 밝혔어요.' }
  ];
  const G2F = [
    { s: 'open', w: 2, t: '다른 연구자가 결과를 직접 확인하고 재현할 수 있어요' },
    { s: 'open', w: 2, t: '기계가 쓴 글을 가려낼 탐지기를 만들려면 모델이 필요해요' },
    { s: 'open', w: 1, t: '비슷한 모델은 어차피 곧 다른 곳에서도 나와요' },
    { s: 'hold', w: 2, t: '가짜 뉴스나 스팸을 싸게 대량으로 만들 수 있어요' },
    { s: 'hold', w: 2, t: '사람들이 기계가 쓴 글을 진짜로 믿을 수 있어요' },
    { s: 'hold', w: 1, t: '한번 공개하면 되돌릴 수 없어요' }
  ];
  SP['2019-02'] = function (el, x, api) {
    style(); const esc = api.esc;
    let st = 0, on = new Set(), real = false;
    el.innerHTML = `<div class="hgc">
      <div class="hgc-tl" role="group" aria-label="공개 단계 고르기">${G2.map((g, i) => { const s = Math.round(10 + 26 * Math.sqrt(g.n / 1.5e9)); return `<button class="hgc-st" data-st="${i}" aria-pressed="${i === 0}"><i style="width:${s}px;height:${s}px"></i><b>${g.nm}</b><small>${g.d.replace(/-/g, '.')}</small></button>`; }).join('')}</div>
      <div class="hgc-p"><div class="hgc-ctl" style="justify-content:space-between"><h4 style="margin:0" data-h></h4><span class="small">점 하나 = 파라미터 1천만 개</span></div><div class="hgc-dots" data-dots aria-hidden="true" style="margin-top:10px">${'<i></i>'.repeat(150)}</div></div>
      <h3>내가 OpenAI라면, 이 단계에서 공개할까?</h3>
      <div class="hgc-two"><div class="hgc-p"><svg class="hgc-svg" viewBox="0 0 360 190" data-bal role="img" aria-label="저울"></svg><p class="small" data-verdict aria-live="polite" style="text-align:center;margin-top:4px"></p></div>
        <div class="hgc-fac"><span class="small">이유를 눌러 저울에 올려 보세요 ${EX}</span>${G2F.map((f, i) => `<button data-f="${i}" aria-pressed="false">${f.s === 'open' ? '공개 ·' : '보류 ·'} ${esc(f.t)}</button>`).join('')}</div></div>
      <div class="hgc-ctl"><button class="btn pri" data-real aria-expanded="false">실제로는 어떻게 했을까?</button></div>
      <div class="hgc-p" data-out aria-live="polite" hidden></div>
      <p class="hgc-src">크기·날짜: OpenAI “Better language models and their implications”(2019-02-14), “GPT-2: 6-month follow-up”(2019-08-20, 5월 355M 공개), “GPT-2: 1.5B release”(2019-11-05, 신뢰도 점수·탐지기·악용 증거) · 117M/345M을 124M/355M으로 정정한 내용은 openai/gpt-2 저장소 안내문. 저울 무게는 단순화한 예시예요.</p></div>`;
    const $ = s => el.querySelector(s);
    const bal = () => {
      let o = 0, h = 0; on.forEach(i => { if (G2F[i].s === 'open') o += G2F[i].w; else h += G2F[i].w; });
      const ang = clamp((h - o) * 4.5, -16, 16), cx = 180, cy = 92;
      const stack = (n, sx) => { let s = ''; for (let j = 0; j < n; j++) s += `<rect x="${sx - 22}" y="${cy - 14 - j * 12}" width="44" height="10" rx="3" fill="${sx < cx ? 'var(--blue)' : 'var(--ink2)'}"/>`; return s; };
      $('[data-bal]').innerHTML = `<path d="M${cx} ${cy + 6}L${cx - 26} 172H${cx + 26}Z" fill="var(--bg3)"/><rect x="${cx - 70}" y="172" width="140" height="8" rx="4" fill="var(--bg3)"/>
        <g style="transform:rotate(${ang}deg);transform-origin:${cx}px ${cy}px;transition:transform .6s cubic-bezier(.3,1.4,.5,1)">
          <rect x="${cx - 140}" y="${cy - 3}" width="280" height="6" rx="3" fill="var(--ink)"/><circle cx="${cx}" cy="${cy}" r="7" fill="var(--ink)"/>
          <path d="M${cx - 160} ${cy}h80" stroke="var(--ink2)" stroke-width="2"/>${stack(o, cx - 120)}<path d="M${cx + 80} ${cy}h80" stroke="var(--ink2)" stroke-width="2"/>${stack(h, cx + 120)}
          <text x="${cx - 120}" y="${cy + 24}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--blue)">공개 ${o}</text><text x="${cx + 120}" y="${cy + 24}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink2)">보류 ${h}</text></g>`;
      $('[data-bal]').setAttribute('aria-label', `저울: 공개 쪽 ${o}, 보류 쪽 ${h}`);
      $('[data-verdict]').textContent = !on.size ? '아직 저울이 비어 있어요.' : o > h ? '내 판단: 공개하자' : h > o ? '내 판단: 아직 보류하자' : '팽팽해요. 그래서 OpenAI는 ‘조금씩’ 공개했어요.';
    };
    const draw = () => {
      const g = G2[st];
      pressAll(el, '[data-st]', b => +b.dataset.st === st);
      $('[data-h]').textContent = `${st + 1}단계 · ${g.lab} · 파라미터 ${g.nm}개`;
      const lit = Math.round(g.n / 1e7); el.querySelectorAll('[data-dots] i').forEach((d, i) => d.classList.toggle('on', i < lit));
      const out = $('[data-out]'); out.hidden = !real; $('[data-real]').setAttribute('aria-expanded', String(real));
      out.innerHTML = `<h4>${g.d.replace(/-/g, '.')} · 실제 선택</h4><p>${esc(g.did)}</p><p class="small">그때 알던 것: ${esc(g.knew)}</p>`;
      bal();
    };
    el.querySelectorAll('[data-st]').forEach(b => b.addEventListener('click', () => { st = +b.dataset.st; real = false; draw(); }));
    el.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.f; if (on.has(i)) on.delete(i); else on.add(i); b.setAttribute('aria-pressed', String(on.has(i))); bal(); }));
    $('[data-real]').addEventListener('click', () => { real = !real; draw(); });
    draw();
  };
  SP['2019-02'].title = '단계적 공개: 124M에서 1.5B까지';
  SP['2019-02'].note = 'OpenAI 발표 날짜·수치 · 저울은 단순화한 예시';

  /* ======================================================================
     2020-11 · AlphaFold 2: a chain folds (shape 단순화한 예시) + GDT game (GDT_TS = mean % of residues within 1, 2, 4, 8 Å)
     Scores from the month data (median GDT 92.4 all targets, 87.0 free modelling, ~90 ≈ experimental, ~1.6 Å error).
     Coordinates are in ångström: helix radius 2.3 Å, rise 1.5 Å, 100° per residue (≈3.8 Å between Cα).
     ====================================================================== */
  function chainModel() {
    const fold = [], ss = [];
    const helix = (n, x0, y0, dir) => { for (let i = 0; i < n; i++) { const a = i * 100 * Math.PI / 180; fold.push([x0 + 2.3 * Math.cos(a), y0 + dir * 1.5 * i, 2.3 * Math.sin(a)]); ss.push('h'); } };
    const strand = (n, x0, y0, dir, z0) => { for (let i = 0; i < n; i++) { fold.push([x0, y0 + dir * 3.3 * i, z0 + (i % 2 ? 0.9 : -0.9)]); ss.push('s'); } };
    const loop = (n, ctl) => { const a = fold[fold.length - 1]; return b => { for (let j = 1; j <= n; j++) { const t = j / (n + 1), u = 1 - t; fold.push([0, 1, 2].map(d => u * u * a[d] + 2 * u * t * ctl[d] + t * t * b[d])); ss.push('l'); } }; };
    helix(14, -5, -10, 1);
    let L = loop(4, [0, 17, -2]); L([5 + 2.3, 9.5, 0]);
    helix(14, 5, 9.5, -1);
    L = loop(4, [2, -16, 6]); L([-4, -10, 9]);
    strand(7, -4, -10, 1, 9);
    L = loop(2, [-1, 14, 10]); L([1, 9.8, 9]);
    strand(7, 1, 9.8, -1, 9);
    const n = fold.length, c = [0, 1, 2].map(d => fold.reduce((s, p) => s + p[d], 0) / n);
    fold.forEach(p => { for (let d = 0; d < 3; d++) p[d] -= c[d]; });
    const straight = fold.map((_, i) => [(i - (n - 1) / 2) * 1.35, i % 2 ? 1.75 : -1.75, Math.sin(i * 0.5) * 1.2]);
    /* smooth unit-RMS noise for the "prediction" */
    const r = rng(11), g = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r());
    let raw = fold.map(() => [g(), g(), g()]);
    raw = raw.map((_, i) => [0, 1, 2].map(d => { let s = 0, w = 0; for (let j = -2; j <= 2; j++) { const q = raw[i + j]; if (q) { s += q[d]; w++; } } return s / w; }));
    raw = raw.map((q, i) => q.map(v => v * (ss[i] === 'l' ? 2.4 : 0.55))); /* loops wobble more than the packed core (단순화한 예시) */
    const rms = Math.sqrt(raw.reduce((s, q) => s + q[0] * q[0] + q[1] * q[1] + q[2] * q[2], 0) / n);
    const noise = raw.map(q => q.map(v => v / rms));
    return { fold, ss, straight, noise, n };
  }
  function foldGL(box, api) {
    const T = THREE, P = PAL(), r = new T.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); box.appendChild(r.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, 0.1, 1000);
    sc.add(new T.HemisphereLight(0xffffff, 0x50586a, 0.9)); const sun = new T.DirectionalLight(0xffffff, 0.75); sun.position.set(20, 30, 40); sc.add(sun);
    const grp = new T.Group(); sc.add(grp);
    const M = { h: new T.MeshStandardMaterial({ color: P.blue, roughness: 0.35 }), s: new T.MeshStandardMaterial({ color: 0xffc933, roughness: 0.45 }), l: new T.MeshStandardMaterial({ color: P.ink2, roughness: 0.6 }) };
    const sg = new T.SphereGeometry(1, 18, 12), tubeM = new T.MeshStandardMaterial({ color: P.ink2, roughness: 0.55 }), ghostM = new T.MeshBasicMaterial({ color: P.ink2, transparent: true, opacity: 0.22, depthWrite: false });
    let balls = null, tube = null, ghost = null, dead = false;
    const tubeOf = (pts, rad, mat) => { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2]))); return new T.Mesh(new T.TubeGeometry(c, pts.length * 5, rad, 8, false), mat); };
    const size = () => { const W = box.clientWidth, H = box.clientHeight; if (!W || !H || dead) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(size); ro.observe(box); size();
    let dist = 60;
    return {
      cv: r.domElement,
      set(pts, ss, gpts, yaw, pitch) {
        if (dead) return;
        if (!balls) balls = ss.map(k => { const m = new T.Mesh(sg, M[k]); m.scale.setScalar(k === 'l' ? 0.75 : 0.95); grp.add(m); return m; });
        pts.forEach((p, i) => balls[i].position.set(p[0], p[1], p[2]));
        if (tube) { grp.remove(tube); tube.geometry.dispose(); } tube = tubeOf(pts, 0.38, tubeM); grp.add(tube);
        if (ghost) { grp.remove(ghost); ghost.geometry.dispose(); ghost = null; } if (gpts) { ghost = tubeOf(gpts, 1.1, ghostM); grp.add(ghost); }
        let rad = 0; pts.forEach(p => { rad = Math.max(rad, Math.hypot(p[0], p[1], p[2])); });
        const want = (rad + 3) / Math.sin(cam.fov * Math.PI / 360) * (cam.aspect < 1 ? 1 / Math.max(0.55, cam.aspect) : 1) * 0.95;
        dist = want; grp.rotation.set(pitch, yaw, 0);
        cam.position.set(0, 0, dist); cam.lookAt(0, 0, 0); r.render(sc, cam);
      },
      kill() { if (dead) return; dead = true; ro.disconnect(); sc.traverse(o => { if (o.geometry) o.geometry.dispose(); }); [sg, tubeM, ghostM, M.h, M.s, M.l].forEach(m => m.dispose && m.dispose()); r.dispose(); r.domElement.remove(); }
    };
  }
  function foldSVG(box) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 400 300'); svg.setAttribute('aria-hidden', 'true'); box.appendChild(svg);
    const col = { h: 'var(--blue)', s: 'var(--yel)', l: 'var(--ink2)' };
    const proj = (pts, yaw, pitch) => pts.map(p => { const c = Math.cos(yaw), s = Math.sin(yaw), x1 = p[0] * c + p[2] * s, z1 = -p[0] * s + p[2] * c, cp = Math.cos(pitch), sp = Math.sin(pitch), y1 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp; return [x1, y1, z2]; });
    return {
      cv: svg,
      set(pts, ss, gpts, yaw, pitch) {
        const q = proj(pts, yaw, pitch); let rad = 0; q.forEach(p => { rad = Math.max(rad, Math.hypot(p[0], p[1])); });
        const k = 130 / (rad + 3), X = p => 200 + p[0] * k, Y = p => 150 - p[1] * k;
        let o = '';
        if (gpts) o += `<path d="${proj(gpts, yaw, pitch).map((p, i) => (i ? 'L' : 'M') + X(p).toFixed(1) + ' ' + Y(p).toFixed(1)).join('')}" fill="none" stroke="var(--ink2)" stroke-opacity=".22" stroke-width="${(2.2 * k).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`;
        o += `<path d="${q.map((p, i) => (i ? 'L' : 'M') + X(p).toFixed(1) + ' ' + Y(p).toFixed(1)).join('')}" fill="none" stroke="var(--ink2)" stroke-width="${Math.max(1, .7 * k).toFixed(1)}" stroke-linejoin="round"/>`;
        q.map((p, i) => [p, i]).sort((a, b) => a[0][2] - b[0][2]).forEach(([p, i]) => { o += `<circle cx="${X(p).toFixed(1)}" cy="${Y(p).toFixed(1)}" r="${Math.max(2, (ss[i] === 'l' ? .75 : .95) * k).toFixed(1)}" fill="${col[ss[i]]}" stroke="var(--bg)" stroke-width="1"/>`; });
        svg.innerHTML = o;
      },
      kill() { svg.remove(); }
    };
  }
  SP['2020-11'] = function (el, x, api) {
    style();
    const C = chainModel(), V = x.viz && x.viz.data && x.viz.data.items || [], all = (V[0] || {}).value || 92.4, fm = (V[1] || {}).value || 87, hum = (x.viz && x.viz.data && x.viz.data.human) || 90;
    let t = 0, err = 1.6, ghostOn = true, yaw = 0.5, pitch = 0.25, view = null, vis = true;
    el.innerHTML = `<div class="hgc">
      <div class="hgc-two"><div class="hgc-stage" data-st role="img" aria-label="단백질 사슬 그림"></div>
        <div style="display:grid;gap:12px">
          <div class="hgc-p"><h4>아미노산 사슬이 접혀요 ${EX}</h4><p class="small">단백질은 아미노산이 줄줄이 이어진 사슬이에요. 이 사슬이 어떤 모양으로 접히는지가 단백질이 하는 일을 정해요. AlphaFold 2는 아미노산 순서만 보고 이 모양을 예측했어요.</p>
            <div class="hgc-legend" style="margin-top:8px"><span><i style="background:var(--blue)"></i>나선</span><span><i style="background:var(--yel)"></i>병풍(가닥)</span><span><i style="background:var(--ink2)"></i>고리</span><span><i style="background:var(--bg3)"></i>정답 모양</span></div></div>
          <div class="hgc-sl"><label for="hgc-ft">접힘 <span data-tv></span></label><input id="hgc-ft" type="range" min="0" max="100" step="1" value="0" data-t></div>
          <div class="hgc-ctl"><button class="btn pri" data-play>▶ 접기</button><button data-ghost aria-pressed="true">정답 겹쳐 보기</button></div></div></div>
      <h3>얼마나 정확해야 ‘풀었다’고 할까? GDT 점수</h3>
      <div class="hgc-two"><div class="hgc-p"><div class="hgc-sl"><label for="hgc-fe">예측 오차 (정답과의 평균 거리) <span data-ev></span></label><input id="hgc-fe" type="range" min="0.3" max="10" step="0.1" value="1.6" data-e></div>
          <div class="hgc-big" style="margin-top:8px" data-gdt aria-live="polite"></div>
          <p class="small">GDT는 원자(여기선 아미노산 하나당 한 점)가 정답 위치에서 1·2·4·8옹스트롬 안에 들어온 비율을 평균한 점수예요(0~100). 1옹스트롬 = 0.1나노미터, 원자 하나 크기쯤이에요.</p></div>
        <div class="hgc-p"><h4>CASP14 실제 성적 (중앙값 GDT)</h4><div class="hgc-bars" data-bars></div><p class="small" style="margin-top:8px">노란 선: 약 ${hum}점 = 실험으로 구한 구조와 견줄 만한 수준(존 몰트).</p></div></div>
      <p class="hgc-src">사슬 모양과 ‘지금 예측’ 점수는 단순화한 예시(나선 반지름 2.3Å·한 칸 1.5Å로 만든 가상의 52개 사슬, 겹쳐 맞추기 생략)예요. 실제 성적은 딥마인드 발표(2020-11-30)와 Proteins 논문(2021)의 숫자예요: 전체 ${all}, 자유 모델링 ${fm}, 평균 오차 약 1.6Å.</p></div>`;
    const $ = s => el.querySelector(s), box = $('[data-st]'), tS = $('[data-t]'), playB = $('[data-play]');
    try { view = has3D() ? foldGL(box, api) : null; } catch (e) { view = null; }
    if (!view) view = foldSVG(box);
    api.cleanup(() => view && view.kill());
    const pts = () => C.fold.map((f, i) => { const s = C.straight[i], d = (i / C.n) * 0.35, u = smooth((t - d) / 0.65), b = Math.sin(Math.PI * u) * 6; const e = err * smooth(t); return [0, 1, 2].map(k => s[k] + (f[k] - s[k]) * u + (k === 2 ? b : 0) + C.noise[i][k] * e); });
    const gdt = () => { const ds = C.noise.map(q => err * Math.hypot(q[0], q[1], q[2])); return [1, 2, 4, 8].reduce((s, c) => s + ds.filter(v => v <= c).length / C.n, 0) / 4 * 100; };
    const render = () => view.set(pts(), C.ss, ghostOn && t > 0.98 ? C.fold : null, yaw, pitch);
    const ui = () => {
      tS.value = Math.round(t * 100); $('[data-tv]').textContent = t < 0.02 ? '쭉 펴진 사슬' : t > 0.98 ? '다 접힘' : Math.round(t * 100) + '%';
      $('[data-ev]').textContent = ko(err) + 'Å';
      const g = gdt(); $('[data-gdt]').innerHTML = `${ko(g)}<small>점 (지금 예측)</small>`;
      const rows = [['지금 예측', g, 1], ['전체 표적', all, 0], ['자유 모델링', fm, 0]];
      $('[data-bars]').innerHTML = rows.map(([n, v, hi]) => `<div class="hgc-bar${hi ? ' hi' : ''}"><span>${n}</span><span class="t"><i style="width:${v.toFixed(1)}%"></i><em style="left:${hum}%"></em></span><b>${ko(v)}</b></div>`).join('');
      box.setAttribute('aria-label', `단백질 사슬 그림: ${t > 0.98 ? '접힌 모양' : t < 0.02 ? '펴진 사슬' : '접히는 중'}, 예측 오차 ${ko(err)}옹스트롬, GDT ${ko(g)}점`);
    };
    let playing = false, auto = !still();
    const tk = ticker(el, api, dt => { if (!vis) return; if (playing) { t = Math.min(1, t + dt / 4); if (t >= 1) { playing = false; playB.textContent = '↺ 다시 펴기'; } ui(); } if (auto) yaw += dt * 0.35; render(); if (!playing && !auto) return false; });
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { vis = es[0].isIntersecting; }) : null; if (io) { io.observe(box); api.cleanup(() => io.disconnect()); }
    const go = () => { render(); if (playing || auto) tk.start(); };
    playB.addEventListener('click', () => { if (t >= 1) { t = 0; playB.textContent = '▶ 접기'; ui(); render(); return; } if (still()) { t = 1; playB.textContent = '↺ 다시 펴기'; ui(); render(); return; } playing = !playing; playB.textContent = playing ? '❚❚ 멈춤' : '▶ 접기'; go(); });
    tS.addEventListener('input', () => { playing = false; t = +tS.value / 100; playB.textContent = t >= 1 ? '↺ 다시 펴기' : '▶ 접기'; ui(); render(); });
    $('[data-e]').addEventListener('input', e => { err = +e.target.value; if (t < 1) { t = 1; playB.textContent = '↺ 다시 펴기'; } ui(); render(); });
    $('[data-ghost]').addEventListener('click', e => { ghostOn = !ghostOn; e.currentTarget.setAttribute('aria-pressed', String(ghostOn)); render(); });
    let drag = null; const cv = view.cv;
    cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; auto = false; try { cv.setPointerCapture(e.pointerId); } catch (_) { } });
    cv.addEventListener('pointermove', e => { if (!drag) return; yaw += (e.clientX - drag.x) * 0.01; pitch = clamp(pitch + (e.clientY - drag.y) * 0.008, -1.2, 1.2); drag = { x: e.clientX, y: e.clientY }; render(); });
    cv.addEventListener('pointerup', () => { drag = null; });
    if (still()) { t = 1; playB.textContent = '↺ 다시 펴기'; } else { playing = true; playB.textContent = '❚❚ 멈춤'; }
    ui(); go();
  };
  SP['2020-11'].title = '사슬이 접히고, 점수가 매겨지다';
  SP['2020-11'].note = '사슬 모양은 단순화한 예시 · 점수는 CASP14 발표';

  /* ======================================================================
     2021-01 · DALL·E / CLIP: picture–caption matching and contrastive training (단순화한 예시)
     Hand-made features: [동물, 건물, 식물, 하늘, 빨강, 초록, 노랑, 둥근]. Before training, each encoder applies its own random
     mixing matrix; training blends towards the shared features. Similarity = cosine × 6, softmax across captions per picture.
     CLIP facts (400M pairs; zero-shot ImageNet accuracy matching ResNet-50) from the month data / arXiv 2103.00020.
     ====================================================================== */
  const ICON = {
    cat: '<circle cx="40" cy="44" r="22" fill="var(--ink2)"/><path d="M20 34 22 12 36 24ZM60 34 58 12 44 24Z" fill="var(--ink2)"/><circle cx="32" cy="42" r="3" fill="var(--bg)"/><circle cx="48" cy="42" r="3" fill="var(--bg)"/><path d="M32 52q8 7 16 0" stroke="var(--bg)" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    house: '<path d="M14 38 40 14 66 38Z" fill="#e2412f"/><rect x="20" y="38" width="40" height="30" rx="2" fill="var(--ink2)"/><rect x="35" y="50" width="10" height="18" fill="var(--bg)"/>',
    tree: '<rect x="36" y="46" width="8" height="24" rx="2" fill="var(--ink2)"/><circle cx="40" cy="32" r="20" fill="#0a8a55"/>',
    sun: '<g stroke="#ffc933" stroke-width="4" stroke-linecap="round"><path d="M40 6v9M40 65v9M6 40h9M65 40h9M16 16l6 6M58 58l6 6M64 16l-6 6M22 58l-6 6"/></g><circle cx="40" cy="40" r="17" fill="#ffc933"/>',
    flower: '<path d="M40 44v28" stroke="#0a8a55" stroke-width="4"/><g fill="#ffc933"><circle cx="40" cy="20" r="9"/><circle cx="54" cy="32" r="9"/><circle cx="26" cy="32" r="9"/><circle cx="31" cy="46" r="9"/><circle cx="49" cy="46" r="9"/></g><circle cx="40" cy="35" r="7" fill="var(--ink2)"/>'
  };
  const svgI = (k, lab) => `<svg viewBox="0 0 80 80" role="img" aria-label="${lab}">${ICON[k]}</svg>`;
  const IMF = { cat: [1, 0, 0, 0, 0, 0, 0, .6], house: [0, 1, 0, 0, 1, 0, 0, 0], tree: [0, 0, 1, 0, 0, 1, 0, .3], sun: [0, 0, 0, 1, 0, 0, 1, 1], flower: [0, 0, 1, 0, 0, .4, 1, .5] };
  const WORD = { 고양이: [1, 0, 0, 0, 0, 0, 0, .3], 얼굴: [.4, 0, 0, 0, 0, 0, 0, .5], 웃는: [.3, 0, 0, 0, 0, 0, 0, 0], 집: [0, 1, 0, 0, 0, 0, 0, 0], 지붕: [0, .6, 0, 0, 0, 0, 0, 0], 빨간: [0, 0, 0, 0, 1, 0, 0, 0], 초록: [0, 0, 0, 0, 0, 1, 0, 0], 나무: [0, 0, 1, 0, 0, 0, 0, 0], 그루: [0, 0, .3, 0, 0, 0, 0, 0], 빛나는: [0, 0, 0, .6, 0, 0, .3, 0], 노란: [0, 0, 0, 0, 0, 0, 1, 0], 해: [0, 0, 0, 1, 0, 0, 0, .6], 꽃: [0, 0, .8, 0, 0, 0, 0, .4] };
  const PAIRS = [['cat', '웃는 고양이 얼굴', '고양이'], ['house', '빨간 지붕 집', '집'], ['tree', '초록 나무 한 그루', '나무'], ['sun', '빛나는 노란 해', '해']];
  const ZS = ['고양이', '빨간 집', '초록 나무', '노란 해', '노란 꽃'];
  const txtF = s => s.split(' ').reduce((a, w) => { const v = WORD[w]; if (v) v.forEach((q, i) => { a[i] += q; }); return a; }, Array(8).fill(0));
  const norm = v => { const n = Math.hypot(...v) || 1; return v.map(q => q / n); };
  const mixM = seed => { const r = rng(seed); return [...Array(8)].map(() => [...Array(8)].map(() => r() * 2 - 1)); };
  const MI = mixM(3), MT = mixM(29);
  const enc = (f, M, t) => norm(f.map((_, i) => (1 - t) * M[i].reduce((s, m, j) => s + m * f[j], 0) + t * f[i]));
  const cos = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const soft = (xs, k) => { const m = Math.max(...xs), e = xs.map(v => Math.exp(k * (v - m))), z = e.reduce((a, b) => a + b, 0); return e.map(v => v / z); };
  SP['2021-01'] = function (el, x, api) {
    style(); const esc = api.esc;
    const order = [2, 0, 3, 1]; let pick = -1, done = new Set(), t = 0, tt = 0;
    el.innerHTML = `<div class="hgc">
      <div class="hgc-p"><h4>1. 먼저 직접 짝지어 보세요: 그림을 고른 다음 맞는 글을 누르세요</h4>
        <div class="hgc-pics" role="group" aria-label="그림">${PAIRS.map((p, i) => `<button class="hgc-pic" data-pi="${i}" aria-pressed="false">${svgI(p[0], p[2] + ' 그림')}<span class="k" data-pk></span></button>`).join('')}</div>
        <div class="hgc-caps" role="group" aria-label="설명 글" style="margin-top:10px">${order.map(i => `<button class="hgc-cap" data-ci="${i}" aria-pressed="false">${esc(PAIRS[i][1])} <span class="k" data-ck></span></button>`).join('')}</div>
        <p class="small" data-gm aria-live="polite" style="margin-top:8px">그림 하나를 먼저 누르세요.</p></div>
      <div class="hgc-two"><div class="hgc-p"><h4>2. CLIP의 점수표: 그림(줄) × 글(칸) ${EX}</h4><div class="hgc-mx" data-mx></div>
          <p class="small" style="margin-top:8px">각 줄은 그 그림에 어떤 글이 맞을지 나눠 건 확률이에요. 테두리 칸이 진짜 짝이에요.</p></div>
        <div style="display:grid;gap:10px"><div class="hgc-sl"><label for="hgc-ct">학습 진행 <span data-tv></span></label><input id="hgc-ct" type="range" min="0" max="100" step="1" value="0" data-t></div>
          <button class="btn pri" data-step>▶ 대조 학습 한 걸음</button>
          <div class="hgc-p" data-msg aria-live="polite"></div></div></div>
      <div class="hgc-p"><h4>3. 처음 보는 그림도 맞힐까? (제로샷)</h4><div class="hgc-two" style="align-items:center"><div style="max-width:120px">${svgI('flower', '노란 꽃 그림')}</div><div class="hgc-bars" data-zs></div></div>
        <p class="small" style="margin-top:8px">짝짓기 연습에 꽃은 없었어요. 그래도 ‘노란’, ‘꽃’ 같은 글의 뜻과 그림의 특징이 같은 공간에 놓이면, 후보 글 중 가장 가까운 것을 고를 수 있어요. CLIP은 이 방식으로 ImageNet 학습 사진을 한 장도 쓰지 않고 ResNet-50과 같은 정확도를 냈어요.</p></div>
      <p class="hgc-src">점수는 단순화한 예시예요: 그림과 글을 손으로 만든 8칸 특징([동물, 건물, 식물, 하늘, 빨강, 초록, 노랑, 둥근])으로 바꾸고, 학습 전에는 그림·글 쪽에 서로 다른 무작위 섞기를 걸었어요. 실제 CLIP은 인터넷에서 모은 그림-글 4억 쌍으로 이 맞추기를 배웠어요. 출처: OpenAI DALL·E 발표(2021-01-05), Radford 외 CLIP 논문(arXiv 2103.00020).</p></div>`;
    const $ = s => el.querySelector(s), tS = $('[data-t]'), stepB = $('[data-step]');
    const gameUI = () => {
      el.querySelectorAll('[data-pi]').forEach(b => { const i = +b.dataset.pi; b.setAttribute('aria-pressed', String(i === pick)); b.classList.toggle('ok', done.has(i)); b.querySelector('[data-pk]').textContent = done.has(i) ? '✓ ' + (i + 1) : ''; });
      el.querySelectorAll('[data-ci]').forEach(b => { const i = +b.dataset.ci; b.classList.toggle('ok', done.has(i)); b.querySelector('[data-ck]').textContent = done.has(i) ? '✓ ' + (i + 1) : ''; });
    };
    el.querySelectorAll('[data-pi]').forEach(b => b.addEventListener('click', () => { pick = +b.dataset.pi; $('[data-gm]').textContent = '이제 어울리는 글을 누르세요.'; gameUI(); }));
    el.querySelectorAll('[data-ci]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.ci;
      if (pick < 0) { $('[data-gm]').textContent = '그림을 먼저 골라 주세요.'; return; }
      if (i === pick) { done.add(i); pick = -1; $('[data-gm]').textContent = done.size === 4 ? '모두 맞혔어요! 사람에겐 쉬운 이 짝짓기를, CLIP은 그림-글 4억 쌍을 보며 스스로 배웠어요. 아래 점수표를 학습시켜 보세요.' : `맞아요! (${done.size}/4)`; }
      else $('[data-gm]').textContent = '음, 다른 글일 것 같아요. 다시 골라 보세요.';
      gameUI();
    }));
    const draw = () => {
      tS.value = Math.round(t * 100); $('[data-tv]').textContent = t < 0.01 ? '학습 전' : t > 0.99 ? '학습 끝' : Math.round(t * 100) + '%';
      const I = PAIRS.map(p => enc(IMF[p[0]], MI, t)), Tx = PAIRS.map(p => enc(txtF(p[1]), MT, t));
      let h = '<div></div>' + PAIRS.map(p => `<div class="h" title="${esc(p[1])}">${esc(p[2])}</div>`).join(''), hit = 0, diag = 0;
      I.forEach((iv, r) => { const pr = soft(Tx.map(tv => cos(iv, tv)), 6); if (pr.indexOf(Math.max(...pr)) === r) hit++; diag += pr[r];
        h += `<div class="h">${svgI(PAIRS[r][0], PAIRS[r][2])}</div>` + pr.map((p, c) => { const v = Math.round(p * 100); return `<div class="c${c === r ? ' d' : ''}" style="background:color-mix(in srgb,var(--blueb) ${v >= 65 ? Math.round(90 + (v - 65) / 3.5) : Math.round(v * 0.9)}%,var(--bg3));color:${v >= 65 ? '#fff' : 'var(--ink)'}" aria-label="${PAIRS[r][2]} 그림과 ${esc(PAIRS[c][1])}: ${v}퍼센트">${v}%</div>`; }).join(''); });
      $('[data-mx]').innerHTML = h;
      $('[data-msg]').innerHTML = `<div class="hgc-big">${hit}<small>/ 4 그림이 제짝을 1등으로</small></div><p class="small" style="margin-top:6px">${t < 0.05 ? '학습 전에는 그림 쪽과 글 쪽이 서로 다른 말을 써서 짝이 엉망이에요.' : t < 0.99 ? '대조 학습: 진짜 짝(테두리 칸)은 점수를 끌어올리고, 같은 줄의 다른 칸은 끌어내려요.' : '학습이 끝나면 진짜 짝이 각 줄에서 확실한 1등이 돼요.'} 진짜 짝에 건 확률 평균 ${Math.round(diag / 4 * 100)}%.</p>`;
      const zf = enc(IMF.flower, MI, t), zp = soft(ZS.map(s => cos(zf, enc(txtF(s), MT, t))), 6), zm = Math.max(...zp);
      $('[data-zs]').innerHTML = ZS.map((s, i) => `<div class="hgc-bar${zp[i] === zm ? ' hi' : ''}"><span>${esc(s)}</span><span class="t"><i style="width:${(zp[i] * 100).toFixed(1)}%"></i></span><b>${Math.round(zp[i] * 100)}%</b></div>`).join('');
    };
    const tk = ticker(el, api, dt => { t = Math.min(tt, t + dt * 0.5); draw(); if (t >= tt) { stepB.textContent = t >= 1 ? '↺ 처음부터' : '▶ 대조 학습 한 걸음'; return false; } });
    stepB.addEventListener('click', () => { if (t >= 1) { t = 0; tt = 0; stepB.textContent = '▶ 대조 학습 한 걸음'; draw(); return; } tt = Math.min(1, Math.round((t + 0.25) * 4) / 4); if (still()) { t = tt; draw(); stepB.textContent = t >= 1 ? '↺ 처음부터' : '▶ 대조 학습 한 걸음'; return; } tk.start(); });
    tS.addEventListener('input', () => { tk.stop(); t = tt = +tS.value / 100; stepB.textContent = t >= 1 ? '↺ 처음부터' : '▶ 대조 학습 한 걸음'; draw(); });
    gameUI(); draw();
  };
  SP['2021-01'].title = '그림과 글, 짝을 찾아라';
  SP['2021-01'].note = '점수표는 단순화한 예시 · 사실은 OpenAI 발표·CLIP 논문';

  /* ======================================================================
     2022-03 · Chinchilla: fixed compute, trade parameters for tokens.
     Loss surface = the paper's fitted Eq. 10 (Appendix D.2): L(N,D) = 1.69 + 406.4/N^0.34 + 410.7/D^0.28, FLOPs ≈ 6ND.
     Gopher budget 5.76e23 FLOPs (Fig. 2 caption). Table 3 (Approach 1) rows give tokens ≈ 20 × parameters
     (400M→8.0B, 1B→20.2B, 10B→205.1B, 67B→1.5T): the "~20 tokens per parameter" rule is computed from that table.
     https://arxiv.org/abs/2203.15556
     ====================================================================== */
  SP['2022-03'] = function (el, x, api) {
    style();
    const L = (N, D) => 1.69 + 406.4 / N ** 0.34 + 410.7 / D ** 0.28;
    const BUD = [{ C: 1.23e22, name: '고퍼의 1/46' }, { C: 5.76e23, name: '고퍼 예산' }, { C: 3.85e24, name: '고퍼의 6.7배' }];
    let b = 1, lg = Math.log10(280e9);
    const lo = 9, hi = 12.2;
    el.innerHTML = `<div class="hgc">
      <div class="hgc-ctl"><span class="small">계산 예산(FLOPs)</span><div class="seg" role="group" aria-label="계산 예산 고르기">${BUD.map((q, i) => `<button data-b="${i}" aria-pressed="${i === b}">${q.name}</button>`).join('')}</div></div>
      <div class="hgc-two"><div class="hgc-plot"><svg class="hgc-svg" viewBox="0 0 360 290" data-plot role="img" aria-label="모델 크기에 따른 예측 손실 곡선"></svg></div>
        <div style="display:grid;gap:10px">
          <div class="hgc-sl"><label for="hgc-cn">모델 크기 ↔ 읽을 토큰 <span data-nv></span></label><input id="hgc-cn" type="range" min="${lo}" max="${hi}" step="0.01" data-n></div>
          <div class="hgc-ctl"><button data-jump="280e9">고퍼 (280B)</button><button data-jump="70e9">친칠라 (70B)</button><button data-jump="opt">손실 최저점</button></div>
          <div class="hgc-stats" data-stats aria-live="polite"></div>
          <div class="hgc-p" data-msg></div></div></div>
      <div class="hgc-p"><h4>같은 예산을 어디에 쓸까</h4><div class="hgc-bars" data-bars></div><p class="small" style="margin-top:8px">계산량 ≈ 6 × 파라미터 × 토큰이라서, 한쪽을 키우면 다른 쪽은 줄어요. 막대는 로그 눈금이에요.</p></div>
      <p class="hgc-src">곡선은 친칠라 논문이 실험에 맞춰 낸 식 L = 1.69 + 406.4/N^0.34 + 410.7/D^0.28(부록 D.2 식 10)과 계산량 ≈ 6ND로 그렸어요. 고퍼 예산 5.76×10²³ FLOPs(그림 2 설명). ‘토큰 ≈ 파라미터 × 20’은 논문 표 3(400M→80억, 1B→202억, 10B→2,051억, 67B→1.5조 토큰)에서 계산한 비율이에요. 이 식의 최저점(약 40B)과 표 3(67B)은 방법이 달라 조금 다르며, 논문은 고퍼 예산의 최적 크기를 “40B~70B 사이”로 봤어요. 출처: Hoffmann 외, arXiv 2203.15556 (2022-03-29).</p></div>`;
    const $ = s => el.querySelector(s), sl = $('[data-n]');
    const opt = C => { let best = lo, bl = 9; for (let q = lo; q <= hi; q += 0.005) { const N = 10 ** q, v = L(N, C / (6 * N)); if (v < bl) { bl = v; best = q; } } return best; };
    const big = v => v >= 1e12 ? ko(v / 1e12) + '조' : v >= 1e8 ? ko(v / 1e8, 0) + '억' : ko(v);
    const nm = v => v >= 1e12 ? ko(v / 1e12) + 'T' : ko(v / 1e9, v < 1e10 ? 1 : 0) + 'B';
    const draw = () => {
      const C = BUD[b].C, N = 10 ** lg, D = C / (6 * N), ol = opt(C), ON = 10 ** ol;
      sl.value = lg; $('[data-nv]').textContent = `${nm(N)} 파라미터 · ${big(D)} 토큰`; sl.setAttribute('aria-valuetext', `파라미터 ${nm(N)}, 토큰 ${big(D)}개`);
      const xs = [], W = 360, H = 290, X0 = 40, X1 = 350, Y0 = 18, Y1 = 248;
      for (let q = lo; q <= hi + 1e-9; q += 0.04) { const n = 10 ** q; xs.push([q, L(n, C / (6 * n))]); }
      const ymin = L(ON, C / (6 * ON)), ymax = ymin + 0.5;
      const X = q => X0 + (q - lo) / (hi - lo) * (X1 - X0), Y = v => Y1 - (clamp(v, ymin - .02, ymax) - (ymin - .02)) / (ymax - ymin + .02) * (Y1 - Y0);
      let o = `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="var(--bg2)" rx="8"/>`;
      [9, 10, 11, 12].forEach(q => { o += `<line x1="${X(q)}" y1="${Y0}" x2="${X(q)}" y2="${Y1}" stroke="var(--bg3)" stroke-width="1"/><text x="${X(q)}" y="${Y1 + 18}" font-size="13.5" text-anchor="middle" fill="var(--ink2)">${['1B', '10B', '100B', '1T'][q - 9]}</text>`; });
      o += `<text x="${(X0 + X1) / 2}" y="${H - 4}" font-size="13.5" text-anchor="middle" fill="var(--ink2)">모델 크기(파라미터, 로그 눈금) →</text><text x="14" y="${(Y0 + Y1) / 2}" font-size="13.5" text-anchor="middle" fill="var(--ink2)" transform="rotate(-90 14 ${(Y0 + Y1) / 2})">예측 손실 (낮을수록 좋음)</text>`;
      const q20 = Math.log10(Math.sqrt(C / 120));
      if (q20 > lo && q20 < hi) o += `<line x1="${X(q20)}" y1="${Y0}" x2="${X(q20)}" y2="${Y1}" stroke="var(--ink2)" stroke-dasharray="4 4"/><text x="${X(q20) > X1 - 120 ? X(q20) - 5 : X(q20) + 5}" y="${Y0 + 14}" font-size="12.5" text-anchor="${X(q20) > X1 - 120 ? 'end' : 'start'}" fill="var(--ink2)">토큰 = 파라미터×20</text>`;
      o += `<path d="${xs.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
      o += `<circle cx="${X(ol)}" cy="${Y(ymin)}" r="6" fill="#ffc933" stroke="var(--ink)" stroke-width="1.5"/>`;
      if (b === 1) [['고퍼', 280e9, 300e9], ['친칠라', 70e9, 1.4e12]].forEach(([n, P, Tk]) => { const q = Math.log10(P), v = L(P, Tk); o += `<circle cx="${X(q)}" cy="${Y(v)}" r="5" fill="var(--bg)" stroke="var(--ink2)" stroke-width="2"/><text x="${X(q)}" y="${Y(v) - 10}" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">${n}</text>`; });
      o += `<circle cx="${X(lg)}" cy="${Y(L(N, D))}" r="8" fill="var(--blue)" stroke="var(--bg)" stroke-width="2.5"/>`;
      $('[data-plot]').innerHTML = o;
      const ratio = D / N, loss = L(N, D);
      $('[data-stats]').innerHTML = `<div><b>${nm(N)}</b><span>파라미터</span></div><div><b>${big(D)}</b><span>학습 토큰</span></div><div><b>${ratio < 10 ? ko(ratio) : ko(ratio, 0)}</b><span>토큰 ÷ 파라미터</span></div><div><b>${loss.toFixed(3)}</b><span>예측 손실 (최저 ${ymin.toFixed(3)})</span></div>`;
      $('[data-msg]').innerHTML = `<p>${ratio < 6 ? '모델은 큰데 책을 덜 읽었어요. 고퍼·GPT-3 시대의 방식이에요(파라미터 하나당 약 1~2토큰).' : ratio > 80 ? '이번엔 모델이 너무 작아요. 아무리 많이 읽어도 담을 그릇이 작아 손실이 다시 올라가요.' : '균형 구간이에요. 크기와 읽을 양을 같은 비율로 늘리라는 것이 친칠라의 결론이에요.'}</p>${b === 1 ? `<p class="small">같은 예산으로 고퍼(280B·3천억 토큰)보다 친칠라(70B·1.4조 토큰)가 곡선에서 더 낮은 곳에 있어요.</p>` : `<p class="small">예산이 바뀌면 최저점(노란 점)도 옮겨 가요. 예산이 커질수록 크기와 토큰을 함께 늘려야 해요.</p>`}`;
      const lw = v => clamp((Math.log10(v) - 8) / (14 - 8) * 100, 2, 100);
      $('[data-bars]').innerHTML = `<div class="hgc-bar hi"><span>파라미터</span><span class="t"><i style="width:${lw(N).toFixed(1)}%"></i></span><b>${nm(N)}</b></div><div class="hgc-bar"><span>학습 토큰</span><span class="t"><i style="width:${lw(D).toFixed(1)}%"></i></span><b>${big(D)}</b></div>`;
    };
    sl.addEventListener('input', () => { lg = +sl.value; draw(); });
    el.querySelectorAll('[data-b]').forEach(q => q.addEventListener('click', () => { b = +q.dataset.b; pressAll(el, '[data-b]', o => o === q); if (b !== 1) lg = opt(BUD[b].C) + 0.6; draw(); }));
    el.querySelectorAll('[data-jump]').forEach(q => q.addEventListener('click', () => { const j = q.dataset.jump; if (j !== 'opt' && b !== 1) { b = 1; pressAll(el, '[data-b]', o => +o.dataset.b === 1); } lg = j === 'opt' ? opt(BUD[b].C) : Math.log10(+j); draw(); }));
    draw();
  };
  SP['2022-03'].title = '같은 계산량, 크기와 토큰을 나누는 법';
  SP['2022-03'].note = '친칠라 논문 식 10·표 3으로 계산한 곡선';

  /* ======================================================================
     2024-02 · Gemini 1.5: needle in a haystack.
     The document is 1,000,000 tokens = 125 blocks of 8,000 tokens. Context windows 8K / 32K / 128K / 1M cover the first 1 / 4 / 16 / 125 blocks.
     "What fits" scales Google's own conversion (1M tokens ≈ 1 hour video, ≈ 11 hours audio, > 30,000 lines of code, > 700,000 words)
     linearly — derived numbers. 99% needle recall up to 1M tokens from the month data. The needle sentence is 단순화한 예시.
     ====================================================================== */
  SP['2024-02'] = function (el, x, api) {
    style(); const esc = api.esc;
    const NB = 125, CTX = [{ k: '8K', tok: 8e3, nb: 1 }, { k: '32K', tok: 32e3, nb: 4 }, { k: '128K', tok: 128e3, nb: 16 }, { k: '1M', tok: 1e6, nb: 125 }];
    const NEEDLE = '숨긴 문장: “도서관 3층 사물함의 비밀번호는 4721이다.”';
    let ci = 2, nd = 91, scan = -1, res = null, st = 0;
    const r = rng(5);
    const doc = [...Array(NB)].map((_, i) => [70 + r() * 30, 55 + r() * 45, 30 + r() * 60]);
    el.innerHTML = `<div class="hgc">
      <div class="hgc-ctl"><span class="small">문맥 창(한 번에 읽는 길이)</span><div class="seg" role="group" aria-label="문맥 길이 고르기">${CTX.map((c, i) => `<button data-c="${i}" aria-pressed="${i === ci}">${c.k}</button>`).join('')}</div></div>
      <div class="hgc-p"><div class="hgc-ctl" style="justify-content:space-between;margin-bottom:8px"><h4 style="margin:0">100만 토큰짜리 글 · 칸 하나 = 8,000토큰</h4><span class="small" data-cap></span></div>
        <div class="hgc-hay" data-hay aria-hidden="true">${'<i></i>'.repeat(NB)}</div>
        <div class="hgc-sl" style="margin-top:10px"><label for="hgc-nd">바늘 숨길 곳 (칸을 눌러도 돼요) <span data-ndv></span></label><input id="hgc-nd" type="range" min="0" max="${NB - 1}" step="1" data-nd></div></div>
      <div class="hgc-two"><div class="hgc-doc" data-doc tabindex="0" aria-label="긴 글 미리보기 (스크롤)"></div>
        <div style="display:grid;gap:10px"><button class="btn pri" data-find>🔍 바늘 찾기</button><div class="hgc-p" data-msg aria-live="polite"></div></div></div>
      <div class="hgc-p"><h4>이 문맥 창에 담기는 양</h4><div class="hgc-stats" data-fit></div></div>
      <p class="hgc-src">담기는 양은 구글 발표의 환산(100만 토큰 ≈ 영상 1시간, 음성 약 11시간, 코드 3만 줄 이상, 70만 단어 이상)을 길이에 비례해 나눈 대략값이에요. 바늘 문장과 글 내용은 단순화한 예시예요. Gemini 1.5는 100만 토큰 길이의 글 속 바늘을 99% 찾아냈어요(구글 발표, 2024-02-15). 바늘 찾기는 ‘기억해서 꺼내기’ 시험이라, 긴 글 전체를 이해하는 능력과는 다를 수 있어요.</p></div>`;
    const $ = s => el.querySelector(s), hay = [...$('[data-hay]').children], dEl = $('[data-doc]'), findB = $('[data-find]');
    dEl.innerHTML = doc.map((w, i) => `<div><small>${ko((i * 8000) / 1000, 0)}K–${ko(((i + 1) * 8000) / 1000, 0)}K 토큰</small>${w.map(v => `<i style="width:${v.toFixed(0)}%"></i>`).join('')}</div>`).join('');
    const blocks = [...dEl.children];
    const fits = tok => { const f = tok / 1e6; return [[f * 7e5, '단어', '약'], [f * 3e4, '줄 코드', '약'], [f * 11 * 60, '분 음성', '약'], [f * 60, '분 영상', '약']]; };
    const draw = () => {
      const c = CTX[ci];
      hay.forEach((h, i) => { h.className = (i < c.nb ? 'in' : '') + (i === scan ? ' scan' : '') + (i === nd ? ' nd' : ''); });
      blocks.forEach((b, i) => { b.classList.toggle('out', i >= c.nb); b.classList.toggle('scan', i === scan); const m = b.querySelector('mark'); if (i === nd && !m) b.insertAdjacentHTML('beforeend', `<mark>${esc(NEEDLE)}</mark>`); if (i !== nd && m) m.remove(); });
      $('[data-cap]').textContent = `${c.k} 창 = 앞 ${c.nb}칸 (${Math.round(c.nb / NB * 100) || '<1'}%)`;
      $('[data-nd]').value = nd; $('[data-ndv]').textContent = `${ko(nd * 8, 0)}K 토큰 지점 (${Math.round(nd / (NB - 1) * 100)}% 깊이)`;
      $('[data-fit]').innerHTML = fits(c.tok).map(([v, u, p]) => `<div><b>${p} ${v >= 100 ? ko(Math.round(v / (v >= 1e4 ? 1e3 : 10)) * (v >= 1e4 ? 1e3 : 10), 0) : ko(v)}</b><span>${u}</span></div>`).join('');
      let m;
      if (res === 'found') m = `<h4>찾았어요!</h4><p>${esc(NEEDLE)}</p><p class="small">바늘이 ${c.k} 창 안에 있었어요. 실제 Gemini 1.5는 100만 토큰까지 이런 바늘을 99% 찾았어요.</p>`;
      else if (res === 'miss') m = `<h4>못 찾았어요</h4><p>바늘은 ${ko(nd * 8, 0)}K 토큰 지점에 있는데, ${c.k} 창은 앞 ${ko(c.tok / 1000, 0)}K 토큰까지만 읽어요. 창 밖의 글은 모델에게 아예 없는 것과 같아요.</p><p class="small">창을 키우거나 바늘을 앞쪽으로 옮겨 보세요.</p>`;
      else if (scan >= 0) m = `<h4>읽는 중…</h4><p class="small">${ko(scan * 8, 0)}K 토큰째</p>`;
      else m = `<p>노란 칸에 바늘(작은 사실 하나)을 숨겼어요. 파란 칸이 모델이 한 번에 읽을 수 있는 범위예요.</p><p class="small">‘바늘 찾기’를 눌러 보세요.</p>`;
      $('[data-msg]').innerHTML = m;
    };
    const showBlock = (i, now) => { const b = blocks[i]; if (!b) return; if (now) dEl.style.scrollBehavior = 'auto'; dEl.scrollTop = b.offsetTop - 20; if (now) dEl.style.scrollBehavior = ''; };
    const finish = () => { const ok = nd < CTX[ci].nb; res = ok ? 'found' : 'miss'; scan = -1; findB.textContent = '🔍 바늘 찾기'; if (ok) showBlock(nd); draw(); };
    const tk = ticker(el, api, dt => { st += dt; const n = CTX[ci].nb, lim = Math.min(n, nd + 1), i = Math.floor(st / Math.max(0.03, 1.8 / lim)); if (i >= lim) { finish(); return false; } if (i !== scan) { scan = i; if (i % 3 === 0 || n < 20) showBlock(i); draw(); } });
    findB.addEventListener('click', () => { if (tk.on) { tk.stop(); scan = -1; findB.textContent = '🔍 바늘 찾기'; draw(); return; } res = null; if (still()) { finish(); return; } st = 0; scan = 0; findB.textContent = '❚❚ 멈춤'; tk.start(); });
    const reset = () => { tk.stop(); scan = -1; res = null; findB.textContent = '🔍 바늘 찾기'; };
    el.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { reset(); ci = +b.dataset.c; pressAll(el, '[data-c]', o => o === b); draw(); }));
    $('[data-nd]').addEventListener('input', e => { reset(); nd = +e.target.value; draw(); showBlock(nd); });
    hay.forEach((h, i) => h.addEventListener('click', () => { reset(); nd = i; draw(); showBlock(i); }));
    draw(); showBlock(nd, true); requestAnimationFrame(() => showBlock(nd, true));
  };
  SP['2024-02'].title = '건초 더미 속 바늘: 8K에서 100만 토큰까지';
  SP['2024-02'].note = '구글 발표 환산으로 계산 · 바늘 글은 단순화한 예시';

  /* ======================================================================
     2024-11 · MCP: one standard connector. Server list from the month data (Google Drive, Slack, GitHub, Git, Postgres, Puppeteer).
     Messages follow MCP's JSON-RPC 2.0 shape (tools/list, tools/call) — https://modelcontextprotocol.io/specification ;
     tool names and contents are 단순화한 예시.
     ====================================================================== */
  SP['2024-11'] = function (el, x, api) {
    style(); const esc = api.esc;
    const APPS = ['Claude 앱', '코드 편집기', '다른 AI 앱'], SRV = ['구글 드라이브', '슬랙', '깃허브', 'Git', 'Postgres', 'Puppeteer'];
    const TASK = [
      { s: 2, ask: '우리 저장소에 열린 이슈 알려 줘', tool: 'list_issues', args: '{"repo":"my-app","state":"open"}', out: '열린 이슈 3개: 로그인 오류, 다크 모드, 속도 개선', ans: '열린 이슈는 3개예요. 로그인 오류가 가장 급해 보여요.' },
      { s: 1, ask: '#공지 채널 오늘 내용 요약해 줘', tool: 'read_channel', args: '{"channel":"공지","since":"today"}', out: '메시지 5개: 회의 3시로 변경, 금요일 휴무 …', ans: '오늘 회의가 3시로 바뀌었고, 금요일은 휴무예요.' },
      { s: 4, ask: '이번 달 주문이 몇 건이야?', tool: 'query', args: '{"sql":"SELECT count(*) FROM orders WHERE month = 12"}', out: '[{"count": 1284}]', ans: '이번 달 주문은 1,284건이에요.' }
    ];
    let mode = 'mcp', na = 3, ns = 6, ti = 0, ph = -1, pt = 0, logN = 0;
    el.innerHTML = `<div class="hgc">
      <div class="hgc-ctl"><div class="seg" role="group" aria-label="연결 방식"><button data-m="old" aria-pressed="false">MCP 전: 따로따로</button><button data-m="mcp" aria-pressed="true">MCP 후: 공용 플러그</button></div></div>
      <div class="hgc-two"><div class="hgc-plot"><svg class="hgc-svg" viewBox="0 0 360 330" data-svg role="img"></svg></div>
        <div style="display:grid;gap:10px">
          <div class="hgc-sl"><label for="hgc-ma">AI 앱 수 <span data-av></span></label><input id="hgc-ma" type="range" min="1" max="3" step="1" value="3" data-a></div>
          <div class="hgc-sl"><label for="hgc-ms">도구·자료 수 <span data-sv></span></label><input id="hgc-ms" type="range" min="1" max="6" step="1" value="6" data-s></div>
          <div class="hgc-p" data-cnt aria-live="polite"></div></div></div>
      <h3>요청이 오가는 길 따라가기</h3>
      <div class="hgc-ctl"><div class="seg" role="group" aria-label="부탁 고르기">${TASK.map((t, i) => `<button data-t="${i}" aria-pressed="${i === 0}">${esc(SRV[t.s])}</button>`).join('')}</div><button class="btn pri" data-go>▶ 보내기</button></div>
      <div class="hgc-log" data-log aria-live="polite"></div>
      <p class="hgc-src">서버 목록(드라이브·슬랙·깃허브·Git·Postgres·Puppeteer)은 Anthropic 발표(2024-11-25)에 함께 나온 연결 서버예요. 메시지는 MCP 규격의 JSON-RPC 2.0 모양(tools/list, tools/call)을 따랐고, 도구 이름과 내용은 단순화한 예시예요. 출처: anthropic.com/news/model-context-protocol, modelcontextprotocol.io/specification.</p></div>`;
    const $ = s => el.querySelector(s), svg = $('[data-svg]'), goB = $('[data-go]');
    const AX = 4, AW = 100, SX = 256, SW = 100, HX = 180, HY = 165;
    const ay = (i, n) => 165 + (i - (n - 1) / 2) * 62, sy = (i, n) => 165 + (i - (n - 1) / 2) * 46;
    const lines = () => {
      const t = TASK[ti], act = ph >= 0; let o = '';
      const A = Math.min(na, 3), S = ns;
      const sIdx = [...Array(S).keys()];
      const showS = sIdx.includes(t.s) ? sIdx : sIdx; /* task server may be hidden when ns is small */
      if (mode === 'old') { for (let a = 0; a < A; a++) for (const s of showS) o += `<path d="M${AX + AW} ${ay(a, A)}C${HX} ${ay(a, A)} ${HX} ${sy(s, S)} ${SX} ${sy(s, S)}" fill="none" stroke="var(--ink2)" stroke-opacity=".45" stroke-width="1.5"/>`; }
      else {
        for (let a = 0; a < A; a++) o += `<path d="M${AX + AW} ${ay(a, A)}C${HX - 40} ${ay(a, A)} ${HX - 50} ${HY} ${HX - 20} ${HY}" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`;
        for (const s of showS) o += `<path d="M${HX + 20} ${HY}C${HX + 50} ${HY} ${SX - 40} ${sy(s, S)} ${SX} ${sy(s, S)}" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`;
        o += `<rect x="${HX - 22}" y="${HY - 26}" width="44" height="52" rx="12" fill="var(--blueb)"/><g fill="#fff"><rect x="${HX - 10}" y="${HY - 36}" width="6" height="12" rx="2"/><rect x="${HX + 4}" y="${HY - 36}" width="6" height="12" rx="2"/></g><text x="${HX}" y="${HY + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">MCP</text>`;
      }
      for (let a = 0; a < A; a++) o += `<rect x="${AX}" y="${ay(a, A) - 20}" width="${AW}" height="40" rx="12" fill="var(--ink)"/><text x="${AX + AW / 2}" y="${ay(a, A) + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="var(--bg)">${APPS[a]}</text>`;
      for (const s of showS) { const on = act && s === t.s; o += `<rect x="${SX}" y="${sy(s, S) - 17}" width="${SW}" height="34" rx="10" fill="${on ? 'var(--blueb)' : 'var(--bg3)'}"/><text x="${SX + SW / 2}" y="${sy(s, S) + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="${on ? '#fff' : 'var(--ink)'}">${SRV[s]}</text>`; }
      o += `<text x="${AX + AW / 2}" y="22" text-anchor="middle" font-size="12" fill="var(--ink2)">AI 앱 (클라이언트)</text><text x="${SX + SW / 2}" y="22" text-anchor="middle" font-size="12" fill="var(--ink2)">MCP 서버 → 자료·도구</text>`;
      /* packet */
      if (act && t.s < S) {
        const a0 = [AX + AW, ay(0, A)], hb = [HX, HY], sv = [SX, sy(t.s, S)];
        const path = mode === 'mcp' ? [a0, hb, sv] : [a0, sv];
        const f = PH[ph] ? PH[ph].dir : 0, u = smooth(pt);
        const seg = q => { const k = q * (path.length - 1), i = Math.min(path.length - 2, Math.floor(k)), w = k - i; return [path[i][0] + (path[i + 1][0] - path[i][0]) * w, path[i][1] + (path[i + 1][1] - path[i][1]) * w]; };
        if (f) { const p = seg(f > 0 ? u : 1 - u); o += `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#ffc933" stroke="var(--ink)" stroke-width="1.5"/>`; }
      }
      svg.innerHTML = o;
      svg.setAttribute('aria-label', mode === 'old' ? `앱 ${A}개와 도구 ${S}개를 각각 잇는 선 ${A * S}개` : `앱 ${A}개와 도구 ${S}개가 MCP 하나를 거쳐 연결됨, 연결 ${A + S}개`);
    };
    const cnt = () => {
      const A = na, S = ns; $('[data-av]').textContent = A + '개'; $('[data-sv]').textContent = S + '개';
      $('[data-cnt]').innerHTML = `<div class="hgc-stats"><div><b>${A * S}</b><span>MCP 전: 앱×도구 맞춤 연결</span></div><div><b style="color:var(--blue)">${A + S}</b><span>MCP 후: 앱 + 도구</span></div></div><p class="small" style="margin-top:8px">${mode === 'old' ? '새 자료원마다 앱마다 따로 맞춤 연결을 만들어야 했어요.' : '도구는 MCP 서버를 한 번만 만들면, MCP를 아는 모든 앱이 그대로 쓸 수 있어요. 충전기 단자를 하나로 맞춘 것과 비슷해요.'}</p>`;
    };
    /* phases: dir 1 = app→server, -1 = back, 0 = local step */
    const PH = [
      { dir: 0, who: '사용자 → Claude 앱', msg: t => `“${t.ask}”` },
      { dir: 1, who: '앱 → 서버', msg: () => '{"jsonrpc":"2.0","id":1,"method":"tools/list"}', c: '어떤 도구가 있나요?' },
      { dir: -1, who: '서버 → 앱', msg: t => `{"jsonrpc":"2.0","id":1,"result":{"tools":[{"name":"${t.tool}", …}]}}`, c: '도구 목록과 쓰는 법' },
      { dir: 1, who: '앱 → 서버', msg: t => `{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"${t.tool}","arguments":${t.args}}}`, c: '모델이 도구와 값을 골라 부탁' },
      { dir: -1, who: '서버 → 앱', msg: t => `{"jsonrpc":"2.0","id":2,"result":{"content":[{"type":"text","text":"${t.out.replace(/"/g, '\\"')}"}]}}`, c: '서버가 실제 서비스에서 가져온 결과' },
      { dir: 0, who: 'Claude 앱 → 사용자', msg: t => t.ans }
    ];
    const log = () => { const t = TASK[ti]; $('[data-log]').innerHTML = logN ? PH.slice(0, logN).map(p => `<div><span class="who">${esc(p.who)}</span>${p.c ? ` <span class="c">· ${esc(p.c)}</span>` : ''}\n${esc(p.msg(t))}</div>`).join('') : '<span class="c">부탁을 고르고 ‘보내기’를 누르면, 앱과 MCP 서버가 주고받는 메시지가 여기에 차례로 나와요.</span>'; };
    const tk = ticker(el, api, dt => { pt += dt / (PH[ph].dir ? 0.9 : 0.6); if (pt >= 1) { pt = 0; ph++; logN = ph; log(); if (ph >= PH.length) { ph = -1; goB.textContent = '▶ 다시 보내기'; lines(); return false; } } lines(); });
    goB.addEventListener('click', () => {
      if (tk.on) { tk.stop(); ph = -1; goB.textContent = '▶ 보내기'; lines(); return; }
      if (TASK[ti].s >= ns) { ns = 6; $('[data-s]').value = 6; cnt(); }
      if (na < 1) na = 1;
      if (still()) { logN = PH.length; log(); ph = -1; lines(); return; }
      ph = 0; pt = 0; logN = 0; log(); goB.textContent = '❚❚ 멈춤'; tk.start();
    });
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; pressAll(el, '[data-m]', o => o === b); cnt(); lines(); }));
    el.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { tk.stop(); ph = -1; logN = 0; ti = +b.dataset.t; pressAll(el, '[data-t]', o => o === b); goB.textContent = '▶ 보내기'; log(); lines(); }));
    $('[data-a]').addEventListener('input', e => { na = +e.target.value; cnt(); lines(); });
    $('[data-s]').addEventListener('input', e => { ns = +e.target.value; cnt(); lines(); });
    cnt(); log(); lines();
  };
  SP['2024-11'].title = '하나의 플러그로 모든 도구에';
  SP['2024-11'].note = 'Anthropic 발표·MCP 규격 · 메시지 내용은 단순화한 예시';

  /* ======================================================================
     2025-07 · IMO gold. Medal cut-offs (out of 42): 2025 gold 35 / silver 28 / bronze 19; 2024 gold 29 / silver 22 / bronze 16
     (UKMT reports: https://bmos.ukmt.org.uk/news/20250718-00-imoresults.shtml , .../20240720-00-imoresults.shtml).
     Per-problem: 2025 Gemini Deep Think solved P1–P5, not P6 (month data). 2024 AlphaProof solved P1, P2, P6 and AlphaGeometry 2 P4;
     the two combinatorics problems (P3, P5) were unsolved (DeepMind 2024-07-25 post, in month sources).
     The proof is a toy (단순화한 예시), not an IMO problem.
     ====================================================================== */
  SP['2025-07'] = function (el, x, api) {
    style(); const esc = api.esc;
    const Y = {
      2025: { cut: [19, 28, 35], ai: [{ n: 'Gemini Deep Think (공식 채점)', v: 35, solved: [1, 1, 1, 1, 1, 0], hi: 1 }, { n: 'OpenAI 실험 모델 (비공식 채점)', v: 35 }], how: '자연어로 증명을 써서 시험 시간(4.5시간씩 이틀) 안에 냈어요.' },
      2024: { cut: [16, 22, 29], ai: [{ n: 'AlphaProof + AlphaGeometry 2', v: 28, solved: [1, 1, 0, 1, 0, 1], hi: 1 }], how: '사람이 문제를 형식 언어(Lean)로 옮겨 줬고, 어떤 문제는 최대 3일이 걸렸어요.' }
    };
    const NL = ['a와 b가 홀수라고 하자. 홀수는 ‘2×(정수)+1’ 꼴이다.', '그러므로 a = 2k+1, b = 2m+1인 정수 k, m이 있다.', '더하면 a+b = 2k+2m+2 = 2(k+m+1)이다.', 'k+m+1은 정수이므로 a+b는 2의 배수, 곧 짝수다. ∎'];
    const LN = ['theorem odd_add_odd (a b : ℕ)\n  (ha : Odd a) (hb : Odd b) : Even (a + b) := by', '  obtain ⟨k, rfl⟩ := ha\n  obtain ⟨m, rfl⟩ := hb', '  -- (2k+1)+(2m+1) = (k+m+1)+(k+m+1)', '  exact ⟨k + m + 1, by ring⟩'];
    let yr = 2025, sc = 0, solvedN = 0, tm = 0, step = 0, lang = 'nl';
    el.innerHTML = `<div class="hgc">
      <div class="hgc-ctl"><div class="seg" role="group" aria-label="연도 고르기"><button data-y="2024" aria-pressed="false">2024 · 은메달 수준</button><button data-y="2025" aria-pressed="true">2025 · 금메달 수준</button></div><button class="btn pri" data-grade>▶ 채점하기</button></div>
      <div class="hgc-p"><svg class="hgc-svg" viewBox="0 0 300 150" data-bar role="img"></svg></div>
      <div class="hgc-probs" data-probs></div>
      <div class="hgc-p" data-msg aria-live="polite"></div>
      <h3>‘증명’은 어떻게 생겼을까? ${EX}</h3>
      <div class="hgc-ctl"><div class="seg" role="group" aria-label="증명 언어"><button data-l="nl" aria-pressed="true">자연어 (2025 방식)</button><button data-l="lean" aria-pressed="false">Lean 형식 언어 (2024 방식)</button></div></div>
      <div class="hgc-p"><p style="margin-bottom:10px"><b>보이기:</b> 홀수 두 개를 더하면 짝수다.</p><div class="hgc-proof" data-proof></div>
        <div class="hgc-ctl" style="margin-top:10px"><button class="btn pri" data-next>다음 단계 ▶</button><button data-reset>처음부터</button></div></div>
      <p class="hgc-src">메달 기준(42점 만점): 2025년 금 35·은 28·동 19점, 2024년 금 29·은 22·동 16점(영국수학올림피아드 UKMT 결과 보고). 문제별 결과: 2025년 Gemini는 1~5번 만점·6번 실패(딥마인드 2025-07-21), 2024년은 AlphaProof가 1·2·6번, AlphaGeometry 2가 4번을 풀고 조합 두 문제(3·5번)를 못 풀었어요(딥마인드 2024-07-25). OpenAI는 문제별 결과를 이 장면의 출처에서 따로 다루지 않아 점수만 표시했어요. 증명 예시는 IMO 문제가 아닌 쉬운 예예요.</p></div>`;
    const $ = s => el.querySelector(s), gB = $('[data-grade]');
    const bar = () => {
      const D = Y[yr], X0 = 16, X1 = 286, X = v => X0 + v / 42 * (X1 - X0), [b, s, g] = D.cut;
      let o = `<rect x="${X0}" y="70" width="${X1 - X0}" height="26" rx="8" fill="var(--bg3)"/>
        <rect x="${X(b)}" y="70" width="${X(s) - X(b)}" height="26" fill="color-mix(in srgb,var(--ink2) 30%,var(--bg3))"/>
        <rect x="${X(s)}" y="70" width="${X(g) - X(s)}" height="26" fill="color-mix(in srgb,var(--ink2) 55%,var(--bg3))"/>
        <rect x="${X(g)}" y="70" width="${X1 - X(g)}" height="26" rx="0" fill="#ffc933"/>`;
      [[b, '동'], [s, '은'], [g, '금']].forEach(([v, n]) => { o += `<text x="${(X(v) + (n === '금' ? X1 : X(v === b ? s : g))) / 2}" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="${n === '금' ? '#14171f' : 'var(--ink)'}">${n} ${v}+</text>`; });
      [0, 7, 14, 21, 28, 35, 42].forEach(v => { o += `<text x="${X(v)}" y="114" text-anchor="middle" font-size="12" fill="var(--ink2)">${v}</text>`; });
      const main = D.ai[0];
      o += `<g style="transform:translateX(${X(sc) - X0}px);transition:transform .25s"><path d="M${X0} 66l-7-12h14z" fill="var(--blue)"/><text x="${X0}" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="var(--blue)">${sc}</text></g>`;
      if (D.ai[1] && sc >= main.v) o += `<path d="M${X(D.ai[1].v)} 100l-6 10h12z" fill="var(--ink2)"/><text x="${X(D.ai[1].v)}" y="134" text-anchor="middle" font-size="12" fill="var(--ink2)">OpenAI 35 (비공식)</text>`;
      $('[data-bar]').innerHTML = o; $('[data-bar]').setAttribute('aria-label', `${yr}년 메달 기준 동 ${b}, 은 ${s}, 금 ${g}점. 현재 점수 ${sc}점`);
      const sv = main.solved;
      $('[data-probs]').innerHTML = sv.map((ok, i) => `<div><b>${i + 1}번</b><span class="small">${i < solvedN ? (ok ? '7점' : '0점') : '채점 전'}</span><div class="pts">${[...Array(7)].map((_, j) => `<i class="${i < solvedN && ok ? 'on' : ''}"></i>`).join('')}</div></div>`).join('');
      const medal = sc >= g ? '금메달' : sc >= s ? '은메달' : sc >= b ? '동메달' : '메달 없음';
      $('[data-msg]').innerHTML = solvedN < 6 ? `<h4>${esc(main.n)}</h4><p class="small">6문제 × 7점 = 42점 만점. ‘채점하기’를 눌러 문제마다 점수를 매겨 보세요.</p>` : `<h4>${esc(main.n)} · ${main.v}점 → ${medal} 수준</h4><p>${esc(D.how)}</p><p class="small">${yr === 2024 ? `금메달 기준 ${g}점에 딱 1점 모자랐어요.` : `금메달 기준 ${g}점에 정확히 닿았어요. 이 해 OpenAI 실험 모델도 35점을 얻었다고 밝혔지만, 공식 채점이 아니라 전직 메달리스트 3명이 채점했어요.`}</p>`;
    };
    const tk = ticker(el, api, dt => { tm += dt; const tot = Y[yr].ai[0].solved.slice(0, solvedN).filter(Boolean).length * 7; if (sc < tot) { if (tm > 0.06) { tm = 0; sc++; bar(); } return; } if (tm < 0.35) return; tm = 0; if (solvedN >= 6) { gB.textContent = '↺ 다시 채점'; return false; } solvedN++; bar(); });
    const full = () => { solvedN = 6; sc = Y[yr].ai[0].v; bar(); gB.textContent = '↺ 다시 채점'; };
    gB.addEventListener('click', () => { if (tk.on) return; sc = 0; solvedN = 0; tm = 0; if (still()) return full(); gB.textContent = '채점 중…'; bar(); tk.start(); });
    el.querySelectorAll('[data-y]').forEach(b => b.addEventListener('click', () => { tk.stop(); yr = +b.dataset.y; pressAll(el, '[data-y]', o => o === b); sc = 0; solvedN = 0; gB.textContent = '▶ 채점하기'; bar(); }));
    const proof = () => { const S = lang === 'nl' ? NL : LN; $('[data-proof]').innerHTML = S.map((s, i) => `<div class="${i < step ? 'on' : ''}"${i >= step ? ' aria-hidden="true"' : ''}>${lang === 'nl' ? esc(s) : `<code>${esc(s)}</code>`}</div>`).join(''); $('[data-next]').disabled = step >= S.length; $('[data-next]').textContent = step >= S.length ? '증명 끝 ∎' : '다음 단계 ▶'; };
    $('[data-next]').addEventListener('click', () => { step = Math.min(4, step + 1); proof(); });
    $('[data-reset]').addEventListener('click', () => { step = 0; proof(); });
    el.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.l; pressAll(el, '[data-l]', o => o === b); proof(); }));
    bar(); proof();
  };
  SP['2025-07'].title = '은메달 28점에서 금메달 35점으로';
  SP['2025-07'].note = '메달 기준은 UKMT 결과 보고 · 증명은 단순화한 예시';

  /* ======================================================================
     2026-01 · Korea AI Basic Act: who must do what.
     Facts from the month data plus Cooley (2026-01-27) and Art. 31 wording as reported (prior notice, labelling, deepfake notice;
     duties fall on AI business operators, not end users). Fines ≤ 30M KRW, ≥1 year grace (month data).
     ====================================================================== */
  SP['2026-01'] = function (el, x, api) {
    style(); const esc = api.esc;
    const ROLES = [
      { k: 'gen', t: '생성형 AI로 서비스를 해요', s: '예: 그림·글·목소리를 만들어 주는 앱' },
      { k: 'deep', t: '진짜와 구별하기 어려운 소리·이미지·영상을 만들어요', s: '딥페이크처럼 보일 수 있는 결과물' },
      { k: 'hi', t: '고영향 분야에 AI를 써요', s: '의료, 에너지, 교통, 채용, 생체 정보 분석 등 생명·안전·기본권에 큰 영향' },
      { k: 'big', t: '아주 큰 모델을 운영해요 (고성능 AI)', s: '누적 학습 계산량 10²⁶ FLOPs 이상' },
      { k: 'foreign', t: '국내 사무소가 없는 해외 AI 기업이에요', s: '전년 매출 1조 원, AI 매출 100억 원, 하루 평균 국내 이용자 100만 명 중 하나를 넘음' },
      { k: 'user', t: 'AI를 쓰기만 하는 개인 이용자예요', s: '예: 숙제할 때 챗봇을 쓰는 학생' }
    ];
    const OB = {
      gen: [['사전 고지', 'AI(생성형)에 기반한 제품·서비스라는 사실을 이용자에게 미리 알리기 (약관, 화면, 제품 표시 등)', '제31조'], ['결과물 표시', '생성형 AI가 만든 결과물에 AI가 만들었다는 사실 표시 (사람이 알아보거나 기계가 읽을 수 있게)', '제31조']],
      deep: [['더 분명한 고지', '이용자가 AI가 만든 것임을 분명히 알 수 있게 고지·표시', '제31조']],
      hi: [['사전 고지', '고영향 AI에 기반한 서비스라는 사실을 미리 알리기', '제31조'], ['고영향 여부 확인', '내놓기 전에 고영향 AI인지 스스로 검토 (필요하면 과기정통부에 확인 요청)', ''], ['설명', '결과의 주요 기준과 원리, 학습 데이터 개요를 의미 있게 설명', ''], ['이용자 보호', '이용자 보호 방안 마련·시행', ''], ['사람의 감독', '사람이 관리·감독하고 개입할 수 있는 장치', ''], ['기록', '신뢰·안전을 위해 한 조치를 문서로 남기기', ''], ['영향 평가', '기본권에 미칠 영향을 미리 평가하도록 노력 (노력 의무)', '']],
      big: [['위험 관리', '개발부터 운영까지 수명 주기 전체의 위험을 찾고 줄이는 체계', ''], ['결과 제출', '이행 결과를 과기정통부에 제출 (세부는 하위 규정·지침)', '']],
      foreign: [['국내 대리인', '국내 대리인을 지정해 정부 문의와 안전 관련 보고를 맡기기', '']],
      user: []
    };
    const sel = new Set(['gen']), done = new Set();
    el.innerHTML = `<div class="hgc">
      <div class="hgc-two"><div style="display:grid;gap:8px"><h4 style="margin:0">나에게 해당하는 것을 모두 고르세요</h4><div class="hgc-roles" role="group" aria-label="해당 사항">${ROLES.map(r => `<button data-r="${r.k}" aria-pressed="${sel.has(r.k)}"><b>${esc(r.t)}</b><span>${esc(r.s)}</span></button>`).join('')}</div></div>
        <div style="display:grid;gap:10px"><div class="hgc-p"><div class="hgc-ctl" style="justify-content:space-between"><h4 style="margin:0">해야 할 일</h4><span class="small" data-pc></span></div><div class="hgc-meter" style="margin:8px 0 4px"><i data-mt></i></div>
            <div class="hgc-ob" data-ob role="group" aria-label="의무 점검표"></div></div>
          <div class="hgc-p" data-label></div></div></div>
      <div class="hgc-stats"><div><b>2024.12</b><span>국회 본회의 통과</span></div><div><b>2026.1.22</b><span>법·시행령 시행</span></div><div><b>최대 3,000만 원</b><span>과태료 (고지 위반, 대리인 미지정, 시정명령 위반 등)</span></div><div><b>최소 1년</b><span>사실조사·과태료 유예 (지원 창구 운영)</span></div></div>
      <p class="hgc-src">의무 내용은 이 달 출처(korea.net 2026-01-22, Cooley 2026-01-27, 코리아타임스 2026-01-29)와 법 제31조(투명성 확보 의무) 보도 내용을 쉬운 말로 줄인 것이에요. 안보용 AI 등은 적용에서 빠지고, 고영향·고성능 AI의 세부 기준은 하위 규정과 지침으로 정해져요. 법률 자문이 아니에요.</p></div>`;
    const $ = s => el.querySelector(s);
    const draw = () => {
      el.querySelectorAll('[data-r]').forEach(b => b.setAttribute('aria-pressed', String(sel.has(b.dataset.r))));
      const seen = new Set(), groups = [];
      ROLES.forEach(r => { if (!sel.has(r.k)) return; const items = OB[r.k].filter(o => { const id = o[0] + o[2]; if (seen.has(id)) return false; seen.add(id); return true; }); if (items.length) groups.push([r, items]); });
      const ids = groups.flatMap(([r, it]) => it.map(o => r.k + ':' + o[0]));
      const ob = $('[data-ob]');
      if (!groups.length) ob.innerHTML = sel.has('user') ? '<p>개인 이용자에게는 이 법의 의무가 없어요. 고지·표시 의무는 AI 서비스를 제공하는 ‘AI 사업자’가 져요. 대신 이용자는 AI가 만든 것이라는 표시를 보고 판단할 수 있게 돼요.</p>' : '<p class="small">왼쪽에서 해당하는 것을 골라 보세요.</p>';
      else ob.innerHTML = groups.map(([r, it]) => `<h4>${esc(r.t)}</h4>` + it.map(o => { const id = r.k + ':' + o[0]; return `<button data-o="${esc(id)}" aria-pressed="${done.has(id)}"><span class="bx" aria-hidden="true">${done.has(id) ? '✓' : ''}</span><span class="tx"><b>${esc(o[0])}</b> · ${esc(o[1])}${o[2] ? `<small>${esc(o[2])}</small>` : ''}</span></button>`; }).join('')).join('');
      ob.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.o; if (done.has(id)) done.delete(id); else done.add(id); draw(); const nb = [...ob.querySelectorAll('[data-o]')].find(q => q.dataset.o === id); if (nb) nb.focus(); }));
      const nd = ids.filter(i => done.has(i)).length;
      $('[data-pc]').textContent = ids.length ? `${nd} / ${ids.length} 완료` : '';
      $('[data-mt]').style.width = (ids.length ? nd / ids.length * 100 : 0) + '%';
      const g = sel.has('gen') || sel.has('deep');
      $('[data-label]').innerHTML = g ? `<h4>결과물 표시, 이렇게 ${EX}</h4><div style="display:grid;grid-template-columns:96px minmax(0,1fr);gap:12px;align-items:center"><div style="position:relative;border-radius:12px;overflow:hidden;background:var(--bg2)">${svgI('sun', 'AI가 만든 해 그림')}<span style="position:absolute;left:6px;bottom:6px;background:var(--ink);color:var(--bg);font-size:11px;font-weight:700;border-radius:6px;padding:1px 6px">AI 생성</span></div><p class="small">눈에 보이는 표시 말고도, 파일 속에 기계가 읽는 표시(워터마크·메타데이터)를 넣는 방법도 있어요.${sel.has('deep') ? ' 진짜처럼 보이는 영상·목소리라면 이용자가 확실히 알아차리게 더 분명히 알려야 해요.' : ''}</p></div>` : `<h4>왜 이런 의무가 생겼을까</h4><p class="small">사람이 AI와 대화하는지, AI가 만든 것을 보는지 알 권리를 지키고, 생명·안전에 영향을 주는 곳에서는 사람이 감독할 수 있게 하려는 거예요.</p>`;
    };
    el.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.r; if (sel.has(k)) sel.delete(k); else { sel.add(k); if (k === 'deep') sel.add('gen'); } if (k === 'user' && sel.has('user')) ['gen', 'deep', 'hi', 'big', 'foreign'].forEach(q => sel.delete(q)); else if (k !== 'user') sel.delete('user'); draw(); }));
    draw();
  };
  SP['2026-01'].title = '누가 무엇을 해야 할까: 의무 점검표';
  SP['2026-01'].note = '법 시행 보도·법률 해설 요약 · 표시 그림은 단순화한 예시';
})();
