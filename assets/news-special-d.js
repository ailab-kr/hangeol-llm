/* special scenes (d) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2018-06 GPT-1 pretrain→finetune · 2021-06 Copilot ghost text · 2022-01 InstructGPT ranking · 2023-02 LLaMA size vs score ·
   2023-11 OpenAI's five days · 2024-05 GPT-4o voice latency · 2024-12 ARC-AGI puzzle + o3 · 2025-02 Claude Code agent loop ·
   2025-08 GPT-5 router · 2026-11 Anthropic IPO first day.
   Facts come from the month object (x) or from the primary sources named in each scene's caption and header comment.
   Hand-made parts are tagged "단순화한 예시". Korean UI, 390px, keyboard reachable, prefers-reduced-motion, loops stop with the element. */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const has3D = () => !!(window.THREE && window.HG3D && HG3D.ok && HG3D.ok());
  const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const PAL = () => isDark() ? { ink: 0xeef1fa, ink2: 0xa9b1c6, blue: 0x7d92ff, bg3: 0x1c2440 } : { ink: 0x14171f, ink2: 0x4a5162, blue: 0x1f3bd6, bg3: 0xe9edf7 };
  const EX = '<span class="hgd-ex">단순화한 예시</span>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const ko = (v, d = 1) => (+v).toLocaleString('ko-KR', { maximumFractionDigits: d });
  const CSS = `
.hgd{display:grid;gap:14px}
.hgd h3{font-size:18px;margin:6px 0 0}
.hgd h4{font-size:16px;margin:0 0 8px;line-height:1.35}
.hgd-p{background:var(--bg);border-radius:14px;padding:14px 16px}
.hgd-p p{margin:0;font-size:15px}
.hgd-p p+p{margin-top:8px}
.hgd-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hgd .seg{flex-wrap:wrap;max-width:100%}
.hgd-two{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:14px;align-items:start}
.hgd-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hgd-ex{display:inline-block;font-size:12px;font-weight:600;padding:1px 8px;border-radius:999px;background:var(--bg3);color:var(--ink2);margin-left:6px;vertical-align:2px;white-space:nowrap}
.hgd [hidden]{display:none!important}
.hgd .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.hgd-sl{display:grid;gap:2px}
.hgd-sl label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}
.hgd-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hgd input[type=range]{width:100%;accent-color:var(--blue);min-height:32px;margin:0}
.hgd-big{font-size:34px;font-weight:700;letter-spacing:-.03em;line-height:1.1;font-variant-numeric:tabular-nums}
.hgd-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hgd-svg{display:block;width:100%;height:auto}
.hgd-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px}
.hgd-stats div{background:var(--bg);border-radius:12px;padding:10px 12px}
.hgd-stats b{display:block;font-size:22px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.2}
.hgd-stats span{font-size:13px;color:var(--ink2)}
.hgd-stage{position:relative;border-radius:16px;overflow:hidden;background:var(--bg);height:clamp(260px,42vw,360px);touch-action:pan-y}
.hgd-stage>svg{position:absolute;inset:0;width:100%;height:100%}
.hgd-stage canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab}
.hgd-stage .cap{position:absolute;left:12px;bottom:10px;z-index:1;font-size:13px;color:var(--ink2);pointer-events:none}
.hgd-toks{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:16px;line-height:1.3}
.hgd-toks>span{padding:4px 9px;border-radius:9px;background:var(--bg3);transition:background .3s,color .3s,opacity .3s}
.hgd-toks>span.dim{opacity:.35}
.hgd-toks>span.cur{background:var(--blueb);color:#fff;font-weight:700}
.hgd-toks>span.sp{font:700 13px var(--mono);background:var(--ink);color:var(--bg)}
.hgd-toks>span.new{animation:hgdPop .4s both}
.hgd-toks i{font-style:normal;color:var(--ink2);font-size:14px}
.hgd-bars{display:grid;gap:8px}
.hgd-bar{display:grid;grid-template-columns:8.5em minmax(0,1fr) 4.2em;gap:10px;align-items:center;font-size:14px}
.hgd-bar>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hgd-bar .t{position:relative;height:16px;border-radius:8px;background:var(--bg3)}
.hgd-bar .t i{display:block;height:100%;border-radius:8px;background:var(--ink2);transition:width .6s cubic-bezier(.2,.8,.2,1)}
.hgd-bar.hi .t i{background:var(--blue)}
.hgd-bar.y .t i{background:var(--yel)}
.hgd-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hgd-ed{font:14px/1.7 var(--mono);background:var(--bg);border-radius:14px;padding:14px 16px;margin:0;min-height:12.5em;white-space:pre-wrap;overflow-wrap:anywhere;outline-offset:3px}
.hgd-ed .gh{color:var(--ink2);opacity:.6;font-style:italic}
.hgd-ed .acc{background:color-mix(in srgb,var(--blue) 14%,transparent);border-radius:4px}
.hgd-ed .kw{color:var(--blue);font-weight:700}
.hgd-ed .cm{color:var(--ink2)}
.hgd-ed .cur{display:inline-block;width:.55em;height:1.1em;vertical-align:-3px;background:var(--blue);animation:hgdBlink 1s steps(2) infinite}
.hgd-tests{display:grid;gap:6px;font:13px/1.5 var(--mono)}
.hgd-tests div{display:grid;grid-template-columns:1.6em minmax(0,1fr);gap:6px;background:var(--bg);border-radius:10px;padding:8px 10px;overflow-wrap:anywhere}
.hgd-tests b{font-family:inherit}
.hgd-tests .ok b{color:var(--ok)}.hgd-tests .no b{color:var(--cor)}
.hgd-list{display:grid;gap:6px}
.hgd .hgd-opt{display:grid;grid-template-columns:2.2em minmax(0,1fr);gap:10px;align-items:start;text-align:left;width:100%;height:auto;min-height:52px;padding:10px 12px;border-radius:14px;background:var(--bg);font-size:15px;font-weight:500;line-height:1.45}
.hgd-opt .rk{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--bg3);font-weight:700;font-size:14px;color:var(--ink2)}
.hgd .hgd-opt[aria-pressed=true] .rk{background:var(--blueb);color:#fff}
.hgd-opt small{display:block;color:inherit;opacity:.7;font-size:12px;margin-top:2px}
.hgd-pairs{display:flex;flex-wrap:wrap;gap:6px}
.hgd-pairs span{padding:4px 10px;border-radius:999px;background:var(--bg3);font-size:13px;font-weight:600;animation:hgdPop .35s both}
.hgd-pairs span.ok{background:color-mix(in srgb,var(--blue) 18%,var(--bg))}
.hgd-pipe{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.hgd-pipe>div{background:var(--bg);border-radius:14px;padding:12px;font-size:14px}
.hgd-pipe>div.on{background:var(--ink);color:var(--bg)}
.hgd-pipe b{display:block;font-size:15px;margin-bottom:4px}
.hgd-pipe em{display:block;font-style:normal;font-size:20px;font-weight:700;margin-top:6px;font-variant-numeric:tabular-nums}
.hgd-chips{display:flex;flex-wrap:wrap;gap:6px}
.hgd .hgd-chips button{min-height:40px;padding:0 12px;font-size:14px;font-weight:500;background:var(--bg)}
.hgd-days{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.hgd .hgd-days button{display:grid;justify-items:center;gap:0;height:auto;min-height:56px;padding:6px 4px;border-radius:14px;background:var(--bg);font-size:13px;font-weight:500;line-height:1.3}
.hgd-days button b{font-size:16px;font-variant-numeric:tabular-nums}
.hgd-board{display:flex;flex-wrap:wrap;gap:6px}
.hgd-board span{padding:5px 10px;border-radius:999px;background:var(--bg3);font-size:13px;animation:hgdPop .35s both}
.hgd-board span.ch{background:var(--ink);color:var(--bg);font-weight:700}
.hgd-sig{display:grid;grid-template-columns:repeat(35,minmax(0,1fr));gap:2px}
.hgd-sig i{aspect-ratio:1;border-radius:2px;background:var(--bg3);transition:background .25s}
.hgd-sig i.on{background:var(--blue)}
.hgd-lanes{display:grid;gap:10px}
.hgd-lane{background:var(--bg);border-radius:14px;padding:12px 14px;display:grid;gap:8px}
.hgd-lane .hd{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:600;font-size:15px}
.hgd-lane .hd span{font-weight:700;font-variant-numeric:tabular-nums}
.hgd-chain{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:13px}
.hgd-chain span{padding:3px 9px;border-radius:8px;background:var(--bg3);transition:background .2s,color .2s}
.hgd-chain span.on{background:var(--blueb);color:#fff}
.hgd-chain i{font-style:normal;color:var(--ink2)}
.hgd-trk{height:12px;border-radius:6px;background:var(--bg3);overflow:hidden}
.hgd-trk i{display:block;height:100%;width:0;background:var(--blue);border-radius:6px}
.hgd-trk.done i{background:var(--yel)}
.hgd-feat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.hgd-feat div{background:var(--bg);border-radius:12px;padding:8px 10px;font-size:14px;transition:opacity .3s}
.hgd-feat div.x{opacity:.4;text-decoration:line-through}
.hgd-feat small{display:block;font-size:12px;color:var(--ink2);text-decoration:none}
.hgd-arc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:center}
.hgd-pair{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:6px;align-items:center;background:var(--bg);border-radius:14px;padding:8px}
.hgd-pair>i{font-style:normal;color:var(--ink2)}
.hgd-g{display:grid;gap:2px;aspect-ratio:1;grid-template-rows:repeat(5,1fr)}
.hgd-g>*{border-radius:3px;background:var(--bg3)}
.hgd-g.big{gap:4px;max-width:300px}
.hgd .hgd-g.big button{min-height:0;height:auto;padding:0;border:0;border-radius:6px;aspect-ratio:1}
.hgd .hgd-g.big button:focus-visible{outline:3px solid var(--blue);outline-offset:1px}
.hgd-g .c1{background:var(--ink)}.hgd-g .c2{background:var(--blue)}.hgd-g .c3{background:var(--yel)}.hgd-g .c4{background:var(--cor)}
.hgd .hgd-g.big .c1{background:var(--ink)}.hgd .hgd-g.big .c2{background:var(--blue)}.hgd .hgd-g.big .c3{background:var(--yel)}.hgd .hgd-g.big .c4{background:var(--cor)}.hgd .hgd-g.big .c0{background:var(--bg3)}
.hgd-pal{display:flex;flex-wrap:wrap;gap:6px}
.hgd .hgd-pal button{width:44px;height:44px;min-height:44px;padding:0;border-radius:12px;justify-content:center}
.hgd .hgd-pal button i{display:block;width:24px;height:24px;border-radius:6px}
.hgd .hgd-pal button[aria-pressed=true]{background:var(--ink)!important}
.hgd-term{font:13px/1.6 var(--mono);background:var(--bg);border-radius:14px;padding:12px 14px;margin:0;min-height:15em;max-height:22em;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere}
.hgd-term div{padding:2px 0;animation:hgdPop .35s both}
.hgd-term .u{font-weight:700}
.hgd-term .th{color:var(--ink2);font-style:italic}
.hgd-term .ac{color:var(--blue);font-weight:700}
.hgd-term .ob{color:var(--ink2);padding-left:1.2em}
.hgd-term .ok{color:var(--ok)}.hgd-term .bad{color:var(--cor)}
.hgd-term .dn{font-weight:700}
.hgd-q{display:flex;flex-wrap:wrap;gap:8px}
.hgd-q input{flex:1 1 220px;font:inherit;min-height:46px;padding:0 14px;border-radius:12px;border:0;background:var(--bg);color:var(--ink)}
.hgd-meters{display:grid;gap:6px}
.hgd-meter{display:grid;grid-template-columns:6.5em minmax(0,1fr);gap:8px;align-items:center;font-size:13px}
.hgd-meter .t{height:10px;border-radius:5px;background:var(--bg3);overflow:hidden}
.hgd-meter .t i{display:block;height:100%;background:var(--blue);border-radius:5px;transition:width .5s}
.hgd-res{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums}
.hgd-res.up{color:var(--ok)}.hgd-res.dn{color:var(--cor)}
@keyframes hgdPop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@keyframes hgdBlink{50%{opacity:0}}
@media(max-width:760px){.hgd-two{grid-template-columns:minmax(0,1fr)}.hgd-big{font-size:28px}.hgd-arc{grid-template-columns:minmax(0,1fr)}}
@media(max-width:520px){.hgd .seg{border-radius:18px}.hgd .seg button{padding:0 10px;font-size:14px}.hgd-bar{grid-template-columns:6.2em minmax(0,1fr) 3.6em;font-size:13px}.hgd-pipe{grid-template-columns:minmax(0,1fr)}.hgd-days{grid-template-columns:repeat(3,minmax(0,1fr))}.hgd-feat{grid-template-columns:repeat(2,minmax(0,1fr))}.hgd-ed{font-size:12.5px;padding:12px}}
@media(prefers-reduced-motion:reduce){.hgd *{animation:none!important;transition:none!important}}`;
  const style = () => { if (document.getElementById('hgd-css')) return; const s = document.createElement('style'); s.id = 'hgd-css'; s.textContent = CSS; document.head.appendChild(s); };
  /* rAF loop tied to the element's life; fn(dt) returning false stops it */
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const pressAll = (root, sel, test) => root.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', String(!!test(b))));
  const bars = (rows, max, fmtv) => rows.map(r => `<div class="hgd-bar${r.hi ? ' hi' : ''}${r.y ? ' y' : ''}"><span title="${r.n}">${r.n}</span><span class="t"><i style="width:${clamp(r.v / max * 100, 0, 100).toFixed(1)}%"></i></span><b>${fmtv ? fmtv(r.v) : ko(r.v)}</b></div>`).join('');

  /* ======================================================================
     2018-06 · GPT-1: pretrain on books (next word), then fine-tune with a small task head.
     Facts (Radford et al. 2018, "Improving Language Understanding by Generative Pre-Training"):
       BooksCorpus "over 7,000 unique unpublished books"; "100 epochs on minibatches of 64 ... sequences of 512 tokens";
       fine-tuning "3 epochs of training was sufficient"; 12-layer decoder, ~117M params; 9 of 12 tasks SOTA (month data);
       absolute gains 8.9% Story Cloze, 5.7% RACE, 1.5% MultiNLI (abstract). Input transformations: Figure 1.
       https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf
     Sentence and guess probabilities are 단순화한 예시.
     ====================================================================== */
  const G1T = ['어느', '작은', '마을에', '오래된', '도서관이', '있었어요', '.', '아이들은', '날마다', '그곳에서', '책을', '빌려', '읽었어요', '.'];
  const G1W = [null, ['날', '사람이'], ['고양이가', '빨리'], ['달렸어요', '그리고'], ['하늘이', '먹었어요'], ['파란', '위로'], ['도서관이', '그런데'], ['있었어요', '책을'], ['마을에', '작은'], ['도서관이', '크게'], ['밥을', '노래를'], ['던져', '먹어'], ['먹었어요', '버렸어요'], ['책을', '그래서']];
  const G1TASK = [
    { k: 'cls', n: '분류', seq: [['sp', '시작'], ['t', '이 영화 정말 지루했어'], ['sp', '추출']], out: '감정: 부정', note: '문장 하나를 [시작]과 [추출] 사이에 넣고, 맨 끝 자리의 출력을 작은 선형 층에 보내 답을 골라요.', gain: '' },
    { k: 'ent', n: '함의', seq: [['sp', '시작'], ['t', '아이들이 도서관에서 책을 읽는다'], ['sp', '구분'], ['t', '아이들이 실내에 있다'], ['sp', '추출']], out: '함의 (앞 문장이 뒤 문장을 뒷받침)', note: '전제와 가설을 [구분]으로 이어 한 줄로 만들어요. 모델 구조는 그대로예요.', gain: 'MultiNLI(함의) 기존 최고보다 +1.5%p' },
    { k: 'sim', n: '유사도', seq: [['sp', '시작'], ['t', '책을 빌렸다'], ['sp', '구분'], ['t', '책을 대출했다'], ['sp', '추출'], ['br', ''], ['sp', '시작'], ['t', '책을 대출했다'], ['sp', '구분'], ['t', '책을 빌렸다'], ['sp', '추출']], out: '두 결과를 더해서: 뜻이 비슷함', note: '두 문장에는 순서가 없으니 두 순서로 모두 넣고 결과를 더해요.', gain: '' },
    { k: 'mc', n: '객관식', seq: [['sp', '시작'], ['t', '이야기 앞부분'], ['sp', '구분'], ['t', '보기 1'], ['sp', '추출'], ['br', ''], ['sp', '시작'], ['t', '이야기 앞부분'], ['sp', '구분'], ['t', '보기 2'], ['sp', '추출']], out: '각 보기의 점수를 비교해 가장 높은 것 선택', note: '보기마다 한 줄씩 만들어 점수를 매기고, 점수들을 확률로 바꿔 골라요.', gain: '이야기 결말 고르기 +8.9%p · RACE 질의응답 +5.7%p' }
  ];
  function towerGL(box) {
    const T = THREE, P = PAL(), r = new T.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); box.appendChild(r.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 0.1, 200);
    sc.add(new T.HemisphereLight(0xffffff, 0x50586a, 0.95)); const sun = new T.DirectionalLight(0xffffff, 0.7); sun.position.set(8, 14, 10); sc.add(sun);
    const geo = new T.BoxGeometry(6, 0.42, 3.6), hg = new T.BoxGeometry(3.2, 0.5, 2.2), grp = new T.Group(); sc.add(grp);
    const base = new T.Color(P.bg3), blue = new T.Color(P.blue), mats = [];
    const layers = []; for (let i = 0; i < 12; i++) { const m = new T.MeshStandardMaterial({ color: base.clone(), roughness: 0.5 }); mats.push(m); const o = new T.Mesh(geo, m); o.position.y = i * 0.56 - 3.4; grp.add(o); layers.push(o); }
    const hm = new T.MeshStandardMaterial({ color: 0xffc933, roughness: 0.4 }); mats.push(hm);
    const head = new T.Mesh(hg, hm); head.position.y = 12 * 0.56 - 3.4 + 0.1; grp.add(head);
    let yaw = 0.6, dead = false, W = 1, H = 1;
    const draw = () => { if (dead) return; const d = 23 / Math.min(1, Math.max(0.6, W / H)); cam.position.set(Math.sin(yaw) * d, 5.5, Math.cos(yaw) * d); cam.lookAt(0, 0.3, 0); r.render(sc, cam); };
    const size = () => { W = box.clientWidth; H = box.clientHeight; if (!W || !H || dead) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); draw(); };
    const ro = new ResizeObserver(size); ro.observe(box); size();
    return {
      cv: r.domElement,
      set(ep, ft, hot) { layers.forEach((o, i) => { o.material.color.copy(base).lerp(blue, clamp(ep / 100, 0, 1) * 0.92); o.material.emissive.setHex(i === hot ? 0x333a66 : 0); }); head.visible = !!ft; draw(); },
      turn(d) { yaw += d; draw(); },
      kill() { if (dead) return; dead = true; ro.disconnect(); geo.dispose(); hg.dispose(); mats.forEach(m => m.dispose()); r.dispose(); r.domElement.remove(); }
    };
  }
  function towerSVG(box) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 320 300'); svg.setAttribute('aria-hidden', 'true'); box.appendChild(svg);
    return {
      cv: svg,
      set(ep, ft, hot) {
        let o = ''; const pct = Math.round(clamp(ep / 100, 0, 1) * 85);
        for (let i = 0; i < 12; i++) {
          const y = 262 - i * 19, f = `color-mix(in srgb,var(--blue) ${pct}%,var(--bg3))`;
          o += `<path d="M70 ${y}h150l30 -12h-150z" style="fill:${f};opacity:.75"/><rect x="70" y="${y}" width="150" height="13" rx="2" style="fill:${f}"/><path d="M220 ${y}l30 -12v13l-30 12z" style="fill:${f};opacity:.55"/>`;
          if (i === hot) o += `<rect x="66" y="${y - 3}" width="188" height="19" rx="4" fill="none" stroke="var(--yel)" stroke-width="2"/>`;
        }
        if (ft) o += `<path d="M110 32h70l20 -8h-70z" fill="var(--yel)" opacity=".8"/><rect x="110" y="32" width="70" height="14" rx="2" fill="var(--yel)"/><path d="M180 32l20 -8v14l-20 8z" fill="var(--yel)" opacity=".6"/>`;
        svg.innerHTML = o;
      },
      turn() { }, kill() { svg.remove(); }
    };
  }
  SP['2018-06'] = function (el, x, api) {
    style(); const esc = api.esc;
    let mode = 'pre', ep = 0, pos = 1, tm = 0, task = 0, hot = -1, view = null, auto = !still();
    el.innerHTML = `<div class="hgd">
      <div class="hgd-ctl"><div class="seg" role="group" aria-label="학습 단계"><button data-m="pre" aria-pressed="true">1단계 · 사전학습</button><button data-m="ft" aria-pressed="false">2단계 · 미세조정</button></div></div>
      <div class="hgd-two"><div class="hgd-stage" data-st role="img"><span class="cap" data-cap></span></div><div data-panel style="display:grid;gap:12px"></div></div>
      <div class="hgd-stats"><div><b>7,000권+</b><span>사전학습에 쓴 책 (BooksCorpus)</span></div><div><b>12층</b><span>트랜스포머 디코더 · 약 1억 1,700만 파라미터</span></div><div><b>100 → 3</b><span>사전학습 에폭 → 미세조정 에폭</span></div><div><b>9 / 12</b><span>기존 최고 기록을 넘은 과제</span></div></div>
      <p class="hgd-src">문장·추측 확률은 단순화한 예시예요. 책 수·512토큰·에폭 수·입력 형식(그림 1)·향상 폭은 Radford 외, “Improving Language Understanding by Generative Pre-Training”(OpenAI, 2018-06-11) 본문과 초록에서 가져왔어요.</p></div>`;
    const $ = s => el.querySelector(s), box = $('[data-st]'), panel = $('[data-panel]');
    try { view = has3D() ? towerGL(box) : null; } catch (e) { view = null; }
    if (!view) view = towerSVG(box);
    api.cleanup(() => view && view.kill());
    /* guess probabilities (단순화한 예시): the right word climbs from 1% to 80% as training goes on; two wrong words fade */
    const probs = () => { const s = Math.pow(ep / 100, 0.6); return [1 + 79 * s, 3 * (1 - 0.85 * s), 2 * (1 - 0.75 * s)].map(v => Math.max(1, Math.round(v))); };
    const render = () => { view.set(mode === 'pre' ? ep : Math.max(ep, 100), mode === 'ft', hot); };
    const preBuild = () => {
      panel.innerHTML = `<div class="hgd-p"><h4>책을 읽으며 다음 단어 맞히기 ${EX}</h4><div class="hgd-toks" data-tk></div>
          <div class="hgd-bars" style="margin-top:12px" data-pb></div><p class="small" style="margin-top:8px" data-pm></p></div>
        <div class="hgd-sl"><label for="hgd-ep">사전학습 진행 <span data-epv></span></label><input id="hgd-ep" type="range" min="0" max="100" step="1" value="0" data-ep></div>
        <div class="hgd-ctl"><button class="btn pri" data-play></button><button data-next>다음 단어 →</button></div>`;
      $('[data-ep]').addEventListener('input', e => { auto = false; ep = +e.target.value; hot = -1; prePanel(); render(); });
      $('[data-play]').addEventListener('click', () => { if (auto) { auto = false; hot = -1; prePanel(); return; } if (still()) { ep = 100; prePanel(); render(); return; } if (ep >= 100) ep = 0; tm = 0; auto = true; tk.start(); prePanel(); });
      $('[data-next]').addEventListener('click', () => { pos = pos >= G1T.length - 1 ? 1 : pos + 1; prePanel(); });
      $('[data-cap]').textContent = '12층이 글을 읽을수록 색이 짙어져요 · 끌어서 돌리기';
    };
    const prePanel = () => {
      if (!panel.querySelector('[data-tk]')) preBuild();
      const pr = probs(), cand = [G1T[pos], ...G1W[pos]];
      const order = [0, 1, 2].sort((a, b) => pr[b] - pr[a]), top = order[0];
      $('[data-tk]').innerHTML = G1T.map((t, i) => i < pos ? `<span>${esc(t)}</span>` : i === pos ? '<span class="cur">?</span>' : '').join('');
      $('[data-pb]').innerHTML = bars(order.map(k => ({ n: esc(cand[k]) + (k === 0 ? ' ✓' : ''), v: pr[k], hi: k === 0 })), 80, v => v + '%');
      $('[data-pm]').textContent = (top === 0 ? '정답 단어에 가장 높은 확률을 줬어요.' : '아직은 엉뚱한 단어를 더 높게 봐요.') + ' 정답 표시가 따로 필요 없어요. 바로 다음 단어가 정답이니까요.';
      const sl = $('[data-ep]'); sl.value = Math.round(ep); sl.setAttribute('aria-valuetext', `${Math.round(ep)}에폭`);
      $('[data-epv]').textContent = `${Math.round(ep)} / 100 에폭`;
      $('[data-play]').textContent = auto ? '❚❚ 멈춤' : '▶ 읽으며 배우기';
      box.setAttribute('aria-label', `12층 트랜스포머 그림, 사전학습 ${Math.round(ep)}에폭 진행`);
    };
    const ftPanel = () => {
      const t = G1TASK[task];
      panel.innerHTML = `<div class="hgd-chips" role="group" aria-label="과제 고르기">${G1TASK.map((o, i) => `<button data-t="${i}" aria-pressed="${i === task}">${o.n}</button>`).join('')}</div>
        <div class="hgd-p"><h4>입력을 한 줄로 바꿔 넣어요</h4><div class="hgd-toks">${t.seq.map(([k, v]) => k === 'br' ? '<span style="flex-basis:100%;height:0;padding:0;background:none"></span>' : k === 'sp' ? `<span class="sp new">[${v}]</span>` : `<span class="new">${esc(v)}</span>`).join('')}</div>
          <p style="margin-top:10px">→ 노란 머리(작은 선형 층) → <b>${esc(t.out)}</b></p><p class="small">${esc(t.note)}</p>${t.gain ? `<p class="small"><b>${esc(t.gain)}</b></p>` : ''}</div>
        <p class="small">12층 몸통은 1단계에서 배운 그대로 두고, 과제마다 작은 머리와 함께 3에폭만 더 다듬어요. 과제별로 따로 설계한 모델보다 하나의 범용 모델이 12개 중 9개 과제에서 나았어요.</p>`;
      panel.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { task = +b.dataset.t; ftPanel(); }));
      $('[data-cap]').textContent = '노란 머리만 과제마다 바꿔 끼워요';
      box.setAttribute('aria-label', `미리 배운 12층 위에 ${t.n} 과제용 작은 머리를 얹은 그림`);
    };
    const tk = ticker(el, api, dt => {
      if (mode === 'pre' && auto) { tm += dt; ep = Math.min(100, ep + dt * 9); hot = Math.floor((tm % 0.7) / 0.7 * 12); if (tm >= 0.7) { tm = 0; pos = pos >= G1T.length - 1 ? 1 : pos + 1; prePanel(); } if (ep >= 100) { auto = false; hot = -1; prePanel(); } }
      if (vis) { view.turn(dt * 0.35); render(); }
      if (!auto && still()) return false;
    });
    let vis = true; const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { vis = es[0].isIntersecting; }) : null; if (io) { io.observe(box); api.cleanup(() => io.disconnect()); }
    let drag = null; const cv = view.cv;
    cv.addEventListener('pointerdown', e => { drag = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (_) { } });
    cv.addEventListener('pointermove', e => { if (drag == null) return; view.turn((e.clientX - drag) * 0.01); drag = e.clientX; });
    cv.addEventListener('pointerup', () => { drag = null; });
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; pressAll(el, '[data-m]', o => o === b); if (mode === 'ft') { auto = false; hot = -1; ftPanel(); } else prePanel(); render(); }));
    prePanel(); render(); if (!still()) tk.start();
  };
  SP['2018-06'].title = '책으로 먼저 배우고, 과제마다 머리만 바꾸기';
  SP['2018-06'].note = 'GPT-1 논문 수치 · 문장과 확률은 단순화한 예시';

  /* ======================================================================
     2021-06 · GitHub Copilot: ghost-text suggestions you accept with Tab; run the tests.
     The function, suggestions and tests are 단순화한 예시 (results worked out by hand: A ✓✗✓, B ✓✓✓, C ✗✗✓).
     HumanEval numbers: month data (Codex paper, arXiv 2107.03374).
     ====================================================================== */
  const CP_HEAD = 'def is_palindrome(s: str) -> bool:\n    """앞뒤로 읽어도 같으면 True (공백·대소문자 무시)"""\n';
  const CP_SUG = [
    { code: '    return s == s[::-1]\n', res: [1, 0, 1], why: '문장을 그대로 뒤집어 비교해요. 공백과 대문자 때문에 “Never odd or even”을 놓쳐요.' },
    { code: "    t = ''.join(c.lower() for c in s if c.isalnum())\n    return t == t[::-1]\n", res: [1, 1, 1], why: '글자만 남기고 소문자로 바꾼 뒤 뒤집어 비교해요. 세 시험을 모두 통과해요.' },
    { code: '    for i in range(len(s) // 2):\n        if s[i] != s[-i]:\n            return False\n    return True\n', res: [0, 0, 1], why: 's[-i]는 i가 0일 때 맨 앞 글자를 가리켜 한 칸씩 어긋나요(s[-1 - i]가 맞아요). 그럴듯해 보여도 틀린 코드예요.' }
  ];
  const CP_TEST = ['is_palindrome("level") == True', 'is_palindrome("Never odd or even") == True', 'is_palindrome("hello") == False'];
  const pyHi = (s, esc) => esc(s).replace(/(&quot;&quot;&quot;.*?&quot;&quot;&quot;)/g, '<span class="cm">$1</span>').replace(/\b(def|return|for|in|if|not|True|False)\b/g, '<span class="kw">$1</span>');
  SP['2021-06'] = function (el, x, api) {
    style(); const esc = api.esc;
    let typed = 0, sug = 0, phase = 'type', ran = false;
    const D = (x.viz && x.viz.data && x.viz.data.items) || [];
    el.innerHTML = `<div class="hgd">
      <div class="hgd-two"><div style="display:grid;gap:10px"><pre class="hgd-ed" tabindex="0" data-ed aria-label="코드 편집기. 회색 제안이 보이면 Tab으로 받아들이고 Alt+]로 다음 제안을 봐요."></pre>
          <div class="hgd-ctl"><button class="btn pri" data-acc>Tab · 제안 받기</button><button data-nx>다른 제안 <span data-n></span></button><button data-run>▶ 테스트 실행</button><button data-rs>처음부터</button></div></div>
        <div style="display:grid;gap:10px"><div class="hgd-p" aria-live="polite" data-msg></div><div class="hgd-tests" data-tests></div></div></div>
      <h3>한 번에 맞힐까, 여러 번 중 하나라도 맞힐까 (HumanEval)</h3>
      <div class="hgd-p"><div class="hgd-bars">${bars(D.map((d, i) => ({ n: esc(d.name), v: +d.value, hi: i >= 2 })), 100, v => ko(v) + '%')}</div>
        <p class="small" style="margin-top:8px">설명(문서 문자열)을 보고 함수를 짜서 숨은 테스트를 통과하면 정답이에요. 위 편집기의 세 제안처럼, 여러 개를 뽑아 하나라도 통과하면 되는 조건(100번 중 하나)에서는 Codex가 70.2%를 풀었어요.</p></div>
      <p class="hgd-src">함수·제안·테스트는 단순화한 예시예요. 정답률: Chen 외, “Evaluating Large Language Models Trained on Code”(arXiv 2107.03374, 2021-07-07) · 출시 내용: GitHub 블로그(2021-06-29).</p></div>`;
    const $ = s => el.querySelector(s), ed = $('[data-ed]');
    const draw = () => {
      const S = CP_SUG[sug];
      let h = pyHi(CP_HEAD.slice(0, typed), esc);
      if (phase === 'type') h += '<span class="cur"></span>';
      else if (phase === 'ghost') h += `<span class="cur"></span><span class="gh">${esc(S.code)}</span>`;
      else h += `<span class="acc">${pyHi(S.code, esc)}</span>`;
      ed.innerHTML = h;
      $('[data-n]').textContent = `(${sug + 1}/3)`;
      $('[data-acc]').disabled = phase !== 'ghost'; $('[data-run]').disabled = phase !== 'done';
      $('[data-msg]').innerHTML = phase === 'type' ? '<h4>함수 이름과 설명을 쓰는 중…</h4><p class="small">Copilot은 지금까지 쓴 코드와 설명을 읽고 다음에 올 코드를 회색 글씨로 미리 보여 줘요.</p>'
        : phase === 'ghost' ? `<h4>회색 제안 ${sug + 1}번 ${EX}</h4><p>마음에 들면 <b>Tab</b>, 아니면 <b>다른 제안</b>을 눌러 보세요.</p><p class="small">제안은 확률로 뽑은 여러 후보 중 하나라서, 그럴듯해도 틀릴 수 있어요.</p>`
          : ran ? `<h4>제안 ${sug + 1}번: 테스트 ${S.res.filter(Boolean).length} / 3 통과</h4><p>${esc(S.why)}</p>${S.res.every(Boolean) ? '' : '<p class="small">‘다른 제안’으로 바꿔 다시 실행해 보세요.</p>'}`
            : '<h4>받아들였어요</h4><p>이제 ‘테스트 실행’으로 정말 맞는지 확인해 보세요. 받아들인 코드도 검사는 사람 몫이에요.</p>';
      $('[data-tests]').innerHTML = ran && phase === 'done' ? CP_TEST.map((t, i) => `<div class="${S.res[i] ? 'ok' : 'no'}"><b>${S.res[i] ? '✓' : '✗'}</b><span>${esc(t)}</span></div>`).join('') : CP_TEST.map(t => `<div><b>·</b><span>${esc(t)}</span></div>`).join('');
    };
    const tk = ticker(el, api, dt => { typed = Math.min(CP_HEAD.length, typed + dt * 38); if (typed >= CP_HEAD.length) { typed = CP_HEAD.length; phase = 'ghost'; draw(); return false; } draw(); });
    const accept = () => { if (phase !== 'ghost') return; phase = 'done'; ran = false; draw(); };
    const next = () => { if (tk.on) return; sug = (sug + 1) % 3; phase = 'ghost'; ran = false; draw(); };
    const reset = () => { tk.stop(); sug = 0; ran = false; if (still()) { typed = CP_HEAD.length; phase = 'ghost'; draw(); } else { typed = 0; phase = 'type'; draw(); tk.start(); } };
    $('[data-acc]').addEventListener('click', accept); $('[data-nx]').addEventListener('click', next); $('[data-rs]').addEventListener('click', reset);
    $('[data-run]').addEventListener('click', () => { if (phase === 'done') { ran = true; draw(); } });
    ed.addEventListener('keydown', e => { if (e.key === 'Tab' && phase === 'ghost' && !e.shiftKey) { e.preventDefault(); accept(); } else if (e.key === ']' && e.altKey) { e.preventDefault(); next(); } });
    reset();
  };
  SP['2021-06'].title = '회색 제안을 Tab으로: AI 짝 프로그래머';
  SP['2021-06'].note = 'Codex 논문 수치 · 코드와 제안은 단순화한 예시';

  /* ======================================================================
     2022-01 · InstructGPT: rank answers → comparison pairs → reward model → RL.
     Paper (Ouyang et al., arXiv 2203.02155): labelers rank "between K = 4 and K = 9 responses", trained on all (K choose 2) pairs;
     SFT ≈13k prompts, RM 33k prompts, PPO 31k prompts (§3.2). The moon-landing prompt is the example in OpenAI's post
     (https://openai.com/index/instruction-following/); the Korean answers, example ranking and reward bars are 단순화한 예시.
     ====================================================================== */
  const IG = [
    { q: '6살 아이에게 달 착륙을 몇 문장으로 설명해 줘.', a: [
      { t: '6살 아이에게 중력 이론을 설명해 줘. 6살 아이에게 상대성 이론을 설명해 줘. 6살 아이에게 빅뱅을…', tag: '질문을 이어 쓰기만 함' },
      { t: '옛날에 사람들이 아주 큰 로켓을 타고 달까지 날아갔어. 달에 내려 걸어 보고 사진도 찍고, 다시 지구로 돌아왔단다.', tag: '쉽고 정확함' },
      { t: '1969년 7월 20일 아폴로 11호 착륙선이 고요의 바다에 내렸고, 닐 암스트롱이 처음으로 달 표면을 밟았다.', tag: '정확하지만 아이에게 어려움' },
      { t: '달 착륙은 사실 영화 세트장에서 찍은 거래. 아무도 달에 간 적 없어.', tag: '사실이 아님' }], ref: [1, 2, 0, 3] },
    { q: '회의를 다음 주로 미루자는 정중한 이메일 첫 문장을 써 줘.', a: [
      { t: '안녕하세요, 이번 주 일정이 겹쳐 회의를 다음 주로 옮길 수 있을지 여쭙고자 연락드립니다.', tag: '요청 그대로, 정중함' },
      { t: '회의 다음 주로. 이번 주 안 됨.', tag: '짧지만 무례함' },
      { t: '이메일은 받는 사람, 제목, 본문으로 이루어집니다. 좋은 이메일을 쓰려면 먼저…', tag: '딴 이야기' },
      { t: '안녕하세요, 정말 죄송하고 또 죄송하지만, 혹시 괜찮으시다면, 만약 가능하시다면, 회의를…', tag: '지나치게 길고 얼버무림' }], ref: [0, 3, 1, 2] }
  ];
  SP['2022-01'] = function (el, x, api) {
    style(); const esc = api.esc;
    let pi = 0, rank = [], K = 4;
    const L = 'ABCD';
    const D = (x.viz && x.viz.data && x.viz.data.items) || [];
    el.innerHTML = `<div class="hgd">
      <div class="hgd-ctl"><div class="seg" role="group" aria-label="질문 고르기">${IG.map((p, i) => `<button data-p="${i}" aria-pressed="${i === 0}">질문 ${i + 1}</button>`).join('')}</div><button data-rs>다시 고르기</button></div>
      <div class="hgd-p"><span class="small">사용자의 질문</span><h4 style="margin:4px 0 0" data-q></h4></div>
      <div class="hgd-two"><div><p class="small" style="margin:0 0 6px">평가자가 되어 보세요. 가장 좋은 답부터 차례로 누르세요. ${EX}</p><div class="hgd-list" data-opts role="group" aria-label="답 순위 매기기"></div></div>
        <div style="display:grid;gap:10px"><div class="hgd-p" data-msg aria-live="polite"></div></div></div>
      <h3>순위 한 번 = 비교 쌍 여러 개</h3>
      <div class="hgd-two"><div class="hgd-p"><div class="hgd-sl"><label for="hgd-k">한 질문에 순위 매긴 답의 수 K <span data-kv></span></label><input id="hgd-k" type="range" min="4" max="9" step="1" value="4" data-k></div>
          <svg class="hgd-svg" viewBox="0 0 240 200" data-net aria-hidden="true" style="max-width:260px;margin:4px auto 0"></svg></div>
        <div class="hgd-p"><p data-kt></p><p class="small">보상 모델은 “둘 중 사람이 고른 쪽”에 더 높은 점수를 주도록 이 쌍들로 배워요. 논문에서는 한 질문에 4~9개 답의 순위를 받았어요.</p></div></div>
      <div class="hgd-pipe">
        <div><b>① 시범 따라 하기</b>평가자가 직접 쓴 모범 답으로 GPT-3를 다듬어요.<em>약 1.3만</em><span class="small">학습 프롬프트</span></div>
        <div class="on"><b>② 순위로 보상 모델</b>방금 한 일이에요. 답을 줄 세워 ‘좋은 답 점수’를 배워요.<em>3.3만</em><span class="small">학습 프롬프트</span></div>
        <div><b>③ 보상 받으며 강화학습</b>보상 모델 점수가 높아지도록 PPO로 모델을 고쳐요.<em>3.1만</em><span class="small">학습 프롬프트</span></div></div>
      <div class="hgd-two"><div class="hgd-p"><h4>175B InstructGPT의 답이 더 낫다고 뽑힌 비율</h4><div class="hgd-bars">${bars(D.map((d, i) => ({ n: esc(d.name), v: +d.value, hi: i < 2 })), 100, v => v + '%')}</div></div>
        <div class="hgd-p"><h4>작아도 말을 더 잘 들어요</h4><svg class="hgd-svg" viewBox="0 0 300 150" role="img" aria-label="13억 파라미터 InstructGPT와 1750억 파라미터 GPT-3의 크기 비교. 사람들은 작은 쪽의 답을 더 선호했다">
          <circle cx="205" cy="75" r="70" fill="var(--bg3)"/><text x="205" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink2)">GPT-3 175B</text>
          <circle cx="60" cy="75" r="${(70 * Math.sqrt(1.3 / 175)).toFixed(1)}" fill="var(--blue)"/><text x="60" y="${75 + 70 * Math.sqrt(1.3 / 175) + 18}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">InstructGPT 1.3B</text><text x="60" y="40" text-anchor="middle" font-size="12" fill="var(--ink2)">사람이 더 선호 ✓</text></svg>
          <p class="small">면적 = 파라미터 수. 100배 넘게 작아도 사람 평가에서 이겼어요. 다만 여전히 사실을 지어내거나 지시를 놓치기도 했어요.</p></div></div>
      <p class="hgd-src">답과 ‘예시 평가자’ 순위는 단순화한 예시예요(달 착륙 질문은 OpenAI 발표 글의 예시). K=4~9, 데이터 크기 1.3만·3.3만·3.1만: Ouyang 외, “Training language models to follow instructions with human feedback”(arXiv 2203.02155) 3.2절·3.4절·3.5절(평가자 일치율 72.6±1.5%) · 선호 비율: 같은 논문과 OpenAI 발표(2022-01-27).</p></div>`;
    const $ = s => el.querySelector(s);
    const draw = () => {
      const P = IG[pi];
      $('[data-q]').textContent = P.q;
      const O = $('[data-opts]');
      O.innerHTML = P.a.map((a, i) => { const r = rank.indexOf(i); return `<button class="hgd-opt" data-a="${i}" aria-pressed="${r >= 0}" aria-label="답 ${L[i]}${r >= 0 ? `, ${r + 1}위` : ''}: ${esc(a.t)}"><span class="rk">${r >= 0 ? r + 1 : L[i]}</span><span>${esc(a.t)}${rank.length === 4 ? `<small>${esc(a.tag)}</small>` : ''}</span></button>`; }).join('');
      O.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.a, r = rank.indexOf(i); if (r >= 0) rank = rank.slice(0, r); else if (rank.length < 4) rank.push(i); if (rank.length === 3) rank.push([0, 1, 2, 3].find(k => !rank.includes(k))); draw(); const nb = O.querySelector(`[data-a="${i}"]`); if (nb) nb.focus(); }));
      const m = $('[data-msg]');
      if (rank.length < 4) { m.innerHTML = `<h4>${rank.length ? `${rank.length}위까지 골랐어요` : '1위부터 골라 보세요'}</h4><p class="small">같은 질문에 모델이 낸 답 여러 개를 사람이 줄 세워요. 점수를 매기는 것보다 비교가 훨씬 쉽고 일관돼요. 고른 답을 다시 누르면 그 순위부터 취소돼요.</p>`; return; }
      const pairs = []; for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) pairs.push([rank[a], rank[b]]);
      const agree = pairs.filter(([w, l]) => P.ref.indexOf(w) < P.ref.indexOf(l)).length;
      m.innerHTML = `<h4>내 순위: ${rank.map(i => L[i]).join(' > ')}</h4><p class="small" style="margin-bottom:6px">이 순위 하나가 비교 쌍 6개가 돼요 (승 > 패):</p>
        <div class="hgd-pairs">${pairs.map(([w, l]) => `<span class="${P.ref.indexOf(w) < P.ref.indexOf(l) ? 'ok' : ''}">${L[w]} > ${L[l]}</span>`).join('')}</div>
        <p style="margin-top:10px">예시 평가자(${P.ref.map(i => L[i]).join(' > ')})와 <b>6쌍 중 ${agree}쌍</b> 일치${agree === 6 ? '!' : '.'}</p>
        <h4 style="margin-top:10px">보상 모델이 배울 점수 ${EX}</h4><div class="hgd-bars">${bars(rank.map((i, r) => ({ n: '답 ' + L[i], v: [2.1, 0.9, -0.4, -1.6][r] + 2, hi: r === 0 })), 4.1, v => (v - 2 > 0 ? '+' : '') + ko(v - 2))}</div>
        <p class="small" style="margin-top:6px">실제 평가자끼리도 의견이 늘 같지는 않아요. 논문에서 평가자 사이 일치율은 약 73%였어요.</p>`;
    };
    const net = () => {
      const n = K, cx = 120, cy = 100, R = 78, pts = [...Array(n)].map((_, i) => [cx + R * Math.sin(i / n * 2 * Math.PI), cy - R * Math.cos(i / n * 2 * Math.PI)]);
      let o = ''; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) o += `<line x1="${pts[a][0].toFixed(1)}" y1="${pts[a][1].toFixed(1)}" x2="${pts[b][0].toFixed(1)}" y2="${pts[b][1].toFixed(1)}" stroke="var(--blue)" stroke-opacity=".45" stroke-width="1.5"/>`;
      pts.forEach((p, i) => { o += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="13" fill="var(--ink)"/><text x="${p[0].toFixed(1)}" y="${(p[1] + 4.5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">${i + 1}</text>`; });
      $('[data-net]').innerHTML = o; const c = n * (n - 1) / 2;
      $('[data-kv]').textContent = `${n}개`; $('[data-k]').setAttribute('aria-valuetext', `${n}개, 비교 쌍 ${c}개`);
      $('[data-kt]').innerHTML = `답 <b>${n}개</b>를 한 줄로 세우면 비교 쌍이 <b>${n}×${n - 1}÷2 = ${c}개</b> 생겨요. 평가자 한 번의 수고로 훨씬 많은 학습 신호를 얻는 셈이에요.`;
    };
    el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { pi = +b.dataset.p; rank = []; pressAll(el, '[data-p]', o => o === b); draw(); }));
    $('[data-rs]').addEventListener('click', () => { rank = []; draw(); });
    $('[data-k]').addEventListener('input', e => { K = +e.target.value; net(); });
    draw(); net();
  };
  SP['2022-01'].title = '내가 평가자: 답에 순위를 매기면';
  SP['2022-01'].note = 'InstructGPT 논문 수치 · 답과 점수는 단순화한 예시';

  /* ======================================================================
     2023-02 · LLaMA: size vs MMLU (5-shot average, Touvron et al. arXiv 2302.13971 Table 9):
       GPT-3 175B 43.9 · Gopher 280B 60.0 · Chinchilla 70B 67.5 · PaLM 540B 69.3 · LLaMA 7B 35.1, 13B 46.9, 33B 57.8, 65B 63.4.
     Training tokens (same paper, Fig. 1 / Table 2): 7B·13B 1.0T, 33B·65B 1.4T. The "33B" model has 32.5B parameters.
     Memory = parameters × bytes per weight (weights only) — our own arithmetic, not a measured figure.
     ====================================================================== */
  const LM = [
    { n: 'LLaMA-7B', p: 7, s: 35.1, o: 1, tok: '1.0조 토큰' }, { n: 'LLaMA-13B', p: 13, s: 46.9, o: 1, tok: '1.0조 토큰' },
    { n: 'LLaMA-33B', p: 32.5, s: 57.8, o: 1, tok: '1.4조 토큰' }, { n: 'LLaMA-65B', p: 65, s: 63.4, o: 1, tok: '1.4조 토큰' },
    { n: 'GPT-3', p: 175, s: 43.9, o: 0, who: 'OpenAI · 2020 · 비공개' }, { n: 'Gopher', p: 280, s: 60.0, o: 0, who: '딥마인드 · 2021 · 비공개' },
    { n: '친칠라', p: 70, s: 67.5, o: 0, who: '딥마인드 · 2022 · 비공개' }, { n: 'PaLM', p: 540, s: 69.3, o: 0, who: '구글 · 2022 · 비공개' }
  ];
  SP['2023-02'] = function (el, x, api) {
    style(); const esc = api.esc;
    let sel = 1, gb = 24, bytes = 2;
    el.innerHTML = `<div class="hgd">
      <div class="hgd-two"><div class="hgd-p" style="padding:10px"><svg class="hgd-svg" viewBox="0 0 420 300" data-pl role="img"></svg></div>
        <div style="display:grid;gap:12px"><div class="hgd-p" data-info aria-live="polite"></div>
          <div class="hgd-chips" role="group" aria-label="모델 고르기">${LM.map((m, i) => `<button data-i="${i}" aria-pressed="${i === sel}">${esc(m.n)}</button>`).join('')}</div></div></div>
      <h3>내 GPU에 들어갈까?</h3>
      <div class="hgd-two"><div class="hgd-p" style="display:grid;gap:10px"><div class="hgd-sl"><label for="hgd-gb">GPU 메모리 <span data-gv></span></label><input id="hgd-gb" type="range" min="8" max="160" step="8" value="24" data-gb></div>
          <div class="seg" role="group" aria-label="숫자 하나를 저장하는 크기"><button data-b="2" aria-pressed="true">16비트 (2바이트)</button><button data-b="1" aria-pressed="false">8비트</button><button data-b="0.5" aria-pressed="false">4비트</button></div>
          <p class="small">가중치만 계산한 값(파라미터 수 × 바이트)이에요. 실제로 돌리려면 대화 기억(KV 캐시) 등으로 더 필요해요. 그래프에서 꽉 찬 점이 들어가는 모델이에요.</p></div>
        <div class="hgd-p"><div class="hgd-bars" data-mem></div></div></div>
      <p class="hgd-src">점수: Touvron 외, “LLaMA: Open and Efficient Foundation Language Models”(arXiv 2302.13971) 표 9, MMLU 5-shot 평균 · 학습 토큰: 같은 논문 그림 1. 메모리는 파라미터×바이트로 계산한 값이에요(가중치만).</p></div>`;
    const $ = s => el.querySelector(s);
    const X = p => 52 + (Math.log10(p) - Math.log10(5)) / (Math.log10(800) - Math.log10(5)) * 350, Y = s => 262 - (s - 30) / (75 - 30) * 236;
    const fits = m => m.p * bytes <= gb;
    const draw = () => {
      const m = LM[sel], g = LM[4];
      let o = '';
      [30, 40, 50, 60, 70].forEach(s => { o += `<line x1="52" x2="404" y1="${Y(s)}" y2="${Y(s)}" stroke="var(--line)"/><text x="46" y="${Y(s) + 4}" text-anchor="end" font-size="13" fill="var(--ink2)">${s}</text>`; });
      [7, 13, 30, 70, 175, 540].forEach(p => { o += `<text x="${X(p)}" y="282" text-anchor="middle" font-size="13" fill="var(--ink2)">${p}B</text>`; });
      o += `<text x="52" y="14" font-size="13" fill="var(--ink2)">MMLU 점수(%)</text><text x="404" y="297" text-anchor="end" font-size="13" fill="var(--ink2)">파라미터 (로그 눈금)</text>`;
      const l = LM.filter(q => q.o); o += `<path d="${l.map((q, i) => (i ? 'L' : 'M') + X(q.p).toFixed(1) + ' ' + Y(q.s).toFixed(1)).join('')}" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`;
      if (sel === 1) o += `<path d="M${X(g.p)} ${Y(g.s)}L${X(13) + 8} ${Y(46.9) + 2}" stroke="var(--yel)" stroke-width="3" stroke-dasharray="5 4"/><text x="${(X(g.p) + X(13)) / 2}" y="${Y(45.4) + 20}" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">13배 작은데 더 높아요</text>`;
      LM.forEach((q, i) => {
        const f = fits(q), c = q.o ? 'var(--blue)' : 'var(--ink2)';
        o += `<g data-pt="${i}" style="cursor:pointer"><circle cx="${X(q.p)}" cy="${Y(q.s)}" r="${i === sel ? 10 : 7}" fill="${f ? c : 'var(--bg)'}" stroke="${c}" stroke-width="2.5"/>${i === sel ? `<circle cx="${X(q.p)}" cy="${Y(q.s)}" r="15" fill="none" stroke="var(--yel)" stroke-width="3"/>` : ''}
          <text x="${X(q.p) + (q.p > 300 ? -12 : 12)}" y="${Y(q.s) - 10}" text-anchor="${q.p > 300 ? 'end' : 'start'}" font-size="13.5" font-weight="${i === sel ? 700 : 500}" fill="var(--ink)">${esc(q.n)}</text></g>`;
      });
      $('[data-pl]').innerHTML = o;
      $('[data-pl]').setAttribute('aria-label', `파라미터와 MMLU 점수 산점도. ${LM.map(q => `${q.n} ${q.p}B ${q.s}점`).join(', ')}`);
      $('[data-pl]').querySelectorAll('[data-pt]').forEach(g2 => g2.addEventListener('click', () => { sel = +g2.dataset.pt; sync(); }));
      const mem = m.p * bytes;
      $('[data-info]').innerHTML = `<h4>${esc(m.n)} · ${m.p}B</h4><div class="hgd-big">${m.s}<small>점 (MMLU)</small></div>
        <p class="small" style="margin-top:6px">${m.o ? `메타 · 2023 · 연구자에게 가중치 공개 · ${m.tok}로 학습` : esc(m.who)}</p>
        <p style="margin-top:8px">${sel === 1 ? 'GPT-3(175B, 43.9점)보다 13배 작은데 점수는 더 높아요. 더 많은 토큰을 오래 읽힌 덕분이에요.' : m.o ? '작은 모델을 더 많은 글로 오래 학습시키는 쪽을 택했어요. 쓰는(추론) 비용이 싸져요.' : '가중치를 공개하지 않아 내려받아 돌려 볼 수 없었어요.'}</p>
        <p class="small">${esc(m.n)} 가중치: 약 ${ko(mem, 1)}GB → 내 GPU ${gb}GB에 ${fits(m) ? '<b>들어가요</b>' : '안 들어가요'}</p>`;
      $('[data-gv]').textContent = `${gb}GB`;
      $('[data-mem]').innerHTML = bars(LM.slice().sort((a, b) => a.p - b.p).map(q => ({ n: esc(q.n), v: q.p * bytes, hi: fits(q) })), Math.max(gb, 160), v => ko(v, 1) + 'GB') + `<p class="small" style="margin-top:4px">파란 막대 = ${gb}GB에 들어감 (${LM.filter(fits).length}개)</p>`;
    };
    const sync = () => { pressAll(el, '[data-i]', b => +b.dataset.i === sel); draw(); };
    el.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.i; sync(); }));
    el.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => { bytes = +b.dataset.b; pressAll(el, '[data-b]', o => o === b); draw(); }));
    $('[data-gb]').addEventListener('input', e => { gb = +e.target.value; draw(); });
    draw();
  };
  SP['2023-02'].title = '작아도 이긴다, 그리고 내 GPU에 들어간다';
  SP['2023-02'].note = 'LLaMA 논문 표 9 점수 · 메모리는 직접 계산';

  /* ======================================================================
     2023-11 · OpenAI's five days. Events: month data (Wikipedia, NPR, TechCrunch).
     Board on 11-17: OpenAI "OpenAI announces leadership transition" (2023-11-17) — Sutskever, D'Angelo, McCauley, Toner;
     Brockman steps down as chair. New board 11-21: month data. Positions of the "Altman" token are a schematic.
     ====================================================================== */
  const OD = [
    { d: '이전', w: '11월 16일까지', ceo: '샘 올트먼', role: 'CEO', where: 0, board: ['그레그 브록먼 (의장)', '샘 올트먼', '일리야 수츠케버', '애덤 디앤젤로', '타샤 매콜리', '헬렌 토너'], sig: 0, ev: '11월 1~2일 블레츨리 파크 첫 AI 안전 정상회의(28개국+EU 선언 서명), 11월 6일 ChatGPT 주간 사용자 1억 명 발표. 회사는 순항하는 듯 보였어요.' },
    { d: '17', w: '11월 17일 (금)', ceo: '미라 무라티', role: '임시 CEO', where: 1, board: ['일리야 수츠케버', '애덤 디앤젤로', '타샤 매콜리', '헬렌 토너'], sig: 0, ev: '이사회가 올트먼을 해임했어요. 이유는 “소통에서 일관되게 솔직하지 않았다”. 브록먼은 이사회 의장에서 물러났어요.' },
    { d: '18', w: '11월 18일 (토)', ceo: '미라 무라티', role: '임시 CEO', where: 2, board: ['일리야 수츠케버', '애덤 디앤젤로', '타샤 매콜리', '헬렌 토너'], sig: 0, ev: '하루 만에 올트먼 복귀 협상 보도가 나왔어요.' },
    { d: '19', w: '11월 19일 (일)', ceo: '에밋 시어', role: '새 임시 CEO', where: 1, board: ['일리야 수츠케버', '애덤 디앤젤로', '타샤 매콜리', '헬렌 토너'], sig: 0, ev: '협상은 결렬된 듯했고, 이사회는 에밋 시어를 새 임시 CEO로 정했어요.' },
    { d: '20', w: '11월 20일 (월)', ceo: '에밋 시어', role: '임시 CEO', where: 3, board: ['일리야 수츠케버', '애덤 디앤젤로', '타샤 매콜리', '헬렌 토너'], sig: 745, ev: '마이크로소프트가 올트먼과 브록먼이 자사 새 AI 연구팀을 이끈다고 발표했어요. 같은 날 직원 770명 중 745명이 “이사회가 물러나지 않으면 떠나겠다”는 편지에 서명했어요.' },
    { d: '21', w: '11월 21일 (화) 밤', ceo: '샘 올트먼', role: 'CEO 복귀 합의', where: 0, board: ['브렛 테일러 (의장)', '래리 서머스', '애덤 디앤젤로'], sig: 745, ev: '올트먼 복귀와 새 이사회 구성에 합의했어요. 해임에서 복귀 합의까지 닷새였어요.' }
  ];
  SP['2023-11'] = function (el, x, api) {
    style(); const esc = api.esc;
    let di = 0, tm = 0, sigShown = 0;
    el.innerHTML = `<div class="hgd">
      <div class="hgd-days" role="group" aria-label="날짜 고르기">${OD.map((o, i) => `<button data-d="${i}" aria-pressed="${i === 0}"><b>${o.d === '이전' ? '이전' : '11.' + o.d}</b><span>${['', '해임', '협상', '새 CEO', '745명', '복귀'][i] || '평온'}</span></button>`).join('')}</div>
      <div class="hgd-ctl"><button class="btn pri" data-play>▶ 닷새 재생</button><span class="small" data-when></span></div>
      <div class="hgd-two"><div class="hgd-p" style="padding:10px"><svg class="hgd-svg" viewBox="0 0 400 200" data-map role="img"></svg></div>
        <div style="display:grid;gap:10px"><div class="hgd-p"><span class="small">OpenAI CEO 자리</span><div class="hgd-big" data-ceo style="font-size:28px;margin-top:2px"></div></div><div class="hgd-p" aria-live="polite"><p data-ev></p></div></div></div>
      <div class="hgd-two"><div class="hgd-p"><h4>OpenAI 이사회 <span class="small" data-bn></span></h4><div class="hgd-board" data-board></div></div>
        <div class="hgd-p"><h4>직원 편지 서명 <span class="small" data-sn></span></h4><div class="hgd-sig" data-sig aria-hidden="true">${'<i></i>'.repeat(770)}</div><p class="small" style="margin-top:6px">점 하나 = 직원 한 명 (770명)</p></div></div>
      <p class="hgd-src">사건과 숫자: 위키백과 “Removal of Sam Altman from OpenAI”, NPR(2023-11-22), TechCrunch 연표 · 11월 17일 이사회 구성: OpenAI “OpenAI announces leadership transition”(2023-11-17). 지도 속 위치는 흐름을 보여 주는 그림이에요.</p></div>`;
    const $ = s => el.querySelector(s), dots = el.querySelectorAll('[data-sig] i'), playB = $('[data-play]');
    const spots = [[90, 110, 'OpenAI 안'], [200, 70, '회사 밖'], [150, 110, '복귀 협상'], [320, 110, '마이크로소프트']];
    const draw = () => {
      const o = OD[di], sp = spots[o.where];
      pressAll(el, '[data-d]', b => +b.dataset.d === di);
      $('[data-map]').innerHTML = `<rect x="20" y="70" width="140" height="100" rx="16" fill="var(--bg3)"/><text x="90" y="160" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">OpenAI</text>
        <rect x="250" y="70" width="140" height="100" rx="16" fill="var(--bg3)"/><text x="320" y="160" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">마이크로소프트</text>
        <path d="M90 110Q200 0 320 110" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 5"/>
        <g style="transform:translate(${sp[0]}px,${sp[1]}px);transition:transform .8s cubic-bezier(.3,1.2,.5,1)"><circle r="22" fill="var(--yel)"/><text y="5" text-anchor="middle" font-size="15" font-weight="700" fill="#14171f">올트먼</text></g>
        <text x="200" y="28" text-anchor="middle" font-size="15" fill="var(--ink2)">${o.w} · ${sp[2]}</text>`;
      $('[data-map]').setAttribute('aria-label', `${o.w}: 올트먼은 ${sp[2]}`);
      $('[data-ceo]').innerHTML = `${esc(o.ceo)}<small>${esc(o.role)}</small>`;
      $('[data-ev]').textContent = o.ev; $('[data-when]').textContent = o.w;
      $('[data-board]').innerHTML = o.board.map(b => `<span class="${/의장/.test(b) ? 'ch' : ''}">${esc(b)}</span>`).join('');
      $('[data-bn]').textContent = `${o.board.length}명`;
      $('[data-sn]').textContent = `${o.sig} / 770명`;
      if (o.sig === 0) { sigShown = 0; dots.forEach(d => d.classList.remove('on')); }
      else if (still() || sigShown >= o.sig) { sigShown = o.sig; dots.forEach((d, i) => d.classList.toggle('on', i < o.sig)); }
      else sigTk.start();
    };
    const sigTk = ticker(el, api, dt => { const tgt = OD[di].sig; if (!tgt) return false; const n = Math.min(tgt, sigShown + Math.ceil(dt * 900)); for (let i = sigShown; i < n; i++) dots[i].classList.add('on'); sigShown = n; return n < tgt; });
    const tk = ticker(el, api, dt => { tm += dt; if (tm < 1.8) return; tm = 0; if (di >= OD.length - 1) { stop(); return false; } di++; draw(); if (di >= OD.length - 1) { stop(); return false; } });
    const stop = () => { tk.stop(); playB.textContent = '▶ 닷새 재생'; };
    playB.addEventListener('click', () => { if (tk.on) return stop(); if (still()) { di = OD.length - 1; draw(); return; } di = 0; tm = 0; draw(); playB.textContent = '❚❚ 멈춤'; tk.start(); });
    el.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => { stop(); di = +b.dataset.d; draw(); }));
    draw();
  };
  SP['2023-11'].title = 'OpenAI의 닷새, 날짜별로 다시 보기';
  SP['2023-11'].note = '보도·OpenAI 발표로 재구성 · 지도는 흐름 그림';

  /* ======================================================================
     2024-05 · GPT-4o voice latency. OpenAI "Hello GPT-4o" (2024-05-13): avg 320 ms (min 232 ms) "similar to human response time
     in a conversation"; old Voice Mode = "a pipeline of three separate models" with avg 2.8 s (GPT-3.5) and 5.4 s (GPT-4);
     the pipeline "can't directly observe tone, multiple speakers, or background noises, and it can't output laughter, singing,
     or express emotion". Per-stage split inside the old pipeline is not published: drawn as equal thirds (단순화한 예시).
     ====================================================================== */
  const VL = [
    { n: '예전 음성 모드 + GPT-4', t: 5.4, ch: ['받아쓰기 모델', 'GPT-4', '음성 합성 모델'] },
    { n: '예전 음성 모드 + GPT-3.5', t: 2.8, ch: ['받아쓰기 모델', 'GPT-3.5', '음성 합성 모델'] },
    { n: 'GPT-4o', t: 0.32, ch: ['GPT-4o 하나가 듣고 생각하고 말하기'] }
  ];
  const VF = [['말투', '듣기'], ['여러 사람의 목소리', '듣기'], ['배경 소리', '듣기'], ['웃음', '말하기'], ['노래', '말하기'], ['감정 표현', '말하기']];
  SP['2024-05'] = function (el, x, api) {
    style();
    let t = 0, slow = 1, pipe = true;
    el.innerHTML = `<div class="hgd">
      <div class="hgd-ctl"><button class="btn pri" data-go>🎙 말 걸기</button><div class="seg" role="group" aria-label="재생 속도"><button data-s="1" aria-pressed="true">실제 속도</button><button data-s="5" aria-pressed="false">5배 느리게</button></div><span class="hgd-big" style="font-size:24px" data-clk aria-live="off">0.00초</span></div>
      <div class="hgd-lanes">${VL.map((l, i) => `<div class="hgd-lane" data-l="${i}"><div class="hd">${l.n}<span data-tv>평균 ${l.t < 1 ? Math.round(l.t * 1000) + 'ms' : l.t + '초'}</span></div>
        <div class="hgd-chain">${l.ch.map((c, k) => `${k ? '<i>→</i>' : ''}<span>${c}</span>`).join('')}</div><div class="hgd-trk"><i></i></div></div>`).join('')}</div>
      <p class="small" aria-live="polite" data-msg>‘말 걸기’를 누르면 세 방식이 동시에 대답을 준비해요. 대답 시간은 OpenAI가 밝힌 평균값이에요.</p>
      <h3>글로 바꾸는 순간 사라지는 것</h3>
      <div class="hgd-ctl"><div class="seg" role="group" aria-label="방식 고르기"><button data-p="1" aria-pressed="true">세 모델 이어 붙이기</button><button data-p="0" aria-pressed="false">한 모델 (GPT-4o)</button></div></div>
      <div class="hgd-feat" data-feat></div>
      <p class="small" data-ft></p>
      <p class="hgd-src">OpenAI “Hello GPT-4o”(2024-05-13): 평균 320밀리초(최소 232밀리초)로 “대화에서 사람의 응답 시간과 비슷”, 예전 음성 모드는 “세 개의 따로 된 모델”을 이어 평균 2.8초(GPT-3.5)·5.4초(GPT-4), 말투·여러 화자·배경 소리를 직접 듣지 못하고 웃음·노래·감정을 내지 못함. 예전 방식의 단계별 시간은 공개되지 않아 3등분해 그렸어요(단순화한 예시).</p></div>`;
    const $ = s => el.querySelector(s), lanes = el.querySelectorAll('[data-l]');
    const paint = () => {
      $('[data-clk]').textContent = t.toFixed(2) + '초';
      lanes.forEach((ln, i) => {
        const L = VL[i], u = clamp(t / L.t, 0, 1), trk = ln.querySelector('.hgd-trk');
        trk.firstChild.style.width = (u * 100).toFixed(1) + '%'; trk.classList.toggle('done', u >= 1);
        ln.querySelectorAll('.hgd-chain span').forEach((s, k, all) => s.classList.toggle('on', t > 0 && u < 1 && Math.floor(u * all.length) === k));
        ln.querySelector('[data-tv]').textContent = u >= 1 ? `🔊 대답 시작 · ${L.t < 1 ? Math.round(L.t * 1000) + 'ms' : L.t + '초'}` : `평균 ${L.t < 1 ? Math.round(L.t * 1000) + 'ms' : L.t + '초'}`;
      });
    };
    const tk = ticker(el, api, dt => { t = Math.min(5.4, t + dt / slow); paint(); if (t >= 5.4) { $('[data-msg]').textContent = 'GPT-4o는 예전 GPT-4 음성 모드보다 약 17배 빨리(5.4초 ÷ 0.32초) 대답을 시작했어요. 사람끼리 대화할 때의 응답 시간과 비슷한 수준이에요.'; return false; } });
    $('[data-go]').addEventListener('click', () => { tk.stop(); t = 0; if (still()) { t = 5.4; paint(); $('[data-msg]').textContent = '움직임 줄이기 설정이라 결과만 보여 줘요. GPT-4o 0.32초, GPT-3.5 방식 2.8초, GPT-4 방식 5.4초.'; return; } $('[data-msg]').textContent = '세 방식이 대답을 준비하는 중…'; paint(); tk.start(); });
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { slow = +b.dataset.s; pressAll(el, '[data-s]', o => o === b); }));
    const feat = () => {
      $('[data-feat]').innerHTML = VF.map(([n, k]) => `<div class="${pipe ? 'x' : ''}">${pipe ? '✗' : '✓'} ${n}<small>${k}</small></div>`).join('');
      $('[data-ft]').textContent = pipe ? '받아쓰기 모델이 소리를 글자로 바꾸는 순간 말투와 배경 소리가 사라지고, 음성 합성 모델은 글자만 받아 웃음이나 노래를 낼 수 없었어요.' : 'GPT-4o는 글·소리·그림을 한 신경망이 끝까지 다루도록 학습해, 입력의 소리 정보를 버리지 않아요.';
    };
    el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { pipe = b.dataset.p === '1'; pressAll(el, '[data-p]', o => o === b); feat(); }));
    paint(); feat();
  };
  SP['2024-05'].title = '말을 걸고 대답이 오기까지';
  SP['2024-05'].note = 'OpenAI 발표 평균값 · 단계 구분은 단순화한 예시';

  /* ======================================================================
     2024-12 · ARC-AGI: solve a small ARC-style puzzle yourself (puzzles are 단순화한 예시, not real ARC tasks),
     then see o3's scores and cost. ARC Prize "OpenAI o3 breakthrough" (2024-12-20): semi-private 100 tasks,
     high-efficiency 75.7% at $26/task ($2,680 total), low-efficiency 87.5% at $4,560/task ($456,000);
     "you could pay a human to solve ARC-AGI tasks for roughly $5 per task". GPT-3 0%, GPT-4o 5%: month data.
     ====================================================================== */
  const AP = [
    { n: '퍼즐 1', rule: '좌우 거울 뒤집기', f: g => g.map(r => r.slice().reverse()),
      ins: ['kk...|k....|kkk..|.....|.....', 'bb...|.b...|.bb..|..b..|.....'], test: 'y....|yy...|.y...|.yyy.|.....' },
    { n: '퍼즐 2', rule: '색칸마다 아래로 같은 색 줄 긋기', f: g => g.map((r, y) => r.map((c, X) => { for (let k = y; k >= 0; k--) if (g[k][X]) return g[k][X]; return 0; })),
      ins: ['.b...|.....|...y.|.....|.....', 'k....|..r..|.....|....b|.....'], test: '...y.|.b...|.....|r....|.....' },
    { n: '퍼즐 3', rule: '맨 왼쪽 색으로 그 줄 전체 칠하기', f: g => g.map(r => { const c = r.find(v => v); return r.map(() => c || 0); }),
      ins: ['b....|.....|r..k.|.....|y....', '.....|k.b..|.....|y....|.....'], test: 'r....|.....|b.y..|.....|.k...' }
  ];
  const AC = { '.': 0, k: 1, b: 2, y: 3, r: 4 }, ACN = ['빈칸', '검정', '파랑', '노랑', '빨강'];
  const parseG = s => s.split('|').map(r => r.split('').map(c => AC[c]));
  const gridHTML = g => `<div class="hgd-g" style="grid-template-columns:repeat(5,1fr)">${g.flat().map(v => `<i class="c${v}"></i>`).join('')}</div>`;
  SP['2024-12'] = function (el, x, api) {
    style();
    let pi = 0, col = 3, user = null, view = 'score', solved = new Set();
    el.innerHTML = `<div class="hgd">
      <div class="hgd-ctl"><div class="seg" role="group" aria-label="퍼즐 고르기">${AP.map((p, i) => `<button data-p="${i}" aria-pressed="${i === 0}">${p.n}</button>`).join('')}</div><span class="small">예시 두 쌍에서 규칙을 찾아 오른쪽 답 칸을 칠해 보세요 ${EX}</span></div>
      <div class="hgd-arc"><div data-ex style="display:grid;gap:8px"></div>
        <div class="hgd-p"><span class="small">시험 문제</span><div data-ti style="max-width:220px;margin-top:6px"></div></div>
        <div class="hgd-p" style="display:grid;gap:8px"><span class="small">내 답 (칸을 눌러 칠하기)</span><div class="hgd-g big" data-out role="group" aria-label="답 격자 5×5" style="grid-template-columns:repeat(5,1fr)"></div>
          <div class="hgd-pal" role="group" aria-label="색 고르기">${ACN.map((n, i) => `<button data-c="${i}" aria-pressed="${i === col}" aria-label="${n}"><i class="c${i}" style="background:${['var(--bg3)', 'var(--ink)', 'var(--blue)', 'var(--yel)', 'var(--cor)'][i]}"></i></button>`).join('')}</div></div></div>
      <div class="hgd-ctl"><button class="btn pri" data-chk>확인</button><button data-copy>시험 문제 그대로 복사</button><button data-ans>정답 보기</button><span aria-live="polite" data-res class="small"></span></div>
      <h3>사람에게는 쉽고, AI에게는 4년 동안 어려웠던 시험</h3>
      <div class="hgd-ctl"><div class="seg" role="group" aria-label="보기"><button data-v="score" aria-pressed="true">점수</button><button data-v="cost" aria-pressed="false">문제당 비용</button></div></div>
      <div class="hgd-p"><div class="hgd-bars" data-bars></div><p class="small" data-vt style="margin-top:8px"></p></div>
      <p class="hgd-src">퍼즐은 ARC 형식을 본뜬 단순화한 예시예요(실제 문제 아님). 점수·비용: ARC Prize “OpenAI o3 Breakthrough High Score on ARC-AGI-Pub”(2024-12-20), 비공개 평가 100문제 · 고효율 75.7%(문제당 26달러), 저효율(고계산) 87.5%(문제당 4,560달러), 사람에게 맡기면 문제당 약 5달러 · GPT-3·GPT-4o 점수는 같은 재단 설명.</p></div>`;
    const $ = s => el.querySelector(s);
    const P = () => AP[pi], ans = () => P().f(parseG(P().test));
    const drawOut = () => {
      const O = $('[data-out]');
      O.innerHTML = user.flat().map((v, i) => `<button class="c${v}" data-x="${i}" aria-label="${Math.floor(i / 5) + 1}행 ${i % 5 + 1}열 ${ACN[v]}"></button>`).join('');
      O.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.x; user[Math.floor(i / 5)][i % 5] = user[Math.floor(i / 5)][i % 5] === col ? 0 : col; drawOut(); O.querySelector(`[data-x="${i}"]`).focus(); $('[data-res]').textContent = ''; }));
    };
    const load = () => {
      const p = P(); user = parseG(p.test).map(r => r.map(() => 0));
      $('[data-ex]').innerHTML = p.ins.map((s, k) => `<div class="hgd-pair"><div>${gridHTML(parseG(s))}</div><i aria-hidden="true">→</i><div>${gridHTML(p.f(parseG(s)))}</div><span class="sr">예시 ${k + 1}</span></div>`).join('');
      $('[data-ti]').innerHTML = gridHTML(parseG(p.test));
      $('[data-res]').textContent = solved.has(pi) ? '이미 푼 퍼즐이에요.' : ''; drawOut();
    };
    const chart = () => {
      if (view === 'score') { $('[data-bars]').innerHTML = bars([{ n: 'GPT-3 (2020)', v: 0 }, { n: 'GPT-4o (2024)', v: 5 }, { n: 'o3 고효율', v: 75.7, hi: 1 }, { n: 'o3 고계산', v: 87.5, hi: 1 }], 100, v => ko(v) + '%'); $('[data-vt]').textContent = '0%에서 5%까지 4년이 걸렸는데, o3는 한 번에 75.7%로 뛰어올랐어요. 계단식 도약이라 부른 이유예요.'; }
      else { const lg = v => Math.log10(v), C = [{ n: '사람 (약)', v: 5, y: 1 }, { n: 'o3 고효율', v: 26, hi: 1 }, { n: 'o3 고계산', v: 4560, hi: 1 }]; $('[data-bars]').innerHTML = bars(C, 1, v => '$' + ko(v, 0)); el.querySelectorAll('[data-bars] .hgd-bar').forEach((r, i) => { r.querySelector('i').style.width = (lg(C[i].v) / lg(10000) * 100).toFixed(1) + '%'; }); $('[data-vt]').textContent = '로그 눈금(한 칸이 10배)이에요. 87.5%를 낸 설정은 문제 하나에 4,560달러, 100문제에 45만 6천 달러가 들었어요. 사람에게 맡기면 문제당 약 5달러예요. 높은 점수와 효율은 별개의 문제였어요.'; }
    };
    el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { pi = +b.dataset.p; pressAll(el, '[data-p]', o => o === b); load(); }));
    el.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { col = +b.dataset.c; pressAll(el, '[data-c]', o => o === b); }));
    el.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => { view = b.dataset.v; pressAll(el, '[data-v]', o => o === b); chart(); }));
    $('[data-copy]').addEventListener('click', () => { user = parseG(P().test); drawOut(); });
    $('[data-ans]').addEventListener('click', () => { user = ans(); drawOut(); $('[data-res]').textContent = `규칙: ${P().rule}`; });
    $('[data-chk]').addEventListener('click', () => { const a = ans(); let bad = 0; a.forEach((r, y) => r.forEach((v, X) => { if (user[y][X] !== v) bad++; })); if (!bad) solved.add(pi); $('[data-res]').textContent = bad ? `${bad}칸이 달라요. 예시를 다시 보세요.` : `정답! 규칙: ${P().rule}. 처음 보는 규칙을 예시 두 개로 찾아냈어요. ARC가 재는 능력이 바로 이거예요.`; });
    load(); chart();
  };
  SP['2024-12'].title = '처음 보는 규칙 찾기: 직접 풀어 보는 ARC';
  SP['2024-12'].note = 'ARC Prize 발표 수치 · 퍼즐은 단순화한 예시';

  /* ======================================================================
     2025-02 · Claude Code: think → act (tools) → observe loop on a failing test (log is 단순화한 예시).
     Facts: month data (Anthropic, 2025-02-24): extended thinking budget up to 128K output tokens, $15 per 1M output tokens,
     SWE-bench Verified 63.7% (70.3% with parallel test-time compute). Cost line = tokens × $15/1M (our arithmetic).
     ====================================================================== */
  const CC = [
    { ph: 'u', t: '> 장바구니 합계 테스트가 실패해. 고쳐 줘.' },
    { ph: 'th', t: '먼저 무엇이 실패하는지 직접 확인하자.' },
    { ph: 'ac', t: '$ npm test' },
    { ph: 'ob', t: '✗ cart.total(): 쿠폰 적용 시 기대 9000, 결과 10000', c: 'bad' },
    { ph: 'th', t: '할인이 합계에 반영되지 않았어. 할인 계산 코드를 찾아보자.' },
    { ph: 'ac', t: '$ grep -n "discount" src/cart.js' },
    { ph: 'ob', t: '14:  if (coupon) total - discount;' },
    { ph: 'th', t: '빼기만 하고 결과를 total에 다시 넣지 않았네. 14행을 고치자.' },
    { ph: 'ac', t: '수정 src/cart.js:14\n- if (coupon) total - discount;\n+ if (coupon) total = total - discount;', edit: 1 },
    { ph: 'ob', t: '파일 1개 수정됨' },
    { ph: 'th', t: '고친 게 맞는지 테스트를 다시 돌려 확인하자.' },
    { ph: 'ac', t: '$ npm test' },
    { ph: 'ob', t: '✓ 테스트 12개 모두 통과', c: 'ok' },
    { ph: 'dn', t: '완료: 쿠폰 할인이 합계에 반영되지 않던 버그를 고쳤어요 (src/cart.js 14행). 테스트 12개 통과.' }
  ];
  const CCN = { th: 0, ac: 1, ob: 2 };
  SP['2025-02'] = function (el, x, api) {
    style(); const esc = api.esc;
    let k = 0, ask = true, wait = false, tm = 0, budK = 32;
    el.innerHTML = `<div class="hgd">
      <div class="hgd-two"><div style="display:grid;gap:10px"><pre class="hgd-term" data-log aria-live="polite" tabindex="0" aria-label="에이전트 작업 기록"></pre>
          <div class="hgd-ctl"><button class="btn pri" data-play>▶ 맡기기</button><button data-step>한 단계</button><button data-rs>처음부터</button><button data-ask aria-pressed="true">수정 전에 내 허락 받기</button></div>
          <div class="hgd-ctl" data-perm hidden><span class="small">파일을 고쳐도 될까요?</span><button class="btn pri" data-ok>허락</button></div></div>
        <div style="display:grid;gap:10px"><div class="hgd-p"><svg class="hgd-svg" viewBox="0 0 300 230" data-loop role="img" style="max-width:320px;margin:0 auto"></svg></div><p class="small" data-lt></p></div></div>
      <h3>얼마나 오래 생각하게 할까</h3>
      <div class="hgd-two"><div class="hgd-p"><div class="hgd-sl"><label for="hgd-bud">생각 예산 <span data-bv></span></label><input id="hgd-bud" type="range" min="1" max="128" step="1" value="32" data-bud></div>
          <div class="hgd-big" style="margin-top:6px" data-cost></div><p class="small">생각에 쓴 토큰도 출력 토큰 값(100만 토큰당 15달러)으로 계산돼요. 예산을 다 쓴다고 가정한 값이에요.</p></div>
        <div class="hgd-p"><h4>실제 깃허브 문제 고치기 (SWE-bench Verified)</h4><div class="hgd-bars">${bars([{ n: 'Claude 3.7 Sonnet', v: 63.7, hi: 1 }, { n: '병렬 계산 추가', v: 70.3, hi: 1 }], 100, v => v + '%')}</div><p class="small" style="margin-top:6px">실제 오픈소스 저장소의 이슈를 고치고 그 저장소의 테스트로 채점해요. 왼쪽 같은 고리를 수십 번 도는 일이에요.</p></div></div>
      <p class="hgd-src">작업 기록은 단순화한 예시예요. 생각 예산 최대 12만 8천 토큰·출력 100만 토큰당 15달러·SWE-bench Verified 63.7%(70.3%): Anthropic “Claude 3.7 Sonnet and Claude Code”(2025-02-24). 비용은 토큰 × 단가로 계산했어요.</p></div>`;
    const $ = s => el.querySelector(s), log = $('[data-log]'), playB = $('[data-play]');
    const loop = cur => {
      const N = [[150, 40, '생각', '계획 세우기'], [250, 180, '행동', '도구 쓰기'], [50, 180, '관찰', '결과 읽기']];
      let o = `<defs><marker id="hgd-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink2)"/></marker></defs>`;
      [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => { const A = N[a], B = N[b], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = mx - 150, dy = my - 133; o += `<path d="M${A[0] + (B[0] - A[0]) * .25} ${A[1] + (B[1] - A[1]) * .25}Q${mx + dx * .5} ${my + dy * .5} ${A[0] + (B[0] - A[0]) * .75} ${A[1] + (B[1] - A[1]) * .75}" fill="none" stroke="var(--ink2)" stroke-width="2" marker-end="url(#hgd-ar)"/>`; });
      N.forEach((n, i) => { const on = i === cur; o += `<circle cx="${n[0]}" cy="${n[1]}" r="${on ? 38 : 32}" fill="${on ? 'var(--blueb)' : 'var(--bg3)'}" style="transition:r .3s"/><text x="${n[0]}" y="${n[1] - 1}" text-anchor="middle" font-size="15" font-weight="700" fill="${on ? '#fff' : 'var(--ink)'}">${n[2]}</text><text x="${n[0]}" y="${n[1] + 16}" text-anchor="middle" font-size="11" fill="${on ? '#fff' : 'var(--ink2)'}">${n[3]}</text>`; });
      const done = k >= CC.length; o += `<text x="150" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="${done ? 'var(--ok)' : 'var(--ink2)'}">${done ? '✓ 끝' : `${Math.max(1, CC.slice(0, k).filter(s => s.ph === 'th').length)}바퀴째`}</text>`;
      $('[data-loop]').innerHTML = o; $('[data-loop]').setAttribute('aria-label', `에이전트 고리: 생각, 행동, 관찰. 지금 ${cur >= 0 ? N[cur][2] : done ? '완료' : '대기'}`);
    };
    const draw = () => {
      log.innerHTML = CC.slice(0, k).map(s => `<div class="${s.ph === 'u' ? 'u' : s.ph === 'th' ? 'th' : s.ph === 'ac' ? 'ac' : s.ph === 'dn' ? 'dn' : 'ob'}${s.c ? ' ' + s.c : ''}">${s.ph === 'th' ? '💭 ' : s.ph === 'ob' ? '' : s.ph === 'dn' ? '● ' : ''}${esc(s.t)}</div>`).join('') || '<div class="th">작업을 맡기면 여기에 기록이 쌓여요.</div>';
      log.scrollTop = log.scrollHeight;
      const last = CC[k - 1]; loop(last && last.ph in CCN ? CCN[last.ph] : -1);
      $('[data-perm]').hidden = !wait;
      $('[data-lt]').textContent = k >= CC.length ? '사람은 처음 한 줄만 말했어요. 나머지는 모델이 도구를 쓰고 결과를 읽으며 스스로 고리를 돌았어요. 마지막엔 테스트로 스스로 확인했어요.' : wait ? '파일을 고치기 전에 멈췄어요. 이렇게 위험한 행동에 사람의 허락을 받게 할 수 있어요.' : '코딩 에이전트는 한 번에 답하지 않고, 생각 → 행동 → 관찰 고리를 테스트가 통과할 때까지 반복해요.';
    };
    const step = () => { if (k >= CC.length || wait) return false; if (ask && CC[k].edit) { wait = true; draw(); return false; } k++; draw(); return k < CC.length; };
    let run = false; /* "맡기기" mode: keeps going after the permission pause */
    const halt = () => { run = false; tk.stop(); playB.textContent = '▶ 맡기기'; };
    const tk = ticker(el, api, dt => { tm += dt; if (tm < 1.0) return; tm = 0; if (!step()) { if (!wait) halt(); return false; } });
    playB.addEventListener('click', () => { if (run) return halt(); if (k >= CC.length) { k = 0; draw(); } run = true; if (still()) { while (step()); if (!wait) halt(); return; } tm = 1; playB.textContent = '❚❚ 멈춤'; tk.start(); });
    $('[data-step]').addEventListener('click', () => { halt(); step(); });
    $('[data-rs]').addEventListener('click', () => { halt(); k = 0; wait = false; draw(); });
    $('[data-ok]').addEventListener('click', () => { wait = false; k++; draw(); if (!run) return; if (still()) { while (step()); if (!wait) halt(); } else { tm = 0; tk.start(); } });
    $('[data-ask]').addEventListener('click', e => { ask = !ask; e.currentTarget.setAttribute('aria-pressed', String(ask)); if (!ask && wait) { wait = false; draw(); } });
    const bud = () => { $('[data-bv]').textContent = `${budK}K 토큰${budK === 128 ? ' (최대)' : ''}`; $('[data-cost]').innerHTML = `$${(budK * 1000 * 15 / 1e6).toFixed(2)}<small>생각에 드는 최대 비용</small>`; };
    $('[data-bud]').addEventListener('input', e => { budK = +e.target.value; bud(); });
    draw(); bud();
  };
  SP['2025-02'].title = '생각 → 행동 → 관찰, 테스트가 통과할 때까지';
  SP['2025-02'].note = 'Anthropic 발표 수치 · 작업 기록은 단순화한 예시';

  /* ======================================================================
     2025-08 · GPT-5 router. OpenAI "Introducing GPT-5" (2025-08-07): "a real‑time router that quickly decides which to use based on
     conversation type, complexity, tool needs, and your explicit intent (for example, if you say 'think hard about this')";
     "Once usage limits are reached, a mini version of each model handles remaining queries."
     Signal values, weights and the threshold below are 단순화한 예시 (the real router is a trained model). WAU points: month data.
     ====================================================================== */
  const RQ = [
    { q: '안녕! 오늘 점심 뭐 먹을까?', s: [0.1, 0.1, 0, 0] },
    { q: '프랑스의 수도는 어디야?', s: [0.2, 0.1, 0, 0] },
    { q: '내일 서울 날씨 알려 줘', s: [0.2, 0.2, 0.9, 0] },
    { q: '1, 3, 7, 15, … 의 일반항을 구하고 증명해 줘', s: [0.7, 0.9, 0, 0] },
    { q: '이 300줄 코드에서 버그를 찾아 고쳐 줘', s: [0.8, 0.8, 0.4, 0] },
    { q: '깊이 생각해서, 이 계약서의 위험한 조항을 짚어 줘', s: [0.6, 0.6, 0, 1] }
  ];
  const RSIG = ['대화 종류', '복잡도', '도구 필요', '명시적 의도'];
  const rScore = s => 0.3 * s[0] + 0.5 * s[1] + 0.05 * s[2] + 0.7 * s[3];
  const guessSig = q => {
    const t = q.toLowerCase(), has = re => re.test(t);
    const intent = has(/깊이|천천히|꼼꼼|생각해서|think hard|심층/) ? 1 : 0;
    const cx = clamp((has(/증명|계산|코드|버그|분석|비교|왜|설계|수학|논리|최적/) ? 0.6 : 0.1) + Math.min(0.3, t.length / 200), 0, 1);
    const ty = has(/안녕|고마워|ㅋㅋ|뭐 먹|기분/) ? 0.1 : has(/코드|증명|분석|계약|논문/) ? 0.7 : 0.35;
    const tool = has(/날씨|뉴스|오늘|최신|검색|주가|가격/) ? 0.9 : 0;
    return [ty, cx, tool, intent];
  };
  SP['2025-08'] = function (el, x, api) {
    style(); const esc = api.esc;
    let qi = 0, sig = RQ[0].s, txt = RQ[0].q, lim = false, u = 1, lane = 0;
    const W = (x.viz && x.viz.data && x.viz.data.points) || [];
    el.innerHTML = `<div class="hgd">
      <div class="hgd-chips" role="group" aria-label="질문 고르기">${RQ.map((r, i) => `<button data-q="${i}" aria-pressed="${i === 0}">${esc(r.q)}</button>`).join('')}</div>
      <form class="hgd-q" data-f><label class="sr" for="hgd-rq">직접 질문 쓰기</label><input id="hgd-rq" data-in placeholder="직접 써 보기: 예) 깊이 생각해서 이 수학 문제를 풀어 줘" autocomplete="off"><button class="btn pri">보내기</button></form>
      <div class="hgd-two"><div class="hgd-p" style="padding:10px"><svg class="hgd-svg" viewBox="0 0 420 220" data-rt role="img"></svg></div>
        <div style="display:grid;gap:10px"><div class="hgd-p"><h4>라우터가 보는 신호 ${EX}</h4><div class="hgd-meters" data-m></div></div><div class="hgd-p" data-out aria-live="polite"></div>
          <button data-lim aria-pressed="false">사용량 한도에 닿았다면?</button></div></div>
      <div class="hgd-p"><h4>ChatGPT 주간 활성 사용자</h4><div class="hgd-bars">${bars(W.map((p, i) => ({ n: String(p.t).slice(0, 7).replace('-', '.'), v: +p.value / 1e8, hi: i === W.length - 1 })), 7.5, v => ko(v) + '억 명')}</div><p class="small" style="margin-top:6px">7억 명 가운데 대부분은 어떤 모델을 골라야 할지 몰라요. 그래서 고르는 일을 시스템이 대신하게 했어요.</p></div>
      <p class="hgd-src">신호 값·가중치·기준선은 단순화한 예시예요(실제 라우터는 학습된 모델). 라우터가 보는 네 가지(대화 종류·복잡도·도구 필요·명시적 의도)와 한도 도달 시 mini 버전으로 넘어가는 동작: OpenAI “Introducing GPT-5”(2025-08-07) · 사용자 수: 이 달 자료(TechCrunch 2023-11-06, VentureBeat 2025-08-04).</p></div>`;
    const $ = s => el.querySelector(s);
    const draw = () => {
      const sc = rScore(sig), th = sc >= 0.45; lane = th ? 1 : 0;
      const nm = th ? (lim ? 'GPT-5 thinking mini' : 'GPT-5 thinking') : (lim ? '빠른 모델 mini' : '빠른 모델');
      const yL = [60, 160], ease = smooth(u);
      const bx = ease < 0.5 ? 70 + (210 - 70) * (ease / 0.5) : 210 + (330 - 210) * ((ease - 0.5) / 0.5);
      const by = ease < 0.5 ? 110 : 110 + (yL[lane] - 110) * ((ease - 0.5) / 0.5);
      let o = `<rect x="10" y="85" width="110" height="50" rx="12" fill="var(--bg3)"/><text x="65" y="115" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">질문</text>
        <path d="M120 110H185" stroke="var(--line)" stroke-width="3"/><path d="M235 110Q270 110 290 ${yL[0]}H300M235 110Q270 110 290 ${yL[1]}H300" fill="none" stroke="var(--line)" stroke-width="3"/>
        <path d="M235 110Q270 110 290 ${yL[lane]}H300" fill="none" stroke="var(--blue)" stroke-width="4" opacity="${u >= 0.5 ? 1 : 0.25}"/>
        <rect x="185" y="85" width="50" height="50" rx="10" transform="rotate(45 210 110)" fill="var(--ink)"/><text x="210" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="var(--bg)">라우터</text>
        ${[0, 1].map(i => `<rect x="300" y="${yL[i] - 26}" width="112" height="52" rx="12" fill="${i === lane && u >= 1 ? 'var(--blueb)' : 'var(--bg3)'}"/><text x="356" y="${yL[i] - 2}" text-anchor="middle" font-size="14" font-weight="700" fill="${i === lane && u >= 1 ? '#fff' : 'var(--ink)'}">${i ? '깊은 생각' : '빠른 답'}</text><text x="356" y="${yL[i] + 15}" text-anchor="middle" font-size="12.5" fill="${i === lane && u >= 1 ? '#fff' : 'var(--ink2)'}">${i ? (lim ? 'thinking mini' : 'GPT-5 thinking') : (lim ? '빠른 모델 mini' : '빠른 모델')}</text>`).join('')}
        <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="9" fill="var(--yel)" stroke="var(--ink)" stroke-width="1.5"/>`;
      $('[data-rt]').innerHTML = o; $('[data-rt]').setAttribute('aria-label', `라우터 그림: 질문이 ${nm}(으)로 가요`);
      $('[data-m]').innerHTML = RSIG.map((n, i) => `<div class="hgd-meter"><span>${n}</span><span class="t"><i style="width:${(sig[i] * 100).toFixed(0)}%"></i></span></div>`).join('');
      $('[data-out]').innerHTML = `<p class="small">“${esc(txt)}”</p><h4 style="margin:6px 0 4px">→ ${nm}</h4><p class="small">${th ? (sig[3] ? '“깊이 생각해서”라는 말이 결정적이었어요. 사용자의 명시적 의도도 신호예요.' : '복잡한 문제라 시간이 걸려도 깊이 생각하는 모델로 보냈어요.') : sig[2] > 0.5 ? '최신 정보가 필요하지만 어렵지는 않아요. 빠른 모델이 검색 도구를 쓰면 돼요.' : '쉬운 질문이라 바로 답하는 빠른 모델로 충분해요.'}${lim ? ' 한도에 닿으면 각 모델의 mini 버전이 남은 질문을 맡아요.' : ''}</p>`;
    };
    const tk = ticker(el, api, dt => { u = Math.min(1, u + dt / 1.1); draw(); if (u >= 1) return false; });
    const send = () => { u = still() ? 1 : 0; draw(); if (!still()) tk.start(); };
    el.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { qi = +b.dataset.q; sig = RQ[qi].s; txt = RQ[qi].q; pressAll(el, '[data-q]', o => o === b); send(); }));
    $('[data-f]').addEventListener('submit', e => { e.preventDefault(); const v = $('[data-in]').value.trim(); if (!v) return; txt = v; sig = guessSig(v); pressAll(el, '[data-q]', () => false); send(); });
    $('[data-lim]').addEventListener('click', e => { lim = !lim; e.currentTarget.setAttribute('aria-pressed', String(lim)); draw(); });
    send();
  };
  SP['2025-08'].title = '빠르게 답할까, 깊이 생각할까: 라우터';
  SP['2025-08'].note = 'OpenAI 발표 설명 · 신호 값은 단순화한 예시';

  /* ======================================================================
     2026-11 · Anthropic IPO first day. All prices/sizes: month data (Al Jazeera, TechRepublic 2026-11-19; Renaissance Capital).
     Offer $83 (range $70–78), 980M shares (plan 825M), $81.3B raised; open $111.50, high $115.10, close $97.17; Nasdaq −2.2%;
     revenue $19.7B (12 months to 2026-06-30), net loss $104B (Jan–Sep 2026).
     Intraday path between the four known prices is unknown → drawn as a smooth line (단순화한 예시). Returns are our arithmetic.
     ====================================================================== */
  SP['2026-11'] = function (el, x, api) {
    style();
    let buy = 0, u = 1;
    const BUY = [{ n: '공모가에 배정받음', p: 83 }, { n: '첫 거래가에 삼', p: 111.5 }, { n: '장중 최고가에 삼', p: 115.1 }];
    const close = 97.17;
    el.innerHTML = `<div class="hgd">
      <div class="hgd-two"><div class="hgd-p" style="padding:10px"><svg class="hgd-svg" viewBox="0 0 420 260" data-ch role="img"></svg><div class="hgd-ctl" style="margin-top:6px"><button class="btn pri" data-play>▶ 첫날 다시 보기</button></div></div>
        <div style="display:grid;gap:10px"><div class="hgd-p"><h4>내가 이 가격에 1주를 샀다면</h4><div class="hgd-chips" role="group" aria-label="산 가격 고르기">${BUY.map((b, i) => `<button data-b="${i}" aria-pressed="${i === 0}">${b.n} $${b.p}</button>`).join('')}</div>
            <div style="margin-top:10px" aria-live="polite" data-r></div></div>
          <div class="hgd-p"><p class="small">같은 날 나스닥 지수는 2.2% 내렸어요. 첫 거래가는 공모가보다 34% 높았지만, 종가는 그보다 내려와 공모가 대비 약 17% 상승으로 마쳤어요.</p></div></div></div>
      <h3>상장 전: 수요가 몰리면 가격도, 주식 수도 늘어요</h3>
      <div class="hgd-two"><div class="hgd-p"><h4>조달 규모 (억 달러)</h4><div class="hgd-bars">${bars([{ n: '계획 최대치', v: 643.5 }, { n: '실제', v: 813.4, hi: 1 }], 900, v => ko(v, 0))}</div>
          <p class="small" style="margin-top:6px">계획은 8억 2,500만 주 × 최대 78달러(약 644억 달러)였어요. 실제로는 범위를 넘는 83달러에 9억 8천만 주를 팔았어요. 곱하면 약 813억 달러로, 보도된 조달액과 맞아요.</p></div>
        <div class="hgd-p"><h4>들어온 돈과 나간 돈 (억 달러)</h4><div class="hgd-bars">${bars([{ n: '상장으로 조달', v: 813, hi: 1 }, { n: '매출 (12개월)', v: 197 }, { n: '순손실 (9개월)', v: 1040, y: 1 }], 1040, v => ko(v, 0))}</div>
          <p class="small" style="margin-top:6px">기간이 서로 달라요(매출은 2026년 6월까지 12개월, 손실은 2026년 1~9월). 그래도 한 해 손실이 상장 조달액보다 크다는 점이 보여요.</p></div></div>
      <p class="hgd-src">가격·주식 수·조달액·매출·손실: 이 달 자료(Al Jazeera·TechRepublic 2026-11-19, Renaissance Capital 2026-10-26). 장중 움직임은 알려진 네 가격(공모가·첫 거래가·최고가·종가)만 이어 매끄럽게 그렸어요(단순화한 예시). 수익률과 곱셈은 직접 계산했어요.</p></div>`;
    const $ = s => el.querySelector(s);
    const X = t => 50 + t * 350, Y = p => 230 - (p - 65) / (120 - 65) * 205;
    const path = t => { if (t <= 0.12) { const s = smooth(t / 0.12); return 111.5 + (115.1 - 111.5) * s; } const s = smooth((t - 0.12) / 0.88); return 115.1 + (close - 115.1) * s; };
    const draw = () => {
      let o = '';
      [70, 80, 90, 100, 110, 120].forEach(p => { o += `<line x1="50" x2="400" y1="${Y(p)}" y2="${Y(p)}" stroke="var(--line)"/><text x="44" y="${Y(p) + 4}" text-anchor="end" font-size="13" fill="var(--ink2)">$${p}</text>`; });
      o += `<rect x="50" y="${Y(78)}" width="350" height="${Y(70) - Y(78)}" fill="var(--bg3)"/><text x="396" y="${Y(74) + 4}" text-anchor="end" font-size="13" fill="var(--ink2)">처음 계획 범위 $70~78</text>`;
      o += `<line x1="50" x2="400" y1="${Y(83)}" y2="${Y(83)}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="54" y="${Y(83) - 5}" font-size="13" font-weight="700" fill="var(--ink)">공모가 $83</text>`;
      const N = 60, pts = []; for (let i = 0; i <= N * u; i++) { const t = i / N; pts.push(`${X(t).toFixed(1)} ${Y(path(t)).toFixed(1)}`); }
      if (pts.length > 1) o += `<path d="M${pts.join('L')}" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/>`;
      const known = [[0, 111.5, '첫 거래 $111.50'], [0.12, 115.1, '최고 $115.10'], [1, close, '종가 $97.17']];
      known.forEach(([t, p, l], i) => { if (t <= u + 1e-6) o += `<circle cx="${X(t)}" cy="${Y(p)}" r="5" fill="var(--yel)" stroke="var(--ink)" stroke-width="1.5"/><text x="${X(t) + (i === 2 ? -8 : 8)}" y="${Y(p) - (i === 1 ? 10 : -16)}" text-anchor="${i === 2 ? 'end' : 'start'}" font-size="13.5" font-weight="700" fill="var(--ink)">${l}</text>`; });
      const bp = BUY[buy].p; o += `<line x1="50" x2="400" y1="${Y(bp)}" y2="${Y(bp)}" stroke="var(--yel)" stroke-width="2"/>`;
      o += `<text x="50" y="252" font-size="13" fill="var(--ink2)">장 시작</text><text x="400" y="252" text-anchor="end" font-size="13" fill="var(--ink2)">장 마감</text>`;
      $('[data-ch]').innerHTML = o; $('[data-ch]').setAttribute('aria-label', '상장 첫날 주가: 공모가 83달러, 첫 거래가 111.50달러, 장중 최고 115.10달러, 종가 97.17달러');
      const r = (close - bp) / bp * 100;
      $('[data-r]').innerHTML = `<span class="small">$${bp} → 종가 $${close}</span><div class="hgd-res ${r >= 0 ? 'up' : 'dn'}">${r >= 0 ? '+' : ''}${ko(r)}%</div><p class="small">${buy === 0 ? '공모주를 배정받은 투자자는 첫날 이익을 봤어요.' : '같은 날, 같은 회사라도 언제 샀느냐에 따라 손실이 났어요. 상장 첫날의 열기는 금방 식기도 해요.'}</p>`;
    };
    const tk = ticker(el, api, dt => { u = Math.min(1, u + dt / 3); draw(); if (u >= 1) return false; });
    $('[data-play]').addEventListener('click', () => { if (still()) { u = 1; draw(); return; } u = 0; tk.start(); });
    el.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => { buy = +b.dataset.b; pressAll(el, '[data-b]', o => o === b); draw(); }));
    if (still()) draw(); else { u = 0; draw(); tk.start(); }
  };
  SP['2026-11'].title = '상장 첫날, 언제 샀느냐에 따라';
  SP['2026-11'].note = '보도된 가격·증권신고서 수치 · 장중 곡선은 단순화한 예시';
})();
